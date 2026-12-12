"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUp, Menu, Pause, Play, Plus, Volume2, VolumeX, X } from "lucide-react";
import VtoShowcaseCanvas from "@/components/VtoShowcaseCanvas";
import EyewearTryOn from "./tryon/EyewearTryOn";

interface NavItem {
  label: string;
  href: string;
}

interface VtoVideoSlide {
  id: string;
  title: string;
  caption: string;
  src: string;
  href: string;
  /** Shifts focal crop on narrow portrait viewports so right-aligned subjects stay centered */
  objectPositionClass: string;
}

interface OfferingTile {
  title: string;
  image: string;
  alt: string;
  href: string;
}

interface VtoProductionItem {
  eyebrow: string;
  title: string;
  videoSrc: string;
  modelSrc: string;
  buttonLabel: string;
  href: string;
  videoFirstDesktop: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Virtual Try-On", href: "/tryon" },
  { label: "Furniture AR", href: "/furniture" },
  { label: "Dining 3D", href: "/restaurant" },
  { label: "AI 3D Forge", href: "/forge" },
  { label: "3D Library", href: "/forge/library" },
  { label: "Partner Studio", href: "/services/login" },
];

const VTO_VIDEOS: VtoVideoSlide[] = [
  {
    id: "fashion",
    title: "Fashion VTO",
    caption: "FASHION VTO — REAL-TIME APPAREL & TRY-ON",
    src: "/video/fashion_vto.mp4",
    href: "/tryon",
    objectPositionClass: "object-[82%_center] md:object-center",
  },
  {
    id: "eyewear",
    title: "Eyewear VTO",
    caption: "EYEWEAR VTO — PRECISION FACE & FRAME TRACKING",
    src: "/video/eyewear_vto.mp4",
    href: "/tryon",
    objectPositionClass: "object-[82%_center] md:object-center",
  },
  {
    id: "wrist",
    title: "Wrist VTO",
    caption: "WRIST VTO — LUXURY TIMEPIECES & WATCH AR",
    src: "/video/wrist_vto.mp4",
    href: "/tryon",
    objectPositionClass: "object-center",
  },
];

const OFFERINGS: OfferingTile[] = [
  {
    title: "Virtual Try-On",
    image: "/vto_fashion.jpg",
    alt: "Reality Loops Smart Mirror Virtual Try-On for fashion apparel",
    href: "/tryon",
  },
  {
    title: "Furniture AR",
    image: "/vto_furniture.jpg",
    alt: "Augmented reality furniture staging inside luxury showroom",
    href: "/furniture",
  },
  {
    title: "3D Dining Menus",
    image: "/vto_restaurant.jpg",
    alt: "Interactive 3D augmented reality dining menu experience",
    href: "/restaurant",
  },
  {
    title: "AI 3D Forge",
    image: "/vto_forge.jpg",
    alt: "AI-generated 3D asset scanning and spatial inspection",
    href: "/forge",
  },
];

const VTO_PRODUCTION_SHOWCASE: VtoProductionItem[] = [
  {
    eyebrow: "01 / Live Try-On",
    title: "3D Jewellery Try-On",
    videoSrc: "/jewellery-tryon.mp4",
    modelSrc: "/prada_tortoiseshell.glb",
    buttonLabel: "Jewellery Try On",
    href: "/tryon",
    videoFirstDesktop: false,
  },
  {
    eyebrow: "02 / Live Try-On",
    title: "Eyewear Virtual Try-On",
    videoSrc: "/eyewear-vto.mp4",
    modelSrc: "/prada_tortoiseshell.glb",
    buttonLabel: "Eyewear Try On",
    href: "/tryon",
    videoFirstDesktop: true,
  },
];

/**
 * Centered editorial header inspired by luxury fashion houses:
 * - Desktop & tablet (`md+`): centered REALITY LOOPS vector wordmark over horizontal offerings nav.
 * - Phone (`< md`): centered interwoven RL vector mark with clean left hamburger drawer.
 */
function LuxuryHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-[#111317] border-b border-black/10">
      {/* Desktop & Tablet Bar */}
      <div className="hidden md:flex flex-col items-center px-[32px] lg:px-[48px]">
        <div className="w-full flex items-center justify-center py-[18px]">
          <Link href="/" aria-label="Reality Loops Home" className="inline-flex items-center">
            <img
              src="/rl-wordmark.svg"
              alt="REALITY LOOPS"
              width={630}
              height={78}
              className="h-[19px] lg:h-[22px] w-auto block"
            />
          </Link>
        </div>

        <nav aria-label="Primary navigation" className="w-full flex items-center justify-center pb-[14px]">
          <ul className="flex flex-wrap items-center justify-center gap-x-[24px] lg:gap-x-[38px] gap-y-[8px]">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#111317]/85 hover:text-black transition-colors whitespace-nowrap"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Mobile / Phone Bar */}
      <div className="flex md:hidden items-center justify-between h-[60px] px-[18px]">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="w-[36px] h-[36px] flex items-center justify-start text-[#111317]"
        >
          {mobileOpen ? <X className="w-[22px] h-[22px]" /> : <Menu className="w-[22px] h-[22px]" />}
        </button>

        <Link href="/" aria-label="Reality Loops" className="inline-flex items-center justify-center">
          <img
            src="/rl-mark.svg"
            alt="Reality Loops"
            width={344}
            height={322}
            className="h-[34px] w-auto block"
          />
        </Link>

        {/* Spacer keeps the emblem optically centered */}
        <div className="w-[36px]" aria-hidden="true" />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-black/10 bg-white px-[20px] py-[20px]"
        >
          <ul className="flex flex-col gap-[16px]">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block font-sans text-[12px] font-medium uppercase tracking-[0.16em] text-[#111317] py-[4px]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

/**
 * Full-bleed VTO sequential video carousel:
 * plays Fashion VTO -> Eyewear VTO -> Wrist VTO one by one with autoplay,
 * plus compact play/pause and mute controls in the top-right corner and a
 * desktop-only Reality Loops brand badge covering the bottom-right video watermark.
 */
function VtoVideoHeroCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const current = VTO_VIDEOS[activeIdx];

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = isMuted;
  }, [isMuted, activeIdx]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isPlaying) {
      vid.play().catch(() => {
        // Guard against browser autoplay policy rejections
      });
    } else {
      vid.pause();
    }
  }, [isPlaying, activeIdx]);

  const handleVideoEnded = () => {
    setActiveIdx((prev) => (prev + 1) % VTO_VIDEOS.length);
  };

  const handleSelectSlide = (idx: number) => {
    setActiveIdx(idx);
    setIsPlaying(true);
  };

  return (
    <section
      id="hero-vto"
      className="relative w-full h-[68vh] sm:h-[74vh] md:h-[78vh] min-h-[440px] max-h-[820px] bg-black overflow-hidden"
    >
      <video
        key={current.src}
        ref={videoRef}
        src={current.src}
        autoPlay={isPlaying}
        muted={isMuted}
        playsInline
        onEnded={handleVideoEnded}
        className={`w-full h-full object-cover ${current.objectPositionClass}`}
      />

      {/* Desktop-only Reality Loops badge locked to the 16:9 cover bitmap over the Gemini sparkle */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none select-none absolute inset-0 z-10 overflow-hidden"
        style={{ containerType: "size" }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full aspect-video"
          style={{
            width: "max(100cqw, calc(100cqh * 16 / 9))",
            height: "max(100cqh, calc(100cqw * 9 / 16))",
          }}
        >
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-[10px] bg-[#0b0c0e] border border-white/15 px-[1.2%] py-[0.8%] shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
            style={{
              left: "90.6%",
              top: "83.33%",
              minWidth: "8.2%",
              minHeight: "8.6%",
            }}
          >
            <img
              src="/rl-logo-full.svg"
              alt=""
              width={646}
              height={440}
              className="h-[clamp(34px,3.4vw,54px)] w-auto block invert"
            />
          </div>
        </div>
      </div>

      {/* Subtle bottom scrim so white caption and controls stay legible */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

      {/* Bottom-left editorial caption + minimal 3-video progress selector */}
      <div className="absolute bottom-[24px] left-[20px] md:bottom-[32px] md:left-[48px] z-10 flex flex-col gap-[12px] max-w-[75%]">
        <Link
          href={current.href}
          className="font-sans text-[11px] sm:text-[13px] font-medium uppercase tracking-[0.16em] text-white hover:text-white/80 transition-colors"
        >
          {current.caption}
        </Link>

        <div className="flex items-center gap-[8px]">
          {VTO_VIDEOS.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => handleSelectSlide(idx)}
              aria-label={`Play ${slide.title}`}
              className={`h-[2px] transition-all duration-300 ${
                idx === activeIdx ? "w-[36px] bg-white" : "w-[18px] bg-white/40 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Top-right compact Play/Pause & Mute controls */}
      <div className="absolute top-[16px] right-[18px] md:top-[24px] md:right-[36px] z-20 flex items-center gap-[8px]">
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="w-[34px] h-[34px] rounded-full bg-black/45 hover:bg-black/75 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          {isPlaying ? <Pause className="w-[14px] h-[14px]" /> : <Play className="w-[14px] h-[14px] ml-[1px]" />}
        </button>

        <button
          type="button"
          onClick={() => setIsMuted((prev) => !prev)}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="w-[34px] h-[34px] rounded-full bg-black/45 hover:bg-black/75 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-[14px] h-[14px]" /> : <Volume2 className="w-[14px] h-[14px]" />}
        </button>
      </div>
    </section>
  );
}

/**
 * Editorial statement band below the hero video carousel.
 */
function EditorialStatement() {
  return (
    <section className="bg-white pt-[44px] pb-[28px] md:pt-[56px] md:pb-[36px] px-[24px] text-center">
      <p className="font-sans text-[15px] md:text-[17px] font-normal tracking-[0.03em] text-[#111317]">
        Spatial Commerce &amp; Virtual Try-On by Reality Loops
      </p>
    </section>
  );
}

/**
 * Section 2 editorial 4-column photography grid showcasing core Reality Loops offerings.
 */
function OfferingsGrid() {
  return (
    <section
      id="offerings"
      aria-label="Reality Loops Offerings"
      className="bg-white pt-[8px] pb-[64px] md:pb-[88px] px-[20px] md:px-[48px] scroll-mt-[88px]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-[14px] gap-y-[28px] md:gap-x-[22px] md:gap-y-[32px]">
          {OFFERINGS.map((item) => (
            <Link key={item.title} href={item.href} className="group block">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#f4f4f2]">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-[12px] text-center font-sans text-[12px] md:text-[13px] font-normal tracking-[0.02em] text-[#111317] group-hover:text-black/65 transition-colors">
                {item.title}
              </p>
            </Link>
          ))}
        </div>

        <p className="mt-[44px] md:mt-[56px] text-center font-sans text-[13px] md:text-[14px] font-normal tracking-[0.01em] text-[#111317]/60 max-w-xl mx-auto leading-relaxed">
          Crafted for fashion houses, interior ateliers, and hospitality brands delivering tactile 3D experiences without app downloads.
        </p>
      </div>
    </section>
  );
}

/**
 * Section 3 interactive VTO production showcase:
 * - Row 1: 3D canvas left + full-frame VTO video right (3D Jewellery Try-On)
 * - Row 2: Full-frame VTO video left + 3D canvas right (Eyewear Virtual Try-On)
 */
function VtoProductionShowcase({ onOpenEyewear }: { onOpenEyewear: () => void }) {
  return (
    <section
      id="vto-showcase"
      aria-label="Live VTO Production Showcase"
      className="bg-white border-t border-black/10 pt-[56px] md:pt-[72px] pb-[72px] md:pb-[96px] px-[24px] md:px-[48px] scroll-mt-[88px]"
    >
      <div className="max-w-2xl mx-auto text-center mb-[44px] md:mb-[60px]">
        <span className="block font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-[#111317]/50 mb-[12px]">
          Live Production Studio
        </span>
        <h2 className="font-sans text-[24px] sm:text-[28px] md:text-[34px] font-medium tracking-[-0.01em] text-[#111317] mb-[14px]">
          Experience Real-Time 3D &amp; Virtual Try-On
        </h2>
        <p className="font-sans text-[14px] md:text-[15px] text-[#111317]/65 leading-relaxed">
          Compare live camera try-on motion alongside our interactive 3D asset viewer, then launch the studio experience directly in your browser.
        </p>
      </div>

      <div className="max-w-6xl mx-auto space-y-[56px] md:space-y-[84px]">
        {VTO_PRODUCTION_SHOWCASE.map((item, idx) => {
          const videoBlock = (
            <div className={item.videoFirstDesktop ? "md:col-span-3 md:order-1" : "md:col-span-3 md:order-2"}>
              <div className="w-full h-[460px] sm:h-[520px] md:h-[560px] bg-[#131823] overflow-hidden">
                <video
                  src={item.videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover object-[center_48%]"
                />
              </div>
            </div>
          );

          const canvasBlock = (
            <div className={item.videoFirstDesktop ? "md:col-span-2 md:order-2" : "md:col-span-2 md:order-1"}>
              <VtoShowcaseCanvas
                eyebrow={item.eyebrow}
                title={item.title}
                modelSrc={item.modelSrc}
                buttonLabel={item.buttonLabel}
                href={item.href}
                onActivate={idx === 1 ? onOpenEyewear : undefined}
                className="h-[460px] sm:h-[520px] md:h-[560px]"
              />
            </div>
          );

          return (
            <div
              key={item.title}
              id={idx === 0 ? "jewellery-showcase" : "eyewear-showcase"}
              className="grid grid-cols-1 md:grid-cols-5 gap-[28px] md:gap-[40px] lg:gap-[48px] items-center justify-center scroll-mt-[88px]"
            >
              {canvasBlock}
              {videoBlock}
            </div>
          );
        })}
      </div>
    </section>
  );
}

interface FooterLinkItem {
  label: string;
  href: string;
  nativeAnchor?: boolean;
}

interface FaqItem {
  tag: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    tag: "Platform",
    question: "What is Reality Loops and who is it built for?",
    answer:
      "Reality Loops is a browser-native spatial commerce and Virtual Try-On platform built for fashion houses, eyewear and jewellery labels, furniture ateliers, and hospitality brands—enabling interactive 3D and AR experiences without requiring customers to download an app.",
  },
  {
    tag: "Virtual Try-On",
    question: "How does browser-based Fashion, Eyewear & Jewellery VTO work?",
    answer:
      "Our real-time camera tracking maps apparel, eyewear frame, wrist, and jewellery landmarks directly in mobile and desktop browsers. Customers preview scale, fit, and lighting reflections live using GLB and USDZ assets.",
  },
  {
    tag: "AI 3D Forge",
    question: "How does image-to-3D generation work in AI 3D Forge?",
    answer:
      "Upload standard product photography into AI 3D Forge to generate optimized 3D meshes and PBR surface materials exported in GLB and USDZ formats, ready for interactive web viewers and AR placement.",
  },
  {
    tag: "Zero-App AR",
    question: "Do customers need to install an iOS or Android app for AR?",
    answer:
      "No app download is required. Reality Loops runs directly in modern iOS Safari and Android Chrome via WebXR and Quick Look—shoppers tap once on a product page to launch camera try-on or room placement.",
  },
  {
    tag: "Integration",
    question: "I already run on Shopify, WooCommerce, or custom React. Do I need to migrate?",
    answer:
      "No migration is needed. You can embed Reality Loops 3D viewers and AR try-on triggers directly inside existing Shopify, WooCommerce, or custom storefront product pages.",
  },
  {
    tag: "Furniture & Dining",
    question: "How do Furniture AR and 3D Dining Menus work for physical businesses?",
    answer:
      "Furniture ateliers let buyers place true-to-scale pieces directly in their own rooms before purchase, while restaurants present interactive 3D dishes right at the table from a simple QR menu.",
  },
  {
    tag: "Onboarding",
    question: "How can we book a custom 3D showcase or join Partner Studio?",
    answer:
      "Email connect@realityloops.in, call +91 76025-48747, or sign in through Partner Studio to publish interactive 3D catalogs, AR try-on modules, and digital menus.",
  },
];

/**
 * Section 4 monochrome FAQ disclosure accordion positioned directly above the footer.
 * Uses native <details>/<summary> for built-in keyboard navigation and Ctrl+F findability.
 */
function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white border-t border-black/10 py-[64px] md:py-[96px] px-[24px] md:px-[48px] scroll-mt-[88px]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-[44px] lg:gap-[64px] items-start">
        {/* Left column: sticky editorial header and dark contact CTA */}
        <div className="lg:col-span-5 lg:sticky lg:top-[112px]">
          <span className="block font-mono text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-[#111317]/50 mb-[14px]">
            04 / Frequently Asked
          </span>
          <h2
            id="faq-heading"
            className="font-sans text-[28px] sm:text-[34px] md:text-[40px] font-medium tracking-[-0.02em] leading-[1.1] text-[#111317] mb-[16px]"
          >
            Everything you want to know.
          </h2>
          <p className="font-sans text-[14px] md:text-[15px] text-[#111317]/60 leading-relaxed max-w-[380px] mb-[28px]">
            Can&apos;t find your answer? We&apos;re happy to talk through your specific virtual
            try-on or 3D commerce use case.
          </p>

          <div className="bg-[#0b0c0e] text-white p-[24px] md:p-[28px] max-w-[380px]">
            <p className="font-sans text-[13px] md:text-[14px] leading-[1.6] text-white/75 mb-[20px]">
              Have a specific 3D product pipeline in mind or want a custom live demo for your
              brand?
            </p>
            <a
              href="mailto:connect@realityloops.in?subject=Reality%20Loops%20FAQ%20Inquiry"
              className="inline-flex items-center justify-center min-h-[42px] px-[22px] bg-white text-black font-sans text-[11px] font-medium uppercase tracking-[0.16em] hover:bg-white/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Talk to Us
            </a>
          </div>
        </div>

        {/* Right column: native searchable disclosure list */}
        <div className="lg:col-span-7 border-t border-black/10">
          {FAQ_ITEMS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="editorial-faq-details group border-b border-black/10"
            >
              <summary className="flex items-start justify-between gap-[16px] py-[22px] md:py-[26px] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111317]">
                <span className="flex flex-col items-start gap-[8px] pr-[8px]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-[8px] py-[3px] bg-[#111317]/[0.05] text-[#111317]/65">
                    {item.tag}
                  </span>
                  <span className="font-sans text-[15px] sm:text-[16px] md:text-[17px] font-medium leading-[1.4] text-[#111317] group-hover:text-black/75 transition-colors">
                    {item.question}
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="shrink-0 mt-[14px] w-[30px] h-[30px] rounded-full border border-black/15 text-[#111317] group-open:bg-[#111317] group-open:text-white group-open:border-[#111317] flex items-center justify-center transition-colors"
                >
                  <Plus className="w-[14px] h-[14px] transition-transform duration-200 group-open:rotate-45" />
                </span>
              </summary>

              <div className="pb-[24px] pr-[36px] md:pr-[48px]">
                <p className="font-sans text-[14px] md:text-[15px] leading-[1.7] text-[#111317]/65">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

interface FooterColumn {
  heading: string;
  links: FooterLinkItem[];
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Solutions",
    links: [
      { label: "Virtual Try-On", href: "/tryon" },
      { label: "Fashion AR", href: "/fashion" },
      { label: "Furniture AR", href: "/furniture" },
      { label: "Dining 3D", href: "/restaurant" },
      { label: "AI 3D Forge", href: "/forge" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "3D Asset Library", href: "/forge/library" },
      { label: "Partner Studio", href: "/services/login" },
      { label: "Restaurant Portal", href: "/restaurantlogin" },
      { label: "Partner Sign Up", href: "/services/signup" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Featured VTO Reels", href: "#hero-vto", nativeAnchor: true },
      { label: "Offerings Grid", href: "#offerings", nativeAnchor: true },
      { label: "3D Jewellery Try-On", href: "#jewellery-showcase", nativeAnchor: true },
      { label: "Eyewear Virtual Try-On", href: "#eyewear-showcase", nativeAnchor: true },
      { label: "FAQ", href: "#faq", nativeAnchor: true },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Official Email", href: "mailto:connect@realityloops.in", nativeAnchor: true },
      { label: "Helpline Support", href: "tel:+917602548747", nativeAnchor: true },
      {
        label: "Request 3D Demo",
        href: "mailto:connect@realityloops.in?subject=Reality%20Loops%203D%20Demo",
        nativeAnchor: true,
      },
      { label: "Live Studio Showcase", href: "#vto-showcase", nativeAnchor: true },
    ],
  },
];

/**
 * Pure-black editorial SaaS footer with brand lockup, inline newsletter form,
 * 4-column route directory, utility meta bar, and oversized display watermark.
 */
function LuxuryFooter() {
  const emailInputId = useId();
  const statusId = useId();
  const emailInputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setHasError(true);
      setSubscribed(false);
      setStatusMessage("Please enter a valid work email address.");
      emailInputRef.current?.focus();
      return;
    }

    setHasError(false);
    setSubscribed(true);
    setStatusMessage(`Subscribed ${trimmed} for Reality Loops updates.`);
    setEmail("");
  };

  const handleScrollTop = () => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative bg-black text-white overflow-hidden pt-[64px] md:pt-[80px] px-[24px] md:px-[48px]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[48px] lg:gap-[40px] pb-[48px] md:pb-[56px]">
          {/* Left column: inverted white vector logo lockup, summary, email opt-in & highlights */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link
              href="/"
              aria-label="Reality Loops"
              className="inline-flex items-center gap-[12px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <img
                src="/rl-mark.svg"
                alt=""
                width={344}
                height={322}
                className="h-[34px] w-auto block invert"
              />
              <div className="flex flex-col gap-[4px]">
                <img
                  src="/rl-wordmark.svg"
                  alt="REALITY LOOPS"
                  width={630}
                  height={78}
                  className="h-[12px] sm:h-[13px] w-auto block invert"
                />
                <span className="font-sans text-[10px] tracking-[0.06em] text-white/60">
                  Spatial Commerce · WebAR &amp; 3D AI
                </span>
              </div>
            </Link>

            <p className="mt-[18px] font-sans text-[13px] leading-[1.65] text-white/60 max-w-[350px]">
              Real-time spatial commerce and virtual try-on infrastructure connecting modern retail,
              jewellery, and furniture brands with browser-native 3D.
            </p>

            <form
              onSubmit={handleSubscribe}
              noValidate
              aria-label="Newsletter signup"
              className="mt-[24px] w-full max-w-[360px]"
            >
              <label htmlFor={emailInputId} className="sr-only">
                Work email address
              </label>
              <div
                className={`flex items-stretch rounded-[10px] overflow-hidden bg-[#111215] border transition-colors ${
                  hasError
                    ? "border-red-400/75"
                    : "border-white/15 focus-within:border-white/45"
                }`}
              >
                <input
                  ref={emailInputRef}
                  id={emailInputId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="send"
                  required
                  aria-invalid={hasError}
                  aria-describedby={statusId}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (hasError) setHasError(false);
                    if (statusMessage) setStatusMessage("");
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="you@company.com"
                  className="flex-1 min-w-0 min-h-[46px] bg-transparent px-[14px] font-sans text-[16px] md:text-[13px] text-white placeholder:text-white/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 min-h-[46px] bg-white text-black px-[18px] font-sans text-[12px] font-semibold tracking-[0.01em] hover:bg-white/90 active:bg-white/80 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-black"
                >
                  {subscribed ? "Subscribed" : "Subscribe"}
                </button>
              </div>
              <p
                id={statusId}
                role="status"
                aria-live="polite"
                className={`mt-[8px] min-h-[16px] font-sans text-[11px] ${
                  hasError ? "text-red-400" : "text-white/60"
                }`}
              >
                {statusMessage}
              </p>
            </form>

            <div className="mt-[10px] flex flex-wrap items-center gap-x-[12px] gap-y-[6px] font-sans text-[11px] text-white/55">
              <span className="inline-flex items-center gap-[6px]">
                <span className="h-[5px] w-[5px] rounded-full bg-white/75" aria-hidden="true" />
                Zero-App <strong className="font-medium text-white/85">WebAR Engine</strong>
              </span>
              <span aria-hidden="true" className="text-white/25">
                •
              </span>
              <span className="inline-flex items-center gap-[6px]">
                <span className="h-[5px] w-[5px] rounded-full bg-white/75" aria-hidden="true" />
                Real-Time <strong className="font-medium text-white/85">GLB &amp; USDZ</strong>
              </span>
            </div>
          </div>

          {/* Right column: 4 structured directory columns */}
          <nav
            aria-label="Footer"
            className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-x-[24px] gap-y-[32px] lg:pt-[4px]"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="font-sans text-[12px] font-medium text-white mb-[14px]">
                  {col.heading}
                </h3>
                <ul className="space-y-[10px]">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.nativeAnchor ? (
                        <a
                          href={item.href}
                          className="inline-block py-[2px] font-sans text-[12px] text-white/60 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.href}
                          className="inline-block py-[2px] font-sans text-[12px] text-white/60 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Hairline divider + bottom utility meta row */}
        <div className="border-t border-white/10 pt-[22px] pb-[24px] md:pb-[32px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[16px]">
          <p className="font-sans text-[12px] text-white/55">
            © 2026 Reality Loops. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[8px]">
            <a
              href="mailto:connect@realityloops.in"
              className="font-sans text-[12px] text-white/60 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              connect@realityloops.in
            </a>
            <a
              href="tel:+917602548747"
              className="font-sans text-[12px] text-white/60 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              +91 76025-48747
            </a>
            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll to top"
              className="inline-flex items-center gap-[5px] min-h-[32px] px-[6px] font-sans text-[12px] text-white/75 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Top</span>
              <ArrowUp className="w-[12px] h-[12px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Oversized bottom-edge muted watermark matching reference scale */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden select-none pointer-events-none pt-[4px]"
      >
        <p className="font-sans font-bold tracking-[-0.03em] leading-[0.8] text-white/[0.06] text-center whitespace-nowrap text-[clamp(2.85rem,13.2vw,12.2rem)] translate-y-[10%]">
          Reality Loops
        </p>
      </div>
    </footer>
  );
}

export default function HomePage() {
  const [eyewearOpen, setEyewearOpen] = useState(false);
  const [eyewearStream, setEyewearStream] = useState<MediaStream | null>(null);
  const [cameraMessage, setCameraMessage] = useState("");

  const openEyewearTryOn = () => {
    setCameraMessage("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraMessage("Camera access requires a supported browser and a secure HTTPS connection.");
      return;
    }
    // Request permission synchronously from the button gesture, before loading the AR module.
    void navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "user" } } })
      .then((stream) => {
        setEyewearStream(stream);
        setEyewearOpen(true);
      })
      .catch((error: unknown) => {
        const name = error instanceof DOMException ? error.name : "";
        setCameraMessage(name === "NotAllowedError"
          ? "Camera access was blocked. Allow camera access in your browser and tap Eyewear Try On again."
          : "Could not open the camera. Check that a camera is available, then try again.");
      });
  };

  const closeEyewearTryOn = () => {
    eyewearStream?.getTracks().forEach((track) => track.stop());
    setEyewearStream(null);
    setEyewearOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-[#111317] font-sans antialiased">
      <LuxuryHeader />
      <main>
        <VtoVideoHeroCarousel />
        <EditorialStatement />
        <OfferingsGrid />
        <VtoProductionShowcase onOpenEyewear={openEyewearTryOn} />
        <FaqSection />
      </main>
      <LuxuryFooter />
      {cameraMessage && (
        <div role="alert" className="fixed bottom-5 left-1/2 z-[90] w-[min(92vw,520px)] -translate-x-1/2 border border-black/10 bg-white px-5 py-4 text-sm text-[#111317] shadow-xl">
          <div className="flex items-start justify-between gap-4">
            <p>{cameraMessage}</p>
            <button type="button" onClick={() => setCameraMessage("")} aria-label="Dismiss camera message" className="text-black/50 hover:text-black">×</button>
          </div>
        </div>
      )}
      {eyewearOpen && eyewearStream && (
        <EyewearTryOn
          autoStart
          initialStream={eyewearStream}
          onClose={closeEyewearTryOn}
        />
      )}
    </div>
  );
}
