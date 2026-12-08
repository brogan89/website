import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { CursorGlow } from "@/components/CursorGlow";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

// Self-hosted (Google Fonts, OFL) so CI builds don't depend on fetching fonts.google.com.
// shortcut: latin subset only, the files next/font/google used to preload; add latin-ext if accented text appears.
const orbitron = localFont({ src: "./fonts/orbitron-latin.woff2", weight: "700 900", variable: "--font-orbitron", display: "swap" });
const grotesk = localFont({ src: "./fonts/space-grotesk-latin.woff2", weight: "300 700", variable: "--font-grotesk", display: "swap" });
const jetbrains = localFont({ src: "./fonts/jetbrains-mono-latin.woff2", weight: "100 800", variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  title: "Brogan King // Projects",
  description: "Game dev, engine builder and musician. Speed Golf Royale, Mainframe Engine, Mainframe Harness and Dolphin Drive.",
};

export const viewport: Viewport = { themeColor: "#05050c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${orbitron.variable} ${grotesk.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh antialiased">
        <div className="bg-grid" aria-hidden="true" />
        <MotionProvider>
          <CursorGlow />
          {children}
        </MotionProvider>
        <div className="scanlines" aria-hidden="true" />
        <div className="noise" aria-hidden="true" />
      </body>
    </html>
  );
}
