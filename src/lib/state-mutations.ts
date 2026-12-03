// File: src/lib/state-mutations.ts
// Purpose: Pure immutable state transition helpers for Proofs, Completed Track, Proposals, Timelines, and Memory.
// Architecture: Updates tasks, completed track, and Threads-style timeline cleanly with plain natural copy.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

import type {
  DemoAppState,
  MemoryScope,
  ProofKind,
  ScheduleProposalPayload,
} from "@/types/bunon";

export interface SubmittedProofInput {
  kind: ProofKind;
  title: string;
  detail: string;
  urlOrPreview?: string;
  isImagePreview?: boolean;
}

export function applyProofToState(
  prev: DemoAppState,
  targetTaskId: string,
  payload: SubmittedProofInput
): DemoAppState {
  const targetTask =
    prev.tasks.find((t) => t.id === targetTaskId) ?? prev.tasks[0];

  return {
    ...prev,
    tasks: prev.tasks.map((t) =>
      t.id === targetTask.id
        ? {
            ...t,
            status: "DONE",
            substeps: t.substeps.map((s) => ({ ...s, done: true })),
          }
        : t
    ),
    completedTrack: [
      ...prev.completedTrack,
      {
        id: `done-${Date.now()}`,
        goalId: targetTask.goalId,
        title: targetTask.title,
        completedAtLabel: "Today",
        proofSnippet: payload.detail,
        proofKind: payload.kind,
      },
    ],
    timelineEntries: [
      {
        id: `tl-${Date.now()}`,
        goalId: targetTask.goalId,
        shortTime: "Just now",
        entryType: "PROOF",
        proofKind: payload.kind,
        title: payload.title,
        detail: payload.detail,
        urlOrPreview: payload.urlOrPreview,
        isImagePreview: payload.isImagePreview,
        liked: false,
        likeCount: 0,
      },
      ...prev.timelineEntries,
    ],
    messages: [
      ...prev.messages,
      {
        id: `msg-proof-${Date.now()}`,
        conversationScope: targetTask.goalId,
        sender: "system_receipt",
        text: `Saved · "${targetTask.title}" completed and added to your timeline.`,
        timestamp: "7:04 PM",
      },
    ],
  };
}

export function applyApprovedProposalToState(
  prev: DemoAppState,
  proposal: ScheduleProposalPayload
): DemoAppState {
  const tokenId = `undo-${Date.now()}`;
  const target = prev.tasks.find((t) => t.id === proposal.taskId);
  const nextVer = (target?.scheduleVersion ?? 0) + 1;
  const doneSteps = target?.substeps.filter((s) => s.done).length ?? 0;

  return {
    ...prev,
    tasks: prev.tasks.map((t) =>
      t.id === proposal.taskId
        ? {
            ...t,
            scheduleVersion: nextVer,
            scheduledSession: {
              id: `sess-${Date.now()}`,
              label: proposal.targetScheduleLabel,
              timeLabel: proposal.targetTimeLabel,
              version: nextVer,
            },
          }
        : t
    ),
    undoTokens: [
      ...prev.undoTokens,
      {
        id: tokenId,
        taskId: proposal.taskId,
        expectedScheduleVersion: nextVer,
        previousScheduledSession: target?.scheduledSession,
        substepsDoneAtCommit: doneSteps,
        used: false,
      },
    ],
    messages: prev.messages.map((m) =>
      m.proposal?.id === proposal.id
        ? {
            ...m,
            proposal: {
              ...m.proposal,
              decision: "APPROVED",
              undoTokenId: tokenId,
            },
          }
        : m
    ),
  };
}

export function applyPinToggle(prev: DemoAppState, id: string): DemoAppState {
  return {
    ...prev,
    memories: prev.memories.map((m) =>
      m.id === id
        ? { ...m, status: m.status === "PINNED" ? "USER_CONFIRMED" : "PINNED" }
        : m
    ),
  };
}

export function applyMemoryEdit(
  prev: DemoAppState,
  id: string,
  content: string
): DemoAppState {
  return {
    ...prev,
    memories: prev.memories.map((m) =>
      m.id === id ? { ...m, content, updatedLabel: "Edited" } : m
    ),
  };
}

export function applyAddMemory(
  prev: DemoAppState,
  scope: MemoryScope,
  content: string
): DemoAppState {
  return {
    ...prev,
    memories: [
      ...prev.memories,
      {
        id: `mem-${Date.now()}`,
        scope,
        status: "USER_CONFIRMED",
        content,
        updatedLabel: "Added just now",
        usedInRefs: ["Personal context"],
      },
    ],
  };
}

export function applyDayNoteToState(
  prev: DemoAppState,
  title: string,
  detail: string
): DemoAppState {
  return {
    ...prev,
    timelineEntries: [
      {
        id: `note-${Date.now()}`,
        goalId: prev.activeGoalId,
        shortTime: "Just now",
        entryType: "DAY_NOTE",
        title,
        detail,
        liked: false,
        likeCount: 0,
      },
      ...prev.timelineEntries,
    ],
  };
}

export function applyTimelineLikeToggle(
  prev: DemoAppState,
  entryId: string
): DemoAppState {
  return {
    ...prev,
    timelineEntries: prev.timelineEntries.map((e) =>
      e.id === entryId
        ? {
            ...e,
            liked: !e.liked,
            likeCount: e.liked ? Math.max(0, e.likeCount - 1) : e.likeCount + 1,
          }
        : e
    ),
  };
}

export function applyContextFileToState(
  prev: DemoAppState,
  fileName: string,
  sizeLabel: string,
  conversationScope: string
): DemoAppState {
  return {
    ...prev,
    contextFiles: [
      { id: `cf-${Date.now()}`, fileName, sizeLabel, addedAt: "Just now" },
      ...prev.contextFiles,
    ],
    messages: [
      ...prev.messages,
      {
        id: `cf-msg-${Date.now()}`,
        conversationScope,
        sender: "system_receipt",
        text: `Attached "${fileName}" (${sizeLabel}) to your goal notes.`,
        timestamp: "7:04 PM",
      },
    ],
  };
}
