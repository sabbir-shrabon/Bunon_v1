// File: src/types/bunon.ts
// Purpose: Strict TypeScript domain models for multi-goal workspaces, Today tasks, chat, timelines, and memory.
// Architecture: Strictly typed contracts powering local React state with zero external runtime dependencies.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

export type ThemeMode = "dark" | "light";
export type SettingsLanguage = "en" | "bn";
export type PrimaryTab = "chat" | "timelines" | "goals";
export type OverlayScreen = "none" | "memory" | "settings";

export type ChatScope =
  | {
      kind: "step";
      goalId: string;
      goalTitle: string;
      taskId: string;
      substepId: string;
      substepTitle: string;
      durationLabel: string;
    }
  | {
      kind: "timeline";
      goalId: string;
      goalTitle: string;
      entryId: string;
      entryTitle: string;
    }
  | {
      kind: "goal";
      goalId: string;
      goalTitle: string;
    }
  | {
      kind: "main_mentor";
    };

export interface SubStep {
  id: string;
  title: string;
  durationMinutes: number;
  durationLabel: string;
  done: boolean;
  isFinalStep: boolean;
}

export type TaskStatus = "OPEN" | "PARTLY_DONE" | "DONE";

export interface ScheduledSessionInfo {
  id: string;
  label: string;
  timeLabel: string;
  version: number;
}

export interface GoalTask {
  id: string;
  goalId: string;
  order: number;
  title: string;
  progressSummary: string;
  durationLabel: string;
  resourceUrl?: string;
  resourceLabel?: string;
  resource_missing?: boolean;
  status: TaskStatus;
  slicedTo20m?: boolean;
  scheduledSession?: ScheduledSessionInfo;
  scheduleVersion: number;
  substeps: SubStep[];
}

export type ProofKind = "PHOTO" | "NOTE" | "LINK";

export interface CompletedTrackItem {
  id: string;
  goalId: string;
  title: string;
  completedAtLabel: string;
  proofSnippet: string;
  proofKind: ProofKind;
}

export interface GoalMeta {
  id: string;
  title: string;
  horizonLabel: string;
  cycleLabel: string;
  dayLabel: string;
  startedLabel: string;
  milestonesCompleted: number;
  nextSessionHint?: string;
}

export type ShortcutIntentId =
  | "what_now"
  | "only_20m"
  | "stuck_pricing"
  | "schedule_7pm"
  | "blocker_understand"
  | "blocker_time"
  | "blocker_resource"
  | "blocker_unclear"
  | "open_proof_sheet";

export interface ShortcutChip {
  id: string;
  label: string;
  intent: ShortcutIntentId;
}

export type ProposalDecision = "PENDING" | "APPROVED" | "CANCELLED";

export interface ScheduleProposalPayload {
  id: string;
  taskId: string;
  taskTitle: string;
  beforeText: string;
  afterText: string;
  impactNote: string;
  targetScheduleLabel: string;
  targetTimeLabel: string;
  decision: ProposalDecision;
  undoTokenId?: string;
  undone?: boolean;
  undoReceiptNote?: string;
}

export interface UndoToken {
  id: string;
  taskId: string;
  expectedScheduleVersion: number;
  previousScheduledSession?: ScheduledSessionInfo;
  substepsDoneAtCommit: number;
  used: boolean;
}

export interface ChatMessage {
  id: string;
  conversationScope: string;
  sender: "user" | "agent" | "system_receipt";
  text: string;
  timestamp: string;
  resourceLink?: { url: string; label: string };
  usedMemoriesCount?: number;
  shortcutChips?: ShortcutChip[];
  proposal?: ScheduleProposalPayload;
}

export type MemoryScope = "PERSON" | "DOMAIN" | "GOAL";
export type MemoryConfidence = "PINNED" | "USER_CONFIRMED" | "OBSERVED";

export interface MemoryItem {
  id: string;
  scope: MemoryScope;
  status: MemoryConfidence;
  content: string;
  updatedLabel: string;
  usedInRefs: string[];
}

export interface TimelineEntry {
  id: string;
  goalId: string;
  shortTime: string;
  entryType: "PROOF" | "DAY_NOTE" | "MILESTONE";
  proofKind?: ProofKind;
  title: string;
  detail: string;
  urlOrPreview?: string;
  isImagePreview?: boolean;
  liked: boolean;
  likeCount: number;
}

export interface ContextAttachmentItem {
  id: string;
  fileName: string;
  sizeLabel: string;
  addedAt: string;
}

export interface DemoAppState {
  agentName: string;
  theme: ThemeMode;
  settingsLanguage: SettingsLanguage;
  quietHoursEnabled: boolean;
  aiBudgetPaused: boolean;
  activeGoalId: string;
  goals: GoalMeta[];
  tasks: GoalTask[];
  completedTrack: CompletedTrackItem[];
  messages: ChatMessage[];
  memories: MemoryItem[];
  timelineEntries: TimelineEntry[];
  undoTokens: UndoToken[];
  contextFiles: ContextAttachmentItem[];
}
