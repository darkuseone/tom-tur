/* INK — перо с нажимом для новых выпусков (владелец 31.12.2026: «жирные линии перетекают в тонкие», как в L02 «Кока-кола» Tom Food).
   Подключать в episode.json → worlds сразу после tom4.js. Без файла рисуется прежний карандаш: выпущенные ролики не меняются. Тома не касается (он рисует сам).
   Замкнутый контур: снизу-справа (теневая сторона) толще, сверху-слева тоньше. Открытая линия: толстая середина, острые концы.
   Опции pencil/shape: ink: false — прежний карандаш; ink: 1.4 — сильнее. Тонкое (w < 2.4), прозрачное (a < 0.5) и штриховка остаются карандашом.
   INK.k — общий множитель толщины, INK.lo / INK.hi — доля толщины в тонком и толстом месте. */
const INK = { k: 1.45, lo: 0.4, hi: 1.3, min: 2.4, max: 13, on: true };
const pencil0 = pencil;
pencil = function (pts, o = {}) {
  const w0 = o.w ?? 3.4, A = o.a ?? 0.9;
  if (!INK.on || o.ink === false || !pts || pts.length < 2 || w0 < INK.min || A < 0.5) return pencil0(pts, o);
  let len = 0, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < pts.length; i++) { const p = pts[i]; if (i) len += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
  const L = len * S; if (L < 14) return pencil0(pts, o);
  const size = Math.max(x1 - x0, y1 - y0) * S, W0 = Math.min(w0 * INK.k * (typeof o.ink === 'number' ? o.ink : 1), INK.max, 2 + size * 0.09) / S;   // мелкому — тонкая линия, крупному — толстая
  const P = resample(pts, clamp(L / 90, 5, 14) / S), n = P.length; if (n < 3) return pencil0(pts, o);
  const a = pts[0], z = pts[pts.length - 1], closed = pts.length > 3 && Math.min(...pts.slice(-4).map(p => Math.hypot(p[0] - a[0], p[1] - a[1]))) * S < Math.max(6, L * 0.09) && size > 10;
  const r = rng(hsh(FRAME, a[0] * 13, a[1] * 7, (o.key || 0) + pts.length * 31)), q1 = r() * 6.28, q2 = r() * 6.28, jit = (o.jit ?? 1.3) / S, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 || 1, ry = (y1 - y0) / 2 || 1;
  const U = [], D = []; let s = 0;
  for (let i = 0; i < n; i++) {
    const p = P[i], b = P[Math.max(0, i - 1)], e = P[Math.min(n - 1, i + 1)], dx = e[0] - b[0], dy = e[1] - b[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d; if (i) s += Math.hypot(p[0] - b[0], p[1] - b[1]) * S;
    const u = i / (n - 1), j = (0.7 * Math.sin(s * 0.012 + q1) + 0.3 * Math.sin(s * 0.05 + q2)) * jit; let k;
    if (closed) k = lerp(INK.lo, INK.hi, sm(0.5 + 0.5 * clamp((p[0] - cx) / rx * 0.5 + (p[1] - cy) / ry * 0.75, -1, 1))) * clamp(Math.min(u, 1 - u) / 0.012 + 0.35);
    else k = lerp(0.12, INK.hi * 0.86, Math.pow(Math.sin(Math.PI * Math.pow(u, 0.82)), 0.6));
    k *= 1 + 0.1 * Math.sin(s * 0.021 + q2); const h = W0 * k / 2, X = p[0] + nx * j, Y = p[1] + ny * j; U.push([X + nx * h, Y + ny * h]); D.push([X - nx * h, Y - ny * h]);
  }
  ctx.save(); ctx.globalAlpha = Math.min(1, A * 1.08); ctx.fillStyle = o.col || PAL.line; ctx.beginPath();
  for (let i = 1; i < n; i++) { ctx.moveTo(U[i - 1][0], U[i - 1][1]); ctx.lineTo(U[i][0], U[i][1]); ctx.lineTo(D[i][0], D[i][1]); ctx.lineTo(D[i - 1][0], D[i - 1][1]); ctx.closePath(); }
  ctx.fill('nonzero'); ctx.lineWidth = 0.7 / S; ctx.strokeStyle = ctx.fillStyle; ctx.stroke(); ctx.restore(); ctx.globalAlpha = 1;
};
