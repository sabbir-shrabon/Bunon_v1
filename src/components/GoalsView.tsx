// File: src/components/GoalsView.tsx
// Purpose: Goals tab pairing the top horizontal Goal Slider with The Woven Golden Thread journey spine.
// Architecture: Shows quiet pride progress header and live-synced active task transitioning to Chat on tap.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import { CalendarClock, Plus } from "lucide-react";
import { WovenThreadPath } from "@/components/WovenThreadPath";
import { pickDeterministicNextTask } from "@/lib/mentor-engine";
import type { CompletedTrackItem, GoalMeta, GoalTask } from "@/types/bunon";

interface GoalsViewProps {
  goals: GoalMeta[];
  activeGoalId: string;
  tasks: GoalTask[];
  completedTrack: CompletedTrackItem[];
  onSelectGoal: (goalId: string) => void;
  onFocusTaskInChat: (task: GoalTask) => void;
  onStartNewGoal: () => void;
}

export function GoalsView({
  goals,
  activeGoalId,
  tasks,
  completedTrack,
  onSelectGoal,
  onFocusTaskInChat,
  onStartNewGoal,
}: GoalsViewProps) {
  const selectedGoal = goals.find((g) => g.id === activeGoalId) ?? goals[0];
  const { current: activeTask, afterThis } = pickDeterministicNextTask(
    tasks,
    selectedGoal.id
  );
  const goalCompletedItems = completedTrack.filter(
    (c) => c.goalId === selectedGoal.id
  );

  const scheduledTask = tasks.find(
    (t) => t.goalId === selectedGoal.id && Boolean(t.scheduledSession)
  );
  const nextSessionLabel = scheduledTask?.scheduledSession
    ? `${scheduledTask.scheduledSession.label} · ${scheduledTask.scheduledSession.timeLabel}`
    : selectedGoal.nextSessionHint;

  const milestoneText =
    selectedGoal.milestonesCompleted === 1
      ? "1 milestone behind you"
      : `${selectedGoal.milestonesCompleted} milestones behind you`;

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[var(--bg-canvas)]">
      {/* Top Header + Horizontal Goal Slider */}
      <header className="px-4 pt-3.5 pb-2 border-b border-[var(--border-subtle)] space-y-2.5 shrink-0">
        <h1 className="text-base font-bold tracking-tight text-[var(--text-primary)]">
          Goals
        </h1>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {goals.map((g) => {
            const isSelected = g.id === selectedGoal.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onSelectGoal(g.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                  isSelected
                    ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] font-semibold"
                    : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                }`}
              >
                {g.title}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onStartNewGoal}
            className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap bg-transparent border border-dashed border-[var(--border-dashed)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            New
          </button>
        </div>
      </header>

      {/* Scrollable Woven Golden Thread Body */}
      <div className="bunon-scroll flex-1 overflow-y-auto px-4 py-4 space-y-5">
        {/* Quiet Pride Summary Header */}
        <section className="space-y-1 px-1">
          <h2 className="text-[15px] font-bold tracking-tight text-[var(--text-primary)]">
            {selectedGoal.title}
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {selectedGoal.dayLabel} · {goalCompletedItems.length} steps woven · {milestoneText}
          </p>
          {nextSessionLabel && (
            <div className="pt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--status-live)]">
              <CalendarClock className="w-3.5 h-3.5 shrink-0" />
              <span>Next session: {nextSessionLabel}</span>
            </div>
          )}
        </section>

        <WovenThreadPath
          goal={selectedGoal}
          completedItems={goalCompletedItems}
          activeTask={activeTask}
          nextUpTask={afterThis[0]}
          onFocusTaskInChat={onFocusTaskInChat}
        />
      </div>
    </div>
  );
}
