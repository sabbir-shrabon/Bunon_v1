// File: next.config.ts
// Purpose: Static export Next.js 16 configuration for Bunon v3.0 Round 1 prototype.
// Compliance: Enforces output: 'export' and unoptimized images with zero server/API runtime.
// Team: nullPointers (SUST, Sylhet) — Aethermind 2026 (Category 2.6 · UN SDG 4.4).

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
