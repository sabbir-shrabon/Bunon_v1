// File: src/components/ProposalCard.tsx
// Purpose: Inline schedule preview card (Before → After) with Approve/Cancel and reversible Undo receipt.
// Architecture: Locks into a clean read-only receipt once acted on with plain natural copy.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React from "react";
import { ArrowRight, CalendarCheck2, RotateCcw, XCircle } from "lucide-react";
import type { ScheduleProposalPayload } from "@/types/bunon";

interface ProposalCardProps {
  proposal: ScheduleProposalPayload;
  onApprove: (proposal: ScheduleProposalPayload) => void;
  onCancel: (proposalId: string) => void;
  onUndo: (undoTokenId: string) => void;
}

export function ProposalCard({
  proposal,
  onApprove,
  onCancel,
  onUndo,
}: ProposalCardProps) {
  if (proposal.decision === "CANCELLED") {
    return (
      <div className="mt-2.5 rounded-xl px-3 py-2 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center gap-2 text-xs text-[var(--text-secondary)]">
        <XCircle className="w-3.5 h-3.5 shrink-0" />
        <span>Cancelled — schedule kept as before.</span>
      </div>
    );
  }

  if (proposal.decision === "APPROVED") {
    return (
      <div className="mt-2.5 rounded-xl p-3 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
            <CalendarCheck2 className="w-3.5 h-3.5 text-[var(--status-live)] shrink-0" />
            {proposal.undone ? "Session removed" : "Session saved"}
          </span>
        </div>

        {proposal.undone ? (
          <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
            {proposal.undoReceiptNote ?? "Removed scheduled session."}
          </p>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
            <span className="text-[var(--text-secondary)]">
              {proposal.targetScheduleLabel} · {proposal.targetTimeLabel}
            </span>
            {proposal.undoTokenId && (
              <button
                type="button"
                onClick={() => {
                  if (proposal.undoTokenId) onUndo(proposal.undoTokenId);
                }}
                className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] underline decoration-[var(--border-dashed)] hover:opacity-80 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Scheduled for 7:00 PM · Undo
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-2.5 rounded-xl p-3 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
          Schedule preview
        </span>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--text-secondary)]">
          Confirm change
        </span>
      </div>

      <div className="text-xs font-semibold text-[var(--text-primary)]">
        {proposal.taskTitle}
      </div>

      <div className="rounded-lg p-2.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5 text-[11px]">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[var(--text-secondary)] shrink-0">Before</span>
          <span className="text-right text-[var(--text-secondary)]">{proposal.beforeText}</span>
        </div>
        <div className="flex items-center justify-center text-[var(--text-secondary)]/60">
          <ArrowRight className="w-3 h-3 rotate-90" />
        </div>
        <div className="flex items-start justify-between gap-2">
          <span className="text-[var(--text-secondary)] shrink-0">After</span>
          <span className="text-right font-semibold text-[var(--text-primary)]">
            {proposal.afterText}
          </span>
        </div>
      </div>

      <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
        {proposal.impactNote}
      </p>

      <div className="grid grid-cols-2 gap-2 pt-0.5">
        <button
          type="button"
          onClick={() => onCancel(proposal.id)}
          className="h-8 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onApprove(proposal)}
          className="h-8 rounded-lg bg-[var(--text-primary)] text-[var(--bg-canvas)] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
        >
          Approve
        </button>
      </div>
    </div>
  );
}
