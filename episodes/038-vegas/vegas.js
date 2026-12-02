/* 038 Лас-Вегас — общие детали: палитра, пустыня (дюны, горы, юкки), неон, фасады казино, знак «Welcome», атомный гриб,
   игровые автоматы/фишки/карты, глобус по смыслу (Невада: полигон + Вегас), сквозная нить — фишка казино «КТО СТРОИЛ», отмотка-рулетка. */
const VLC = { ink: '#120c14', pink: '#ff3a9a', pinkD: '#a8105a', cyan: '#2ae8f0', cyanD: '#0a8a9a', gold: '#ffc83a', goldD: '#b8861a', violet: '#3a1a6a', night: '#140a2a',
  sand: '#e8c088', sandD: '#c8945a', sandL: '#f8dcb0', rock: '#b86a4a', rockD: '#7a3a2a', sage: '#8aa070', adobe: '#c8865a', green: '#2a8a4a', red: '#e8283a', steel: '#8a9aa8' };
const LVG = { vegas: [-115.14, 36.17], nts: [-116.05, 37.1], hoover: [-114.74, 36.02], la: [-118.24, 34.05], slc: [-111.89, 40.76] };

// ---------- пустыня: горы на горизонте, дюны, юкки, кактусы, перекати-поле
function mountainsV(y, t, o = {}) { const col = o.col || '#a8705a', colD = o.colD || '#7a4a3a';
  shape([[-900, y + 300], [-700, y - 60], [-500, y - 180], [-300, y - 90], [-100, y - 240], [150, y - 120], [380, y - 260], [600, y - 140], [820, y - 220], [1050, y - 100], [1300, y - 200], [1600, y - 60], [1900, y + 300]], { wash: col, washA: 1, w: 2, col: VLC.ink });
  for (let i = 0; i < 10; i++) pencil([[-500 + i * 240, y - 120 + (i % 3) * 30], [-460 + i * 240, y + 60]], { w: 2, col: colD, a: 0.6, pass2: false }); }
function joshua(x, base, s, t, k = 0) { push(x, base, s); const sw = Math.sin(t * 0.8 + k) * 3;
  pencil([[0, 0], [sw, -160]], { w: 14, col: '#6a5a3a', pass2: false }); line([[sw, -140], [-50 + sw, -200], [-60 + sw, -260]], { w: 10, col: '#6a5a3a', pass2: false }); line([[sw, -150], [50 + sw, -220], [70 + sw, -250]], { w: 10, col: '#6a5a3a', pass2: false });
  for (const [x2, y2] of [[-60, -260], [70, -250], [sw, -170]]) for (let q = 0; q < 9; q++) { const a = q / 9 * 6.283; pencil([[x2 + sw, y2], [x2 + sw + Math.cos(a) * 28, y2 + Math.sin(a) * 28 - 10]], { w: 4, col: '#4a6a3a', pass2: false }); } pop(); }
function cactusV(x, base, s, k = 0) { push(x, base, s); rect(-16, -170, 32, 170, { wash: '#4a8a4a', washA: 1, w: 2, col: VLC.ink }); line([[-16, -80], [-50, -80], [-50, -130]], { w: 22, col: '#4a8a4a', pass2: false }); line([[16, -100], [48, -100], [48, -150]], { w: 22, col: '#4a8a4a', pass2: false }); for (let q = 0; q < 6; q++) pencil([[-4, -150 + q * 24], [4, -150 + q * 24]], { w: 1.4, col: '#2a5a2a', pass2: false }); pop(); }
function tumble(x, y, s, t) { push(x, y - Math.abs(Math.sin(t * 4)) * 30, s, t * 3); for (let q = 0; q < 10; q++) pencil(ellPts(0, 0, 40 - q * 3, 36 - q * 2, q, 0, 14), { w: 2, col: '#8a6a3a', pass2: false, gap: false }); pop(); }
function sandGround(y, t, o = {}) { rect(-900, y, 2900, 1400, { wash: o.col || VLC.sand, washA: 1, w: 2, col: VLC.ink }); const r = rng(38010 + (o.seed || 0));
  for (let i = 0; i < 80; i++) { ctx.fillStyle = i % 2 ? 'rgba(160,100,50,0.35)' : 'rgba(255,240,200,0.4)'; ctx.fillRect(r() * 2800 - 800, y + 20 + r() * 900, 8 + r() * 14, 3); }
  for (let i = 0; i < 7; i++) pencil([[-700 + i * 380, y + 60 + (i % 3) * 70], [-500 + i * 380, y + 50 + (i % 3) * 70]], { w: 2, col: VLC.sandD, a: 0.7, pass2: false }); }

// ---------- атомный гриб: столб, шляпка, кольцо; k 0..1 рост; яркое ядро на старте
function mushroom(x, base, s, k, t, o = {}) { if (k <= 0) return; push(x, base, s); const h = 900 * Math.min(1, k * 1.3), cw = 160 + 260 * k, hot = clamp(1 - k * 2.2);
  if (hot > 0) glow(0, -h, 500, 'rgba(255,240,200,1)', 0.5 * hot);
  poly([[-50 - k * 30, 0], [-36, -h * 0.6], [-60, -h * 0.85], [60, -h * 0.85], [36, -h * 0.6], [50 + k * 30, 0]], { wash: lerpC('#ffd890', o.stem || '#c8a8a0', k), washA: 1, w: 2, col: VLC.ink });
  for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283 + t * 0.3; ell(Math.cos(a) * cw * 0.55, -h + Math.sin(a) * cw * 0.18, cw * 0.42, cw * 0.28, { wash: lerpC('#ffe0a0', o.cap || '#d8a8a8', k), washA: 1, w: 1.6, col: VLC.ink }); }
  ell(0, -h - cw * 0.1, cw * 0.62, cw * 0.38, { wash: lerpC('#fff0c0', o.cap || '#e8b8b0', k), washA: 1, w: 2, col: VLC.ink }); ell(0, -h * 0.58, cw * 0.5, cw * 0.1, { wash: '#e8c8c0', washA: 0.8, w: 1.4, col: VLC.ink });
  ell(0, 0, 160 + k * 300, 40 + k * 40, { wash: '#c8a090', washA: 0.7, line: false }); pop(); }

// ---------- фасад казино с неоном и лампочками
function casino(x, base, w, h, name, col, t, o = {}) {
  rect(x, base - h, w, h, { wash: o.wall || '#2a1a3a', washA: 1, w: 2, col: VLC.ink }); windows(x + 20, base - h + 120, w - 40, h - 220, Math.max(2, Math.round(w / 70)), Math.max(2, Math.round(h / 90)), 38000 + (o.seed || 0), 0.6, '#ffd890', '#3a2a4a', 1);
  const bw = Math.min(w + 40, 120 + name.length * 34); neon(x + w / 2, base - h - 50, bw, 100, name, col, t, 1, { font: 'Osw', flick: o.flick });
  for (let i = 0; i < Math.floor(bw / 26); i++) { const on = Math.sin(t * 8 - i) > 0; ell(x + w / 2 - bw / 2 + 13 + i * 26, base - h - 104, 6, 6, { wash: on ? VLC.gold : '#5a4a2a', washA: 1, line: false }); }
  rect(x + w * 0.3, base - 120, w * 0.4, 120, { wash: '#ffe8a8', washA: 1, w: 1.6, col: VLC.ink }); rect(x + w * 0.25, base - 140, w * 0.5, 20, { wash: col, washA: 1, w: 1.2, col: VLC.ink }); }

// ---------- знак «Welcome to Fabulous Las Vegas» (ромб, лампочки, звезда)
function welcome(x, base, s, t) { push(x, base, s); for (const d of [-1, 1]) pencil([[d * 60, 0], [d * 60, -300]], { w: 14, col: '#d8d0c0', pass2: false });
  const P = [[0, -660], [260, -560], [230, -330], [0, -300], [-230, -330], [-260, -560]]; shape(P, { wash: '#f4f0e8', washA: 1, w: 3, col: VLC.ink });
  for (let i = 0; i < 26; i++) { const a = i / 26, idx = Math.floor(a * 6), k2 = a * 6 - idx, p0 = P[idx], p1 = P[(idx + 1) % 6], on = Math.sin(t * 10 - i * 0.8) > 0; ell(lerp(p0[0], p1[0], k2), lerp(p0[1], p1[1], k2), 7, 7, { wash: on ? VLC.gold : '#a8984a', washA: 1, line: false }); }
  for (let i = 0; i < 7; i++) { ell(-150 + i * 50, -590, 20, 20, { wash: ['#e8283a', '#2a6ad8'][i % 2], washA: 1, w: 1.4, col: VLC.ink }); txt('WELCOME'[i], -150 + i * 50, -588, 26, { col: '#ffffff', font: 'Osw' }); }
  txt('to fabulous', 0, -530, 30, { col: '#2a6ad8', font: 'Hand' }); txt('LAS VEGAS', 0, -460, 70, { col: '#e8283a', font: 'Osw' }); txt('NEVADA', 0, -390, 28, { col: '#2a6ad8', font: 'Osw' });
  push(0, -690, 1, t * 0.6); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; poly([[0, 0], [Math.cos(a) * 46, Math.sin(a) * 46], [Math.cos(a + 0.4) * 18, Math.sin(a + 0.4) * 18]], { wash: VLC.gold, washA: 1, w: 1, col: VLC.ink }); } pop(); pop(); }

// ---------- предметы казино
function slot(x, base, s, t, k = 0) { push(x, base, s); rect(-60, -220, 120, 220, { wash: '#c8282a', washA: 1, w: 2, col: VLC.ink }); rect(-46, -180, 92, 60, { wash: '#f4f0e8', washA: 1, w: 1.6, col: VLC.ink });
  for (let q = 0; q < 3; q++) txt(['7', '🍒'.length > 1 ? '$' : '$', 'BAR'][((Math.floor(t * 6) + q + k) % 3)], -30 + q * 30, -150, q === 2 ? 16 : 30, { col: VLC.ink, font: 'Osw' }); pencil([[60, -170], [86, -230]], { w: 6, col: '#c8c8c8', pass2: false }); ell(88, -236, 12, 12, { wash: VLC.red, washA: 1, w: 1.4, col: VLC.ink }); rect(-50, -100, 100, 40, { wash: VLC.gold, washA: 1, w: 1.4, col: VLC.ink }); pop(); }
function chip(x, y, r, col, rot = 0) { push(x, y, 1, rot); ell(0, 0, r, r * 0.42, { wash: col, washA: 1, w: 2, col: VLC.ink }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; rect(Math.cos(a) * r * 0.8 - 5, Math.sin(a) * r * 0.34 - 3, 10, 6, { wash: '#ffffff', washA: 1, line: false }); } ell(0, 0, r * 0.55, r * 0.22, { wash: '#ffffff', washA: 0.5, w: 1, col: VLC.ink }); pop(); }
function card(x, y, s, rot, v, suit) { push(x, y, s, rot); rect(-40, -56, 80, 112, { wash: '#ffffff', washA: 1, w: 2, col: VLC.ink }); const red = suit === '♥' || suit === '♦'; txt(v, -22, -34, 26, { col: red ? VLC.red : VLC.ink, font: 'Osw' }); txt(suit, 0, 8, 46, { col: red ? VLC.red : VLC.ink }); pop(); }

// ---------- глобус по смыслу: Невада, полигон «ЯДЕРНЫЙ ПОЛИГОН» и Вегас рядом (пунктир 105 км)
const NEVADA = [[-120, 42], [-114.04, 42], [-114.04, 36.2], [-114.6, 35.0], [-120, 39.0]];
function lvDetail(pr, R, t) { GLOBE.fill(pr(NEVADA), '#e8c890'); pencil(pr(NEVADA.concat([NEVADA[0]])), { w: 4, col: VLC.ink, a: 0.8, pass2: false, gap: true });
  const [nx, ny] = pr([LVG.nts])[0], [vx, vy] = pr([LVG.vegas])[0]; pencil([[nx, ny], [vx, vy]], { w: 6, col: VLC.red, a: 0.9, pass2: false, gap: true }); ell(nx, ny, 26, 26, { wash: '#ffd24a', washA: 1, w: 3, col: VLC.ink }); for (let q = 0; q < 3; q++) { const a = q / 3 * 6.283 + 0.5; poly([[nx, ny], [nx + Math.cos(a) * 22, ny + Math.sin(a) * 22], [nx + Math.cos(a + 0.7) * 22, ny + Math.sin(a + 0.7) * 22]], { wash: VLC.ink, washA: 1, line: false }); } }
function lvExtra(pr, R, t) { if (R > 2500) return; const a = clamp((t - 0.2) / 0.2); const [vx, vy] = pr([LVG.vegas])[0]; push(vx - 40, vy + 80, a); rect(-110, -30, 220, 60, { wash: 'rgba(16,10,8,0.85)', washA: 0.9, w: 2, col: VLC.pink }); txt('ПУСТЫНЯ', 0, 4, 34, { col: VLC.sandL, font: 'Osw' }); pop(); }
const LV_GLOBE = { lon: LVG.vegas[0], lat: LVG.vegas[1], label: 'ЛАС-ВЕГАС', fromLon: -40, fromLat: 30, Rend: 24000, detail: lvDetail, extra: lvExtra };

// ---------- сквозная нить: фишка казино «КТО СТРОИЛ ВЕГАС» — в каждой эпохе свой «строитель»
const CHIPB = { meadows: ['ВОДА', '#2a8ad8'], fort: ['МОРМОНЫ', '#8a6a3a'], rail: ['РЕЛЬСЫ', '#5a5a6a'], dam: ['ЗАКОН + ПЛОТИНА', '#2a8a5a'], flamingo: ['МАФИЯ?', '#e8283a'], atomic: ['БОМБЫ', '#e88a1a'], today: ['ПАРАДИЗ', '#e8288a'] };
function chipBadge(t, name) { const B = CHIPB[name]; if (!B || t < S0[name] + 0.2) return; const k = popK(t, S0[name] + 0.2, 0.3);
  push(860, 760, 0.8 * k, Math.sin(t * 2) * 0.05); ell(0, 0, 100, 100, { wash: B[1], washA: 1, w: 3, col: VLC.ink }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; rect(Math.cos(a) * 82 - 10, Math.sin(a) * 82 - 10, 20, 20, { wash: '#ffffff', washA: 1, line: false }); }
  ell(0, 0, 62, 62, { wash: '#ffffff', washA: 0.9, w: 2, col: VLC.ink }); txt('$', 0, 4, 64, { col: B[1], font: 'Osw' });
  push(0, 134, 1); rect(-150, -46, 300, 92, { wash: 'rgba(16,8,20,0.9)', washA: 0.92, w: 3, col: VLC.gold }); txt('КТО СТРОИЛ:', 0, -16, 24, { col: '#f4e8d0', font: 'Osw' }); txt(B[0], 0, 20, B[0].length > 10 ? 26 : 34, { col: VLC.gold, font: 'Osw' }); pop(); pop(); }

// ---------- отмотка 038: рулетка-воронка — Том крутится по колесу, шарик и фишки летят, песчаный вихрь в конце
function wTunnelLV(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel);
  lay(30, () => scr(() => { ctx.fillStyle = VLC.night; ctx.fillRect(0, 0, W, H);
    push(540, 980, 1.6 + p * 0.8, p * 12); for (let i = 0; i < 37; i++) { const a0 = i / 37 * 6.283, a1 = (i + 1) / 37 * 6.283; poly([[0, 0], [Math.cos(a0) * 520, Math.sin(a0) * 520], [Math.cos(a1) * 520, Math.sin(a1) * 520]], { wash: i === 0 ? VLC.green : (i % 2 ? VLC.red : '#141014'), washA: 1, w: 1.2, col: VLC.goldD }); }
    pencil(ellPts(0, 0, 520, 520, 0, 0, 80), { w: 18, col: VLC.goldD, pass2: false, gap: false }); ell(0, 0, 200, 200, { wash: '#6a3a1a', washA: 1, w: 3, col: VLC.goldD }); pop();
    const ba = -p * 30, bd = 420 * (1 - p * 0.5); ell(540 + Math.cos(ba) * bd, 980 + Math.sin(ba) * bd, 20, 20, { wash: '#ffffff', washA: 1, w: 2, col: VLC.ink });
    const r = rng(hsh(FRAME, 38400)); for (let i = 0; i < 14; i++) { const a = r() * 6.283 + p * 6, d = 200 + (1 - p) * 700 * r(); chip(540 + Math.cos(a) * d, 980 + Math.sin(a) * d, 30, [VLC.red, '#2a6ad8', VLC.green, '#141014'][i % 4], a); }
  }));
  lay(1, () => cat());
  scr(() => { if (p > 0.78) { const k = (p - 0.78) / 0.22, r = rng(38410); ctx.save(); ctx.globalAlpha = k * 0.9; ctx.fillStyle = VLC.sand; ctx.fillRect(0, 0, W, H); ctx.restore(); for (let i = 0; i < 40; i++) ell(r() * W, r() * H, 60 + r() * 200, 30 + r() * 80, { wash: VLC.sandD, washA: 0.6 * k, line: false, rot: r() }); } });
}
WORLD.tunnel = wTunnelLV;
DIR.tunnel = { outfit: 'hoodieLV', light: { side: 1, rim: '#ff8ac8' }, grade: ['#2a0a3a', 0.1], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.7, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), r = 6.283 * sm(clamp(p / 0.7)), sc = 0.95 + 0.06 * sm(clamp(p / 0.7));
    return Object.assign(b, { x: 540 - Math.sin(r) * 260 * sc, y: 1000 + Math.cos(r) * 260 * sc, s: sc, rot: r, look: [0, -0.4], hand: [170, -340], tailUp: true, watchInHand: true, glow: 0.6, spin: p * 6 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 1.0, 540, 930, 0.1], [S1.tunnel, 540, 900, 0.22]] };
