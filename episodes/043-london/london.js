/* 043 Лондон — общие детали города: палитра «лондонский туман» (сизо-зелёный, кирпич, золото готики, красный автобус),
   глобус по смыслу (нулевой меридиан Гринвича → излучина Темзы → Вестминстер), башня Елизаветы с циферблатом, Большой колокол с трещиной,
   туман, Темза, автобус и кэб, бейдж-нить «ЗВУК ЛОНДОНА» (каждая эпоха звучит своим звуком), отмотка — Том на минутной стрелке. */
const LDC = { ink: '#16120e', fog: '#9aaaa2', fogD: '#4a5852', fogL: '#d4ddd6', brick: '#9a4a32', brickD: '#5a2418', brickL: '#c87a5a',
  stone: '#c8b486', stoneD: '#7a6a46', stoneL: '#eadcb4', gold: '#e2b23c', goldD: '#8a6418', goldL: '#ffe08a', red: '#c8201e', redD: '#6a0c0a',
  thames: '#3e5a5a', thamesD: '#1e3030', thamesL: '#8aa8a0', night: '#1a2030', nightL: '#3a4660', paper: '#f0e6cc', bronze: '#8a6a3a', bronzeD: '#4a3418',
  bronzeL: '#d6ac6a', slate: '#3a4048', green: '#3e6a3a', greenD: '#1e3a1e', wood: '#7a4e2a', woodD: '#3e2612', woodL: '#b88250', fire: '#ff8a2a', fireL: '#ffd27a' };

// ---------- глобус: старт над Атлантикой, нулевой меридиан светится золотом, наезд в излучину Темзы
const LD_THAMES = [[-0.62, 51.44], [-0.5, 51.46], [-0.4, 51.47], [-0.3, 51.47], [-0.24, 51.48], [-0.19, 51.47], [-0.16, 51.48], [-0.13, 51.49], [-0.12, 51.5], [-0.1, 51.508], [-0.07, 51.506], [-0.04, 51.503], [-0.02, 51.49], [0.0, 51.485], [0.02, 51.5], [0.05, 51.505], [0.09, 51.5], [0.15, 51.49], [0.25, 51.47], [0.38, 51.46], [0.55, 51.47]];
function ldDetail(pr, R, t) {
  const v = pr(LD_THAMES); pencil(v, { w: 30, col: '#2a5a7a', pass2: false, gap: false }); pencil(v, { w: 10, col: '#7ab0c8', a: 0.7, pass2: false, gap: false });
  const [sx, sy] = pr([[-0.12, 51.5]])[0]; for (let q = 0; q < 40; q++) { const r = rng(43000 + q); ctx.fillStyle = 'rgba(250,230,190,0.85)'; ctx.fillRect(sx - 120 + r() * 240, sy - 90 + r() * 160, 6, 6); }
  const [gx, gy] = pr([[0.0, 51.477]])[0]; ell(gx, gy, 9, 9, { wash: LDC.gold, washA: 1, line: false });
}
function ldExtra(pr, R, t) {
  const pts = []; for (let la = -70; la <= 78; la += 4) pts.push([0, la]); const P = pr(pts).filter(p => p && isFinite(p[0]));
  const a = clamp((t - 0.15) / 0.35);
  if (P.length > 1) { const n = Math.max(2, Math.floor(P.length * a)); const Q = P.slice(0, n); pencil(Q, { w: 14, col: 'rgba(255,210,110,0.35)', pass2: false, gap: false }); pencil(Q, { w: 5, col: LDC.goldL, pass2: false, gap: true }); }
  if (R > 900 && R < 9000) { const [gx, gy] = pr([[0.0, 51.477]])[0]; push(gx + 30, gy + 70, 1); ctx.save(); ctx.font = '600 34px Osw'; const w = ctx.measureText('0° · ГРИНВИЧ').width + 24; ctx.fillStyle = 'rgba(16,10,8,0.85)'; ctx.fillRect(0, -24, w, 48); ctx.restore(); txt('0° · ГРИНВИЧ', w / 2, 0, 34, { col: LDC.goldL, font: 'Osw' }); pop(); }
}
const LD_GLOBE = { lon: -0.12, lat: 51.5, label: 'ЛОНДОН', fromLon: -38, fromLat: 32, Rend: 26000, detail: ldDetail, extra: ldExtra };

// ---------- туман и Темза
function fogBank(t, y, a, seed, o = {}) { const n = o.n || 7, col = o.col || LDC.fogL, sp = o.sp || 14;
  for (let q = 0; q < n; q++) { const r = rng(seed + q), x = ((r() * 1800 + t * sp * (0.6 + r())) % 2000) - 400, w = 260 + r() * 340, h = 50 + r() * 70;
    ctx.save(); ctx.globalAlpha = a * (0.5 + 0.5 * r()); ctx.translate(x, y + r() * 60); ctx.scale(1, h / w); const g2 = ctx.createRadialGradient(0, 0, 0, 0, 0, w); g2.addColorStop(0, col); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, 0, w, 0, 6.283); ctx.fill(); ctx.restore(); } }
function thamesBand(y0, y1, t, o = {}) { vgrad(y0, y1, [o.col || LDC.thames, o.colD || LDC.thamesD], 1);
  for (let q = 0; q < 26; q++) { const r = rng(43100 + q), yy = y0 + 12 + r() * (y1 - y0 - 20), x = ((r() * 1600 + t * (20 + r() * 30)) % 1900) - 300, w = 60 + r() * 140 * (0.4 + (yy - y0) / (y1 - y0));
    pencil([[x, yy], [x + w * 0.5, yy - 4], [x + w, yy]], { w: 2 + (yy - y0) / (y1 - y0) * 3, col: o.hl || LDC.thamesL, a: 0.6, pass2: false }); } }

// ---------- циферблат Вестминстера (опаловое стекло, римские цифры, золото)
const LD_ROM = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
function clockFace(x, y, r, t, o = {}) { const L = LDC.ink;
  push(x, y, 1); rect(-r - 26, -r - 26, 2 * r + 52, 2 * r + 52, { wash: LDC.goldD, washA: 1, w: 2.4, col: L }); rect(-r - 18, -r - 18, 2 * r + 36, 2 * r + 36, { wash: LDC.gold, washA: 1, w: 1.6, col: L });
  for (const [cx, cy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) ell(cx * (r + 4), cy * (r + 4), r * 0.12, r * 0.12, { wash: LDC.goldL, washA: 1, w: 1.2, col: L });
  ell(0, 0, r + 8, r + 8, { wash: LDC.goldD, washA: 1, w: 2, col: L }); ell(0, 0, r, r, { wash: o.lit ? '#fff2c4' : '#ece6d0', washA: 1, w: 2, col: L });
  if (o.lit) glow(0, 0, r * 1.25, 'rgba(255,230,160,1)', 0.35);
  for (let q = 0; q < 60; q++) { const a = q / 60 * 6.283, r0 = q % 5 ? r * 0.9 : r * 0.84; pencil([[Math.sin(a) * r0, -Math.cos(a) * r0], [Math.sin(a) * r * 0.96, -Math.cos(a) * r * 0.96]], { w: q % 5 ? 1.4 : 3, col: L, pass2: false }); }
  if (r > 70) LD_ROM.forEach((s, q) => { const a = q / 12 * 6.283; txt(s, Math.sin(a) * r * 0.7, -Math.cos(a) * r * 0.7, r * 0.15, { col: L, font: 'Osw' }); });
  for (let q = 0; q < 12; q++) { const a = q / 12 * 6.283 + 0.26; pencil([[0, 0], [Math.sin(a) * r * 0.55, -Math.cos(a) * r * 0.55]], { w: 1, col: LDC.stoneD, a: 0.35, pass2: false }); }
  const ha = o.h ?? 0.7, ma = o.m ?? 0;
  push(0, 0, 1, ha); blob([[-r * 0.05, 0], [-r * 0.04, -r * 0.42], [0, -r * 0.55], [r * 0.04, -r * 0.42], [r * 0.05, 0]], { wash: '#1a1610', washA: 1, w: 1.4, col: L }); pop();
  push(0, 0, 1, ma); blob([[-r * 0.035, r * 0.1], [-r * 0.025, -r * 0.7], [0, -r * 0.86], [r * 0.025, -r * 0.7], [r * 0.035, r * 0.1]], { wash: '#1a1610', washA: 1, w: 1.4, col: L }); ell(0, -r * 0.6, r * 0.05, r * 0.05, { wash: LDC.gold, washA: 1, line: false }); pop();
  ell(0, 0, r * 0.07, r * 0.07, { wash: LDC.gold, washA: 1, w: 1.4, col: L }); pop(); }

// ---------- башня Елизаветы (основание x,y — земля; высота ≈ 1900·s)
function clockTower(x, y, s, t, o = {}) { const L = LDC.ink, st = o.night ? '#6a6a5e' : LDC.stone, stD = o.night ? '#3a3a34' : LDC.stoneD, stL = o.night ? '#8a8a7a' : LDC.stoneL;
  push(x, y, s);
  rect(-112, -1100, 224, 1100, { wash: st, washA: 1, w: 2.6, col: L }); rect(30, -1100, 82, 1100, { wash: stD, washA: 0.55, line: false });
  for (let q = 0; q < 12; q++) pencil([[-112, -90 * q - 40], [112, -90 * q - 40]], { w: 2, col: stD, pass2: false });
  for (const vx of [-70, -24, 24, 70]) pencil([[vx, -1080], [vx, -20]], { w: 2.2, col: stD, a: 0.9, pass2: false });
  for (let q = 0; q < 10; q++) for (const vx of [-47, 47]) { const wy = -100 * q - 90; blob([[vx - 12, wy], [vx - 12, wy - 44], [vx, wy - 60], [vx + 12, wy - 44], [vx + 12, wy]], { wash: o.night && (q * 7 + vx) % 3 === 0 ? '#e8b860' : '#2a2a30', washA: 1, w: 1.4, col: L }); }
  rect(-128, -1120, 256, 24, { wash: stL, washA: 1, w: 2, col: L });
  rect(-132, -1420, 264, 300, { wash: st, washA: 1, w: 2.6, col: L }); rect(36, -1420, 96, 300, { wash: stD, washA: 0.5, line: false });
  clockFace(0, -1270, 98, t, { lit: o.lit, h: o.h, m: o.m });
  for (const vx of [-120, 120]) { rect(vx - 10, -1450, 20, 340, { wash: stL, washA: 1, w: 1.6, col: L }); poly([[vx - 14, -1450], [vx, -1500], [vx + 14, -1450]], { wash: LDC.gold, washA: 1, w: 1.4, col: L }); }
  rect(-122, -1580, 244, 160, { wash: st, washA: 1, w: 2.4, col: L });
  for (const ax of [-80, 0, 80]) blob([[ax - 30, -1430], [ax - 30, -1530], [ax, -1566], [ax + 30, -1530], [ax + 30, -1430]], { wash: '#1e1c1c', washA: 1, w: 1.6, col: L });
  if (o.bellGlow) glow(0, -1480, 90, 'rgba(255,200,120,1)', o.bellGlow);
  blob([[-20, -1440], [-16, -1480], [0, -1490], [16, -1480], [20, -1440]], { wash: LDC.bronze, washA: 1, w: 1.2, col: L });
  poly([[-132, -1580], [0, -1880], [132, -1580]], { wash: LDC.slate, washA: 1, w: 2.6, col: L }); poly([[0, -1880], [132, -1580], [40, -1580]], { wash: '#22262c', washA: 0.6, line: false });
  for (const dx of [-70, 0, 70]) { poly([[dx - 18, -1600], [dx, -1660], [dx + 18, -1600]], { wash: LDC.gold, washA: 1, w: 1.4, col: L }); }
  for (let q = 0; q < 5; q++) pencil([[-132 + q * 14, -1580 - q * 30], [132 - q * 14, -1580 - q * 30]], { w: 2, col: LDC.gold, a: 0.8, pass2: false });
  pencil([[0, -1880], [0, -1960]], { w: 6, col: LDC.gold, pass2: false }); ell(0, -1966, 12, 12, { wash: LDC.goldL, washA: 1, w: 1.4, col: L }); pencil([[-14, -1990], [14, -1990]], { w: 4, col: LDC.gold, pass2: false }); pencil([[0, -1978], [0, -2004]], { w: 4, col: LDC.gold, pass2: false });
  if (o.dmg) { blob([[60, -1150], [112, -1180], [112, -1060], [80, -1080]], { wash: '#1a1614', washA: 0.85, line: false }); smoke(80, -1150, t, 4, '#3a3a40', 0.5, 43170, { sp: 0.5, s0: 30, grow: 60, rise: 220 }); }
  pop(); }

// ---------- Большой колокол: профиль, надпись, квадратный вырез и трещина, молот
function bigBell(x, y, s, t, o = {}) { const L = LDC.ink, sw = o.swing || 0;
  push(x, y, s, sw);
  rect(-220, -420, 440, 34, { wash: LDC.woodD, washA: 1, w: 2.4, col: L }); for (const bx of [-200, 200]) rect(bx - 16, -420, 32, 120, { wash: LDC.wood, washA: 1, w: 2, col: L });
  rect(-40, -390, 80, 60, { wash: LDC.bronzeD, washA: 1, w: 2, col: L });
  const P = [[-186, 0], [-166, -40], [-136, -120], [-116, -200], [-98, -262], [-62, -300], [0, -312], [62, -300], [98, -262], [116, -200], [136, -120], [166, -40], [186, 0]];
  blob(P, { wash: LDC.bronze, washA: 1, w: 3, col: L }); blob([[40, -300], [98, -262], [116, -200], [136, -120], [166, -40], [186, 0], [110, 0], [90, -120], [70, -240]], { wash: LDC.bronzeD, washA: 0.55, line: false });
  blob([[-110, -10], [-96, -110], [-76, -220], [-50, -280], [-36, -276], [-60, -210], [-80, -110], [-90, -10]], { wash: LDC.bronzeL, washA: 0.55, line: false });
  ell(0, 0, 188, 26, { wash: LDC.bronzeD, washA: 1, w: 2.6, col: L }); ell(0, -4, 170, 18, { wash: '#2a1e10', washA: 1, line: false });
  for (const yy of [-236, -222, -46, -36]) pencil(ellPts(0, yy, 112 + (yy > -100 ? 56 : 0), 10, 0, Math.PI, 20).map(p => [p[0], p[1]]), { w: 1.6, col: LDC.bronzeD, pass2: false });
  if (s > 0.5) txt('G·MEARS · WHITECHAPEL · 1858', 0, -150, 17, { col: LDC.bronzeD, font: 'Osw' });
  const ck = o.crack ?? 1;
  if (ck > 0) { const C = [[120, -2], [114, -30], [124, -52], [112, -76], [120, -98], [110, -122]], n = Math.max(2, Math.ceil(C.length * ck)); pencil(C.slice(0, n), { w: 4.5, col: '#120a04', pass2: false, gap: false }); if (o.crackGlow) pencil(C.slice(0, n), { w: 12, col: 'rgba(255,90,40,0.5)', a: o.crackGlow, pass2: false, gap: false });
    rect(104, -140, 22, 22, { wash: '#2a1e10', washA: 1, w: 1.4, col: L }); }
  pop();
  if (o.hammer !== undefined) { const h = o.hammer; push(x + 240 * s, y - 120 * s, s, -0.5 + 0.5 * h); rect(-8, -200, 16, 200, { wash: '#3a3a3a', washA: 1, w: 1.6, col: L }); push(0, 0, 1); rect(-40, -40, 80, 70, { wash: '#4a4a4a', washA: 1, w: 2, col: L }); pop(); pop(); }
}

// ---------- транспорт
function busRM(x, y, s, t, o = {}) { const L = LDC.ink; push(x, y, s, 0, o.flip ? -1 : 1);
  rect(-280, -330, 560, 300, { wash: LDC.red, washA: 1, w: 2.8, col: L }); rect(-280, -190, 560, 16, { wash: LDC.redD, washA: 1, line: false }); rect(120, -330, 160, 300, { wash: LDC.redD, washA: 0.35, line: false });
  for (let q = 0; q < 6; q++) { rect(-262 + q * 88, -312, 76, 86, { wash: '#a8c4cc', washA: 1, w: 1.6, col: L }); rect(-262 + q * 88, -166, 76, 84, { wash: '#a8c4cc', washA: 1, w: 1.6, col: L }); }
  for (let q = 0; q < 4; q++) { const hx = -240 + q * 130; ell(hx, -270, 10, 12, { wash: '#d8a878', washA: 1, w: 1, col: L }); ell(hx + 40, -126, 10, 12, { wash: '#a87850', washA: 1, w: 1, col: L }); }
  rect(-262, -330, 300, 0, { line: false }); rect(150, -346, 120, 26, { wash: '#1a1a1a', washA: 1, w: 1.4, col: L }); txt('11', 210, -334, 22, { col: '#ffd040', font: 'Osw' });
  for (const wx of [-190, 190]) { ell(wx, -26, 44, 44, { wash: '#1a1a1a', washA: 1, w: 2, col: L }); ell(wx, -26, 18, 18, { wash: '#8a8a8a', washA: 1, w: 1, col: L }); }
  rect(258, -110, 22, 30, { wash: '#ffe8a0', washA: 1, w: 1, col: L }); pop(); }
function blackCab(x, y, s, t, o = {}) { const L = LDC.ink; push(x, y, s, 0, o.flip ? -1 : 1);
  blob([[-200, -30], [-200, -120], [-150, -130], [-110, -210], [70, -210], [120, -130], [200, -120], [206, -30]], { wash: '#1a1a1e', washA: 1, w: 2.6, col: L });
  blob([[-96, -196], [-10, -196], [-10, -134], [-130, -134]], { wash: '#8aa0aa', washA: 1, w: 1.4, col: L }); blob([[6, -196], [62, -196], [104, -134], [6, -134]], { wash: '#8aa0aa', washA: 1, w: 1.4, col: L });
  rect(-30, -232, 60, 22, { wash: '#ffc840', washA: 1, w: 1.4, col: L }); txt('TAXI', 0, -221, 16, { col: '#1a1a1a', font: 'Osw' });
  for (const wx of [-120, 130]) { ell(wx, -26, 36, 36, { wash: '#121212', washA: 1, w: 2, col: L }); ell(wx, -26, 14, 14, { wash: '#9a9a9a', washA: 1, w: 1, col: L }); }
  rect(194, -100, 14, 20, { wash: '#fff0b0', washA: 1, w: 1, col: L }); pop(); }
function smoke(x, y, t, n, col, a, seed, o = {}) { const sp = o.sp || 1, s0 = o.s0 || 20, gr = o.grow || 50, rise = o.rise || 160;
  for (let q = 0; q < n; q++) { const r = rng(seed + q), ph = ((t * sp * 0.6 + q / n + r() * 0.2) % 1), rr = s0 + ph * gr; ell(x + (o.dx || 0) * ph + Math.sin(t * 1.3 + q) * 10 * ph, y - ph * rise, rr, rr * 0.8, { wash: col, washA: a * (1 - ph), line: false }); } }

// ---------- бейдж-нить «ЗВУК ЛОНДОНА»: источник звука + звукоподражание, волны звука из рупора
const LD_SND = { rome: ['РИМСКАЯ ТРУБА', 'ТУ-ТУ-У!'], boudica: ['ПОЖАР', 'ТРЕСК!'], tower: ['НОРМАННСКИЙ РОГ', 'У-У-У!'], fire: ['НАБАТ', 'ДОН-ДОН!'],
  bell: ['БИГ-БЕН', 'БОМ!'], metro: ['БИГ-БЕН МОЛЧИТ', 'ЧУХ-ЧУХ'], blitz: ['СИРЕНА + БИГ-БЕН', 'БОМ!'], answer: ['БИГ-БЕН С ТРЕЩИНОЙ', 'БОМ…'], today: ['БИГ-БЕН', 'БОМ!'] };
function ldBadge(t, name) { const S = LD_SND[name]; if (!S || t < S0[name] + 0.25 || (typeof LD_MAPON !== 'undefined' && LD_MAPON(t))) return; const k = popK(t, S0[name] + 0.25, 0.3), L = LDC.ink;
  push(812, 742, 0.82 * k, 0); rect(-150, -96, 300, 192, { wash: 'rgba(14,18,18,0.9)', washA: 0.92, w: 3, col: LDC.gold });
  push(-100, -6, 1); blob([[-26, -18], [-6, -18], [22, -44], [22, 44], [-6, 18], [-26, 18]], { wash: LDC.goldL, washA: 1, w: 2, col: L });
  const mute = name === 'metro'; if (mute) { pencil([[34, -26], [66, 26]], { w: 6, col: '#ff5a4a', pass2: false }); pencil([[66, -26], [34, 26]], { w: 6, col: '#ff5a4a', pass2: false }); }
  else for (let q = 0; q < 3; q++) { const ph = (t * 1.6 + q / 3) % 1; pencil(ellPts(22, 0, 20 + ph * 44, 20 + ph * 44, -0.9, 0.9, 10), { w: 4, col: LDC.goldL, a: 1 - ph, pass2: false, gap: false }); }
  pop();
  txt('ЗВУК ЛОНДОНА', 40, -64, 20, { col: LDC.goldL, font: 'Osw' }); txt(S[0], 40, -24, S[0].length > 12 ? 20 : S[0].length > 8 ? 26 : 32, { col: LDC.paper, font: 'Osw' });
  txt(S[1], 0, 58, S[1].length > 10 ? 26 : 34, { col: name === 'answer' ? '#ff8a5a' : LDC.gold, font: 'Osw' }); pop(); }

// ---------- отмотка 043: Том встаёт на минутную стрелку гигантского циферблата и делает с ней полный оборот НАЗАД; бой колокола, туман
function wTunnelLD(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel), a = -6.283 * sm(clamp(p / 0.75));
  lay(30, () => scr(() => { const g = ctx.createRadialGradient(540, 980, 60, 540, 980, 1300); g.addColorStop(0, '#5a6a64'); g.addColorStop(0.55, '#263230'); g.addColorStop(1, '#0a100e'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let q = 0; q < 10; q++) { const ph = (p * 1.3 + q / 10) % 1, rr = 480 + ph * 1100; pencil(ellPts(540, 980, rr, rr, 0, 6.283, 60), { w: 2 + ph * 10, col: q % 2 ? LDC.goldD : LDC.fogD, a: 0.6 * (1 - ph), pass2: false, gap: false }); }
    const yrs = ['2026', '1940', '1863', '1859', '1666', '1066', '60', '47']; yrs.forEach((y, k) => { const ph = (p * 1.2 + k / yrs.length) % 1, z = Math.pow(ph, 2), b = k * 0.8 - p * 3; txt(y, 540 + Math.cos(b) * (480 + z * 400), 980 + Math.sin(b) * (480 + z * 600), 24 + z * 110, { col: '#ffe9b8', font: 'Osw', a: (1 - ph) * 0.9 }); });
    clockFace(540, 980, 420, t, { lit: true, h: -p * 6.283 * 3 + 0.7, m: a });
    for (let q = 0; q < 3; q++) { push(540, 980, 1, -p * 6.283 * (4 + q * 2)); pencil([[0, 0], [0, -380]], { w: 3, col: 'rgba(30,26,20,0.35)', a: 0.5, pass2: false }); pop(); }
    fogBank(t, 1500, 0.35, 43190, { n: 5, sp: 60 }); fogBank(t, 500, 0.3, 43195, { n: 4, sp: -40 }); }));
  lay(1, () => cat());
  scr(() => { if (p > 0.74) { const k = sm((p - 0.74) / 0.26); ctx.save(); ctx.globalAlpha = k; const g = ctx.createRadialGradient(540, 980, 20, 540, 980, 200 + k * 1400); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#dfe8e2'); g.addColorStop(1, 'rgba(160,180,170,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
}
WORLD.tunnel = wTunnelLD;
DIR.tunnel = { outfit: 'hoodieLDN', light: { side: 1, rim: '#ffe0a0' }, grade: ['#1a2a24', 0.1], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.75, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), a = -6.283 * sm(clamp(p / 0.75)), R = 330;
    return Object.assign(b, { x: 540 + Math.sin(a) * R, y: 980 - Math.cos(a) * R + 20, s: 0.78, rot: a, look: [0, -0.4], hand: [150, -380], handF: [-150, -380], tailUp: true, watchInHand: true, glow: 0.4, spin: p * 4 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 0.9, 540, 940, 0.08], [S1.tunnel, 540, 920, 0.16]] };
