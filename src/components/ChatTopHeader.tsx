// File: src/components/ChatTopHeader.tsx
// Purpose: Top Chat bar with circular [ ≡ ], natural Goal title, floating centered Avatar, and sleek goals pill.
// Architecture: Renders a cohesive dark-glass goal count button (2 ⌄) rotating smoothly when open.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import { ChevronDown, Menu } from "lucide-react";
import { CompanionAvatarSvg } from "@/components/CompanionAvatarSvg";

interface ChatTopHeaderProps {
  agentName: string;
  goalHeaderLabel: string;
  totalGoals: number;
  isGoalsMenuOpen: boolean;
  onOpenDrawer: () => void;
  onOpenAvatarSheet: () => void;
  onToggleGoalsMenu: () => void;
}

export function ChatTopHeader({
  agentName,
  goalHeaderLabel,
  totalGoals,
  isGoalsMenuOpen,
  onOpenDrawer,
  onOpenAvatarSheet,
  onToggleGoalsMenu,
}: ChatTopHeaderProps) {
  return (
    <header className="relative z-30 h-[52px] px-4 flex items-center justify-between bg-[var(--bg-canvas)] shrink-0">
      {/* Left: circular dark [ ≡ ] button + Goal label */}
      <div className="flex items-center gap-2.5 min-w-0 max-w-[66%]">
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open navigation menu"
          className="w-9 h-9 rounded-full bg-[var(--bg-pill-muted)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>
        <span
          title={goalHeaderLabel}
          className="truncate text-[13px] font-medium text-[var(--text-primary)]/90 select-none"
        >
          {goalHeaderLabel}
        </span>
      </div>

      {/* Top-Centered Floating Companion Avatar */}
      <button
        type="button"
        onClick={onOpenAvatarSheet}
        aria-label={`Open ${agentName} companion settings`}
        className="absolute top-1.5 left-1/2 -translate-x-1/2 z-30 w-14 h-14 rounded-full ring-4 ring-[var(--bg-canvas)] bg-[var(--bg-canvas)] flex items-center justify-center shadow-lg cursor-pointer focus:outline-none"
      >
        <CompanionAvatarSvg size={54} />
      </button>

      {/* Right: sleek dark-glass goal count pill (2 ⌄) */}
      <button
        type="button"
        onClick={onToggleGoalsMenu}
        aria-expanded={isGoalsMenuOpen}
        aria-label={`Switch goals (${totalGoals} total)`}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/[0.06] hover:bg-black/10 border border-black/10 text-xs font-medium text-[#111111] dark:bg-white/10 dark:hover:bg-white/15 dark:border-white/10 dark:text-[#F5F5F5] transition-colors shrink-0 cursor-pointer"
      >
        <span>{totalGoals}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isGoalsMenuOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>
    </header>
  );
}
