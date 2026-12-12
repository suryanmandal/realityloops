"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Camera, CameraOff, Download, Glasses, LoaderCircle, RotateCcw } from "lucide-react";
import PublicNavbar from "@/app/components/PublicNavbar";
import Footer from "@/app/components/Footer";
import type { TrackingState, TryOnErrorEvent, TryOnInstance } from "./vendor/browser.js";

type Phase = "loading" | "ready" | "starting" | "running" | "error";

async function resolveDemoModel(modelId: string, { signal }: { signal: AbortSignal }) {
  const response = await fetch("/prada_tortoiseshell.glb", {
    signal,
    credentials: "same-origin",
    cache: "force-cache",
  });
  if (!response.ok) throw new Error("The eyewear model could not be loaded. Please try again.");
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (!bytes.byteLength || bytes.byteLength > 50 * 1024 * 1024) {
    throw new Error("This eyewear model is outside the supported preview size.");
  }
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  const sha256 = Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
  return {
    kind: "local-development" as const,
    modelId,
    bytes,
    sha256,
    byteLength: bytes.byteLength,
    adapter: "studio-v1" as const,
  };
}

async function requestCameraStream(
  { signal }: { signal: AbortSignal },
  existingStream: MediaStream | null,
) {
  if (!globalThis.isSecureContext || !navigator.mediaDevices?.getUserMedia) {
    const error = new Error("Camera access requires a secure HTTPS connection.");
    error.name = "NotSupportedError";
    throw error;
  }
  const stream = existingStream ?? await navigator.mediaDevices.getUserMedia({
    audio: false,
    video: { facingMode: { ideal: "user" }, width: { ideal: 1280 }, height: { ideal: 720 } },
  });
  if (signal.aborted) {
    if (!existingStream) stream.getTracks().forEach((track) => track.stop());
    throw new DOMException("Camera startup was cancelled.", "AbortError");
  }
  return stream;
}

const DEMO_MODEL_ID = "prada-tortoiseshell-demo";

export default function EyewearTryOn({
  autoStart = false,
  initialStream = null,
  onClose,
}: {
  autoStart?: boolean;
  initialStream?: MediaStream | null;
  onClose?: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<TryOnInstance | null>(null);
  const pendingStreamStopRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [tracking, setTracking] = useState<TrackingState>("idle");
  const [message, setMessage] = useState("Preparing the live try-on…");
  const [cameraError, setCameraError] = useState("");
  const [errorCode, setErrorCode] = useState("");

  useEffect(() => {
    if (pendingStreamStopRef.current !== null) {
      clearTimeout(pendingStreamStopRef.current);
      pendingStreamStopRef.current = null;
    }
    let active = true;
    const cleanups: Array<() => void> = [];
    async function initialize() {
      try {
        const sdkUrl = "/eyewear-sdk/browser.js";
        const sdk = (await import(/* webpackIgnore: true */ sdkUrl)) as typeof import("./vendor/browser.js");
        const { createTryOn } = sdk;
        if (!active || !stageRef.current) return;
        const instance = createTryOn({
          container: stageRef.current,
          modelId: DEMO_MODEL_ID,
          trackerBaseUrl: "/eyewear-sdk/tracker/",
          allowDevelopmentAssets: true,
          requestCamera: (context) => requestCameraStream(context, initialStream),
          resolveModel: resolveDemoModel,
        });
        instanceRef.current = instance;
        cleanups.push(instance.on("tracking", ({ state }) => {
          if (!active) return;
          setTracking(state);
          setMessage(state === "tracked" ? "Glasses aligned to your face" : state === "lost" ? "Face not in view — look toward the camera" : "Looking for your face…");
        }));
        cleanups.push(instance.on("error", (error: TryOnErrorEvent) => {
          if (!active) return;
          setErrorCode(error.code);
          setCameraError(error.message || "The camera preview stopped unexpectedly.");
          setPhase("error");
        }));
        await instance.initialize();
        await instance.setModel(DEMO_MODEL_ID);
        if (!active) return;
        setPhase("ready");
        setMessage("Ready when you are");
        if (autoStart) {
          setPhase("starting");
          setTracking("searching");
          setMessage("Starting your camera preview…");
          await instance.startCamera();
          if (!active) return;
          setPhase("running");
          setMessage("Looking for your face…");
        }
      } catch (error) {
        if (!active) return;
        const code = typeof error === "object" && error !== null && "code" in error
          ? String(error.code)
          : "INITIALIZE_FAILED";
        setErrorCode(code);
        setCameraError(error instanceof Error ? error.message : "The try-on preview could not start.");
        setPhase("error");
      }
    }
    void initialize();
    return () => {
      active = false;
      cleanups.forEach((cleanup) => cleanup());
      const instance = instanceRef.current;
      instanceRef.current = null;
      if (instance) void instance.dispose();
      // React Strict Mode replays effects in development. Defer releasing the
      // parent-owned stream so the replayed setup can reuse the live stream.
      if (initialStream) {
        pendingStreamStopRef.current = setTimeout(() => {
          initialStream.getTracks().forEach((track) => track.stop());
          pendingStreamStopRef.current = null;
        }, 0);
      }
    };
  }, [autoStart, initialStream]);

  const startCamera = useCallback(async () => {
    if (!instanceRef.current) return;
    setPhase("starting");
    setTracking("searching");
    setCameraError("");
    setErrorCode("");
    setMessage("Starting your camera preview…");
    try {
      await instanceRef.current.startCamera();
      setPhase("running");
      setMessage("Looking for your face…");
    } catch (error) {
      const code = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "START_FAILED";
      setErrorCode(code);
      setCameraError(error instanceof Error ? error.message : "Camera access was not available.");
      setPhase("error");
      setTracking("idle");
    }
  }, []);

  const stopCamera = useCallback(async () => {
    if (!instanceRef.current) return;
    await instanceRef.current.stopCamera();
    setPhase("ready");
    setTracking("idle");
    setMessage("Preview paused");
  }, []);

  const capturePreview = useCallback(async () => {
    try {
      const image = await instanceRef.current?.capture();
      if (!image) return;
      const url = URL.createObjectURL(image);
      const link = document.createElement("a");
      link.href = url;
      link.download = "reality-loops-eyewear-preview.png";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setCameraError("Capture is available after the camera preview starts.");
    }
  }, []);

  const isActive = phase === "running" || phase === "starting";

  const modal = Boolean(onClose);

  return (
    <div className={modal ? "fixed inset-0 z-[100] overflow-y-auto bg-[#FAF9F5] text-[#111317]" : "min-h-screen bg-[#FAF9F5] text-[#111317]"}>
      {!modal && <PublicNavbar />}
      {modal && (
        <div className="sticky top-0 z-10 flex justify-end px-4 pt-4 sm:px-8">
          <button type="button" onClick={onClose} aria-label="Close live eyewear try-on" className="grid h-10 w-10 place-items-center rounded-full border border-black/15 bg-white text-black/70 transition hover:bg-black hover:text-white">
            <span aria-hidden="true" className="text-2xl leading-none">×</span>
          </button>
        </div>
      )}
      <main className={`mx-auto max-w-7xl px-5 pb-20 ${modal ? "pt-3 sm:px-8 lg:px-12" : "pt-10 sm:px-8 lg:px-12 lg:pt-14"}`}>
        {!modal && <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-black/60 transition hover:text-black">
          <ArrowLeft className="h-4 w-4" /> Back to Reality Loops
        </Link>}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-center lg:gap-16">
          <section aria-label="Live eyewear preview" className="order-2 lg:order-1">
            <div className="mx-auto max-w-[640px] overflow-hidden border border-black/10 bg-[#111923] shadow-[0_30px_90px_rgba(17,25,35,0.16)]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white/65 sm:px-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Reality Loops / Live preview</span>
                <span className="flex items-center gap-2 text-[11px]" aria-live="polite">
                  <span className={`h-2 w-2 rounded-full ${tracking === "tracked" ? "bg-emerald-400" : isActive ? "animate-pulse bg-amber-300" : "bg-white/30"}`} />
                  {tracking === "tracked" ? "Face tracked" : isActive ? "Camera on" : "Camera off"}
                </span>
              </div>

              <div className="relative mx-auto aspect-square w-full max-w-[640px] bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.09),transparent_62%)]">
                <div ref={stageRef} className="absolute inset-0 flex items-center justify-center overflow-hidden [&>canvas]:!h-full [&>canvas]:!w-full" />
                {phase === "loading" && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/70">
                    <LoaderCircle className="h-6 w-6 animate-spin" />
                    <span className="text-xs uppercase tracking-[0.16em]">Loading the live try-on</span>
                  </div>
                )}
                {!isActive && phase !== "loading" && (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 px-8 text-center text-white/65">
                    <Glasses className="h-10 w-10 stroke-[1.2]" />
                    <p className="max-w-xs text-sm leading-6">Start the camera to see the frame follow your face in real time.</p>
                  </div>
                )}
                {phase === "running" && tracking !== "tracked" && (
                  <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/55 px-4 py-2 text-xs text-white/90 backdrop-blur">
                    {message}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4 sm:px-5">
                <p className="min-h-5 text-xs text-white/65" aria-live="polite">{message}</p>
                <div className="flex items-center gap-2">
                  {phase === "running" ? (
                    <>
                      <button type="button" onClick={capturePreview} className="inline-flex h-10 items-center gap-2 border border-white/25 px-3 text-[11px] uppercase tracking-[0.12em] text-white transition hover:bg-white/10" aria-label="Save a local preview image">
                        <Download className="h-4 w-4" /> Capture
                      </button>
                      <button type="button" onClick={() => void stopCamera()} className="inline-flex h-10 items-center gap-2 bg-white px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#111317] transition hover:bg-white/85">
                        <CameraOff className="h-4 w-4" /> Stop camera
                      </button>
                    </>
                  ) : (
                    <button type="button" disabled={phase === "loading" || phase === "starting"} onClick={() => void startCamera()} className="inline-flex h-11 items-center gap-2 bg-white px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111317] transition hover:bg-white/85 disabled:cursor-wait disabled:opacity-60">
                      {phase === "starting" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
                      {phase === "starting" ? "Starting camera" : phase === "error" ? "Try again" : "Start eyewear try-on"}
                    </button>
                  )}
                </div>
              </div>
            </div>
            {cameraError && (
              <div role="alert" className="mx-auto mt-4 max-w-[640px] border border-red-900/15 bg-red-50 px-4 py-3 text-sm text-red-900">
                <div className="flex items-start justify-between gap-4">
                  <p>{cameraError}</p>
                  <button type="button" onClick={() => setCameraError("")} aria-label="Dismiss message"><RotateCcw className="h-4 w-4" /></button>
                </div>
                <p className="mt-2 text-xs text-red-900/70">
                  {errorCode === "MODEL_FAILED"
                    ? "The eyewear frame could not be prepared. Check your connection and reload the page."
                    : errorCode === "INITIALIZE_FAILED"
                      ? "The live preview could not initialize. Reload the page and try again."
                      : errorCode === "CAMERA_UNAVAILABLE"
                        ? "Close other apps or tabs using the camera, check that your camera is connected, then try again."
                        : errorCode === "CAMERA_DENIED"
                          ? "Allow camera access for this site in your browser settings, then try again."
                          : "Check camera access and use the site over HTTPS, then try again."}
                </p>
              </div>
            )}
          </section>

          <section className="order-1 lg:order-2">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7E6B52]">02 / Live Try-On</p>
            <h1 className="max-w-xl font-serif text-4xl leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl">Eyewear, in your own view.</h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-black/60 sm:text-base">
              See the tortoiseshell frame move with your face using your device camera. The live face tracking and rendering run in your browser.
            </p>

            <div className="mt-8 grid max-w-lg gap-4 border-y border-black/10 py-5 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/45">Camera</p>
                <p className="mt-1 text-sm">Starts only when you tap the button</p>
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-black/45">Privacy</p>
                <p className="mt-1 text-sm">Frames stay on this device</p>
              </div>
            </div>

            <p className="mt-6 max-w-lg text-xs leading-6 text-black/50">
              This is a visual preview using the example frame. Its scale is not a personal measurement, and the preview does not establish physical fit or comfort. A captured image is saved only when you choose Capture.
            </p>
            <p className="mt-6 text-[10px] uppercase tracking-[0.13em] text-black/40">Best on a phone or laptop with a front-facing camera</p>
          </section>
        </div>
      </main>
      {!modal && <Footer />}
    </div>
  );
}
