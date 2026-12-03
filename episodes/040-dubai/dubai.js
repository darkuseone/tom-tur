/* 040 Дубай — общие детали: палитра (песок, жемчуг, бирюза залива, ночное золото, стекло), доу под латинским парусом, дома с ветряными
   башнями-барджилями, Бурдж-Халифа, стеклянные башни, Бурдж-аль-Араб, пальмы, верблюды, раковина с жемчугом, глобус (торговые пути),
   сквозная нить — парус-бейдж «НА ЧЁМ ЖИВЁТ ДУБАЙ», отмотка — песочные часы (Том переворачивает, провал в песок). */
const DBC = { ink: '#16100c', sand: '#e8c890', sandD: '#c89a5a', sandL: '#f8e4b8', coral: '#e8d8b8', coralD: '#b8a480', gulf: '#2ab0b8', gulfD: '#0e6a7a', gulfL: '#8ae0e0',
  pearl: '#f4f0f4', gold: '#f2c040', goldD: '#a87a1a', glass: '#7ab8e0', glassD: '#2a5a8a', night: '#141a3a', wood: '#8a5a32', woodD: '#4a2e18', sail: '#f0e6d0', red: '#c8282a', green: '#2a8a4a' };
const DBG = { dubai: [55.27, 25.2], mumbai: [72.88, 19.08], basra: [47.8, 30.5], zanzibar: [39.2, -6.16], bandar: [56.27, 27.18], kuwait: [47.98, 29.37], abudhabi: [54.37, 24.45] };

function waterD(y0, t, o = {}) { rect(-900, y0, 2900, 1500, { wash: o.col || DBC.gulf, washA: 1, line: false }); for (let i = 0; i < 16; i++) { const pts = []; for (let x = -900; x <= 2000; x += 60) pts.push([x, y0 + 16 + i * 28 + Math.sin(x * 0.012 + t * 1.6 + i) * 4]); pencil(pts, { w: 2, col: i % 3 ? (o.d || DBC.gulfD) : (o.l || DBC.gulfL), a: 0.6, pass2: false, gap: false }); } }
// ---------- доу: деревянный корпус, латинский парус, команда
function dhow(x, y, s, t, o = {}) { push(x, y + Math.sin(t * 1.8 + (o.seed || 0)) * 4, s, Math.sin(t * 1.3 + (o.seed || 0)) * 0.02, o.flip || 1);
  blob([[-260, -40], [-200, 20], [220, 20], [300, -70], [250, -50], [-240, -60]], { wash: DBC.wood, washA: 1, w: 2.4, col: DBC.ink }); for (let q = 0; q < 3; q++) pencil([[-230, -30 + q * 16], [260, -46 + q * 16]], { w: 1.4, col: DBC.woodD, pass2: false });
  pencil([[0, -50], [0, -380]], { w: 8, col: DBC.woodD, pass2: false }); pencil([[-220, -120], [180, -420]], { w: 6, col: DBC.woodD, pass2: false });
  if (o.sail !== false) poly([[-210, -126], [176, -414], [120, -80]], { wash: DBC.sail, washA: 1, w: 2, col: DBC.ink });
  for (let q = 0; q < (o.crew ?? 3); q++) human(-160 + q * 110, -40, 0.42, t, { body: ['#f4f0e8', '#c8a070', '#e8e0d0'][q % 3], hat: 'turban', hatCol: '#f4f0e8', legs: '#6a4a2a', armR: q === 1 ? 'up' : 'hold', seed: 40000 + (o.seed || 0) * 10 + q, face: 'calm' });
  pop(); }
// ---------- дом из коралла с ветряной башней-барджилем
function barjeel(x, base, w, h, t, o = {}) { rect(x, base - h, w, h, { wash: o.col || DBC.coral, washA: 1, w: 2, col: DBC.ink }); for (let q = 0; q < 3; q++) rect(x + w * (0.15 + q * 0.28), base - h * 0.6, w * 0.14, h * 0.3, { wash: '#6a4a2a', washA: 1, w: 1.2, col: DBC.ink });
  rect(x + w * 0.4, base - h * 0.28, w * 0.2, h * 0.28, { wash: DBC.woodD, washA: 1, w: 1.4, col: DBC.ink }); for (let q = 0; q < Math.floor(w / 24); q++) rect(x + 4 + q * 24, base - h - 14, 14, 14, { wash: o.col || DBC.coral, washA: 1, w: 1, col: DBC.ink });
  if (o.tower !== false) { const tx = x + w * 0.6, tw = w * 0.32; rect(tx, base - h - 170, tw, 170, { wash: o.col || DBC.coral, washA: 1, w: 2, col: DBC.ink }); for (let q = 0; q < 3; q++) rect(tx + 6 + q * (tw - 12) / 3, base - h - 160, (tw - 12) / 3 - 4, 100, { wash: '#4a3a2a', washA: 1, w: 1, col: DBC.ink }); rect(tx - 6, base - h - 180, tw + 12, 14, { wash: DBC.coralD, washA: 1, w: 1.4, col: DBC.ink }); } }
// ---------- Бурдж-Халифа: ступенчатая башня-игла
function burj(x, base, s, t, o = {}) { push(x, base, s); const tiers = [[180, 260], [150, 240], [120, 220], [96, 200], [74, 180], [56, 160], [40, 140], [28, 120]]; let y = 0;
  tiers.forEach(([w, h], i) => { rect(-w / 2 + (i % 2 ? 8 : -8), y - h, w, h, { wash: i % 2 ? DBC.glass : '#a8d0ec', washA: 1, w: 1.6, col: DBC.ink }); for (let q = 0; q < h / 30; q++) pencil([[-w / 2 + 6, y - 20 - q * 30], [w / 2 - 6, y - 20 - q * 30]], { w: 1, col: DBC.glassD, a: 0.5, pass2: false }); if (o.night) windows(-w / 2 + 6, y - h + 10, w - 12, h - 20, 3, Math.floor(h / 30), 40010 + i, 0.5, '#ffe0a0', '#2a3a5a', 1); y -= h; });
  pencil([[0, y], [0, y - 260]], { w: 6, col: '#c8d8e8', pass2: false }); if (o.night) { ell(0, y - 260, 8, 8, { wash: '#ff4a4a', washA: 1, line: false }); glow(0, y - 260, 30, 'rgba(255,80,80,1)', 0.4); } pop(); }
function towerD(x, base, w, h, col, t, o = {}) { rect(x, base - h, w, h, { wash: col, washA: 1, w: 2, col: DBC.ink }); windows(x + 10, base - h + 20, w - 20, h - 40, Math.max(2, Math.round(w / 40)), Math.floor(h / 36), 40020 + Math.round(x), o.night ? 0.6 : 0.15, o.night ? '#ffe0a0' : '#c8e8f8', o.night ? '#2a3a5a' : '#5a8ab0', 1);
  if (o.top) poly([[x, base - h], [x + w / 2, base - h - o.top], [x + w, base - h]], { wash: col, washA: 1, w: 2, col: DBC.ink }); }
function sailHotel(x, base, s, t, o = {}) { push(x, base, s); line([[-60, 0], [-40, -400], [40, -640]], { w: 14, col: '#e8e8ec', pass2: false }); blob([[-40, 0], [-30, -380], [40, -630], [120, -400], [140, 0]], { wash: o.night ? '#6a8ad8' : '#f4f4f8', washA: 1, w: 2, col: DBC.ink }); for (let q = 0; q < 8; q++) pencil([[-30 + q * 4, -40 - q * 70], [120 - q * 8, -40 - q * 70]], { w: 1.2, col: '#a8b0c0', pass2: false }); ell(110, -360, 40, 12, { wash: '#e8e8ec', washA: 1, w: 1.4, col: DBC.ink }); pop(); }
function palmD(x, base, h, t, k = 0) { const sw = Math.sin(t * 0.9 + k) * 8; line([[x, base], [x + 10, base - h * 0.5], [x + sw, base - h]], { w: 12, col: '#7a5a3a', pass2: false }); for (let q = 0; q < 7; q++) { const a = q / 7 * 6.283; line([[x + sw, base - h], [x + sw + Math.cos(a) * 100, base - h + Math.sin(a) * 34 + 30]], { w: 9, col: '#2a7a3a', pass2: false }); } }
function camel(x, y, s, t, o = {}) { push(x, y, s, 0, o.flip || 1); const st = Math.sin(t * 4 + x) * (o.walk ? 10 : 0);
  blob([[-80, -80], [-60, -150], [-20, -170], [10, -130], [40, -160], [70, -130], [90, -80]], { wash: '#c8945a', washA: 1, w: 2, col: DBC.ink }); line([[80, -100], [120, -170], [150, -180]], { w: 18, col: '#c8945a', pass2: false }); ell(160, -184, 22, 14, { wash: '#c8945a', washA: 1, w: 1.6, col: DBC.ink });
  for (const [lx, ph] of [[-60, 0], [-40, 1], [50, 1], [70, 0]]) pencil([[lx, -80], [lx + (ph ? st : -st), 0]], { w: 9, col: '#a87a4a', pass2: false }); pop(); }
function oyster(x, y, s, t, open = 0) { push(x, y, s); blob([[-60, 0], [-50, -20], [0, -30], [50, -20], [60, 0], [0, 10]], { wash: '#8a8a80', washA: 1, w: 2, col: DBC.ink }); push(0, -10, 1, -open * 0.8); blob([[-60, 0], [-50, -24], [0, -40], [50, -24], [60, 0]], { wash: '#a8a89a', washA: 1, w: 2, col: DBC.ink }); pop();
  if (open > 0.2) { ell(0, -16, 16, 16, { wash: DBC.pearl, washA: 1, w: 1.6, col: '#a8a0b0' }); ell(-5, -21, 5, 5, { wash: '#ffffff', washA: 1, line: false }); glow(0, -16, 40, 'rgba(255,250,255,1)', 0.3 * open); } pop(); }

// ---------- глобус по смыслу: Персидский залив, Дубай в узле торговых путей (Индия, Басра, Занзибар, Иран)
const GULF = [[48, 30], [50, 29.5], [51.5, 27.5], [53, 26.5], [55.5, 25.6], [56.4, 26.4], [57.5, 25.5], [58.5, 23.5], [60, 22], [61, 25], [57, 26.8], [54, 27.3], [51, 28.5], [49.5, 30]];
function dbDetail(pr, R, t) { GLOBE.fill(pr(GULF), '#2a8ab0'); }
function dbExtra(pr, R, t) { if (R > 2500) return; const a = clamp((t - 0.15) / 0.3), [dx, dy] = pr([DBG.dubai])[0];
  [DBG.mumbai, DBG.basra, DBG.zanzibar, DBG.bandar].forEach((p, i) => { const [x, y] = pr([p])[0], k = clamp(a * 1.4 - i * 0.12); if (k <= 0) return; pencil([[dx, dy], [lerp(dx, x, k), lerp(dy, y, k)]], { w: 5, col: DBC.gold, a: 0.95, pass2: false, gap: true }); ell(lerp(dx, x, k), lerp(dy, y, k), 8, 8, { wash: DBC.gold, washA: 1, line: false }); }); }
const DB_GLOBE = { lon: DBG.dubai[0], lat: DBG.dubai[1], label: 'ДУБАЙ', fromLon: 10, fromLat: 40, Rend: 26000, detail: dbDetail, extra: dbExtra };

// ---------- сквозная нить: парус-бейдж «НА ЧЁМ ЖИВЁТ ДУБАЙ»
const LIVE = { clan: ['РЫБА', '#2a8ab0'], pearl: ['ЖЕМЧУГ', '#a8a0c0'], crash: ['НИЧЕГО', '#8a6a4a'], creek: ['ПОРТ', '#2a8a4a'], oil: ['НЕФТЬ?', '#3a3a3a'], answer: ['ТОРГОВЛЯ ✓', '#2a8a4a'], burj: ['ДОЛГИ', '#c8282a'], today: ['ВСЁ СРАЗУ', '#c8961a'] };
function liveBadge(t, name) { const B = LIVE[name]; if (!B || t < S0[name] + 0.2) return; const k = popK(t, S0[name] + 0.2, 0.3);
  push(860, 760, 0.8 * k, Math.sin(t * 1.5) * 0.04); pencil([[0, 120], [0, -110]], { w: 6, col: DBC.woodD, pass2: false }); poly([[-100, 60], [90, -110], [70, 80]], { wash: DBC.sail, washA: 1, w: 3, col: DBC.ink }); poly([[-100, 60], [90, -110], [70, 80]], { wash: B[1], washA: 0.25, line: false });
  push(0, 150, 1); rect(-150, -46, 300, 92, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: DBC.gold }); txt('ЖИВЁТ НА:', 0, -16, 24, { col: '#f4e8d0', font: 'Osw' }); txt(B[0], 0, 20, B[0].length > 9 ? 28 : 34, { col: DBC.gold, font: 'Osw' }); pop(); pop(); }

// ---------- отмотка 040: песочные часы — Том переворачивает их, кадр «проваливается» в струю песка
function wTunnelDB(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel);
  lay(30, () => scr(() => { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2a5a'); g.addColorStop(1, '#c87a3a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    push(540, 980, 0.9 + p * p * 3, sm(clamp(p / 0.5)) * Math.PI); poly([[-200, -360], [200, -360], [20, 0], [200, 360], [-200, 360], [-20, 0]], { wash: '#d8eef8', washA: 0.5, w: 6, col: DBC.goldD }); rect(-240, -390, 480, 34, { wash: DBC.wood, washA: 1, w: 3, col: DBC.ink }); rect(-240, 356, 480, 34, { wash: DBC.wood, washA: 1, w: 3, col: DBC.ink });
    const fill = clamp(p * 1.4); poly([[-200 + 180 * fill, -360 + 360 * fill], [200 - 180 * fill, -360 + 360 * fill], [20, 0], [-20, 0]], { wash: DBC.sand, washA: 1, line: false }); poly([[-200, 360], [200, 360], [200 - 180 * (1 - fill), 360 - 300 * fill], [-200 + 180 * (1 - fill), 360 - 300 * fill]], { wash: DBC.sand, washA: 1, line: false }); pop();
    const r = rng(hsh(FRAME, 40030)); for (let i = 0; i < 60; i++) { const a = r() * 6.283 + p * 4, d = (1 - p * 0.6) * (150 + r() * 800); ell(540 + Math.cos(a) * d, 980 + Math.sin(a) * d, 4, 4, { wash: DBC.sandL, washA: 0.8, line: false }); } }));
  lay(1, () => cat());
  scr(() => { if (p > 0.78) { const k = (p - 0.78) / 0.22; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = DBC.sand; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
}
WORLD.tunnel = wTunnelDB;
DIR.tunnel = { outfit: 'hoodieDB', light: { side: 1, rim: '#ffd890' }, grade: ['#3a2a1a', 0.1], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.7, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), r = 6.283 * sm(clamp(p / 0.7)), sc = 0.95 + 0.06 * sm(clamp(p / 0.7));
    return Object.assign(b, { x: 540 - Math.sin(r) * 260 * sc, y: 1000 + Math.cos(r) * 260 * sc, s: sc, rot: r, look: [0, -0.4], hand: [170, -340], tailUp: true, watchInHand: true, glow: 0.6, spin: p * 6 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 1.0, 540, 930, 0.1], [S1.tunnel, 540, 900, 0.22]] };
function sandGround(y, t, o = {}) { rect(-900, y, 2900, 1400, { wash: o.col || DBC.sand, washA: 1, w: 2, col: DBC.ink }); const r = rng(40200 + (o.seed || 0));
  for (let i = 0; i < 70; i++) { ctx.fillStyle = i % 2 ? 'rgba(160,110,50,0.3)' : 'rgba(255,245,215,0.4)'; ctx.fillRect(r() * 2800 - 800, y + 20 + r() * 900, 8 + r() * 14, 3); }
  for (let i = 0; i < 7; i++) pencil([[-700 + i * 380, y + 60 + (i % 3) * 70], [-500 + i * 380, y + 50 + (i % 3) * 70]], { w: 2, col: DBC.sandD, a: 0.7, pass2: false }); }
