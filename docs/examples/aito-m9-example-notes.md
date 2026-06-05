# AITO M9 Mock Example Notes

This folder contains mock example data for the Brand Design Language Extractor.

Files:

- `data/source-audit/aito-m9.sources.example.json`
- `data/brand-language/aito-m9.example.json`

## Purpose

The example shows how DrivePixel can represent a hybrid brand-language extraction flow:

1. AI proposes candidate sources.
2. Each source receives a reliability, relevance, risk, and recommendation judgment.
3. The user confirms or rejects sources.
4. Confirmed sources are used to build a traceable brand-language profile.
5. The profile is translated into AI generation prompts and evaluation dimensions.

## Assumptions

- The example uses `mock://` source references instead of real URLs.
- The official-looking sources are placeholders for future confirmed sources.
- The first three sources are marked as approved to demonstrate downstream extraction.
- Third-party media and user-uploaded references remain pending.
- Dealer promotional material is rejected because it may include local offers, unsupported prices, or non-official visual treatment.

## Limits

This example does not claim to be an official AITO, Wenjie, Huawei, Seres, or dealer brand guideline.

It must not be used to:

- claim official authorization
- copy official campaign materials
- imply official certification or endorsement
- publish unverified prices, financing terms, vehicle configurations, awards, or legal disclaimers
- replace brand, business, or legal review

## Manual Review Checklist

Before using this example in production-like output, a human reviewer should confirm:

- Which real source URLs or files replace the `mock://` references.
- Whether the source owner and date are correct.
- Which sources are official, partner, dealer, user-uploaded, or third-party.
- Whether uploaded images can be used as references.
- Whether vehicle configuration, pricing, incentives, and claims are current.
- Whether logo usage and official assets are authorized.
- Whether the extracted tone words match the desired campaign brief.
- Whether the design avoids copying official layouts, images, or copy.

## How To Use In V1

Use these files as seed data for local development, schema validation, and UI planning.

Do not connect live search, screenshot capture, OCR, image generation, or external APIs in this stage.
