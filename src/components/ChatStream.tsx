// File: src/components/ChatStream.tsx
// Purpose: Full-height scrollable Mentor chat stream with FIXED constant pt-20 padding for zero layout shift.
// Architecture: Never alters padding or scroll height when TodayDock expands/collapses above it.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import { ProposalCard } from "@/components/ProposalCard";
import type {
  ChatMessage,
  ScheduleProposalPayload,
  ShortcutIntentId,
} from "@/types/bunon";

interface ChatStreamProps {
  messages: ChatMessage[];
  aiBudgetPaused: boolean;
  onUserScrollCollapse: () => void;
  onTapShortcutChip: (intent: ShortcutIntentId) => void;
  onApproveProposal: (proposal: ScheduleProposalPayload) => void;
  onCancelProposal: (proposalId: string) => void;
  onUndoToken: (undoTokenId: string) => void;
  onOpenMemory: () => void;
}

export function ChatStream({
  messages,
  aiBudgetPaused,
  onUserScrollCollapse,
  onTapShortcutChip,
  onApproveProposal,
  onCancelProposal,
  onUndoToken,
  onOpenMemory,
}: ChatStreamProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevCountRef = useRef<number>(messages.length);
  const lastScrollTopRef = useRef<number>(0);
  const suppressAutoScrollRef = useRef<boolean>(false);

  useEffect(() => {
    if (messages.length > prevCountRef.current && containerRef.current) {
      suppressAutoScrollRef.current = true;
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
      setTimeout(() => {
        suppressAutoScrollRef.current = false;
      }, 400);
    }
    prevCountRef.current = messages.length;
  }, [messages.length]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const top = e.currentTarget.scrollTop;
    const delta = top - lastScrollTopRef.current;
    lastScrollTopRef.current = top;

    if (!suppressAutoScrollRef.current && delta > 14 && top > 36) {
      onUserScrollCollapse();
    }
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="bunon-scroll h-full overflow-y-auto overflow-x-hidden px-4 pt-20 pb-3 space-y-3 min-w-0"
    >
      {aiBudgetPaused && (
        <div className="rounded-xl px-3 py-2 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
          Chat coaching is paused right now — your Today checklist, scheduling, and proof
          saving still work as usual.
        </div>
      )}

      {messages.map((msg, idx) => {
        const showTimeDivider =
          idx === 0 || messages[idx - 1]?.timestamp !== msg.timestamp;

        if (msg.sender === "system_receipt") {
          return (
            <div
              key={msg.id}
              className="rounded-xl px-3.5 py-2 bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]"
            >
              {msg.text}
            </div>
          );
        }

        if (msg.sender === "user") {
          return (
            <div key={msg.id} className="space-y-2">
              {showTimeDivider && (
                <div className="text-[11px] text-center text-[var(--text-secondary)] py-0.5">
                  {msg.timestamp}
                </div>
              )}
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[13px] leading-relaxed text-[var(--text-primary)]">
                  {msg.text}
                </div>
              </div>
            </div>
          );
        }

        return (
          <div key={msg.id} className="space-y-2">
            {showTimeDivider && (
              <div className="text-[11px] text-center text-[var(--text-secondary)] py-0.5">
                {msg.timestamp}
              </div>
            )}
            <div className="w-full rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <p className="text-[13.5px] leading-relaxed text-[var(--text-primary)]">
                {msg.text}
              </p>

              {msg.resourceLink && (
                <a
                  href={msg.resourceLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 max-w-full px-3 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] hover:opacity-90 transition-opacity"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[var(--text-secondary)]" />
                  <span className="truncate underline decoration-[var(--border-dashed)]">
                    {msg.resourceLink.label}
                  </span>
                </a>
              )}

              {msg.proposal && (
                <ProposalCard
                  proposal={msg.proposal}
                  onApprove={onApproveProposal}
                  onCancel={onCancelProposal}
                  onUndo={onUndoToken}
                />
              )}

              {msg.shortcutChips && msg.shortcutChips.length > 0 && (
                <div className="pt-0.5 space-y-2">
                  {msg.shortcutChips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => onTapShortcutChip(chip.intent)}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl border border-dashed border-[var(--border-dashed)] hover:bg-[var(--bg-elevated)]/75 text-[13px] text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              )}

              {typeof msg.usedMemoriesCount === "number" && (
                <div className="pt-1 flex justify-end">
                  <button
                    type="button"
                    onClick={onOpenMemory}
                    className="text-[11px] text-[var(--text-secondary)]/80 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    Personalized from {msg.usedMemoriesCount} saved memories
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
