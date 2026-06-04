import type { StructuredPromptResult } from "@/lib/prompt-builder";

type PromptResultProps = {
  result: StructuredPromptResult | null;
};

export function PromptResult({ result }: PromptResultProps) {
  if (!result) return null;

  const rows = [
    ["任务类型", result.taskType],
    ["品牌", result.brand],
    ["车型", result.carModel],
    ["物料类型", result.materialType],
    ["目标渠道", result.targetChannel],
    ["核心卖点", result.coreSellingPoints.join("、")],
    ["品牌调性", result.brandTone],
    ["视觉方向", result.visualDirection],
    ["文案方向", result.copyDirection],
    ["合规约束", result.complianceRules.join("；")]
  ];

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white/80 p-4">
      <h2 className="text-sm font-semibold text-neutral-950">结构化拆解</h2>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {rows.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-neutral-50 px-3 py-2">
            <p className="text-[11px] text-neutral-500">{label}</p>
            <p className="mt-1 line-clamp-2 text-sm leading-6 text-neutral-800">{value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
