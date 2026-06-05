"use client";

import { useState } from "react";
import type { GenerationPromptPack } from "@/lib/brand-language/prompt-pack-builder";

type PromptPackViewerProps = {
  promptPack: GenerationPromptPack;
};

const promptLabels: Array<[keyof Omit<GenerationPromptPack, "material_type" | "final_combined_prompt">, string]> = [
  ["positive_prompt", "Positive Prompt"],
  ["negative_prompt", "Negative Prompt"],
  ["layout_prompt", "Layout Prompt"],
  ["typography_prompt", "Typography Prompt"],
  ["image_prompt", "Image Prompt"],
  ["copy_prompt", "Copy Prompt"],
];

export function PromptPackViewer({ promptPack }: PromptPackViewerProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const didCopy = await copyText(promptPack.final_combined_prompt);
    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  }

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-500">Step 3 / Prompt Pack</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-normal text-neutral-950">可复制生图 Prompt 包</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
            当前示例按 H5 长页物料拼装，完整 Prompt 会合并品牌、版式、字体、图像、文案和负向约束。
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-full bg-neutral-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          {copied ? "已复制" : "复制完整 Prompt"}
        </button>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {promptLabels.map(([key, label]) => (
          <PromptBlock key={key} title={label} content={promptPack[key]} />
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-neutral-950 p-4 text-white">
        <p className="text-sm font-semibold">Final Combined Prompt</p>
        <pre className="mt-3 max-h-[360px] overflow-auto whitespace-pre-wrap text-xs leading-6 text-neutral-100">
          {promptPack.final_combined_prompt}
        </pre>
      </div>
    </section>
  );
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return fallbackCopyText(text);
  }
}

function fallbackCopyText(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "true");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

function PromptBlock({ title, content }: { title: string; content: string }) {
  return (
    <div className="rounded-2xl bg-neutral-50 p-4">
      <p className="text-sm font-semibold text-neutral-950">{title}</p>
      <p className="mt-2 text-sm leading-6 text-neutral-600">{content}</p>
    </div>
  );
}
