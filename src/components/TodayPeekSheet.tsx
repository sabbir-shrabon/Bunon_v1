// File: src/components/TodayPeekSheet.tsx
// Purpose: Compact anchored glassy dropdown popover directly beneath the top-right goals button.
// Architecture: Zero filler text; 1-line selectable goal rows with live green dot plus View all goals link.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import type { GoalMeta } from "@/types/bunon";

interface TodayPeekSheetProps {
  open: boolean;
  goals: GoalMeta[];
  activeGoalId: string;
  onClose: () => void;
  onSelectGoal: (goalId: string) => void;
  onJumpToGoals: () => void;
}

export function TodayPeekSheet({
  open,
  goals,
  activeGoalId,
  onClose,
  onSelectGoal,
  onJumpToGoals,
}: TodayPeekSheetProps) {
  if (!open) return null;

  return (
    <>
      {/* Transparent click-outside backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-40"
        onClick={onClose}
      />

      {/* Anchored Glassy Dropdown Popover */}
      <div
        role="menu"
        aria-label="Switch active goal"
        className="absolute top-12 right-4 z-50 w-64 rounded-2xl bg-white/92 dark:bg-[#222222]/90 backdrop-blur-xl border border-black/10 dark:border-white/12 shadow-[0_12px_32px_rgba(0,0,0,0.14)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.6)] p-1.5"
      >
        <div className="space-y-0.5">
          {goals.map((goal) => {
            const isActive = goal.id === activeGoalId;
            return (
              <button
                key={goal.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  onSelectGoal(goal.id);
                  onClose();
                }}
                className={`w-full px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-left text-[13px] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-black/[0.06] dark:bg-white/10 text-[var(--text-primary)] font-medium"
                    : "text-[var(--text-secondary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[var(--text-primary)]"
                }`}
              >
                <span className="truncate">{goal.title}</span>
                {isActive && (
                  <span
                    className="w-2 h-2 rounded-full bg-[#22C55E] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="my-1 border-t border-black/10 dark:border-white/10" />

        <button
          type="button"
          role="menuitem"
          onClick={() => {
            onClose();
            onJumpToGoals();
          }}
          className="w-full px-3 py-2 rounded-xl text-left text-xs font-medium text-[var(--text-secondary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          View all goals →
        </button>
      </div>
    </>
  );
}
