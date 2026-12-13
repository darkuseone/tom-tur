/* 046 Екатеринбург — общие детали: палитра «уральский малахит, чугун и медь, зимняя синь, красный кирпич»;
   глобус по смыслу (пунктир «ПЕТЕРБУРГ · ЕКАТЕРИНА II?» через пол-России на Урал, хребет — граница «ЕВРОПА | АЗИЯ», наезд на Исеть:
   Городской пруд, плотина, город точками); Плотинка (1723 — сруб из брёвен, деревянные затворы, водяное колесо; сегодня — гранит,
   чугунная решётка, фонари), Исеть, Ипатьевский дом (о.fence — забор 1918, о.demol — снос 1977), водонапорная башня, памятник основателям,
   малахит (узор полосами), плашки, бейдж-нить «ИМЯ ГОРОДА · ПЛОТИНЕ N ЛЕТ», отмотка — малахитовая шкатулка: Том открывает её,
   узор закручивается вихрем, летят годы, Том делает полный оборот, выход — зелёная вспышка. */
const EKC = { ink: '#120e10', mal: '#1d7a5a', malD: '#0a3626', malL: '#5cc69a', malXL: '#a8e8c8', iron: '#2a2a32', ironL: '#5a5a68',
  copper: '#c0703a', copperL: '#e8a070', copperD: '#6a3414', brick: '#a8442e', brickD: '#5a1e14', brickL: '#d07050', snow: '#eef2f8', snowD: '#a8b8d0',
  winter: '#2a4a7a', winterD: '#0e1a36', winterL: '#6a8ac0', water: '#3a6a8a', waterD: '#14304a', waterL: '#8ac0d8', gold: '#e6b23a', goldL: '#ffe08a',
  goldD: '#8a5a10', paper: '#f4ecd8', red: '#c8302a', redD: '#5a1210', wood: '#7a5230', woodD: '#3e2612', woodL: '#a87a50', lamp: '#ffd890',
  stone: '#a8a098', stoneD: '#5a544e', stoneL: '#d8d2c8', white: '#f2ece0', bronze: '#6a5a3a', bronzeL: '#a89060', grass: '#4a7a3a', grassD: '#24401e' };

// ---------- глобус: Петербург «ЕКАТЕРИНА II?» → Урал; финал наезда — Исеть, пруд, плотина, город
const EK_ISET = [[60.40, 56.92], [60.47, 56.88], [60.52, 56.862], [60.56, 56.85], [60.585, 56.845], [60.607, 56.838], [60.62, 56.83], [60.64, 56.818], [60.66, 56.80], [60.70, 56.785], [60.76, 56.77]];
const EK_POND = [[60.548, 56.858], [60.575, 56.857], [60.598, 56.849], [60.607, 56.840], [60.596, 56.837], [60.572, 56.842], [60.548, 56.850]];
function ekDetail(pr, R, t) {
  GLOBE.fill(pr([[60.3, 56.6], [60.9, 56.6], [60.9, 57.05], [60.3, 57.05]]), '#5a8a4a');
  const [cx, cy] = pr([[60.61, 56.835]])[0]; if (isFinite(cx)) for (let q = 0; q < 90; q++) { const r = rng(46000 + q); ctx.fillStyle = 'rgba(255,226,150,0.9)'; ctx.fillRect(cx - 170 + r() * 340, cy - 130 + r() * 260, 6, 6); }
  GLOBE.fill(pr(EK_POND), '#3a7ab0');
  const P = pr(EK_ISET).filter(p => p && isFinite(p[0])); if (P.length > 1) { pencil(P, { w: 16, col: '#2a6a9a', pass2: false }); pencil(P, { w: 5, col: '#9ad0ee', a: 0.7, pass2: false }); }
  const [dx, dy] = pr([[60.607, 56.838]])[0]; if (isFinite(dx)) { rect(dx - 8, dy - 26, 16, 52, { wash: EKC.copper, washA: 1, w: 3, col: EKC.ink }); if (R > 6000) { push(dx + 26, dy + 40, 1); ctx.save(); ctx.fillStyle = 'rgba(12,10,14,0.85)'; ctx.fillRect(0, -20, 196, 40); ctx.restore(); txt('ПЛОТИНА · 1723', 98, 0, 28, { col: EKC.goldL, font: 'Osw' }); pop(); } }
}
function ekExtra(pr, R, t) {
  const A = [30.32, 59.94], C = [60.6, 56.84], pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(A[0], C[0], u), lerp(A[1], C[1], u) + Math.sin(u * Math.PI) * 4]); }
  const P = pr(pts).filter(p => p && isFinite(p[0])), k = clamp((t - 0.1) / 0.5);
  if (P.length > 1) { const n = Math.max(2, Math.floor(P.length * k)), Q = P.slice(0, n); pencil(Q, { w: 14, col: 'rgba(230,178,58,0.35)', pass2: false }); dashed(Q, 6, '#ffd060'); }
  const U = pr([[58.6, 51.5], [59.2, 54.0], [59.6, 56.0], [59.4, 58.5], [59.3, 61.0], [60.0, 63.5], [62.5, 66.0], [65.0, 68.0]]).filter(p => p && isFinite(p[0]));
  if (U.length > 1) { pencil(U, { w: 22, col: 'rgba(90,60,40,0.45)', pass2: false }); dashed(U, 4, '#fff2d8'); }
  if (R < 2600) { const [bx, by] = pr([A])[0]; if (isFinite(bx)) { ell(bx, by, 10, 10, { wash: '#fff6e0', washA: 1, w: 2, col: EKC.ink }); push(bx + 18, by - 34, 1); ctx.save(); ctx.font = '600 30px Osw'; const w = ctx.measureText('ПЕТЕРБУРГ · ЕКАТЕРИНА II?').width + 22; ctx.fillStyle = 'rgba(12,10,14,0.85)'; ctx.fillRect(0, -22, w, 44); ctx.restore(); txt('ПЕТЕРБУРГ · ЕКАТЕРИНА II?', w / 2, 0, 30, { col: EKC.goldL, font: 'Osw' }); pop(); }
    if (U.length > 3) { const [ux, uy] = U[3]; push(ux - 10, uy, 1); txt('ЕВРОПА | АЗИЯ', 0, 0, 26, { col: '#fff2d8', font: 'Osw' }); pop(); } }
}
function dashed(P, w, col, a = 1) { for (let i = 1; i < P.length; i += 2) pencil([P[i - 1], P[i]], { w, col, a, pass2: false, gap: false }); }
const EK_GLOBE = { lon: 60.6, lat: 56.84, label: 'ЕКАТЕРИНБУРГ', fromLon: 22, fromLat: 50, Rend: 24000, detail: ekDetail, extra: ekExtra };

// ---------- малахит: концентрические волнистые полосы (o.rot — вращение, o.a — альфа)
function malachite(x, y, w, h, seed, t, o = {}) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const cols = [EKC.malD, EKC.mal, EKC.malL, '#2a9a6e', EKC.malD, '#14563e', EKC.malXL, EKC.mal]; ctx.globalAlpha = o.a ?? 1;
  ctx.fillStyle = EKC.malD; ctx.fillRect(x, y, w, h); const r = rng(seed), nC = o.n || 3;
  for (let c = 0; c < nC; c++) { const cx = x + r() * w, cy = y + r() * h, R0 = Math.max(w, h) * (0.5 + r() * 0.5), ph = r() * 6.283;
    for (let i = 14; i > 0; i--) { const rr = R0 * i / 14, P = []; for (let q = 0; q <= 28; q++) { const a = q / 28 * 6.283 + (o.rot || 0) * (1 + i * 0.05); const wob = 1 + 0.12 * Math.sin(a * 3 + ph + i) + 0.06 * Math.sin(a * 7 + i * 2);
        P.push([cx + Math.cos(a) * rr * wob, cy + Math.sin(a) * rr * wob * 0.8]); }
      shape(P, { wash: cols[(i + c) % cols.length], washA: 1, line: false }); if (i % 3 === 0) pencil(P, { w: 1.4, col: '#06221a', a: 0.4, pass2: false }); } }
  ctx.restore(); }

// ---------- Исеть: полоса воды с рябью, бликами огней (o.refl: [[x, цвет]]), льдинами (o.ice), паром (o.steam)
function iset(x0, x1, y0, y1, t, o = {}) {
  rect(x0, y0, x1 - x0, y1 - y0, { wash: o.col || EKC.water, washA: 1, line: false });
  vgradR(x0, y0, x1, y1, [o.colD || EKC.waterD, 'rgba(0,0,0,0)'], 0.5);
  for (let q = 0; q < (o.n || 26); q++) { const r = rng(46100 + q), yy = y0 + 10 + r() * (y1 - y0 - 20), xx = x0 + ((r() * (x1 - x0) + t * (o.flow ?? 40) * (0.5 + r())) % (x1 - x0)), w = 40 + r() * 120;
    pencil([[xx, yy], [xx + w, yy + 2]], { w: 2.2, col: o.colL || EKC.waterL, a: 0.55, pass2: false }); }
  for (const [rx, rc] of (o.refl || [])) for (let q = 0; q < 6; q++) { const yy = y0 + 14 + q * (y1 - y0 - 20) / 6, ww = 26 - q * 2 + Math.sin(t * 4 + q + rx) * 8; ctx.save(); ctx.globalAlpha = 0.55 - q * 0.06; ctx.fillStyle = rc; ctx.fillRect(rx - ww / 2, yy, ww, 5); ctx.restore(); }
  if (o.ice) for (let q = 0; q < 8; q++) { const r = rng(46130 + q), xx = x0 + ((r() * (x1 - x0) + t * 18) % (x1 - x0)), yy = y0 + 20 + r() * (y1 - y0 - 40); blob([[xx - 50, yy], [xx - 20, yy - 10], [xx + 40, yy - 6], [xx + 56, yy + 6], [xx, yy + 12]], { wash: EKC.snow, washA: 0.9, w: 1.4, col: EKC.snowD }); }
}
function vgradR(x0, y0, x1, y1, cols, a = 1) { const g = ctx.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); ctx.restore(); }

// ---------- Плотина (Плотинка): o.era 1723 — бревенчатый сруб, деревянные затворы, водяное колесо, земляная насыпь;
//            иначе — гранит, чугунная решётка, фонари (o.lamps), снег (o.snow). Вода из 3 водосбросов, пена. Ширина 1000 (−500…500), верх y −220.
function plotinka(x, y, s, t, o = {}) { const L = EKC.ink, old = o.era === 1723; push(x, y, s);
  const top = -220, body = old ? EKC.wood : EKC.stone, bodyD = old ? EKC.woodD : EKC.stoneD;
  shape([[-560, top], [560, top], [560, 0], [-560, 0]], { wash: body, washA: 1, w: 2.6, col: L });
  if (old) { for (let q = 0; q < 7; q++) { const yy = top + 14 + q * 30; pencil([[-560, yy], [560, yy]], { w: 3, col: EKC.woodD, a: 0.8, pass2: false }); for (let b = 0; b < 14; b++) { const bx = -540 + b * 80 + (q % 2) * 40; ell(bx, yy + 15, 10, 8, { wash: EKC.woodL, washA: 0.9, w: 1.2, col: EKC.woodD }); } }
    blob([[-560, top - 4], [-420, top - 40], [-200, top - 30], [0, top - 46], [220, top - 34], [560, top - 30], [560, top + 6], [-560, top + 6]], { wash: EKC.grass, washA: 1, w: 2, col: L }); }
  else { for (let q = 0; q < 6; q++) { const yy = top + 20 + q * 34; pencil([[-560, yy], [560, yy]], { w: 1.6, col: L, a: 0.35, pass2: false }); for (let b = 0; b < 12; b++) { const bx = -560 + b * 96 + (q % 2) * 48; pencil([[bx, yy], [bx, yy + 34]], { w: 1.2, col: L, a: 0.25, pass2: false }); } }
    rect(-570, top - 16, 1140, 18, { wash: EKC.stoneL, washA: 1, w: 2, col: L }); for (let b = -560; b <= 560; b += 28) pencil([[b, top - 16], [b, top - 80]], { w: 3, col: EKC.iron, pass2: false });
    pencil([[-560, top - 80], [560, top - 80]], { w: 5, col: EKC.iron, pass2: false }); pencil([[-560, top - 46], [560, top - 46]], { w: 3, col: EKC.iron, pass2: false });
    for (let b = -540; b <= 540; b += 56) ell(b, top - 63, 8, 12, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: EKC.iron });
    if (o.snow) blob([[-570, top - 16], [-300, top - 28], [0, top - 22], [300, top - 30], [570, top - 18], [570, top - 8], [-570, top - 8]], { wash: EKC.snow, washA: 1, w: 1.6, col: EKC.snowD }); }
  for (const sx of [-260, 0, 260]) { rect(sx - 70, top + 40, 140, 150, { wash: bodyD, washA: 1, w: 2.4, col: L });
    if (old) { for (let b = 0; b < 5; b++) pencil([[sx - 60 + b * 30, top + 34], [sx - 60 + b * 30, top + 70]], { w: 5, col: EKC.woodD, pass2: false }); rect(sx - 76, top + 24, 152, 16, { wash: EKC.wood, washA: 1, w: 2, col: L }); }
    else ell(sx, top + 40, 70, 30, { wash: bodyD, washA: 1, w: 2.4, col: L });
    const fl = Array.isArray(o.flow) ? o.flow[[-260, 0, 260].indexOf(sx)] : (o.flow ?? 1); if (fl > 0.03) for (let q = 0; q < 7; q++) { const xx = sx - 60 + q * 20, ph = (t * 2.6 + q * 0.37) % 1; pencil([[xx, top + 70], [xx + 2, top + 130 + ph * 10], [xx + 4, 0]], { w: 9, col: q % 2 ? '#d8f0ff' : '#8ac0e0', a: 0.85 * fl, pass2: false }); }
    if (fl > 0.03) for (let q = 0; q < 6; q++) { const r = rng(46200 + q + sx), ph = (t * 1.8 + r()) % 1; ell(sx - 70 + r() * 140, -6 - ph * 30, 22 + ph * 26, 10 + ph * 10, { wash: '#f4fbff', washA: 0.8 * (1 - ph) * fl, line: false }); }
    if (old && o.gates) { const g = o.gates[[-260, 0, 260].indexOf(sx)] ?? 0; rect(sx - 66, top + 40, 132, 150 * g, { wash: EKC.woodL, washA: 1, w: 2.4, col: L }); for (let b = 1; b < 4; b++) pencil([[sx - 66, top + 40 + b * 36 * g], [sx + 66, top + 40 + b * 36 * g]], { w: 2, col: EKC.woodD, pass2: false }); } }
  if (old && o.wheel !== false) { push(470, -110, 1, t * 1.4); ell(0, 0, 110, 110, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: EKC.woodD }); for (let q = 0; q < 10; q++) { const a = q / 10 * 6.283; pencil([[0, 0], [Math.cos(a) * 110, Math.sin(a) * 110]], { w: 5, col: EKC.wood, pass2: false }); rect(Math.cos(a) * 110 - 14, Math.sin(a) * 110 - 8, 28, 16, { wash: EKC.woodL, washA: 1, w: 1.4, col: L, rot: a }); } ell(0, 0, 18, 18, { wash: EKC.iron, washA: 1, w: 2, col: L }); pop(); }
  if (!old && o.lamps) for (const lx of [-460, -150, 150, 460]) { pencil([[lx, top - 16], [lx, top - 300]], { w: 8, col: EKC.iron, pass2: false }); pencil([[lx, top - 300], [lx - 30, top - 320]], { w: 5, col: EKC.iron, pass2: false });
    ell(lx - 34, top - 330, 20, 26, { wash: EKC.lamp, washA: 1, w: 2, col: L }); glow(lx - 34, top - 330, 70, '#ffcf70', 0.3); }
  pop(); }

// ---------- Ипатьевский дом: двухэтажный особняк на склоне (полуподвал слева), арочные окна с наличниками, карниз, ворота справа.
//            o.fence — высокий забор 1918, o.demol 0..1 — снос, o.lit — свет в окнах, o.dark — ночь
function ipatiev(x, y, s, t, o = {}) { const L = EKC.ink, wall = o.wall || '#ece2cc', wallD = '#b8a888'; push(x, y, s);
  const dm = o.demol || 0, cut = dm * 760;
  ctx.save(); if (dm > 0) { ctx.beginPath(); ctx.rect(-420 + cut, -560, 1000, 700); ctx.clip(); }
  shape([[-420, 0], [-420, -380], [340, -380], [340, -60], [420, -40], [420, 0]], { wash: wall, washA: 1, w: 2.6, col: L });
  rect(-430, -400, 780, 26, { wash: '#d8ccb0', washA: 1, w: 2.2, col: L }); for (let b = 0; b < 26; b++) rect(-424 + b * 30, -374, 16, 14, { wash: wallD, washA: 1, w: 1, col: L });
  shape([[-440, -400], [-400, -470], [360, -470], [380, -400]], { wash: '#4a6a5a', washA: 1, w: 2.4, col: L }); for (let b = 0; b < 16; b++) pencil([[-400 + b * 50, -468], [-420 + b * 52, -402]], { w: 1.2, col: L, a: 0.4, pass2: false });
  rect(-420, -150, 340, 150, { wash: wallD, washA: 1, w: 2, col: L }); pencil([[-420, -150], [340, -150]], { w: 3, col: L, a: 0.6, pass2: false });
  for (let i = 0; i < 6; i++) { const wx = -380 + i * 118, wy = -320; rect(wx, wy, 70, 120, { wash: o.lit && (i % 3 !== 1) ? '#ffd890' : (o.dark ? '#1a2234' : '#3a4a5a'), washA: 1, w: 2.2, col: L });
    ell(wx + 35, wy, 35, 22, { wash: o.lit && (i % 3 !== 1) ? '#ffd890' : (o.dark ? '#1a2234' : '#3a4a5a'), washA: 1, w: 2.2, col: L }); pencil([[wx + 35, wy - 22], [wx + 35, wy + 120]], { w: 2, col: wall, pass2: false }); pencil([[wx, wy + 50], [wx + 70, wy + 50]], { w: 2, col: wall, pass2: false });
    shape([[wx - 12, wy - 10], [wx + 35, wy - 46], [wx + 82, wy - 10], [wx + 74, wy - 6], [wx + 35, wy - 36], [wx - 4, wy - 6]], { wash: '#d8ccb0', washA: 1, w: 1.6, col: L }); rect(wx - 8, wy + 120, 86, 12, { wash: '#d8ccb0', washA: 1, w: 1.6, col: L });
    if (o.lit && i % 3 !== 1) glow(wx + 35, wy + 50, 80, '#ffc060', 0.18); }
  for (let i = 0; i < 3; i++) { const wx = -390 + i * 110, wy = -120; rect(wx, wy, 60, 54, { wash: o.cellar ? '#ffcf70' : '#1e2430', washA: 1, w: 2, col: L }); for (let b = 1; b < 4; b++) pencil([[wx + b * 15, wy], [wx + b * 15, wy + 54]], { w: 2.4, col: EKC.iron, pass2: false }); }
  rect(200, -230, 120, 230, { wash: '#6a4a30', washA: 1, w: 2.4, col: L }); ell(260, -230, 60, 34, { wash: '#6a4a30', washA: 1, w: 2.4, col: L }); for (let b = 0; b < 4; b++) pencil([[212 + b * 32, -250], [212 + b * 32, 0]], { w: 2, col: L, a: 0.4, pass2: false });
  ctx.restore();
  if (dm > 0) { const r = rng(46300); for (let q = 0; q < 22; q++) { const xx = -440 + r() * (cut + 40), yy = -r() * 160 * (1 - dm * 0.4); poly([[xx, yy], [xx + 30 + r() * 40, yy - 10 - r() * 20], [xx + 60, yy]], { wash: q % 3 ? '#d8ccb0' : '#a84a32', washA: 1, w: 1.6, col: L }); }
    blob([[-440, 0], [-400, -120 * (1 - dm * 0.5)], [-200, -170 * (1 - dm * 0.5)], [cut - 440, -90], [cut - 380, 0]], { wash: '#8a7a68', washA: 1, w: 2, col: L }); }
  if (o.fence) { for (let b = 0; b < 30; b++) { const bx = -470 + b * 32; shape([[bx, 30], [bx, -260 + (b % 2) * 8], [bx + 14, -276 + (b % 2) * 8], [bx + 30, -260 + (b % 2) * 8], [bx + 30, 30]], { wash: b % 2 ? '#5a4030' : '#6a4a36', washA: 1, w: 1.6, col: L }); }
    pencil([[-470, -200], [490, -200]], { w: 5, col: '#3a2818', pass2: false }); pencil([[-470, -40], [490, -40]], { w: 5, col: '#3a2818', pass2: false }); }
  pop(); }

// ---------- водонапорная башня на Плотинке (кирпич, XIX в.), памятник основателям (бронза на граните)
function waterTower(x, y, s, t, o = {}) { const L = EKC.ink; push(x, y, s);
  shape([[-70, 0], [-60, -300], [60, -300], [70, 0]], { wash: EKC.brick, washA: 1, w: 2.4, col: L }); for (let q = 0; q < 10; q++) pencil([[-66, -q * 30], [66, -q * 30]], { w: 1.2, col: EKC.brickD, a: 0.45, pass2: false });
  for (const wy of [-90, -190]) { rect(-14, wy, 28, 46, { wash: o.lit ? EKC.lamp : '#2a2430', washA: 1, w: 1.8, col: L }); ell(0, wy, 14, 9, { wash: o.lit ? EKC.lamp : '#2a2430', washA: 1, w: 1.8, col: L }); }
  rect(-84, -330, 168, 32, { wash: EKC.brickL, washA: 1, w: 2.2, col: L }); for (let b = 0; b < 8; b++) rect(-80 + b * 21, -352, 12, 22, { wash: EKC.brick, washA: 1, w: 1.4, col: L });
  shape([[-80, -352], [0, -460], [80, -352]], { wash: '#3a5a4a', washA: 1, w: 2.4, col: L }); pencil([[0, -460], [0, -500]], { w: 4, col: L, pass2: false }); ell(0, -506, 8, 8, { wash: EKC.gold, washA: 1, w: 1.4, col: L });
  if (o.snow) blob([[-82, -352], [0, -462], [82, -352], [60, -360], [0, -430], [-60, -360]], { wash: EKC.snow, washA: 0.9, w: 1.4, col: EKC.snowD });
  pop(); }
function founders(x, y, s, t, o = {}) { const L = EKC.ink; push(x, y, s);
  rect(-150, -180, 300, 180, { wash: '#6a6470', washA: 1, w: 2.4, col: L }); rect(-170, -200, 340, 26, { wash: '#8a8494', washA: 1, w: 2, col: L }); txt('ТАТИЩЕВ · ДЕ ГЕННИН', 0, -100, 26, { col: '#e8d8a8', font: 'Osw' });
  human(-60, -200, 1.1, 0, { body: EKC.bronze, bodyD: '#3a2e1a', skin: EKC.bronzeL, legs: '#4a3e26', hat: 'tricorn', hatCol: '#4a3e26', armR: 'point', seed: 46, long: 1, face: 'calm' });
  human(70, -200, 1.1, 0, { body: '#5a4a2e', bodyD: '#3a2e1a', skin: EKC.bronzeL, legs: '#4a3e26', hat: 'tricorn', hatCol: '#4a3e26', armR: 'hold', prop: 'scroll', seed: 47, long: 1, flip: -1, face: 'calm' });
  if (o.snow) { blob([[-172, -200], [-60, -214], [60, -210], [172, -200], [172, -192], [-172, -192]], { wash: EKC.snow, washA: 1, w: 1.4, col: EKC.snowD }); }
  pop(); }

// ---------- силуэты Екатеринбурга-2026: «Исеть»-башня, бизнес-центры, Храм на Крови, телебашня (o.lit — окна)
function ekSkyline(base, t, o = {}) { const L = EKC.ink, col = o.col || '#2a3456', colL = o.colL || '#3e4a72';
  const B = [[-200, 260, 520], [80, 180, 380], [270, 200, 640], [480, 150, 300], [640, 220, 760], [880, 170, 420], [1060, 210, 560], [1270, 180, 340]];
  for (const [bx, bw, bh] of B) { rect(bx, base - bh, bw, bh, { wash: col, washA: 1, w: 2, col: L }); if (o.lit !== false) windows(bx + 10, base - bh + 16, bw - 20, bh - 30, Math.floor(bw / 26), Math.floor(bh / 34), bx * 7, 0.55, '#ffd890', '#6a8ac0', 0.9); }
  shape([[700, base - 760], [720, base - 980], [760, base - 980], [790, base - 760]], { wash: colL, washA: 1, w: 2, col: L }); pencil([[740, base - 980], [740, base - 1060]], { w: 4, col: L, pass2: false }); glow(740, base - 1062, 22, '#ff5040', 0.5);
  if (o.church) { const cx = o.church; rect(cx - 90, base - 220, 180, 220, { wash: '#f2ece0', washA: 1, w: 2, col: L }); for (const [dx, r, h] of [[0, 46, 300], [-70, 26, 250], [70, 26, 250]]) { rect(cx + dx - r * 0.7, base - h + 40, r * 1.4, 60, { wash: '#f2ece0', washA: 1, w: 1.6, col: L }); blob([[cx + dx - r, base - h + 40], [cx + dx - r * 0.9, base - h], [cx + dx, base - h - r * 1.3], [cx + dx + r * 0.9, base - h], [cx + dx + r, base - h + 40]], { wash: EKC.gold, washA: 1, w: 2, col: L }); pencil([[cx + dx, base - h - r * 1.3], [cx + dx, base - h - r * 1.3 - 34]], { w: 3, col: EKC.goldD, pass2: false }); } }
}

// ---------- плашка-подпись (две строки, ширина по тексту)
function ekPlate(t, t0, x, y, s, l1, l2, o = {}) { if (t < t0 || (o.t1 && t > o.t1)) return; const k = popK(t, t0, 0.3); push(x, y, s * k, o.rot ?? -0.03);
  ctx.save(); ctx.font = `700 ${(o.size || 44) / S}px Osw`; const w1 = ctx.measureText(l1).width * S; ctx.font = `600 ${(o.size2 || 28) / S}px Osw`; const w2 = l2 ? ctx.measureText(l2).width * S : 0; ctx.restore();
  const w = Math.max(w1, w2) + 60, h = l2 ? 120 : 76; rect(-w / 2, -h / 2, w, h, { wash: 'rgba(12,10,14,0.9)', washA: 0.92, w: 3, col: o.col || EKC.malL });
  txt(l1, 0, l2 ? -18 : 2, o.size || 44, { col: o.c1 || EKC.paper, font: 'Osw' }); if (l2) txt(l2, 0, 30, o.size2 || 28, { col: o.c2 || EKC.malXL, font: 'Osw' }); pop(); }

// ---------- бейдж-нить: «ИМЯ ГОРОДА: …» + «ПЛОТИНЕ N ЛЕТ» с маленькой плотиной, вода течёт
const EK_NAME = { idol: ['ЕЩЁ НЕТ', 'ПЛОТИНЫ НЕТ'], dam: ['ЕКАТЕРИНБУРГ', 'ПЛОТИНЕ 0 ЛЕТ'], ipatiev: ['ЕКАТЕРИНБУРГ', 'ПЛОТИНЕ 195 ЛЕТ'], hermitage: ['ЕКАТЕРИНБУРГ', 'ПЛОТИНЕ 218 ЛЕТ'],
  u2: ['СВЕРДЛОВСК', 'ПЛОТИНЕ 237 ЛЕТ'], demolish: ['СВЕРДЛОВСК', 'ПЛОТИНЕ 254 ЛЕТ'], answer: ['СВЕРДЛОВСК', 'ПЛОТИНЕ 268 ЛЕТ'], today: ['ЕКАТЕРИНБУРГ', 'ПЛОТИНЕ 303 ГОДА'] };
function ekBadge(t, name) { const S_ = EK_NAME[name]; if (!S_ || t < S0[name] + 0.25) return; const k = popK(t, S0[name] + 0.25, 0.3);
  let nm = S_[0]; if (name === 'hermitage' && t > (EV.hm_sv ?? 1e9)) nm = 'СВЕРДЛОВСК'; if (name === 'answer' && t > (EV.an_name ?? 1e9)) nm = 'ЕКАТЕРИНБУРГ';
  const flip = (name === 'hermitage' && Math.abs(t - (EV.hm_sv ?? -9)) < 0.3) || (name === 'answer' && Math.abs(t - (EV.an_name ?? -9)) < 0.3);
  push(186, 366, 0.76 * k * (flip ? 1.12 : 1), -0.03); rect(-168, -96, 336, 192, { wash: 'rgba(12,10,14,0.9)', washA: 0.92, w: 3, col: EKC.malL });
  malachite(-160, -88, 76, 176, 46400, t, { n: 2, a: 0.95 }); rect(-150, -6, 56, 40, { wash: EKC.stone, washA: 1, w: 1.6, col: EKC.ink });
  for (let q = 0; q < 4; q++) { const ph = (t * 3 + q * 0.3) % 1; pencil([[-142 + q * 12, 34], [-142 + q * 12, 60 + ph * 10]], { w: 4, col: '#cfeaff', a: 0.9, pass2: false }); }
  txt('ИМЯ ГОРОДА:', 40, -60, 22, { col: EKC.malXL, font: 'Osw' }); txt(nm, 40, -18, nm.length > 9 ? 30 : 38, { col: nm === 'СВЕРДЛОВСК' ? '#ff9a8a' : EKC.paper, font: 'Osw' });
  txt(S_[1], 40, 34, 22, { col: EKC.goldL, font: 'Osw' }); pop(); }

// ---------- малахитовая шкатулка (в лапе / крупно): o.open 0..1
function malBox(x, y, s, t, o = {}) { const L = EKC.ink, op = o.open || 0; push(x, y, s, o.rot || 0);
  ctx.save(); ctx.beginPath(); ctx.rect(-80, -60, 160, 60); ctx.clip(); malachite(-80, -60, 160, 60, 46500, t, { n: 2 }); ctx.restore(); rect(-80, -60, 160, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2.4, col: L });
  rect(-84, -64, 168, 8, { wash: EKC.gold, washA: 1, w: 1.6, col: L }); ell(0, -30, 10, 8, { wash: EKC.goldL, washA: 1, w: 1.4, col: L });
  if (op > 0) glow(0, -70, 60 + op * 80, '#8affc8', 0.35 * op);
  push(-80, -64, 1, -op * 1.7); ctx.save(); ctx.beginPath(); ctx.rect(0, -36, 168, 36); ctx.clip(); malachite(0, -36, 168, 36, 46510, t, { n: 2 }); ctx.restore(); rect(0, -36, 168, 36, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2.4, col: L }); rect(0, -4, 168, 6, { wash: EKC.gold, washA: 1, w: 1.2, col: L }); pop();
  pop(); }

// ---------- отмотка: малахитовая шкатулка — узор закручивается вихрем, годы летят в нём, Том — полный оборот; выход — зелёная вспышка
function wTunnelEK(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel);
  lay(30, () => scr(() => { malachite(0, 0, W, H, 46520, t, { n: 3, rot: p * 7 });
    const g = ctx.createRadialGradient(540, 980, 40, 540, 980, 1200); g.addColorStop(0, 'rgba(200,255,220,0.7)'); g.addColorStop(0.35, 'rgba(40,160,110,0.2)'); g.addColorStop(1, 'rgba(0,20,12,0.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let q = 0; q < 60; q++) { const r = rng(46530 + q), a = r() * 6.283 + p * (4 + r() * 3), rr = 160 + r() * 1000, ln = 0.15 + r() * 0.2; const P = []; for (let i = 0; i <= 6; i++) { const b = a + i / 6 * ln; P.push([540 + Math.cos(b) * rr, 980 + Math.sin(b) * rr * 1.15]); }
      pencil(P, { w: 3 + r() * 6, col: r() > 0.5 ? '#c8ffe0' : '#e6b23a', a: 0.45, pass2: false }); }
    const yrs = ['2026', '1991', '1977', '1960', '1941', '1918', '1723', '10 000 до н. э.']; yrs.forEach((y, k) => { const ph = (p * 1.2 + k / yrs.length) % 1, z = Math.pow(ph, 2), b = k * 0.8 - p * 3;
      txt(y, 540 + Math.cos(b) * (440 + z * 420), 980 + Math.sin(b) * (460 + z * 600), 24 + z * 100, { col: '#f6ffe8', font: 'Osw', a: 0.9 * (1 - ph * 0.6) }); });
    malBox(540, 1240, 1.6 + p * 0.6, t, { open: 1 }); }));
  lay(1, () => cat());
  scr(() => { if (p > 0.75) { const k = sm((p - 0.75) / 0.25); ctx.save(); ctx.globalAlpha = k; const g = ctx.createRadialGradient(540, 900, 20, 540, 900, 200 + k * 1500); g.addColorStop(0, '#f8fff0'); g.addColorStop(0.5, '#a8f0c8'); g.addColorStop(1, 'rgba(40,160,110,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
}
WORLD.tunnel = wTunnelEK;
DIR.tunnel = { outfit: 'hoodieEKB', light: { side: 1, rim: '#a8f0c8' }, grade: ['#08301e', 0.08], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.75, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), a = -6.283 * sm(clamp(p / 0.75)), R = 300;
    return Object.assign(b, { x: 540 + Math.sin(a) * R, y: 980 - Math.cos(a) * R + 20, s: 0.78, rot: a, look: [0, -0.4], hand: [150, -380], handF: [-150, -380], tailUp: true, watchInHand: true, glow: 0.3, spin: p * 4 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 0.9, 540, 940, 0.08], [S1.tunnel, 540, 920, 0.16]] };

// ---------- прохожий 2026: пуховик, шапка, стакан кофе; говорит на guest1 (o.talk), o.face
function passer(x, y, s, t, o = {}) { const talk = o.talk && Math.sin(t * 22) > 0;
  human(x, y, s, t, { body: '#c8502a', bodyD: '#6a2210', skin: '#f0c8a8', hat: 'scarf', hatCol: '#2a3a6a', legs: '#2a2e3a', armR: 'hold', armL: o.wave ? 'wave' : 'swing', prop: 'phone', flip: o.flip ?? -1, seed: 4610, face: o.face || (talk ? 'grin' : 'smile') });
  push(x - 50 * s * (o.flip ?? -1), y - 300 * s, s); rect(-14, -30, 28, 36, { wash: '#f2ece0', washA: 1, w: 1.6, col: EKC.ink }); rect(-16, -36, 32, 8, { wash: '#3a2818', washA: 1, w: 1.4, col: EKC.ink });
  for (let q = 0; q < 3; q++) { const ph = (t * 0.8 + q * 0.33) % 1; pencil([[-4 + q * 4, -40 - ph * 50], [4 + q * 4 + Math.sin(t * 3 + q) * 6, -60 - ph * 60]], { w: 3, col: '#ffffff', a: 0.4 * (1 - ph), pass2: false }); } pop(); }

// ---------- общие предметы: чугунный фонарь, голое дерево со снегом, скамья, собака, урна, санки
function lampEK(x, y, s, t, o = {}) { const L = EKC.ink; push(x, y, s);
  rect(-16, -30, 32, 30, { wash: EKC.iron, washA: 1, w: 2, col: L }); pencil([[0, -30], [0, -420]], { w: 12, col: EKC.iron, pass2: false }); pencil([[0, -400], [-40, -430], [-70, -420]], { w: 6, col: EKC.iron, pass2: false });
  for (const sx of [-1, 1]) { pencil([[0, -400], [sx * 60, -440], [sx * 76, -420]], { w: 6, col: EKC.iron, pass2: false }); shape([[sx * 76 - 24, -420], [sx * 76 + 24, -420], [sx * 76 + 18, -468], [sx * 76 - 18, -468]], { wash: o.on === false ? '#3a3a44' : EKC.lamp, washA: 1, w: 2, col: L });
    poly([[sx * 76 - 28, -468], [sx * 76, -490], [sx * 76 + 28, -468]], { wash: EKC.iron, washA: 1, w: 1.6, col: L }); if (o.on !== false) glow(sx * 76, -444, 90, '#ffcf70', 0.35);
    if (o.snow) blob([[sx * 76 - 30, -470], [sx * 76, -496], [sx * 76 + 30, -470]], { wash: EKC.snow, washA: 1, w: 1.2, col: EKC.snowD }); }
  pop(); }
function snowTree(x, y, s, seed, o = {}) { const L = EKC.ink, r = rng(seed); push(x, y, s);
  const br = (x0, y0, a, len, d) => { if (d > 4 || len < 18) return; const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; pencil([[x0, y0], [x1, y1]], { w: Math.max(2, 14 - d * 3), col: o.col || '#2a2026', pass2: false });
    if (o.snow !== false && d < 4) pencil([[x0, y0 - 3], [lerp(x0, x1, 0.8), lerp(y0, y1, 0.8) - 3]], { w: Math.max(2, 6 - d), col: EKC.snow, a: 0.9, pass2: false });
    if (o.leaves && d >= 2) ell(x1, y1, 40 - d * 4, 30 - d * 3, { wash: o.leaves, washA: 0.85, line: false });
    br(x1, y1, a - 0.35 - r() * 0.3, len * (0.68 + r() * 0.1), d + 1); br(x1, y1, a + 0.35 + r() * 0.3, len * (0.68 + r() * 0.1), d + 1); };
  br(0, 0, -1.57 + (r() - 0.5) * 0.15, o.h || 160, 0); pop(); }
function benchEK(x, y, s, o = {}) { const L = EKC.ink; push(x, y, s); for (const lx of [-90, 90]) pencil([[lx, 0], [lx, -60]], { w: 7, col: EKC.iron, pass2: false });
  rect(-120, -70, 240, 16, { wash: EKC.wood, washA: 1, w: 1.8, col: L }); rect(-120, -130, 240, 14, { wash: EKC.wood, washA: 1, w: 1.8, col: L }); rect(-120, -108, 240, 14, { wash: EKC.wood, washA: 1, w: 1.8, col: L });
  if (o.snow) { blob([[-122, -70], [-60, -84], [40, -80], [122, -72], [122, -64], [-122, -64]], { wash: EKC.snow, washA: 1, w: 1.2, col: EKC.snowD }); blob([[-122, -130], [0, -142], [122, -130], [122, -124], [-122, -124]], { wash: EKC.snow, washA: 1, w: 1.2, col: EKC.snowD }); }
  pop(); }
function dogEK(x, y, s, t, col, seed, o = {}) { const L = EKC.ink, ph = t * (o.run ? 14 : 6) + seed; push(x, y, s, 0, o.flip || 1);
  for (const [lx, d] of [[-34, 0], [-20, 1], [24, 0.5], [38, 1.5]]) pencil([[lx, -40], [lx + Math.sin(ph + d * 3) * 8, 0]], { w: 7, col, pass2: false });
  blob([[-50, -70], [0, -80], [44, -72], [52, -44], [0, -36], [-50, -42]], { wash: col, washA: 1, w: 2, col: L }); blob([[40, -80], [64, -104], [88, -98], [96, -82], [80, -70], [52, -64]], { wash: col, washA: 1, w: 2, col: L });
  poly([[62, -100], [66, -124], [76, -102]], { wash: col, washA: 1, w: 1.6, col: L }); ell(84, -92, 3, 3, { wash: L, washA: 1, line: false }); pencil([[-50, -64], [-74, -88 + Math.sin(ph * 1.5) * 10]], { w: 6, col, pass2: false });
  if (o.leash) pencil([[70, -76], o.leash], { w: 2, col: '#c8302a', pass2: false }); pop(); }
function binEK(x, y, s) { const L = EKC.ink; push(x, y, s); shape([[-26, 0], [-30, -80], [30, -80], [26, 0]], { wash: '#3a4a3a', washA: 1, w: 2, col: L }); rect(-34, -90, 68, 12, { wash: '#2a3a2a', washA: 1, w: 1.6, col: L }); for (let b = 0; b < 4; b++) pencil([[-20 + b * 13, -76], [-18 + b * 13, -6]], { w: 1.4, col: L, a: 0.4, pass2: false }); pop(); }
function sledEK(x, y, s, col = '#c8302a') { const L = EKC.ink; push(x, y, s); pencil([[-70, 0], [60, 0], [74, -12]], { w: 4, col: '#2a2a32', pass2: false }); for (const lx of [-50, 40]) pencil([[lx, 0], [lx, -22]], { w: 4, col: '#2a2a32', pass2: false });
  rect(-64, -34, 120, 14, { wash: col, washA: 1, w: 1.6, col: L }); pencil([[60, -30], [96, -60]], { w: 2, col: '#e8d8a8', pass2: false }); pop(); }
// ---------- ель/лиственница уральской тайги (ярусы лап), o.snow — снег на лапах, o.larch — лиственница (реже, желтее)
function spruceEK(x, y, h, seed, o = {}) { const L = EKC.ink, r = rng(seed), col = o.col || '#1e4a36', colD = o.colD || '#0e2a1e', n = o.larch ? 7 : 10;
  pencil([[x, y], [x, y - h]], { w: Math.max(3, h * 0.035), col: o.trunk || '#3a2418', pass2: false });
  for (let i = 0; i < n; i++) { const k = i / n, yy = y - h * 0.12 - k * h * 0.86, w = (1 - k) * h * (o.larch ? 0.24 : 0.3) + 10, jit = (r() - 0.5) * 10;
    blob([[x - w + jit, yy + 10], [x - w * 0.5, yy - 14], [x, yy - h * 0.1], [x + w * 0.5, yy - 14], [x + w + jit, yy + 12], [x, yy + 4]], { wash: i % 2 ? col : colD, washA: o.a ?? 1, w: o.line === false ? 0 : 1.4, col: L, line: o.line !== false });
    if (o.snow) blob([[x - w * 0.8, yy + 4], [x, yy - h * 0.08], [x + w * 0.8, yy + 6], [x, yy - 2]], { wash: EKC.snow, washA: 0.9, line: false });
    if (o.lit) pencil([[x + w * 0.2, yy - 4], [x + w * 0.9, yy + 8]], { w: 3, col: o.lit, a: 0.6, pass2: false }); } }
