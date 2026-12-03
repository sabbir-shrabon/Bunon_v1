// File: src/components/SettingsView.tsx
// Purpose: Clean Settings screen for Dark/Light theme, Language, Companion name, Quiet hours, and Offline test.
// Architecture: Updates Tailwind v4 dark class and local preferences immediately with plain natural labels.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { ArrowLeft, BellOff, Check, Cpu, Globe, Moon, Sun } from "lucide-react";
import type { SettingsLanguage, ThemeMode } from "@/types/bunon";

interface SettingsViewProps {
  agentName: string;
  theme: ThemeMode;
  settingsLanguage: SettingsLanguage;
  quietHoursEnabled: boolean;
  aiBudgetPaused: boolean;
  onBack: () => void;
  onSetTheme: (mode: ThemeMode) => void;
  onSetSettingsLanguage: (lang: SettingsLanguage) => void;
  onRenameAgent: (name: string) => void;
  onToggleQuietHours: () => void;
  onToggleAiBudgetPaused: () => void;
}

export function SettingsView({
  agentName,
  theme,
  settingsLanguage,
  quietHoursEnabled,
  aiBudgetPaused,
  onBack,
  onSetTheme,
  onSetSettingsLanguage,
  onRenameAgent,
  onToggleQuietHours,
  onToggleAiBudgetPaused,
}: SettingsViewProps) {
  const [nameInput, setNameInput] = useState(agentName);
  const [savedName, setSavedName] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim() || "Bunon";
    onRenameAgent(cleaned);
    setNameInput(cleaned);
    setSavedName(true);
    setTimeout(() => setSavedName(false), 1600);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[var(--bg-canvas)]">
      <header className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to chat"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="text-base font-bold tracking-tight text-[var(--text-primary)]">
          Settings
        </h1>
      </header>

      <div className="bunon-scroll flex-1 overflow-y-auto px-4 py-3.5 space-y-3.5">
        {/* Theme Mode */}
        <section className="rounded-2xl p-3.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2.5">
          <div className="text-xs font-semibold text-[var(--text-primary)]">
            Appearance
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSetTheme("dark")}
              className={`h-9 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-medium cursor-pointer ${
                theme === "dark"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] border-transparent font-semibold"
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              Dark
            </button>
            <button
              type="button"
              onClick={() => onSetTheme("light")}
              className={`h-9 rounded-xl border flex items-center justify-center gap-1.5 text-xs font-medium cursor-pointer ${
                theme === "light"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] border-transparent font-semibold"
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              Light
            </button>
          </div>
        </section>

        {/* Language */}
        <section className="rounded-2xl p-3.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
            <Globe className="w-3.5 h-3.5" />
            <span>Language</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSetSettingsLanguage("en")}
              className={`h-9 rounded-xl border text-xs font-medium cursor-pointer ${
                settingsLanguage === "en"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] border-transparent font-semibold"
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onSetSettingsLanguage("bn")}
              className={`h-9 rounded-xl border text-xs font-medium cursor-pointer ${
                settingsLanguage === "bn"
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] border-transparent font-semibold"
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
              }`}
            >
              বাংলা (Bangla)
            </button>
          </div>
        </section>

        {/* Companion Name */}
        <section className="rounded-2xl p-3.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2">
          <div className="text-xs font-semibold text-[var(--text-primary)]">
            Companion Name
          </div>
          <form onSubmit={handleSaveName} className="flex items-center gap-2">
            <input
              type="text"
              value={nameInput}
              maxLength={24}
              onChange={(e) => setNameInput(e.target.value)}
              className="flex-1 h-9 px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none"
            />
            <button
              type="submit"
              className="h-9 px-3.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold cursor-pointer"
            >
              {savedName ? (
                <span className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Saved
                </span>
              ) : (
                "Save"
              )}
            </button>
          </form>
        </section>

        {/* Quiet Hours & Chat Coaching */}
        <section className="rounded-2xl p-3.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5">
              <BellOff className="w-3.5 h-3.5" />
              Quiet Hours (11 PM – 7 AM)
            </div>
            <button
              type="button"
              onClick={onToggleQuietHours}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                quietHoursEnabled
                  ? "bg-[#22C55E]/20 text-[#22C55E]"
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {quietHoursEnabled ? "On" : "Off"}
            </button>
          </div>

          <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
            <div className="text-xs font-semibold text-[var(--text-primary)] inline-flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              Pause Chat Coaching
            </div>
            <button
              type="button"
              onClick={onToggleAiBudgetPaused}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                aiBudgetPaused
                  ? "bg-[#FFB020]/20 text-[#FFB020]"
                  : "bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {aiBudgetPaused ? "Paused" : "Active"}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
