// File: src/data/demo-state.ts
// Purpose: Canonical Day 14 mock state for Rafi (2nd-year student in Sylhet) across goals, chat, and timelines.
// Architecture: Pure typed frontend state with natural, plain-language copy and zero backend dependencies.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

import type { DemoAppState } from "@/types/bunon";
import {
  IELTS_COMPLETED_TRACK,
  IELTS_GOAL_META,
  IELTS_MESSAGES,
  IELTS_TASKS,
} from "@/data/ielts-goal-data";
import { INITIAL_MEMORIES } from "@/data/initial-memories";

export function createInitialDemoState(): DemoAppState {
  return {
    agentName: "Bunon",
    theme: "dark",
    settingsLanguage: "en",
    quietHoursEnabled: true,
    aiBudgetPaused: false,
    activeGoalId: "goal-entrepreneur",
    goals: [
      {
        id: "goal-entrepreneur",
        title: "Become an Entrepreneur",
        horizonLabel: "1-year flexible target",
        cycleLabel: "Week 2 · Day 14",
        dayLabel: "Day 14",
        startedLabel: "Nov 19",
        milestonesCompleted: 1,
      },
      IELTS_GOAL_META,
    ],
    tasks: [
      {
        id: "task-validate-problem",
        goalId: "goal-entrepreneur",
        order: 1,
        title: "Validate customer problem (10 interviews)",
        progressSummary: "5/10 done last Tuesday",
        durationLabel: "45m",
        resourceUrl: "https://ycombinator.com/library/6g-how-to-talk-to-users",
        resourceLabel: "ycombinator.com/library/6g-how-to-talk-to-users",
        status: "OPEN",
        slicedTo20m: false,
        scheduleVersion: 0,
        substeps: [
          {
            id: "step-1-ask-2",
            title: "Ask next 2 customer discovery questions (20m slice)",
            durationMinutes: 20,
            durationLabel: "20m",
            done: false,
            isFinalStep: false,
          },
          {
            id: "step-2-wording",
            title: "Note exact wording on willingness-to-pay (skip pricing math for now)",
            durationMinutes: 15,
            durationLabel: "15m",
            done: false,
            isFinalStep: false,
          },
          {
            id: "step-3-save-proof",
            title: "Save interview notes as proof to close Week 2",
            durationMinutes: 10,
            durationLabel: "10m",
            done: false,
            isFinalStep: true,
          },
        ],
      },
      {
        id: "task-draft-hypothesis",
        goalId: "goal-entrepreneur",
        order: 2,
        title: "Draft 1-page problem & pricing hypothesis",
        progressSummary: "After interviews",
        durationLabel: "25m",
        resource_missing: true,
        status: "OPEN",
        scheduleVersion: 0,
        substeps: [
          {
            id: "step-h1-pains",
            title: "Summarize top 2 recurring customer pain quotes from Sylhet notes",
            durationMinutes: 15,
            durationLabel: "15m",
            done: false,
            isFinalStep: false,
          },
          {
            id: "step-h2-proof",
            title: "Save 1-page problem & pricing hypothesis note",
            durationMinutes: 10,
            durationLabel: "10m",
            done: false,
            isFinalStep: true,
          },
        ],
      },
      ...IELTS_TASKS,
    ],
    completedTrack: [
      {
        id: "done-ent-1",
        goalId: "goal-entrepreneur",
        title: "Picked 3 real problems around SUST & Zindabazar",
        completedAtLabel: "Day 2",
        proofSnippet:
          "Compared everyday bottlenecks across stationery shops, student tutors, and hostel mess ledgers near SUST gate.",
        proofKind: "LINK",
      },
      {
        id: "done-ent-2",
        goalId: "goal-entrepreneur",
        title: "Listed 10 local shopkeepers & student tutors to interview",
        completedAtLabel: "Day 4",
        proofSnippet:
          "Built a warm contact sheet of 6 Zindabazar shop owners and 4 campus tutors with evening visit times.",
        proofKind: "NOTE",
      },
      {
        id: "done-ent-3",
        goalId: "goal-entrepreneur",
        title: "Documented top 3 pain points in Sylhet",
        completedAtLabel: "Day 6",
        proofSnippet:
          "Focused on handwritten credit notebooks and nightly stock counts costing shopkeepers ~3 hours every week.",
        proofKind: "NOTE",
      },
      {
        id: "done-ent-4",
        goalId: "goal-entrepreneur",
        title: "Completed first 5 customer discovery interviews",
        completedAtLabel: "Last Tue",
        proofSnippet:
          "Spoke with 3 stationery shopkeepers and 2 student tutors — kept pricing math separate and gathered honest stories.",
        proofKind: "NOTE",
      },
      ...IELTS_COMPLETED_TRACK,
    ],
    messages: [
      {
        id: "msg-user-comeback",
        conversationScope: "goal-entrepreneur",
        sender: "user",
        text: "I missed three days. I don't know what to do now.",
        timestamp: "7:00 PM",
      },
      {
        id: "msg-bunon-comeback",
        conversationScope: "goal-entrepreneur",
        sender: "agent",
        text: "Welcome back. You didn't fail. Last Tuesday you finished 5 out of 10 customer questions. You only have 20 minutes tonight, and pricing usually slows you down — so tonight, just do the next 2 questions. Here's your guide link. 20 minutes.",
        timestamp: "7:00 PM",
        resourceLink: {
          url: "https://ycombinator.com/library/6g-how-to-talk-to-users",
          label: "ycombinator.com/library/6g-how-to-talk-to-users",
        },
        usedMemoriesCount: 4,
        shortcutChips: [
          { id: "chip-what-now", label: "What do I do now?", intent: "what_now" },
          { id: "chip-20m", label: "I only have 20 minutes", intent: "only_20m" },
          { id: "chip-stuck", label: "I'm stuck on pricing", intent: "stuck_pricing" },
          { id: "chip-7pm", label: "At 7pm tomorrow, do this", intent: "schedule_7pm" },
        ],
      },
      ...IELTS_MESSAGES,
      {
        id: "msg-main-mentor-welcome",
        conversationScope: "main_mentor",
        sender: "agent",
        text: "Welcome to Main chat. You can talk through a brand-new goal here or step back and look across your active goals whenever your week feels crowded.",
        timestamp: "6:55 PM",
      },
    ],
    memories: INITIAL_MEMORIES,
    timelineEntries: [
      {
        id: "tl-tuesday-proof",
        goalId: "goal-entrepreneur",
        shortTime: "Last Tue",
        entryType: "PROOF",
        proofKind: "NOTE",
        title: "5/10 Customer Discovery Notes — Campus & Zindabazar",
        detail:
          "Spoke with 3 stationery shopkeepers and 2 student tutors in Sylhet. Tracking credit sales in paper notebooks costs them roughly 3 hours every week.",
        liked: true,
        likeCount: 2,
      },
      {
        id: "tl-tuesday-note",
        goalId: "goal-entrepreneur",
        shortTime: "Last Tue",
        entryType: "DAY_NOTE",
        title: "Keep discovery separate from pricing",
        detail:
          "Paused after interview #5 when hypothetical pricing questions made people hesitant. Keeping discovery focused on past habits worked much better.",
        liked: false,
        likeCount: 1,
      },
      {
        id: "tl-ielts-speaking",
        goalId: "goal-ielts",
        shortTime: "3d ago",
        entryType: "PROOF",
        proofKind: "NOTE",
        title: "3 Speaking Part 2 Cue-Card Recordings",
        detail:
          "Completed three full 2-minute runs without pausing early. Recording on phone and noting filler words right after felt calm and repeatable.",
        liked: false,
        likeCount: 1,
      },
      {
        id: "tl-week1-close",
        goalId: "goal-entrepreneur",
        shortTime: "Wk 1",
        entryType: "MILESTONE",
        proofKind: "LINK",
        title: "Week 1 Finished — 3 Local Business Problems Mapped",
        detail:
          "Wrapped up all three opening tasks ahead of schedule and narrowed down to small retail inventory and credit tracking.",
        urlOrPreview: "https://docs.example.com/rafi-sylhet-problem-matrix",
        liked: true,
        likeCount: 3,
      },
    ],
    undoTokens: [],
    contextFiles: [],
  };
}
