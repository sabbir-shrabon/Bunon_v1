// File: src/components/AvatarBottomSheet.tsx
// Purpose: Minimal Companion Avatar bottom sheet with inline Rename and a single What Bunon Knows row.
// Architecture: Strips all supportive metadata subtitles for a quiet, focused companion sheet.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { Check, ChevronRight, X } from "lucide-react";
import { CompanionAvatarSvg } from "@/components/CompanionAvatarSvg";
import type { MemoryItem } from "@/types/bunon";

interface AvatarBottomSheetProps {
  open: boolean;
  agentName: string;
  memories: MemoryItem[];
  onClose: () => void;
  onRenameAgent: (newName: string) => void;
  onOpenMemory: () => void;
}

export function AvatarBottomSheet({
  open,
  agentName,
  memories,
  onClose,
  onRenameAgent,
  onOpenMemory,
}: AvatarBottomSheetProps) {
  const [draftName, setDraftName] = useState(agentName);
  const [savedNotice, setSavedNotice] = useState(false);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim() || "Bunon";
    onRenameAgent(cleaned);
    setDraftName(cleaned);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="rounded-t-2xl bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] p-4 space-y-3.5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Avatar + Name + Close */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <CompanionAvatarSvg size={44} />
            <h3 className="text-sm font-semibold text-[var(--text-primary)] truncate">
              {agentName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close companion sheet"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Compact Inline Rename */}
        <form onSubmit={handleSave} className="flex items-center gap-2">
          <input
            type="text"
            value={draftName}
            maxLength={24}
            onChange={(e) => setDraftName(e.target.value)}
            placeholder="Bunon"
            aria-label="Rename companion"
            className="flex-1 h-9 px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none"
          />
          <button
            type="submit"
            className="h-9 px-3.5 rounded-xl bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            {savedNotice ? (
              <span className="inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Saved
              </span>
            ) : (
              "Rename"
            )}
          </button>
        </form>

        {/* Single Clean Memory Row */}
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenMemory();
          }}
          className="w-full rounded-xl px-3.5 py-3 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:opacity-90 flex items-center justify-between gap-2 text-left transition-opacity cursor-pointer"
        >
          <span className="text-[13px] font-medium text-[var(--text-primary)]">
            What {agentName} Knows
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[var(--bg-surface)] text-[11px] font-medium text-[var(--text-secondary)] flex items-center justify-center">
              {memories.length}
            </span>
            <ChevronRight className="w-4 h-4 text-[var(--text-secondary)]" />
          </div>
        </button>
      </div>
    </div>
  );
}
