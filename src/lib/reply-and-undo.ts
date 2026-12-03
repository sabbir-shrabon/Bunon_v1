// File: src/lib/reply-and-undo.ts
// Purpose: Natural Mentor free-text replies, out-of-scope boundaries, and safe schedule undo.
// Architecture: Keeps all responses warm, plain, and free of internal developer or spec terminology.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

import type { ChatMessage, ChatScope, DemoAppState } from "@/types/bunon";
import { buildShortcutTurn } from "@/lib/mentor-engine";

const OUT_OF_SCOPE_PATTERNS = [
  /\bbook\s+(a\s+)?(ticket|flight|bus|train|hotel|uber|ride)\b/i,
  /\bpay\s+(my\s+|a\s+)?(bill|electricity|bkash|nagad|rent|tuition)\b/i,
  /\b(check|read|send)\s+(my\s+|an?\s+)?(email|gmail|inbox|whatsapp|sms)\b/i,
  /\border\s+(food|pizza|biryani|groceries)\b/i,
];

export function buildFreeTextReply(
  rawInput: string,
  scope: ChatScope,
  state: DemoAppState
): Omit<ChatMessage, "id" | "conversationScope" | "timestamp"> {
  const trimmed = rawInput.trim();
  const activeGoal =
    state.goals.find((g) => g.id === state.activeGoalId) ?? state.goals[0];

  if (OUT_OF_SCOPE_PATTERNS.some((regex) => regex.test(trimmed))) {
    return {
      sender: "agent",
      text: `I can't book tickets, pay bills, or check email — I'm ${state.agentName}, your goal mentor rather than a general assistant. Whenever you're ready, we can pick up your next step for "${activeGoal.title}".`,
    };
  }

  if (/what\s+do\s+i\s+do\s+now/i.test(trimmed)) {
    return buildShortcutTurn("what_now", state).agentReply;
  }

  if (/\b(mark\s+(it\s+)?done|i\s+finished\s+it|finished\s+the\s+task)\b/i.test(trimmed)) {
    return {
      sender: "agent",
      text: "Nice progress. Before closing out the final step, attach a quick note, link, or photo so you have a saved record on your timeline.",
      shortcutChips: [
        { id: `proof-${Date.now()}`, label: "Attach proof now", intent: "open_proof_sheet" },
      ],
    };
  }

  if (state.aiBudgetPaused) {
    return {
      sender: "agent",
      text: "Chat coaching is taking a short breather right now, though your Today checklist, scheduling, and proof saving all work normally.",
    };
  }

  if (/[\u0980-\u09FF]/.test(trimmed)) {
    return {
      sender: "agent",
      text: `কোনো চাপ নেই রাফি। আজ রাতে শুধু ২০ মিনিট সময় নিন — পরের ২টি প্রশ্ন শেষ করে ছোট নোট রেখে দিন, প্রাইসিং নিয়ে আজ ভাবতে হবে না।`,
    };
  }

  if (scope.kind === "timeline") {
    return {
      sender: "agent",
      text: `Looking at "${scope.entryTitle}": what stood out most when you reviewed it? We can pull one concrete takeaway from this note into your next 20-minute step.`,
    };
  }

  if (scope.kind === "step") {
    return {
      sender: "agent",
      text: `For "${scope.substepTitle}" (${scope.durationLabel}): keep it simple — focus on concrete past examples, jot down two honest lines, and stop cleanly when your ${scope.durationLabel} is up.`,
    };
  }

  if (scope.kind === "main_mentor") {
    return {
      sender: "agent",
      text: "Sounds meaningful. Before I sketch a starting plan for you to review, tell me two quick things: do you have a fixed target date, and how many minutes feel realistic on a tired weekday evening?",
    };
  }

  return {
    sender: "agent",
    text: `You're doing fine, Rafi. Keep tonight light — take one 20-minute step on "${activeGoal.title}", capture rough notes, and stop before burnout sets in. Want to slice it down or set a time for tomorrow?`,
  };
}

export function executeFieldLevelUndo(
  tokenId: string,
  state: DemoAppState
): { nextState: DemoAppState; summaryNote: string } {
  const token = state.undoTokens.find((t) => t.id === tokenId);
  if (!token || token.used) {
    return {
      nextState: state,
      summaryNote: "Already undone — schedule left as is.",
    };
  }

  const targetTask = state.tasks.find((t) => t.id === token.taskId);
  if (!targetTask) {
    return { nextState: state, summaryNote: "Task not found — nothing changed." };
  }

  if (targetTask.scheduleVersion !== token.expectedScheduleVersion) {
    return {
      nextState: {
        ...state,
        undoTokens: state.undoTokens.map((t) =>
          t.id === tokenId ? { ...t, used: true } : t
        ),
      },
      summaryNote: "Kept newer schedule update made after this session was set.",
    };
  }

  const currentDoneCount = targetTask.substeps.filter((s) => s.done).length;
  const preservedProgress =
    currentDoneCount !== token.substepsDoneAtCommit
      ? " Kept your checked sub-steps intact."
      : "";

  const summaryNote = `Removed 7:00 PM session.${preservedProgress}`;

  return {
    nextState: {
      ...state,
      tasks: state.tasks.map((t) =>
        t.id === targetTask.id
          ? {
              ...t,
              scheduledSession: token.previousScheduledSession,
              scheduleVersion: t.scheduleVersion + 1,
            }
          : t
      ),
      undoTokens: state.undoTokens.map((t) =>
        t.id === tokenId ? { ...t, used: true } : t
      ),
      messages: state.messages.map((m) =>
        m.proposal?.undoTokenId === tokenId
          ? {
              ...m,
              proposal: {
                ...m.proposal,
                undone: true,
                undoReceiptNote: summaryNote,
              },
            }
          : m
      ),
    },
    summaryNote,
  };
}
