// File: src/components/AttachSheet.tsx
// Purpose: Composer (+) 3-item action sheet for Photo Proof, Note/Link Proof, and Syllabus/Context File (≤ 5 MB).
// Architecture: Enforces 5 MB file-size check and private proof routing purely in client state.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { Camera, FileText, FileUp, X } from "lucide-react";
import type { ProofKind } from "@/types/bunon";

interface AttachSheetProps {
  open: boolean;
  onClose: () => void;
  onSelectProofKind: (kind: ProofKind) => void;
  onAttachContextFile: (fileName: string, sizeLabel: string) => void;
}

const MAX_CONTEXT_BYTES = 5 * 1024 * 1024;

export function AttachSheet({
  open,
  onClose,
  onSelectProofKind,
  onAttachContextFile,
}: AttachSheetProps) {
  const [sizeError, setSizeError] = useState<string | null>(null);

  if (!open) return null;

  const handleContextFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_CONTEXT_BYTES) {
      setSizeError(`"${file.name}" is over 5 MB. Please pick a smaller file.`);
      return;
    }

    const kb = Math.max(1, Math.round(file.size / 1024));
    const sizeLabel = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
    setSizeError(null);
    onAttachContextFile(file.name, sizeLabel);
    onClose();
  };

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end bg-black/60 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="rounded-t-2xl bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] p-4 space-y-3 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            Add to goal
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close attach sheet"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectProofKind("PHOTO");
            }}
            className="w-full rounded-xl p-3 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--text-secondary)]/40 flex items-start gap-3 text-left cursor-pointer"
          >
            <Camera className="w-4 h-4 mt-0.5 text-[var(--text-primary)] shrink-0" />
            <div>
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                Photo Proof
              </div>
              <div className="text-[11px] text-[var(--text-secondary)]">
                Stored privately in your proof library
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onSelectProofKind("NOTE");
            }}
            className="w-full rounded-xl p-3 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--text-secondary)]/40 flex items-start gap-3 text-left cursor-pointer"
          >
            <FileText className="w-4 h-4 mt-0.5 text-[var(--text-primary)] shrink-0" />
            <div>
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                Note / Link Proof
              </div>
              <div className="text-[11px] text-[var(--text-secondary)]">
                Save quick takeaways or paste a link to your work
              </div>
            </div>
          </button>

          <label className="w-full rounded-xl p-3 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--text-secondary)]/40 flex items-start gap-3 text-left cursor-pointer">
            <FileUp className="w-4 h-4 mt-0.5 text-[var(--text-primary)] shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                Upload Syllabus / Context File (≤ 5 MB)
              </div>
              <div className="text-[11px] text-[var(--text-secondary)]">
                PDF, DOCX, TXT, MD, or image to shape your plan
              </div>
            </div>
            <input
              type="file"
              accept=".pdf,.docx,.txt,.md,image/*"
              onChange={handleContextFileChange}
              className="hidden"
            />
          </label>
        </div>

        {sizeError && <p className="text-xs text-red-400 px-1">{sizeError}</p>}

        <button
          type="button"
          onClick={() => {
            onAttachContextFile("SUST_Venture_Lab_Outline.pdf", "412 KB");
            onClose();
          }}
          className="text-[11px] text-[var(--text-secondary)] underline cursor-pointer"
        >
          Attach sample syllabus (SUST_Venture_Lab_Outline.pdf · 412 KB)
        </button>
      </div>
    </div>
  );
}
