---
name: brand-design-language-extractor
description: Extract traceable brand design language from approved sources for automotive marketing prompts, with source audit, human confirmation, prompt translation, and fidelity evaluation. Use when preparing brand tone, visual style, layout, copy direction, or image-generation prompt guidance for DrivePixel.
---

# Brand Design Language Extractor

This skill defines the first-version workflow for extracting brand design language used by DrivePixel. It is a rules-and-structure module only: do not connect real search, screenshot capture, image generation, or external services in this stage.

## Source Modes

`source_mode` must support:

- `auto_search`: AI proposes candidate sources and produces a source audit for review.
- `user_provided`: The user supplies all sources, files, screenshots, links, notes, or brand references.
- `hybrid`: AI proposes candidate sources first, then the user confirms, rejects, or supplements them.

Default to `hybrid`.

## Hybrid Workflow

Run the workflow in this order:

1. AI auto-searches candidate materials.
2. Produce a source audit with source type, relevance, confidence, and risks.
3. Ask the user to confirm, reject, or supplement the candidate sources.
4. Extract screenshots and text from confirmed sources.
5. Extract brand design language from confirmed evidence.
6. Translate the brand language into generation prompts.
7. Evaluate brand fidelity against the confirmed sources.

In this first version, steps that require live search, screenshot capture, OCR, or API calls must be mocked with local sample data or documented placeholders.

## Required Output Structure

Brand language extraction output should include:

- `brand_name`
- `source_mode`
- `source_audit`
- `confirmed_sources`
- `tone_keywords`
- `visual_style`
- `color_palette`
- `layout_preference`
- `image_style`
- `copy_style`
- `do`
- `dont`
- `prompt_translation`
- `fidelity_evaluation`
- `open_questions`

Every conclusion must include a source reference. If a claim cannot be traced to a source, label it as an inference and ask for user confirmation before treating it as a rule.

## Guardrails

- Do not claim that output is an official brand guideline, official design system, or official specification.
- Do not copy official materials as final deliverables.
- Do not impersonate a brand, platform, dealer group, OEM, or official account.
- Do not fabricate official certification, authorization, awards, prices, financing terms, vehicle configuration, or legal disclaimers.
- Do not remove source uncertainty. Preserve confidence levels and unresolved questions.
- Do not use unconfirmed auto-search results as final brand rules.

## DrivePixel Usage

Use extracted brand language to improve:

- automotive marketing prompt quality
- landing page and banner visual direction
- copy tone and offer framing
- low-code JSON design decisions
- brand fidelity evaluation before export

For detailed workflow and evaluation rules, see:

- `docs/brand-language-workflow.md`
- `docs/brand-language-source-rules.md`
- `docs/brand-language-evaluation.md`
