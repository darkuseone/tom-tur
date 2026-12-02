/* 037 Венеция — общие детали города: палитра, палаццо, гондолы, сваи, колокольня, Салюте, вода каналов,
   глобус по смыслу (стрелка «Сибирь → Венеция ?»), карта сплава леса (ответ), бейдж-сквозная нить «срез сваи», отмотка-водоворот. */
const VEC = { ink: '#16100c', lagoon: '#2a9a98', lagoonL: '#6ad0c4', lagoonD: '#0e4a56', ochre: '#e0a050', ochreL: '#f4c880', terra: '#c8502e', cin: '#b8281e',
  pink: '#e8908a', cream: '#f2e4c8', stone: '#e8e0cc', stoneD: '#a89c84', gold: '#f2c24a', goldD: '#a8781e', brick: '#a8482e', green: '#4a8a6a', night: '#1a2a5a',
  wood: '#8a5a32', woodL: '#c08a54', woodD: '#4a2e18', mud: '#4a3a24', mudD: '#2a2014', larch: '#d89a5a' };
const VG = { venice: [12.33, 45.44], cadore: [12.35, 46.45], belluno: [12.22, 46.14], istria: [13.85, 45.25], piaveM: [12.58, 45.53], siberia: [95, 60], murano: [12.35, 45.46] };

// ---------- вода канала: полосы, рябь, блики (y0 — уровень воды)
function canal(y0, t, o = {}) {
  const c1 = o.c1 || VEC.lagoon, c2 = o.c2 || VEC.lagoonD;
  rect(-900, y0, 2900, 1600, { wash: c1, washA: 1, line: false });
  const g = rng(37010); for (let i = 0; i < 26; i++) { const y = y0 + 14 + i * 26 + i * i * 0.8, ph = t * (1.2 + g() * 0.6) + i; const pts = []; for (let x = -900; x <= 2000; x += 60) pts.push([x, y + Math.sin(x * 0.012 + ph) * (3 + i * 0.3)]);
    pencil(pts, { w: 2 + i * 0.12, col: i % 3 ? c2 : (o.hl || VEC.lagoonL), a: 0.35 + (i % 3 ? 0 : 0.2), pass2: false, gap: false }); }
  rect(-900, y0 + 380, 2900, 1200, { wash: c2, washA: 0.35, line: false });
}
function reflect(Y, fn, a = 0.35) { ctx.save(); ctx.globalAlpha = a; ctx.translate(0, 2 * Y); ctx.scale(1, -1); fn(); ctx.restore(); }

// ---------- окно-«стрельчатая арка» венецианской готики с белой рамой
function vwin(x, y, w, h, o = {}) {
  const pts = [[x - w / 2, y + h], [x - w / 2, y + h * 0.3], [x - w * 0.35, y + h * 0.08], [x, y - h * 0.08], [x + w * 0.35, y + h * 0.08], [x + w / 2, y + h * 0.3], [x + w / 2, y + h]];
  shape(pts.map(([a, b]) => [a + (a < x ? -6 : 6), b + 4]), { wash: o.trim || VEC.stone, washA: 1, w: 1.4, col: VEC.ink });
  shape(pts, { wash: o.lit ? (o.litCol || '#ffd890') : (o.glass || '#24323e'), washA: 1, w: 1.4, col: VEC.ink });
  if (o.shut) for (const d of [-1, 1]) rect(x + d * w * 0.5 - (d < 0 ? w * 0.45 : 0), y + h * 0.25, w * 0.45, h * 0.75, { wash: o.shut, washA: 1, w: 1.2, col: VEC.ink });
}
// ---------- палаццо: цветной фасад, ряды окон, балкон, карниз, черепица, трубы-воронки, сваи-причалы у воды
function palazzo(x, base, w, h, col, t, o = {}) {
  const r = rng(37100 + (o.seed || 0)); rect(x, base - h, w, h, { wash: col, washA: 1, w: 2.2, col: VEC.ink });
  rect(x, base - h, w, h, { wash: '#000000', washA: 0.08, line: false }); rect(x, base - 40, w, 40, { wash: VEC.stoneD, washA: 1, w: 1.6, col: VEC.ink });
  const fl = o.floors || 3, cols = o.cols || Math.max(2, Math.round(w / 90)), fh = (h - 60) / fl;
  for (let f = 0; f < fl; f++) { const y = base - h + 30 + f * fh, piano = f === 1 && o.loggia !== false; rect(x - 6, y - 10, w + 12, 10, { wash: VEC.stone, washA: 1, w: 1.2, col: VEC.ink });
    for (let c = 0; c < (piano ? cols + 2 : cols); c++) { const n = piano ? cols + 2 : cols, wx = x + w * (c + 0.5) / n, ww = w / n * (piano ? 0.62 : 0.5);
      vwin(wx, y + fh * 0.18, ww, fh * 0.6, { lit: o.night && r() > 0.45, shut: !piano && r() > 0.55 ? (o.shutCol || '#3a6a4a') : null, trim: o.trim }); }
    if (piano) { rect(x + w * 0.2, y + fh * 0.78, w * 0.6, 12, { wash: VEC.stone, washA: 1, w: 1.4, col: VEC.ink }); for (let b = 0; b < 9; b++) pencil([[x + w * 0.22 + b * w * 0.07, y + fh * 0.78], [x + w * 0.22 + b * w * 0.07, y + fh * 0.92]], { w: 3, col: VEC.stoneD, pass2: false }); } }
  rect(x - 10, base - h - 14, w + 20, 16, { wash: VEC.stone, washA: 1, w: 1.6, col: VEC.ink });
  poly([[x - 6, base - h - 14], [x + w * 0.5, base - h - 44], [x + w + 6, base - h - 14]], { wash: VEC.terra, washA: 1, w: 1.6, col: VEC.ink });
  for (let i = 0; i < 6; i++) pencil([[x + w * (0.1 + i * 0.15), base - h - 16], [x + w * 0.5, base - h - 40]], { w: 1, col: VEC.brick, a: 0.5, pass2: false });
  for (let c = 0; c < (o.chim ?? 2); c++) { const cx = x + w * (0.2 + c * 0.55); rect(cx - 7, base - h - 70, 14, 40, { wash: VEC.brick, washA: 1, w: 1.2, col: VEC.ink }); poly([[cx - 20, base - h - 96], [cx + 20, base - h - 96], [cx + 8, base - h - 70], [cx - 8, base - h - 70]], { wash: VEC.brick, washA: 1, w: 1.2, col: VEC.ink });
    if (o.smoke) for (let k = 0; k < 3; k++) { const ph = (t * 0.4 + k * 0.33 + c * 0.2) % 1; ell(cx + ph * 30, base - h - 110 - ph * 90, 10 + ph * 18, 8 + ph * 12, { wash: '#e8e0d8', washA: 0.4 * (1 - ph), line: false }); } }
  if (o.door !== false) { vwin(x + w * 0.5, base - 34 - fh * 0.7, w * 0.22, fh * 0.7, { glass: '#1a1410', trim: VEC.stone }); }
  if (o.pali !== false) for (let p = 0; p < 2; p++) pali(x + w * (0.3 + p * 0.4), base + 10, 140, o.paliCol || [VEC.cin, '#f4f0e8'], t, p);
  if (o.plants) for (let p = 0; p < 4; p++) { const px = x + w * (0.15 + p * 0.22), py = base - h + 30 + fh * 0.8; rect(px - 18, py - 8, 36, 14, { wash: VEC.terra, washA: 1, w: 1, col: VEC.ink }); for (let q = 0; q < 4; q++) ell(px - 12 + q * 8, py - 14, 7, 7, { wash: q % 2 ? '#e83a5a' : '#3a8a3a', washA: 1, line: false }); }
  if (o.laundry) { const ly = base - h + fh * 1.1; pencil([[x + 10, ly], [x + w - 10, ly + 14]], { w: 1.4, col: '#2a2a2a', pass2: false }); for (let q = 0; q < 5; q++) rect(x + 30 + q * (w - 60) / 5, ly + 2 + q * 2.5, 30, 38 + (q % 2) * 10, { wash: ['#ffffff', '#e8c040', '#4a7ac8', '#e85a5a', '#f2f2f2'][q], washA: 1, w: 1, col: VEC.ink, rot: Math.sin(t * 2 + q) * 0.05 }); }
}
// ---------- причальные сваи-«пали» в полоску
function pali(x, base, h, cols, t, k = 0) { const sw = Math.sin(t * 1.3 + k) * 2;
  for (let i = 0; i < 5; i++) poly([[x - 9 + sw, base - h + i * h / 5], [x + 9 + sw, base - h + i * h / 5], [x + 9, base - h + (i + 1) * h / 5], [x - 9, base - h + (i + 1) * h / 5]], { wash: cols[i % 2], washA: 1, w: 1.2, col: VEC.ink });
  ell(x + sw, base - h, 11, 6, { wash: VEC.gold, washA: 1, w: 1.2, col: VEC.ink }); }
// ---------- гондола с гондольером
function gondola(x, y, s, t, o = {}) {
  push(x, y + Math.sin(t * 2 + (o.seed || 0)) * 3, s, Math.sin(t * 1.5 + (o.seed || 0)) * 0.015, o.flip || 1);
  blob([[-330, -30], [-200, 10], [200, 12], [330, -40], [350, -70], [300, -36], [180, -16], [-200, -18], [-310, -60]], { wash: '#141014', washA: 1, w: 2.4, col: VEC.ink });
  poly([[300, -36], [340, -110], [356, -112], [346, -92], [362, -88], [348, -74], [364, -70], [352, -56]], { wash: '#d8d8d8', washA: 1, w: 1.6, col: VEC.ink });
  pencil([[-200, -14], [200, -10]], { w: 3, col: VEC.gold, a: 0.8, pass2: false }); rect(-60, -50, 120, 34, { wash: VEC.cin, washA: 1, w: 1.6, col: VEC.ink });
  if (o.pass) human(0, -40, 0.42, t, { body: o.pass, hat: 'brim', hatCol: '#f4f0e8', legs: '#2a2a36', armR: 'wave', seed: 37200 + (o.seed || 0), face: 'smile' });
  human(-240, -28, 0.55, t, { body: '#f4f4f0', bodyD: '#1a2a6a', hat: 'boater', hatCol: '#e8d090', legs: '#1a1a1a', armR: 'hold', prop: 'oar', propAng: 0.4 + Math.sin(t * 2) * 0.15, seed: 37210 + (o.seed || 0), face: 'smile' });
  for (let i = 0; i < 4; i++) pencil([[-240 + i * 26, -2], [-200 + i * 26, -2]], { w: 2, col: '#1a2a6a', pass2: false });
  pop(); ell(x, y + 18, 340 * s, 18 * s, { wash: '#0a3a40', washA: 0.4, line: false });
}
// ---------- колокольня Сан-Марко
function campanile(x, base, s, t) { push(x, base, s);
  rect(-60, -900, 120, 900, { wash: VEC.brick, washA: 1, w: 2, col: VEC.ink }); for (let i = 0; i < 4; i++) pencil([[-40 + i * 27, -880], [-40 + i * 27, -120]], { w: 2, col: '#7a2e1a', a: 0.7, pass2: false });
  rect(-70, -1010, 140, 110, { wash: VEC.stone, washA: 1, w: 2, col: VEC.ink }); for (let i = 0; i < 4; i++) vwin(-48 + i * 32, -995, 22, 80, { glass: '#3a2a2a' });
  rect(-60, -1110, 120, 100, { wash: VEC.brick, washA: 1, w: 2, col: VEC.ink }); poly([[-62, -1110], [0, -1290], [62, -1110]], { wash: VEC.green, washA: 1, w: 2, col: VEC.ink });
  push(0, -1300, 1, Math.sin(t) * 0.1); ell(0, 0, 10, 16, { wash: VEC.gold, washA: 1, w: 1.4, col: VEC.ink }); poly([[0, -4], [-26, -18], [0, 6], [26, -18]], { wash: VEC.gold, washA: 1, w: 1.2, col: VEC.ink }); pop(); pop(); }
// ---------- Санта-Мария-делла-Салюте: белый купол, волюты, фронтон
function salute(x, base, s, t, o = {}) { push(x, base, s); const c = o.col || '#f4f0e6', cd = o.colD || '#c8c0ae';
  rect(-260, -260, 520, 260, { wash: c, washA: 1, w: 2, col: VEC.ink }); for (let i = 0; i < 6; i++) rect(-240 + i * 90, -250, 24, 250, { wash: cd, washA: 1, w: 1.2, col: VEC.ink });
  poly([[-120, -260], [0, -340], [120, -260]], { wash: c, washA: 1, w: 2, col: VEC.ink }); vwin(0, -200, 90, 190, { glass: '#3a2e24' });
  rect(-190, -420, 380, 160, { wash: c, washA: 1, w: 2, col: VEC.ink }); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) ell(d * (150 - i * 40), -430, 26, 22, { wash: cd, washA: 1, w: 1.4, col: VEC.ink });
  blob([[-190, -420], [-170, -560], [-90, -650], [0, -670], [90, -650], [170, -560], [190, -420]], { wash: o.dome || '#d8dcd8', washA: 1, w: 2.2, col: VEC.ink });
  for (let i = 0; i < 6; i++) pencil([[-150 + i * 60, -430], [-100 + i * 40, -640]], { w: 1.4, col: '#8a9a9a', a: 0.6, pass2: false });
  rect(-40, -740, 80, 80, { wash: c, washA: 1, w: 1.6, col: VEC.ink }); blob([[-46, -740], [-30, -790], [0, -800], [30, -790], [46, -740]], { wash: o.dome || '#d8dcd8', washA: 1, w: 1.6, col: VEC.ink });
  pencil([[0, -800], [0, -860]], { w: 3, col: VEC.goldD, pass2: false }); pencil([[-14, -840], [14, -840]], { w: 3, col: VEC.goldD, pass2: false });
  for (const d of [-1, 1]) { blob([[d * 330, -300], [d * 300, -420], [d * 240, -470], [d * 210, -420], [d * 250, -330]], { wash: c, washA: 1, w: 1.6, col: VEC.ink }); ell(d * 320, -440, 40, 40, { wash: cd, washA: 1, w: 1.4, col: VEC.ink }); }
  rect(-300, -10, 600, 30, { wash: VEC.stoneD, washA: 1, w: 1.6, col: VEC.ink }); pop(); }
// ---------- свая: ствол с корой, кольцами и заострённым концом (вертикально, остриём вниз)
function pile(x, top, h, w, t, o = {}) { const col = o.col || VEC.wood, cd = lerpC(col, '#000000', 0.4), r = rng(37300 + Math.round(x));
  poly([[x - w / 2, top], [x + w / 2, top], [x + w / 2, top + h - w], [x, top + h], [x - w / 2, top + h - w]], { wash: col, washA: 1, w: 1.6, col: VEC.ink });
  rect(x + w * 0.15, top, w * 0.35, h - w, { wash: cd, washA: 0.5, line: false });
  for (let i = 0; i < h / 40; i++) pencil([[x - w / 2 + 2, top + 20 + i * 40 + r() * 10], [x + w / 2 - 2, top + 26 + i * 40 + r() * 10]], { w: 1.2, col: cd, a: 0.6, pass2: false });
  if (o.tag) { push(x, top + h * 0.4, 1, -0.06); rect(-95, -24, 190, 48, { wash: o.tagCol || '#f8f0d8', washA: 1, w: 1.6, col: VEC.ink }); txt(o.tag, 0, 2, 26, { col: o.tagInk || VEC.cin, font: 'Osw' }); pop(); } }
// ---------- рыба (под водой)
function fishV(x, y, s, t, col = '#c8d8d0', k = 0) { push(x + Math.sin(t * 1.2 + k) * 20, y + Math.sin(t * 2 + k) * 6, s, 0, Math.cos(t * 0.6 + k) > 0 ? 1 : -1);
  blob([[-40, 0], [-10, -18], [30, -10], [40, 0], [30, 10], [-10, 16]], { wash: col, washA: 1, w: 1.4, col: VEC.ink }); poly([[-38, 0], [-62, -16], [-58, 16]], { wash: col, washA: 1, w: 1.2, col: VEC.ink }); ell(24, -4, 3, 3, { wash: VEC.ink, washA: 1, line: false }); pop(); }
// ---------- голуби
function pigeon(x, y, s, t, k = 0) { const hop = Math.abs(Math.sin(t * 5 + k)) * 6; push(x, y - hop, s, 0, Math.sin(k) > 0 ? 1 : -1);
  blob([[-24, 0], [-14, -18], [10, -20], [22, -8], [14, 4]], { wash: '#8a8a96', washA: 1, w: 1.4, col: VEC.ink }); ell(18, -24, 9, 8, { wash: '#6a6a7a', washA: 1, w: 1.2, col: VEC.ink }); poly([[26, -24], [34, -22], [26, -20]], { wash: VEC.ochre, washA: 1, line: false });
  ell(4, -12, 10, 6, { wash: '#6a8a7a', washA: 0.8, line: false }); pencil([[-4, 2], [-6, 10]], { w: 2, col: '#d86a5a', pass2: false }); pencil([[6, 2], [6, 10]], { w: 2, col: '#d86a5a', pass2: false }); pop(); }

// ---------- глобус по смыслу: из Сибири к Венеции пунктир «ЛИСТВЕННИЦА?», финал — лагуна с островом-«рыбой»
const LAGOON = [[12.18, 45.32], [12.25, 45.25], [12.33, 45.24], [12.42, 45.33], [12.48, 45.42], [12.56, 45.5], [12.48, 45.55], [12.36, 45.55], [12.26, 45.5], [12.2, 45.42]];
const VEN_ISL = [[12.305, 45.432], [12.32, 45.427], [12.345, 45.43], [12.365, 45.435], [12.37, 45.442], [12.355, 45.448], [12.33, 45.447], [12.31, 45.442]];
const LIDO = [[12.33, 45.37], [12.36, 45.39], [12.4, 45.43], [12.43, 45.45], [12.425, 45.455], [12.395, 45.44], [12.355, 45.4], [12.325, 45.375]];
const ADRIA = [[12.2, 45.8], [13.6, 45.75], [13.8, 45.6], [13.6, 45.2], [14.4, 44.9], [15.5, 43.7], [18.0, 42.3], [19.5, 41.5], [18.5, 40.2], [16.6, 41.2], [14.0, 42.5], [12.5, 44.0], [12.3, 44.9]];
function veDetail(pr, R, t) { GLOBE.fill(pr(ADRIA), '#2a7aa8'); GLOBE.fill(pr(LAGOON), '#4ab0b0'); GLOBE.fill(pr(LIDO), '#e8d8a8'); GLOBE.fill(pr(VEN_ISL), '#e8a868');
  pencil(pr(VEN_ISL.concat([VEN_ISL[0]])), { w: 3, col: VEC.ink, a: 0.8, pass2: false, gap: false });
  const gc = pr([[12.31, 45.437], [12.322, 45.44], [12.33, 45.436], [12.336, 45.44], [12.34, 45.433], [12.35, 45.432]]); pencil(gc, { w: 5, col: '#2a7aa8', pass2: false, gap: false }); }
function veExtra(pr, R, t) { if (R > 2500) return; const a = clamp((t - 0.15) / 0.2), [sx, sy] = pr([VG.siberia])[0], [vx, vy] = pr([VG.venice])[0];
  const pts = []; for (let i = 0; i <= 24; i++) { const k = i / 24 * a, mx = lerp(sx, vx, k), my = lerp(sy, vy, k) - Math.sin(k * Math.PI) * R * 0.25; pts.push([mx, my]); }
  pencil(pts, { w: 6, col: '#ffe08a', a: 0.95, pass2: false, gap: true }); if (a > 0.3) { push(sx, sy, a); for (let i = 0; i < 3; i++) pencil([[-14 + i * 14, 10], [-14 + i * 14, -26]], { w: 4, col: '#2a6a2a', pass2: false }); txt('СИБИРЬ', 0, 44, 30, { col: '#fff6e0', font: 'Osw' }); pop(); }
  if (a > 0.6) txt('?', (sx + vx) / 2, (sy + vy) / 2 - R * 0.3, 80, { col: '#ffe08a', font: 'Osw' }); }
const VE_GLOBE = { lon: VG.venice[0], lat: VG.venice[1], label: 'ВЕНЕЦИЯ', fromLon: 80, fromLat: 52, Rend: 30000, detail: veDetail, extra: veExtra };

// ---------- карта-инфографика: сплав леса с Альп по рекам к лагуне (ответ, сцена forest)
const ITALY_N = [[6.6, 45.1], [7.0, 46.0], [8.5, 46.4], [10.5, 46.9], [12.2, 47.1], [13.7, 46.6], [13.7, 45.8], [12.6, 45.6], [12.3, 45.2], [12.5, 44.2], [11.0, 44.0], [9.0, 44.3], [7.6, 43.8], [6.6, 44.2]];
const ISTRIA = [[13.6, 45.7], [13.9, 45.65], [14.2, 45.35], [13.95, 44.85], [13.6, 45.1], [13.55, 45.45]];
const PIAVE = [[12.35, 46.55], [12.3, 46.4], [12.22, 46.14], [12.1, 46.0], [12.25, 45.85], [12.4, 45.7], [12.58, 45.53]];
const BRENTA = [[11.6, 46.0], [11.7, 45.8], [11.85, 45.6], [12.05, 45.45], [12.2, 45.42]];
function veWoodMap(t, t0, o = {}) {                                     // в scr: подложка, Альпы, реки, стрелки, Сибирь перечёркнута
  const P = GLOBE.map(o.cx ?? 560, o.cy ?? 1040, o.k ?? 520, o.lon ?? 12.7, o.lat ?? 45.9, { land: '#d8e0a8', sea: '#2a7aa8', seaD: '#1a5a88' });
  for (let i = 0; i < 40; i++) { const r = rng(37800 + i), [fx, fy] = P([11.6 + r() * 2.2, 45.6 + r() * 0.5]); ell(fx, fy, 18, 10, { wash: '#a8c078', washA: 0.6, line: false }); }
  GLOBE.fill(ADRIA.map(P), '#2a7aa8'); GLOBE.fill(LAGOON.map(P), '#4ab0b0'); GLOBE.fill(VEN_ISL.map(P), '#e8a868');
  for (let i = 0; i < 9; i++) { const lo = 11.2 + i * 0.32, la = 46.35 + (i % 3) * 0.12, [mx, my] = P([lo, la]); poly([[mx - 60, my + 40], [mx - 6, my - 50], [mx + 4, my - 40], [mx + 60, my + 40]], { wash: '#9a8a7a', washA: 1, w: 1.6, col: VEC.ink }); poly([[mx - 22, my - 16], [mx - 6, my - 50], [mx + 4, my - 40], [mx + 20, my - 14]], { wash: '#ffffff', washA: 1, line: false });
    for (let q = 0; q < 3; q++) { const px = mx - 40 + q * 36, py = my + 52; poly([[px - 12, py], [px, py - 34], [px + 12, py]], { wash: '#2a6a3a', washA: 1, w: 1, col: VEC.ink }); } }
  const k = clamp((t - t0) / 1.0); pencil(PIAVE.map(P), { w: 9, col: '#3a8ac8', pass2: false, gap: false }); pencil(BRENTA.map(P), { w: 7, col: '#3a8ac8', pass2: false, gap: false });
  GLOBE.route(P, PIAVE, k, { col: VEC.larch, w: 14, label: 'ЛИСТВЕННИЦА · КАДОРЕ', t, t0: t0 + 0.4, lx: -150, ly: -10 });
  GLOBE.route(P, [[13.9, 45.25], [13.3, 45.3], [12.7, 45.38], [12.4, 45.43]], clamp((t - t0 - 0.6) / 0.9), { col: '#8a5a32', w: 14, label: 'ДУБ · ИСТРИЯ', t, t0: t0 + 1.0, ly: 60 });
  GLOBE.fill(ISTRIA.map(P), '#d8c890', 0.0); GLOBE.city(P, VG.venice[0], VG.venice[1], 'ВЕНЕЦИЯ', { size: 40, left: true }); txt('АЛЬПЫ', P([12.0, 46.62])[0], P([12.0, 46.62])[1], 44, { col: '#3a2a1a', font: 'Osw' }); txt('АДРИАТИКА', P([13.0, 45.35])[0], P([13.0, 45.35])[1], 40, { col: '#cfe8ff', font: 'Osw' });
  const sk = popK(t, (o.stamp ?? t0 + 1.5) - 0.1, 0.35); if (sk > 0) { push(800, 1000, 1.3 * sk, 0.06); rect(-140, -50, 280, 100, { wash: '#2a2a32', washA: 0.9, w: 3, col: VEC.ink }); txt('СИБИРЬ →', 0, 4, 40, { col: '#f4f0e8', font: 'Osw' }); pencil([[-150, 50], [150, -50]], { w: 12, col: VEC.cin, pass2: false }); pencil([[-150, -50], [150, 50]], { w: 12, col: VEC.cin, pass2: false }); pop(); }
  return P;
}

// ---------- сквозная нить: бейдж «срез сваи» — что держит свая в этой эпохе; порода «?» до ответа
const PILE = { hook: ['ПОРОДА: ?', 'СИБИРЬ?'], dive: ['ГЛУБИНА', '≈ 3 М В ИЛУ'], refuge: ['ДЕРЖИТ', 'ХИЖИНУ'], polo: ['ДЕРЖИТ', 'РИАЛЬТО'], arsenal: ['ДЕРЖИТ', 'АРСЕНАЛ'], plague: ['ДЕРЖИТ', 'ХРАМ · 1 000 000'],
  flood: ['ПОД ВОДОЙ', '+194 СМ'], forest: ['ПОРОДА:', 'ЛИСТВЕННИЦА ✓'], today: ['ПОРОДА:', 'АЛЬПЫ ✓'] };
function pileBadge(t, name) {
  const P_ = PILE[name]; if (!P_ || t < S0[name] + 0.2 || (name === 'hook' && t < EV.hookEnd)) return; const k = popK(t, S0[name] + 0.2, 0.3);
  push(860, 760, 0.8 * k, Math.sin(t * 1.4) * 0.03);
  ell(0, 0, 104, 104, { wash: VEC.woodD, washA: 1, w: 3, col: VEC.ink }); ell(0, 0, 92, 92, { wash: VEC.larch, washA: 1, w: 1.6, col: VEC.ink });
  for (let i = 1; i < 8; i++) pencil(ellPts(4, -2, 92 - i * 11, 90 - i * 11.5, 0.2, 0, 40), { w: 1.4, col: VEC.wood, a: 0.7, pass2: false, gap: false });
  ell(4, -2, 6, 6, { wash: VEC.woodD, washA: 1, line: false });
  const ok = P_[1].includes('✓'); push(0, 132, 1); rect(-150, -50, 300, 98, { wash: ok ? '#1e5a3a' : 'rgba(16,10,8,0.88)', washA: 0.92, w: 3, col: ok ? '#8ae0a8' : VEC.gold });
  txt(P_[0], 0, -20, 26, { col: '#f4e8d0', font: 'Osw' }); txt(P_[1], 0, 20, P_[1].length > 12 ? 28 : 34, { col: ok ? '#bff0c8' : VEC.gold, font: 'Osw' }); pop(); pop();
}

// ---------- отмотка 037: водоворот лагуны — Том крутится, гондола и маска улетают в воронку, пузыри, всплеск в глубину
function wTunnelVE(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel);
  lay(30, () => scr(() => { const g = ctx.createRadialGradient(540, 980, 40, 540, 980, 1200); g.addColorStop(0, '#04202a'); g.addColorStop(0.5, VEC.lagoonD); g.addColorStop(1, VEC.lagoon); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let k = 0; k < 9; k++) { const pts = []; for (let i = 0; i <= 50; i++) { const a = i / 50 * 6.283 * 1.6 + p * 9 + k * 0.7, d = 60 + i * 18 + k * 30; pts.push([540 + Math.cos(a) * d, 980 + Math.sin(a) * d * 1.25]); }
      pencil(pts, { w: 14 - k, col: k % 3 ? VEC.lagoonL : '#f4fffc', a: 0.45, pass2: false, gap: false }); }
    const r = rng(hsh(FRAME, 37400)); for (let i = 0; i < 50; i++) { const a = r() * 6.283 + p * 5, d = (1 - p * 0.7) * (120 + r() * 900); pencil(ellPts(540 + Math.cos(a) * d, 980 + Math.sin(a) * d * 1.25 - p * 200, 4 + r() * 12, 4 + r() * 12, 0, 0, 12), { w: 2, col: '#e8fff8', a: 0.7, pass2: false, gap: false }); }
    const ga = p * 14, gd = 520 * (1 - p); push(540 + Math.cos(ga) * gd, 980 + Math.sin(ga) * gd * 1.2, 0.35 * (1 - p * 0.6), ga); blob([[-300, -20], [300, -20], [340, -60], [200, 10], [-200, 10], [-320, -60]], { wash: '#141014', washA: 1, w: 2, col: VEC.ink }); pop();
    const ma = p * 12 + 3, md = 460 * (1 - p); push(540 + Math.cos(ma) * md, 980 + Math.sin(ma) * md * 1.2, 0.8, ma); blob([[-70, -20], [0, -50], [70, -20], [50, 30], [0, 20], [-50, 30]], { wash: '#f4f0e8', washA: 1, w: 2, col: VEC.ink }); ell(-28, -8, 14, 9, { wash: VEC.ink, washA: 1, line: false }); ell(28, -8, 14, 9, { wash: VEC.ink, washA: 1, line: false }); pencil([[-60, -30], [-80, -80]], { w: 3, col: VEC.gold, pass2: false }); pop();
  }));
  lay(1, () => cat());
  scr(() => { if (p > 0.8) { const k = (p - 0.8) / 0.2; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#0a3a44'; ctx.fillRect(0, 0, W, H); ctx.restore(); const r = rng(37410); for (let i = 0; i < 40; i++) ell(r() * W, H - (r() * H) * k * 1.5, 6 + r() * 20, 6 + r() * 20, { wash: '#e8fff8', washA: 0.6 * k, line: false }); } });
}
WORLD.tunnel = wTunnelVE;
DIR.tunnel = { outfit: 'hoodieVE', light: { side: 1, rim: '#8af0e8' }, grade: ['#08303a', 0.1], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.7, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), r = 6.283 * sm(clamp(p / 0.7)), sc = 0.95 + 0.06 * sm(clamp(p / 0.7));
    return Object.assign(b, { x: 540 - Math.sin(r) * 260 * sc, y: 1000 + Math.cos(r) * 260 * sc, s: sc, rot: r, look: [0, -0.4], hand: [170, -340], tailUp: true, watchInHand: true, glow: 0.6, spin: p * 6 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 1.0, 540, 930, 0.1], [S1.tunnel, 540, 900, 0.22]] };
