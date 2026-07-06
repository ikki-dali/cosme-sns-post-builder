---
name: cosme-sns-post-builder
description: Build cosmetics and beauty SNS post production kits from research, including TikTok/Instagram carousel concepts, hook banks, tier tables, product comparison slides, comment-driven diagnosis formats, compliance-safe copy, visual style directions, and 9:16 SVG carousel generation. Use when asked to create, systematize, audit, or mass-produce cosmetics SNS posts, especially Japanese beauty TikTok, Instagram carousel, product review, tier-list, or shopping-guide content.
---

# Cosme SNS Post Builder

Use this skill to turn a cosmetics topic, mock, or winning post reference into a repeatable SNS production kit: research notes, post formats, content banks, carousel slide specs, caption drafts, and a visual audit loop.

## Operating Modes

Choose one mode before producing ideas:

- Mock expansion mode: use when the user provides a mock, screenshot, draft, or direction and asks for many similar posts. Preserve the useful structure, then vary category, hook, product angle, CTA, density, and slide flow.
- Winning-post research mode: use when the user asks what is working now, wants higher hit-rate ideas, or gives only a broad category. Research current platform-native posts first, fill `templates/research-template.csv`, then use `templates/winning-post-audit.md` to extract reusable patterns before making posts.
- Hybrid mode: use when a mock exists but quality is uncertain. Audit the mock against winning examples, keep only what matches the platform, then generate improved variants.

Default to winning-post research mode when the user says `当たってるやつ`, `伸びてるやつ`, `リサーチして`, `TikTokっぽく`, `Instagramっぽく`, or gives a broad category without a clear style.

## Core Workflow

1. Define the account premise: audience, category, platform, posting surface, face/no-face constraints, affiliate/PR status, and production capacity.
2. Pick an operating mode. If research is needed, copy or recreate `templates/research-template.csv` and collect 5-15 examples before designing.
3. Research real platform-native examples before designing. Prefer current TikTok/Instagram search results, creator posts, ad libraries, brand pages, and saved screenshots over generic marketing advice.
4. Extract formats, not exact creative. Use `templates/winning-post-audit.md` to capture hooks, slide structures, density, visual grammar, CTA patterns, comment loops, and risk notes. Do not copy creator wording, layout, images, or identity.
5. Build a production bank with columns for `id`, `format`, `category`, `hook`, `slide_plan`, `caption_seed`, `cta`, `evidence_pattern`, and `compliance_note`.
6. Make 3 visual directions before final generation when no direction has been accepted. Use `references/visual-audit.md` to judge whether the output feels native to beauty SNS.
7. Generate 9:16 assets only after the content bank and visual direction are accepted or clearly implied.
8. Run a rejection pass: compare output against the audited patterns, check product-image reliance, information density, readable text, and compliance-safe phrasing.

## Format Families

Use these as starting points, then adapt them to the account and category:

- Result-first review: show finish, texture, or before/after impression before naming the product.
- Problem hook: lead with a specific shopping or makeup failure.
- Half-face or side-by-side comparison: keep conditions consistent and avoid exaggerated claims.
- Tier table: use emotional but safe labels such as `SSS`, `相棒`, `お守り級`, `条件合えばあり`.
- Buying guide matrix: map products by skin type, finish, budget, use case, or texture.
- Mistake avoidance: reframe criticism as fit conditions rather than attacks.
- Comment diagnosis: invite skin type, budget, concern, or color preference, then turn comments into future posts.
- Routine insertion: make the situation or routine the story, with product mentions naturally embedded.

For a fuller process, read `references/workflow.md`.

## Research Templates

Use the templates when the task depends on current winning examples:

- `templates/research-template.csv`: lightweight evidence table for inspected posts.
- `templates/winning-post-audit.md`: pattern extraction checklist for each winning post or cluster.

Keep raw screenshots, creator URLs, handles, and scraped evidence in the user's private workspace unless the user explicitly asks to publish them and rights/privacy have been checked.

## Compliance Guardrails

Always keep cosmetics and skincare claims conservative:

- Use personal impression and makeup-effect language: `見え方`, `仕上がり`, `うるおい感`, `私の場合`, `メイクアップ効果`.
- Avoid medical or guaranteed-effect claims: `治る`, `消える`, `改善`, `炎症が引く`, `絶対`, `誰でも`.
- Mark PR, gifted products, affiliate links, and ads clearly.
- Avoid unverified authority claims. Use `店頭で聞いた`, `公式表示を確認`, or `レビュー上では` only when true.
- Do not use real creator names, screenshots, URLs, or product photos in public outputs unless rights and publication intent are clear.

Read `references/compliance.md` before publishing client-facing copy or public assets.

## Asset Generation

For quick SVG carousel drafts, use:

```bash
node scripts/generate-carousel.mjs examples/carousel-plan.json
```

The script expects a JSON plan and writes SVG files under `generated/<plan.id>/`. Use it for rough production drafts, then visually audit before final PNG export.

If product packshots are unavailable or rights are unclear, use product-name cards as placeholders and explicitly mark them as placeholders.

## Output Checklist

Before calling the work done, verify:

- The idea is based on real platform-native references or clearly labeled assumptions.
- The first slide has a specific shopping/use-case payoff, not a generic title.
- Product names, prices, category, and fit conditions are visible where relevant.
- Dense slides remain readable on mobile.
- Low-rating or negative-review language is softened into fit conditions.
- Captions include disclosure placeholders when PR, affiliate, gifted, or sponsored status is unknown.
- Any generated assets have been compared against the chosen visual direction.
