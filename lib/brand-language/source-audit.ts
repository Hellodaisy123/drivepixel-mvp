import type { ConfidenceLevel, SourceAuditItem, SourceType } from "./types";

export type SourceConfidenceSummary = {
  score: number;
  confidence_level: ConfidenceLevel;
  approved_count: number;
  caution_count: number;
  pending_count: number;
  rejected_count: number;
  usable_count: number;
  total_count: number;
  notes: string[];
};

export function getApprovedSources(sources: SourceAuditItem[]): SourceAuditItem[] {
  return sources.filter((source) => source.human_decision === "approved");
}

export function getCautionSources(sources: SourceAuditItem[]): SourceAuditItem[] {
  return sources.filter((source) => source.human_decision === "caution");
}

export function getRejectedSources(sources: SourceAuditItem[]): SourceAuditItem[] {
  return sources.filter((source) => source.human_decision === "rejected");
}

export function getPendingSources(sources: SourceAuditItem[]): SourceAuditItem[] {
  return sources.filter((source) => source.human_decision === "pending");
}

export function groupSourcesByType(sources: SourceAuditItem[]): Record<SourceType, SourceAuditItem[]> {
  return sources.reduce(
    (groups, source) => {
      groups[source.source_type].push(source);
      return groups;
    },
    createEmptySourceTypeGroups(),
  );
}

export function calculateSourceConfidence(sources: SourceAuditItem[]): SourceConfidenceSummary {
  if (sources.length === 0) {
    return {
      score: 0,
      confidence_level: "low",
      approved_count: 0,
      caution_count: 0,
      pending_count: 0,
      rejected_count: 0,
      usable_count: 0,
      total_count: 0,
      notes: ["No sources were provided."],
    };
  }

  const approvedSources = getApprovedSources(sources);
  const cautionSources = getCautionSources(sources);
  const pendingSources = getPendingSources(sources);
  const rejectedSources = getRejectedSources(sources);
  const usableSources = sources.filter((source) => source.human_decision === "approved" || source.human_decision === "caution");

  // V1 uses transparent heuristic scoring so reviewers can understand why a source set is high, medium, or low confidence.
  const totalScore = usableSources.reduce((sum, source) => {
    return sum + scoreReliability(source) + scoreRelevance(source) + scoreRecommendation(source) + scoreHumanDecision(source);
  }, 0);

  const maxScore = Math.max(sources.length * 4, 1);
  const score = roundToTwoDecimals(totalScore / maxScore);
  const confidence_level = score >= 0.72 ? "high" : score >= 0.45 ? "medium" : "low";
  const notes = buildConfidenceNotes(sources, approvedSources, cautionSources, pendingSources, rejectedSources);

  return {
    score,
    confidence_level,
    approved_count: approvedSources.length,
    caution_count: cautionSources.length,
    pending_count: pendingSources.length,
    rejected_count: rejectedSources.length,
    usable_count: usableSources.length,
    total_count: sources.length,
    notes,
  };
}

function createEmptySourceTypeGroups(): Record<SourceType, SourceAuditItem[]> {
  return {
    official_website: [],
    official_model_page: [],
    official_news: [],
    official_social: [],
    official_campaign: [],
    third_party_media: [],
    dealer_material: [],
    user_uploaded: [],
    unknown: [],
  };
}

function scoreReliability(source: SourceAuditItem): number {
  if (source.reliability === "high") return 1;
  if (source.reliability === "medium") return 0.6;
  return 0.2;
}

function scoreRelevance(source: SourceAuditItem): number {
  if (source.relevance === "high") return 1;
  if (source.relevance === "medium") return 0.6;
  return 0.2;
}

function scoreRecommendation(source: SourceAuditItem): number {
  if (source.ai_recommendation === "use") return 1;
  if (source.ai_recommendation === "use_with_caution") return 0.5;
  return 0;
}

function scoreHumanDecision(source: SourceAuditItem): number {
  if (source.human_decision === "approved") return 1;
  if (source.human_decision === "caution") return 0.65;
  if (source.human_decision === "pending") return 0.2;
  return 0;
}

function buildConfidenceNotes(
  sources: SourceAuditItem[],
  approvedSources: SourceAuditItem[],
  cautionSources: SourceAuditItem[],
  pendingSources: SourceAuditItem[],
  rejectedSources: SourceAuditItem[],
): string[] {
  const notes: string[] = [];

  if (approvedSources.length === 0) {
    notes.push("No approved sources yet; extracted brand language should remain pending.");
  }

  if (pendingSources.length > 0) {
    notes.push(`${pendingSources.length} source(s) still require human review.`);
  }

  if (cautionSources.length > 0) {
    notes.push(`${cautionSources.length} source(s) are usable with caution and should be reviewed for long-term brand relevance.`);
  }

  if (rejectedSources.length > 0) {
    notes.push(`${rejectedSources.length} rejected source(s) were excluded from confidence scoring.`);
  }

  if (sources.some((source) => source.is_temporary_campaign_style)) {
    notes.push("Some sources are temporary campaign references; avoid treating all findings as long-term brand language.");
  }

  return notes;
}

function roundToTwoDecimals(value: number): number {
  return Math.round(value * 100) / 100;
}
