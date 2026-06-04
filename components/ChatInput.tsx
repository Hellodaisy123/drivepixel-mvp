"use client";

import { ArrowUp, BookOpen, Check, ClipboardCopy, Eraser, Plus, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";

type ChatInputProps = {
  value: string;
  promptText?: string;
  isGenerated: boolean;
  activeTemplateName?: string;
  children?: ReactNode;
  onChange: (value: string) => void;
  onGenerate: () => void;
  onClear: () => void;
};

export function ChatInput({
  value,
  promptText,
  isGenerated,
  activeTemplateName,
  children,
  onChange,
  onGenerate,
  onClear
}: ChatInputProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "blocked">("idle");
  const visibleText = isGenerated && promptText ? promptText : value;

  async function handleCopy() {
    if (!promptText) return;
    const didCopy = await copyToClipboard(promptText);
    setCopyState(didCopy ? "copied" : "blocked");
    window.setTimeout(() => setCopyState("idle"), 1400);
  }

  return (
    <section className="rounded-[28px] border border-neutral-200 bg-white px-4 py-4 shadow-[0_18px_50px_rgba(20,20,20,0.08)] sm:px-5">
      {isGenerated && promptText ? (
        <div className="max-h-56 min-h-36 overflow-auto whitespace-pre-wrap px-1 py-1 text-[15px] leading-8 text-neutral-900 sm:text-base">
          {visibleText}
        </div>
      ) : (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="例如：帮我做一张奔驰 C 级二手车促销海报，突出精品车况和低首付"
          className="min-h-28 w-full resize-none border-0 bg-transparent px-1 py-1 text-[15px] leading-8 text-neutral-900 outline-none placeholder:text-neutral-400 sm:text-base"
        />
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-100"
            title="添加"
            aria-label="添加"
          >
            <Plus className="h-5 w-5" />
          </button>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-100"
            title="模板"
            aria-label="模板"
          >
            <BookOpen className="h-5 w-5" />
          </button>
          {activeTemplateName ? (
            <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 text-sm text-blue-600">
              <Sparkles className="h-4 w-4" />
              {activeTemplateName}
            </span>
          ) : (
            <span className="inline-flex h-9 items-center rounded-full border border-neutral-200 bg-neutral-50 px-3 text-sm text-neutral-500">
              Design
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {promptText ? (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-100"
              title={copyState === "copied" ? "已复制" : copyState === "blocked" ? "复制受限" : "复制 Prompt"}
              aria-label="复制 Prompt"
            >
              {copyState === "copied" ? <Check className="h-5 w-5 text-emerald-600" /> : <ClipboardCopy className="h-5 w-5" />}
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClear}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-700 transition hover:bg-neutral-100"
            title="清空"
            aria-label="清空"
          >
            <Eraser className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onGenerate}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white shadow-sm transition hover:bg-neutral-800"
            title="生成"
            aria-label="生成"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </div>
      </div>

      {children ? <div className="mt-3 border-t border-neutral-100 pt-3">{children}</div> : null}
    </section>
  );
}

async function copyToClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const didCopy = document.execCommand("copy");
    document.body.removeChild(textarea);
    return didCopy;
  }
}
