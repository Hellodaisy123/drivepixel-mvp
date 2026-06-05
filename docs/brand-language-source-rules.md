# Brand Language Source Rules

This document defines source priority, credibility rules, and human confirmation requirements for DrivePixel's Brand Design Language Extractor.

## Core Rule

Every brand language conclusion must be traceable to at least one source. If a conclusion is inferred rather than directly supported, mark it as an inference and require user confirmation.

The extractor must not claim that its output is an official brand guideline, official specification, official design system, or authorized brand manual.

## Source Priority

Use this priority order when evaluating sources:

1. Official brand websites, official campaign pages, official press releases, and official app pages.
2. Official social accounts and verified platform posts.
3. User-provided original materials with clear business context, such as past campaign pages, dealer-approved posters, event pages, or internal references.
4. High-quality screenshots or files provided by the user.
5. Reputable media coverage that quotes or embeds official materials.
6. Dealer or partner materials that appear consistent but are not official.
7. General web examples, aggregated image results, or third-party reposts.

Priority 1 and 2 can be primary sources when confirmed. Priority 3 and 4 can be primary sources when the user confirms they are authorized or relevant. Priority 5 to 7 should normally be secondary or reference-only.

## Credibility Factors

Assess each source using:

- publisher identity
- official or verified status
- publication date
- asset resolution and completeness
- whether the source includes original design material
- consistency with other confirmed sources
- risk of reposting, alteration, or outdated campaign content
- user confirmation

## Source Roles

Each source must have one role:

- `primary`: used directly for brand language extraction.
- `secondary`: used to support or cross-check a primary source.
- `reference_only`: useful for context but not enough for hard rules.
- `rejected`: excluded from extraction.

## Human Confirmation Rules

User confirmation is required when:

- auto-search discovers candidate sources
- a source is not clearly official
- a campaign is time-limited or potentially outdated
- pricing, financing, or offer text appears in the source
- brand assets, logos, or slogans may require authorization
- the model inferred a rule from visual patterns

If the user rejects a source, remove it from `confirmed_sources` and do not use it to justify conclusions.

## Prohibited Uses

DrivePixel must not:

- copy official materials as final output
- impersonate official brand accounts
- claim official certification or authorization without user-provided proof
- fabricate official prices, financing terms, awards, or legal disclaimers
- generate designs that imply official endorsement when only reference materials were used
- remove or hide uncertainty in source quality

## V1 Implementation Note

The first version uses mock source records and manual user-provided files. It must not call real search engines, scrape websites, capture screenshots, or run external AI services.
