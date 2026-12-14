import type { Metadata } from "next";
import ClientProviders from "@/context/client-providers";
// @ts-ignore
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.realityloops.in"),
  title: {
    default: "Reality Loops",
    template: "%s | Reality Loops",
  },
  description: "Reality Loops — Spatial Commerce, Virtual Try-On & Generative 3D",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black font-sans antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
