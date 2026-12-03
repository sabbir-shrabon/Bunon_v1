// File: src/components/BottomTabBar.tsx
// Purpose: Clean 4-tab bottom navigation bar (Chat, Timelines, Goals, and upcoming Community Feed).
// Architecture: Minimalist icon-first bar matching the dark reference without internal milestone labels.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { FileText, MessageCircle, SlidersHorizontal, Target } from "lucide-react";
import type { OverlayScreen, PrimaryTab } from "@/types/bunon";

interface BottomTabBarProps {
  activeTab: PrimaryTab;
  overlayScreen: OverlayScreen;
  onSelectTab: (tab: PrimaryTab) => void;
}

export function BottomTabBar({
  activeTab,
  overlayScreen,
  onSelectTab,
}: BottomTabBarProps) {
  const [feedNotice, setFeedNotice] = useState(false);

  const handleTapFeed = () => {
    setFeedNotice(true);
    setTimeout(() => setFeedNotice(false), 2200);
  };

  return (
    <nav
      aria-label="Main navigation"
      className="relative bg-[var(--bg-canvas)] border-t border-[var(--border-subtle)] px-3 pt-2 pb-[max(0.55rem,env(safe-area-inset-bottom))] shrink-0"
    >
      {feedNotice && (
        <div className="absolute -top-10 left-4 right-4 rounded-xl px-3 py-1.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-center text-[var(--text-secondary)] shadow-lg z-30">
          Community feed is coming soon
        </div>
      )}

      <div className="grid grid-cols-4 gap-1">
        <button
          type="button"
          onClick={() => onSelectTab("chat")}
          className={`py-1 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === "chat" && overlayScreen === "none"
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          <MessageCircle
            className={`w-5 h-5 ${
              activeTab === "chat" && overlayScreen === "none" ? "fill-current" : ""
            }`}
          />
          <span className="text-[10px] font-medium">Chat</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("timelines")}
          className={`py-1 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === "timelines" && overlayScreen === "none"
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          <FileText className="w-5 h-5" />
          <span className="text-[10px] font-medium">Timelines</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab("goals")}
          className={`py-1 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeTab === "goals" && overlayScreen === "none"
              ? "text-[var(--text-primary)]"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          }`}
        >
          <Target className="w-5 h-5" />
          <span className="text-[10px] font-medium">Goals</span>
        </button>

        <button
          type="button"
          aria-disabled="true"
          onClick={handleTapFeed}
          className="py-1 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[var(--text-secondary)]/45 cursor-not-allowed select-none"
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="text-[10px] font-medium">Feed</span>
        </button>
      </div>
    </nav>
  );
}
