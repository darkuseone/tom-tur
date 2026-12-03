/* 041 Токио — общие детали: палитра (индиго, киноварь, тушь, неон), дома-матия, замок Эдо, пагода, тории, фонари, сакура, Фудзи,
   Токийская башня/Скайтри, синкансэн, глобус по смыслу, сквозная нить — «СЧЁТ УДАРОВ» (три пустых знака огня, заполняются по ударам),
   отмотка — бумажный зонт-вагаса: Том крутится под зонтом, вихрь лепестков сакуры. */
const TKC = { ink: '#14100e', indigo: '#24305a', indigoL: '#4a5a9a', cin: '#d0342a', cinD: '#8a1a14', gold: '#e8b838', paper: '#f2e8d4', wood: '#6a4426', woodD: '#3a2412', roof: '#2e2a2a', tile: '#4a4648',
  sakura: '#f6b8c8', sakuraD: '#d880a0', pine: '#2a5a3a', sea: '#3a6a9a', fire: '#ff7a24', ash: '#6a6460', neonP: '#ff3a9a', neonC: '#2ae0f0', concrete: '#a8a8a2' };
const TKG = { tokyo: [139.69, 35.69], kyoto: [135.77, 35.01], jakarta: [106.85, -6.2], dhaka: [90.41, 23.81] };

// ---------- дом-матия: деревянный фасад, решётки, черепичная крыша, фонарь, занавес-норэн
function machiya(x, base, w, h, t, o = {}) { const burn = o.burn || 0, wc = lerpC(TKC.wood, '#2a1e18', burn);
  rect(x, base - h, w, h, { wash: wc, washA: 1, w: 2, col: TKC.ink }); for (let q = 0; q < Math.floor(w / 14); q++) pencil([[x + 6 + q * 14, base - h + 40], [x + 6 + q * 14, base - 20]], { w: 2, col: lerpC(TKC.woodD, '#140c08', burn), pass2: false });
  poly([[x - 20, base - h], [x + w / 2, base - h - 50], [x + w + 20, base - h]], { wash: burn > 0.5 ? '#2a2420' : TKC.roof, washA: 1, w: 2, col: TKC.ink }); for (let q = 0; q < 6; q++) pencil([[x - 14 + q * (w + 28) / 6, base - h - 2], [x + w / 2, base - h - 46]], { w: 1, col: TKC.tile, a: 0.6, pass2: false });
  rect(x - 10, base - h * 0.55, w + 20, 14, { wash: burn > 0.5 ? '#2a2420' : TKC.roof, washA: 1, w: 1.4, col: TKC.ink });
  if (!burn && o.noren !== false) { rect(x + w * 0.2, base - h * 0.5, w * 0.6, h * 0.22, { wash: o.noren || TKC.indigo, washA: 1, w: 1.4, col: TKC.ink }); pencil([[x + w * 0.5, base - h * 0.5], [x + w * 0.5, base - h * 0.28]], { w: 2, col: TKC.paper, pass2: false }); }
  if (!burn && o.lantern) { ell(x + w - 10, base - h * 0.4, 14, 20, { wash: TKC.cin, washA: 1, w: 1.4, col: TKC.ink }); glow(x + w - 10, base - h * 0.4, 30, 'rgba(255,120,60,1)', 0.25); } }
// ---------- главная башня замка Эдо (белые стены, тёмные ярусы крыш)
function edoKeep(x, base, s, t, o = {}) { push(x, base, s); rect(-300, -160, 600, 160, { wash: '#8a8a84', washA: 1, w: 2, col: TKC.ink }); for (let q = 0; q < 6; q++) pencil([[-300, -140 + q * 26], [300, -140 + q * 26]], { w: 1.4, col: '#6a6a64', pass2: false });
  if (o.gone) { pop(); return; } const tiers = [[260, 120], [210, 110], [160, 100], [120, 90], [80, 80]]; let y = -160;
  tiers.forEach(([w, h], i) => { const burn = o.burn || 0; rect(-w / 2, y - h, w, h, { wash: lerpC('#f4f0e6', '#3a2a24', burn), washA: 1, w: 2, col: TKC.ink }); for (let q = 0; q < 3; q++) rect(-w / 2 + 16 + q * (w - 32) / 3, y - h + 30, 20, 26, { wash: '#2a2a2a', washA: 1, line: false });
    poly([[-w / 2 - 40, y - h + 10], [-w / 2 + 10, y - h - 24], [w / 2 - 10, y - h - 24], [w / 2 + 40, y - h + 10]], { wash: lerpC('#2e3a3a', '#1a1a1a', burn), washA: 1, w: 2, col: TKC.ink }); y -= h + 24; });
  ell(-30, y + 4, 14, 10, { wash: TKC.gold, washA: 1, w: 1.2, col: TKC.ink }); ell(30, y + 4, 14, 10, { wash: TKC.gold, washA: 1, w: 1.2, col: TKC.ink }); pop(); }
function pagoda(x, base, s, t) { push(x, base, s); for (let i = 0; i < 5; i++) { const w = 180 - i * 26, y = -i * 110; rect(-w * 0.35, y - 80, w * 0.7, 80, { wash: TKC.cin, washA: 1, w: 1.6, col: TKC.ink }); poly([[-w / 2 - 20, y - 80], [-w / 2 + 10, y - 110], [w / 2 - 10, y - 110], [w / 2 + 20, y - 80]], { wash: TKC.roof, washA: 1, w: 1.6, col: TKC.ink }); } pencil([[0, -550], [0, -700]], { w: 6, col: TKC.gold, pass2: false }); pop(); }
function torii(x, base, s) { push(x, base, s); for (const d of [-90, 90]) rect(d - 12, -300, 24, 300, { wash: TKC.cin, washA: 1, w: 2, col: TKC.ink }); rect(-130, -300, 260, 24, { wash: TKC.cin, washA: 1, w: 2, col: TKC.ink }); blob([[-160, -330], [-130, -350], [130, -350], [160, -330], [130, -324], [-130, -324]], { wash: '#1a1a1a', washA: 1, w: 2, col: TKC.ink }); pop(); }
function fuji(x, base, s, t) { push(x, base, s); poly([[-500, 0], [-80, -420], [80, -420], [500, 0]], { wash: '#5a6a9a', washA: 1, w: 2, col: TKC.ink }); poly([[-80, -420], [80, -420], [150, -330], [90, -350], [40, -310], [-20, -350], [-90, -320], [-150, -330]], { wash: '#f4f4f8', washA: 1, w: 1.4, col: TKC.ink }); pop(); }
function sakuraTree(x, base, s, t, k = 0) { push(x, base, s); line([[0, 0], [10, -160], [-20, -280]], { w: 22, col: '#4a2e22', pass2: false }); line([[6, -180], [80, -260]], { w: 12, col: '#4a2e22', pass2: false }); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.283; ell(-10 + Math.cos(a) * 110, -300 + Math.sin(a) * 70, 70, 50, { wash: q % 2 ? TKC.sakura : '#fad0dc', washA: 1, w: 1, col: TKC.sakuraD }); } pop(); }
function lantern(x, y, s, t, col = TKC.cin) { push(x, y + Math.sin(t * 2 + x) * 3, s); pencil([[0, -40], [0, -20]], { w: 2, col: '#2a2a2a', pass2: false }); ell(0, 10, 26, 34, { wash: col, washA: 1, w: 1.6, col: TKC.ink }); for (let q = 0; q < 3; q++) pencil([[-24, -4 + q * 14], [24, -4 + q * 14]], { w: 1, col: TKC.cinD, pass2: false }); glow(0, 10, 50, 'rgba(255,140,80,1)', 0.25); pop(); }
function tokyoTower(x, base, s, t) { push(x, base, s); for (const d of [-1, 1]) line([[d * 160, 0], [d * 70, -300], [d * 20, -620], [d * 6, -820]], { w: 10, col: '#e84a2a', pass2: false }); for (let q = 0; q < 10; q++) { const y = -40 - q * 78, w = lerp(150, 10, q / 10); pencil([[-w, y], [w, y]], { w: 4, col: q % 2 ? '#f4f4f0' : '#e84a2a', pass2: false }); } rect(-80, -330, 160, 40, { wash: '#f4f4f0', washA: 1, w: 1.6, col: TKC.ink }); pencil([[0, -820], [0, -900]], { w: 4, col: '#e84a2a', pass2: false }); pop(); }
function shinkansen(x, y, s, t, o = {}) { push(x, y, s, 0, o.flip || 1); blob([[-600, 0], [-600, -110], [200, -110], [330, -80], [420, -20], [420, 0]], { wash: '#f4f4f0', washA: 1, w: 2.4, col: TKC.ink }); rect(-600, -46, 1000, 18, { wash: '#2a4a9a', washA: 1, line: false }); blob([[230, -100], [320, -76], [300, -60], [220, -70]], { wash: '#2a3a4a', washA: 1, w: 1.4, col: TKC.ink }); for (let q = 0; q < 10; q++) rect(-580 + q * 76, -96, 50, 34, { wash: '#4a6a8a', washA: 1, w: 1, col: TKC.ink }); pop(); }

// ---------- глобус по смыслу: Япония, путь «Киото → Эдо 1868» и метки «Джакарта · Дакка» (кто обогнал)
const TK_BAY = [[139.77, 35.66], [139.95, 35.69], [140.1, 35.6], [139.97, 35.36], [139.85, 35.24], [139.74, 35.14], [139.66, 35.29], [139.64, 35.45], [139.74, 35.56]];
function tkDetail(pr, R, t) { GLOBE.fill(pr(TK_BAY), '#3a6aa8'); }
function tkExtra(pr, R, t) { if (R > 2500) return; const a = clamp((t - 0.15) / 0.3), [kx, ky] = pr([TKG.kyoto])[0], [tx, ty] = pr([TKG.tokyo])[0];
  pencil([[kx, ky], [lerp(kx, tx, a), lerp(ky, ty, a)]], { w: 6, col: TKC.gold, pass2: false, gap: true }); if (a > 0.6) { push(tx + 10, ty + 50, a); for (let q = 0; q < 3; q++) { const fl = Math.sin(t * 12 + q) * 4; poly([[-14 + q * 14, 0], [-7 + q * 14, -26 - fl], [q * 14, 0]], { wash: q % 2 ? TKC.fire : '#ffd24a', washA: 1, line: false }); } pop(); } }
const TK_GLOBE = { lon: TKG.tokyo[0], lat: TKG.tokyo[1], label: 'ТОКИО', fromLon: 60, fromLat: 30, Rend: 26000, detail: tkDetail, extra: tkExtra };

// ---------- сквозная нить: «СЧЁТ УДАРОВ» — три знака огня; горят после каждого удара, рядом силуэт города (низкий → высокий)
const HITS = { edo: [0, 1], fire: [1, 1], capital: [1, 2], quake: [2, 2], bombs: [3, 2], answer: [3, 3], today: [3, 4] };
function hitBadge(t, name) { const H = HITS[name]; if (!H || t < S0[name] + 0.2) return; const k = popK(t, S0[name] + 0.2, 0.3);
  push(860, 760, 0.8 * k, 0); rect(-130, -100, 260, 200, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: TKC.gold }); txt('УДАРОВ', 0, -72, 24, { col: TKC.paper, font: 'Osw' });
  for (let q = 0; q < 3; q++) { const on = q < H[0]; push(-70 + q * 70, -20, 1); poly([[-18, 20], [0, -30], [18, 20]], { wash: on ? TKC.fire : '#3a3a3a', washA: 1, w: 1.6, col: on ? '#ffd24a' : '#5a5a5a' }); pop(); }
  for (let q = 0; q < 6; q++) { const h = 14 + H[1] * 10 * (0.6 + (q % 3) * 0.3); rect(-100 + q * 34, 80 - h, 28, h, { wash: TKC.indigoL, washA: 1, w: 1, col: TKC.ink }); } txt('ГОРОД', 0, 94, 18, { col: TKC.paper, font: 'Osw' }); pop(); }

// ---------- отмотка 041: бумажный зонт-вагаса — Том крутится под зонтом, вихрь лепестков, вспышка в эпоху Эдо
function wTunnelTK(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel);
  lay(30, () => scr(() => { const g = ctx.createRadialGradient(540, 980, 40, 540, 980, 1300); g.addColorStop(0, '#f8e8d0'); g.addColorStop(0.6, TKC.indigoL); g.addColorStop(1, TKC.indigo); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    push(540, 980, 1.2 + p * 2.6, p * 10); for (let q = 0; q < 16; q++) { const a0 = q / 16 * 6.283, a1 = (q + 1) / 16 * 6.283; poly([[0, 0], [Math.cos(a0) * 420, Math.sin(a0) * 420], [Math.cos(a1) * 420, Math.sin(a1) * 420]], { wash: q % 2 ? TKC.cin : TKC.paper, washA: 1, w: 1.2, col: TKC.cinD }); }
    pencil(ellPts(0, 0, 420, 420, 0, 0, 64), { w: 8, col: TKC.cinD, pass2: false, gap: false }); ell(0, 0, 40, 40, { wash: TKC.woodD, washA: 1, w: 2, col: TKC.ink }); pop();
    const r = rng(hsh(FRAME, 41000)); for (let i = 0; i < 70; i++) { const a = r() * 6.283 + p * 6, d = (1 - p * 0.5) * (200 + r() * 800); push(540 + Math.cos(a) * d, 980 + Math.sin(a) * d, 1, a); ell(0, 0, 12, 7, { wash: TKC.sakura, washA: 0.95, line: false }); pop(); } }));
  lay(1, () => cat());
  scr(() => { if (p > 0.8) { const k = (p - 0.8) / 0.2; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = TKC.paper; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
}
WORLD.tunnel = wTunnelTK;
DIR.tunnel = { outfit: 'hoodieTK', light: { side: 1, rim: '#ffc8d8' }, grade: ['#1a2040', 0.1], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.7, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), r = 6.283 * sm(clamp(p / 0.7)), sc = 0.95 + 0.06 * sm(clamp(p / 0.7));
    return Object.assign(b, { x: 540 - Math.sin(r) * 260 * sc, y: 1000 + Math.cos(r) * 260 * sc, s: sc, rot: r, look: [0, -0.4], hand: [170, -340], tailUp: true, watchInHand: true, glow: 0.6, spin: p * 6 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 1.0, 540, 930, 0.1], [S1.tunnel, 540, 900, 0.22]] };
