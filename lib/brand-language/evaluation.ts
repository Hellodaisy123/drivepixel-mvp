import type { BrandLanguageEvaluation, BrandLanguageProfile, EvaluationMetric } from "./types";

export type EvaluationDimensionKey = keyof BrandLanguageEvaluation;

export type EvaluationDimension = {
  key: EvaluationDimensionKey;
  label: string;
  score: number;
  rationale: string;
  source_ids: string[];
  confidence_level: EvaluationMetric["confidence_level"];
  human_review_status: EvaluationMetric["human_review_status"];
};

export type EvaluationChecklistItem = {
  key: EvaluationDimensionKey;
  question: string;
  source_ids: string[];
  required: boolean;
};

export type MockSimilarityScore = {
  score: number;
  level: "strong" | "acceptable" | "weak";
  notes: string[];
};

const EVALUATION_LABELS: Record<EvaluationDimensionKey, string> = {
  color_similarity: "Color similarity",
  layout_similarity: "Layout similarity",
  typography_similarity: "Typography similarity",
  image_style_similarity: "Image style similarity",
  copy_tone_similarity: "Copy tone similarity",
  overall_brand_mood_similarity: "Overall brand mood similarity",
  compliance_safety: "Compliance safety",
};

const CHECKLIST_QUESTIONS: Record<EvaluationDimensionKey, string> = {
  color_similarity: "Do the colors match the confirmed brand mood and avoid unsupported official color claims?",
  layout_similarity: "Does the layout preserve the confirmed hierarchy, spacing, and channel fit?",
  typography_similarity: "Do font weight, size, hierarchy, and spacing feel aligned with the brand direction?",
  image_style_similarity: "Does the image style match the confirmed vehicle, people, lighting, and scene direction without copying source material?",
  copy_tone_similarity: "Does the copy match the confirmed tone and avoid unsupported claims or exaggerated wording?",
  overall_brand_mood_similarity: "Does the final material still feel aligned with the target brand after adapting to the selected channel?",
  compliance_safety: "Have pricing, financing, configuration, official authorization, and legal claims been manually reviewed?",
};

export function getEvaluationDimensions(brandLanguage: BrandLanguageProfile): EvaluationDimension[] {
  return Object.entries(brandLanguage.evaluation).map(([key, metric]) => {
    const dimensionKey = key as EvaluationDimensionKey;

    return {
      key: dimensionKey,
      label: EVALUATION_LABELS[dimensionKey],
      score: metric.score,
      rationale: metric.rationale,
      source_ids: metric.source_ids,
      confidence_level: metric.confidence_level,
      human_review_status: metric.human_review_status,
    };
  });
}

export function buildEvaluationChecklist(brandLanguage: BrandLanguageProfile): EvaluationChecklistItem[] {
  return getEvaluationDimensions(brandLanguage).map((dimension) => {
    return {
      key: dimension.key,
      question: CHECKLIST_QUESTIONS[dimension.key],
      source_ids: dimension.source_ids,
      required: dimension.key === "compliance_safety" || dimension.score < 0.75,
    };
  });
}

export function calculateMockSimilarityScore(scores: number[]): MockSimilarityScore {
  if (scores.length === 0) {
    return {
      score: 0,
      level: "weak",
      notes: ["No scores were provided."],
    };
  }

  // Clamp scores so mock calculations remain stable even when callers pass rough model outputs later.
  const normalizedScores = scores.map((score) => clamp(score, 0, 1));
  const score = roundToTwoDecimals(normalizedScores.reduce((sum, item) => sum + item, 0) / normalizedScores.length);
  const level = score >= 0.78 ? "strong" : score >= 0.58 ? "acceptable" : "weak";
  const notes = buildSimilarityNotes(score, normalizedScores);

  return {
    score,
    level,
    notes,
  };
}

function buildSimilarityNotes(score: number, scores: number[]): string[] {
  const notes: string[] = [`Mock average similarity score: ${score}.`];

  if (scores.some((item) => item < 0.5)) {
    notes.push("At least one dimension is weak and should be reviewed manually.");
  }

  if (score < 0.58) {
    notes.push("Overall similarity is weak; revise prompt, visual system, or source selection before use.");
  }

  return notes;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function roundToTwoDecimals(value: number): number {
  return Math.round(value * 100) / 100;
}
