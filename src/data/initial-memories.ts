// File: src/data/initial-memories.ts
// Purpose: Human-written notebook memories for Rafi grouped naturally across who he is, goals, and habits.
// Architecture: Pure typed frontend state with zero technical labels shown in the reading view.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

import type { MemoryItem } from "@/types/bunon";

export const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: "mem-1-student",
    scope: "PERSON",
    status: "PINNED",
    content: "Second-year university student in Sylhet.",
    updatedLabel: "Kept close",
    usedInRefs: ["Evening rhythm"],
  },
  {
    id: "mem-2-evening",
    scope: "PERSON",
    status: "PINNED",
    content: "Best focus window is in the evening around 7:00 PM.",
    updatedLabel: "Kept close",
    usedInRefs: ["Evening schedule"],
  },
  {
    id: "mem-3-venture",
    scope: "GOAL",
    status: "PINNED",
    content:
      "Become an entrepreneur within one year — building something real without feeling lost alone.",
    updatedLabel: "Kept close",
    usedInRefs: ["Become an Entrepreneur"],
  },
  {
    id: "mem-4-interviews",
    scope: "GOAL",
    status: "OBSERVED",
    content: "Finished 5 of 10 customer discovery questions last Tuesday.",
    updatedLabel: "Last Tuesday",
    usedInRefs: ["Current week"],
  },
  {
    id: "mem-5-slices",
    scope: "DOMAIN",
    status: "USER_CONFIRMED",
    content: "20-minute slices work much better than long sessions when you're tired.",
    updatedLabel: "Saved",
    usedInRefs: ["Short sessions"],
  },
  {
    id: "mem-6-pricing",
    scope: "DOMAIN",
    status: "USER_CONFIRMED",
    content:
      "Pricing questions usually slow you down, so keeping customer discovery separate from pricing helps.",
    updatedLabel: "Saved",
    usedInRefs: ["Customer interviews"],
  },
];
