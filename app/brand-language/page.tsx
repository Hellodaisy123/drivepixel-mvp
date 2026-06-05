"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { BrandLanguageViewer } from "@/components/brand-language/BrandLanguageViewer";
import { EvaluationRubricViewer } from "@/components/brand-language/EvaluationRubricViewer";
import { PromptPackViewer } from "@/components/brand-language/PromptPackViewer";
import { SourceAuditPanel } from "@/components/brand-language/SourceAuditPanel";
import brandLanguageExample from "@/data/brand-language/aito-m9.example.json";
import sourceAuditExample from "@/data/source-audit/aito-m9.sources.example.json";
import { buildGenerationPromptPack } from "@/lib/brand-language/prompt-pack-builder";
import {
  calculateSourceConfidence,
  getApprovedSources,
  getPendingSources,
  getRejectedSources,
} from "@/lib/brand-language/source-audit";
import type { BrandLanguageProfile, HumanSourceDecision, SourceAudit, SourceAuditItem } from "@/lib/brand-language/types";

const sourceAudit = sourceAuditExample as SourceAudit;
const brandLanguage = brandLanguageExample as BrandLanguageProfile;
const promptPack = buildGenerationPromptPack(brandLanguage, "h5");

export default function BrandLanguageWorkbenchPage() {
  const [sources, setSources] = useState<SourceAuditItem[]>(sourceAudit.sources);

  const approvedSources = useMemo(() => getApprovedSources(sources), [sources]);
  const pendingSources = useMemo(() => getPendingSources(sources), [sources]);
  const rejectedSources = useMemo(() => getRejectedSources(sources), [sources]);
  const confidence = useMemo(() => calculateSourceConfidence(sources), [sources]);
  const hasApprovedNonOfficialSource = useMemo(() => {
    return approvedSources.some((source) => {
      return source.source_type === "dealer_material" || source.source_type === "third_party_media";
    });
  }, [approvedSources]);

  function handleDecisionChange(sourceId: string, decision: HumanSourceDecision) {
    setSources((currentSources) => {
      return currentSources.map((source) => {
        if (source.source_id !== sourceId) return source;
        return {
          ...source,
          human_decision: decision,
        };
      });
    });
  }

  return (
    <main className="min-h-screen bg-[#f6f7f9] px-4 py-6 text-neutral-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-medium text-neutral-500">Brand Design Language Extractor</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-normal text-neutral-950 sm:text-4xl">
                品牌语言工作台
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-500">
                以问界 M9 Mock 数据演示 hybrid 流程：AI 候选信源审计、人工确认状态、品牌语言配置、Prompt 包和还原度评估。
                当前页面只做前端状态模拟，不连接真实搜索、截图、官方素材、生图 API 或后端保存。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              <Badge label="模式" value="hybrid" />
              <Badge label="已批准" value={`${approvedSources.length}`} />
              <Badge label="待确认" value={`${pendingSources.length}`} />
              <Badge label="已拒绝" value={`${rejectedSources.length}`} />
              <Badge label="可信度" value={confidence.confidence_level} />
              <Badge label="品牌" value={brandLanguage.meta.brand_name} />
              <Badge label="状态" value="Mock" />
              <Badge label="总信源" value={`${sources.length}`} />
            </div>
          </div>

          <div className="mt-5 grid gap-3">
            {approvedSources.length < 3 ? (
              <Notice tone="warning">当前已确认信源不足，品牌语言提炼置信度较低。</Notice>
            ) : null}
            {hasApprovedNonOfficialSource ? (
              <Notice tone="risk">当前包含非官方资料，请人工确认它是否代表长期品牌语言，而非短期促销风格。</Notice>
            ) : null}
          </div>
        </header>

        <div className="mt-6 space-y-6">
          <SourceAuditPanel sources={sources} onDecisionChange={handleDecisionChange} />
          <BrandLanguageViewer brandLanguage={brandLanguage} />
          <PromptPackViewer promptPack={promptPack} />
          <EvaluationRubricViewer brandLanguage={brandLanguage} />
        </div>
      </div>
    </main>
  );
}

function Badge({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-neutral-50 px-4 py-3">
      <p className="text-xs text-neutral-400">{label}</p>
      <p className="mt-1 font-semibold text-neutral-950">{value}</p>
    </div>
  );
}

function Notice({ tone, children }: { tone: "warning" | "risk"; children: ReactNode }) {
  const style =
    tone === "warning"
      ? "bg-amber-50 text-amber-800 ring-amber-200"
      : "bg-rose-50 text-rose-800 ring-rose-200";

  return <p className={`rounded-2xl px-4 py-3 text-sm leading-6 ring-1 ${style}`}>{children}</p>;
}
