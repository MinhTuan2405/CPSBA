// Vẽ sơ đồ nhân quả (xương cá) theo mô hình 6M cho báo cáo.
// Xuất ba tệp vào thư mục report/: SVG, PNG và bản draw.io (sửa được bằng draw.io).
// Cách dùng: node fishbone.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, '..', 'report');
const NAME = 'CPS_report_fishbone';

// ---- Nội dung ----
const EFFECT = ['Thời gian bảo hành,', 'sửa chữa bị kéo dài'];
// Mỗi nhánh: tên nhóm 6M, tên tiếng Việt, và các nguyên nhân (mỗi nguyên nhân là các dòng chữ).
// Nguyên nhân xếp từ đầu nhánh (xa trục) vào đến trục.
const TOP = [
  // Nhánh Machine để trống: không ghi nhận nguyên nhân nào thuộc nhóm công cụ.
  { name: 'Machine', vi: 'Công cụ', causes: [] },
  { name: 'Measurement', vi: 'Theo dõi, đo lường', causes: [
    ['Chỉ 1 trong 12 chỗ chờ', 'có hạn thời gian'],
    ['Không ghi lại lúc giao,', 'lúc nhận máy'],
    ['Báo khách một lần, không', 'kiểm tra tin đã đến chưa'],
    ['Chờ quá lâu cũng', 'không ai nhắc'],
  ] },
  { name: 'Material', vi: 'Hồ sơ, giấy tờ', causes: [
    ['Thông tin trên phiếu', 'ghi thiếu hoặc sai'],
    ['Phiếu tiếp nhận là căn cứ', 'duy nhất để nhận máy'],
    ['Tra không ra', 'thông tin bảo hành'],
  ] },
];
const BOTTOM = [
  { name: 'Milieu', vi: 'Môi trường bên ngoài', causes: [
    ['Nơi sửa còn phục vụ', 'khách đến trực tiếp'],
    ['Khách chậm trả lời báo giá,', 'chậm đến nhận máy'],
    ['Phụ thuộc hãng,', 'không biết bao giờ xong'],
  ] },
  { name: 'Man', vi: 'Con người', causes: [
    ['Không ai được giao hẳn việc', 'giao nhận máy, báo khách'],
    ['Nhân viên phải tự đoán', 'cách xử lý tại quầy'],
    ['Nhân viên cửa hàng', 'làm gần hết mọi việc'],
  ] },
  { name: 'Method', vi: 'Cách làm', causes: [
    ['Tình huống bất thường', 'không có bước tiếp theo'],
    ['Khách không được báo theo', 'từng mốc, phải tự tra cứu'],
    ['Hướng dẫn sao lưu, xem linh kiện', 'đều làm quá muộn'],
    ['Máy qua tay nhiều lần'],
  ] },
];

// ---- Kích thước ----
const W = 1500;
const H = 840;
const CY = 420; // trục chính
const SPINE_X0 = 30;
const SPINE_W = 10;
const EFFECT_CX = 1348;
const EFFECT_RX = 140;
const EFFECT_RY = 68;
const COLS = [420, 790, 1160]; // chỗ nhánh gặp trục
const BONE_DX = 110; // nhánh lệch sang trái chừng này
const BONE_H = 320; // nhánh cao chừng này
const BOX_W = 190;
const BOX_H = 60;
const FONT = 'Arial, Helvetica, sans-serif';
const CAUSE_SIZE = 17;
const LINE_H = 21;
const BLUE = '#3d6de0';
const INK = '#111111';

const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find((p) => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });

// Đo bề rộng chữ bằng trình duyệt để mũi tên dài vừa với nhãn
const allLines = [...TOP, ...BOTTOM].flatMap((b) => b.causes.flat());
const page = await browser.newPage();
await page.setContent('<!doctype html><html><body><svg xmlns="http://www.w3.org/2000/svg"><text id="t"></text></svg></body></html>');
const widths = await page.evaluate((lines, font, size) => {
  const t = document.getElementById('t');
  t.setAttribute('font-family', font);
  t.setAttribute('font-size', size);
  const out = {};
  for (const s of lines) { t.textContent = s; out[s] = t.getComputedTextLength(); }
  return out;
}, allLines, FONT, CAUSE_SIZE);
await page.close();

// ---- Tính vị trí ----
const r = (n) => Math.round(n * 10) / 10;
const shapes = { lines: [], texts: [], boxes: [], ellipse: null };

shapes.lines.push({ kind: 'spine', x1: SPINE_X0, y1: CY, x2: EFFECT_CX - EFFECT_RX - 2, y2: CY });
shapes.ellipse = { cx: EFFECT_CX, cy: CY, rx: EFFECT_RX, ry: EFFECT_RY, lines: EFFECT };

function bone(b, col, top) {
  const sign = top ? -1 : 1;
  const ax = COLS[col];
  const ay = CY + sign * (SPINE_W / 2 + 1);
  const ox = ax - BONE_DX;
  const oy = CY + sign * BONE_H;
  shapes.lines.push({ kind: 'bone', x1: ox, y1: oy, x2: ax, y2: ay });
  shapes.boxes.push({ x: ox - BOX_W / 2, y: top ? oy - BOX_H : oy, w: BOX_W, h: BOX_H, name: b.name, vi: b.vi });
  const n = b.causes.length;
  b.causes.forEach((lines, i) => {
    const t = (i + 1) / (n + 1); // 0 = đầu nhánh, 1 = trục
    const px = ox + (ax - ox) * t;
    const py = oy + (ay - oy) * t;
    const tw = Math.max(...lines.map((s) => widths[s]));
    const len = Math.max(130, tw + 38);
    shapes.lines.push({ kind: 'cause', x1: r(px - len), y1: r(py), x2: r(px - 2), y2: r(py) });
    // Nhánh trên: chữ nằm dưới mũi tên. Nhánh dưới: chữ nằm trên mũi tên. Cả hai đều tránh được nhánh xiên.
    const first = top ? py + 22 : py - 10 - (lines.length - 1) * LINE_H;
    shapes.texts.push({ right: r(px - 18), first: r(first), lines, width: r(tw) });
  });
}
TOP.forEach((b, i) => bone(b, i, true));
BOTTOM.forEach((b, i) => bone(b, i, false));

// ---- SVG ----
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${FONT}" role="img" aria-labelledby="fishbone-title fishbone-desc">\n`;
svg += '  <title id="fishbone-title">Sơ đồ nhân quả theo mô hình 6M</title>\n';
svg += `  <desc id="fishbone-desc">Sáu nhóm nguyên nhân làm ${esc(EFFECT.join(' ').toLowerCase())}.</desc>\n`;
svg += '  <defs>\n';
svg += `    <marker id="fb-arrow" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="10" refX="11" refY="5" orient="auto"><path d="M0,0 L12,5 L0,10 z" fill="${INK}"/></marker>\n`;
svg += `    <marker id="fb-arrow-small" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0,0 L9,4 L0,8 z" fill="${INK}"/></marker>\n`;
svg += '  </defs>\n';
svg += `  <rect width="${W}" height="${H}" fill="#ffffff"/>\n`;
for (const l of shapes.lines) {
  if (l.kind === 'spine') {
    const tip = l.x2;
    const neck = tip - 30;
    svg += `  <line x1="${l.x1}" y1="${l.y1}" x2="${neck}" y2="${l.y2}" stroke="${BLUE}" stroke-width="${SPINE_W}"/>\n`;
    svg += `  <path d="M${neck},${CY - 16} L${tip},${CY} L${neck},${CY + 16} z" fill="${BLUE}"/>\n`;
  }
}
for (const l of shapes.lines) {
  if (l.kind === 'bone') svg += `  <line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="${INK}" stroke-width="2.4" marker-end="url(#fb-arrow)"/>\n`;
  if (l.kind === 'cause') svg += `  <line x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" stroke="${INK}" stroke-width="1.2" marker-end="url(#fb-arrow-small)"/>\n`;
}
for (const t of shapes.texts) {
  t.lines.forEach((s, i) => {
    svg += `  <text x="${t.right}" y="${r(t.first + i * LINE_H)}" font-size="${CAUSE_SIZE}" text-anchor="end" fill="${INK}">${esc(s)}</text>\n`;
  });
}
for (const b of shapes.boxes) {
  const cx = b.x + b.w / 2;
  svg += `  <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8" fill="#ffffff" stroke="${INK}" stroke-width="1.6"/>\n`;
  svg += `  <text x="${cx}" y="${b.y + 26}" font-size="17" font-weight="700" text-anchor="middle" fill="${INK}">${esc(b.name)}</text>\n`;
  svg += `  <text x="${cx}" y="${b.y + 47}" font-size="15" text-anchor="middle" fill="${INK}">${esc(b.vi)}</text>\n`;
}
{
  const e = shapes.ellipse;
  svg += `  <ellipse cx="${e.cx}" cy="${e.cy}" rx="${e.rx}" ry="${e.ry}" fill="#ffffff" stroke="${INK}" stroke-width="1.6"/>\n`;
  e.lines.forEach((s, i) => {
    svg += `  <text x="${e.cx}" y="${r(e.cy - (e.lines.length - 1) * 13 + i * 26 + 7)}" font-size="19" font-weight="700" text-anchor="middle" fill="${INK}">${esc(s)}</text>\n`;
  });
}
svg += '</svg>\n';

// ---- draw.io ----
const html = (s) => esc(esc(s)); // nhãn draw.io là HTML nằm trong thuộc tính XML
let id = 1;
const cells = [];
const edge = (l, style) => cells.push(`        <mxCell id="fb-${++id}" style="${style}" edge="1" parent="1"><mxGeometry relative="1" as="geometry"><mxPoint x="${l.x1}" y="${l.y1}" as="sourcePoint"/><mxPoint x="${l.x2}" y="${l.y2}" as="targetPoint"/></mxGeometry></mxCell>`);
const vertex = (value, style, x, y, w, h) => cells.push(`        <mxCell id="fb-${++id}" value="${value}" style="${style}" vertex="1" parent="1"><mxGeometry x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" as="geometry"/></mxCell>`);
for (const l of shapes.lines) {
  if (l.kind === 'spine') edge(l, `endArrow=block;endFill=1;endSize=8;html=1;rounded=0;strokeWidth=${SPINE_W};strokeColor=${BLUE};`);
  if (l.kind === 'bone') edge(l, `endArrow=classic;endFill=1;html=1;rounded=0;strokeWidth=2;strokeColor=${INK};`);
  if (l.kind === 'cause') edge(l, `endArrow=classic;endFill=1;html=1;rounded=0;strokeWidth=1;strokeColor=${INK};`);
}
for (const t of shapes.texts) {
  const h = t.lines.length * LINE_H + 4;
  vertex(t.lines.map(html).join(esc('<br>')), `text;html=1;align=right;verticalAlign=middle;fontSize=${CAUSE_SIZE};fontColor=${INK};spacing=0;`, t.right - t.width - 8, t.first - CAUSE_SIZE - 1, t.width + 8, h);
}
for (const b of shapes.boxes) {
  vertex(`${esc('<b>')}${html(b.name)}${esc('</b><br><font style="font-size: 15px;">')}${html(b.vi)}${esc('</font>')}`, `rounded=1;arcSize=20;whiteSpace=wrap;html=1;fontSize=17;fontColor=${INK};strokeColor=${INK};fillColor=#ffffff;strokeWidth=1.5;`, b.x, b.y, b.w, b.h);
}
{
  const e = shapes.ellipse;
  vertex(e.lines.map(html).join(esc('<br>')), `ellipse;whiteSpace=wrap;html=1;fontSize=19;fontStyle=1;fontColor=${INK};strokeColor=${INK};fillColor=#ffffff;strokeWidth=1.5;`, e.cx - e.rx, e.cy - e.ry, e.rx * 2, e.ry * 2);
}
const drawio = '<mxfile host="app.diagrams.net" agent="CellphoneS BPMN tools (fishbone.mjs)">\n'
  + '  <diagram id="fishbone-6m" name="Sơ đồ nhân quả 6M">\n'
  + `    <mxGraphModel grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="0" pageScale="1" pageWidth="${W}" pageHeight="${H}" math="0" shadow="0">\n`
  + '      <root>\n        <mxCell id="0"/>\n        <mxCell id="1" parent="0"/>\n'
  + cells.join('\n') + '\n'
  + '      </root>\n    </mxGraphModel>\n  </diagram>\n</mxfile>\n';

// ---- Ghi tệp ----
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, `${NAME}.svg`), svg);
fs.writeFileSync(path.join(outDir, `${NAME}.drawio`), drawio);
const p2 = await browser.newPage();
await p2.setViewport({ width: W, height: H, deviceScaleFactor: 2 });
await p2.setContent(`<!doctype html><html><body style="margin:0;background:#fff">${svg}</body></html>`);
await p2.screenshot({ path: path.join(outDir, `${NAME}.png`), clip: { x: 0, y: 0, width: W, height: H } });
if (process.argv.includes('--preview')) {
  const dir = process.argv[process.argv.indexOf('--preview') + 1];
  fs.mkdirSync(dir, { recursive: true });
  await p2.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  await p2.screenshot({ path: path.join(dir, 'fishbone_preview.png'), clip: { x: 0, y: 0, width: W, height: H } });
}
await p2.close();
await browser.close();
console.log(`Đã ghi ${NAME}.svg, ${NAME}.png, ${NAME}.drawio vào ${outDir}`);
console.log(`${shapes.boxes.length} nhánh, ${shapes.texts.length} nguyên nhân`);
