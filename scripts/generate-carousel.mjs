#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const planPath = process.argv[2];
if (!planPath) {
  console.error('Usage: node scripts/generate-carousel.mjs <plan.json>');
  process.exit(1);
}

const root = process.cwd();
const plan = JSON.parse(fs.readFileSync(path.resolve(planPath), 'utf8'));
const outDir = path.join(root, 'generated', safeName(plan.id || 'carousel'));
fs.mkdirSync(outDir, { recursive: true });

const W = 1080;
const H = 1920;
const theme = {
  bg: plan.theme?.bg || '#fff3f6',
  paper: plan.theme?.paper || '#fffdf9',
  ink: plan.theme?.ink || '#2f2529',
  muted: plan.theme?.muted || '#735f66',
  accent: plan.theme?.accent || '#ff6f91',
  soft: plan.theme?.soft || '#ffe8ef',
  line: plan.theme?.line || '#2f2529',
};

const slides = Array.isArray(plan.slides) ? plan.slides : [];
if (!slides.length) {
  console.error('Plan must include a non-empty slides array.');
  process.exit(1);
}

slides.forEach((slide, index) => {
  const svg = renderSlide(slide, index + 1, slides.length);
  fs.writeFileSync(path.join(outDir, `${String(index + 1).padStart(2, '0')}.svg`), svg);
});

fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify({
  id: plan.id || 'carousel',
  title: plan.title || '',
  slides: slides.length,
}, null, 2));

console.log(`Wrote ${slides.length} SVG slides to ${outDir}`);

function renderSlide(slide, page, total) {
  const body = [];
  body.push(`<rect width="${W}" height="${H}" fill="${theme.bg}"/>`);
  body.push(`<rect x="54" y="54" width="972" height="1812" rx="44" fill="${theme.paper}" stroke="${theme.line}" stroke-width="4"/>`);
  body.push(pill(plan.label || '保存版', 84, 88, 178, 56, theme.accent, '#fff'));
  body.push(text(`${page}/${total}`, 984, 126, 28, theme.muted, 800, 'end'));
  body.push(textLines(slide.title || '', 92, 260, 78, theme.ink, 900, 1.08));
  if (slide.subtitle) body.push(textLines(slide.subtitle, 96, 470, 34, theme.muted, 760, 1.25));

  if (slide.type === 'tier') {
    body.push(renderTier(slide));
  } else if (slide.type === 'matrix') {
    body.push(renderMatrix(slide));
  } else if (slide.type === 'cta') {
    body.push(renderCta(slide));
  } else {
    body.push(renderCards(slide));
  }

  body.push(text(plan.footer || '保存して買う前に見返して', 540, 1812, 25, theme.muted, 700, 'middle'));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body.join('\n')}</svg>\n`;
}

function renderCards(slide) {
  const items = slide.items || [];
  if (!items.length) return noteBox(slide.note || 'Add product notes here.', 116, 720, 848, 540);
  const cardW = items.length <= 2 ? 380 : 282;
  const gap = items.length <= 2 ? 42 : 24;
  const totalW = items.length * cardW + (items.length - 1) * gap;
  const startX = (W - totalW) / 2;
  return items.map((item, i) => productCard(item, startX + i * (cardW + gap), 690, cardW, 520)).join('\n') +
    noteBox(slide.note || '', 116, 1290, 848, 260);
}

function renderTier(slide) {
  const rows = slide.rows || [];
  return rows.slice(0, 4).map((row, i) => {
    const y = 600 + i * 255;
    const rankW = 150;
    const label = row.rank || ['SSS', 'SS', 'S', 'A'][i] || 'S';
    const items = (row.items || []).slice(0, 3);
    return `<g>
      <rect x="92" y="${y}" width="896" height="220" rx="28" fill="#fffaf8" stroke="${theme.line}" stroke-width="3"/>
      <rect x="118" y="${y + 24}" width="${rankW}" height="172" rx="24" fill="${row.color || theme.soft}"/>
      ${text(label, 193, y + 112, 44, theme.ink, 950, 'middle')}
      ${text(row.label || '', 193, y + 152, 18, theme.muted, 800, 'middle')}
      ${items.map((item, j) => miniProduct(item, 300 + j * 214, y + 32, 186, 156)).join('')}
    </g>`;
  }).join('\n');
}

function renderMatrix(slide) {
  const items = slide.items || [];
  const axisX = slide.axisX || '仕上がり';
  const axisY = slide.axisY || '肌質';
  const nodes = items.slice(0, 6).map((item, i) => {
    const x = 190 + (i % 3) * 245;
    const y = 720 + Math.floor(i / 3) * 360;
    return miniProduct(item, x, y, 210, 190);
  }).join('\n');
  return `<g>
    <rect x="130" y="620" width="820" height="830" rx="28" fill="#fffaf8" stroke="${theme.line}" stroke-width="3"/>
    <line x1="540" y1="670" x2="540" y2="1400" stroke="${theme.line}" stroke-width="3"/>
    <line x1="180" y1="1040" x2="900" y2="1040" stroke="${theme.line}" stroke-width="3"/>
    ${text(axisX, 540, 1510, 28, theme.muted, 800, 'middle')}
    ${text(axisY, 95, 1040, 28, theme.muted, 800, 'middle')}
    ${nodes}
  </g>`;
}

function renderCta(slide) {
  const examples = slide.examples || ['乾燥肌 / 予算2000円', 'ツヤより崩れにくさ重視', 'リップは荒れやすい'];
  return `<g>
    <rect x="116" y="700" width="848" height="620" rx="34" fill="${theme.soft}" stroke="${theme.line}" stroke-width="3"/>
    ${text('コメント例', 166, 805, 42, theme.ink, 900)}
    ${examples.map((line, i) => text(line, 166, 920 + i * 92, 42, theme.ink, 780)).join('\n')}
    ${noteBox(slide.note || 'コメントが次の投稿テーマになります。', 116, 1430, 848, 190)}
  </g>`;
}

function productCard(item, x, y, w, h) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="#fff" stroke="${theme.line}" stroke-width="3"/>
    <rect x="${x + 24}" y="${y + 28}" width="${w - 48}" height="210" rx="24" fill="${item.color || theme.soft}"/>
    ${text('PRODUCT', x + w / 2, y + 150, 28, theme.muted, 900, 'middle')}
    ${textLines(item.name || 'Product name', x + 28, y + 300, 29, theme.ink, 880, 1.15)}
    ${textLines(item.note || 'Short verdict', x + 28, y + 405, 23, theme.muted, 760, 1.25)}
  </g>`;
}

function miniProduct(item, x, y, w, h) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#fff" stroke="${theme.line}" stroke-width="2"/>
    <rect x="${x + 14}" y="${y + 14}" width="${w - 28}" height="54" rx="15" fill="${item.color || theme.soft}"/>
    ${textLines(item.name || 'Product', x + 16, y + 100, 21, theme.ink, 850, 1.1)}
    ${textLines(item.note || '', x + 16, y + 150, 16, theme.muted, 740, 1.12)}
  </g>`;
}

function noteBox(value, x, y, w, h) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="#fff7ec"/>
    ${textLines(value, x + 40, y + 72, 32, theme.ink, 820, 1.35)}
  </g>`;
}

function pill(value, x, y, w, h, fill, color) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>${text(value, x + w / 2, y + 37, 25, color, 900, 'middle')}`;
}

function text(value, x, y, size, color, weight = 700, anchor = 'start') {
  return `<text x="${x}" y="${y}" font-family="'Noto Sans JP', sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${esc(value)}</text>`;
}

function textLines(value, x, y, size, color, weight = 700, leading = 1.2) {
  const lines = Array.isArray(value) ? value : splitJa(value, Math.max(9, Math.floor(500 / size)));
  return `<text x="${x}" y="${y}" font-family="'Noto Sans JP', sans-serif" font-size="${size}" font-weight="${weight}" fill="${color}">${lines.map((line, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : size * leading}">${esc(line)}</tspan>`).join('')}</text>`;
}

function splitJa(value, max) {
  const chars = [...String(value || '')];
  const lines = [];
  for (let i = 0; i < chars.length; i += max) lines.push(chars.slice(i, i + max).join(''));
  return lines;
}

function esc(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

function safeName(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'carousel';
}
