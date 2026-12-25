/* LONG — длинные ролики YouTube 16:9 (с L01, владелец 19.12.2026). Подключать в episode.json → worlds первым.
   hudL(t)                    — HUD длинного: год слева сверху, шкала эпох сверху, главы, штампы, тарелка-трещины, ватермарка, субтитры.
   STAMPS = [[t, 'ФАКТ'|'СЛУХ'|'ЛЕГЕНДА'|'ОЦЕНКИ', x?, y?]]   — штамп-печать на 2,4 с (звук: stamp в sound.py по этим временам)
   CRACKS = [[t, n, 'ПОДПИСЬ']]                                — справа выезжает тарелка-империя, появляется n-я трещина + подпись; 4,4 с
   plateArt(cx, cy, R, n, o)                                   — фарфоровая тарелка с картой империи и n трещинами (o.grow, o.shatter, o.hi, o.rot)
   WM = { text, first, every, show }                           — ватермарка курса (19.12: «маленькая, полупрозрачная, в углу, появляется и исчезает»)
   Гэги поверх Тома (риг не трогаем, только накладки): gagStars — звёзды и птички вокруг головы, gagZap — разряд: молнии, шерсть дыбом, копоть, дым.
   headAt(P) — центр головы Тома на экране мира по позе P (x, y, s): (x, y − 372·s), радиус ≈ 126·s. */
const TL_YEARS = [1700, 1917];   // другой диапазон — TL_RANGE и TL_TICKS в scenes.js выпуска (L02: 1918–1945)
const STAMP_COL = { 'БАЙКА': '#6a3aa0', 'ФАКТ': '#1f7a3a', 'СЛУХ': '#b8321e', 'ЛЕГЕНДА': '#6a3aa0', 'ОЦЕНКИ': '#b87a12', 'РАССКАЗ ВЕТЕРАНА': '#1f4a8a', 'МНЕНИЕ': '#6a3aa0' };
const STAMP_SUB = { 'БАЙКА': 'рассказывали, но не проверить', 'ФАКТ': 'подтверждено источниками', 'СЛУХ': 'не подтверждено', 'ЛЕГЕНДА': 'красиво, но не доказано', 'ОЦЕНКИ': 'историки спорят о числах', 'РАССКАЗ ВЕТЕРАНА': 'записал сослуживец, 1989', 'МНЕНИЕ': 'не факт, а вывод автора' };

function capsL(t) {                                                // субтитры 16:9: низ кадра, ключевые слова янтарём
  const c = CAPS.find(c => t >= c.t0 && t < c.t1 + 0.08); if (!c) return;
  const y = H - 104, size = 58; ctx.save(); ctx.font = `600 ${size}px Osw`;
  const parts = c.words.map(w => ({ w, key: KEYW.includes(w) })); const sp = ctx.measureText(' ').width, widths = parts.map(p => ctx.measureText(p.w).width);
  const tw = widths.reduce((a, b) => a + b, 0) + sp * (parts.length - 1); ctx.restore();
  const k = popK(t, c.t0, 0.18); push(W / 2, y, 0.94 + 0.06 * k);
  const rv = clamp(0.3 + (t - c.t0) / 0.16); let x = -tw / 2;
  parts.forEach((p, i) => { const wr = clamp(rv * parts.length - i); if (wr <= 0) { x += widths[i] + sp; return; }
    ctx.save(); ctx.font = `600 ${size}px Osw`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.globalAlpha = wr; ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(16,10,8,0.92)'; ctx.strokeText(p.w, x, 0);
    ctx.fillStyle = p.key ? K.amber : '#f7ecd6'; ctx.fillText(p.w, x, 0); ctx.restore();
    if (p.key && wr >= 1) pencil([[x, 34], [x + widths[i], 31]], { w: 3.4, col: K.amber, a: 0.9, pass2: false, gap: false });
    x += widths[i] + sp; });
  pop();
}

function yearL(t) {                                                // табличка года слева сверху: цифры «прокручиваются» на смене сцены
  const i = sceneAt(t), s = SC[i]; if (!s[3]) return; const u = t - s[1], roll = u < 0.45, k = popK(t, s[1], 0.3);
  push(64, 60, 0.92 + 0.08 * k);
  ctx.save(); ctx.font = '600 70px Osw'; const w1 = ctx.measureText(s[3]).width; ctx.font = '600 26px Osw'; const w = Math.max(w1, ctx.measureText(s[4]).width) + 48; ctx.restore();
  const g = ctx.createLinearGradient(0, 0, w + 40, 0); g.addColorStop(0, 'rgba(18,12,10,0.72)'); g.addColorStop(0.85, 'rgba(18,12,10,0.6)'); g.addColorStop(1, 'rgba(18,12,10,0)');
  ctx.fillStyle = g; ctx.fillRect(-16, -16, w + 40, 132);
  let year = s[3]; if (roll) { const r = rng(hsh(FRAME, 5)); year = year.replace(/[0-9]/g, () => String(Math.floor(r() * 10))); }
  txt(year, 8, 30, 70, { col: roll ? '#9fd8ff' : '#f6e7c8', font: 'Osw', align: 'left', a: 0.97 });
  txt(s[4], 10, 88, 26, { col: K.amber, font: 'Osw', align: 'left', a: 0.95 });
  pop();
}

function timelineL(t) {                                            // шкала 1700 → 1917 сверху по центру: где мы в истории империи
  const i = sceneAt(t), s = SC[i], yr = YEARS[s[0]]; if (yr === undefined) return;
  const prev = SC.slice(0, i).reverse().find(q => YEARS[q[0]] !== undefined), y0 = prev ? YEARS[prev[0]] : yr, yy = lerp(y0, yr, sm((t - s[1]) / 0.8));
  const x0 = 640, x1 = 1280, y = 44, TR_ = typeof TL_RANGE !== 'undefined' ? TL_RANGE : TL_YEARS, X = v => lerp(x0, x1, clamp((v - TR_[0]) / (TR_[1] - TR_[0])));
  ctx.save(); ctx.globalAlpha = 0.55; ctx.fillStyle = 'rgba(18,12,10,0.55)'; ctx.fillRect(x0 - 26, y - 16, x1 - x0 + 52, 46); ctx.restore();
  pencil([[x0, y], [x1, y]], { w: 2, col: '#f6e7c8', a: 0.6, pass2: false, gap: false });
  pencil([[x0, y], [X(yy), y]], { w: 4, col: K.amber, a: 0.9, pass2: false, gap: false });
  (typeof TL_TICKS !== 'undefined' ? TL_TICKS : [1700, 1750, 1800, 1850, 1900, 1917]).forEach(v => { const x = X(v); pencil([[x, y - 6], [x, y + 6]], { w: 2, col: '#f6e7c8', a: 0.6, pass2: false }); txt(String(v), x, y + 20, 16, { col: '#f6e7c8', font: 'Osw', a: 0.6 }); });
  const mx = X(yy); ell(mx, y, 8, 8, { wash: K.amber, washA: 1, w: 2, col: '#2a1a0c' });
}

function chapterL(t) {                                             // карточка главы по центру (голос номер главы не читает)
  if (typeof CHAPTERS === 'undefined') return; const i = sceneAt(t), n = SC[i][0], c = CHAPTERS[n]; if (!c) return;
  const t0 = SC[i][1] + 0.2, d = t - t0, D_ = 2.1; if (d < 0 || d > D_) return;
  const k = popK(t, t0, 0.3), fade = clamp((D_ - d) / 0.35), s1 = 46, s2 = 74;
  ctx.save(); ctx.font = `600 ${s2}px Osw`; const w = ctx.measureText(c[1]).width + 120; ctx.restore();
  push(W / 2, 250 - 16 * (1 - fade), 0.86 + 0.14 * k, -0.015); ctx.save(); ctx.globalAlpha = fade;
  ctx.fillStyle = 'rgba(110,18,14,0.93)'; ctx.fillRect(-w / 2, -86, w, 170); ctx.restore();
  pencil([[-w / 2, -86], [w / 2, -86], [w / 2, 84], [-w / 2, 84], [-w / 2, -86]], { w: 4, col: K.amber, a: fade, pass2: false });
  pencil([[-w / 2 + 14, -72], [w / 2 - 14, -72], [w / 2 - 14, 70], [-w / 2 + 14, 70], [-w / 2 + 14, -72]], { w: 1.6, col: K.amber, a: 0.6 * fade, pass2: false });
  txt(c[0], 0, -40, s1, { col: K.amber, font: 'Osw', a: fade }); txt(c[1], 0, 24, s2, { col: '#fff2d6', font: 'Osw', a: fade }); pop();
}

function stampL(t) {                                               // печать ФАКТ / СЛУХ / ЛЕГЕНДА / ОЦЕНКИ: удар, чернильный оттиск, тает
  if (typeof STAMPS === 'undefined') return;
  for (const [t0, kind, sx, sy] of STAMPS) {
    const d = t - t0; if (d < 0 || d > 2.6) continue;
    const col = STAMP_COL[kind], slam = d < 0.12 ? 1.9 - 0.9 * (d / 0.12) : 1, fade = clamp((2.6 - d) / 0.45), x = sx ?? 1500, y = sy ?? 330, r = rng(hsh(Math.round(t0 * 100), 3));
    push(x, y, slam, -0.13 + (r() - 0.5) * 0.06); ctx.save(); ctx.globalAlpha = fade * (d < 0.12 ? 0.6 : 1);
    ctx.font = '600 92px Osw'; const w = ctx.measureText(kind).width + 70; ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.9 * fade; ctx.fillStyle = 'rgba(247,238,216,0.86)'; ctx.fillRect(-w / 2, -66, w, 132); ctx.restore();
    for (const [o, lw] of [[0, 8], [12, 3]]) { ctx.save(); ctx.globalAlpha = 0.95 * fade; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.strokeRect(-w / 2 + o, -66 + o, w - o * 2, 132 - o * 2); ctx.restore(); }
    txt(kind, 0, -8, 92, { col, font: 'Osw', a: 0.95 * fade });
    txt(STAMP_SUB[kind], 0, 44, 22, { col, font: 'Osw', a: 0.85 * fade });
    ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 0.35 * fade;            // рваный оттиск: выщербины краски
    for (let i = 0; i < 46; i++) { ctx.beginPath(); ctx.arc((r() - 0.5) * w, (r() - 0.5) * 132, 2 + r() * 7, 0, 6.3); ctx.fill(); } ctx.restore();
    pop();
    if (d < 0.2) { const k = d / 0.2; ctx.save(); ctx.globalAlpha = 0.5 * (1 - k); ctx.strokeStyle = col; ctx.lineWidth = 5; for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + 0.3; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 140 * (0.8 + k), y + Math.sin(a) * 90 * (0.8 + k)); ctx.lineTo(x + Math.cos(a) * 190 * (0.8 + k), y + Math.sin(a) * 120 * (0.8 + k)); ctx.stroke(); } ctx.restore(); }
  }
}

/* ---------------------------------------------------------------- ТАРЕЛКА-ИМПЕРИЯ: фарфор (Императорский фарфоровый завод, с 1744), кобальтовый борт, золото, карта империи */
let PLATE_MAP = null, PLATE_CR = null;
function plateMap() {                                              // силуэт империи 1914 в единичном круге (кэш)
  if (PLATE_MAP) return PLATE_MAP; const RR = (GEO.hist && GEO.hist.R1914) || [], lo0 = 18, lo1 = 192, la0 = 36, la1 = 78, cx = (lo0 + lo1) / 2, cy = (la0 + la1) / 2, sc = 1.42 / (lo1 - lo0);
  PLATE_MAP = RR.filter(r => r.length > 8).map(r => r.map(([lo, la]) => [(lo - cx) * sc * 0.82, -(la - cy) * sc * 1.25 - 0.04])); return PLATE_MAP;
}
function plateCracks() {                                           // 8 трещин: от центра к краю, ломаные с отростками (в единицах радиуса)
  if (PLATE_CR) return PLATE_CR; const ANG = [-2.2, 0.35, 2.75, -0.95, 1.45, -2.85, 2.1, -0.15]; PLATE_CR = ANG.map((a, n) => { const r = rng(900 + n * 17), P = [[(r() - 0.5) * 0.06, (r() - 0.5) * 0.06]];
    for (let i = 1; i <= 9; i++) { const d = i / 9 * 1.02, aa = a + (r() - 0.5) * 0.34 * (1 - i / 12); P.push([Math.cos(aa) * d, Math.sin(aa) * d]); }
    const j = 3 + Math.floor(r() * 4), b = P[j], ba = a + (r() < 0.5 ? 0.7 : -0.7), br = [b, [b[0] + Math.cos(ba) * 0.12, b[1] + Math.sin(ba) * 0.12], [b[0] + Math.cos(ba + 0.3) * 0.22, b[1] + Math.sin(ba + 0.3) * 0.22]];
    return { a, P, br }; }); return PLATE_CR;
}
function plateArt(cx, cy, R, n, o = {}) {
  const grow = o.grow ?? 1, sh = o.shatter || 0, CR = plateCracks();
  const body = () => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.rot || 0);
    const g = ctx.createRadialGradient(-R * 0.25, -R * 0.3, R * 0.1, 0, 0, R); g.addColorStop(0, '#fffdf6'); g.addColorStop(0.7, '#f2ede2'); g.addColorStop(1, '#cfc6b6');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.2832); ctx.fill();
    ctx.lineWidth = R * 0.03; ctx.strokeStyle = '#b8902e'; ctx.stroke();
    ctx.lineWidth = R * 0.13; ctx.strokeStyle = '#1f3f8e'; ctx.beginPath(); ctx.arc(0, 0, R * 0.885, 0, 6.2832); ctx.stroke();             // кобальтовый борт
    ctx.fillStyle = '#f6e7b8'; for (let i = 0; i < 36; i++) { const a = i / 36 * 6.2832; ctx.beginPath(); ctx.ellipse(Math.cos(a) * R * 0.885, Math.sin(a) * R * 0.885, R * 0.022, R * 0.045, a, 0, 6.2832); ctx.fill(); }
    ctx.strokeStyle = '#d8b04a'; ctx.lineWidth = R * 0.012; for (const rr of [0.95, 0.815]) { ctx.beginPath(); ctx.arc(0, 0, R * rr, 0, 6.2832); ctx.stroke(); }
    ctx.save(); ctx.scale(R, R); const M = plateMap(); ctx.fillStyle = o.mapCol || '#c8584a'; ctx.globalAlpha = 0.78; M.forEach(r => { ctx.beginPath(); r.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); });
    ctx.globalAlpha = 0.9; ctx.strokeStyle = '#6a1e14'; ctx.lineWidth = 0.006; M.forEach(r => { ctx.beginPath(); r.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.stroke(); });
    ctx.restore();
    ctx.fillStyle = '#1f3f8e'; ctx.font = `600 ${R * 0.085}px Osw`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1721 · 1917', 0, R * 0.62);
    const hl = ctx.createRadialGradient(-R * 0.45, -R * 0.5, 0, -R * 0.45, -R * 0.5, R * 0.6); hl.addColorStop(0, 'rgba(255,255,255,0.55)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = hl; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.2832); ctx.fill();
    ctx.restore();
  };
  const crack = (c, kk, hi) => { if (kk <= 0) return; const m = Math.max(2, Math.ceil(c.P.length * kk)), P = c.P.slice(c.P.length - m).map(([x, y]) => [cx + x * R, cy + y * R]);   // растёт от края к центру
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = R * 0.02; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x + 2, y + 2) : ctx.moveTo(x + 2, y + 2)); ctx.stroke();
    ctx.strokeStyle = hi ? '#e8a020' : '#2a1a12'; ctx.lineWidth = R * (hi ? 0.026 : 0.014); ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    if (kk > 0.6) { ctx.lineWidth = R * 0.008; ctx.beginPath(); c.br.forEach(([x, y], i) => i ? ctx.lineTo(cx + x * R, cy + y * R) : ctx.moveTo(cx + x * R, cy + y * R)); ctx.stroke(); }
    if (hi) { ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,190,80,0.35)'; ctx.lineWidth = R * 0.06; ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); }
    ctx.restore(); };
  if (sh <= 0) { body(); for (let i = 0; i < n; i++) crack(CR[i], i === n - 1 ? grow : 1, o.hi === i + 1 || (o.hiAll && i < n)); return; }
  const order = CR.map((c, i) => i).sort((a, b) => CR[a].a - CR[b].a);                  // осколки: клинья между соседними трещинами
  order.forEach((ci, j) => { const A = CR[ci], B = CR[order[(j + 1) % order.length]], a0 = A.a, a1 = B.a + (j === order.length - 1 ? 6.2832 : 0), mid = (a0 + a1) / 2, r = rng(70 + j);
    const k = sm(sh), dx = Math.cos(mid) * R * (0.9 * k + 0.2 * k * r()), dy = Math.sin(mid) * R * 0.9 * k + R * 1.6 * k * k, rot = (r() - 0.5) * 1.4 * k;
    const path = new Path2D(); A.P.forEach(([x, y], i) => i ? path.lineTo(cx + x * R * 1.05, cy + y * R * 1.05) : path.moveTo(cx + x * R, cy + y * R)); path.arc(cx, cy, R * 1.06, a0, a1); B.P.slice().reverse().forEach(([x, y]) => path.lineTo(cx + x * R * 1.05, cy + y * R * 1.05)); path.closePath();
    ctx.save(); ctx.globalAlpha = 1 - clamp((sh - 0.75) / 0.25); ctx.translate(cx + dx, cy + dy); ctx.rotate(rot); ctx.translate(-cx, -cy); ctx.clip(path); body(); ctx.restore(); });
}
function plateL(t) {                                               // справа выезжает тарелка: «Трещина N» + подпись
  if (typeof CRACKS === 'undefined') return;
  for (const [t0, n, lab] of CRACKS) {
    const d = t - t0, D_ = 4.4; if (d < -0.35 || d > D_) continue;
    const kin = sm((d + 0.35) / 0.35), kout = sm((d - D_ + 0.4) / 0.4), x = 1700 + 420 * (1 - kin) + 420 * kout, y = 520, R = 165, grow = clamp((d - 0.1) / 0.35);
    const shake = d > 0.1 && d < 0.4 ? Math.sin(d * 90) * 5 * (1 - (d - 0.1) / 0.3) : 0;
    ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(x + 10, y + R + 18, R * 0.9, 18, 0, 0, 6.3); ctx.fill(); ctx.restore();
    plateArt(x + shake, y, R, n, { grow, hi: grow < 1 || d < 1.6 ? n : 0, rot: -0.06 });
    const lk = popK(t, t0 + 0.35, 0.3), la = clamp((D_ - d) / 0.4) * clamp(kin);
    push(x, y + R + 74, 0.85 + 0.15 * lk); ctx.save(); ctx.font = '600 34px Osw'; const w = Math.max(ctx.measureText(lab).width, 220) + 40; ctx.globalAlpha = la; ctx.fillStyle = 'rgba(16,10,8,0.88)'; ctx.fillRect(-w / 2, -54, w, 104); ctx.restore();
    txt('ТРЕЩИНА ' + n + ' / 8', 0, -26, 28, { col: K.amber, font: 'Osw', a: la }); txt(lab, 0, 16, 34, { col: '#fff2d6', font: 'Osw', a: la }); pop();
  }
}

/* ---------------------------------------------------------------- ВАТЕРМАРКА курса: справа сверху, полупрозрачная, появляется и исчезает */
const WM = { text: 'Как сделать такие видео — ссылка в описании', first: 14, every: 64, show: 11 };
function wmL(t) {
  if (t < WM.first || t > DUR - 10) return; const ph = (t - WM.first) % WM.every; if (ph > WM.show) return;
  const a = clamp(ph / 0.6) * clamp((WM.show - ph) / 0.6) * 0.62, size = 26;
  ctx.save(); ctx.font = `600 ${size}px Osw`; const w = ctx.measureText(WM.text).width + 64; ctx.restore();
  const x = W - 40 - w, y = 30; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(16,10,8,0.7)'; ctx.beginPath(); ctx.roundRect(x, y, w, 48, 24); ctx.fill(); ctx.restore();
  push(x + 30, y + 24, 1); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = K.amber; ctx.beginPath(); ctx.moveTo(-8, -10); ctx.lineTo(10, 0); ctx.lineTo(-8, 10); ctx.closePath(); ctx.fill(); ctx.restore(); pop();
  txt(WM.text, x + 48, y + 25, size, { col: '#f6ecd6', font: 'Osw', align: 'left', a });
}

/* ---------------------------------------------------------------- ГЭГИ в духе классических мультфильмов (без крови; только накладки поверх Тома) */
const headAt = P => [P.x, P.y - 372 * P.s, 126 * P.s];
function gagStars(x, y, s, t, t0, d = 2.2) {                       // после удара: звёздочки и птички по эллипсу над головой
  const u = t - t0; if (u < 0 || u > d) return; const a = clamp(u / 0.15) * clamp((d - u) / 0.3);
  for (let i = 0; i < 5; i++) { const ph = u * 5 + i / 5 * 6.283, px = x + Math.cos(ph) * 150 * s, py = y - 120 * s + Math.sin(ph) * 34 * s, front = Math.sin(ph) > 0;
    push(px, py, s * (front ? 1 : 0.8)); ctx.save(); ctx.globalAlpha = a * (front ? 1 : 0.7);
    if (i % 2) { ctx.fillStyle = '#ffd84a'; ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 3; ctx.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 11 : 26, aa = k / 10 * 6.283 + u * 3; ctx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); }
    else { const fl = Math.sin(u * 22 + i) * 8; ctx.fillStyle = '#7ac0e8'; ctx.strokeStyle = '#1e2a3a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 18, 12, 0, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(-20, -14 - fl); ctx.lineTo(4, -6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f0a020'; ctx.beginPath(); ctx.moveTo(16, -2); ctx.lineTo(28, 1); ctx.lineTo(16, 4); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(9, -3, 2.4, 0, 6.3); ctx.fill(); }
    ctx.restore(); pop(); }
}
function gagZap(x, y, s, t, t0, d = 1.6) {                         // разряд: молнии вокруг, шерсть дыбом (иглы по контуру головы), копоть, дым
  const u = t - t0; if (u < 0 || u > d + 1.4) return; const on = u < d, a = clamp(u / 0.06), r = rng(hsh(FRAME, 333));
  const hy = y, R = 140 * s;
  ctx.save(); ctx.globalAlpha = 0.85 * a * (on ? 1 : 0); ctx.fillStyle = '#5a5a5a'; ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 3;     // шерсть дыбом
  ctx.beginPath(); for (let i = 0; i <= 28; i++) { const aa = Math.PI + i / 28 * Math.PI, rr = i % 2 ? R * 1.05 : R * (1.38 + r() * 0.1); ctx.lineTo(x + Math.cos(aa) * rr, hy + Math.sin(aa) * rr * 0.95); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const aa = r() * 6.283, d0 = R * 1.1; let px = x + Math.cos(aa) * d0, py = hy + Math.sin(aa) * d0 * 0.9; ctx.strokeStyle = i % 2 ? '#fff6a0' : '#9fe8ff'; ctx.lineWidth = 5 * s + 2; ctx.beginPath(); ctx.moveTo(px, py); for (let k = 0; k < 4; k++) { px += Math.cos(aa) * 40 * s + (r() - 0.5) * 50 * s; py += Math.sin(aa) * 40 * s + (r() - 0.5) * 50 * s; ctx.lineTo(px, py); } ctx.stroke(); } ctx.restore(); }
  else { const v = (u - d) / 1.4; ctx.save(); for (let i = 0; i < 5; i++) { const px = x + (i - 2) * 36 * s + Math.sin(v * 6 + i) * 10, py = hy - R * 0.9 - v * 160 * s - i % 2 * 20; ctx.globalAlpha = 0.55 * (1 - v); ctx.fillStyle = '#6a6460'; ctx.beginPath(); ctx.arc(px, py, (20 + v * 30) * s, 0, 6.3); ctx.fill(); } ctx.restore(); }
  ctx.save(); ctx.globalAlpha = 0.5 * clamp((d + 1.4 - u) / 0.5) * a; ctx.fillStyle = '#2a2420'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(x + (r() - 0.5) * R * 1.3, hy + (r() - 0.2) * R * 0.8, 18 * s, 10 * s, r() * 3, 0, 6.3); ctx.fill(); } ctx.restore();   // копоть
}
function bump(x, y, s, t, t0) { const u = t - t0; if (u < 0 || u > 2.4) return; const k = popK(t, t0, 0.3); ell(x, y, 34 * s * k, 26 * s * k, { wash: '#e89a8a', washA: 0.95, w: 3, col: '#5a2a1a' }); }   // шишка

function hudL(t) {
  timelineL(t); yearL(t); wmL(t); chapterL(t); plateL(t); stampL(t); capsL(t);
}
