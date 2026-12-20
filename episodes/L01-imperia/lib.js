/* L01 — общие детали длинного ролика 16:9: крупный текст с обводкой, мини-карта империи (GEO.hist), плашки-табло, счётчики,
   толстые стрелки походов на карте-полёте, карта-стол (Том стоит у края карты), интерьерные мелочи. Загружается после geo.js, до миров. */
const L1 = { ink: '#1a120a', paper: '#f4e8cc', red: '#b8281e', redL: '#d8483a', gold: '#d8a838', goldD: '#7a5612', cob: '#1f3f8e', grn: '#2e5a3a',
  emp: '#c8483a', empD: '#8a2a1e', swe: '#3a6ab8', sweY: '#e8c838', otto: '#2a7a5a', pru: '#4a4a5a', aus: '#d8b040', fra: '#3a5ab0', brit: '#c83a4a', jpn: '#e8e0d0', usa: '#4a6aa8' };
const fmtN = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

function bigT(s, x, y, size, col = '#f6e7c8', o = {}) {              // крупный текст: тень, тёмная обводка, «выскакивание» (o.k = popK)
  const k = o.k ?? 1; if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); if (o.pop !== false) { const sc = clamp(k, 0, 1.3); ctx.scale(sc, sc); }
  ctx.font = `700 ${size}px ${o.font || 'Osw'}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.globalAlpha = (o.a ?? 1) * clamp(k * 3);
  if (o.shadow !== false) { ctx.fillStyle = o.sh || 'rgba(20,8,4,0.55)'; ctx.fillText(s, size * 0.04, size * 0.06); }
  ctx.lineWidth = o.ow ?? size * 0.13; ctx.strokeStyle = o.out || '#1a0e08'; ctx.strokeText(s, 0, 0);
  ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore();
}
function plaque(x, y, w, h, title, sub, o = {}) {                   // бумажная табличка: заголовок-число + подпись, тень, кнопки-гвоздики
  const k = o.k ?? 1; if (k <= 0) return; const s = clamp(k, 0, 1.25) * (o.s || 1);
  push(x, y, s, o.rot ?? -0.02); ctx.save(); ctx.globalAlpha = 0.32; ctx.fillStyle = '#140a04'; ctx.fillRect(-w / 2 + 10, -h / 2 + 12, w, h); ctx.restore();
  rect(-w / 2, -h / 2, w, h, { wash: o.bg || L1.paper, washA: 1, w: 3, col: L1.ink });
  if (o.band) rect(-w / 2, -h / 2, w, h * 0.3, { wash: o.band, washA: 1, w: 3, col: L1.ink });
  [-1, 1].forEach(q => ell(q * (w / 2 - 16), -h / 2 + 14, 6, 6, { wash: '#8a8070', washA: 1, w: 1.5, col: L1.ink }));
  ctx.save(); ctx.font = `700 ${o.size || 64}px Osw`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = o.col || L1.red; ctx.fillText(title, 0, sub ? -h * 0.1 + (o.band ? h * 0.08 : 0) : 0);
  if (sub) { ctx.font = `600 ${o.subSize || 26}px Osw`; ctx.fillStyle = o.subCol || L1.ink; ctx.fillText(sub, 0, h * 0.3); } ctx.restore();
  pop();
}
function counterV(t, t0, d, from, to) { return lerp(from, to, sm(clamp((t - t0) / d))); }

// ---------- мини-карта империи (табло, стенная карта, тарелка): равнопромежуточная, долготы 18…192, широты 36…80
const MINI_BB = [18, 192, 36, 80];
function miniP(lo, la, x, y, w, h) { return [x + (lo - MINI_BB[0]) / (MINI_BB[1] - MINI_BB[0]) * w, y + (MINI_BB[3] - la) / (MINI_BB[3] - MINI_BB[2]) * h]; }
let MINI_LAND = null;
function miniLand() {                                               // суша Евразии для подложки (кэш колец, попавших в рамку)
  if (MINI_LAND) return MINI_LAND; MINI_LAND = [];
  (GEO.far ? GEO.far.cn : []).forEach(c => c[2].forEach(r => { let inb = 0; for (const [lo, la] of r) if (lo > MINI_BB[0] - 30 && lo < MINI_BB[1] + 10 && la > MINI_BB[2] - 12 && la < MINI_BB[3] + 4) { inb = 1; break; } if (inb && r.length > 6) MINI_LAND.push(r); }));
  return MINI_LAND;
}
function miniRings(RR, x, y, w, h) { ctx.beginPath(); RR.forEach(r => { r.forEach(([lo, la], i) => { const p = miniP(lo, la, x, y, w, h); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); }); }
function histMini(key, x, y, w, h, col, a = 1, o = {}) {
  const RR = GEO.hist[key]; if (!RR || a <= 0) return; ctx.save(); ctx.globalAlpha = a; miniRings(RR, x, y, w, h); ctx.fillStyle = col; ctx.fill();
  if (o.edge) { ctx.strokeStyle = o.edge; ctx.lineWidth = o.ew || 2; ctx.lineJoin = 'round'; ctx.stroke(); } ctx.restore();
}
function miniBase(x, y, w, h, o = {}) {                             // подложка мини-карты: море, суша, сетка
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = o.sea || '#9ab8b4'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(40,60,70,0.18)'; ctx.lineWidth = 1.2; for (let lo = 30; lo < 192; lo += 20) { const a = miniP(lo, 80, x, y, w, h), b = miniP(lo, 36, x, y, w, h); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  for (let la = 40; la < 80; la += 10) { const a = miniP(18, la, x, y, w, h), b = miniP(192, la, x, y, w, h); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  miniRings(miniLand(), x, y, w, h); ctx.fillStyle = o.land || '#e8d6a8'; ctx.fill(); ctx.strokeStyle = 'rgba(46,33,22,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
  if (o.fn) o.fn(); ctx.restore();
}

// ---------- карта-полёт империи (MAPFLY + GEO.hist): Том у края карты-стола справа внизу
function empMap(t, keys, o = {}) {
  const V = MAPFLY.view(MAPFLY.fly(t, keys), { cx: o.cx ?? W / 2, cy: o.cy ?? H / 2 });
  MAPFLY.base(t, V, { borders: o.borders ?? false, tint: o.tint, labels: o.labels || [], mountains: o.mountains || [], zNear: [45, 80], under: o.under, detail: o.detail });
  return V;
}
function bigArrow(V, pts, k, col, o = {}) {                         // толстая стрелка похода/удара: сужается к хвосту, наконечник, тень, обводка
  if (k <= 0) return null; const L = MAPFLY.arcPts(V, pts, o.bend ?? 0.18), d = [0];
  for (let i = 1; i < L.length; i++) d.push(d[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]));
  const tot = d[d.length - 1], cut = tot * clamp(k), Q = [];
  for (let i = 0; i < L.length; i++) { if (d[i] <= cut) Q.push(L[i]); else { const f = (cut - d[i - 1]) / ((d[i] - d[i - 1]) || 1); Q.push([lerp(L[i - 1][0], L[i][0], f), lerp(L[i - 1][1], L[i][1], f)]); break; } }
  if (Q.length < 2) return null; const w0 = (o.w || 26) * (o.taper ?? 0.35), w1 = o.w || 26, n = Q.length, Lf = [], Rt = [];
  for (let i = 0; i < n; i++) { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(n - 1, i + 1)], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), ww = lerp(w0, w1, i / (n - 1)) / 2;
    Lf.push([Q[i][0] + Math.cos(ang + 1.5708) * ww, Q[i][1] + Math.sin(ang + 1.5708) * ww]); Rt.push([Q[i][0] + Math.cos(ang - 1.5708) * ww, Q[i][1] + Math.sin(ang - 1.5708) * ww]); }
  const tip = Q[n - 1], pa = Q[n - 2], ang = Math.atan2(tip[1] - pa[1], tip[0] - pa[0]), hw = w1 * 1.15, hl = w1 * 1.5;
  const head = [[tip[0] + Math.cos(ang) * hl, tip[1] + Math.sin(ang) * hl], [tip[0] + Math.cos(ang + 1.5708) * hw, tip[1] + Math.sin(ang + 1.5708) * hw], [tip[0] + Math.cos(ang - 1.5708) * hw, tip[1] + Math.sin(ang - 1.5708) * hw]];
  const body = Lf.concat(Rt.slice().reverse());
  ctx.save(); ctx.lineJoin = 'round'; ctx.translate(6, 8); ctx.fillStyle = 'rgba(30,14,6,0.35)'; [body, head].forEach(P => { ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); }); ctx.restore();
  ctx.save(); ctx.lineJoin = 'round'; ctx.globalAlpha = o.a ?? 0.92; [body, head].forEach(P => { ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = o.edge || L1.ink; ctx.lineWidth = 3; ctx.stroke(); });
  ctx.globalAlpha = 0.25; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = Math.max(2, w1 * 0.16); ctx.beginPath(); Q.forEach(([x, y], i) => i ? ctx.lineTo(x, y - w1 * 0.12) : ctx.moveTo(x, y - w1 * 0.12)); ctx.stroke(); ctx.restore();
  return { tip: head[0], ang };
}
function mapBang(x, y, s, t, t0, col = '#ffb030') {                  // вспышка боя на карте: звезда-взрыв, дым (без крови)
  const u = t - t0; if (u < 0) return; const k = popK(t, t0, 0.3), f = clamp(u / 1.6);
  for (let q = 0; q < 4; q++) { const ph = clamp(u / 2.2 + q * 0.12); if (ph < 1) ell(x + (q - 1.5) * 14 * s, y - 20 * s - ph * 50 * s, (16 + ph * 30) * s, (12 + ph * 22) * s, { wash: '#ece4d6', washA: 0.5 * (1 - ph), line: false }); }
  if (f < 1) { push(x, y, s * clamp(k, 0, 1.2) * (1 + 0.15 * Math.sin(u * 30)), u * 0.6); const P = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 16 : 38; P.push([Math.cos(i / 16 * 6.283) * r, Math.sin(i / 16 * 6.283) * r]); }
    poly(P, { wash: col, washA: 1 - f * 0.6, w: 2.4, col: L1.ink }); ell(0, 0, 10, 10, { wash: '#fff6d0', washA: 1 - f, line: false }); pop(); }
  else { push(x, y, s); pencil([[-12, -12], [12, 12]], { w: 5, col: L1.ink, pass2: false }); pencil([[12, -12], [-12, 12]], { w: 5, col: L1.ink, pass2: false }); pop(); }
}
function mapTable(t, o = {}) {                                      // передний план карт: край стола, циркуль, чернильница, карандаш, свеча
  const L = L1.ink; rect(-200, 1010, W + 400, 200, { wash: '#4a2a14', washA: 1, w: 3, col: L });
  pencil([[-200, 1012], [W + 200, 1012]], { w: 4, col: '#8a5a2a', pass2: false });
  push(o.x1 ?? 260, 1040, 1, -0.08); ell(0, 0, 54, 14, { wash: '#1a1410', washA: 1, w: 2, col: L }); rect(-30, -56, 60, 56, { wash: '#2a2420', washA: 1, w: 2, col: L }); ell(0, -56, 30, 9, { wash: '#0a0808', washA: 1, w: 2, col: L });
  pencil([[6, -60], [60, -150]], { w: 4, col: '#e8e0d0', pass2: false }); pencil([[60, -150], [90, -170], [70, -140]], { w: 3, col: '#e8e0d0', pass2: false }); pop();
  push(o.x2 ?? 520, 1046, 1, 0.12); pencil([[-120, 0], [120, -6]], { w: 12, col: '#c8a040', pass2: false }); pencil([[120, -6], [140, -7]], { w: 6, col: '#3a2a1a', pass2: false }); pop();
  push(o.x3 ?? 1180, 1036, 1, -0.3); pencil([[0, 0], [-40, -120]], { w: 6, col: '#8a8a90', pass2: false }); pencil([[0, 0], [40, -120]], { w: 6, col: '#8a8a90', pass2: false }); ell(0, 0, 10, 10, { wash: '#c8a040', washA: 1, w: 2, col: L }); pop();
  if (o.candle !== false) { candle(o.cx ?? 90, 1012, 1.1, t, 0, 1); }
}
function stageTom(base, o = {}) {                                   // Том у карты: справа внизу, стоит на краю стола-карты
  return Object.assign(base, { x: o.x ?? 1660, y: o.y ?? 1012, s: o.s ?? 0.78, flip: o.flip ?? true, look: o.look || [0.4, -0.2] });
}

// ---------- переходы L01 (разные по смыслу): свиток карты, нырок в точку, рваная бумага, чернильная клякса, шторка-вагон
const TR = {
  unroll: () => ({ a: 0.05, b: 0.5, fx(k, t, A, B) { scr(() => { ctx.drawImage(A, 0, 0); const y = (H + 60) * sm(k); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, y); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.fillStyle = 'rgba(20,10,4,0.35)'; ctx.fillRect(0, y, W, 30); ctx.restore(); rect(-10, y - 30, W + 20, 56, { wash: '#e8d8b0', washA: 1, w: 3, col: L1.ink }); pencil([[-10, y - 6], [W + 10, y - 6]], { w: 3, col: '#b8a070', pass2: false });
    [24, W - 24].forEach(x => ell(x, y - 2, 22, 34, { wash: '#7a4a1a', washA: 1, w: 2.4, col: L1.ink })); }); } }),
  dive: (x, y, col = '255,240,210') => ({ a: 0.32, b: 0.18, fx(k, t, A, B) { scr(() => { if (k < 0.64) { const f = k / 0.64; drawBuf(A, 1 + f * f * 5.5, x, y); whiteOut(Math.pow(f, 3) * 0.85, col); } else { ctx.drawImage(B, 0, 0); whiteOut((1 - k) / 0.36 * 0.85, col); } }); } }),
  tear: (seed = 3) => ({ a: 0.0, b: 0.55, fx(k, t, A, B) { scr(() => MAPFLY.split(k, () => ctx.drawImage(A, 0, 0), () => ctx.drawImage(B, 0, 0), { x: -260, seed, slant: 0.1 })); } }),
  ink: (x, y) => ({ a: 0.15, b: 0.45, fx(k, t, A, B) { scr(() => { ctx.drawImage(A, 0, 0); const R = Math.pow(sm(k), 1.3) * 2300, r = rng(7111), P = [];
    for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283, n = 1 + 0.18 * Math.sin(a * 5 + 1) + 0.1 * (r() - 0.5); P.push([x + Math.cos(a) * R * n, y + Math.sin(a) * R * n]); }
    ctx.save(); ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(20,10,30,0.8)'; ctx.lineWidth = 26 * (1 - k); ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.stroke(); ctx.restore(); }); } }),
  whip: (dir = 1) => ({ a: 0.18, b: 0.2, fx(k, t, A, B) { scr(() => { const e = sm(k); if (k < 0.5) smear(A, -dir * e * 900, 0, 6); else smear(B, dir * (1 - e) * 900, 0, 6); }); } }),
  flash: (col = '255,246,224') => ({ a: 0.06, b: 0.3, fx(k, t, A, B) { scr(() => { ctx.drawImage(k < 0.2 ? A : B, 0, 0); whiteOut(1 - Math.abs(k - 0.2) / 0.8 * (k < 0.2 ? 4 : 1), col); }); } })
};
