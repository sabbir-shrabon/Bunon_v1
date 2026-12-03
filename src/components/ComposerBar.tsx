// File: src/components/ComposerBar.tsx
// Purpose: Rounded elevated Composer Card matching the locked visual reference with green-dot scope header and Mic/Send.
// Architecture: Unwinds Step/Timeline → Goal → Main chat cleanly and supports browser voice dictation.
// Team: nullPointers (SUST, Sylhet) — Bunon v3.0 Round 1 Prototype (Aethermind 2026).

"use client";

import React, { useRef, useState } from "react";
import { ArrowUp, Mic, MicOff, Plus, X } from "lucide-react";
import type { ChatScope, SettingsLanguage } from "@/types/bunon";
import type { BrowserSpeechRecognition, SpeechCapableWindow } from "@/types/speech";

interface ComposerBarProps {
  scope: ChatScope;
  activeGoalTitle: string;
  inputText: string;
  settingsLanguage: SettingsLanguage;
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
  onChangeInput: (val: string) => void;
  onSend: () => void;
  onUnwindScope: () => void;
  onReattachGoal: () => void;
  onOpenAttachSheet: () => void;
}

export function ComposerBar({
  scope,
  activeGoalTitle,
  inputText,
  settingsLanguage,
  inputRef,
  onChangeInput,
  onSend,
  onUnwindScope,
  onReattachGoal,
  onOpenAttachSheet,
}: ComposerBarProps) {
  const [isListening, setIsListening] = useState(false);
  const [voiceHint, setVoiceHint] = useState<string | null>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  const hasText = inputText.trim().length > 0;

  const handleToggleMic = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as SpeechCapableWindow;
    const SpeechCtor = win.SpeechRecognition ?? win.webkitSpeechRecognition;

    if (!SpeechCtor) {
      setVoiceHint("Voice input isn't supported in this browser — tap to try a sample note.");
      return;
    }

    try {
      const rec = new SpeechCtor();
      rec.lang = settingsLanguage === "bn" ? "bn-BD" : "en-US";
      rec.continuous = false;
      rec.interimResults = false;
      rec.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript ?? "";
        if (transcript) {
          onChangeInput(inputText ? `${inputText} ${transcript}` : transcript);
          setVoiceHint(null);
          inputRef.current?.focus();
        }
      };
      rec.onerror = () => {
        setIsListening(false);
        setVoiceHint("Microphone unavailable — tap sample or type your message.");
      };
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      setIsListening(true);
      setVoiceHint(
        settingsLanguage === "bn"
          ? "শুনছি... কথা শেষ হলে মেসেজ বক্সে লেখা আসবে।"
          : "Listening... your words will appear in the message box first."
      );
      rec.start();
    } catch {
      setIsListening(false);
      setVoiceHint("Microphone unavailable — tap sample or type directly.");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (hasText) onSend();
    }
  };

  const scopeLabel =
    scope.kind === "step"
      ? `Step: ${scope.substepTitle} · ${scope.durationLabel}`
      : scope.kind === "timeline"
        ? `Timeline: ${scope.entryTitle}`
        : scope.kind === "goal"
          ? `Goal: ${scope.goalTitle}`
          : "Main chat";

  return (
    <div className="px-3 pb-2 pt-1 bg-[var(--bg-canvas)] shrink-0">
      {voiceHint && (
        <div className="mb-1.5 flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] text-[var(--text-secondary)]">
          <span className="truncate">{voiceHint}</span>
          {!isListening && (
            <button
              type="button"
              onClick={() => {
                onChangeInput("Give me two natural opening questions for shopkeepers tonight.");
                setVoiceHint(null);
                inputRef.current?.focus();
              }}
              className="underline text-[var(--text-primary)] shrink-0 cursor-pointer"
            >
              Try sample
            </button>
          )}
        </div>
      )}

      {/* Unified Floating Composer Card matching reference */}
      <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-3.5 pt-2 pb-2.5 space-y-2 shadow-sm">
        {/* Top Scope Strip */}
        <div className="flex items-center justify-between gap-2 text-xs">
          {scope.kind === "main_mentor" ? (
            <>
              <span className="text-[var(--text-secondary)] truncate">Main chat</span>
              <button
                type="button"
                onClick={onReattachGoal}
                className="text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline shrink-0 cursor-pointer"
              >
                Focus {activeGoalTitle}
              </button>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2 h-2 rounded-full bg-[#22C55E] shrink-0"
                  aria-hidden="true"
                />
                <span className="truncate text-[var(--text-secondary)]">{scopeLabel}</span>
              </div>
              <button
                type="button"
                onClick={onUnwindScope}
                aria-label="Detach current context"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-1 shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>

        {/* Bottom Input Row */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAttachSheet}
            aria-label="Attach proof or context file"
            className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors shrink-0 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
          </button>

          <textarea
            ref={inputRef}
            rows={1}
            value={inputText}
            onChange={(e) => onChangeInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message"
            className="flex-1 min-w-0 max-h-24 bg-transparent text-[13.5px] leading-5 text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none resize-none"
          />

          {hasText ? (
            <button
              type="button"
              onClick={onSend}
              aria-label="Send message"
              className="w-8 h-8 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] flex items-center justify-center hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 stroke-[2.5]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleToggleMic}
              aria-label={isListening ? "Stop listening" : "Voice message"}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                isListening
                  ? "bg-[#22C55E]/20 text-[#22C55E]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
