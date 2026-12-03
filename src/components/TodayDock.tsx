// File: src/components/TodayDock.tsx
// Purpose: Absolute glassy Today pop-over card floating at top-[46px] with zero layout shift behind it.
// Architecture: Clears the bottom rim of the top-centered 56px avatar (pt-4 + mt-1.5 pill) while expanding smoothly.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import { Check, ChevronDown, ExternalLink } from "lucide-react";
import type { GoalTask, SubStep } from "@/types/bunon";

interface TodayDockProps {
  agentName: string;
  task: GoalTask | undefined;
  expanded: boolean;
  onOpenAvatarSheet: () => void;
  onToggleExpanded: () => void;
  onToggleSubstep: (task: GoalTask, substep: SubStep) => void;
  onTalkAboutSubstep: (task: GoalTask, substep: SubStep) => void;
}

export function TodayDock({
  agentName,
  task,
  expanded,
  onOpenAvatarSheet,
  onToggleExpanded,
  onToggleSubstep,
  onTalkAboutSubstep,
}: TodayDockProps) {
  return (
    <section
      aria-label="Today focus card"
      onClick={(e) => e.stopPropagation()}
      className={`absolute top-[46px] inset-x-4 z-20 pointer-events-auto rounded-2xl bg-white/75 dark:bg-[#242424]/70 backdrop-blur-xl border border-black/10 dark:border-white/12 shadow-[0_12px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.55)] px-4 pt-4 transition-all duration-300 ease-out ${
        expanded ? "pb-3.5" : "pb-2.5"
      }`}
    >
      {/* Top Row: light-grey Today pill (green corner dot), cleared Bunon pill (mt-1.5), [ v ] square */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative inline-flex items-center bg-[#D4D4D8] text-[#111111] font-semibold text-xs px-2.5 py-1 rounded-md shrink-0 select-none">
            Today
            <span
              className="w-2.5 h-2.5 rounded-full bg-[#22C55E] absolute -top-1 -right-1 ring-2 ring-white dark:ring-[#242424]"
              aria-hidden="true"
            />
          </span>
          {task?.status === "PARTLY_DONE" && expanded && (
            <span className="truncate text-[10px] font-medium px-1.5 py-0.5 rounded bg-[#FFB020]/20 text-[#FFB020]">
              Partly done
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenAvatarSheet}
          className="mt-1.5 px-2.5 py-0.5 rounded-full bg-black/10 dark:bg-white/[0.08] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          {agentName}
        </button>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onToggleExpanded}
            aria-expanded={expanded}
            aria-label={expanded ? "Collapse Today card" : "Expand Today card"}
            className="w-6 h-6 rounded-md bg-[#D4D4D8] text-[#111111] flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
          >
            <ChevronDown
              className={`w-3.5 h-3.5 stroke-[2.6] transition-transform duration-300 ease-out ${
                expanded ? "rotate-0" : "-rotate-90"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Slim Glassy 1-Line Collapsed Bar */}
      {!expanded && (
        <button
          type="button"
          onClick={onToggleExpanded}
          className="w-full pt-2 text-left flex items-center justify-between gap-2 cursor-pointer"
        >
          <span className="truncate text-xs font-semibold text-[var(--text-primary)]">
            {task ? task.title : "All tasks for this week are saved"}
          </span>
          {task && (
            <span className="text-[11px] text-[var(--text-secondary)] shrink-0">
              {task.substeps.filter((s) => s.done).length}/{task.substeps.length}
            </span>
          )}
        </button>
      )}

      {/* Smoothly Animated Expanded Body */}
      <div
        className={`grid transition-all duration-300 ease-out ${
          expanded ? "grid-rows-[1fr] opacity-100 pt-2.5" : "grid-rows-[0fr] opacity-0 pt-0"
        }`}
      >
        <div className="overflow-hidden space-y-2">
          {!task ? (
            <div className="py-1 text-xs text-[var(--text-secondary)] flex items-center gap-2">
              <span className="w-4 h-4 rounded-sm bg-[#FFB020] text-[#111111] inline-flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 stroke-[2.75]" />
              </span>
              <span>Week complete — every task has saved proof on your timeline.</span>
            </div>
          ) : (
            <>
              <div className="space-y-0.5">
                <h2 className="text-[14px] font-bold leading-snug text-[var(--text-primary)]">
                  {task.title}
                </h2>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[var(--text-secondary)]">
                  <span>{task.progressSummary}</span>
                  {task.resourceUrl && (
                    <a
                      href={task.resourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline decoration-[var(--border-dashed)] hover:text-[var(--text-primary)] max-w-[220px] truncate"
                    >
                      <span className="truncate">{task.resourceLabel}</span>
                      <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                    </a>
                  )}
                  {task.resource_missing && (
                    <span className="italic">No link attached yet — share yours in chat</span>
                  )}
                </div>
              </div>

              <ul className="space-y-2 pt-0.5">
                {task.substeps.map((sub) => {
                  const dimmed = Boolean(
                    task.slicedTo20m && sub.id !== task.substeps[0]?.id && !sub.done
                  );
                  return (
                    <li
                      key={sub.id}
                      className={`flex items-baseline justify-between gap-3 transition-opacity ${
                        dimmed ? "opacity-50" : "opacity-100"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleSubstep(task, sub)}
                        className="flex items-start gap-2.5 text-left min-w-0 flex-1 cursor-pointer group"
                      >
                        <span
                          className={`mt-1 w-3 h-3 rounded-[2px] flex items-center justify-center shrink-0 transition-colors ${
                            sub.done
                              ? "bg-[#FFB020] text-[#111111]"
                              : "bg-[var(--text-primary)]/85 group-hover:bg-[var(--text-primary)]"
                          }`}
                        >
                          {sub.done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </span>
                        <span className="min-w-0 flex-1 text-[13px] leading-snug">
                          <span
                            className={
                              sub.done
                                ? "line-through text-[var(--text-secondary)]"
                                : "text-[var(--text-primary)]/95"
                            }
                          >
                            {sub.title}
                          </span>
                          <span className="text-[var(--text-secondary)]">
                            {" "}
                            · {sub.durationLabel}
                          </span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onTalkAboutSubstep(task, sub)}
                        className="shrink-0 text-[11px] font-medium text-[var(--accent-warm)] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        Talk about it ↪
                      </button>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
