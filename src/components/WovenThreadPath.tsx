// File: src/components/WovenThreadPath.tsx
// Purpose: Vertical "Woven Golden Thread" journey spine connecting completed steps, active beacon, and horizon.
// Architecture: Solid glowing Marigold (#FFB020) rail for completed work transitioning to faded dashed path ahead.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { Check, ChevronDown, ChevronRight } from "lucide-react";
import type { CompletedTrackItem, GoalMeta, GoalTask } from "@/types/bunon";

interface WovenThreadPathProps {
  goal: GoalMeta;
  completedItems: CompletedTrackItem[];
  activeTask: GoalTask | undefined;
  nextUpTask: GoalTask | undefined;
  onFocusTaskInChat: (task: GoalTask) => void;
}

export function WovenThreadPath({
  goal,
  completedItems,
  activeTask,
  nextUpTask,
  onFocusTaskInChat,
}: WovenThreadPathProps) {
  const [expandedProofId, setExpandedProofId] = useState<string | null>(null);

  return (
    <div className="pt-1 pb-4">
      {/* Start Anchor */}
      <div className="relative flex items-start gap-3">
        <div className="w-8 shrink-0 flex flex-col items-center relative self-stretch">
          <span className="mt-1 w-2.5 h-2.5 rounded-full bg-[#FFB020] shadow-[0_0_8px_rgba(255,176,32,0.7)] ring-4 ring-[var(--bg-canvas)] relative z-10" />
          <span
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-3 bottom-0 w-[2px] bg-[#FFB020] shadow-[0_0_10px_rgba(255,176,32,0.45)]"
          />
        </div>
        <div className="pb-5 text-xs font-medium text-[var(--text-secondary)]">
          Day 1 · Started · {goal.startedLabel}
        </div>
      </div>

      {/* Completed Steps along Solid Glowing Marigold Thread */}
      {completedItems.map((item) => {
        const isOpen = expandedProofId === item.id;
        return (
          <div key={item.id} className="relative flex items-start gap-3">
            <div className="w-8 shrink-0 flex flex-col items-center relative self-stretch">
              <span
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#FFB020] shadow-[0_0_10px_rgba(255,176,32,0.45)]"
              />
              <span className="mt-0.5 w-5 h-5 rounded-full bg-[#FFB020] text-[#111111] shadow-[0_0_12px_rgba(255,176,32,0.65)] ring-4 ring-[var(--bg-canvas)] flex items-center justify-center relative z-10">
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
            </div>

            <div className="flex-1 min-w-0 pb-5">
              <button
                type="button"
                onClick={() => setExpandedProofId(isOpen ? null : item.id)}
                className="w-full text-left group cursor-pointer space-y-1"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[13.5px] font-medium leading-snug text-[var(--text-primary)] group-hover:opacity-90">
                    {item.title}
                  </span>
                  <span className="text-[11px] text-[var(--text-secondary)] shrink-0 pt-0.5">
                    {item.completedAtLabel}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1 text-[11px] text-[var(--accent-warm)]/90">
                  <span>Saved proof</span>
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                  />
                </div>
              </button>

              {/* Smooth inline saved proof reveal */}
              <div
                className={`grid transition-all duration-200 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0 mt-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pl-3 py-1 border-l-2 border-[#FFB020]/55 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.proofSnippet}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Active "You are here" Pulse Beacon */}
      <div className="relative flex items-start gap-3">
        <div className="w-8 shrink-0 flex flex-col items-center relative self-stretch">
          <span
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-0 h-3 w-[2px] bg-[#FFB020] shadow-[0_0_10px_rgba(255,176,32,0.5)]"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-6 bottom-0 border-l-2 border-dashed border-black/15 dark:border-white/15"
          />
          <span className="relative z-10 mt-0.5 w-6 h-6 flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-5 w-5 rounded-full bg-[#FFB020]/45" />
            <span className="w-5 h-5 rounded-full bg-[#FFB020]/25 ring-4 ring-[var(--bg-canvas)] flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FFB020] shadow-[0_0_14px_rgba(255,176,32,0.95)]" />
            </span>
          </span>
        </div>

        <div className="flex-1 min-w-0 pb-6 space-y-1.5">
          <span className="text-[11px] font-semibold tracking-wide text-[var(--accent-warm)]">
            You are here
          </span>

          {activeTask ? (
            <button
              type="button"
              onClick={() => onFocusTaskInChat(activeTask)}
              className="w-full rounded-2xl px-3.5 py-3 bg-[var(--bg-surface)] border border-[#FFB020]/35 hover:border-[#FFB020]/65 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-[13.5px] font-semibold leading-snug text-[var(--text-primary)]">
                  {activeTask.title}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <span>
                    {activeTask.substeps.filter((s) => s.done).length}/
                    {activeTask.substeps.length} steps · {activeTask.durationLabel}
                  </span>
                  {activeTask.status === "PARTLY_DONE" && (
                    <span className="text-[#FFB020] font-medium">Partly done</span>
                  )}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--accent-warm)] shrink-0" />
            </button>
          ) : (
            <p className="text-xs text-[var(--text-secondary)]">
              This week&apos;s steps are all woven in. Open Chat whenever you&apos;re ready to
              shape the next one.
            </p>
          )}
        </div>
      </div>

      {/* Upcoming Horizon: Single quiet Next marker along faded dashed thread */}
      {nextUpTask && (
        <div className="relative flex items-start gap-3">
          <div className="w-8 shrink-0 flex flex-col items-center relative self-stretch">
            <span
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 border-l-2 border-dashed border-black/15 dark:border-white/15"
            />
            <span className="mt-1 w-2.5 h-2.5 rounded-full border-2 border-[var(--text-secondary)]/40 bg-[var(--bg-canvas)] relative z-10" />
          </div>
          <div className="flex-1 min-w-0 pb-5 text-xs text-[var(--text-secondary)]">
            <span className="font-medium text-[var(--text-secondary)]">Next: </span>
            <span>{nextUpTask.title}</span>
            <span className="opacity-75"> · {nextUpTask.durationLabel}</span>
          </div>
        </div>
      )}

      {/* Quiet Destination Marker */}
      <div className="relative flex items-start gap-3">
        <div className="w-8 shrink-0 flex flex-col items-center relative">
          <span
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 -top-1 h-2.5 border-l-2 border-dashed border-black/15 dark:border-white/15"
          />
          <span className="relative z-10 text-sm leading-none text-[var(--text-secondary)]/75 mt-0.5 select-none">
            ✦
          </span>
        </div>
        <div className="space-y-0.5">
          <div className="text-xs font-medium text-[var(--text-secondary)]">
            Destination: {goal.title}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]/70">
            {goal.horizonLabel}
          </div>
        </div>
      </div>
    </div>
  );
}
