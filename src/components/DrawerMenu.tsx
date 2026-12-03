// File: src/components/DrawerMenu.tsx
// Purpose: Minimal left slide-out drawer with Search pill, Main chat, Side chats, and pinned Settings.
// Architecture: Live-filters conversations with zero redundant memory row (memory lives in Avatar sheet).
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { ChevronDown, MoreHorizontal, Plus, Search, Settings } from "lucide-react";
import type { ChatScope, GoalMeta, OverlayScreen, ThemeMode } from "@/types/bunon";

interface DrawerMenuProps {
  open: boolean;
  goals: GoalMeta[];
  activeGoalId: string;
  currentScope: ChatScope;
  overlayScreen: OverlayScreen;
  theme: ThemeMode;
  onClose: () => void;
  onSelectMainMentor: () => void;
  onSelectGoalSubchat: (goalId: string) => void;
  onStartNewSideChat: () => void;
  onOpenSettings: () => void;
}

export function DrawerMenu({
  open,
  goals,
  activeGoalId,
  currentScope,
  overlayScreen,
  theme,
  onClose,
  onSelectMainMentor,
  onSelectGoalSubchat,
  onStartNewSideChat,
  onOpenSettings,
}: DrawerMenuProps) {
  const [query, setQuery] = useState("");
  const [sideChatsOpen, setSideChatsOpen] = useState(true);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const showMainChat = !q || "main chat".includes(q);
  const filteredGoals = goals.filter((g) => g.title.toLowerCase().includes(q));
  const isMainActive =
    overlayScreen === "none" && currentScope.kind === "main_mentor";

  return (
    <div
      className="absolute inset-0 z-50 flex bg-black/60 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <aside
        aria-label="Chat navigation drawer"
        className="w-[82%] max-w-[310px] h-full bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] p-4 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Row: Rounded Search Pill + ... button */}
        <div className="flex items-center gap-2 pb-4">
          <div className="flex-1 h-10 px-3.5 rounded-full bg-[var(--bg-pill-muted)] border border-[var(--border-subtle)] flex items-center gap-2">
            <Search className="w-4 h-4 text-[var(--text-secondary)] shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-full bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill-muted)] transition-colors shrink-0 cursor-pointer"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Main chat + Collapsible Side chats ⌄ */}
        <div className="bunon-scroll flex-1 overflow-y-auto space-y-4">
          {showMainChat && (
            <button
              type="button"
              onClick={() => {
                onSelectMainMentor();
                onClose();
              }}
              className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                isMainActive
                  ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                  : "bg-[var(--bg-pill-muted)] hover:bg-[var(--bg-elevated)] text-[var(--text-primary)]/90"
              }`}
            >
              Main chat
            </button>
          )}

          <div className="space-y-1.5">
            <div className="px-1 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSideChatsOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <span>Side chats</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    sideChatsOpen ? "rotate-0" : "-rotate-90"
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  onStartNewSideChat();
                  onClose();
                }}
                aria-label="Start new goal side chat"
                className="w-6 h-6 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-pill-muted)] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {sideChatsOpen && (
              <div className="space-y-1 pt-0.5">
                {filteredGoals.map((goal) => {
                  const isSelected =
                    overlayScreen === "none" &&
                    currentScope.kind !== "main_mentor" &&
                    goal.id === activeGoalId;
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => {
                        onSelectGoalSubchat(goal.id);
                        onClose();
                      }}
                      className={`w-full rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-left text-[13px] transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] font-medium"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-pill-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="truncate">{goal.title}</span>
                      {isSelected && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Pinned Bottom Footer: Settings */}
        <div className="mt-auto pt-3 border-t border-[var(--border-subtle)]">
          <button
            type="button"
            onClick={() => {
              onOpenSettings();
              onClose();
            }}
            className={`w-full rounded-xl px-3.5 py-2.5 flex items-center justify-between text-left text-[13px] transition-colors cursor-pointer ${
              overlayScreen === "settings"
                ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] font-medium"
                : "text-[var(--text-secondary)] hover:bg-[var(--bg-pill-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            <span className="inline-flex items-center gap-2.5">
              <Settings className="w-4 h-4 shrink-0" />
              Settings
            </span>
            <span className="text-xs opacity-75">
              {theme === "dark" ? "Dark" : "Light"}
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
