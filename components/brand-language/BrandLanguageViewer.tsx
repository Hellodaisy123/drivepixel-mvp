import type { ReactNode } from "react";
import type { BrandLanguageProfile, EvidenceBackedValue } from "@/lib/brand-language/types";

type BrandLanguageViewerProps = {
  brandLanguage: BrandLanguageProfile;
};

export function BrandLanguageViewer({ brandLanguage }: BrandLanguageViewerProps) {
  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-500">Step 2 / Brand Language</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-normal text-neutral-950">最终品牌语言配置</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
            以下为基于已确认 Mock 资料提炼的示例配置，不代表真实官方规范。
          </p>
        </div>
        <div className="rounded-2xl bg-neutral-50 px-4 py-3 text-sm">
          <p className="text-neutral-400">人工状态</p>
          <p className="mt-1 font-semibold text-neutral-950">{brandLanguage.meta.human_review_status}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <InfoBlock title="品牌定位" item={brandLanguage.brand_positioning} />
        <InfoBlock title="设计关键词" item={brandLanguage.design_keywords} />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <Panel title="视觉系统">
          <InfoBlock title="色彩" item={brandLanguage.visual_system.color.usage_notes} compact />
          <TokenRow label="主色" values={brandLanguage.visual_system.color.primary.value} />
          <TokenRow label="辅助色" values={brandLanguage.visual_system.color.secondary.value} />
          <TokenRow label="强调色" values={brandLanguage.visual_system.color.accent.value} />
          <InfoBlock title="版式" item={brandLanguage.visual_system.layout} compact />
          <InfoBlock title="字体" item={brandLanguage.visual_system.typography} compact />
          <InfoBlock title="图像" item={brandLanguage.visual_system.image} compact />
          <TokenRow label="图形元素" values={brandLanguage.visual_system.graphic_elements.value} />
        </Panel>

        <Panel title="文案系统">
          <TokenRow label="语气" values={brandLanguage.copywriting_system.tone.value} />
          <InfoBlock title="标题风格" item={brandLanguage.copywriting_system.headline_style} compact />
          <InfoBlock title="正文风格" item={brandLanguage.copywriting_system.body_style} compact />
          <InfoBlock title="CTA 风格" item={brandLanguage.copywriting_system.cta_style} compact />
          <TokenRow label="限制表达" values={brandLanguage.copywriting_system.restricted_claims.value} />
        </Panel>
      </div>
    </section>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-neutral-50 p-4">
      <h3 className="text-base font-semibold text-neutral-950">{title}</h3>
      <div className="mt-4 space-y-4">{children}</div>
    </div>
  );
}

function InfoBlock<T extends string | string[]>({
  title,
  item,
  compact = false,
}: {
  title: string;
  item: EvidenceBackedValue<T>;
  compact?: boolean;
}) {
  const value = Array.isArray(item.value) ? item.value.join("、") : item.value;

  return (
    <div className={compact ? "" : "rounded-2xl bg-neutral-50 p-4"}>
      <p className="text-xs font-medium text-neutral-400">{title}</p>
      <p className="mt-1 text-sm leading-6 text-neutral-800">{value}</p>
      <p className="mt-2 text-xs text-neutral-400">
        来源：{item.source_ids.join(" / ")} · 可信度：{item.confidence_level}
      </p>
    </div>
  );
}

function TokenRow({ label, values }: { label: string; values: string[] }) {
  return (
    <div>
      <p className="text-xs font-medium text-neutral-400">{label}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {values.map((value) => (
          <span key={value} className="rounded-full bg-white px-3 py-1 text-xs text-neutral-700 ring-1 ring-neutral-200">
            {value}
          </span>
        ))}
      </div>
    </div>
  );
}
