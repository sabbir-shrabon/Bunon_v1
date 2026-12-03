// File: src/components/MemoryDocList.tsx
// Purpose: Human-written notebook prose and bullets for "About you" with zero cards or database badges.
// Architecture: Tapping a bullet reveals quiet inline controls (Keep close, Edit, Forget) plus Tell me something new.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { Check, Plus } from "lucide-react";
import type { MemoryItem, MemoryScope } from "@/types/bunon";

const SECTIONS: { scope: MemoryScope; heading: string }[] = [
  { scope: "PERSON", heading: "Who you are" },
  { scope: "GOAL", heading: "What you're working toward" },
  { scope: "DOMAIN", heading: "What helps you move forward" },
];

interface MemoryDocListProps {
  memories: MemoryItem[];
  onTogglePin: (id: string) => void;
  onEditMemory: (id: string, newContent: string) => void;
  onAddMemory: (scope: MemoryScope, content: string) => void;
  onRequestForget: (item: MemoryItem) => void;
}

export function MemoryDocList({
  memories,
  onTogglePin,
  onEditMemory,
  onAddMemory,
  onRequestForget,
}: MemoryDocListProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState("");
  const [addingNote, setAddingNote] = useState(false);
  const [newScope, setNewScope] = useState<MemoryScope>("PERSON");
  const [newText, setNewText] = useState("");

  const handleSaveEdit = (id: string) => {
    if (editDraft.trim().length > 2) onEditMemory(id, editDraft.trim());
    setEditingId(null);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newText.trim().length < 2) return;
    onAddMemory(newScope, newText.trim());
    setNewText("");
    setAddingNote(false);
  };

  return (
    <div className="space-y-7">
      <p className="text-[14px] leading-7 text-[var(--text-primary)]/90">
        You&apos;re a second-year student in Sylhet building toward launching your own
        venture within a year. Evenings around 7:00 PM are your best window, and short
        20-minute steps keep you moving even after busy days.
      </p>

      {SECTIONS.map(({ scope, heading }) => {
        const items = memories.filter((m) => m.scope === scope);
        if (items.length === 0) return null;

        return (
          <section key={scope} className="space-y-3">
            <h2 className="text-[13px] font-semibold text-[var(--text-primary)]">
              {heading}
            </h2>
            <ul className="space-y-3">
              {items.map((item) => {
                const isPinned = item.status === "PINNED";
                const isSelected = selectedId === item.id;
                const isEditing = editingId === item.id;

                return (
                  <li key={item.id} className="space-y-1.5">
                    {isEditing ? (
                      <div className="space-y-2 pl-4">
                        <textarea
                          rows={2}
                          value={editDraft}
                          onChange={(e) => setEditDraft(e.target.value)}
                          className="w-full rounded-xl p-2.5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[13.5px] leading-relaxed text-[var(--text-primary)] focus:outline-none resize-none"
                        />
                        <div className="flex items-center gap-4 text-xs">
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(item.id)}
                            className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" /> Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="text-[var(--text-secondary)] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedId(isSelected ? null : item.id)}
                        className="w-full flex items-start gap-3 text-left group cursor-pointer"
                      >
                        <span
                          className={`mt-2.5 w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                            isPinned ? "bg-[#FFB020]" : "bg-[var(--text-secondary)]/55"
                          }`}
                        />
                        <span className="flex-1 text-[14px] leading-relaxed text-[var(--text-primary)]/88 group-hover:text-[var(--text-primary)]">
                          {item.content}
                        </span>
                      </button>
                    )}

                    {isSelected && !isEditing && (
                      <div className="pl-4.5 flex items-center gap-4 text-xs text-[var(--text-secondary)]">
                        <button
                          type="button"
                          onClick={() => onTogglePin(item.id)}
                          className={`cursor-pointer transition-colors ${
                            isPinned
                              ? "text-[#FFB020] hover:opacity-85"
                              : "hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {isPinned ? "Kept close" : "Keep close"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(item.id);
                            setEditDraft(item.content);
                          }}
                          className="hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onRequestForget(item)}
                          className="hover:text-red-400 cursor-pointer"
                        >
                          Forget
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <div className="pt-3 border-t border-[var(--border-subtle)]">
        {addingNote ? (
          <form onSubmit={handleAdd} className="space-y-3">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {SECTIONS.map((s) => (
                <button
                  key={s.scope}
                  type="button"
                  onClick={() => setNewScope(s.scope)}
                  className={`px-2.5 py-1 rounded-full cursor-pointer transition-colors ${
                    newScope === s.scope
                      ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] font-medium"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {s.heading}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="Write something you'd like me to keep in mind..."
              className="w-full h-9 px-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[13.5px] text-[var(--text-primary)] focus:outline-none"
            />
            <div className="flex items-center gap-4 text-xs">
              <button
                type="submit"
                className="font-medium text-[var(--text-primary)] cursor-pointer"
              >
                Save note
              </button>
              <button
                type="button"
                onClick={() => setAddingNote(false)}
                className="text-[var(--text-secondary)] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setAddingNote(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Tell me something new
          </button>
        )}
      </div>
    </div>
  );
}
