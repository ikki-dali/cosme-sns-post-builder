# Workflow Reference

## 1. Research

Collect 5-15 current platform-native examples for the category. Use `templates/research-template.csv` or recreate its columns in a spreadsheet. Record:

- Platform and search term
- Post format
- Hook wording pattern
- Slide/video sequence
- Visual density
- Product-image treatment
- CTA or comment loop
- Engagement signal when visible
- What to borrow structurally
- What not to copy

Do not treat search-result text alone as enough evidence. When feasible, visually inspect screenshots or videos.

Good research inputs include:

- User-provided mock or screenshot
- TikTok/Instagram search results for category terms
- Creator posts with visible saves/comments/likes
- Brand or retailer posts that look platform-native
- Comment sections revealing repeated buyer questions

Weak research inputs include:

- Generic blog advice without platform visuals
- Search-result titles without opening frames
- AI-generated design inspiration
- Old examples that no longer match current platform behavior

## 2. Format Extraction

Convert examples into reusable formats. For winning examples, fill `templates/winning-post-audit.md` before writing new posts:

| Format | Best for | Slide flow | CTA | Risk |
| --- | --- | --- | --- | --- |
| Result-first | finish, texture, color payoff | finish -> texture -> comparison -> product -> save | save before shopping | over-processing |
| Tier table | product sets, shopping guides | hook -> tier -> top reasons -> fit notes -> comment | skin/budget comment | harsh ranking |
| Matrix | similar products | hook -> axes -> quadrant detail -> recommendation -> comment | ask priority | vague axes |
| Mistake avoidance | beginner content | mistake -> why -> safer choice -> example -> save | save before buying | fearmongering |
| Diagnosis | comment growth | input examples -> criteria -> sample answer -> CTA | comment type/budget | over-promising replies |

## 3. Production Bank

Create a CSV or table with:

```csv
id,format,category,hook,slide_plan,caption_seed,cta,evidence_pattern,compliance_note
001,Tier table,face powder,"Powder choice changes by skin type","1 Hook|2 Tier|3 Oily skin|4 Dry skin|5 CTA","For people choosing face powder by skin type...","Comment skin type and budget","Observed tier/matrix posts with skin-type segmentation","Avoid cure or guaranteed longevity claims"
```

Use the bank to generate multiple posts from one category:

- One product -> result, comparison, mistake, routine, diagnosis
- One category -> tier, matrix, budget guide, season guide, beginner guide
- One comment -> diagnosis reply, comparison, shopping checklist

## 4. Slide Planning

A strong carousel usually has:

1. Hook with immediate shopping/use-case value
2. Overview table, tier, matrix, or list
3. Detail for one user segment
4. Buying or usage caution
5. Comment/save CTA

For TikTok photo posts and Instagram carousels, prefer 5-7 slides at 1080x1920.

## 4.5 Mock Expansion

When the user gives a mock and asks for many similar posts:

1. Identify the mock's structural pattern: hook, promise, slide count, density, product role, CTA.
2. Compare it against at least 3 winning examples if the mock quality is uncertain.
3. Preserve the pattern only if it feels platform-native.
4. Generate variants across categories, buyer segments, price bands, seasons, and comment prompts.
5. Keep 20-30% of variants close to the mock and 70-80% improved from research patterns.

## 5. Visual Direction

Make 3 directions before final generation when the style is undecided:

- Cute review sheet: pastel background, product cards, handwritten-feeling labels, dense notes.
- Editorial tier table: white or soft background, ranked rows, price/name/comment per product.
- Skin-type matrix: two-axis map, compact product cards, fit-condition labels.

Reject generic corporate slides, black poster layouts, and text-only designs unless the target examples support them.

## 6. Delivery

Typical deliverables:

- Research notes
- Format playbook
- Production bank CSV
- Slide plan JSON
- Draft SVG/PNG slides
- Caption file
- Visual audit notes

Keep raw evidence and publishable outputs separate.

When delivering from winning-post research mode, include a short evidence summary:

- Number of examples inspected
- Winning patterns found
- Patterns intentionally avoided
- Any assumptions or missing evidence
