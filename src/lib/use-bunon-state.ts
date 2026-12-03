// File: src/lib/use-bunon-state.ts
// Purpose: Central React state hook managing multi-goal switching, Today tasks, proofs, proposals, undo, and theme.
// Architecture: Pure client state engine keeping page.tsx lean with zero external API calls.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import { useCallback, useEffect, useState } from "react";
import { createInitialDemoState } from "@/data/demo-state";
import { buildShortcutTurn } from "@/lib/mentor-engine";
import { buildFreeTextReply, executeFieldLevelUndo } from "@/lib/reply-and-undo";
import {
  applyApprovedProposalToState,
  applyProofToState,
  type SubmittedProofInput,
} from "@/lib/state-mutations";
import type {
  ChatScope,
  DemoAppState,
  GoalTask,
  ProofKind,
  ScheduleProposalPayload,
  ShortcutIntentId,
  SubStep,
  ThemeMode,
} from "@/types/bunon";

export function useBunonState() {
  const [state, setState] = useState<DemoAppState>(() => createInitialDemoState());
  const [chatScope, setChatScope] = useState<ChatScope>({
    kind: "goal",
    goalId: "goal-entrepreneur",
    goalTitle: "Become an Entrepreneur",
  });
  const [proofModal, setProofModal] = useState<{
    open: boolean;
    taskId: string;
    initialTab: ProofKind;
  }>({ open: false, taskId: "task-validate-problem", initialTab: "NOTE" });

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [state.theme]);

  const activeGoal =
    state.goals.find((g) => g.id === state.activeGoalId) ?? state.goals[0];

  const selectGoal = useCallback(
    (goalId: string) => {
      const found = state.goals.find((g) => g.id === goalId);
      if (!found) return;
      setState((prev) => ({ ...prev, activeGoalId: found.id }));
      setChatScope({
        kind: "goal",
        goalId: found.id,
        goalTitle: found.title,
      });
    },
    [state.goals]
  );

  const resetDemo = useCallback(() => {
    setState(createInitialDemoState());
    setChatScope({
      kind: "goal",
      goalId: "goal-entrepreneur",
      goalTitle: "Become an Entrepreneur",
    });
    setProofModal({ open: false, taskId: "task-validate-problem", initialTab: "NOTE" });
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleSubstep = useCallback((task: GoalTask, substep: SubStep) => {
    if (substep.isFinalStep && !substep.done) {
      setProofModal({ open: true, taskId: task.id, initialTab: "NOTE" });
      return;
    }
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => {
        if (t.id !== task.id) return t;
        const nextSubs = t.substeps.map((s) =>
          s.id === substep.id ? { ...s, done: !s.done } : s
        );
        const doneCount = nextSubs.filter((s) => s.done).length;
        return {
          ...t,
          substeps: nextSubs,
          status: doneCount === 0 && !t.slicedTo20m ? "OPEN" : "PARTLY_DONE",
        };
      }),
    }));
  }, []);

  const submitProof = useCallback(
    (payload: SubmittedProofInput) => {
      setState((prev) => applyProofToState(prev, proofModal.taskId, payload));
    },
    [proofModal.taskId]
  );

  const triggerShortcut = useCallback((intent: ShortcutIntentId) => {
    setState((prev) => {
      const turn = buildShortcutTurn(intent, prev);
      if (turn.openProofForTaskId) {
        setProofModal({
          open: true,
          taskId: turn.openProofForTaskId,
          initialTab: "NOTE",
        });
      }
      const nextTasks = turn.sliceTaskId
        ? prev.tasks.map((t) =>
            t.id === turn.sliceTaskId
              ? { ...t, slicedTo20m: true, status: "PARTLY_DONE" as const }
              : t
          )
        : prev.tasks;

      return {
        ...prev,
        tasks: nextTasks,
        messages: [
          ...prev.messages,
          {
            id: `u-${Date.now()}`,
            conversationScope: prev.activeGoalId,
            sender: "user",
            text: turn.userLabel,
            timestamp: "7:02 PM",
          },
          {
            id: `a-${Date.now() + 1}`,
            conversationScope: prev.activeGoalId,
            timestamp: "7:02 PM",
            ...turn.agentReply,
          },
        ],
      };
    });
  }, []);

  const sendFreeText = useCallback(
    (rawText: string) => {
      const text = rawText.trim();
      if (!text) return;
      const convScope =
        chatScope.kind === "main_mentor" ? "main_mentor" : state.activeGoalId;
      setState((prev) => {
        const reply = buildFreeTextReply(text, chatScope, prev);
        return {
          ...prev,
          messages: [
            ...prev.messages,
            {
              id: `u-${Date.now()}`,
              conversationScope: convScope,
              sender: "user",
              text,
              timestamp: "7:03 PM",
            },
            {
              id: `a-${Date.now() + 1}`,
              conversationScope: convScope,
              timestamp: "7:03 PM",
              ...reply,
            },
          ],
        };
      });
    },
    [chatScope, state.activeGoalId]
  );

  const approveProposal = useCallback((proposal: ScheduleProposalPayload) => {
    setState((prev) => applyApprovedProposalToState(prev, proposal));
  }, []);

  const cancelProposal = useCallback((proposalId: string) => {
    setState((prev) => ({
      ...prev,
      messages: prev.messages.map((m) =>
        m.proposal?.id === proposalId
          ? { ...m, proposal: { ...m.proposal, decision: "CANCELLED" } }
          : m
      ),
    }));
  }, []);

  const runUndo = useCallback((tokenId: string) => {
    setState((prev) => executeFieldLevelUndo(tokenId, prev).nextState);
  }, []);

  return {
    state,
    setState,
    activeGoal,
    selectGoal,
    chatScope,
    setChatScope,
    proofModal,
    setProofModal,
    resetDemo,
    setTheme,
    toggleSubstep,
    submitProof,
    triggerShortcut,
    sendFreeText,
    approveProposal,
    cancelProposal,
    runUndo,
  };
}
