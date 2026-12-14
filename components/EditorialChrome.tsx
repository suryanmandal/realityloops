"use client";

import React, { useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Menu, X } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Virtual Try-On", href: "/tryon" },
  { label: "Furniture AR", href: "/furniture" },
  { label: "Dining 3D", href: "/restaurant" },
  { label: "AI 3D Forge", href: "/forge" },
  { label: "3D Library", href: "/forge/library" },
  { label: "About Us", href: "/about" },
  { label: "Partner Studio", href: "/services/login" },
];

interface FooterLinkItem {
  label: string;
  href: string;
  nativeAnchor?: boolean;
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
      { label: "About Us", href: "/about" },
      { label: "3D Asset Library", href: "/forge/library" },
      { label: "Partner Studio", href: "/services/login" },
      { label: "Restaurant Portal", href: "/restaurantlogin" },
      { label: "Partner Sign Up", href: "/services/signup" },
    ],
  },
  {
    heading: "Explore",
    links: [
      { label: "Featured VTO Reels", href: "/#hero-vto" },
      { label: "Offerings Grid", href: "/#offerings" },
      { label: "3D Jewellery Try-On", href: "/#jewellery-showcase" },
      { label: "Eyewear Virtual Try-On", href: "/#eyewear-showcase" },
      { label: "FAQ", href: "/#faq" },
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
      { label: "Live Studio Showcase", href: "/#vto-showcase" },
    ],
  },
];

/**
 * Centered editorial header inspired by luxury fashion houses:
 * - Desktop & tablet (`md+`): centered REALITY LOOPS vector wordmark over horizontal offerings nav.
 * - Phone (`< md`): centered interwoven RL vector mark with clean left hamburger drawer.
 */
export function LuxuryHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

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

        <nav aria-label="Primary" className="w-full flex items-center justify-center pb-[14px]">
          <ul className="flex flex-wrap items-center justify-center gap-x-[22px] lg:gap-x-[34px] gap-y-[8px]">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-black underline underline-offset-[6px]"
                        : "text-[#111317]/80 hover:text-black"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Mobile / Phone Bar */}
      <div className="flex md:hidden items-center justify-between h-[60px] px-[18px]">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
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
        <nav aria-label="Mobile" className="md:hidden border-t border-black/10 bg-white px-[20px] py-[20px]">
          <ul className="flex flex-col gap-[16px]">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`block font-sans text-[12px] font-medium uppercase tracking-[0.16em] py-[4px] ${
                      isActive ? "text-black underline underline-offset-4" : "text-[#111317]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}

/**
 * Pure-black editorial SaaS footer with brand lockup, inline newsletter form,
 * 4-column route directory, utility meta bar, and oversized display watermark.
 */
export function LuxuryFooter() {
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
