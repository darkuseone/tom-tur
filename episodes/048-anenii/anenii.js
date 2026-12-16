/* 048 Новые Анены — общие детали выпуска.
   Палитра «песок и клетка»: песочное золото + чёрная клетка герба, белёные немецкие дома с красной черепицей, зелень долины Быка, лазурь,
   шведская синь с жёлтым (1709–1713), османский красный. Сквозная нить — щит-герб 6×7: в каждой эпохе зажигается новый ряд клеток
   («УЛИКА n/7», shieldCheck), в ответе клетки рассыпаются в песок. Переходы — шахматные: клетки переворачиваются, конь прыгает, доска складывается. */
const AC = { ink: '#1a120a', gold: '#d8a838', goldL: '#f4d070', goldD: '#7a5612', blk: '#1e1c1c', blkL: '#3a3632', wall: '#f2ece0', wallD: '#c8bca4', wallB: '#dfe6ea',
  roof: '#b8502e', roofD: '#6a2614', reed: '#c8a860', green: '#5a8a3a', greenD: '#2a4a1a', greenL: '#8ab85a', river: '#4a8ab0', sky: '#86b8dc', skyL: '#d8ecf4',
  swe: '#2a4a8e', sweY: '#e0b838', otto: '#b8281e', paper: '#f6ecd6', wine: '#7a1a2a', sun: '#f6c040', night: '#141a2a', shut: '#3a7a5a', sand: '#e2c48a', sandD: '#b08a4a' };
const ANN_LL = [29.22, 46.88], VARN_LL = [29.47, 46.87], BEND_LL = [29.49, 46.835], POLT_LL = [34.55, 49.59], KISH_LL = [28.86, 47.01], SERP_LL = [29.35, 47.03];
const BYK = [[28.40, 47.30], [28.62, 47.12], [28.83, 47.03], [29.00, 46.95], [29.14, 46.89], [29.22, 46.875], [29.32, 46.885], [29.42, 46.92]];

// ---------- щит-герб: шахматная доска золото/чёрное. lit — сколько рядов горит (дробная часть — ряд переворачивается по клетке), sand 0..1 — клетки рассыпаются песком
function shieldPts(w, h) { const P = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h * 0.12]];
  for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; P.push([w / 2 * Math.cos(a), h * 0.12 + h * 0.38 * Math.sin(a)]); }
  for (let i = 9; i >= 0; i--) { const a = i / 10 * Math.PI / 2; P.push([-w / 2 * Math.cos(a), h * 0.12 + h * 0.38 * Math.sin(a)]); } return P; }
function chessShield(x, y, s, t, o = {}) {
  const C = 6, R = 7, w = 300, h = 360, cw = w / C, ch = h / R, lit = o.lit ?? R, sand = o.sand || 0, P = shieldPts(w, h);
  push(x, y, s, o.rot || 0);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#140a04'; ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px + 12, py + 16) : ctx.moveTo(px + 12, py + 16)); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.clip();
  ctx.fillStyle = AC.paper; ctx.fillRect(-w / 2, -h / 2, w, h);
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
    const on = clamp(lit - r - c / C * 0.9, 0, 1) >= 1 / C ? 1 : 0, fl = clamp((lit - r) * C - c), k = r < Math.floor(lit) ? 1 : fl;
    if (k <= 0) { ctx.strokeStyle = 'rgba(90,60,30,0.35)'; ctx.setLineDash([6, 6]); ctx.strokeRect(-w / 2 + c * cw + 4, -h / 2 + r * ch + 4, cw - 8, ch - 8); ctx.setLineDash([]); continue; }
    const g = (r + c) % 2 === 0, d = sand > 0 ? clamp(sand * 1.6 - ((r * 7 + c * 3) % 11) / 11 * 0.6) : 0;
    const sx = Math.abs(Math.cos((1 - sm(Math.min(1, k))) * Math.PI / 2)) || 0.02;   // клетка переворачивается вокруг вертикали
    ctx.save(); ctx.globalAlpha = 1 - d; ctx.translate(-w / 2 + (c + 0.5) * cw, -h / 2 + (r + 0.5) * ch); ctx.scale(sx, 1);
    ctx.fillStyle = g ? AC.gold : AC.blk; ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
    if (g) { ctx.fillStyle = AC.goldL; ctx.globalAlpha = (1 - d) * 0.55; ctx.fillRect(-cw / 2 + 4, -ch / 2 + 4, cw * 0.45, ch * 0.3); }
    else { ctx.fillStyle = AC.blkL; ctx.globalAlpha = (1 - d) * 0.5; ctx.fillRect(-cw / 2 + 4, -ch / 2 + 4, cw * 0.4, 6); }
    ctx.restore();
    if (d > 0) { const rr = rng(hsh(r, c, 48)); ctx.fillStyle = g ? AC.gold : AC.blkL;   // песчинки сыплются вниз
      for (let q = 0; q < 7; q++) { const gx = -w / 2 + c * cw + rr() * cw, gy = -h / 2 + r * ch + rr() * ch + d * d * (300 + rr() * 260); ctx.globalAlpha = clamp(d * 3) * (1 - clamp((d - 0.7) / 0.3)); ctx.beginPath(); ctx.arc(gx, gy, 3 + rr() * 3, 0, 6.283); ctx.fill(); } }
  }
  ctx.restore();
  for (let c = 1; c < C; c++) pencil([[-w / 2 + c * cw, -h / 2], [-w / 2 + c * cw, h / 2]], { w: 1.4, col: AC.ink, a: 0.35 * (1 - sand), pass2: false, gap: false });
  for (let r = 1; r < R; r++) pencil([[-w / 2, -h / 2 + r * ch], [w / 2, -h / 2 + r * ch]], { w: 1.4, col: AC.ink, a: 0.35 * (1 - sand), pass2: false, gap: false });
  pencil(P.concat([P[0]]), { w: 9, col: o.frame || AC.goldD, pass2: false, gap: false }); pencil(P.concat([P[0]]), { w: 3, col: AC.ink, pass2: false, gap: false });
  if (o.shine) { const sx = lerp(-w, w, (t * 0.4) % 1); ctx.save(); ctx.globalAlpha = 0.25 * o.shine; ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.moveTo(sx - 30, -h / 2); ctx.lineTo(sx + 20, -h / 2); ctx.lineTo(sx - 60, h / 2); ctx.lineTo(sx - 110, h / 2); ctx.fill(); ctx.restore(); }
  pop();
}
// табличка-улика: щит зажигает ряд n по клетке + бумажная бирка (lines: [[строка, цвет, размер]])
function shieldCheck(t, t0, x, y, row, lines, o = {}) {
  const k = popK(t, t0, 0.4); if (k <= 0) return; const s = (o.s || 0.42) * k, lit = row - 1 + clamp((t - t0 - 0.25) / 0.6);
  chessShield(x, y, s, t, { lit, rot: o.rot ?? -0.06 });
  if (lit > row - 0.98 && t - t0 < 1.2) glow(x, y - 80 * s + (row - 4) * 51 * s, 90, 'rgba(255,220,140,1)', 0.35 * (1 - (t - t0 - 0.3) / 0.9));
  push(x, y + 210 * s + 30, 1, 0.03); const wd = o.w || 250; ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#140a04'; ctx.fillRect(-wd / 2 + 6, -30 + 8, wd, 30 + 40 * lines.length); ctx.restore();
  rect(-wd / 2, -30, wd, 30 + 40 * lines.length, { wash: AC.paper, washA: 1, w: 2.4, col: AC.ink });
  lines.forEach(([s0, c, sz], i) => txt(s0, 0, 6 + i * 40, sz || 32, { font: 'Osw', col: c || AC.ink })); pop();
}

// ---------- шахматные фигуры (kind: pawn knight king queen rook), col — заливка
function piece(kind, x, y, s, col, o = {}) {
  const L = AC.ink, hi = col === AC.blk ? AC.blkL : '#fff6d8'; push(x, y, s, o.rot || 0, o.flip || 1);
  ell(0, -8, 52, 14, { wash: col, washA: 1, w: 2.4, col: L }); rect(-46, -26, 92, 18, { wash: col, washA: 1, w: 2.2, col: L });
  if (kind === 'pawn') { poly([[-30, -26], [-16, -90], [16, -90], [30, -26]], { wash: col, washA: 1, w: 2.2, col: L }); ell(0, -112, 28, 28, { wash: col, washA: 1, w: 2.2, col: L }); ell(-9, -120, 8, 8, { wash: hi, washA: 0.5, line: false }); }
  else if (kind === 'rook') { poly([[-34, -26], [-28, -130], [28, -130], [34, -26]], { wash: col, washA: 1, w: 2.2, col: L }); poly([[-38, -130], [-38, -165], [-22, -165], [-22, -150], [-8, -150], [-8, -165], [8, -165], [8, -150], [22, -150], [22, -165], [38, -165], [38, -130]], { wash: col, washA: 1, w: 2.2, col: L }); }
  else if (kind === 'knight') { poly([[-36, -26], [-30, -70], [-40, -110], [-20, -160], [6, -178], [14, -196], [24, -170], [52, -140], [58, -112], [40, -104], [20, -118], [10, -96], [34, -60], [36, -26]], { wash: col, washA: 1, w: 2.4, col: L });
    ell(14, -150, 5, 5, { wash: col === AC.blk ? AC.goldL : L, washA: 1, line: false }); pencil([[-18, -150], [-30, -110], [-24, -80]], { w: 2, col: hi, a: 0.5, pass2: false }); }
  else if (kind === 'king' || kind === 'queen') { poly([[-34, -26], [-20, -130], [20, -130], [34, -26]], { wash: col, washA: 1, w: 2.2, col: L }); ell(0, -136, 34, 12, { wash: col, washA: 1, w: 2, col: L });
    if (kind === 'king') { poly([[-26, -144], [-18, -180], [18, -180], [26, -144]], { wash: col, washA: 1, w: 2, col: L }); rect(-5, -218, 10, 40, { wash: col, washA: 1, w: 2, col: L }); rect(-17, -206, 34, 10, { wash: col, washA: 1, w: 2, col: L }); }
    else { poly([[-28, -144], [-34, -186], [-16, -166], [0, -196], [16, -166], [34, -186], [28, -144]], { wash: col, washA: 1, w: 2, col: L }); ell(0, -202, 8, 8, { wash: col, washA: 1, w: 1.6, col: L }); }
    pencil([[-14, -40], [-8, -120]], { w: 3, col: hi, a: 0.45, pass2: false }); }
  pop();
}
function chessBoard(x, y, n, cell, o = {}) {                                 // доска в перспективе (вид сверху-сбоку): n×n клеток, cell — размер клетки по ширине
  const sk = o.sk ?? 0.42; push(x, y, 1, o.rot || 0);
  rect(-n * cell / 2 - 16, -n * cell * sk / 2 - 10, n * cell + 32, n * cell * sk + 34, { wash: '#6a3a1a', washA: 1, w: 2.4, col: AC.ink });
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { ctx.fillStyle = (r + c) % 2 ? AC.blk : AC.gold; ctx.fillRect(-n * cell / 2 + c * cell, -n * cell * sk / 2 + r * cell * sk, cell, cell * sk); }
  pencil([[-n * cell / 2, -n * cell * sk / 2], [n * cell / 2, -n * cell * sk / 2], [n * cell / 2, n * cell * sk / 2], [-n * cell / 2, n * cell * sk / 2], [-n * cell / 2, -n * cell * sk / 2]], { w: 2.4, col: AC.ink, pass2: false, gap: false });
  pop();
}

// ---------- край стола под картой (хук и ответ): шахматы, чернильница, виноград, вино, лупа, горка песка, монета
function aneniDesk(t) {
  rect(-200, 1800, 1480, 220, { wash: '#5a3418', washA: 1, w: 3, col: AC.ink }); for (let q = 0; q < 7; q++) pencil([[-200, 1818 + q * 16], [1300, 1822 + q * 16 + Math.sin(q) * 4]], { w: 1.4, col: '#2a1406', a: 0.5, pass2: false });
  rect(-200, 1800, 1480, 10, { wash: '#9a6a3a', washA: 1, line: false });
  chessBoard(120, 1880, 4, 56, { sk: 0.4, rot: -0.04 }); piece('knight', 70, 1880, 0.42, AC.blk); piece('pawn', 170, 1872, 0.34, AC.gold); push(220, 1896, 1, 1.45); piece('king', 0, 0, 0.36, AC.gold); pop();
  push(400, 1842, 1); blob([[-34, 0], [-30, -50], [30, -50], [34, 0]], { wash: '#1a1a2a', washA: 1, w: 2.2, col: AC.ink }); rect(-14, -62, 28, 14, { wash: '#3a3a4a', washA: 1, w: 1.4, col: AC.ink }); pencil([[6, -60], [60, -170], [70, -176]], { w: 3, col: '#f2ece0', pass2: false }); blob([[40, -120], [70, -176], [56, -110]], { wash: '#f2ece0', washA: 1, w: 1.2, col: AC.ink }); pop();
  push(580, 1866, 1); ell(0, 6, 80, 18, { wash: '#e8e0d0', washA: 1, w: 2, col: AC.ink }); const r = rng(4851); for (let q = 0; q < 16; q++) { const gx = (r() - 0.5) * 70, gy = -10 - r() * 40 + Math.abs(gx) * 0.3; ell(gx, gy, 12, 12, { wash: q % 3 ? '#5a2a5a' : '#7a3a6a', washA: 1, w: 1.2, col: AC.ink }); } pencil([[0, -52], [6, -70], [18, -74]], { w: 3, col: '#5a3a14', pass2: false }); blob([[8, -66], [36, -84], [40, -64], [20, -58]], { wash: AC.green, washA: 1, w: 1.4, col: AC.greenD }); pop();
  push(770, 1860, 1); poly([[-22, 0], [-22, -120], [-10, -140], [-10, -190], [10, -190], [10, -140], [22, -120], [22, 0]], { wash: '#2a4a2a', washA: 1, w: 2.2, col: AC.ink }); rect(-18, -100, 36, 50, { wash: AC.paper, washA: 1, w: 1.4, col: AC.ink }); ell(0, -76, 10, 10, { wash: AC.wine, washA: 1, line: false }); rect(-10, -198, 20, 10, { wash: AC.wine, washA: 1, w: 1.4, col: AC.ink });
  poly([[50, 0], [74, 0], [66, -8], [66, -50], [86, -70], [86, -110], [38, -110], [38, -70], [58, -50], [58, -8]], { wash: 'rgba(230,240,250,0.35)', washA: 1, w: 1.8, col: AC.ink }); poly([[40, -86], [84, -86], [84, -72], [64, -54], [60, -54], [40, -72]], { wash: AC.wine, washA: 0.9, line: false }); pop();
  push(900, 1870, 1); blob([[-60, 10], [-30, -26], [0, -40], [34, -24], [62, 10]], { wash: AC.sand, washA: 1, w: 1.8, col: AC.sandD }); const r2 = rng(4852); for (let q = 0; q < 26; q++) ell((r2() - 0.5) * 100, -r2() * 30, 2, 2, { wash: AC.sandD, washA: 1, line: false });
  pencil([[10, -36], [10, -96]], { w: 2.4, col: AC.ink, pass2: false }); poly([[10, -96], [66, -86], [10, -74]], { wash: AC.paper, washA: 1, w: 1.6, col: AC.ink }); txt('ANINĂ', 38, -86, 14, { font: 'Osw', col: AC.ink }); pop();
  push(1030, 1770, 1, -0.4); ell(0, 0, 58, 58, { wash: 'rgba(220,240,255,0.25)', washA: 1, w: 5, col: AC.goldD }); pencil([[40, 40], [96, 96]], { w: 12, col: '#4a2a14', pass2: false }); pop();
  push(300, 1900, 1); ell(0, 0, 22, 9, { wash: AC.goldL, washA: 1, w: 1.6, col: AC.goldD }); pop();
}

// ---------- немецкий дом колонии: фронтон на улицу, белёные стены, зелёные ставни, черепица, длинная боковая стена в глубину
function germanHouse(x, y, s, t, o = {}) {
  const L = AC.ink, wl = o.wall || AC.wall, rf = o.roof || AC.roof, r = rng(o.seed || 4860); push(x, y, s, 0, o.flip || 1);
  poly([[120, 0], [120, -190], [420, -150], [420, 0]], { wash: lerpC(wl, '#8a8070', 0.28), washA: 1, w: 2.4, col: L });                     // боковая стена уходит в глубину
  for (let q = 0; q < 3; q++) { const wx = 170 + q * 82, wy = -128 + q * 6; rect(wx, wy, 40, 56, { wash: o.lit ? '#ffd88a' : '#3a4a5a', washA: 1, w: 1.6, col: L }); if (!o.empty) { rect(wx - 16, wy, 14, 56, { wash: AC.shut, washA: 1, w: 1.2, col: L }); rect(wx + 42, wy, 14, 56, { wash: AC.shut, washA: 1, w: 1.2, col: L }); } else { pencil([[wx - 4, wy - 4], [wx + 44, wy + 60]], { w: 5, col: '#6a4a2a', pass2: false }); pencil([[wx + 44, wy - 4], [wx - 4, wy + 60]], { w: 5, col: '#6a4a2a', pass2: false }); } }
  poly([[-8, -200], [120, -330], [440, -258], [430, -150], [120, -196]], { wash: rf, washA: 1, w: 2.6, col: L });                                // скат крыши вдоль
  for (let q = 1; q < 7; q++) pencil([[120 + q * 2, -330 + q * 20], [440 - q * 2, -258 + q * 16]], { w: 1.4, col: AC.roofD, a: 0.6, pass2: false });
  for (let q = 1; q < 9; q++) pencil([[120 + q * 36, -330 + q * 8.6], [120 + q * 36, -196 + q * 5.4]], { w: 1, col: AC.roofD, a: 0.35, pass2: false });
  poly([[-120, 0], [-120, -200], [0, -330], [120, -200], [120, 0]], { wash: wl, washA: 1, w: 2.6, col: L });                                  // фронтон на улицу
  pencil([[-130, -196], [0, -340], [130, -196]], { w: 8, col: o.trim || '#3a6a9a', pass2: false });
  rect(-120, -16, 240, 16, { wash: '#8a7a6a', washA: 1, w: 1.6, col: L });
  [-70, 70].forEach((wx, i) => { rect(wx - 24, -150, 48, 70, { wash: o.lit ? '#ffd88a' : '#3a4a5a', washA: 1, w: 1.8, col: L }); pencil([[wx, -150], [wx, -80]], { w: 1.4, col: L, pass2: false }); pencil([[wx - 24, -118], [wx + 24, -118]], { w: 1.4, col: L, pass2: false });
    if (!o.empty) { rect(wx - 42, -150, 16, 70, { wash: AC.shut, washA: 1, w: 1.2, col: L }); rect(wx + 26, -150, 16, 70, { wash: AC.shut, washA: 1, w: 1.2, col: L }); } else { pencil([[wx - 28, -154], [wx + 28, -76]], { w: 6, col: '#6a4a2a', pass2: false }); pencil([[wx + 28, -154], [wx - 28, -76]], { w: 6, col: '#6a4a2a', pass2: false }); }
    if (o.lit) glow(wx, -115, 60, 'rgba(255,210,130,1)', 0.35); rect(wx - 30, -78, 60, 8, { wash: '#8a7a6a', washA: 1, w: 1, col: L }); if (!o.empty && i === 0) for (let f = 0; f < 3; f++) ell(wx - 14 + f * 14, -86, 7, 7, { wash: ['#d8382a', '#f0c040', '#d8382a'][f], washA: 1, w: 1, col: L }); });
  ell(0, -246, 18, 22, { wash: o.lit ? '#ffd88a' : '#3a4a5a', washA: 1, w: 1.6, col: L });
  rect(250, -306, 28, 60, { wash: '#b8a890', washA: 1, w: 1.6, col: L });
  if (o.smoke) for (let q = 0; q < 5; q++) { const ph = (t * 0.35 + q / 5) % 1; ell(264 + ph * 60 + Math.sin(t + q) * 10, -316 - ph * 170, 18 + ph * 34, 14 + ph * 26, { wash: '#e8e4dc', washA: 0.5 * (1 - ph), line: false }); }
  pop();
}
// ---------- забор: каменная ограда (o.stone) или штакетник, с воротами
function fence(x0, x1, y, s, o = {}) {
  const L = AC.ink, r = rng(o.seed || 4870);
  if (o.stone) { rect(x0, y - 70 * s, x1 - x0, 70 * s, { wash: '#b8ac94', washA: 1, w: 2.2, col: L }); for (let q = 0; q < (x1 - x0) / (34 * s); q++) { const sx = x0 + q * 34 * s + (r() - 0.5) * 8; pencil([[sx, y - 70 * s], [sx + 4, y]], { w: 1.2, col: '#6a5a44', a: 0.6, pass2: false }); ell(sx + 16 * s, y - 40 * s + (r() - 0.5) * 20 * s, 12 * s, 8 * s, { wash: '#a89a80', washA: 1, w: 1, col: '#6a5a44' }); }
    rect(x0, y - 82 * s, x1 - x0, 14 * s, { wash: '#8a7e68', washA: 1, w: 1.6, col: L }); return; }
  pencil([[x0, y - 40 * s], [x1, y - 40 * s]], { w: 4 * s, col: '#6a4a2a', pass2: false }); pencil([[x0, y - 70 * s], [x1, y - 70 * s]], { w: 4 * s, col: '#6a4a2a', pass2: false });
  for (let px = x0; px < x1; px += 22 * s) poly([[px, y], [px, y - 86 * s], [px + 7 * s, y - 96 * s], [px + 14 * s, y - 86 * s], [px + 14 * s, y]], { wash: o.col || '#c8b088', washA: 1, w: 1.2, col: L });
}
// ---------- акация/орех: ствол + кроны-облака
function treeA(x, y, s, t, seed, o = {}) {
  const r = rng(seed); push(x, y, s); const sw = Math.sin(t * 1.2 + seed) * 4;
  pencil([[0, 0], [-8, -110], [6, -220], [-4, -300]], { w: 18, col: '#4a3420', pass2: false }); pencil([[0, -170], [80, -260]], { w: 9, col: '#4a3420', pass2: false }); pencil([[-4, -200], [-90, -270]], { w: 9, col: '#4a3420', pass2: false });
  for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283, cx = Math.cos(a) * 120 + sw, cy = -320 + Math.sin(a) * 80; blob([[cx - 80, cy], [cx - 36, cy - 56], [cx + 46, cy - 50], [cx + 80, cy + 6], [cx + 24, cy + 44], [cx - 56, cy + 38]], { wash: q % 2 ? (o.leaf || AC.green) : (o.leafD || '#4a7a2e'), washA: 1, w: 1.6, col: AC.greenD }); }
  blob([[-90, -350 + sw], [-10, -420], [90, -380 + sw], [70, -300], [-50, -290]], { wash: o.leafL || AC.greenL, washA: 1, w: 1.4, col: AC.greenD });
  if (o.bloom) for (let q = 0; q < 18; q++) ell((r() - 0.5) * 280 + sw, -330 + (r() - 0.5) * 160, 7, 10, { wash: '#fbf7ee', washA: 1, w: 1, col: '#a8a090' });
  pop();
}
function poplar(x, y, s, t, seed) { push(x, y, s); pencil([[0, 0], [0, -120]], { w: 10, col: '#4a3420', pass2: false }); const sw = Math.sin(t + seed) * 6;
  blob([[0, -480], [40 + sw, -380], [52, -220], [36, -100], [-36, -100], [-52, -220], [-40 + sw, -380]], { wash: '#4a7a3a', washA: 1, w: 1.6, col: AC.greenD }); pencil([[-10, -440], [-24, -200]], { w: 2, col: '#8ab85a', a: 0.6, pass2: false }); pop(); }
function sunflowers(x0, x1, y, s, t, seed) { const r = rng(seed); for (let x = x0; x < x1; x += 36 * s) { const h = (120 + r() * 40) * s, sw = Math.sin(t * 1.5 + x * 0.01) * 4 * s;
  pencil([[x, y], [x + sw, y - h]], { w: 4 * s, col: '#4a6a2a', pass2: false }); blob([[x + sw - 22 * s, y - h * 0.55], [x + sw, y - h * 0.62], [x + sw - 10 * s, y - h * 0.48]], { wash: AC.green, washA: 1, w: 1, col: AC.greenD });
  ell(x + sw, y - h, 22 * s, 20 * s, { wash: '#f2b820', washA: 1, w: 1.4, col: '#8a5a0a' }); ell(x + sw, y - h, 10 * s, 9 * s, { wash: '#5a3a14', washA: 1, line: false }); } }
function vines(x0, x1, y, s, seed) { const r = rng(seed); for (let q = 0; q < 4; q++) { const yy = y + q * 26 * s; pencil([[x0, yy - 50 * s], [x1, yy - 50 * s]], { w: 1.4, col: '#5a4a3a', a: 0.7, pass2: false });
  for (let x = x0; x < x1; x += 60 * s) { pencil([[x, yy], [x, yy - 60 * s]], { w: 3 * s, col: '#5a3a1a', pass2: false }); blob([[x - 30 * s, yy - 50 * s], [x, yy - 76 * s], [x + 30 * s, yy - 50 * s], [x, yy - 30 * s]], { wash: q % 2 ? AC.green : '#6a9a3a', washA: 1, w: 1, col: AC.greenD }); if (r() < 0.5) ell(x + 8 * s, yy - 40 * s, 6 * s, 9 * s, { wash: '#5a2a5a', washA: 1, line: false }); } } }

// ---------- кирха (лютеранская, 1929): неф с арочными окнами, башня с шатром, каменная ограда. mode: 'kirche' | 'kino' | 'shop'
function kirche(x, y, s, t, o = {}) {
  const L = AC.ink, md = o.mode || 'kirche', wl = o.wall || AC.wall; push(x, y, s);
  poly([[-260, 0], [-260, -260], [260, -260], [260, 0]], { wash: lerpC(wl, '#a89a84', 0.12), washA: 1, w: 2.6, col: L });
  poly([[-280, -258], [0, -400], [280, -258]], { wash: md === 'shop' ? '#6a6a72' : AC.roof, washA: 1, w: 2.6, col: L }); for (let q = 1; q < 5; q++) pencil([[-280 + q * 56, -258 - q * 28], [280 - q * 56, -258 - q * 28]], { w: 1.2, col: AC.roofD, a: 0.5, pass2: false });
  [-190, 190].forEach(wx => { poly([[wx - 30, -60], [wx - 30, -190], [wx, -222], [wx + 30, -190], [wx + 30, -60]], { wash: o.lit ? '#ffd88a' : '#4a5a7a', washA: 1, w: 2, col: L }); pencil([[wx, -222], [wx, -60]], { w: 1.4, col: L, pass2: false }); if (o.lit) glow(wx, -140, 70, 'rgba(255,210,130,1)', 0.35); });
  poly([[-80, 0], [-80, -470], [80, -470], [80, 0]], { wash: wl, washA: 1, w: 2.8, col: L });                                                   // башня
  rect(-86, -480, 172, 16, { wash: AC.wallD, washA: 1, w: 1.6, col: L });
  [-40, 40].forEach(bx => { poly([[bx - 16, -360], [bx - 16, -430], [bx, -448], [bx + 16, -430], [bx + 16, -360]], { wash: '#2a2a34', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 4; q++) pencil([[bx - 14, -372 - q * 16], [bx + 14, -366 - q * 16]], { w: 2, col: '#8a7a6a', pass2: false }); });
  ell(0, -300, 40, 40, { wash: '#f6f0e2', washA: 1, w: 2.2, col: L }); const ha = t * 0.05, ma = t * 0.6; pencil([[0, -300], [Math.sin(ha) * 20, -300 - Math.cos(ha) * 20]], { w: 4, col: L, pass2: false }); pencil([[0, -300], [Math.sin(ma) * 32, -300 - Math.cos(ma) * 32]], { w: 2.4, col: L, pass2: false });
  poly([[-92, -480], [0, -700], [92, -480]], { wash: md === 'shop' ? '#5a5a62' : '#3a5a5a', washA: 1, w: 2.6, col: L }); pencil([[0, -700], [-46, -480]], { w: 1.6, col: '#6a8a8a', a: 0.6, pass2: false });
  if (md === 'kirche') { pencil([[0, -700], [0, -770]], { w: 6, col: AC.goldD, pass2: false }); pencil([[-22, -748], [22, -748]], { w: 6, col: AC.goldD, pass2: false }); }
  poly([[-46, 0], [-46, -150], [0, -196], [46, -150], [46, 0]], { wash: '#5a3a1a', washA: 1, w: 2.4, col: L }); pencil([[0, -190], [0, 0]], { w: 2, col: '#2a1a0a', pass2: false });
  if (md === 'kino') { rect(-150, -250, 300, 60, { wash: '#a8281e', washA: 1, w: 2.4, col: L }); txt('КИНО', 0, -220, 52 * s, { font: 'Osw', col: '#ffe8a8' });
    for (let q = 0; q < 12; q++) { const on = Math.floor(t * 6 + q) % 3 !== 0; ell(-140 + q * 25.5, -256, 5, 5, { wash: on ? '#fff0a0' : '#6a5a3a', washA: 1, line: false }); if (on) glow(-140 + q * 25.5, -256, 16, 'rgba(255,230,140,1)', 0.4); }
    [-170, 120].forEach((px, i) => { rect(px, -170, 50, 90, { wash: AC.paper, washA: 1, w: 2, col: L }); rect(px + 6, -164, 38, 50, { wash: i ? '#2a4a8e' : '#c8582a', washA: 1, line: false }); ell(px + 25, -140, 10, 12, { wash: '#f2d8b0', washA: 1, line: false }); pencil([[px + 8, -104], [px + 42, -104]], { w: 3, col: L, pass2: false }); pencil([[px + 8, -94], [px + 34, -94]], { w: 2, col: L, pass2: false }); }); }
  if (md === 'shop') { rect(-170, -250, 340, 62, { wash: '#f2c020', washA: 1, w: 2.4, col: L }); txt('МАГАЗИН', 0, -219, 46 * s, { font: 'Osw', col: '#1a1a1a' });
    rect(-46, -150, 92, 150, { wash: 'rgba(200,230,250,0.75)', washA: 1, w: 2.4, col: L }); glow(0, -80, 90, 'rgba(255,250,220,1)', 0.25); [-190, 190].forEach(px => { rect(px - 34, -60, 68, 60, { wash: '#f2c020', washA: 1, w: 1.6, col: L }); txt('%', px, -30, 40 * s, { font: 'Osw', col: '#c8281e' }); }); }
  pop();
}

// ---------- лошадь (вправо), телега с поклажей
function horse(x, y, s, t, o = {}) {
  const L = AC.ink, c = o.col || '#7a4a2a', cd = lerpC(c, '#000000', 0.35), ph = (o.walk ?? t * 6); push(x, y, s, 0, o.flip || 1);
  for (let q = 0; q < 4; q++) { const lx = [-90, -60, 70, 100][q], sw = Math.sin(ph + (q % 2) * Math.PI + (q > 1 ? 0.6 : 0)) * 22; pencil([[lx, -150], [lx + sw * 0.4, -80], [lx + sw, -12]], { w: 16, col: q % 2 ? cd : c, pass2: false }); rect(lx + sw - 10, -16, 22, 16, { wash: '#2a1a0a', washA: 1, line: false }); }
  blob([[-130, -200], [-40, -230], [90, -226], [140, -190], [120, -130], [-20, -120], [-120, -140]], { wash: c, washA: 1, w: 2.4, col: L });
  blob([[96, -210], [130, -290], [170, -330], [210, -300], [200, -270], [160, -250], [140, -180]], { wash: c, washA: 1, w: 2.4, col: L }); ell(180, -308, 6, 6, { wash: L, washA: 1, line: false });
  pencil([[120, -250], [140, -310], [166, -338]], { w: 10, col: '#2a1a0a', pass2: false }); pencil([[-130, -196], [-170, -150 + Math.sin(t * 3) * 10], [-176, -100]], { w: 12, col: '#2a1a0a', pass2: false });
  if (o.harness !== false) { pencil([[110, -230], [-20, -200], [-150, -160]], { w: 4, col: '#3a2010', pass2: false }); ell(116, -232, 22, 34, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#6a3a1a' }); }
  pop();
}
function cart(x, y, s, t, o = {}) {
  const L = AC.ink, rot = (o.roll ?? t * 3); push(x, y, s, 0, o.flip || 1);
  if (o.horse !== false) horse(330, 0, 0.9, t, { col: o.hcol, walk: o.walk });
  poly([[-220, -150], [220, -150], [200, -70], [-200, -70]], { wash: '#8a5a2a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 3; q++) pencil([[-210 + q * 2, -128 + q * 22], [210 - q * 2, -128 + q * 22]], { w: 1.2, col: '#4a2a10', a: 0.6, pass2: false });
  pencil([[200, -110], [330, -150]], { w: 6, col: '#5a3a1a', pass2: false });
  (o.load || ['trunk', 'bundle', 'chair']).forEach((it, i) => { const lx = -150 + i * 110;
    if (it === 'trunk') { rect(lx - 50, -230, 100, 80, { wash: '#6a3a1a', washA: 1, w: 2, col: L }); rect(lx - 50, -230, 100, 20, { wash: '#4a2410', washA: 1, w: 1.6, col: L }); rect(lx - 8, -214, 16, 14, { wash: AC.goldL, washA: 1, w: 1, col: L }); }
    else if (it === 'bundle') blob([[lx - 50, -150], [lx - 40, -230], [lx + 20, -250], [lx + 50, -200], [lx + 44, -150]], { wash: o.bcol || '#c8583a', washA: 1, w: 2, col: L });
    else if (it === 'chair') { pencil([[lx - 30, -150], [lx - 30, -260]], { w: 5, col: '#4a2a10', pass2: false }); pencil([[lx + 30, -150], [lx + 30, -210]], { w: 5, col: '#4a2a10', pass2: false }); rect(lx - 34, -214, 68, 10, { wash: '#7a4a1a', washA: 1, w: 1.4, col: L }); rect(lx - 34, -262, 10, 50, { wash: '#7a4a1a', washA: 1, w: 1.4, col: L }); }
    else if (it === 'clock') { rect(lx - 20, -300, 40, 150, { wash: '#5a2a10', washA: 1, w: 2, col: L }); ell(lx, -270, 16, 16, { wash: AC.paper, washA: 1, w: 1.4, col: L }); }
    else if (it === 'sack') blob([[lx - 40, -150], [lx - 34, -220], [lx + 34, -224], [lx + 40, -150]], { wash: '#d8c8a0', washA: 1, w: 2, col: L });
    else if (it === 'hay') blob([[lx - 70, -150], [lx - 50, -240], [lx + 50, -250], [lx + 70, -150]], { wash: AC.reed, washA: 1, w: 2, col: '#8a6a2a' }); });
  [[-150, -60], [140, -60]].forEach(([wx, wy]) => { ell(wx, wy, 60, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#4a2a10' }); for (let q = 0; q < 6; q++) { const a = rot + q / 6 * Math.PI; pencil([[wx + Math.cos(a) * 56, wy + Math.sin(a) * 56], [wx - Math.cos(a) * 56, wy - Math.sin(a) * 56]], { w: 4, col: '#5a3a1a', pass2: false }); } ell(wx, wy, 12, 12, { wash: '#2a1a0a', washA: 1, line: false }); });
  pop();
}
// ---------- шатёр лагеря (1709–1713): холст, полосы, вымпел синий с жёлтым
function tentS(x, y, s, t, o = {}) { const L = AC.ink; push(x, y, s, 0, o.flip || 1);
  poly([[-160, 0], [-20, -230], [0, -240], [170, 0]], { wash: o.col || '#e8dcc0', washA: 1, w: 2.4, col: L }); poly([[-160, 0], [-20, -230], [-60, 0]], { wash: lerpC(o.col || '#e8dcc0', '#6a5a40', 0.25), washA: 1, w: 1.6, col: L });
  for (let q = 1; q < 4; q++) pencil([[-20 + q * 6, -230 + q * 4], [-60 + q * 56, 0]], { w: 1.4, col: '#8a7a5a', a: 0.6, pass2: false });
  poly([[-10, 0], [10, -110], [40, 0]], { wash: '#2a1e14', washA: 1, w: 1.6, col: L }); pencil([[0, -240], [0, -330]], { w: 4, col: '#4a2a10', pass2: false });
  const wv = Math.sin(t * 5) * 8; poly([[0, -330], [70, -318 + wv], [60, -306 + wv * 0.6], [0, -300]], { wash: o.flag || AC.swe, washA: 1, w: 1.6, col: L }); pencil([[0, -315], [66, -312 + wv * 0.8]], { w: 5, col: o.flag2 || AC.sweY, pass2: false });
  pencil([[-160, 0], [-200, 20]], { w: 1.4, col: '#6a5a40', pass2: false }); pencil([[170, 0], [210, 20]], { w: 1.4, col: '#6a5a40', pass2: false }); pop(); }
// ---------- люди эпох
const swede = (x, y, s, t, sd, o = {}) => human(x, y, s, t, Object.assign({ body: AC.swe, skin: '#ecc8a0', hat: 'tricorn', legs: '#d8b830', armR: 'hold', prop: 'stick', seed: sd, face: 'calm' }, o));
const turk = (x, y, s, t, sd, o = {}) => human(x, y, s, t, Object.assign({ body: AC.otto, skin: '#c89068', hat: 'turban', legs: '#3a2a4a', armR: 'hold', prop: 'spear', seed: sd, face: 'calm', beard: 1 }, o));
const colonist = (x, y, s, t, sd, o = {}) => human(x, y, s, t, Object.assign({ body: '#4a5a3a', skin: '#ecc8a0', hat: 'cap', legs: '#3a3024', armR: 'hold', seed: sd, face: 'smile' }, o));

// ---------- карта: Молдова, Днестр, Прут, Бык (рисуем сами — в Natural Earth его нет)
const ALAB = [[28.35, 47.45, 'МОЛДОВА', 38], [31.8, 48.6, 'УКРАИНА', 44], [25.6, 46.2, 'РУМЫНИЯ', 40], [31.0, 45.7, 'Чёрное море', 42, { hand: true, col: '#2a5a6a' }],
  [28.95, 47.52, 'Днестр', 30, { hand: true, col: '#2a5a8a' }], [27.85, 46.95, 'Прут', 28, { hand: true, col: '#2a5a8a' }], [38.6, 51.6, 'РОССИЯ', 40], [20.5, 51.8, 'ПОЛЬША', 40], [12.0, 51.4, 'ГЕРМАНИЯ', 42], [24.5, 43.3, 'БОЛГАРИЯ', 36]];
function aneniMap(t, c, o = {}) { const V = MAPFLY.view(c, { cy: o.cy || 980, cx: o.cx ?? 540 });
  MAPFLY.base(t, V, { fills: o.fills, labels: o.labels || ALAB, mountains: [], zNear: [60, 120], tint: o.tint, land: o.land,
    detail: (V2, tt) => { if (V2.z < 90) return; const S0p = BYK.map(V2.P); ctx.save(); ctx.strokeStyle = '#3e8fc2'; ctx.lineCap = 'round'; ctx.globalAlpha = clamp((V2.z - 90) / 120) * 0.9; ctx.lineWidth = clamp(V2.z / 160, 1.4, 5); ctx.beginPath(); S0p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore();
      if (V2.z > 300) { const [bx, by] = V2.P([29.05, 46.93]); txt('Бык', bx, by + 26, 26, { col: '#2a5a8a', a: clamp((V2.z - 300) / 200) }); } if (o.detail) o.detail(V2, tt); } });
  return V; }

// ---------- отмотка «шахматный колодец»: Том делает полный оборот, вокруг назад крутятся кольца-доски, летят фигуры и годы,
//            в конце огромный конь прыгает в камеру — тёмная грива — вспышка (≈ 0,1 с) → 1709
function wTunnelAnn(t, u, cat) {
  screenFill('#120e0c', 1);
  const cx = 540, cy = 900, p = u / (S1.tunnel - S0.tunnel);
  for (let k = 0; k < 10; k++) { const ph = (u * 0.9 + k / 10) % 1, z = Math.pow(ph, 2.2), R = 50 + z * 1500, a = Math.min(1, ph * 2.4) * (1 - ph * 0.2), rot = -t * (k % 2 ? 1.1 : 0.8) - k * 0.4;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.globalAlpha = a; const n = 8, cs = 2 * R / n, th = 12 + z * 160;
    for (let side = 0; side < 4; side++) { ctx.save(); ctx.rotate(side * Math.PI / 2); for (let i = 0; i < n; i++) { ctx.fillStyle = (i + k + side) % 2 ? AC.blk : AC.gold; ctx.fillRect(-R + i * cs, -R - th, cs + 0.5, th); } ctx.restore(); }
    ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 2 + z * 5; ctx.strokeRect(-R - th, -R - th, 2 * (R + th), 2 * (R + th)); ctx.restore(); }
  glow(cx, cy, 240, 'rgba(255,214,140,0.9)', 0.25);
  const yrs = ['2026', '1965', '1944', '1940', '1929', '1889', '1713', '1709'];
  yrs.forEach((y, k) => { const ph = (u * 1.0 + k / yrs.length) % 1, z = Math.pow(ph, 2), a = k * 0.8 + u; txt(y, cx + Math.cos(a) * z * 600, cy + Math.sin(a) * z * 820, 20 + z * 110, { col: '#ffe8b8', font: 'Osw', a: (1 - ph) * 0.9 }); });
  ['knight', 'pawn', 'rook', 'king', 'pawn', 'queen'].forEach((kd, i) => { const ph = (u * 0.8 + i / 6) % 1, z = Math.pow(ph, 2), a = i * 1.1 - u; piece(kd, cx + Math.cos(a) * z * 700, cy + Math.sin(a) * z * 900 + 60, 0.15 + z * 1.0, i % 2 ? AC.gold : AC.blk, { rot: t * 2 + i }); });
  motes(40, [0, 0, 1080, 1920], AC.sand, t, 4890, { sp: -40, vx: 30, sz: 4, a: 0.6, wob: 40 });
  cat();
  const rush = sm(clamp((p - 0.6) / 0.26));                                               // конь прыгает в камеру
  if (rush > 0) { const sc = 0.3 + Math.pow(rush, 2.4) * 14; piece('knight', cx + 120 - rush * 140, cy + 260 + rush * 600 - Math.sin(rush * Math.PI) * 300, sc, AC.blk, { rot: -0.3 + rush * 0.3 }); }
  const fl = clamp((p - 0.9) / 0.1); if (fl > 0) screenFill('#fff4d8', fl);
}
WORLD.tunnel = wTunnelAnn;
DIR.tunnel.outfit = 'hoodieANN'; DIR.tunnel.grade = ['#5a3a10', 0.12]; DIR.tunnel.light = { side: 1, rim: '#ffd890' };
