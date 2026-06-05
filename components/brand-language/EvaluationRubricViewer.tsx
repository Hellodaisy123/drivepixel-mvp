import {
  buildEvaluationChecklist,
  calculateMockSimilarityScore,
  getEvaluationDimensions,
} from "@/lib/brand-language/evaluation";
import type { BrandLanguageProfile } from "@/lib/brand-language/types";

type EvaluationRubricViewerProps = {
  brandLanguage: BrandLanguageProfile;
};

export function EvaluationRubricViewer({ brandLanguage }: EvaluationRubricViewerProps) {
  const dimensions = getEvaluationDimensions(brandLanguage);
  const checklist = buildEvaluationChecklist(brandLanguage);
  const mockScore = calculateMockSimilarityScore(dimensions.map((dimension) => dimension.score));

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-500">Step 4 / Evaluation</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-normal text-neutral-950">还原度评估标准</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
            第一版只做 Mock 评分和人工检查问题，不代表官方审核或法律合规结论。
          </p>
        </div>
        <div className="rounded-2xl bg-neutral-50 px-4 py-3 text-sm">
          <p className="text-neutral-400">Mock 综合分</p>
          <p className="mt-1 text-xl font-semibold text-neutral-950">{mockScore.score}</p>
          <p className="mt-1 text-xs text-neutral-500">{mockScore.level}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {dimensions.map((dimension) => (
          <div key={dimension.key} className="rounded-2xl bg-neutral-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-neutral-950">{dimension.label}</h3>
              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 ring-1 ring-neutral-200">
                {dimension.score}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-neutral-600">{dimension.rationale}</p>
            <p className="mt-3 text-xs text-neutral-400">
              来源：{dimension.source_ids.join(" / ")} · 状态：{dimension.human_review_status}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-neutral-200 p-4">
        <h3 className="text-base font-semibold text-neutral-950">人工检查问题</h3>
        <div className="mt-4 grid gap-3">
          {checklist.map((item) => (
            <div key={item.key} className="flex gap-3 rounded-2xl bg-neutral-50 p-3 text-sm leading-6 text-neutral-700">
              <span className={item.required ? "font-semibold text-rose-600" : "font-semibold text-neutral-400"}>
                {item.required ? "必查" : "复核"}
              </span>
              <p>{item.question}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
