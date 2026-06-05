# Brand Language Workflow

This document defines the hybrid workflow for DrivePixel's Brand Design Language Extractor. The first version only creates rules, mock data structures, and implementation guidance. It does not connect real search, screenshots, OCR, image generation, or external APIs.

## Default Mode

`source_mode` defaults to `hybrid`.

Supported modes:

- `auto_search`: AI proposes candidate sources and creates a source audit. User confirmation is still required before extraction results become rules.
- `user_provided`: The user provides source links, files, screenshots, copy notes, campaign examples, or brand rules.
- `hybrid`: AI proposes sources, then the user confirms, rejects, and supplements them before extraction.

## Hybrid Flow

1. AI auto-searches candidate materials.
2. AI outputs a `source_audit`.
3. User confirms, rejects, or supplements sources.
4. AI extracts screenshots and text from confirmed sources.
5. AI extracts brand design language from evidence.
6. AI translates brand language into generation prompts.
7. AI evaluates fidelity against the confirmed sources.

For V1, steps 1 and 4 are represented by mock data and structured placeholders.

## Source Audit

Each candidate source should be represented as:

```ts
type SourceAuditItem = {
  source_id: string;
  source_mode: "auto_search" | "user_provided" | "hybrid";
  source_type: "official_site" | "official_social" | "press_release" | "campaign_page" | "ad_material" | "dealer_material" | "news" | "user_upload" | "other";
  title: string;
  url_or_file: string;
  owner_or_publisher: string;
  date_observed?: string;
  relevance: "high" | "medium" | "low";
  credibility: "high" | "medium" | "low";
  usage_role: "primary" | "secondary" | "reference_only" | "rejected";
  risks: string[];
  user_confirmation: "pending" | "approved" | "rejected" | "needs_more_context";
};
```

## Extraction Output

The extractor should produce a structured brand language profile:

```ts
type BrandLanguageProfile = {
  brand_name: string;
  source_mode: "auto_search" | "user_provided" | "hybrid";
  source_audit: SourceAuditItem[];
  confirmed_sources: string[];
  tone_keywords: EvidenceBackedValue<string[]>;
  visual_style: EvidenceBackedValue<string>;
  color_palette: EvidenceBackedValue<string[]>;
  layout_preference: EvidenceBackedValue<string>;
  image_style: EvidenceBackedValue<string>;
  copy_style: EvidenceBackedValue<string>;
  do: EvidenceBackedValue<string[]>;
  dont: EvidenceBackedValue<string[]>;
  prompt_translation: PromptTranslation;
  fidelity_evaluation: FidelityEvaluation;
  open_questions: string[];
};

type EvidenceBackedValue<T> = {
  value: T;
  source_ids: string[];
  confidence: "high" | "medium" | "low";
  notes?: string;
};
```

## Prompt Translation

Brand language should be translated into generation prompts without pretending to be official guidelines.

Prompt translation should include:

- visual keywords
- composition guidance
- typography direction
- color guidance
- image and vehicle treatment
- copy tone
- compliance constraints
- negative prompt or avoid list

Do not instruct the model to duplicate official materials exactly. Use references to guide style direction, not to copy.

## Human Confirmation

Before using extracted brand language as reusable rules, the user must confirm:

- source list
- primary visual references
- key brand tone words
- restricted claims
- allowed or forbidden brand assets
- whether official logo or campaign assets are authorized

If the user cannot confirm a source, keep it as `reference_only` or mark related conclusions as low-confidence inference.

## V1 Scope

V1 only includes:

- directory structure
- Skill documentation
- source and evaluation rules
- mock-ready schemas
- implementation principles

V1 excludes:

- live web search
- screenshot automation
- OCR
- external AI image APIs
- official asset scraping
- automatic legal approval
