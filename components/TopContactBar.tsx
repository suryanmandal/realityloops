import React from "react";

interface TopContactBarProps {
  /** Align inner container with either full-bleed homepage padding or max-w-7xl subpage navbar */
  contained?: boolean;
}

/**
 * Slim top utility navbar displaying support phone and email CTA above the primary navigation bar.
 */
export default function TopContactBar({ contained = false }: TopContactBarProps) {
  return (
    <div className="w-full bg-[#05070a]/95 border-b border-white/10 text-white relative z-20">
      <div
        className={`flex items-center justify-end gap-[14px] sm:gap-[22px] py-[7px] ${
          contained ? "max-w-7xl mx-auto px-[16px]" : "px-24 md:px-48"
        }`}
      >
        <a
          href="tel:+917602548747"
          className="inline-flex items-center gap-[6px] font-mono text-[11px] sm:text-[12px] tracking-wide text-white/75 hover:text-white transition-colors whitespace-nowrap"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[13px] h-[13px] text-white/50 flex-shrink-0"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>+91 76025-48747</span>
        </a>

        <a
          href="mailto:connect@realityloops.in"
          className="inline-flex items-center gap-[7px] px-[12px] py-[5px] rounded-[6px] bg-[#00FFC2]/[0.08] border border-[#00FFC2]/35 font-mono text-[11px] sm:text-[12px] tracking-wide text-[#00FFC2] hover:bg-[#00FFC2]/15 hover:border-[#00FFC2]/65 transition-colors whitespace-nowrap"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[13px] h-[13px] flex-shrink-0"
            aria-hidden="true"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span>connect@realityloops.in</span>
        </a>
      </div>
    </div>
  );
}
