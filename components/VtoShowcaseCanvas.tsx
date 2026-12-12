"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface VtoShowcaseCanvasProps {
  /** Small uppercase index label shown in top-left of canvas */
  eyebrow: string;
  /** Showcase heading displayed inside canvas */
  title: string;
  /** Public URL to the .glb/.gltf 3D asset */
  modelSrc: string;
  /** CTA button label (e.g., "Jewellery Try On", "Eyewear Try On") */
  buttonLabel: string;
  /** Target route when user clicks the Try On CTA */
  href: string;
  /** Optional in-place action for an inline experience such as live camera try-on. */
  onActivate?: () => void;
  /** Optional height/sizing override classes */
  className?: string;
}

/**
 * Architectural 3D canvas running an interactive @google/model-viewer instance
 * paired with minimal editorial overlay title and a "Try On" CTA button.
 */
export default function VtoShowcaseCanvas({
  eyebrow,
  title,
  modelSrc,
  buttonLabel,
  href,
  onActivate,
  className = "aspect-[3/4]",
}: VtoShowcaseCanvasProps) {
  const [viewerReady, setViewerReady] = useState(false);

  useEffect(() => {
    let active = true;
    import("@google/model-viewer")
      .then(() => {
        if (active) setViewerReady(true);
      })
      .catch((err) => {
        console.warn("Unable to initialize 3D viewer:", err);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className={`relative w-full bg-[#131823] overflow-hidden flex flex-col justify-between select-none ${className}`}>
      {/* Subtle radial studio glow behind 3D geometry */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 46%, rgba(255,255,255,0.09) 0%, rgba(19,24,35,0) 68%)",
        }}
      />

      {/* Interactive 3D canvas area */}
      <div className="absolute inset-0 z-0">
        {viewerReady ? (
          React.createElement("model-viewer", {
            src: modelSrc,
            alt: title,
            "camera-controls": true,
            "auto-rotate": true,
            "rotation-per-second": "18deg",
            "shadow-intensity": "1",
            "environment-image": "neutral",
            exposure: "1.1",
            "interaction-prompt": "none",
            loading: "eager",
            style: { width: "100%", height: "100%", backgroundColor: "transparent" },
          })
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
              Loading 3D Model...
            </span>
          </div>
        )}
      </div>

      {/* Top metadata */}
      <div className="relative z-10 pointer-events-none p-[24px] md:p-[32px]">
        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mb-[6px]">
          {eyebrow}
        </span>
        <h3 className="font-sans text-[18px] md:text-[22px] font-medium tracking-[0.02em] text-white">
          {title}
        </h3>
      </div>

      {/* Bottom CTA row */}
      <div className="relative z-10 p-[24px] md:p-[32px] flex items-center justify-between gap-[16px] pointer-events-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">
          Drag to inspect 3D
        </span>

        {onActivate ? (
          <button
            type="button"
            onClick={onActivate}
            className="pointer-events-auto inline-flex items-center justify-center bg-white text-[#111317] hover:bg-white/90 font-sans text-[11px] font-medium uppercase tracking-[0.16em] px-[24px] py-[12px] transition-colors whitespace-nowrap"
          >
            {buttonLabel}
          </button>
        ) : (
          <Link
            href={href}
            className="pointer-events-auto inline-flex items-center justify-center bg-white text-[#111317] hover:bg-white/90 font-sans text-[11px] font-medium uppercase tracking-[0.16em] px-[24px] py-[12px] transition-colors whitespace-nowrap"
          >
            {buttonLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
