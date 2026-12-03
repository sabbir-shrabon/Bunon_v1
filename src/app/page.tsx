// File: src/app/page.tsx
// Purpose: Mobile-first 430px Bunon v3.0 workspace with floating avatar, glassy Today Card, and goals dropdown.
// Architecture: Anchors TodayPeekSheet directly below the top-right goal button inside the Chat pane.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useRef, useState } from "react";
import { BottomTabBar } from "@/components/BottomTabBar";
import { ChatStream } from "@/components/ChatStream";
import { ChatTopHeader } from "@/components/ChatTopHeader";
import { ComposerBar } from "@/components/ComposerBar";
import { DemoTopBanner } from "@/components/DemoTopBanner";
import { SecondaryViews } from "@/components/SecondaryViews";
import { TodayDock } from "@/components/TodayDock";
import { TodayPeekSheet } from "@/components/TodayPeekSheet";
import { WorkspaceSheets, type ActiveSheet } from "@/components/WorkspaceSheets";
import { pickDeterministicNextTask } from "@/lib/mentor-engine";
import { applyContextFileToState } from "@/lib/state-mutations";
import { useBunonState } from "@/lib/use-bunon-state";
import type { OverlayScreen, PrimaryTab } from "@/types/bunon";

export default function BunonPrototypePage() {
  const {
    state, setState, activeGoal, selectGoal, chatScope, setChatScope,
    proofModal, setProofModal, resetDemo, setTheme, toggleSubstep,
    submitProof, triggerShortcut, sendFreeText, approveProposal, cancelProposal, runUndo,
  } = useBunonState();

  const [bannerVisible, setBannerVisible] = useState(true);
  const [activeTab, setActiveTab] = useState<PrimaryTab>("chat");
  const [overlayScreen, setOverlayScreen] = useState<OverlayScreen>("none");
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>("none");
  const [dockExpanded, setDockExpanded] = useState(true);
  const [inputText, setInputText] = useState("");
  const composerInputRef = useRef<HTMLTextAreaElement | null>(null);

  const { current: currentTask } = pickDeterministicNextTask(state.tasks, state.activeGoalId);
  const activeConv = chatScope.kind === "main_mentor" ? "main_mentor" : state.activeGoalId;
  const visibleMessages = state.messages.filter((m) => m.conversationScope === activeConv);
  const resetGoalScope = () =>
    setChatScope({ kind: "goal", goalId: activeGoal.id, goalTitle: activeGoal.title });
  const openMainChatForNewGoal = () => {
    setOverlayScreen("none");
    setActiveTab("chat");
    setChatScope({ kind: "main_mentor" });
    setTimeout(() => composerInputRef.current?.focus(), 40);
  };
  const switchToGoalChat = (goalId: string) => {
    selectGoal(goalId);
    setDockExpanded(true);
    setOverlayScreen("none");
    setActiveTab("chat");
  };

  const isChatVisible = overlayScreen === "none" && activeTab === "chat";

  return (
    <main className="max-w-[430px] mx-auto w-full min-h-dvh h-dvh overflow-x-hidden flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] sm:border-x sm:border-[var(--border-subtle)] sm:shadow-2xl relative">
      <DemoTopBanner
        visible={bannerVisible}
        onReset={() => {
          resetDemo();
          setActiveTab("chat");
          setOverlayScreen("none");
          setActiveSheet("none");
          setDockExpanded(true);
          setInputText("");
        }}
        onDismiss={() => setBannerVisible(false)}
      />

      {!isChatVisible ? (
        <SecondaryViews
          state={state}
          activeTab={activeTab}
          overlayScreen={overlayScreen}
          setState={setState}
          onBackFromOverlay={() => setOverlayScreen("none")}
          onSetTheme={setTheme}
          onSelectGoal={(id) => {
            selectGoal(id);
            setDockExpanded(true);
          }}
          onFocusTaskInChat={(task) => {
            switchToGoalChat(task.goalId);
            setTimeout(() => composerInputRef.current?.focus(), 40);
          }}
          onStartNewGoal={openMainChatForNewGoal}
          onDiscussTimelineEntry={(entry) => {
            const goal = state.goals.find((g) => g.id === entry.goalId) ?? activeGoal;
            setState((p) => ({ ...p, activeGoalId: goal.id }));
            setChatScope({
              kind: "timeline",
              goalId: goal.id,
              goalTitle: goal.title,
              entryId: entry.id,
              entryTitle: entry.title,
            });
            setActiveTab("chat");
            setTimeout(() => composerInputRef.current?.focus(), 40);
          }}
        />
      ) : (
        <div className="relative flex-1 flex flex-col min-h-0 min-w-0">
          <ChatTopHeader
            agentName={state.agentName}
            goalHeaderLabel={
              chatScope.kind === "main_mentor" ? "Main chat" : `Goal: ${activeGoal.title}`
            }
            totalGoals={state.goals.length}
            isGoalsMenuOpen={activeSheet === "peek"}
            onOpenDrawer={() => setActiveSheet("drawer")}
            onOpenAvatarSheet={() => setActiveSheet("avatar")}
            onToggleGoalsMenu={() =>
              setActiveSheet((cur) => (cur === "peek" ? "none" : "peek"))
            }
          />

          <TodayPeekSheet
            open={activeSheet === "peek"}
            goals={state.goals}
            activeGoalId={state.activeGoalId}
            onClose={() => setActiveSheet("none")}
            onSelectGoal={switchToGoalChat}
            onJumpToGoals={() => setActiveTab("goals")}
          />

          {chatScope.kind !== "main_mentor" && (
            <TodayDock
              agentName={state.agentName}
              task={currentTask}
              expanded={dockExpanded}
              onOpenAvatarSheet={() => setActiveSheet("avatar")}
              onToggleExpanded={() => setDockExpanded((v) => !v)}
              onToggleSubstep={toggleSubstep}
              onTalkAboutSubstep={(task, sub) => {
                setChatScope({
                  kind: "step",
                  goalId: activeGoal.id,
                  goalTitle: activeGoal.title,
                  taskId: task.id,
                  substepId: sub.id,
                  substepTitle: sub.title,
                  durationLabel: sub.durationLabel,
                });
                setTimeout(() => composerInputRef.current?.focus(), 30);
              }}
            />
          )}

          <div className="relative flex-1 min-h-0 overflow-hidden">
            <ChatStream
              messages={visibleMessages}
              aiBudgetPaused={state.aiBudgetPaused}
              onUserScrollCollapse={() => setDockExpanded(false)}
              onTapShortcutChip={triggerShortcut}
              onApproveProposal={approveProposal}
              onCancelProposal={cancelProposal}
              onUndoToken={runUndo}
              onOpenMemory={() => setOverlayScreen("memory")}
            />
          </div>

          <ComposerBar
            scope={chatScope}
            activeGoalTitle={activeGoal.title}
            inputText={inputText}
            settingsLanguage={state.settingsLanguage}
            inputRef={composerInputRef}
            onChangeInput={setInputText}
            onSend={() => {
              sendFreeText(inputText);
              setInputText("");
            }}
            onUnwindScope={() =>
              chatScope.kind === "step" || chatScope.kind === "timeline"
                ? resetGoalScope()
                : setChatScope({ kind: "main_mentor" })
            }
            onReattachGoal={resetGoalScope}
            onOpenAttachSheet={() => setActiveSheet("attach")}
          />
        </div>
      )}

      <BottomTabBar
        activeTab={activeTab}
        overlayScreen={overlayScreen}
        onSelectTab={(tab) => {
          setOverlayScreen("none");
          setActiveTab(tab);
        }}
      />

      <WorkspaceSheets
        state={state}
        chatScope={chatScope}
        overlayScreen={overlayScreen}
        activeSheet={activeSheet}
        proofModal={proofModal}
        onCloseSheet={() => setActiveSheet("none")}
        onCloseProofModal={() => setProofModal((p) => ({ ...p, open: false }))}
        onSelectMainMentor={() => {
          setOverlayScreen("none");
          setActiveTab("chat");
          setChatScope({ kind: "main_mentor" });
        }}
        onSelectGoalSubchat={switchToGoalChat}
        onStartNewSideChat={openMainChatForNewGoal}
        onOpenMemory={() => setOverlayScreen("memory")}
        onOpenSettings={() => setOverlayScreen("settings")}
        onRenameAgent={(agentName) => setState((p) => ({ ...p, agentName }))}
        onSubmitProof={submitProof}
        onOpenProofWithKind={(initialTab) =>
          setProofModal({
            open: true,
            taskId: currentTask?.id ?? state.tasks[0].id,
            initialTab,
          })
        }
        onAttachContextFile={(name, size) =>
          setState((p) => applyContextFileToState(p, name, size, activeConv))
        }
      />
    </main>
  );
}
