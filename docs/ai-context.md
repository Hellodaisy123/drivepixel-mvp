# AI Context

DrivePixel is an AI-assisted automotive marketing material prototype. The current product direction is to generate structured, editable marketing designs from user prompts, brand language, templates, and mock low-code JSON.

## Current Stage

The product is still in MVP/prototype stage.

Current constraints:

- Use local data and mock outputs.
- Do not connect real search, screenshot, OCR, image generation, or production AI APIs unless explicitly requested.
- Keep frontend and document changes scoped and easy to review.
- Treat generated design output as draft material requiring human review.

## Brand Design Language Extractor

The project now includes a foundational Brand Design Language Extractor module.

Default `source_mode` is `hybrid`.

Supported modes:

- `auto_search`: AI proposes candidate sources and produces a source audit.
- `user_provided`: user supplies all source files, screenshots, links, and context.
- `hybrid`: AI proposes sources, user confirms or supplements them, and extraction only uses confirmed evidence.

Hybrid workflow:

1. AI auto-searches candidate materials.
2. AI outputs a source audit.
3. User confirms or supplements sources.
4. AI extracts screenshots and text from confirmed sources.
5. AI extracts brand design language.
6. AI translates brand language into generation prompts.
7. AI evaluates fidelity against confirmed sources.

All conclusions must be traceable to source evidence. Untraceable claims must be labeled as inference and reviewed by the user.

## Brand Language Schemas

The module includes two structured JSON Schemas:

- `schemas/source-audit.schema.json`: describes candidate source audit records for the hybrid workflow.
- `schemas/brand-language.schema.json`: describes the final traceable brand design language configuration.

The matching TypeScript types live in `lib/brand-language/types.ts`.

Key schema principles:

- Preserve `source_mode`, `confidence_level`, and `human_review_status`.
- Attach `source_ids` to every key brand-language conclusion.
- Separate long-term brand language from temporary campaign style.
- Keep AI prompt translation traceable to confirmed sources.
- Keep evaluation as an internal quality signal, not official approval.

## Mock Examples

The repository includes mock AITO M9 examples:

- `data/source-audit/aito-m9.sources.example.json`
- `data/brand-language/aito-m9.example.json`
- `docs/examples/aito-m9-example-notes.md`

These examples use `mock://` references and are only for local development, schema validation, and UI planning. They must not be treated as real official sources or official design guidance.

## Brand Language Utilities

The extractor now includes pure TypeScript utility modules:

- `lib/brand-language/source-audit.ts`: filters approved, rejected, and pending sources, groups sources by type, and calculates mock source confidence.
- `lib/brand-language/prompt-pack-builder.ts`: builds material-specific generation prompt packs for `website`, `poster`, `banner`, `h5`, `social_post`, and `offline_print`.
- `lib/brand-language/evaluation.ts`: exposes evaluation dimensions, review checklist items, and mock similarity scoring.

These functions are UI-independent and do not call external services.

## Brand Language Workbench

The project includes a mock interactive workbench page at `app/brand-language/page.tsx`.

The page reads:

- `data/source-audit/aito-m9.sources.example.json`
- `data/brand-language/aito-m9.example.json`

It displays the hybrid source audit, AI recommendations, human confirmation status, extracted brand language, a copyable generation prompt pack, and mock fidelity evaluation criteria. Users can mark sources as `pending`, `approved`, `caution`, or `rejected` in front-end state only. A mock "生成品牌语言配置" action is enabled only when at least three sources are approved, then runs a timed front-end workflow before showing the existing mock brand language, prompt pack, and evaluation sections. It must remain mock-only until real search, screenshots, image generation, and persistence are explicitly added.

## Brand Safety

The system must not:

- claim output is an official brand guideline or official specification
- copy official materials as final deliverables
- impersonate official brands or official channels
- fabricate official authorization, pricing, financing, awards, configurations, or legal disclaimers

The extractor is intended to help produce better prompts and draft design direction, not to replace official brand or legal approval.
