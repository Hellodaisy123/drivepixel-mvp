export type SourceMode = "auto_search" | "user_provided" | "hybrid";

export type SourceType =
  | "official_website"
  | "official_model_page"
  | "official_news"
  | "official_social"
  | "official_campaign"
  | "third_party_media"
  | "dealer_material"
  | "user_uploaded"
  | "unknown";

export type ContentType = "webpage" | "image" | "video_frame" | "pdf" | "text" | "screenshot";

export type SourceUsage =
  | "positioning"
  | "visual_style"
  | "copywriting"
  | "layout"
  | "color"
  | "typography"
  | "image_style"
  | "ai_prompt"
  | "evaluation";

export type ConfidenceLevel = "high" | "medium" | "low";

export type HumanReviewStatus = "pending" | "approved" | "rejected" | "needs_review";

export type SourceReliability = "high" | "medium" | "low";

export type SourceRelevance = "high" | "medium" | "low";

export type AiSourceRecommendation = "use" | "use_with_caution" | "reject";

export type HumanSourceDecision = "pending" | "approved" | "caution" | "rejected";

export type SourceAudit = {
  source_mode: SourceMode;
  sources: SourceAuditItem[];
};

export type SourceAuditItem = {
  source_id: string;
  title: string;
  url: string;
  source_type: SourceType;
  content_type: ContentType;
  used_for: SourceUsage[];
  reliability: SourceReliability;
  relevance: SourceRelevance;
  is_long_term_brand_language: boolean;
  is_temporary_campaign_style: boolean;
  risk_notes: string[];
  ai_recommendation: AiSourceRecommendation;
  human_decision: HumanSourceDecision;
  human_notes: string;
  captured_at: string;
};

export type SourceReference = {
  source_id: string;
  title: string;
  url: string;
  human_review_status: HumanReviewStatus;
  notes?: string;
};

export type EvidenceBackedValue<T> = {
  value: T;
  source_ids: string[];
  confidence_level: ConfidenceLevel;
  human_review_status: HumanReviewStatus;
  notes?: string;
};

export type BrandLanguageProfile = {
  meta: BrandLanguageMeta;
  sources: SourceReference[];
  brand_positioning: EvidenceBackedValue<string>;
  design_keywords: EvidenceBackedValue<string[]>;
  visual_system: VisualSystem;
  copywriting_system: CopywritingSystem;
  ai_generation_pack: AiGenerationPack;
  application_rules: ApplicationRules;
  evaluation: BrandLanguageEvaluation;
};

export type BrandLanguageMeta = {
  brand_name: string;
  version: string;
  source_mode: SourceMode;
  confidence_level: ConfidenceLevel;
  human_review_status: HumanReviewStatus;
  created_at: string;
  updated_at: string;
  notes?: string;
};

export type VisualSystem = {
  color: ColorSystem;
  layout: EvidenceBackedValue<string>;
  typography: EvidenceBackedValue<string>;
  image: EvidenceBackedValue<string>;
  graphic_elements: EvidenceBackedValue<string[]>;
};

export type ColorSystem = {
  primary: EvidenceBackedValue<string[]>;
  secondary: EvidenceBackedValue<string[]>;
  accent: EvidenceBackedValue<string[]>;
  background: EvidenceBackedValue<string[]>;
  usage_notes: EvidenceBackedValue<string>;
};

export type CopywritingSystem = {
  tone: EvidenceBackedValue<string[]>;
  headline_style: EvidenceBackedValue<string>;
  body_style: EvidenceBackedValue<string>;
  cta_style: EvidenceBackedValue<string>;
  restricted_claims: EvidenceBackedValue<string[]>;
};

export type AiGenerationPack = {
  positive_prompt: EvidenceBackedValue<string>;
  negative_prompt: EvidenceBackedValue<string>;
  layout_prompt: EvidenceBackedValue<string>;
  typography_prompt: EvidenceBackedValue<string>;
  image_prompt: EvidenceBackedValue<string>;
  copy_prompt: EvidenceBackedValue<string>;
  adaptation_prompts: AdaptationPrompt[];
};

export type AdaptationPrompt = {
  target_channel: string;
  prompt: string;
  source_ids: string[];
  confidence_level: ConfidenceLevel;
  human_review_status: HumanReviewStatus;
  notes?: string;
};

export type ApplicationRules = {
  do: EvidenceBackedValue<string[]>;
  dont: EvidenceBackedValue<string[]>;
  requires_human_review: EvidenceBackedValue<string[]>;
};

export type BrandLanguageEvaluation = {
  color_similarity: EvaluationMetric;
  layout_similarity: EvaluationMetric;
  typography_similarity: EvaluationMetric;
  image_style_similarity: EvaluationMetric;
  copy_tone_similarity: EvaluationMetric;
  overall_brand_mood_similarity: EvaluationMetric;
  compliance_safety: EvaluationMetric;
};

export type EvaluationMetric = {
  score: number;
  rationale: string;
  source_ids: string[];
  confidence_level: ConfidenceLevel;
  human_review_status: HumanReviewStatus;
};
