import React from "react";

interface BrandLogoProps {
  /** Visual size preset for navbar, footer, or hero/sidebar placements */
  size?: "sm" | "md" | "lg";
  /** Surface contrast mode: keeps transparent background and inverts strokes/text on light backgrounds */
  surface?: "dark" | "light";
  className?: string;
}

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-8 md:h-9 w-auto",
  md: "h-10 md:h-11 w-auto",
  lg: "h-14 md:h-16 w-auto",
};

/**
 * Framed rectangular REALITYLOOPS wordmark badge with a transparent interior,
 * crisp outer stroke, and vector-outlined condensed uppercase lettering.
 */
export default function BrandLogo({
  size = "md",
  surface = "dark",
  className = "",
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center bg-transparent select-none transition-all duration-300 ${
        surface === "dark" ? "hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.35)]" : ""
      } ${className}`}
    >
      <img
        src="/realityloops-logo.svg"
        alt="REALITYLOOPS"
        width={608}
        height={134}
        className={`block ${sizeClasses[size]} ${surface === "light" ? "invert" : ""}`}
      />
    </span>
  );
}
