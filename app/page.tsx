"use client";

import { useMemo, useState } from "react";
import { BrandSelector } from "@/components/BrandSelector";
import { ChatInput } from "@/components/ChatInput";
import { FormatGallery } from "@/components/FormatGallery";
import { brands } from "@/data/brands";
import type { PromptTemplate } from "@/data/templates";
import { buildPromptResult } from "@/lib/prompt-builder";

export default function Home() {
  const [input, setInput] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null);
  const [selectedBrandName, setSelectedBrandName] = useState<string | null>(null);
  const [hasGenerated, setHasGenerated] = useState(false);

  const selectedBrand = useMemo(
    () => brands.find((brand) => brand.brand_name === selectedBrandName) ?? null,
    [selectedBrandName]
  );

  const result = useMemo(() => {
    if (!hasGenerated && input.trim().length === 0 && !selectedTemplate) return null;
    return buildPromptResult({
      input,
      brand: selectedBrand,
      template: selectedTemplate
    });
  }, [hasGenerated, input, selectedBrand, selectedTemplate]);

  function handleTemplateSelect(template: PromptTemplate) {
    setSelectedTemplate(template);
    setInput(template.example_prompt);
    setHasGenerated(true);
  }

  function handleGenerate() {
    setHasGenerated(true);
  }

  function handleClear() {
    setInput("");
    setSelectedTemplate(null);
    setSelectedBrandName(null);
    setHasGenerated(false);
  }

  return (
    <main className="min-h-screen bg-white px-4 py-8 text-neutral-950 sm:px-6">
      <aside className="fixed left-0 top-0 hidden h-screen w-[70px] border-r border-neutral-100 bg-white lg:block">
        <div className="flex h-full flex-col items-center gap-6 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-950 text-sm font-semibold text-white">车</div>
          <div className="h-9 w-9 rounded-full border border-neutral-200" />
          <div className="h-10 w-10 rounded-2xl bg-neutral-100" />
          <div className="h-9 w-9 rounded-full border border-neutral-200" />
          <div className="h-9 w-9 rounded-full border border-neutral-200" />
        </div>
      </aside>

      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-[920px] flex-col justify-center gap-7 pt-10 lg:pl-[70px]">
        <header className="flex justify-center">
          <img
            src="/drivepixel-logo.png"
            alt="DrivePixel AI Auto Visuals"
            className="h-auto w-[260px] object-contain sm:w-[320px]"
          />
        </header>

        <ChatInput
          value={input}
          promptText={result?.finalPrompt}
          isGenerated={Boolean(result)}
          activeTemplateName={selectedTemplate?.template_name}
          onChange={(value) => {
            setInput(value);
            setSelectedTemplate(null);
            setHasGenerated(false);
          }}
          onGenerate={handleGenerate}
          onClear={handleClear}
        >
          {selectedTemplate ? (
            <BrandSelector brands={brands} selectedBrandName={selectedBrandName} onChange={(brandName) => {
              setSelectedBrandName(brandName);
              setHasGenerated(true);
            }} />
          ) : null}
        </ChatInput>

        <FormatGallery
          activeTemplateId={selectedTemplate?.template_id}
          onSelect={handleTemplateSelect}
        />
      </div>
    </main>
  );
}
