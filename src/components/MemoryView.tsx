// File: src/components/MemoryView.tsx
// Purpose: Calm notebook-style "What Bunon Knows" view with "About you" and "How I work" document tabs.
// Architecture: Zero cards and zero database badges, combining personal prose with companion promises.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { ForgetConfirmModal } from "@/components/ForgetConfirmModal";
import { MemoryDocList } from "@/components/MemoryDocList";
import type { MemoryItem, MemoryScope } from "@/types/bunon";

interface MemoryViewProps {
  agentName: string;
  memories: MemoryItem[];
  onBack: () => void;
  onTogglePin: (id: string) => void;
  onEditMemory: (id: string, newContent: string) => void;
  onAddMemory: (scope: MemoryScope, content: string) => void;
  onForgetMemory: (id: string) => void;
}

const HOW_I_WORK_PROMISES = [
  "Warm, direct, and honest — no empty praise, no guilt, and no counting missed days.",
  "One clear next step at a time with a real place to start — never making up links or chapters.",
  "When you're short on time, we shrink the step to fit and count partial progress honestly.",
  "I always ask before changing your goals, schedule, or deadlines.",
  "Your photos and notes stay private — photo proofs are saved directly to your timeline and never sent to an AI model.",
];

export function MemoryView({
  agentName,
  memories,
  onBack,
  onTogglePin,
  onEditMemory,
  onAddMemory,
  onForgetMemory,
}: MemoryViewProps) {
  const [docTab, setDocTab] = useState<"about" | "how">("about");
  const [confirmForgetItem, setConfirmForgetItem] = useState<MemoryItem | null>(null);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[var(--bg-canvas)] relative">
      {/* Header + quiet underline tabs */}
      <header className="px-5 pt-3.5 border-b border-[var(--border-subtle)] shrink-0">
        <div className="flex items-center gap-2.5 pb-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to chat"
            className="w-8 h-8 -ml-1 rounded-lg flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-base font-bold tracking-tight text-[var(--text-primary)]">
            What {agentName} Knows
          </h1>
        </div>

        <div className="flex items-center gap-6 px-0.5">
          {(
            [
              { id: "about", label: "About you" },
              { id: "how", label: "How I work" },
            ] as const
          ).map((tab) => {
            const active = docTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDocTab(tab.id)}
                className={`pb-2.5 text-[13px] font-medium border-b-2 transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--text-primary)] text-[var(--text-primary)]"
                    : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Generous Reading Margins */}
      <div className="bunon-scroll flex-1 overflow-y-auto px-6 py-6">
        {docTab === "about" ? (
          <MemoryDocList
            memories={memories}
            onTogglePin={onTogglePin}
            onEditMemory={onEditMemory}
            onAddMemory={onAddMemory}
            onRequestForget={(item) => setConfirmForgetItem(item)}
          />
        ) : (
          <div className="space-y-6">
            <p className="text-[14px] leading-7 text-[var(--text-primary)]/90">
              I&apos;m {agentName}, here to help you keep moving on what matters most without
              pressure or noise. These are the simple promises I hold myself to every time we
              talk.
            </p>
            <ul className="space-y-3.5">
              {HOW_I_WORK_PROMISES.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--text-secondary)]/55 shrink-0" />
                  <span className="text-[14px] leading-relaxed text-[var(--text-primary)]/88">
                    {line}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <ForgetConfirmModal
        item={confirmForgetItem}
        onCancel={() => setConfirmForgetItem(null)}
        onConfirm={(id) => {
          onForgetMemory(id);
          setConfirmForgetItem(null);
        }}
      />
    </div>
  );
}
