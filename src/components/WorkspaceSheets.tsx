// File: src/components/WorkspaceSheets.tsx
// Purpose: Modular overlay coordinator rendering Left Drawer, Avatar Sheet, Proof Sheet, and Attach Sheet.
// Architecture: Keeps page.tsx compact (< 235 lines) while TodayPeekSheet anchors directly to the Chat header.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import { AttachSheet } from "@/components/AttachSheet";
import { AvatarBottomSheet } from "@/components/AvatarBottomSheet";
import { DrawerMenu } from "@/components/DrawerMenu";
import { ProofSheet } from "@/components/ProofSheet";
import type { SubmittedProofInput } from "@/lib/state-mutations";
import type {
  ChatScope,
  DemoAppState,
  OverlayScreen,
  ProofKind,
} from "@/types/bunon";

export type ActiveSheet = "none" | "drawer" | "avatar" | "peek" | "attach";

interface WorkspaceSheetsProps {
  state: DemoAppState;
  chatScope: ChatScope;
  overlayScreen: OverlayScreen;
  activeSheet: ActiveSheet;
  proofModal: { open: boolean; taskId: string; initialTab: ProofKind };
  onCloseSheet: () => void;
  onCloseProofModal: () => void;
  onSelectMainMentor: () => void;
  onSelectGoalSubchat: (goalId: string) => void;
  onStartNewSideChat: () => void;
  onOpenMemory: () => void;
  onOpenSettings: () => void;
  onRenameAgent: (name: string) => void;
  onSubmitProof: (payload: SubmittedProofInput) => void;
  onOpenProofWithKind: (kind: ProofKind) => void;
  onAttachContextFile: (fileName: string, sizeLabel: string) => void;
}

export function WorkspaceSheets({
  state,
  chatScope,
  overlayScreen,
  activeSheet,
  proofModal,
  onCloseSheet,
  onCloseProofModal,
  onSelectMainMentor,
  onSelectGoalSubchat,
  onStartNewSideChat,
  onOpenMemory,
  onOpenSettings,
  onRenameAgent,
  onSubmitProof,
  onOpenProofWithKind,
  onAttachContextFile,
}: WorkspaceSheetsProps) {
  return (
    <>
      <DrawerMenu
        open={activeSheet === "drawer"}
        goals={state.goals}
        activeGoalId={state.activeGoalId}
        currentScope={chatScope}
        overlayScreen={overlayScreen}
        theme={state.theme}
        onClose={onCloseSheet}
        onSelectMainMentor={onSelectMainMentor}
        onSelectGoalSubchat={onSelectGoalSubchat}
        onStartNewSideChat={onStartNewSideChat}
        onOpenSettings={onOpenSettings}
      />

      <AvatarBottomSheet
        open={activeSheet === "avatar"}
        agentName={state.agentName}
        memories={state.memories}
        onClose={onCloseSheet}
        onRenameAgent={onRenameAgent}
        onOpenMemory={onOpenMemory}
      />

      <ProofSheet
        open={proofModal.open}
        initialTab={proofModal.initialTab}
        taskTitle={
          state.tasks.find((t) => t.id === proofModal.taskId)?.title ??
          state.tasks[0].title
        }
        onClose={onCloseProofModal}
        onSubmitProof={onSubmitProof}
      />

      <AttachSheet
        open={activeSheet === "attach"}
        onClose={onCloseSheet}
        onSelectProofKind={onOpenProofWithKind}
        onAttachContextFile={onAttachContextFile}
      />
    </>
  );
}
