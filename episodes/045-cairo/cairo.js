/* 045 Каир — общие детали: палитра «песок и золото, лазурь Нила, ночной индиго», глобус по смыслу (пунктир-подозрение
   «Тулон → Египет · НАПОЛЕОН?», наезд на Гизу: Нил, долина, пирамиды, огни Каира), Сфинкс в профиль и анфас (нос есть / отбит,
   свежая роспись, песок по шею, следы долот), пирамиды из блоков, Нил с фелюгами, пальмы, верблюд, ослик, минареты,
   бейдж-нить «СФИНКСУ ≈ N ЛЕТ · ВИДИТ: …», отмотка — песчаная буря: Том делает полный оборот, годы летят в песке. */
const CAC = { ink: '#1a1008', sand: '#e2bc7c', sandD: '#a87a40', sandL: '#f6e0ae', stone: '#d4ac72', stoneD: '#8a6236', stoneL: '#f2d8a2',
  nile: '#2a7ab0', nileD: '#0e3a5a', nileL: '#8ad0e8', lapis: '#1f4aa8', gold: '#e6b23a', goldL: '#ffe08a', goldD: '#8a5a10', night: '#10142e',
  nightL: '#2a2f5a', red: '#b8302a', redD: '#5a1210', green: '#4a8a3a', greenD: '#1e4a22', greenL: '#8ac86a', paper: '#f4e8cc', white: '#f6f0e0',
  terra: '#b8603a', wood: '#7a5230', woodD: '#3e2612', sky: '#8ac8e8', dusk: '#f08a4a' };

// ---------- глобус: пунктир Франция → Египет «НАПОЛЕОН?», наезд на Гизу
const CA_NILE = [[31.30, 29.40], [31.27, 29.70], [31.24, 29.90], [31.225, 30.0], [31.23, 30.06], [31.24, 30.12], [31.20, 30.20], [31.10, 30.35]];
const CA_ROS = [[31.10, 30.35], [30.85, 30.70], [30.60, 31.05], [30.40, 31.45]], CA_DAM = [[31.10, 30.35], [31.30, 30.70], [31.55, 31.05], [31.80, 31.45]];
function caDetail(pr, R, t) {
  const V = [[31.33, 29.40], [31.30, 29.95], [31.30, 30.12], [31.9, 31.5], [30.2, 31.5], [31.12, 30.12], [31.17, 29.95], [31.20, 29.40]];
  GLOBE.fill(pr(V), '#7aa85a');
  for (const L of [CA_NILE, CA_ROS, CA_DAM]) { const P = pr(L).filter(p => p && isFinite(p[0])); if (P.length > 1) { pencil(P, { w: 14, col: '#2a7ab0', pass2: false, gap: false }); pencil(P, { w: 4, col: '#8ad0e8', a: 0.7, pass2: false, gap: false }); } }
  const [cx, cy] = pr([[31.25, 30.05]])[0]; for (let q = 0; q < 60; q++) { const r = rng(45000 + q); ctx.fillStyle = 'rgba(255,224,150,0.9)'; ctx.fillRect(cx - 10 + r() * 150, cy - 90 + r() * 170, 6, 6); }
  const [gx, gy] = pr([[31.13, 29.98]])[0]; for (const [dx, h] of [[-40, 70], [10, 62], [50, 36]]) poly([[gx + dx - h * 0.8, gy], [gx + dx, gy - h], [gx + dx + h * 0.8, gy]], { wash: '#f0cf8a', washA: 1, w: 3, col: '#5a3a12' });
}
function caExtra(pr, R, t) {
  const A = [5.93, 43.12], B = [29.92, 31.2], C = [31.2, 30.04], pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * Math.PI) * 3]); }
  pts.push(C); const P = pr(pts).filter(p => p && isFinite(p[0])), k = clamp((t - 0.1) / 0.5); if (P.length < 2) return;
  const n = Math.max(2, Math.floor(P.length * k)), Q = P.slice(0, n); pencil(Q, { w: 14, col: 'rgba(200,40,30,0.35)', pass2: false, gap: false }); pencil(Q, { w: 6, col: '#ff5a4a', pass2: false, gap: true });
  if (R < 2600) { const [bx, by] = pr([A])[0]; if (isFinite(bx)) { ell(bx, by, 10, 10, { wash: '#fff6e0', washA: 1, w: 2, col: CAC.ink }); push(bx + 18, by - 30, 1); ctx.save(); ctx.font = '600 30px Osw'; const w = ctx.measureText('ТУЛОН 1798 · НАПОЛЕОН?').width + 22; ctx.fillStyle = 'rgba(16,10,8,0.85)'; ctx.fillRect(0, -22, w, 44); ctx.restore(); txt('ТУЛОН 1798 · НАПОЛЕОН?', w / 2, 0, 30, { col: '#ff8a7a', font: 'Osw' }); pop(); } }
}
const CA_GLOBE = { lon: 31.14, lat: 29.98, label: 'ГИЗА · СФИНКС', fromLon: 8, fromLat: 44, Rend: 24000, detail: caDetail, extra: caExtra };

// ---------- пирамида из блоков: светлая и теневая грани, ряды кладки, облицовка на вершине (o.cap), o.part — разобранная (0..1)
function pyramidCA(x, y, w, h, t, o = {}) { const L = CAC.ink, sd = o.side ?? 1, lit = o.lit || CAC.stoneL, dk = o.dk || CAC.stoneD; push(x, y, 1);
  const ax = (o.ax ?? 0) * w; const A = [ax, -h], Lb = [-w / 2, 0], Rb = [w / 2, 0], M = [ax + (o.depth ?? 0.12) * w * sd, 0];
  poly([A, Lb, M], { wash: sd > 0 ? lit : dk, washA: 1, w: 2.4, col: L }); poly([A, M, Rb], { wash: sd > 0 ? dk : lit, washA: 1, w: 2.4, col: L });
  const rows = o.rows || 18; for (let q = 1; q < rows; q++) { const f = q / rows, yy = -h * (1 - f), xl = lerp(ax, -w / 2, f), xr = lerp(ax, w / 2, f), xm = lerp(ax, M[0], f);
    pencil([[xl, yy], [xm, yy]], { w: 1.4, col: L, a: 0.35, pass2: false }); pencil([[xm, yy], [xr, yy]], { w: 1.4, col: '#000', a: 0.25, pass2: false });
    if (o.blocks !== false && q % 2 === 0) for (let b = 0; b < 6; b++) { const bx = lerp(xl, xm, (b + 0.5) / 6); pencil([[bx, yy], [bx, yy + h / rows]], { w: 1, col: L, a: 0.22, pass2: false }); } }
  if (o.cap) { const f = 0.22; poly([A, [lerp(ax, -w / 2, f), -h * (1 - f)], [lerp(ax, M[0], f), -h * (1 - f)]], { wash: '#f8ecd0', washA: 1, w: 1.6, col: L }); }
  if (o.part) { const f = o.part; for (let q = 0; q < 10; q++) { const r = rng(45100 + q); if (r() > f) continue; rect(-w / 2 + r() * w * 0.9, -h * 0.2 * r() - 20, 40, 26, { wash: CAC.stone, washA: 1, w: 1.4, col: L }); }
    poly([[-w * 0.18 + ax * 0.5, -h * (1 - f * 0.6)], [w * 0.16 + ax * 0.5, -h * (1 - f * 0.6)], [ax, -h]], { wash: o.skyCol || CAC.sky, washA: 1, line: false }); }
  pop(); }

// ---------- Сфинкс в профиль (голова слева): o.nose 0..1, o.fresh — свежая роспись, o.sand 0..1 — засыпан, o.flip
function sphinxSide(x, y, s, t, o = {}) { const L = CAC.ink, c = o.col || (o.fresh ? '#d4884a' : CAC.stone), cd = o.colD || (o.fresh ? '#8a4220' : CAC.stoneD); push(x, y, s, 0, o.flip || 1);
  for (const dx of [-380, -330]) { const p = blob([[dx, 0], [dx, -34], [dx + 30, -48], [dx + 210, -50], [dx + 230, 0]], { wash: c, washA: 1, w: 2.4, col: L }); for (let q = 0; q < 3; q++) pencil([[dx + 4, -10 - q * 9], [dx + 18, -12 - q * 9]], { w: 1.6, col: L, a: 0.6, pass2: false }); }
  const body = blob([[-170, 0], [-160, -120], [-80, -150], [110, -146], [250, -126], [340, -80], [372, 0]], { wash: c, washA: 1, w: 2.6, col: L });
  shadeG(body.path, 0, -150, 0, 0, cd, 0.45); for (let q = 0; q < 7; q++) pencil([[-150 + q * 6, -20 - q * 18], [340 - q * 12, -16 - q * 17]], { w: 1.6, col: cd, a: 0.55, pass2: false });
  ell(270, -70, 90, 66, { wash: c, washA: 1, w: 2.2, col: L }); pencil([[370, -10], [360, -60], [300, -40], [260, -14]], { w: 7, col: cd, pass2: false });
  for (let q = 0; q < 6; q++) pencil([[-40 + q * 50, -140 + Math.abs(q - 2) * 3], [-30 + q * 50, -118]], { w: 1.4, col: L, a: 0.4, pass2: false });
  const ch = blob([[-140, -40], [-240, -60], [-260, -160], [-220, -200], [-150, -180], [-120, -120]], { wash: c, washA: 1, w: 2.4, col: L }); shadeG(ch.path, -260, 0, -120, 0, cd, 0.3);
  // голова: немес, лицо, нос
  const hx = -232, hy = -258; const nm = blob([[hx - 30, hy - 70], [hx + 40, hy - 80], [hx + 80, hy - 40], [hx + 90, hy + 70], [hx + 40, hy + 100], [hx - 6, hy + 60]], { wash: o.fresh ? CAC.gold : c, washA: 1, w: 2.4, col: L });
  for (let q = 0; q < 7; q++) pencil([[hx + 10 + q * 10, hy - 72 + q * 4], [hx + 20 + q * 10, hy + 90 - q * 2]], { w: o.fresh ? 6 : 2, col: o.fresh ? CAC.lapis : cd, a: o.fresh ? 0.9 : 0.6, pass2: false });
  const face = blob([[hx - 30, hy - 66], [hx - 44, hy - 40], [hx - 52, hy + 4], [hx - 50, hy + 30], [hx - 40, hy + 54], [hx - 10, hy + 70], [hx + 14, hy + 40], [hx + 10, hy - 50]], { wash: o.fresh ? '#c0603a' : c, washA: 1, w: 2.4, col: L });
  shadeG(face.path, hx - 50, 0, hx + 14, 0, '#000', 0.12);
  blob([[hx - 44, hy - 18], [hx - 30, hy - 28], [hx - 12, hy - 22], [hx - 22, hy - 12], [hx - 38, hy - 12]], { wash: o.fresh ? '#f6eedc' : CAC.stoneL, washA: 1, w: 1.6, col: L });
  ell(hx - 32, hy - 19, 5, 5, { wash: '#1a1008', washA: 0.9, line: false }); pencil([[hx - 46, hy - 34], [hx - 30, hy - 38], [hx - 12, hy - 34]], { w: 3, col: o.fresh ? '#1a1008' : cd, pass2: false });
  if (o.fresh) pencil([[hx - 12, hy - 22], [hx + 8, hy - 26]], { w: 3, col: '#1a1008', pass2: false });
  const nk = o.nose ?? 1; if (nk > 0) { push(hx - 52, hy + 4, 1); poly([[0, -26], [-22 * nk, 10], [0, 14]], { wash: o.fresh ? '#c0603a' : c, washA: 1, w: 2.2, col: L }); pop(); }
  else { blob([[hx - 54, hy - 20], [hx - 44, hy - 26], [hx - 40, hy + 14], [hx - 52, hy + 18]], { wash: cd, washA: 1, w: 1.6, col: L }); pencil([[hx - 46, hy - 14], [hx - 44, hy + 10]], { w: 1.4, col: L, a: 0.7, pass2: false }); }
  blob([[hx - 52, hy + 26], [hx - 40, hy + 24], [hx - 32, hy + 30], [hx - 40, hy + 38], [hx - 50, hy + 36]], { wash: o.fresh ? '#8a2a1a' : cd, washA: 1, w: 1.4, col: L }); pencil([[hx + 4, hy - 64], [hx - 20, hy - 76]], { w: 6, col: o.fresh ? CAC.gold : cd, pass2: false });
  if (o.sand) { const lv = -o.sand * 270; const sd = blob([[-520, 40], [-500, lv + 40], [-300, lv - 10], [-100, lv + 20], [160, lv - 20], [420, lv + 30], [520, 40]], { wash: o.sandCol || CAC.sand, washA: 1, w: 2.4, col: L });
    shadeG(sd.path, 0, lv, 0, 40, CAC.sandD, 0.35); ell(-230, lv + 10, 150, 22, { wash: '#8a5a2a', washA: 0.35, line: false }); for (let q = 0; q < 6; q++) pencil([[-460 + q * 160, lv + 40 + (q % 2) * 20], [-380 + q * 160, lv + 30 + (q % 2) * 20]], { w: 2, col: CAC.sandD, a: 0.6, pass2: false }); }
  pop(); }

// ---------- Сфинкс анфас (крупно, голова): o.nose 0..1 (0 — отбит), o.marks 0..1 — следы долот, o.fresh — роспись, o.chip — летящие осколки (время)
function sphinxHead(x, y, s, t, o = {}) { const L = CAC.ink, c = o.fresh ? '#c8804a' : CAC.stone, cd = o.fresh ? '#8a4a24' : CAC.stoneD, f = !!o.fresh; push(x, y, s, o.rot || 0);
  for (const sx of [-1, 1]) { const P = [[sx * 130, -170], [sx * 275, -60], [sx * 282, 150], [sx * 305, 330], [sx * 150, 330], [sx * 128, 100]]; const w = blob(P, { wash: f ? CAC.gold : c, washA: 1, w: 2.8, col: L }); shadeG(w.path, sx * 120, 0, sx * 300, 0, cd, 0.35);
    for (let q = 0; q < 9; q++) { const yy = -110 + q * 50; pencil([[sx * 124, yy], [sx * (250 + Math.min(q, 4) * 6), yy + 20]], { w: f ? 14 : 3, col: f ? CAC.lapis : cd, a: f ? 0.9 : 0.55, pass2: false }); } }
  const top = blob([[-140, -140], [-172, -196], [-120, -246], [0, -262], [120, -246], [172, -196], [140, -140], [0, -160]], { wash: f ? CAC.gold : c, washA: 1, w: 2.8, col: L });
  for (let q = 0; q < 6; q++) pencil([[-146 + q * 8, -158 - q * 16], [0, -168 - q * 17], [146 - q * 8, -158 - q * 16]], { w: f ? 12 : 3, col: f ? CAC.lapis : cd, a: f ? 0.85 : 0.55, pass2: false });
  pencil([[-140, -150], [0, -170], [140, -150]], { w: 14, col: f ? '#c8902a' : cd, pass2: false });
  for (const sx of [-1, 1]) { blob([[sx * 126, -70], [sx * 164, -90], [sx * 176, -20], [sx * 150, 30], [sx * 128, 10]], { wash: c, washA: 1, w: 2.4, col: L }); pencil([[sx * 140, -60], [sx * 152, -6]], { w: 2, col: L, a: 0.6, pass2: false }); }
  const face = blob([[-128, -140], [-136, -40], [-120, 80], [-80, 160], [0, 190], [80, 160], [120, 80], [136, -40], [128, -140], [0, -152]], { wash: c, washA: 1, w: 2.8, col: L });
  shadeG(face.path, 0, -150, 0, 190, cd, 0.3); if (!f) { for (let q = 0; q < 8; q++) { const r = rng(45200 + q); pencil([[-110 + r() * 200, -120 + r() * 280], [-100 + r() * 200, -118 + r() * 280]], { w: 1.4, col: cd, a: 0.5, pass2: false }); } }
  for (const sx of [-1, 1]) { blob([[sx * 26, -60], [sx * 50, -74], [sx * 86, -70], [sx * 104, -56], [sx * 84, -44], [sx * 44, -44]], { wash: f ? '#f4ead0' : CAC.stoneL, washA: 1, w: 2.2, col: L });
    ell(sx * 64, -58, 12, 11, { wash: f ? '#1a1008' : cd, washA: 1, line: false }); pencil([[sx * 20, -92], [sx * 64, -106], [sx * 112, -92]], { w: 5, col: f ? '#1a1008' : cd, pass2: false });
    if (f) pencil([[sx * 104, -56], [sx * 136, -60]], { w: 5, col: '#1a1008', pass2: false }); }
  const nk = clamp(o.nose ?? 1);
  if (nk > 0.02) { const nose = blob([[-12, -50], [-34, 30 * nk + 4], [-26, 40], [0, 46], [26, 40], [34, 30 * nk + 4], [12, -50]], { wash: c, washA: 1, w: 2.4, col: L }); shadeG(nose.path, -34, 0, 34, 0, cd, 0.3);
    ell(-12, 38, 6, 4, { wash: '#2a1a10', washA: 0.7, line: false }); ell(12, 38, 6, 4, { wash: '#2a1a10', washA: 0.7, line: false }); }
  if (nk < 1) { const br = blob([[-24, -36], [-40, 24], [-22, 50], [0, 44], [22, 50], [40, 24], [24, -36], [0, -44]], { wash: lerpC(cd, c, 0.3), washA: 1 - nk, w: 2, col: L, a: 1 - nk });
    hatch(br.path, br.bb, { gap: 7, ang: 0.8, col: '#3a2410', a: 0.5 * (1 - nk), w: 1.4 });
    if (o.marks) { const k = o.marks; for (const [x1, y1, x2, y2] of [[-4, -40, -2, 10], [8, 18, 10, 46]]) { pencil([[x1, y1], [lerp(x1, x2, k), lerp(y1, y2, k)]], { w: 5, col: '#1a0c04', pass2: false }); }
      if (k > 0.5) { ell(-3, -40, 7, 7, { wash: '#1a0c04', washA: 1, line: false }); ell(9, 46, 7, 7, { wash: '#1a0c04', washA: 1, line: false }); } } }
  blob([[-56, 90], [-20, 80], [0, 86], [20, 80], [56, 90], [30, 108], [0, 112], [-30, 108]], { wash: f ? '#8a2a1a' : cd, washA: 1, w: 2.2, col: L });
  if (o.chip) { const k = o.chip; for (let q = 0; q < 9; q++) { const r = rng(45300 + q), a = -1.9 + r() * 1.6, d = k * (80 + r() * 260); rect(Math.cos(a) * d - 8, 10 + Math.sin(a) * d + k * k * 220, 14 + r() * 14, 10 + r() * 10, { wash: CAC.stone, washA: 1 - k * 0.5, w: 1.2, col: L }); } }
  pop(); }

// ---------- Нил, фелюга, пальма, верблюд, ослик, минарет, купол
function nileBand(x0, x1, y0, y1, t, o = {}) { const L = CAC.ink; const g = rect(x0, y0, x1 - x0, y1 - y0, { wash: o.col || CAC.nile, washA: 1, line: false }); shadeG(g.path, 0, y0, 0, y1, o.colD || CAC.nileD, 0.5);
  for (let q = 0; q < 26; q++) { const r = rng((o.seed || 45400) + q), xx = x0 + ((r() * (x1 - x0) + t * (o.flow ?? 30)) % (x1 - x0)), yy = y0 + 10 + r() * (y1 - y0 - 20); pencil([[xx, yy], [xx + 30 + r() * 40, yy + 1]], { w: 2.4, col: o.hl || CAC.nileL, a: 0.6, pass2: false }); }
  if (o.reeds !== false) for (let q = 0; q < 18; q++) { const r = rng(45450 + q), xx = x0 + r() * (x1 - x0), yy = y0 + (r() > 0.5 ? 6 : y1 - y0 - 4); pencil([[xx, yy], [xx + 6 + Math.sin(t * 2 + q) * 4, yy - 40 - r() * 30]], { w: 2.4, col: CAC.greenD, pass2: false }); } }
function felucca(x, y, s, t, o = {}) { const L = CAC.ink; push(x, y + Math.sin(t * 2 + x) * 3, s, 0, o.flip || 1);
  blob([[-90, -10], [90, -10], [70, 16], [-70, 16]], { wash: o.hull || CAC.wood, washA: 1, w: 2.2, col: L }); pencil([[-90, -10], [90, -10]], { w: 3, col: CAC.goldL, a: 0.6, pass2: false });
  pencil([[0, -10], [0, -190]], { w: 4, col: CAC.woodD, pass2: false }); pencil([[-60, -20], [40, -230]], { w: 3, col: CAC.woodD, pass2: false });
  const sl = blob([[-56, -26], [38, -224], [60, -40]], { wash: o.sail || '#f6efe0', washA: 1, w: 2.2, col: L }); shadeG(sl.path, -56, 0, 60, 0, '#b8a888', 0.3);
  if (o.crew !== false) human(-40, -8, 0.32, t, { body: '#f4f0e6', hair: '#1a1410', legs: '#3a3028', armR: 'oar', prop: 'oar', seed: (x | 0) + 7, face: 'calm', hat: 'turban' });
  pop(); }
function palmCA(x, y, s, t, o = {}) { const L = CAC.ink; push(x, y, s);
  const bend = o.bend ?? 0.12; const P = []; for (let q = 0; q <= 8; q++) P.push([Math.sin(q / 8 * 1.6) * 60 * bend * 6, -q * 50]); pencil(P, { w: 22, col: '#6a4a2a', pass2: false });
  for (let q = 1; q < 8; q++) pencil([[P[q][0] - 10, P[q][1]], [P[q][0] + 10, P[q][1] - 6]], { w: 2, col: '#3a2412', a: 0.7, pass2: false });
  const [tx, ty] = P[8]; for (let q = 0; q < 8; q++) { const a = -Math.PI + q / 7 * Math.PI + Math.sin(t * 1.5 + q + x) * 0.05, ln = 150 + (q % 2) * 40;
    const ex = tx + Math.cos(a) * ln, ey = ty + Math.sin(a) * ln * 0.55 + 40; blob([[tx, ty], [lerp(tx, ex, 0.5), lerp(ty, ey, 0.5) - 30], [ex, ey], [lerp(tx, ex, 0.5), lerp(ty, ey, 0.5) - 6]], { wash: q % 2 ? (o.leaf || CAC.green) : (o.leafD || CAC.greenD), washA: 1, w: 1.6, col: L }); }
  for (let q = 0; q < 5; q++) ell(tx - 20 + q * 10, ty + 18 + (q % 2) * 8, 9, 11, { wash: '#a8501a', washA: 1, w: 1.2, col: L }); pop(); }
function camelCA(x, y, s, t, o = {}) { push(x, y, s, 0, o.flip || 1); const st = Math.sin(t * 4 + x) * (o.walk ? 12 : 0), L = CAC.ink, c = o.col || '#c89458';
  for (const [lx, ph] of [[-62, 0], [-40, 1], [52, 1], [74, 0]]) pencil([[lx, -86], [lx + (ph ? st : -st), 0]], { w: 11, col: lerpC(c, '#000000', 0.2), pass2: false });
  blob([[-92, -84], [-70, -150], [-34, -176], [-6, -140], [26, -172], [60, -150], [96, -90], [60, -70], [-60, -70]], { wash: c, washA: 1, w: 2.2, col: L });
  pencil([[86, -110], [122, -176], [150, -190]], { w: 22, col: c, pass2: false }); ell(166, -192, 26, 15, { wash: c, washA: 1, w: 1.8, col: L }); ell(172, -198, 3, 3, { wash: L, washA: 1, line: false });
  if (o.saddle !== false) { rect(-50, -190, 100, 26, { wash: o.cloth || CAC.red, washA: 1, w: 1.6, col: L }); for (let q = 0; q < 5; q++) pencil([[-46 + q * 22, -190], [-40 + q * 22, -164]], { w: 3, col: CAC.gold, a: 0.8, pass2: false }); for (const dx of [-40, 40]) pencil([[dx, -164], [dx + 4, -120]], { w: 3, col: CAC.goldD, pass2: false }); }
  pop(); }
function donkeyCA(x, y, s, t, o = {}) { push(x, y, s, 0, o.flip || 1); const L = CAC.ink, c = o.col || '#8a8078', st = Math.sin(t * 5 + x) * (o.walk ? 8 : 0);
  for (const [lx, ph] of [[-40, 0], [-24, 1], [30, 1], [46, 0]]) pencil([[lx, -50], [lx + (ph ? st : -st), 0]], { w: 8, col: lerpC(c, '#000', 0.2), pass2: false });
  blob([[-56, -50], [-50, -96], [40, -100], [64, -60], [40, -46], [-40, -46]], { wash: c, washA: 1, w: 2, col: L }); blob([[50, -90], [86, -126], [108, -104], [84, -80]], { wash: c, washA: 1, w: 1.8, col: L });
  for (const dx of [0, 12]) blob([[82 + dx, -122], [76 + dx, -160], [92 + dx, -124]], { wash: c, washA: 1, w: 1.4, col: L }); ell(98, -110, 3, 3, { wash: L, washA: 1, line: false });
  if (o.load) for (const dx of [-30, 10]) blob([[dx, -96], [dx + 36, -96], [dx + 40, -60], [dx - 4, -60]], { wash: o.load, washA: 1, w: 1.8, col: L });
  pop(); }
function minaretCA(x, y, s, o = {}) { const L = CAC.ink, c = o.col || '#e8d4a8', cd = o.colD || '#a88a5a'; push(x, y, s);
  rect(-30, -300, 60, 300, { wash: c, washA: 1, w: 2, col: L }); rect(-40, -310, 80, 16, { wash: cd, washA: 1, w: 1.6, col: L }); rect(-24, -440, 48, 130, { wash: c, washA: 1, w: 2, col: L });
  rect(-34, -450, 68, 14, { wash: cd, washA: 1, w: 1.6, col: L }); rect(-16, -530, 32, 80, { wash: c, washA: 1, w: 1.8, col: L }); blob([[-20, -530], [0, -580], [20, -530]], { wash: o.cap || CAC.green, washA: 1, w: 1.6, col: L });
  pencil([[0, -580], [0, -604]], { w: 2, col: L, pass2: false }); ell(0, -608, 5, 5, { wash: CAC.gold, washA: 1, w: 1, col: L });
  for (let q = 0; q < 4; q++) rect(-8, -280 + q * 60, 16, 26, { wash: o.win || '#3a2a1a', washA: 1, w: 1, col: L }); pop(); }
function domeCA(x, y, w, h, o = {}) { const L = CAC.ink; rect(x - w / 2, y - h * 0.6, w, h * 0.6, { wash: o.col || '#e2cc9a', washA: 1, w: 2, col: L });
  blob([[x - w * 0.45, y - h * 0.6], [x - w * 0.4, y - h * 1.1], [x, y - h * 1.35], [x + w * 0.4, y - h * 1.1], [x + w * 0.45, y - h * 0.6]], { wash: o.dome || '#c8b088', washA: 1, w: 2, col: L });
  for (let q = 0; q < 3; q++) rect(x - w * 0.3 + q * w * 0.25, y - h * 0.45, w * 0.12, h * 0.25, { wash: o.win || '#3a2a1a', washA: 1, w: 1, col: L }); }

// ---------- бейдж-нить «СФИНКСУ ≈ N ЛЕТ · ВИДИТ: …» (левый верх, рядом с годом), иконка — голова Сфинкса (нос — по эпохе)
const CA_AGE = { carve: ['0 ЛЕТ', 'КАМЕНОТЁСОВ', 1], sand: ['≈ 1100 ЛЕТ', 'ПЕСОК ПО ШЕЮ', 1], qahira: ['≈ 3500 ЛЕТ', 'НОВЫЙ ГОРОД', 1], citadel: ['≈ 3700 ЛЕТ', 'РАЗБОР ПИРАМИД', 1],
  napoleon: ['≈ 4300 ЛЕТ', 'АРМИЮ', 0], norden: ['≈ 4200 ЛЕТ', 'ХУДОЖНИКА', 0], answer: ['≈ 3900 ЛЕТ', 'ДОЛОТО', 1], today: ['≈ 4500 ЛЕТ', 'ФАСТФУД', 0] };
function caBadge(t, name) { const S = CA_AGE[name]; if (!S || t < S0[name] + 0.25 || (typeof CA_MAPON !== 'undefined' && CA_MAPON(t))) return; const k = popK(t, S0[name] + 0.25, 0.3);
  push(178, 366, 0.76 * k, -0.03); rect(-150, -96, 300, 192, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: CAC.gold });
  sphinxHead(-96, 6, 0.2, t, { nose: name === 'answer' ? 1 - clamp((t - EV.answer) / 0.3) : S[2] });
  txt('СФИНКСУ', 44, -64, 22, { col: CAC.goldL, font: 'Osw' }); txt(S[0], 44, -22, S[0].length > 8 ? 34 : 40, { col: CAC.paper, font: 'Osw' });
  txt('ВИДИТ:', 44, 20, 18, { col: CAC.goldL, font: 'Osw' }); txt(S[1], 44, 54, S[1].length > 9 ? 21 : 28, { col: '#ffb07a', font: 'Osw' }); pop(); }

// ---------- плашка-подпись (как bkPlate): две строки, ширина по тексту
function caPlate(t, t0, x, y, s, l1, l2, o = {}) { if (t < t0) return; const k = popK(t, t0, 0.3); push(x, y, s * k, o.rot ?? -0.03);
  ctx.save(); ctx.font = `700 ${(o.size || 44) / S}px Osw`; const w1 = ctx.measureText(l1).width * S; ctx.font = `600 ${(o.size2 || 28) / S}px Osw`; const w2 = l2 ? ctx.measureText(l2).width * S : 0; ctx.restore();
  const w = Math.max(w1, w2) + 60, h = l2 ? 120 : 76; rect(-w / 2, -h / 2, w, h, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: o.col || CAC.gold });
  txt(l1, 0, l2 ? -18 : 2, o.size || 44, { col: o.c1 || CAC.paper, font: 'Osw' }); if (l2) txt(l2, 0, 30, o.size2 || 28, { col: o.c2 || CAC.goldL, font: 'Osw' }); pop(); }

// ---------- отмотка: песчаная буря — вихрь песка, годы летят в нём, Том делает полный оборот; выход — вспышка солнца
function wTunnelCA(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel);
  lay(30, () => scr(() => { const g = ctx.createRadialGradient(540, 980, 60, 540, 980, 1300); g.addColorStop(0, '#ffe0a0'); g.addColorStop(0.4, '#d8803a'); g.addColorStop(0.75, '#8a3a1a'); g.addColorStop(1, '#2a0e06'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let q = 0; q < 140; q++) { const r = rng(45500 + q), a = r() * 6.283 + p * (3 + r() * 3), rr = 120 + r() * 1100, ln = 0.1 + r() * 0.25;
      const P = []; for (let i = 0; i <= 6; i++) { const b = a + i / 6 * ln; P.push([540 + Math.cos(b) * rr, 980 + Math.sin(b) * rr * 1.2]); } pencil(P, { w: 2 + r() * 6, col: r() > 0.45 ? '#ffe8b0' : '#5a2a0e', a: 0.4 + r() * 0.45, pass2: false, gap: false }); }
    const yrs = ['2026', '1798', '1737', '1378', '1176', '969', '1400 до н. э.', '2500 до н. э.']; yrs.forEach((y, k) => { const ph = (p * 1.2 + k / yrs.length) % 1, z = Math.pow(ph, 2), b = k * 0.8 - p * 3;
      txt(y, 540 + Math.cos(b) * (440 + z * 420), 980 + Math.sin(b) * (460 + z * 600), 24 + z * 100, { col: '#3a1e08', font: 'Osw', a: 0.85 * (1 - ph * 0.6) }); });
    push(540, 980, 0.55 + p * 0.5, p * 6.283); sphinxHead(0, 0, 1, t, { nose: 1 - p }); pop(); ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#c8803a'; ctx.fillRect(0, 0, W, H); ctx.restore(); }));
  lay(1, () => cat());
  scr(() => { if (p > 0.75) { const k = sm((p - 0.75) / 0.25); ctx.save(); ctx.globalAlpha = k; const g = ctx.createRadialGradient(540, 900, 20, 540, 900, 200 + k * 1500); g.addColorStop(0, '#fffbe8'); g.addColorStop(0.5, '#ffd88a'); g.addColorStop(1, 'rgba(240,180,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } });
}
WORLD.tunnel = wTunnelCA;
DIR.tunnel = { outfit: 'hoodieCAI', light: { side: 1, rim: '#ffe0a0' }, grade: ['#3a2008', 0.08], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.75, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), a = -6.283 * sm(clamp(p / 0.75)), R = 300;
    return Object.assign(b, { x: 540 + Math.sin(a) * R, y: 980 - Math.cos(a) * R + 20, s: 0.78, rot: a, look: [0, -0.4], hand: [150, -380], handF: [-150, -380], tailUp: true, watchInHand: true, glow: 0.3, spin: p * 4 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 0.9, 540, 940, 0.08], [S1.tunnel, 540, 920, 0.16]] };

// ---------- конь (из 020, голова вправо), борзая-тесем, колесница, двойная корона
function horseCA(x, y, s, t, o = {}) { push(x, y, s, 0, o.flip || 1); const L = CAC.ink, c = o.col || '#7a4a24', st = Math.sin(t * (o.walk || 0) * 6);
  for (const [lx, ph] of [[-70, 0], [-50, 1.5], [60, 0.8], [80, 2.3]]) pencil([[lx, -110], [lx + Math.sin(ph + t * (o.walk || 0) * 6) * 12, -10], [lx + 4 + Math.sin(ph + t * (o.walk || 0) * 6) * 14, 0]], { w: 10, col: lerpC(c, '#000000', 0.3), pass2: false });
  blob([[-100, -110], [-90, -170], [0, -180], [80, -170], [110, -130], [90, -100], [-60, -96]], { wash: c, washA: 1, w: 2.2, col: L });
  const hd = o.graze ? [[80, -160], [130, -120], [150, -60], [176, -50], [170, -80], [140, -150], [110, -130]] : [[80, -160], [120, -230], [150, -250], [180, -230], [176, -210], [140, -190], [110, -130]];
  blob(hd, { wash: c, washA: 1, w: 2.2, col: L }); if (!o.graze) ell(160, -236, 4, 4, { wash: '#0a0604', washA: 1, line: false });
  pencil(spline([[100, -200], [120, -240], [140, -256]], false, 6), { w: 8, col: '#1a0e06', pass2: false }); pencil(spline([[-100, -150], [-130, -110 + st * 4], [-126, -60]], false, 6), { w: 10, col: '#1a0e06', pass2: false });
  if (o.plume) { pencil([[120, -240], [110, -300]], { w: 3, col: L, pass2: false }); blob([[104, -300], [100, -340], [118, -350], [120, -300]], { wash: o.plume, washA: 1, w: 1.4, col: L }); }
  if (o.blanket) blob([[-60, -176], [50, -176], [56, -120], [-66, -120]], { wash: o.blanket, washA: 1, w: 1.6, col: L });
  pop(); }
function tesem(x, y, s, t, o = {}) { push(x, y, s, 0, o.flip || 1); const L = CAC.ink, c = o.col || '#c8904a', st = Math.sin(t * 8 + x) * (o.run ? 14 : 0);
  for (const [lx, ph] of [[-44, 0], [-32, 1], [34, 1], [46, 0]]) pencil([[lx, -46], [lx + (ph ? st : -st), 0]], { w: 5, col: lerpC(c, '#000000', 0.25), pass2: false });
  blob([[-56, -48], [-40, -70], [20, -66], [50, -56], [40, -40], [-50, -40]], { wash: c, washA: 1, w: 1.8, col: L });
  blob([[44, -60], [64, -92], [80, -94], [102, -82], [76, -74], [58, -54]], { wash: c, washA: 1, w: 1.6, col: L }); poly([[66, -90], [70, -112], [78, -92]], { wash: c, washA: 1, w: 1.2, col: L });
  pencil(spline([[-56, -50], [-84, -60], [-96, -86]], false, 6), { w: 4, col: c, pass2: false }); rect(46, -66, 18, 6, { wash: CAC.red, washA: 1, line: false }); pop(); }
function chariotCA(x, y, s, t, o = {}) { push(x, y, s, 0, o.flip || 1); const L = CAC.ink;
  ell(0, -70, 70, 70, { col: '#5a3a1a', w: 8 }); for (let q = 0; q < 6; q++) { const a = q * 1.047 + (o.spin || 0); pencil([[0, -70], [Math.cos(a) * 66, -70 + Math.sin(a) * 66]], { w: 5, col: '#5a3a1a', pass2: false }); }
  blob([[-60, -80], [-70, -170], [40, -170], [60, -80]], { wash: '#c8902a', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) pencil([[-56 + q * 30, -160], [-50 + q * 30, -90]], { w: 3, col: CAC.lapis, a: 0.7, pass2: false });
  pencil([[50, -90], [260, -110]], { w: 7, col: '#5a3a1a', pass2: false }); pencil([[-60, -150], [-90, -220]], { w: 3, col: L, pass2: false }); blob([[-96, -220], [-80, -250], [-70, -200]], { wash: '#8a6a3a', washA: 1, w: 1.4, col: L }); pop(); }
function pschent(x, y, s, o = {}) { push(x, y, s, o.rot || 0); const L = CAC.ink;
  blob([[-40, 0], [-44, -50], [-30, -54], [-28, -90], [-14, -92], [-12, -54], [30, -50], [40, 0]], { wash: '#c83a2a', washA: 1, w: 2, col: L });
  blob([[-20, -50], [-22, -110], [-8, -150], [8, -150], [18, -110], [16, -50]], { wash: '#f6f0e0', washA: 1, w: 2, col: L }); ell(0, -152, 10, 8, { wash: '#f6f0e0', washA: 1, w: 1.6, col: L });
  pencil([[-28, -88], [-40, -110], [-30, -124]], { w: 3, col: CAC.gold, pass2: false }); blob([[-6, -20], [6, -20], [4, -4], [-4, -4]], { wash: CAC.gold, washA: 1, w: 1.2, col: L }); pop(); }
