// File: src/components/ForgetConfirmModal.tsx
// Purpose: Calm, plain-language confirmation dialog before forgetting a saved personal note.
// Architecture: Zero technical store or index jargon; requires explicit confirmation before removal.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import type { MemoryItem } from "@/types/bunon";

interface ForgetConfirmModalProps {
  item: MemoryItem | null;
  onCancel: () => void;
  onConfirm: (id: string) => void;
}

export function ForgetConfirmModal({
  item,
  onCancel,
  onConfirm,
}: ForgetConfirmModalProps) {
  if (!item) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center p-5 bg-black/65 backdrop-blur-[1px]"
      onClick={onCancel}
    >
      <div
        className="w-full rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-3.5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">
          Forget this note?
        </h3>

        <p className="text-[13px] leading-relaxed text-[var(--text-primary)]/90 italic pl-3 border-l-2 border-[var(--border-dashed)]">
          &ldquo;{item.content}&rdquo;
        </p>

        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          I&apos;ll remove this from what I know about you, stop bringing it up in future
          chats, and won&apos;t save it again on my own.
        </p>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="h-9 rounded-xl bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)] hover:opacity-90 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(item.id)}
            className="h-9 rounded-xl bg-red-500 text-white text-xs font-semibold hover:bg-red-600 cursor-pointer"
          >
            Yes, forget it
          </button>
        </div>
      </div>
    </div>
  );
}
