/* 039 Калининград — общие детали: палитра (красный кирпич готики, балтийская серость, янтарь), замок Кёнигсберг, собор,
   Дом Советов («робот»), янтарные панели, ящики, река Преголя, глобус (маршрут комнаты Царское Село → Кёнигсберг),
   сквозная нить — досье «ДЕЛО: ЯНТАРНАЯ КОМНАТА», отмотка «семь мостов Эйлера». */
const KGC = { ink: '#16100c', brick: '#a8402a', brickD: '#6a2418', brickL: '#c86a4a', stone: '#c8c0b0', stoneD: '#8a8478', grey: '#6a7480', greyL: '#a8b0b8', sky: '#8a9aa8',
  amber: '#f0a020', amberD: '#a85a08', amberL: '#ffd070', copper: '#4a8a7a', concrete: '#a8a8a0', concreteD: '#6a6a64', river: '#4a6a7a', night: '#121a2a', fire: '#ff8a2a' };
const KGG = { kbg: [20.51, 54.71], pushkin: [30.40, 59.72], berlin: [13.4, 52.5] };

// ---------- замок: кирпичные стены, угловые башни, высокая главная башня с медным шпилем, окна-бойницы
function castleK(x, base, s, t, o = {}) { push(x, base, s); const ruin = o.ruin || 0, burn = o.burn || 0, wc = lerpC(KGC.brick, '#3a2a24', burn * 0.6);
  if (ruin < 1) { rect(-520, -360, 1040, 360, { wash: wc, washA: 1, w: 2.4, col: KGC.ink }); for (let q = 0; q < 9; q++) pencil([[-520, -330 + q * 36], [520, -330 + q * 36]], { w: 1.2, col: KGC.brickD, a: 0.6, pass2: false });
    for (let q = 0; q < 14; q++) rect(-500 + q * 74, -400, 40, 40, { wash: wc, washA: 1, w: 1.6, col: KGC.ink });
    for (let q = 0; q < 8; q++) { const lit = o.lit && q % 3 !== 1; shape([[-460 + q * 120, -120], [-460 + q * 120, -220], [-440 + q * 120, -250], [-420 + q * 120, -220], [-420 + q * 120, -120]], { wash: lit ? '#ffd890' : '#2a1a14', washA: 1, w: 1.2, col: KGC.ink }); }
    for (const d of [-1, 1]) { rect(d * 520 - 70, -520, 140, 520, { wash: wc, washA: 1, w: 2.2, col: KGC.ink }); poly([[d * 520 - 86, -520], [d * 520, -660], [d * 520 + 86, -520]], { wash: lerpC(KGC.copper, '#2a2a2a', burn), washA: 1, w: 2, col: KGC.ink }); }
    const th = o.tower === false ? 0 : 1; if (th) { rect(-90, -900, 180, 900, { wash: wc, washA: 1, w: 2.4, col: KGC.ink }); for (let q = 0; q < 5; q++) shape([[-30, -820 + q * 150], [-30, -760 + q * 150], [0, -790 + q * 150 - 30], [30, -760 + q * 150], [30, -820 + q * 150]], { wash: '#2a1a14', washA: 1, w: 1.2, col: KGC.ink });
      if (burn < 0.7) poly([[-110, -900], [0, -1200], [110, -900]], { wash: lerpC(KGC.copper, '#2a2a2a', burn), washA: 1, w: 2.2, col: KGC.ink }); } }
  else { blob([[-560, 0], [-500, -160], [-380, -120], [-300, -260], [-160, -180], [-90, -420], [0, -380], [60, -200], [200, -240], [320, -120], [460, -200], [560, 0]], { wash: '#5a4440', washA: 1, w: 2.2, col: KGC.ink });
    for (let q = 0; q < 6; q++) shape([[-400 + q * 150, -60], [-400 + q * 150, -130], [-380 + q * 150, -150], [-360 + q * 150, -130], [-360 + q * 150, -60]], { wash: '#1a1210', washA: 1, w: 1, col: KGC.ink }); }
  pop(); }
// ---------- Кафедральный собор (кирпичная готика, башня с часами)
function cathedralK(x, base, s, t) { push(x, base, s); rect(-260, -320, 520, 320, { wash: KGC.brick, washA: 1, w: 2, col: KGC.ink }); poly([[-280, -320], [0, -480], [280, -320]], { wash: '#8a3a2a', washA: 1, w: 2, col: KGC.ink });
  for (let q = 0; q < 5; q++) shape([[-200 + q * 100, -40], [-200 + q * 100, -220], [-180 + q * 100, -260], [-160 + q * 100, -220], [-160 + q * 100, -40]], { wash: '#3a4a5a', washA: 1, w: 1.2, col: KGC.ink });
  rect(-380, -620, 160, 620, { wash: KGC.brick, washA: 1, w: 2, col: KGC.ink }); ell(-300, -520, 40, 40, { wash: '#f4f0e8', washA: 1, w: 2, col: KGC.ink }); pencil([[-300, -520], [-300, -548]], { w: 3, col: KGC.ink, pass2: false }); pencil([[-300, -520], [-282, -512]], { w: 3, col: KGC.ink, pass2: false });
  poly([[-394, -620], [-300, -720], [-206, -620]], { wash: KGC.copper, washA: 1, w: 2, col: KGC.ink }); pop(); }
// ---------- Дом Советов: две башни, перемычка сверху («голова робота»), окна-полосы
function robotK(x, base, s, t, o = {}) { push(x, base, s); const h = 640 * (o.k ?? 1), c = o.col || KGC.concrete;
  for (const d of [-1, 1]) { rect(d * 200 - 130, -h, 260, h, { wash: c, washA: 1, w: 2.2, col: KGC.ink }); for (let q = 0; q < Math.floor(h / 60); q++) rect(d * 200 - 120, -h + 30 + q * 60, 240, 26, { wash: o.lit ? '#ffe0a0' : '#4a4e54', washA: 1, w: 1, col: KGC.ink }); }
  if ((o.k ?? 1) > 0.95) { rect(-340, -h - 140, 680, 150, { wash: c, washA: 1, w: 2.4, col: KGC.ink }); for (let q = 0; q < 9; q++) rect(-320 + q * 72, -h - 110, 56, 90, { wash: o.lit ? '#ffe0a0' : '#3a3e44', washA: 1, w: 1, col: KGC.ink }); rect(-70, -h, 140, h * 0.4, { wash: '#2a2a2e', washA: 1, w: 1.6, col: KGC.ink }); }
  pop(); }
// ---------- янтарная панель (рама, мозаика янтаря), ящик
function amberPanel(x, y, w, h, t, o = {}) { rect(x - w / 2, y - h / 2, w, h, { wash: KGC.amber, washA: 1, w: 3, col: KGC.amberD }); const r = rng(39000 + Math.round(x));
  for (let i = 0; i < 26; i++) { const px = x - w / 2 + 10 + r() * (w - 20), py = y - h / 2 + 10 + r() * (h - 20); poly([[px, py - 18], [px + 16, py - 4], [px + 10, py + 16], [px - 12, py + 14], [px - 16, py - 6]], { wash: [KGC.amberL, KGC.amber, '#d8780a', '#c86a08'][i % 4], washA: 1, w: 1, col: KGC.amberD }); }
  rect(x - w / 2 - 10, y - h / 2 - 10, w + 20, 16, { wash: '#e8c040', washA: 1, w: 1.6, col: KGC.ink }); rect(x - w / 2 - 10, y + h / 2 - 6, w + 20, 16, { wash: '#e8c040', washA: 1, w: 1.6, col: KGC.ink });
  if (o.shine) { glow(x - w * 0.2, y - h * 0.2, w * 0.4, 'rgba(255,200,100,1)', 0.25); } }
function crate(x, y, s, label, rot = 0) { push(x, y, s, rot); rect(-80, -70, 160, 70, { wash: '#a8844a', washA: 1, w: 2, col: KGC.ink }); for (let q = 0; q < 3; q++) pencil([[-80, -56 + q * 22], [80, -56 + q * 22]], { w: 1.4, col: '#6a4a2a', pass2: false }); pencil([[-80, -70], [80, 0]], { w: 3, col: '#6a4a2a', pass2: false }); if (label) txt(label, 0, -30, 20, { col: KGC.ink, font: 'Osw' }); pop(); }
function river(y0, t, o = {}) { rect(-900, y0, 2900, 1400, { wash: o.col || KGC.river, washA: 1, line: false }); for (let i = 0; i < 14; i++) { const pts = []; for (let x = -900; x <= 2000; x += 60) pts.push([x, y0 + 20 + i * 30 + Math.sin(x * 0.012 + t * 1.5 + i) * 4]); pencil(pts, { w: 2, col: i % 3 ? '#3a5a6a' : '#a8c0c8', a: 0.6, pass2: false, gap: false }); } }

// ---------- глобус по смыслу: эксклав между Польшей и Литвой, пунктир Царское Село → Кёнигсберг «1941–42»
const KG_OBL = [[19.6, 54.45], [22.8, 54.4], [22.9, 54.9], [22.0, 55.2], [21.2, 55.3], [20.4, 54.95], [19.9, 54.6]];
function kgDetail(pr, R, t) { GLOBE.fill(pr(KG_OBL), '#f0a020'); pencil(pr(KG_OBL.concat([KG_OBL[0]])), { w: 4, col: KGC.ink, a: 0.85, pass2: false, gap: false }); }
function kgExtra(pr, R, t) { if (R > 2500) return; const a = clamp((t - 0.15) / 0.25), [sx, sy] = pr([KGG.pushkin])[0], [kx, ky] = pr([KGG.kbg])[0];
  const pts = []; for (let i = 0; i <= 20; i++) { const k = i / 20 * a; pts.push([lerp(sx, kx, k), lerp(sy, ky, k) - Math.sin(k * Math.PI) * R * 0.08]); } pencil(pts, { w: 6, col: KGC.amberL, a: 0.95, pass2: false, gap: true });
  if (a > 0.4) { push(sx, sy, a); rect(-14, -14, 28, 28, { wash: KGC.amber, washA: 1, w: 2, col: KGC.ink }); txt('ЦАРСКОЕ СЕЛО', 0, -36, 26, { col: '#fff6e0', font: 'Osw' }); pop(); } }
const KG_GLOBE = { lon: KGG.kbg[0], lat: KGG.kbg[1], label: 'КАЛИНИНГРАД', fromLon: 50, fromLat: 40, Rend: 26000, detail: kgDetail, extra: kgExtra };

// ---------- сквозная нить: досье «ДЕЛО: ЯНТАРНАЯ КОМНАТА» — улика эпохи
const CASE = { castle: ['МЕСТО', 'ЗАМОК'], amber: ['КОМНАТА', 'ЗДЕСЬ ✓'], bombs: ['ЗАМОК', 'ВЫГОРЕЛ'], storm: ['СЛЕД', 'ПРОПАЛ'], rename: ['ГОРОД', 'ДРУГОЙ'], blast: ['ПОДВАЛЫ', 'ВЗОРВАНЫ'], today: ['ПОИСК', 'ИДЁТ'] };
function caseBadge(t, name) { const C = CASE[name]; if (!C || t < S0[name] + 0.2) return; const k = popK(t, S0[name] + 0.2, 0.3);
  push(860, 760, 0.8 * k, 0.04); rect(-120, -110, 240, 220, { wash: '#d8c8a0', washA: 1, w: 3, col: KGC.ink }); rect(-120, -110, 240, 40, { wash: '#a89868', washA: 1, w: 2, col: KGC.ink }); txt('ДЕЛО', 0, -88, 26, { col: KGC.ink, font: 'Osw' });
  amberPanel(0, -20, 120, 70, t); txt(C[0], 0, 44, 26, { col: '#3a2a1a', font: 'Osw' }); txt(C[1], 0, 80, C[1].length > 8 ? 28 : 34, { col: C[1].includes('✓') ? '#2a7a3a' : KGC.brickD, font: 'Osw' }); pop(); }

// ---------- отмотка 039: семь мостов Эйлера — граф из четырёх берегов и семи мостов закручивается вокруг Тома
function wTunnelKG(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel);
  lay(30, () => scr(() => { ctx.fillStyle = '#1a2a3a'; ctx.fillRect(0, 0, W, H); push(540, 980, 1 + p * 1.4, p * 9);
    const N = [[0, -380], [-360, 0], [360, 0], [0, 380]], E = [[0, 1], [0, 1], [0, 2], [0, 2], [3, 1], [3, 1], [1, 2]];
    E.forEach(([a, b], i) => { const [x0, y0] = N[a], [x1, y1] = N[b], bend = (i % 2 ? 1 : -1) * 80; const mx = (x0 + x1) / 2 - (y1 - y0) * 0.15 * Math.sign(bend), my = (y0 + y1) / 2 + (x1 - x0) * 0.15 * Math.sign(bend); line([[x0, y0], [mx, my], [x1, y1]], { w: 14, col: i % 2 ? KGC.amberL : '#e8e0d0', pass2: false }); });
    N.forEach(([x, y], i) => { ell(x, y, 60, 60, { wash: [KGC.brick, KGC.copper, KGC.stone, KGC.amber][i], washA: 1, w: 4, col: KGC.ink }); });
    txt('7', 0, 0, 160, { col: '#ffffff', font: 'Osw', a: 0.8 }); pop();
    const r = rng(hsh(FRAME, 39010)); for (let i = 0; i < 30; i++) { const a = r() * 6.283 + p * 5, d = (1 - p) * (200 + r() * 800); rect(540 + Math.cos(a) * d, 980 + Math.sin(a) * d, 34, 16, { wash: KGC.brick, washA: 0.9, w: 1, col: KGC.ink, rot: a }); } }));
  lay(1, () => cat());
  scr(() => { if (p > 0.8) { const k = (p - 0.8) / 0.2; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#c8b8a0'; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
}
WORLD.tunnel = wTunnelKG;
DIR.tunnel = { outfit: 'hoodieKG', light: { side: 1, rim: '#ffc870' }, grade: ['#1a2a3a', 0.1], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.7, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), r = 6.283 * sm(clamp(p / 0.7)), sc = 0.95 + 0.06 * sm(clamp(p / 0.7));
    return Object.assign(b, { x: 540 - Math.sin(r) * 260 * sc, y: 1000 + Math.cos(r) * 260 * sc, s: sc, rot: r, look: [0, -0.4], hand: [170, -340], tailUp: true, watchInHand: true, glow: 0.6, spin: p * 6 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 1.0, 540, 930, 0.1], [S1.tunnel, 540, 900, 0.22]] };
