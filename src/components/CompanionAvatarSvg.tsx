// File: src/components/CompanionAvatarSvg.tsx
// Purpose: Crisp circular Companion Avatar rendering /avatar.jpg consistently across header and sheets.
// Architecture: Unoptimized static image crop with zero fallback SVG illustration clutter.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";

interface CompanionAvatarSvgProps {
  size?: number;
}

export function CompanionAvatarSvg({ size = 54 }: CompanionAvatarSvgProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full overflow-hidden shrink-0 bg-[#141628]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/avatar.jpg"
        alt="Bunon"
        className="h-full w-full rounded-full object-cover object-center select-none"
      />
    </div>
  );
}
