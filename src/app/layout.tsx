// File: src/app/layout.tsx
// Purpose: Root application HTML shell defaulting to Dark Mode (#111111).
// Architecture: Static-export-safe layout configuring metadata and dark-first theme class.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bunon v3.0 — Goal Execution Mentor | Team nullPointers",
  description:
    "Round 1 static prototype for Aethermind 2026 (Category 2.6: Education / Edtech — UN SDG Target 4.4) by Team nullPointers (SUST, Sylhet).",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <body className="min-h-dvh h-full m-0 p-0 selection:bg-[#E88D34]/25">
        {children}
      </body>
    </html>
  );
}
