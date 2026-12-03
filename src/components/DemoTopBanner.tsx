// File: src/components/DemoTopBanner.tsx
// Purpose: Slim dismissible competition demo strip with Reset button for Aethermind 2026 judges.
// Architecture: Displays "Bunon v3.0 · Round 1 Prototype — Demo: Rafi (Day 14 · SDG 4.4)" above viewport.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import { RotateCcw, X } from "lucide-react";

interface DemoTopBannerProps {
  visible: boolean;
  onReset: () => void;
  onDismiss: () => void;
}

export function DemoTopBanner({
  visible,
  onReset,
  onDismiss,
}: DemoTopBannerProps) {
  if (!visible) return null;

  return (
    <div className="px-2.5 py-1.5 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 text-[10px] text-[var(--text-secondary)] shrink-0">
      <span className="truncate font-medium">
        Bunon v3.0 · Round 1 Prototype — Demo: Rafi (Day 14 · SDG 4.4)
      </span>
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={onReset}
          className="px-2 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-semibold inline-flex items-center gap-1 hover:opacity-90 cursor-pointer"
        >
          <RotateCcw className="w-2.5 h-2.5" />
          Reset
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss demo banner"
          className="p-0.5 rounded hover:bg-[var(--bg-elevated)] text-[var(--text-secondary)] cursor-pointer"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
