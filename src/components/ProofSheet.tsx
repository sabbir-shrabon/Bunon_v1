// File: src/components/ProofSheet.tsx
// Purpose: Proof submission sheet (Photo / Note / Link) to save work and finish the final step of a task.
// Architecture: Records proof as "Saved" into local timeline and Completed Track state.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { Camera, FileText, Link2, ShieldCheck, X } from "lucide-react";
import type { ProofKind } from "@/types/bunon";

interface ProofSheetProps {
  open: boolean;
  initialTab?: ProofKind;
  taskTitle: string;
  onClose: () => void;
  onSubmitProof: (payload: {
    kind: ProofKind;
    title: string;
    detail: string;
    urlOrPreview?: string;
    isImagePreview?: boolean;
  }) => void;
}

export function ProofSheet({
  open,
  initialTab = "NOTE",
  taskTitle,
  onClose,
  onSubmitProof,
}: ProofSheetProps) {
  const [kind, setKind] = useState<ProofKind>(initialTab);
  const [noteText, setNoteText] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | undefined>(undefined);

  React.useEffect(() => {
    if (open) setKind(initialTab);
  }, [open, initialTab]);

  if (!open) return null;

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    setPhotoPreviewUrl(URL.createObjectURL(file));
  };

  const canSubmit =
    (kind === "NOTE" && noteText.trim().length > 3) ||
    (kind === "LINK" && linkUrl.trim().length > 5) ||
    (kind === "PHOTO" && photoName.length > 0);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    if (kind === "PHOTO") {
      onSubmitProof({
        kind: "PHOTO",
        title: `Photo — ${taskTitle}`,
        detail: `Saved photo (${photoName}) to your private proof library.`,
        urlOrPreview: photoPreviewUrl,
        isImagePreview: Boolean(photoPreviewUrl),
      });
    } else if (kind === "LINK") {
      onSubmitProof({
        kind: "LINK",
        title: `Notes Link — ${taskTitle}`,
        detail: "Saved external notes link to close out this task.",
        urlOrPreview: linkUrl.trim(),
      });
    } else {
      onSubmitProof({
        kind: "NOTE",
        title: `Notes — ${taskTitle}`,
        detail: noteText.trim(),
      });
    }

    setNoteText("");
    setLinkUrl("");
    setPhotoName("");
    setPhotoPreviewUrl(undefined);
    onClose();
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
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="text-[11px] font-semibold text-[#FFB020]">
              Save proof to finish task
            </span>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] mt-0.5 truncate">
              {taskTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close proof sheet"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[var(--bg-elevated)]">
          {(
            [
              { id: "PHOTO", label: "Photo", Icon: Camera },
              { id: "NOTE", label: "Note", Icon: FileText },
              { id: "LINK", label: "Link", Icon: Link2 },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setKind(id)}
              className={`h-8 rounded-lg flex items-center justify-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                kind === id
                  ? "bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-sm"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          {kind === "PHOTO" && (
            <div className="space-y-2">
              <label className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-dashed)] bg-[var(--bg-elevated)]/60 p-4 text-center cursor-pointer">
                <Camera className="w-5 h-5 text-[var(--text-secondary)] mb-1" />
                <span className="text-xs font-medium text-[var(--text-primary)]">
                  {photoName ? `Selected: ${photoName}` : "Upload notebook or whiteboard photo"}
                </span>
                <span className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                  Kept private in your personal proof library
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoSelect}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  setPhotoName("sylhet-interviews-notebook.jpg");
                  setPhotoPreviewUrl(undefined);
                }}
                className="text-[11px] text-[var(--text-secondary)] underline cursor-pointer"
              >
                Use sample notebook photo
              </button>
            </div>
          )}

          {kind === "NOTE" && (
            <div className="space-y-1.5">
              <textarea
                rows={3}
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Jot down key takeaways or customer quotes..."
                className="w-full rounded-xl p-2.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none resize-none"
              />
              <button
                type="button"
                onClick={() =>
                  setNoteText(
                    "Spoke with shopkeepers #6–#10 in Amberkhana & Zindabazar: 4 of 5 spend 30m nightly reconciling handwritten credit books."
                  )
                }
                className="text-[11px] text-[var(--text-secondary)] underline cursor-pointer"
              >
                Fill sample summary note
              </button>
            </div>
          )}

          {kind === "LINK" && (
            <div className="space-y-1.5">
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://docs.google.com/document/d/..."
                className="w-full h-9 px-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  setLinkUrl("https://notion.so/rafi-sylhet/10-customer-discovery-notes")
                }
                className="text-[11px] text-[var(--text-secondary)] underline cursor-pointer"
              >
                Fill sample notes link
              </button>
            </div>
          )}

          <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#22C55E]" />
            <span>Saved directly to your personal timeline — never graded or judged.</span>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full h-10 rounded-xl bg-[#FFB020] text-[#111111] text-xs font-semibold disabled:opacity-40 hover:opacity-95 transition-opacity cursor-pointer disabled:cursor-not-allowed"
          >
            Save Proof &amp; Complete Task
          </button>
        </form>
      </div>
    </div>
  );
}
