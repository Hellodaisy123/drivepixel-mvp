"use client";

import { calculateSourceConfidence, groupSourcesByType } from "@/lib/brand-language/source-audit";
import type { HumanSourceDecision, SourceAuditItem } from "@/lib/brand-language/types";

type SourceAuditPanelProps = {
  sources: SourceAuditItem[];
  onDecisionChange: (sourceId: string, decision: HumanSourceDecision) => void;
};

const recommendationLabels: Record<SourceAuditItem["ai_recommendation"], string> = {
  use: "建议使用",
  use_with_caution: "谨慎使用",
  reject: "建议拒绝",
};

const recommendationStyles: Record<SourceAuditItem["ai_recommendation"], string> = {
  use: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  use_with_caution: "bg-amber-50 text-amber-700 ring-amber-200",
  reject: "bg-rose-50 text-rose-700 ring-rose-200",
};

const humanDecisionLabels: Record<SourceAuditItem["human_decision"], string> = {
  pending: "待确认",
  approved: "批准使用",
  caution: "谨慎使用",
  rejected: "拒绝",
};

const humanDecisionStyles: Record<SourceAuditItem["human_decision"], string> = {
  pending: "bg-neutral-100 text-neutral-600 ring-neutral-200",
  approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  caution: "bg-amber-50 text-amber-700 ring-amber-200",
  rejected: "bg-rose-50 text-rose-700 ring-rose-200",
};

const sourceTypeLabels: Record<SourceAuditItem["source_type"], string> = {
  official_website: "品牌官网",
  official_model_page: "官方车型页",
  official_news: "官方新闻",
  official_social: "官方社媒",
  official_campaign: "官方活动",
  third_party_media: "第三方媒体",
  dealer_material: "经销商物料",
  user_uploaded: "用户上传",
  unknown: "未知",
};

export function SourceAuditPanel({ sources, onDecisionChange }: SourceAuditPanelProps) {
  const confidence = calculateSourceConfidence(sources);
  const groupedSources = groupSourcesByType(sources);
  const activeTypeCount = Object.values(groupedSources).filter((items) => items.length > 0).length;

  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-neutral-500">Step 1 / Source Audit</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-normal text-neutral-950">候选信源审计</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-neutral-500">
            模拟 hybrid 模式下 AI 自动搜索出的候选资料，所有结论仍需要人工确认后才能沉淀为品牌规则。
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 xl:grid-cols-6">
          <Metric label="可信度" value={confidence.confidence_level} />
          <Metric label="资料类型" value={`${activeTypeCount} 类`} />
          <Metric label="批准" value={`${confidence.approved_count}`} />
          <Metric label="谨慎" value={`${confidence.caution_count}`} />
          <Metric label="待确认" value={`${confidence.pending_count}`} />
          <Metric label="拒绝" value={`${confidence.rejected_count}`} />
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="min-w-[1240px] text-left text-sm">
          <thead>
            <tr className="border-y border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500">
              <th className="px-3 py-3">资料</th>
              <th className="px-3 py-3">来源类型</th>
              <th className="px-3 py-3">可用于</th>
              <th className="px-3 py-3">可靠性</th>
              <th className="px-3 py-3">相关性</th>
              <th className="px-3 py-3">AI 建议</th>
              <th className="px-3 py-3">使用边界</th>
              <th className="px-3 py-3">人工决策</th>
              <th className="px-3 py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100">
            {sources.map((source) => (
              <tr key={source.source_id} className="align-top">
                <td className="px-3 py-4">
                  <p className="font-medium text-neutral-950">{source.title}</p>
                  <p className="mt-1 text-xs text-neutral-400">{source.url}</p>
                  {source.risk_notes.length > 0 ? (
                    <p className="mt-2 text-xs leading-5 text-neutral-500">{source.risk_notes[0]}</p>
                  ) : null}
                </td>
                <td className="px-3 py-4 text-neutral-700">{sourceTypeLabels[source.source_type]}</td>
                <td className="px-3 py-4">
                  <div className="flex max-w-[220px] flex-wrap gap-1.5">
                    {source.used_for.map((item) => (
                      <span key={item} className="rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-600">
                        {item}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-3 py-4 text-neutral-700">{source.reliability}</td>
                <td className="px-3 py-4 text-neutral-700">{source.relevance}</td>
                <td className="px-3 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${recommendationStyles[source.ai_recommendation]}`}>
                    {recommendationLabels[source.ai_recommendation]}
                  </span>
                </td>
                <td className="px-3 py-4">
                  <div className="max-w-[220px] space-y-2 text-xs leading-5 text-neutral-600">
                    <p>
                      {source.is_long_term_brand_language ? "可参考长期品牌语言" : "不建议沉淀为长期品牌语言"}
                    </p>
                    <p>{source.is_temporary_campaign_style ? "偏短期活动/促销风格" : "非明显短期活动风格"}</p>
                    {source.risk_notes.length > 0 ? <p className="text-neutral-400">{source.risk_notes[0]}</p> : null}
                  </div>
                </td>
                <td className="px-3 py-4">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ${humanDecisionStyles[source.human_decision]}`}>
                    {humanDecisionLabels[source.human_decision]}
                  </span>
                </td>
                <td className="px-3 py-4">
                  <div className="flex flex-wrap gap-2">
                    <DecisionButton
                      active={source.human_decision === "pending"}
                      testId={`source-decision-${source.source_id}-pending`}
                      label="待确认"
                      tone="pending"
                      onClick={() => onDecisionChange(source.source_id, "pending")}
                    />
                    <DecisionButton
                      active={source.human_decision === "approved"}
                      testId={`source-decision-${source.source_id}-approved`}
                      label="批准使用"
                      tone="approve"
                      onClick={() => onDecisionChange(source.source_id, "approved")}
                    />
                    <DecisionButton
                      active={source.human_decision === "caution"}
                      testId={`source-decision-${source.source_id}-caution`}
                      label="谨慎使用"
                      tone="caution"
                      onClick={() => onDecisionChange(source.source_id, "caution")}
                    />
                    <DecisionButton
                      active={source.human_decision === "rejected"}
                      testId={`source-decision-${source.source_id}-rejected`}
                      label="拒绝"
                      tone="reject"
                      onClick={() => onDecisionChange(source.source_id, "rejected")}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confidence.notes.length > 0 ? (
        <div className="mt-4 rounded-2xl bg-neutral-50 p-4 text-sm leading-6 text-neutral-600">
          {confidence.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      ) : null}
    </section>
  );
}

function DecisionButton({
  active,
  testId,
  label,
  tone,
  onClick,
}: {
  active: boolean;
  testId: string;
  label: string;
  tone: "pending" | "approve" | "caution" | "reject";
  onClick: () => void;
}) {
  const activeStyles: Record<typeof tone, string> = {
    pending: "bg-neutral-600 text-white ring-neutral-600",
    approve: "bg-emerald-600 text-white ring-emerald-600",
    caution: "bg-amber-500 text-white ring-amber-500",
    reject: "bg-rose-600 text-white ring-rose-600",
  };
  const inactiveStyles: Record<typeof tone, string> = {
    pending: "bg-white text-neutral-600 ring-neutral-200 hover:bg-neutral-50",
    approve: "bg-white text-emerald-700 ring-emerald-200 hover:bg-emerald-50",
    caution: "bg-white text-amber-700 ring-amber-200 hover:bg-amber-50",
    reject: "bg-white text-rose-700 ring-rose-200 hover:bg-rose-50",
  };

  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition ${
        active ? activeStyles[tone] : inactiveStyles[tone]
      }`}
    >
      {label}
    </button>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-neutral-50 px-3 py-2">
      <p className="text-xs text-neutral-400">{label}</p>
      <p className="mt-1 font-semibold text-neutral-950">{value}</p>
    </div>
  );
}
