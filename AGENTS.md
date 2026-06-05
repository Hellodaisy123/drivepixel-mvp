# AGENTS.md

This repository contains the DrivePixel MVP, an AI-assisted automotive marketing material prototype.

## Development Principles

- Keep V1 focused on a usable product path: prompt input, template selection, brand language, low-code preview, natural language edits, and export-ready structure.
- Prefer structured data and documented schemas over hard-coded strings when modeling prompts, brand language, and generated layouts.
- Do not connect real external services without explicit user approval.
- Keep mock data clearly separated from future production integrations.
- Preserve source traceability for any brand-language conclusion.

## Brand Design Language Extractor

The Brand Design Language Extractor is currently a rules-and-structure module only.

Supported `source_mode` values:

- `auto_search`
- `user_provided`
- `hybrid`

Default mode is `hybrid`.

The hybrid flow is:

1. AI auto-searches candidate materials.
2. AI outputs a source audit.
3. User confirms or supplements sources.
4. AI extracts screenshots and text from confirmed sources.
5. AI extracts brand design language.
6. AI translates brand language into generation prompts.
7. AI evaluates brand fidelity.

For the current stage, do not implement real search, screenshot extraction, OCR, or image-generation API calls. Use local mock data, structured placeholders, and documentation-first design.

## Brand Safety Guardrails

- Do not claim generated output is an official design guideline, official brand manual, or official specification.
- Do not copy official materials as final deliverables.
- Do not impersonate official brands, OEMs, dealer groups, or authorized channels.
- Do not fabricate official certification, authorization, prices, financing terms, awards, configurations, or legal disclaimers.
- Every reusable brand conclusion must reference a confirmed source or be labeled as an inference requiring user review.
