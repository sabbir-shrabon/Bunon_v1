// File: src/components/TimelinesView.tsx
// Purpose: Light, uncluttered Threads-style Timelines feed with borderless rows, heart reactions, and Discuss jump.
// Architecture: Hairline-separated timeline stream connecting proofs and notes directly to the Chat composer.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import {
  Check,
  ExternalLink,
  FileText,
  Heart,
  MessageCircle,
  MoreHorizontal,
  PenLine,
  Plus,
} from "lucide-react";
import type { TimelineEntry } from "@/types/bunon";

interface TimelinesViewProps {
  entries: TimelineEntry[];
  onAddDayNote: (title: string, detail: string) => void;
  onToggleLike: (entryId: string) => void;
  onDiscussEntry: (entry: TimelineEntry) => void;
}

export function TimelinesView({
  entries,
  onAddDayNote,
  onToggleLike,
  onDiscussEntry,
}: TimelinesViewProps) {
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteDetail, setNoteDetail] = useState("");

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteDetail.trim()) return;
    onAddDayNote(noteTitle.trim() || "Evening note", noteDetail.trim());
    setNoteTitle("");
    setNoteDetail("");
    setShowNoteForm(false);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[var(--bg-canvas)]">
      {/* Simple bold header with + Note on right */}
      <header className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
        <h1 className="text-base font-bold tracking-tight text-[var(--text-primary)]">
          Timelines
        </h1>
        <button
          type="button"
          onClick={() => setShowNoteForm((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Note
        </button>
      </header>

      <div className="bunon-scroll flex-1 overflow-y-auto px-4">
        {showNoteForm && (
          <form
            onSubmit={handleSaveNote}
            className="py-3.5 border-b border-[var(--border-subtle)] space-y-2"
          >
            <input
              type="text"
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="Short title (optional)"
              className="w-full h-8 px-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none"
            />
            <textarea
              rows={2}
              value={noteDetail}
              onChange={(e) => setNoteDetail(e.target.value)}
              placeholder="Write a quick note about today's progress..."
              className="w-full p-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none resize-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowNoteForm(false)}
                className="px-3 py-1 rounded-lg text-xs text-[var(--text-secondary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3.5 py-1 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold cursor-pointer"
              >
                Post note
              </button>
            </div>
          </form>
        )}

        {/* Borderless Threads-style rows */}
        {entries.map((item) => {
          const isMilestone = item.entryType === "MILESTONE";
          const isDayNote = item.entryType === "DAY_NOTE";

          return (
            <article
              key={item.id}
              className="py-4 border-b border-[var(--border-subtle)] flex items-start gap-3"
            >
              {/* Left 36px icon badge column */}
              <div className="w-9 shrink-0 flex flex-col items-center pt-0.5">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isMilestone
                      ? "bg-[#FFB020]/15 text-[#FFB020]"
                      : isDayNote
                        ? "bg-[#E88D34]/15 text-[#E88D34]"
                        : "bg-[#22C55E]/15 text-[#22C55E]"
                  }`}
                >
                  {isMilestone ? (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  ) : isDayNote ? (
                    <PenLine className="w-3.5 h-3.5" />
                  ) : (
                    <FileText className="w-3.5 h-3.5" />
                  )}
                </span>
              </div>

              {/* Right content column */}
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-[13.5px] font-semibold leading-snug text-[var(--text-primary)]">
                    {item.title}
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] shrink-0">
                    <span>{item.shortTime}</span>
                    <MoreHorizontal className="w-3.5 h-3.5 opacity-60" />
                  </div>
                </div>

                <p className="text-[13px] leading-relaxed text-[var(--text-primary)]/85">
                  {item.detail}
                </p>

                {item.isImagePreview && item.urlOrPreview && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.urlOrPreview}
                    alt={item.title}
                    className="mt-1.5 w-full max-h-40 object-cover rounded-xl border border-[var(--border-subtle)]"
                  />
                )}

                {!item.isImagePreview && item.urlOrPreview && (
                  <a
                    href={item.urlOrPreview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 max-w-full px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <ExternalLink className="w-3 h-3 shrink-0" />
                    <span className="truncate">{item.urlOrPreview}</span>
                  </a>
                )}

                {/* Action / Reaction Row */}
                <div className="pt-1.5 flex items-center gap-5 text-xs text-[var(--text-secondary)]">
                  <button
                    type="button"
                    onClick={() => onToggleLike(item.id)}
                    aria-label="React with heart"
                    className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      item.liked
                        ? "text-[var(--accent-warm)] font-medium"
                        : "hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${item.liked ? "fill-current" : ""}`}
                    />
                    {item.likeCount > 0 && <span>{item.likeCount}</span>}
                  </button>

                  <button
                    type="button"
                    onClick={() => onDiscussEntry(item)}
                    className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Discuss</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
