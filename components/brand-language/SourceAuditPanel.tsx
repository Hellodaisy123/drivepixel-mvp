import { calculateSourceConfidence, groupSourcesByType } from "@/lib/brand-language/source-audit";
import type { SourceAuditItem } from "@/lib/brand-language/types";

type SourceAuditPanelProps = {
  sources: SourceAuditItem[];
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
  approved: "已确认",
  rejected: "已拒绝",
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

export function SourceAuditPanel({ sources }: SourceAuditPanelProps) {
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

        <div className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          <Metric label="可信度" value={confidence.confidence_level} />
          <Metric label="资料类型" value={`${activeTypeCount} 类`} />
          <Metric label="已确认" value={`${confidence.approved_count}`} />
          <Metric label="待确认" value={`${confidence.pending_count}`} />
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="min-w-[960px] text-left text-sm">
          <thead>
            <tr className="border-y border-neutral-200 bg-neutral-50 text-xs font-medium text-neutral-500">
              <th className="px-3 py-3">资料</th>
              <th className="px-3 py-3">类型</th>
              <th className="px-3 py-3">用途</th>
              <th className="px-3 py-3">可靠性</th>
              <th className="px-3 py-3">相关性</th>
              <th className="px-3 py-3">AI 建议</th>
              <th className="px-3 py-3">人工状态</th>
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
                <td className="px-3 py-4 text-neutral-700">{humanDecisionLabels[source.human_decision]}</td>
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

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-neutral-50 px-3 py-2">
      <p className="text-xs text-neutral-400">{label}</p>
      <p className="mt-1 font-semibold text-neutral-950">{value}</p>
    </div>
  );
}
