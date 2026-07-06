# Cosme SNS Post Builder

Codex skill for building cosmetics and beauty SNS post production kits: research-backed formats, carousel plans, compliance-safe copy, and rough 9:16 SVG drafts.

## Contents

- `SKILL.md`: main skill instructions
- `references/`: workflow, compliance, and visual-audit references
- `scripts/generate-carousel.mjs`: sample SVG carousel generator
- `examples/carousel-plan.json`: sample input plan
- `agents/openai.yaml`: Codex UI metadata

## Quick Test

```bash
node scripts/generate-carousel.mjs examples/carousel-plan.json
```

This writes sample SVG files to `generated/sample-face-powder-tier/`.
