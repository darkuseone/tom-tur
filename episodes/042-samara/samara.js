/* 042 Самара — общие детали города: палитра «сталинский ампир + Волга», глобус по смыслу (Москва → Самара, Самарская Лука),
   штурвал гермодвери, струг, пароход, дым, паровоз, бейдж-нить «ГЕРМОДВЕРЬ» (статус города в каждой эпохе), отмотка — штурвал бункера. */
const SMC = { ink: '#1c120a', bronze: '#8a6a3a', bronzeD: '#4a3418', bronzeL: '#d6ac6a', lamp: '#2f7a46', lampD: '#174a2a', lampL: '#86e0a4',
  bordo: '#7a1a24', bordoL: '#b23a3a', steel: '#3a5a7a', steelD: '#1e3048', steelL: '#7e9ebc', volga: '#2e6a96', volgaD: '#123250', volgaL: '#86bede',
  paper: '#f2e6c8', wood: '#8a5a32', woodD: '#4a2e16', woodL: '#c48e52', snow: '#eef2f6', brick: '#a04a32', brickD: '#5a2418', gold: '#eab840',
  concrete: '#8c8a82', concreteD: '#4a4a46', concreteL: '#c4c0b4', red: '#c8281e', green: '#4a7a3a', greenD: '#24401e', sand: '#d8b880', cloth: '#2c5c3c', yellow: '#e8c050' };

// ---------- глобус по смыслу: старт над Москвой, пунктир Москва → Самара, наезд в Самарскую Луку (Волга + река Самара)
const SM_VOLGA = [[48.35, 54.35], [48.75, 53.95], [49.2, 53.62], [49.45, 53.5], [49.75, 53.43], [50.0, 53.33], [50.13, 53.2], [50.02, 53.08], [49.78, 53.02], [49.45, 53.03], [49.05, 53.1], [48.6, 53.16], [48.42, 52.95], [48.1, 52.55]];
const SM_SAMR = [[52.2, 52.8], [51.6, 52.95], [51.0, 53.05], [50.55, 53.12], [50.13, 53.19]];
const SM_ZHIG = [[49.35, 53.42], [49.75, 53.36], [49.98, 53.27], [49.9, 53.15], [49.55, 53.12], [49.2, 53.18], [49.1, 53.3]];
function smDetail(pr, R, t) {
  GLOBE.fill(pr(SM_ZHIG), '#5a8a3a', 0.9);
  const v = pr(SM_VOLGA); pencil(v, { w: 34, col: '#2a6aa8', pass2: false, gap: false }); pencil(v, { w: 12, col: '#7ab8e8', a: 0.7, pass2: false, gap: false });
  pencil(pr(SM_SAMR), { w: 16, col: '#2a6aa8', pass2: false, gap: false });
  const [sx, sy] = pr([[50.15, 53.2]])[0]; for (let q = 0; q < 26; q++) { const r = rng(42000 + q); ctx.fillStyle = 'rgba(250,230,190,0.85)'; ctx.fillRect(sx - 40 + r() * 110, sy - 70 + r() * 110, 6, 6); }
  const [tx, ty] = pr([[49.42, 53.52]])[0]; ell(tx, ty, 8, 8, { wash: '#f2e6c8', washA: 1, line: false });
}
function smExtra(pr, R, t) { if (R > 2500) return; const a = clamp((t - 0.12) / 0.4), [mx, my] = pr([[37.62, 55.75]])[0], [sx, sy] = pr([[50.15, 53.2]])[0];
  ell(mx, my, 12, 12, { wash: '#c8281e', washA: 1, w: 2, col: '#160f0a' }); if (a < 0.9) { push(mx - 20, my - 40, 1); ctx.save(); ctx.font = '600 34px Osw'; const w = ctx.measureText('МОСКВА').width + 20; ctx.fillStyle = 'rgba(16,10,8,0.85)'; ctx.fillRect(-w, -22, w, 44); ctx.restore(); txt('МОСКВА', -w / 2, 0, 34, { col: '#f2e6c8', font: 'Osw' }); pop(); }
  pencil([[mx, my], [lerp(mx, sx, a), lerp(my, sy, a)]], { w: 6, col: SMC.gold, pass2: false, gap: true }); }
const SM_GLOBE = { lon: 50.15, lat: 53.2, label: 'САМАРА', fromLon: 34, fromLat: 52, Rend: 22000, detail: smDetail, extra: smExtra };

// ---------- штурвал гермодвери (нить выпуска)
function hatchWheel(x, y, r, rot, o = {}) { const c = o.col || SMC.bronze, cL = o.colL || SMC.bronzeL, cD = o.colD || SMC.bronzeD, L = SMC.ink;
  push(x, y, 1, rot);
  shape(ellPts(0, 0, r, r, 0, 0, 40).concat(ellPts(0, 0, r * 0.8, r * 0.8, 0, 0, 40).reverse()), { wash: c, washA: 1, w: Math.max(1.4, r * 0.03), col: L });
  pencil(ellPts(0, 0, r * 0.9, r * 0.9, 0, 0, 40), { w: Math.max(1, r * 0.05), col: cL, a: 0.6, pass2: false, gap: false });
  for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; shape([[Math.cos(a - 0.12) * r * 0.16, Math.sin(a - 0.12) * r * 0.16], [Math.cos(a - 0.05) * r * 0.82, Math.sin(a - 0.05) * r * 0.82], [Math.cos(a + 0.05) * r * 0.82, Math.sin(a + 0.05) * r * 0.82], [Math.cos(a + 0.12) * r * 0.16, Math.sin(a + 0.12) * r * 0.16]], { wash: q % 2 ? c : cD, washA: 1, w: Math.max(1, r * 0.02), col: L });
    ell(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9, r * 0.07, r * 0.07, { wash: cL, washA: 1, w: 1, col: L }); }
  ell(0, 0, r * 0.2, r * 0.2, { wash: cD, washA: 1, w: Math.max(1.4, r * 0.03), col: L }); ell(-r * 0.05, -r * 0.05, r * 0.07, r * 0.07, { wash: cL, washA: 1, line: false });
  pop(); }

// ---------- дым / пар (клубы)
function smoke(x, y, t, n, col, a, seed, o = {}) { const r = rng(seed); for (let i = 0; i < n; i++) { const ph = (t * (o.sp || 0.25) + i / n) % 1, s = (o.s0 || 30) + ph * (o.grow || 120);
  ell(x + (o.dx || 40) * ph + Math.sin(t + i) * 10 + (r() - 0.5) * 20, y - ph * (o.rise || 300), s, s * 0.8, { wash: col, washA: a * (1 - ph), line: false }); } }

// ---------- струг: длинная лодка, высокая корма, прямой парус, гребцы
function strug(x, y, s, t, o = {}) { const L = SMC.ink, fl = o.flip || 1; push(x, y + Math.sin(t * 1.6 + x * 0.01) * 4, s, Math.sin(t * 1.2 + x) * 0.012, fl);
  blob([[-300, -10], [-330, -70], [-250, -40], [240, -40], [320, -90], [300, -10], [200, 20], [-200, 20]], { wash: o.col || SMC.wood, washA: 1, w: 2.4, col: L });
  for (let q = 0; q < 6; q++) pencil([[-220 + q * 80, -28], [-200 + q * 80, -10]], { w: 2, col: SMC.woodD, pass2: false });
  pencil([[0, -40], [0, -360]], { w: 9, col: SMC.woodD, pass2: false });
  if (o.sail !== false) { const bl = Math.sin(t * 2 + x) * 10; blob([[-130, -340], [130, -340], [140 + bl, -180], [130, -70], [-130, -70], [-140 + bl, -180]], { wash: o.sailCol || '#e8dcc0', washA: 1, w: 2, col: L });
    if (o.mark) { txt(o.mark, 0, -200, 70, { col: SMC.red, font: 'Osw' }); } }
  for (let q = 0; q < (o.crew ?? 5); q++) { const hx = -180 + q * 80, ph = Math.sin(t * 4 + q) * 12; ell(hx, -70, 16, 18, { wash: '#e2b48e', washA: 1, w: 1.4, col: L }); rect(hx - 16, -56, 32, 30, { wash: ['#7a1a24', '#3a5a3a', '#c8a040', '#2a4a7a'][q % 4], washA: 1, w: 1.4, col: L });
    pencil([[hx, -40], [hx - 60 + ph, 40]], { w: 4, col: SMC.woodL, pass2: false }); }
  pop(); }

// ---------- колёсный пароход
function steamer(x, y, s, t, o = {}) { const L = SMC.ink; push(x, y + Math.sin(t * 1.3) * 3, s, 0, o.flip || 1);
  blob([[-360, -40], [340, -40], [400, -10], [360, 20], [-330, 20], [-380, -10]], { wash: '#f2f0e8', washA: 1, w: 2.4, col: L }); rect(-360, -10, 760, 14, { wash: SMC.bordo, washA: 1, line: false });
  rect(-260, -120, 520, 80, { wash: '#e8e2d2', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) rect(-240 + q * 50, -104, 30, 34, { wash: '#ffe2a0', washA: 0.9, w: 1, col: L });
  rect(-180, -180, 300, 60, { wash: '#f2ece0', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) rect(-166 + q * 48, -168, 28, 30, { wash: '#ffe2a0', washA: 0.9, w: 1, col: L });
  pencil(ellPts(60, -40, 90, 70, 0, 3.14, 30), { w: 6, col: SMC.bordo, pass2: false }); for (let q = 0; q < 8; q++) { const a = t * 2 + q / 8 * 3.14; pencil([[60, -40], [60 + Math.cos(a) * 80, -40 - Math.abs(Math.sin(a)) * 64]], { w: 3, col: SMC.bordo, pass2: false }); }
  rect(-30, -330, 44, 150, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); rect(-34, -300, 52, 18, { wash: SMC.red, washA: 1, line: false });
  if (o.name) txt(o.name, -200, -18, 26, { col: SMC.ink, font: 'Osw' });
  pop(); smoke(x - 8 * s, y - 330 * s, t, 7, '#5a5450', 0.6, 42100 + Math.round(x), { s0: 20 * s, grow: 120 * s, rise: 260 * s, dx: -120 * s }); }

// ---------- паровоз ИС/ФД-силуэт (обобщённый) с вагонами
function loco(x, y, s, t, o = {}) { const L = SMC.ink; push(x, y, s, 0, o.flip || 1);
  rect(-260, -220, 380, 150, { wash: '#1e2226', washA: 1, w: 2.4, col: L }); ell(120, -145, 60, 75, { wash: '#2a2e34', washA: 1, w: 2.4, col: L }); ell(150, -145, 26, 34, { wash: SMC.red, washA: 1, w: 1.6, col: L });
  rect(-320, -300, 130, 230, { wash: '#2a2e34', washA: 1, w: 2.4, col: L }); rect(-300, -270, 80, 60, { wash: '#ffd890', washA: 0.85, w: 1.4, col: L });
  rect(40, -300, 40, 80, { wash: '#1e2226', washA: 1, w: 2, col: L }); rect(-340, -80, 500, 20, { wash: SMC.red, washA: 1, w: 1.6, col: L });
  for (let q = 0; q < 4; q++) { const wx = -260 + q * 110; pencil(ellPts(wx, -30, 48, 48, 0, 0, 24), { w: 6, col: '#1a1a1a', pass2: false, gap: false }); ell(wx, -30, 40, 40, { wash: SMC.red, washA: 0.9, line: false }); const a = t * 6 + q; pencil([[wx, -30], [wx + Math.cos(a) * 34, -30 + Math.sin(a) * 34]], { w: 4, col: '#e8e0d0', pass2: false }); }
  pencil([[-260 + Math.cos(t * 6) * 34, -30 + Math.sin(t * 6) * 34], [70 + Math.cos(t * 6) * 34, -30 + Math.sin(t * 6) * 34]], { w: 6, col: '#c8c8c8', pass2: false });
  if (o.star !== false) { push(150, -150, 0.5); poly(Array.from({ length: 10 }, (_, i) => [Math.cos(i * 0.628 - 1.571) * (i % 2 ? 14 : 34), Math.sin(i * 0.628 - 1.571) * (i % 2 ? 14 : 34)]), { wash: '#e8c040', washA: 1, w: 1.4, col: L }); pop(); }
  for (let c = 1; c <= (o.cars ?? 3); c++) { const cx = -340 - c * 420; rect(cx, -250, 400, 200, { wash: o.carCol || '#3a5a3a', washA: 1, w: 2.2, col: L }); for (let q = 0; q < 6; q++) rect(cx + 20 + q * 62, -220, 44, 50, { wash: '#ffd890', washA: 0.85, w: 1, col: L });
    rect(cx - 6, -262, 412, 16, { wash: '#2a2a2a', washA: 1, line: false }); for (const d of [80, 320]) ell(cx + d, -40, 30, 30, { wash: '#1a1a1a', washA: 1, w: 1.4, col: L }); }
  pop(); if (o.smoke !== false) smoke(x + 60 * s * (o.flip || 1), y - 300 * s, t, 8, '#d8d4cc', 0.7, 42200, { s0: 30 * s, grow: 160 * s, rise: 280 * s, dx: -160 * s * (o.flip || 1) }); }

// ---------- табличка-вывеска (жесть/дерево)
function signBoard(x, y, w, h, s1, o = {}) { const L = SMC.ink; push(x, y, 1, o.rot || 0); rect(-w / 2, -h / 2, w, h, { wash: o.bg || SMC.paper, washA: 1, w: 2.4, col: L });
  pencil([[-w / 2 + 8, -h / 2 + 8], [w / 2 - 8, -h / 2 + 8], [w / 2 - 8, h / 2 - 8], [-w / 2 + 8, h / 2 - 8], [-w / 2 + 8, -h / 2 + 8]], { w: 1.6, col: o.frame || SMC.bordo, a: 0.8, pass2: false });
  txt(s1, 0, 2, o.size || h * 0.55, { col: o.col || SMC.ink, font: 'Osw' }); pop(); }

// ---------- сквозная нить: бейдж «ГЕРМОДВЕРЬ» — штурвал + имя города + статус эпохи
const SM_STAT = { fort: ['САМАРА', 'КРЕПОСТЬ'], razin: ['САМАРА', 'ВЗЯТА РАЗИНЫМ'], beer: ['САМАРА', 'ХЛЕБ И ПИВО'], rename: ['КУЙБЫШЕВ', 'ПЕРЕИМЕНОВАН'], evac: ['КУЙБЫШЕВ', 'ПРАВИТЕЛЬСТВО ЗДЕСЬ'],
  symph: ['КУЙБЫШЕВ', 'БОЛЬШОЙ ТЕАТР ЗДЕСЬ'], dig: ['КУЙБЫШЕВ', 'СЕКРЕТНО'], answer: ['КУЙБЫШЕВ', 'ЗАПАСНАЯ СТОЛИЦА'], today: ['САМАРА', 'РАКЕТЫ · МУЗЕЙ'] };
function smBadge(t, name) { const S = SM_STAT[name]; if (!S || t < S0[name] + 0.25 || (typeof SM_MAPON !== 'undefined' && SM_MAPON(t))) return; const k = popK(t, S0[name] + 0.25, 0.3);
  push(812, 742, 0.82 * k, 0); rect(-150, -96, 300, 192, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: SMC.bronzeL });
  hatchWheel(-92, -10, 48, (t - S0[name]) * 1.2 + Object.keys(SM_STAT).indexOf(name), { col: SMC.bronze });
  txt('ГЕРМОДВЕРЬ', 50, -64, 20, { col: SMC.bronzeL, font: 'Osw' }); txt(S[0], 50, -26, S[0].length > 7 ? 30 : 36, { col: SMC.paper, font: 'Osw' });
  const s2 = S[1]; txt(s2, 0, 60, s2.length > 14 ? 22 : 28, { col: name === 'answer' ? '#ff6a4a' : SMC.gold, font: 'Osw' }); pop(); }

// ---------- отмотка 042: штурвал гермодвери — Том крутит его и делает полный оборот вместе с ним; дверь распахивается в свет Волги
function wTunnelSM(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel);
  lay(30, () => scr(() => { const g = ctx.createRadialGradient(540, 980, 60, 540, 980, 1300); g.addColorStop(0, '#5a4a30'); g.addColorStop(0.55, '#2a2218'); g.addColorStop(1, '#0c0a08'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let q = 0; q < 12; q++) { const ph = (p * 1.4 + q / 12) % 1, rr = 120 + ph * 1500; pencil(ellPts(540, 980, rr, rr, 0, 0, 60), { w: 3 + ph * 18, col: q % 3 ? SMC.bronzeD : SMC.bronze, a: 0.7 * (1 - ph * 0.6), pass2: false, gap: false });
      for (let n = 0; n < 8; n++) { const a = n / 8 * 6.283 + p * 9 * (q % 2 ? 1 : -1); ell(540 + Math.cos(a) * rr, 980 + Math.sin(a) * rr, 4 + ph * 16, 4 + ph * 16, { wash: SMC.bronzeL, washA: 0.7 * (1 - ph), line: false }); } }
    hatchWheel(540, 980, 430, p * 6.283 * 1.15, { col: SMC.bronze });
    const yrs = ['2026', '1991', '1961', '1942', '1941', '1935', '1881', '1670', '1586']; yrs.forEach((y, k) => { const ph = (p * 1.2 + k / yrs.length) % 1, z = Math.pow(ph, 2), a = k * 0.7 + p * 3; txt(y, 540 + Math.cos(a) * z * 620, 980 + Math.sin(a) * z * 820, 20 + z * 120, { col: '#ffe9b8', font: 'Osw', a: (1 - ph) * 0.9 }); }); }));
  lay(1, () => cat());
  scr(() => { if (p > 0.72) { const k = sm((p - 0.72) / 0.28); ctx.save(); ctx.globalAlpha = k; const g = ctx.createRadialGradient(540, 980, 20, 540, 980, 200 + k * 1400); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#cfe6f6'); g.addColorStop(1, 'rgba(120,180,220,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
}
WORLD.tunnel = wTunnelSM;
DIR.tunnel = { outfit: 'hoodieSMR', light: { side: 1, rim: '#ffd89a' }, grade: ['#3a2a10', 0.1], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.75, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), r = 6.283 * sm(clamp(p / 0.72)), sc = 1.0 + 0.06 * sm(clamp(p / 0.72));
    return Object.assign(b, { x: 540 - Math.sin(r) * 260 * sc, y: 1000 + Math.cos(r) * 260 * sc, s: sc, rot: r, look: [0, -0.4], hand: [150, -380], handF: [-150, -380], tailUp: true, watchInHand: true, glow: 0.5, spin: p * 6 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 0.9, 540, 920, 0.1], [S1.tunnel, 540, 900, 0.18]] };

// ---------- общий конь (крепость, Разин, пивной извоз): o.col, o.flip, o.walk (фаза), o.rider (цвет всадника), o.gallop
function smHorse(x, y, s, t, o = {}) { const L = SMC.ink, c = o.col || '#6a4224', cD = lerpC(c, '#000000', 0.4), ph = o.walk === undefined ? 0 : o.walk, g = o.gallop ? 1 : 0.45;
  push(x, y + (o.gallop ? Math.abs(Math.sin(ph)) * -10 : 0), s, 0, o.flip || 1);
  for (const [lx, off, back] of [[-70, 0, 1], [70, Math.PI, 1], [-60, Math.PI * 0.5, 0], [80, Math.PI * 1.5, 0]]) { const sw = Math.sin(ph + off) * 26 * g; pencil([[lx, -110], [lx + sw * 0.6, -55], [lx + sw, 0]], { w: 13, col: back ? cD : c, pass2: false }); ell(lx + sw, 0, 11, 6, { wash: '#2a1a10', washA: 1, line: false }); }
  blob([[-115, -150], [-80, -185], [40, -190], [105, -165], [118, -125], [90, -95], [-60, -92], [-112, -110]], { wash: c, washA: 1, w: 2.2, col: L });
  blob([[80, -175], [120, -250], [150, -290], [180, -282], [196, -250], [176, -238], [140, -200], [118, -150]], { wash: c, washA: 1, w: 2.2, col: L });
  pencil([[110, -205], [140, -268], [156, -290]], { w: 10, col: '#2a1a10', pass2: false }); ell(170, -270, 5, 4, { wash: '#1a1a1a', washA: 1, line: false });
  pencil([[-112, -150], [-150, -110], [-146, -60]], { w: 12, col: '#2a1a10', pass2: false });
  if (o.rider) { push(-10, -185, 1); blob([[-30, 0], [-26, -110], [30, -110], [34, 0]], { wash: o.rider, washA: 1, w: 2, col: L }); ell(4, -140, 26, 28, { wash: '#e0b48a', washA: 1, w: 1.8, col: L }); blob([[-28, -150], [-20, -190], [30, -190], [34, -150]], { wash: o.riderHat || '#3a2a1a', washA: 1, w: 1.8, col: L });
    pencil([[20, -80], [80, -40], [150, -100]], { w: 6, col: o.rider, pass2: false }); if (o.spear) pencil([[-40, -200], [120, 60]], { w: 5, col: '#3a2a1a', pass2: false }); pop(); }
  if (o.cart) { pencil([[-115, -130], [-200, -120]], { w: 7, col: '#3a2a18', pass2: false }); }
  pop(); }
