import { BrandLanguageViewer } from "@/components/brand-language/BrandLanguageViewer";
import { EvaluationRubricViewer } from "@/components/brand-language/EvaluationRubricViewer";
import { PromptPackViewer } from "@/components/brand-language/PromptPackViewer";
import { SourceAuditPanel } from "@/components/brand-language/SourceAuditPanel";
import brandLanguageExample from "@/data/brand-language/aito-m9.example.json";
import sourceAuditExample from "@/data/source-audit/aito-m9.sources.example.json";
import { buildGenerationPromptPack } from "@/lib/brand-language/prompt-pack-builder";
import type { BrandLanguageProfile, SourceAudit } from "@/lib/brand-language/types";

const sourceAudit = sourceAuditExample as SourceAudit;
const brandLanguage = brandLanguageExample as BrandLanguageProfile;
const promptPack = buildGenerationPromptPack(brandLanguage, "h5");

export default function BrandLanguageWorkbenchPage() {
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
                当前页面只读展示，不连接真实搜索、截图、官方素材或生图 API。
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-sm">
              <Badge label="模式" value="hybrid" />
              <Badge label="品牌" value={brandLanguage.meta.brand_name} />
              <Badge label="状态" value="Mock" />
            </div>
          </div>
        </header>

        <div className="mt-6 space-y-6">
          <SourceAuditPanel sources={sourceAudit.sources} />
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
