// File: src/components/SecondaryViews.tsx
// Purpose: Renders non-Chat primary views (Memory, Settings, Timelines, and Goals) cleanly.
// Architecture: Keeps page.tsx focused on the floating Today Card + full-height ChatStream layout (< 215 lines).
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import { GoalsView } from "@/components/GoalsView";
import { MemoryView } from "@/components/MemoryView";
import { SettingsView } from "@/components/SettingsView";
import { TimelinesView } from "@/components/TimelinesView";
import {
  applyAddMemory,
  applyDayNoteToState,
  applyMemoryEdit,
  applyPinToggle,
  applyTimelineLikeToggle,
} from "@/lib/state-mutations";
import type {
  DemoAppState,
  GoalTask,
  OverlayScreen,
  PrimaryTab,
  ThemeMode,
  TimelineEntry,
} from "@/types/bunon";

interface SecondaryViewsProps {
  state: DemoAppState;
  activeTab: PrimaryTab;
  overlayScreen: OverlayScreen;
  setState: React.Dispatch<React.SetStateAction<DemoAppState>>;
  onBackFromOverlay: () => void;
  onSetTheme: (mode: ThemeMode) => void;
  onSelectGoal: (goalId: string) => void;
  onFocusTaskInChat: (task: GoalTask) => void;
  onStartNewGoal: () => void;
  onDiscussTimelineEntry: (entry: TimelineEntry) => void;
}

export function SecondaryViews({
  state,
  activeTab,
  overlayScreen,
  setState,
  onBackFromOverlay,
  onSetTheme,
  onSelectGoal,
  onFocusTaskInChat,
  onStartNewGoal,
  onDiscussTimelineEntry,
}: SecondaryViewsProps) {
  if (overlayScreen === "memory") {
    return (
      <MemoryView
        agentName={state.agentName}
        memories={state.memories}
        onBack={onBackFromOverlay}
        onTogglePin={(id) => setState((p) => applyPinToggle(p, id))}
        onEditMemory={(id, text) => setState((p) => applyMemoryEdit(p, id, text))}
        onAddMemory={(scope, text) => setState((p) => applyAddMemory(p, scope, text))}
        onForgetMemory={(id) =>
          setState((p) => ({ ...p, memories: p.memories.filter((m) => m.id !== id) }))
        }
      />
    );
  }

  if (overlayScreen === "settings") {
    return (
      <SettingsView
        agentName={state.agentName}
        theme={state.theme}
        settingsLanguage={state.settingsLanguage}
        quietHoursEnabled={state.quietHoursEnabled}
        aiBudgetPaused={state.aiBudgetPaused}
        onBack={onBackFromOverlay}
        onSetTheme={onSetTheme}
        onSetSettingsLanguage={(settingsLanguage) =>
          setState((p) => ({ ...p, settingsLanguage }))
        }
        onRenameAgent={(agentName) => setState((p) => ({ ...p, agentName }))}
        onToggleQuietHours={() =>
          setState((p) => ({ ...p, quietHoursEnabled: !p.quietHoursEnabled }))
        }
        onToggleAiBudgetPaused={() =>
          setState((p) => ({ ...p, aiBudgetPaused: !p.aiBudgetPaused }))
        }
      />
    );
  }

  if (activeTab === "timelines") {
    return (
      <TimelinesView
        entries={state.timelineEntries}
        onAddDayNote={(t, d) => setState((p) => applyDayNoteToState(p, t, d))}
        onToggleLike={(id) => setState((p) => applyTimelineLikeToggle(p, id))}
        onDiscussEntry={onDiscussTimelineEntry}
      />
    );
  }

  return (
    <GoalsView
      goals={state.goals}
      activeGoalId={state.activeGoalId}
      tasks={state.tasks}
      completedTrack={state.completedTrack}
      onSelectGoal={onSelectGoal}
      onFocusTaskInChat={onFocusTaskInChat}
      onStartNewGoal={onStartNewGoal}
    />
  );
}
