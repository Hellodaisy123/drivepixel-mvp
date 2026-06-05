# Codex Changelog

## 2026-06-05

- Added top workflow stepper for the Brand Language Workbench.
- Added four-state source decisions: pending, approved, caution, and rejected.
- Added mock brand language generation gate and timed workflow status.
- Updated source audit schema and TypeScript source decision type to include `caution`.
- Added mock human confirmation interactions to the Brand Language Workbench source audit table.
- Added dynamic source confidence, source decision counts, and non-official source warnings.
- Added Brand Design Language Workbench page at `app/brand-language/page.tsx`.
- Added source audit, brand language, prompt pack, and evaluation viewer components.
- Added source audit utility functions for filtering, grouping, and mock confidence scoring.
- Added prompt pack builder for material-specific generation prompts.
- Added evaluation helpers for dimensions, review checklist, and mock similarity scoring.
- Added mock AITO M9 source audit example data.
- Added mock AITO M9 brand language profile example data.
- Added example notes for assumptions, limits, and manual review.
- Added `schemas/source-audit.schema.json` for hybrid candidate source audits.
- Added `schemas/brand-language.schema.json` for traceable brand design language profiles.
- Added `lib/brand-language/types.ts` with TypeScript types matching the schema structure.
- Updated AI context with schema principles and traceability requirements.
- Added `skills/brand-design-language-extractor/SKILL.md`.
- Added hybrid brand language extraction workflow documentation.
- Added source priority, credibility, and human confirmation rules.
- Added brand fidelity evaluation standards.
- Added repository-level `AGENTS.md` with DrivePixel module guardrails.
- Added `docs/ai-context.md` for AI development context.

Notes:

- This stage only creates rules, documentation, and directory structure.
- No real search, screenshot capture, OCR, image generation, or external API integration was added.
