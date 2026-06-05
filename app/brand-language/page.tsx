"use client";

import { useEffect, useMemo, useState } from "react";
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
  getCautionSources,
  getPendingSources,
  getRejectedSources,
} from "@/lib/brand-language/source-audit";
import type { BrandLanguageProfile, HumanSourceDecision, SourceAudit, SourceAuditItem } from "@/lib/brand-language/types";

const sourceAudit = sourceAuditExample as SourceAudit;
const brandLanguage = brandLanguageExample as BrandLanguageProfile;
const promptPack = buildGenerationPromptPack(brandLanguage, "h5");
const generationStages = [
  "正在分析品牌定位",
  "正在提炼视觉语言",
  "正在转译 AI 生图 Prompt",
  "正在生成还原度评估标准",
  "已完成",
] as const;

type GenerationStatus = "idle" | "running" | "completed";

export default function BrandLanguageWorkbenchPage() {
  const [sources, setSources] = useState<SourceAuditItem[]>(sourceAudit.sources);
  const [generationStatus, setGenerationStatus] = useState<GenerationStatus>("idle");
  const [generationStepIndex, setGenerationStepIndex] = useState(0);

  const approvedSources = useMemo(() => getApprovedSources(sources), [sources]);
  const cautionSources = useMemo(() => getCautionSources(sources), [sources]);
  const pendingSources = useMemo(() => getPendingSources(sources), [sources]);
  const rejectedSources = useMemo(() => getRejectedSources(sources), [sources]);
  const confidence = useMemo(() => calculateSourceConfidence(sources), [sources]);
  const usableSources = useMemo(() => [...approvedSources, ...cautionSources], [approvedSources, cautionSources]);
  const canGenerate = approvedSources.length >= 3;
  const hasRiskyUsableSource = useMemo(() => {
    return usableSources.some((source) => {
      return source.source_type === "dealer_material" || source.source_type === "third_party_media";
    });
  }, [usableSources]);
  const showCautionRisk = cautionSources.length > 0 || hasRiskyUsableSource;

  useEffect(() => {
    if (generationStatus !== "running") return;

    if (generationStepIndex >= generationStages.length - 1) {
      setGenerationStatus("completed");
      return;
    }

    const timer = window.setTimeout(() => {
      setGenerationStepIndex((current) => current + 1);
    }, 650);

    return () => window.clearTimeout(timer);
  }, [generationStatus, generationStepIndex]);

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
    setGenerationStatus("idle");
    setGenerationStepIndex(0);
  }

  function handleGenerateBrandLanguage() {
    if (!canGenerate) return;
    setGenerationStatus("running");
    setGenerationStepIndex(0);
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
            <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 xl:grid-cols-6">
              <Badge label="模式" value="hybrid" />
              <Badge label="批准使用" value={`${approvedSources.length}`} />
              <Badge label="谨慎使用" value={`${cautionSources.length}`} />
              <Badge label="待确认" value={`${pendingSources.length}`} />
              <Badge label="已拒绝" value={`${rejectedSources.length}`} />
              <Badge label="可用信源总数" value={`${usableSources.length}`} />
              <Badge label="当前可信度" value={confidence.confidence_level} />
            </div>
          </div>

          <WorkflowStepper generationStatus={generationStatus} canGenerate={canGenerate} />

          <div className="mt-5 grid gap-3">
            {approvedSources.length < 3 ? (
              <Notice tone="warning">当前已确认信源不足，品牌语言提炼置信度较低。</Notice>
            ) : null}
            {showCautionRisk ? (
              <Notice tone="risk">当前包含非官方资料，请人工确认它是否代表长期品牌语言，而非短期促销风格。</Notice>
            ) : null}
            <Notice tone="neutral">当前为 Mock 流程，不代表真实官方设计规范；生产版本需替换为真实已确认信源。</Notice>
          </div>
        </header>

        <div className="mt-6 space-y-6">
          <SourceAuditPanel sources={sources} onDecisionChange={handleDecisionChange} />
          <GenerationControlPanel
            canGenerate={canGenerate}
            cautionCount={cautionSources.length}
            generationStatus={generationStatus}
            generationStepIndex={generationStepIndex}
            onGenerate={handleGenerateBrandLanguage}
          />
          {generationStatus === "completed" ? (
            <>
              <BrandLanguageViewer brandLanguage={brandLanguage} />
              <PromptPackViewer promptPack={promptPack} />
              <EvaluationRubricViewer brandLanguage={brandLanguage} />
            </>
          ) : null}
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

function WorkflowStepper({ generationStatus, canGenerate }: { generationStatus: GenerationStatus; canGenerate: boolean }) {
  const steps = [
    { label: "候选信源审计", state: "done" },
    { label: "人工确认信源", state: canGenerate ? "done" : "active" },
    { label: "生成品牌语言配置", state: generationStatus === "completed" ? "done" : generationStatus === "running" ? "active" : "idle" },
    { label: "生成 AI Prompt Pack", state: generationStatus === "completed" ? "done" : "idle" },
    { label: "还原度评估", state: generationStatus === "completed" ? "done" : "idle" },
  ];

  return (
    <div className="mt-6 grid gap-2 lg:grid-cols-5">
      {steps.map((step, index) => (
        <div
          key={step.label}
          className={`rounded-2xl px-4 py-3 text-sm ring-1 ${
            step.state === "done"
              ? "bg-neutral-950 text-white ring-neutral-950"
              : step.state === "active"
                ? "bg-amber-50 text-amber-900 ring-amber-200"
                : "bg-neutral-50 text-neutral-500 ring-neutral-200"
          }`}
        >
          <p className="text-xs opacity-70">0{index + 1}</p>
          <p className="mt-1 font-semibold">{step.label}</p>
        </div>
      ))}
    </div>
  );
}

function GenerationControlPanel({
  canGenerate,
  cautionCount,
  generationStatus,
  generationStepIndex,
  onGenerate,
}: {
  canGenerate: boolean;
  cautionCount: number;
  generationStatus: GenerationStatus;
  generationStepIndex: number;
  onGenerate: () => void;
}) {
  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-500">Step 3 / Generate Brand Language</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-normal text-neutral-950">生成品牌语言配置</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
            第一版使用前端定时模拟分析流程。完成后展示现有问界 M9 Mock 品牌语言配置。
          </p>
        </div>
        <button
          type="button"
          disabled={!canGenerate || generationStatus === "running"}
          onClick={onGenerate}
          className="rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-200 disabled:text-neutral-400"
        >
          {generationStatus === "running" ? "生成中" : generationStatus === "completed" ? "重新生成" : "生成品牌语言配置"}
        </button>
      </div>

      <div className="mt-5 grid gap-3">
        {!canGenerate ? (
          <Notice tone="warning">请至少确认 3 条高相关信源后再生成品牌语言配置。</Notice>
        ) : null}
        {canGenerate && cautionCount > 0 ? (
          <Notice tone="risk">当前包含谨慎使用信源，允许生成，但需人工确认它是否代表长期品牌语言。</Notice>
        ) : null}
        <Notice tone="neutral">当前为 Mock 示例，真实版本将基于已确认信源进行多模态分析。</Notice>
      </div>

      {generationStatus !== "idle" ? (
        <div className="mt-5 grid gap-2">
          {generationStages.map((stage, index) => (
            <div
              key={stage}
              className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm ${
                index < generationStepIndex || generationStatus === "completed"
                  ? "bg-emerald-50 text-emerald-800"
                  : index === generationStepIndex
                    ? "bg-neutral-950 text-white"
                    : "bg-neutral-50 text-neutral-400"
              }`}
            >
              <span>{stage}</span>
              <span className="text-xs">
                {index < generationStepIndex || generationStatus === "completed"
                  ? "完成"
                  : index === generationStepIndex
                    ? "进行中"
                    : "等待"}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

function Notice({ tone, children }: { tone: "warning" | "risk" | "neutral"; children: ReactNode }) {
  const style = {
    warning: "bg-amber-50 text-amber-800 ring-amber-200",
    risk: "bg-rose-50 text-rose-800 ring-rose-200",
    neutral: "bg-neutral-50 text-neutral-600 ring-neutral-200",
  }[tone];

  return <p className={`rounded-2xl px-4 py-3 text-sm leading-6 ring-1 ${style}`}>{children}</p>;
}
