// File: src/lib/mentor-engine.ts
// Purpose: Goal-scoped next-task selector and plain-language shortcut reply builder.
// Architecture: Pure TypeScript functions handling Today task selection, 20-minute slicing, blockers, and schedule previews.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

import type {
  ChatMessage,
  DemoAppState,
  GoalTask,
  ShortcutIntentId,
} from "@/types/bunon";

export function pickDeterministicNextTask(
  tasks: GoalTask[],
  goalId: string
): {
  current: GoalTask | undefined;
  afterThis: GoalTask[];
} {
  const openTasks = tasks
    .filter((t) => t.goalId === goalId && t.status !== "DONE")
    .sort((a, b) => {
      const aScheduled = a.scheduledSession ? 0 : 1;
      const bScheduled = b.scheduledSession ? 0 : 1;
      if (aScheduled !== bScheduled) return aScheduled - bScheduled;
      return a.order - b.order;
    });

  return {
    current: openTasks[0],
    afterThis: openTasks.slice(1),
  };
}

export function buildShortcutTurn(
  intent: ShortcutIntentId,
  state: DemoAppState
): {
  userLabel: string;
  agentReply: Omit<ChatMessage, "id" | "conversationScope" | "timestamp">;
  sliceTaskId?: string;
  openProofForTaskId?: string;
} {
  const { current } = pickDeterministicNextTask(state.tasks, state.activeGoalId);
  const goalTasks = state.tasks.filter((t) => t.goalId === state.activeGoalId);
  const activeTask = current ?? goalTasks[0] ?? state.tasks[0];
  const nextSub =
    activeTask.substeps.find((s) => !s.done) ?? activeTask.substeps[0];

  switch (intent) {
    case "what_now": {
      if (activeTask.resource_missing) {
        return {
          userLabel: "What do I do now?",
          agentReply: {
            sender: "agent",
            text: `Start with "${nextSub.title}" (${nextSub.durationLabel}) for "${activeTask.title}". You haven't attached a reference link or book for this task yet — share the one you prefer whenever you want, or begin right from your notes.`,
          },
        };
      }
      return {
        userLabel: "What do I do now?",
        agentReply: {
          sender: "agent",
          text: `Focus on one step tonight: "${nextSub.title}" (${nextSub.durationLabel}). ${activeTask.progressSummary} — finishing this next small slice keeps your momentum steady.`,
          resourceLink: activeTask.resourceUrl
            ? {
                url: activeTask.resourceUrl,
                label: activeTask.resourceLabel ?? activeTask.resourceUrl,
              }
            : undefined,
        },
      };
    }

    case "only_20m":
      return {
        userLabel: "I only have 20 minutes",
        sliceTaskId: activeTask.id,
        agentReply: {
          sender: "agent",
          text: `Trimmed tonight down to Step 1 only: "${activeTask.substeps[0].title}" (${activeTask.substeps[0].durationLabel}). Your task is marked Partly done so tonight counts as real progress while the rest stays open for another evening.`,
        },
      };

    case "stuck_pricing":
      return {
        userLabel: "I'm stuck on pricing",
        agentReply: {
          sender: "agent",
          text: "Before we change anything in your plan, what's getting in the way right now?",
          shortcutChips: [
            { id: "blk-1", label: "Don't understand", intent: "blocker_understand" },
            { id: "blk-2", label: "No time", intent: "blocker_time" },
            { id: "blk-3", label: "No resource", intent: "blocker_resource" },
            { id: "blk-4", label: "Unclear", intent: "blocker_unclear" },
          ],
        },
      };

    case "blocker_understand":
      return {
        userLabel: "Don't understand",
        agentReply: {
          sender: "agent",
          text: "Skip future pricing numbers completely tonight. Ask one factual question about the past instead: \"What did you spend last month trying to deal with this problem?\" Write down their exact words — 5 minutes. Does that feel clear to try?",
        },
      };

    case "blocker_time":
      return {
        userLabel: "No time",
        agentReply: {
          sender: "agent",
          text: "Leave pricing out for tonight. Spend 10 minutes asking one shopkeeper or classmate how often the problem happens, jot two quick lines, and call it a night. Sound doable?",
        },
      };

    case "blocker_resource":
      return {
        userLabel: "No resource",
        agentReply: {
          sender: "agent",
          text: "Open your saved guide below and skim just the three sample questions under 'Talk about their life, not your idea' (4 minutes). Want to try one of those?",
          resourceLink: activeTask.resourceUrl
            ? {
                url: activeTask.resourceUrl,
                label: activeTask.resourceLabel ?? activeTask.resourceUrl,
              }
            : undefined,
        },
      };

    case "blocker_unclear":
      return {
        userLabel: "Unclear",
        agentReply: {
          sender: "agent",
          text: "Read this exact one-line prompt out loud: \"Walk me through the last day this problem wasted your time, and how you handled it.\" Don't pitch anything — just write down two quotes.",
        },
      };

    case "schedule_7pm": {
      const prev = activeTask.scheduledSession
        ? `${activeTask.scheduledSession.label} · ${activeTask.scheduledSession.timeLabel}`
        : "Flexible this week (not yet scheduled)";
      return {
        userLabel: "At 7pm tomorrow, do this",
        agentReply: {
          sender: "agent",
          text: "Here is the session preview for tomorrow evening. Approve if you'd like this placed at the top of your Today card at 7:00 PM:",
          proposal: {
            id: `prop-${Date.now()}`,
            taskId: activeTask.id,
            taskTitle: activeTask.title,
            beforeText: prev,
            afterText: "Tomorrow · 7:00 PM – 7:20 PM",
            impactNote:
              "Fits your 7:00 PM evening focus window and puts this step right on Today when you open the app.",
            targetScheduleLabel: "Tomorrow",
            targetTimeLabel: "7:00 PM",
            decision: "PENDING",
          },
        },
      };
    }

    case "open_proof_sheet":
      return {
        userLabel: "Attach proof now",
        openProofForTaskId: activeTask.id,
        agentReply: {
          sender: "agent",
          text: "Opened the proof sheet — drop a quick photo, note, or link and I'll save it to your timeline.",
        },
      };
  }
}
