# Cosme SNS Post Builder

Codex skill for building cosmetics and beauty SNS post production kits: research-backed formats, carousel plans, compliance-safe copy, and rough 9:16 SVG drafts.

## Contents

- `SKILL.md`: main skill instructions
- `references/`: workflow, compliance, and visual-audit references
- `templates/`: research and winning-post audit templates
- `scripts/generate-carousel.mjs`: sample SVG carousel generator
- `examples/carousel-plan.json`: sample input plan
- `agents/openai.yaml`: Codex UI metadata

## Quick Test

```bash
node scripts/generate-carousel.mjs examples/carousel-plan.json
```

This writes sample SVG files to `generated/sample-face-powder-tier/`.

## Best Use

Use it in either direction:

```text
Use $cosme-sns-post-builder. This mock is the direction. Make 30 similar cosmetics carousel ideas, then expand the best 5 into slide plans.
```

```text
Use $cosme-sns-post-builder. Research winning TikTok/Instagram cosmetics posts for face powder tier guides, extract the patterns, then create 20 original post ideas.
```
