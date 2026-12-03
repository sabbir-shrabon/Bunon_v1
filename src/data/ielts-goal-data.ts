// File: src/data/ielts-goal-data.ts
// Purpose: Secondary sample goal data ("Crack IELTS 7.5") for interactive goal switching in Goals and Side chats.
// Architecture: Provides active tasks, completed track history, and initial subchat messages for Rafi's IELTS goal.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

import type {
  ChatMessage,
  CompletedTrackItem,
  GoalMeta,
  GoalTask,
} from "@/types/bunon";

export const IELTS_GOAL_META: GoalMeta = {
  id: "goal-ielts",
  title: "Crack IELTS 7.5",
  horizonLabel: "4-month target",
  cycleLabel: "Week 3 · Day 19",
  dayLabel: "Day 19",
  startedLabel: "Nov 14",
  milestonesCompleted: 2,
  nextSessionHint: "Thu · 8:30 PM",
};

export const IELTS_TASKS: GoalTask[] = [
  {
    id: "task-ielts-reading",
    goalId: "goal-ielts",
    order: 1,
    title: "Fix Reading True / False / Not Given traps",
    progressSummary: "Cambridge 18 · Test 2",
    durationLabel: "35m",
    resourceLabel: "Cambridge IELTS 18 · Academic Reading Test 2",
    status: "OPEN",
    scheduleVersion: 0,
    substeps: [
      {
        id: "step-ielts-r1",
        title: "Solve Passage 1 timed without dictionary",
        durationMinutes: 18,
        durationLabel: "18m",
        done: false,
        isFinalStep: false,
      },
      {
        id: "step-ielts-r2",
        title: "Write 1-line reason for every Not Given answer",
        durationMinutes: 10,
        durationLabel: "10m",
        done: false,
        isFinalStep: false,
      },
      {
        id: "step-ielts-r3",
        title: "Save score and mistake note",
        durationMinutes: 7,
        durationLabel: "7m",
        done: false,
        isFinalStep: true,
      },
    ],
  },
  {
    id: "task-ielts-writing",
    goalId: "goal-ielts",
    order: 2,
    title: "Outline 1 Task 2 essay on university skill gaps",
    progressSummary: "Up next after Reading",
    durationLabel: "20m",
    resource_missing: true,
    status: "OPEN",
    scheduleVersion: 0,
    substeps: [
      {
        id: "step-ielts-w1",
        title: "Draft clear 2-sentence thesis and 2 body topic lines",
        durationMinutes: 12,
        durationLabel: "12m",
        done: false,
        isFinalStep: false,
      },
      {
        id: "step-ielts-w2",
        title: "Save outline note to close task",
        durationMinutes: 8,
        durationLabel: "8m",
        done: false,
        isFinalStep: true,
      },
    ],
  },
];

export const IELTS_COMPLETED_TRACK: CompletedTrackItem[] = [
  {
    id: "done-ielts-3",
    goalId: "goal-ielts",
    title: "Full Cambridge 18 Listening baseline diagnostic",
    completedAtLabel: "Day 4",
    proofSnippet: "Scored 31/40 (Band 7.0) — flagged Section 3 map distractors to review later.",
    proofKind: "NOTE",
  },
  {
    id: "done-ielts-2",
    goalId: "goal-ielts",
    title: "Self-audited 2 Task 2 essays for paragraph cohesion",
    completedAtLabel: "Day 10",
    proofSnippet: "Replaced repetitive transition phrases and sharpened topic sentences across both essays.",
    proofKind: "LINK",
  },
  {
    id: "done-ielts-1",
    goalId: "goal-ielts",
    title: "Recorded 3 Speaking Part 2 cue-card 2-minute runs",
    completedAtLabel: "3d ago",
    proofSnippet: "Spoke the full two minutes smoothly on local hometown and mentor prompts without freezing.",
    proofKind: "NOTE",
  },
];

export const IELTS_MESSAGES: ChatMessage[] = [
  {
    id: "msg-ielts-welcome",
    conversationScope: "goal-ielts",
    sender: "agent",
    text: "Your Listening baseline is already at 7.0. Tonight's single focus for Reading is separating False (contradicts the text) from Not Given (never stated). Ready for an 18-minute passage?",
    timestamp: "6:40 PM",
    shortcutChips: [
      { id: "ielts-now", label: "What do I do now?", intent: "what_now" },
      { id: "ielts-20m", label: "I only have 20 minutes", intent: "only_20m" },
      { id: "ielts-7pm", label: "At 7pm tomorrow, do this", intent: "schedule_7pm" },
    ],
  },
];
