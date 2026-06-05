# Brand Language Evaluation

This document defines how DrivePixel evaluates whether generated prompts or low-code designs preserve the intended brand design language.

## Evaluation Goal

The goal is brand-tone fidelity, not official compliance certification. The evaluation result is an internal quality signal and must not be described as official approval.

## Evaluation Dimensions

Score each dimension from 1 to 5:

- Tone fit: Does the copy and visual direction match confirmed tone keywords?
- Color fit: Does the palette follow confirmed primary, secondary, and accent colors?
- Layout fit: Does the composition match confirmed layout preferences?
- Image fit: Does vehicle, people, background, and lighting treatment match the source direction?
- Typography fit: Do font size, weight, hierarchy, and spacing match the intended feel?
- Copy fit: Does the language match the confirmed brand voice and campaign style?
- Business fit: Does the design support the stated marketing goal and target channel?
- Compliance safety: Does it avoid unsupported claims, fake official endorsement, and risky financial wording?
- Source traceability: Can each major design decision be traced to confirmed sources?

## Score Bands

- 5: Strong fit. Evidence is clear, source-backed, and consistent.
- 4: Good fit. Minor differences but the direction remains aligned.
- 3: Acceptable. Captures the general direction but needs manual polish.
- 2: Weak fit. Several important mismatches or unsupported choices.
- 1: Poor fit. The output conflicts with confirmed sources or makes risky claims.

## Required Evaluation Output

```ts
type FidelityEvaluation = {
  overall_score: number;
  dimensions: {
    tone_fit: EvaluationDimension;
    color_fit: EvaluationDimension;
    layout_fit: EvaluationDimension;
    image_fit: EvaluationDimension;
    typography_fit: EvaluationDimension;
    copy_fit: EvaluationDimension;
    business_fit: EvaluationDimension;
    compliance_safety: EvaluationDimension;
    source_traceability: EvaluationDimension;
  };
  strengths: string[];
  issues: string[];
  required_user_review: string[];
};

type EvaluationDimension = {
  score: 1 | 2 | 3 | 4 | 5;
  rationale: string;
  source_ids: string[];
  confidence: "high" | "medium" | "low";
};
```

## Pass Criteria

For a generated prompt or design to be considered ready for human review:

- overall score should be at least 4
- compliance safety should be at least 4
- source traceability should be at least 4
- no high-risk unsupported pricing, financing, authorization, or official-claim language should remain

If any major source is missing or unconfirmed, the result should be marked `needs_user_review`.

## V1 Implementation Note

V1 evaluation may be rule-based and mock-driven. It should prepare the schema and review language, but it should not claim automated legal, brand, or official approval.
