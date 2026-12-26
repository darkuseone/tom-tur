/* ТОМ v4 — ОДИН ФАЙЛ НА ДВА КАНАЛА (владелец, 26.12.2026): «ТОМ НА ВКУС» — lib/tom4.js, ТОМ-ТУР — engine/tom4.js, байт в байт одинаковые.
   Правишь здесь — сразу скопировать во второй репозиторий; проверка — sha256sum. Подключается после всех библиотек, перед мирами; без него ролик рисует прежнего Тома.
   Характер: большие ХИТРЫЕ глаза, милый и пушистый, но взрослый. Скелет, костюмы, шапки, реквизит — из engine/tom.js.
   Внутри: облик (TOM4), тело (tom), эмоции (TE, 22 шт.), русский липсинк (VZ, vzAt; понимает VIS и LIP), чистый фартук, действия reachTo / walkPath / pawTrail. */
Object.assign(TM, { fur: '#937a5e', furD: '#38281c', furM: '#705a44', furL: '#c0a67e', cream: '#fbf0d8', creamD: '#c4a880', nose: '#e08478', noseD: '#74342e', mouth: '#2a0d0c', line: '#20140d',
  iris: '#b8b236', irisL: '#e2da68', irisG: '#87862a', irisD: '#444212', whisk: '#fff8ea' });
const TOM4 = (() => {
  const TONE = ['#32241a', '#584431', '#745d45', '#927859', '#b0946d', '#efdfbe'], WCH = [-2.6, 0.6, 0.35, 0.3];
  const H0 = a => { const c = Math.cos(a), s = Math.sin(a); return [c * (124 + Math.max(0, s) * Math.abs(c) * 34), s * (98 + Math.max(0, s) * 15) + 6]; };          // контур головы
  const J = i => Math.sin(i * 12.9898 + (FRAME % 6) * 2.4) * 0.06;                                                                                                // «кипение» пряди
  const seg = (x, y, P) => { let d = 1e9; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], k = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)); d = Math.min(d, Math.hypot(x - ax - (bx - ax) * k, y - ay - (by - ay) * k)); } return d; };
  // полосы табби: [ломаная, полуширина]
  const STR = [[[[0, -46], [0, -72], [1, -99]], 4]]; for (const s of [-1, 1]) STR.push([[[s * 13, -46], [s * 15, -70], [s * 20, -98]], 4.4], [[[s * 28, -52], [s * 33, -72], [s * 42, -94]], 4], [[[s * 80, -8], [s * 102, -3], [s * 132, 12]], 5], [[[s * 78, 16], [s * 102, 26], [s * 130, 48]], 5], [[[s * 72, 44], [s * 92, 60], [s * 108, 80]], 3.6]);
  function strand(P, x, y, a, len, hw, bend) { const c = Math.cos(a), s = Math.sin(a), nx = -s * hw, ny = c * hw, mx = x + c * len * 0.55 - s * bend, my = y + s * len * 0.55 + c * bend, tx = x + c * len, ty = y + s * len; P.moveTo(x - nx, y - ny); P.quadraticCurveTo(mx - nx * 0.8, my - ny * 0.8, tx, ty); P.quadraticCurveTo(mx + nx * 0.8, my + ny * 0.8, x + nx, y + ny); }
  // пряди головы: [x, y, угол, длина, полуширина, изгиб, тон, параллакс]
  const HAIR = (() => { const r = rng(5311), out = []; for (let i = 0; i < 3900; i++) { const a = r() * 6.283, q = Math.sqrt(r()), [bx, by] = H0(a), x = bx * q, y = (by - 6) * q + 6, m = Math.hypot(x / 44, (y - 46) / 34), st = STR.reduce((v, [P, w]) => Math.max(v, 1 - seg(x, y, P) / w), 0);
      const dx = x, dy = y - 22, L = Math.hypot(dx, dy) || 1, aa = Math.atan2(dy / L + 0.45 * Math.abs(x) / 126, dx / L) + (r() - 0.5) * 0.45, len = (m < 1.1 ? 7 : 11 + 7 * q) * (0.7 + r() * 0.6), k = r();
      let tone = m < 1 ? (k < 0.12 ? 3 : k < 0.45 ? 4 : 5) : k < 0.3 ? 2 : k < 0.72 ? 3 : k < 0.94 ? 4 : 1; if (m >= 1 && m < 1.45 && k > 0.5) tone = 4; if (y > 62 && Math.abs(x) < 46 && k > 0.45) tone = k > 0.75 ? 5 : 4; if (st > 0 && r() < 0.35 + st) tone = r() < 0.6 ? 0 : 1;
      out.push([x, y, aa, len * 1.2, 0.4 + r() * 0.5, (r() - 0.5) * 6, tone, lerp(1, 0.3, q)]); } return out; })();
  const lod = n => Math.round(n * clamp(S / 1.3, 0.35, 1));
  // пушистый силуэт: мягкие кисточки наружу; amp(a) — длина
  function tufts(N, pt, amp, lean, seed) { const r = rng(seed), P = new Path2D(), B = [], TP = []; for (let i = 0; i <= N; i++) B.push(pt(i / N * 6.283 + (i % N) * 0)); P.moveTo(B[0][0], B[0][1]); for (let i = 0; i < N; i++) { const a = (i + 0.5) / N * 6.283, [x, y] = B[i], [x2, y2] = B[i + 1], L = Math.hypot(x2 - x, y2 - y) || 1, nx = (y2 - y) / L, ny = -(x2 - x) / L, am = amp(a) * (0.35 + r() * 0.9), le = lean(a) * am + J(i + seed) * 12, tx = (x + x2) / 2 + nx * am + (x2 - x) / L * le, ty = (y + y2) / 2 + ny * am + (y2 - y) / L * le; TP.push([tx, ty]); P.quadraticCurveTo(x + nx * am * 0.35, y + ny * am * 0.35, tx, ty); P.quadraticCurveTo(x2 + nx * am * 0.2, y2 + ny * am * 0.2, x2, y2); } P.closePath(); return { P, B, TP }; }
  const outl = (P, w, col = TM.line) => { ctx.save(); ctx.lineJoin = 'round'; ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(P); ctx.restore(); };
  const fillG = (P, x, y, r0, r1, st, a = 1) => { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); st.forEach(([k, c]) => g.addColorStop(k, c)); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.fill(P); ctx.restore(); };
  const taper = (pts, w, col, a = 1) => { const Q = spline(pts, false, 6), n = Q.length, L = [], R = []; Q.forEach((p, i) => { const A = Q[Math.max(0, i - 1)], B = Q[Math.min(n - 1, i + 1)], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, k = w / 2 * Math.sin(Math.PI * clamp(0.12 + 0.88 * i / (n - 1))); L.push([p[0] - dy / l * k, p[1] + dx / l * k]); R.push([p[0] + dy / l * k, p[1] - dx / l * k]); }); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fill(pathOf(L.concat(R.reverse()))); ctx.restore(); };
  const drop = (pts, w0, w1, col, a = 1) => { const Q = spline(pts, false, 7), n = Q.length; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; const L = [], R = []; Q.forEach((p, i) => { const A = Q[Math.max(0, i - 1)], B = Q[Math.min(n - 1, i + 1)], dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, k = lerp(w0, w1, i / (n - 1)) / 2; L.push([p[0] - dy / l * k, p[1] + dx / l * k]); R.push([p[0] + dy / l * k, p[1] - dx / l * k]); }); ctx.fill(pathOf(L.concat(R.reverse()))); ctx.restore(); };
  // шерсть внутри любой формы: n прядей по направлению ang(x, y)
  function furIn(P, bb, n, ang, len, tones, seed, hw = 1) { const r = rng(seed), B = TONE.map(() => new Path2D()); n = lod(n); for (let i = 0; i < n; i++) { const x = lerp(bb[0], bb[2], r()), y = lerp(bb[1], bb[3], r()); strand(B[tones[Math.floor(r() * tones.length)]], x, y, ang(x, y) + (r() - 0.5) * 0.5 + J(i), len * (0.6 + r() * 0.8), hw * (0.6 + r() * 0.7), (r() - 0.5) * 3); } ctx.save(); ctx.clip(P); [2, 3, 1, 4, 0, 5].forEach(k => { ctx.globalAlpha = 0.85; ctx.fillStyle = TONE[k]; ctx.fill(B[k]); }); ctx.restore(); }
  const light = (P, L, r, y = 0, a = 1) => { ctx.save(); ctx.clip(P); let g = ctx.createLinearGradient(-L.side * r, y, L.side * r, y - r * 0.3); g.addColorStop(0, 'rgba(30,14,24,0.32)'); g.addColorStop(0.45, 'rgba(24,12,20,0)'); g.addColorStop(0.75, 'rgba(255,214,150,0)'); g.addColorStop(1, 'rgba(255,214,150,0.32)'); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(-700, -900, 1400, 1800); ctx.restore(); };

  function ear(s, fx, up, L) { const kx = -fx * 0.25, X = x => s * (96 + (x - 92) * 0.8) + kx, Y = (y, k = 1) => -69 + (y + 78) * 0.78 - up * k; ctx.save();
    const C = [[X(52), Y(-84, 0.4)], [X(70), Y(-108)], [X(98), Y(-110)], [X(122), Y(-88)], [X(130), Y(-60, 0.7)], [X(117), Y(-47, 0.6)], [X(100), Y(-54, 0.6)], [X(82), Y(-66, 0.4)]];
    const inn = pathOf(spline([[X(84), Y(-68, 0.4)], [X(104), Y(-62, 0.6)], [X(128), Y(-64, 0.7)], [X(124), Y(-44, 0.6)], [X(110), Y(-39, 0.6)], [X(94), Y(-50, 0.5)]], true, 6)); outl(inn, 4); ctx.fillStyle = '#f0a08c'; ctx.fill(inn); shadeG(inn, 0, Y(-70), 0, Y(-38), '#7a3428', 0.5);
    const Q = spline(C, true, 7), P = pathOf(Q); outl(P, 4, TM.furD); ctx.fillStyle = TM.furM; ctx.fill(P); const cx = X(92); fillG(P, cx, Y(-92), 4, 48, [[0, '#c4a982'], [1, 'rgba(120,96,70,0)']]); furIn(P, bbOf(Q), 190, (x, y) => Math.atan2(y - Y(-104), (x - X(58)) || 1), 13, [2, 3, 3, 4], 900 + s, 0.7); shadeG(P, 0, Y(-44), 0, Y(-84), '#3a2418', 0.35);
    const T = new Path2D(); for (let k = 0; k < 9; k++) strand(T, X(88 + k * 4.6), Y(-52 - Math.abs(k - 5) * 1.5, 0.6), Math.PI / 2 - s * (0.5 - k * 0.05) + J(k), 9 + (k % 3) * 4, 1.5, 1); ctx.fillStyle = TM.furM; ctx.fill(T); ctx.restore(); if (s === L.side) taper([[X(74), Y(-107)], [X(99), Y(-108)], [X(121), Y(-86)], [X(128), Y(-64, 0.7)]], 4, L.rim, 0.85); }

  function head(o, E, V, L, t, lx, ly) {
    const fx = lx * 14, fy = ly * 6, OF = OUTFIT[o.outfit] || OUTFIT.puffer, e = E.ears || 0, SH = a => (Math.sin(a) < 0 ? 0.15 : 0.3) * fx;
    if (OF.hat === 'furhood' && !o.noHat) hoodBack(t); if (HATBACK[OF.hat] && !o.noHat) HATBACK[OF.hat](t, o);
    // ---- силуэт
    const sil = tufts(92, a => { const p = H0(a); return [p[0] + SH(a), p[1]]; }, a => { const c = Math.abs(Math.cos(a)), s = Math.sin(a); return s < -0.55 ? 5 : s < 0.1 ? 6 + 9 * c : 12 + 9 * c; }, a => Math.cos(a) * (Math.sin(a) < 0.5 ? 0.8 : 0.35), 77);
    { const r = rng(4417), K = new Path2D(), Z = [new Path2D(), new Path2D(), new Path2D()], n = lod(620); for (let i = 0; i < n; i++) { const a = r() * 6.283, s = Math.sin(a), c = Math.cos(a), b = H0(a), q = 0.93 + r() * 0.05, x = b[0] * q + SH(a), y = (b[1] - 6) * q + 6, ln = (s < -0.55 ? 15 : s < 0.1 ? 19 : 25) * (0.6 + r() * 0.7), aa = Math.atan2(s * 0.9 + 0.35 * Math.abs(c), c) + (r() - 0.5) * 0.5 + J(i); strand(K, x, y, aa, ln + 1.6, 3, (r() - 0.5) * 6); strand(Z[i % 3], x, y, aa, ln, 1.6, (r() - 0.5) * 6); } sil.fz = Z;
      ctx.save(); ctx.fillStyle = TM.furD; ctx.globalAlpha = 0.85; ctx.fill(K); ctx.restore(); outl(sil.P, 4.4, TM.furD); ctx.save(); Z.forEach((z, i) => { ctx.fillStyle = TONE[2 + i]; ctx.fill(z); }); ctx.restore(); }
    ctx.fillStyle = TM.fur; ctx.fill(sil.P); fillG(sil.P, fx, 34, 12, 150, [[0, '#ebd6b0'], [0.4, '#b09572'], [0.75, '#8a7255'], [1, '#624e39']]);
    ctx.save(); ctx.clip(sil.P); for (const [P, w] of STR) taper(P.map(([x, y]) => [x + fx * (Math.abs(x) > 60 ? 0.5 : 0.9), y]), w * 2.4, TM.furD, 0.55); ctx.restore();
    { const B = TONE.map(() => new Path2D()), n = lod(HAIR.length); for (let i = 0; i < n; i++) { const [x, y, a, len, hw, bd, tn, px] = HAIR[i]; strand(B[tn], x + fx * px, y, a + J(i), len, hw, bd); } ctx.save(); [2, 3, 1, 4, 5, 0].forEach(k => { ctx.globalAlpha = k === 5 ? 0.7 : 0.8; ctx.fillStyle = TONE[k]; ctx.fill(B[k]); }); ctx.restore(); }
    light(sil.P, L, 140, 0); { ctx.save(); ctx.clip(sil.P); const g = ctx.createLinearGradient(0, 70, 0, 118); g.addColorStop(0, 'rgba(20,8,14,0)'); g.addColorStop(1, 'rgba(40,20,24,0.22)'); ctx.fillStyle = g; ctx.fillRect(-200, 60, 400, 80); ctx.restore(); }
    { const R = new Path2D(); sil.B.slice(0, -1).forEach(([x, y], i) => { if ((x - fx * 0.2) * L.side < 40) return; const [tx, ty] = sil.TP[i], a = Math.atan2(ty - y, tx - x); strand(R, lerp(x, tx, -0.15), lerp(y, ty, -0.15), a, Math.hypot(tx - x, ty - y) * 0.95, 0.8, 0); }); ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = L.rim; ctx.fill(R); ctx.restore(); }
    if (!['bubble', 'furhood', 'diver', 'ushanka', 'aviator'].includes(OF.hat) || o.noHat) for (const s of [-1, 1]) ear(s, fx, e * 9, L);

    // ---- морда: подбородок, подушечки
    const tk = clamp(V.talk ?? (V.open > 0 || V.press || V.round > 0.5 ? 1 : 0)), grit = E.mouth === 'frown' && (E.bL || 0) > 0.3 && tk < 0.5, op = lerp(E.mouth === 'o' ? 0.36 : E.mouth === 'grin' ? 0.28 : grit ? 0.2 : 0, V.open, tk), jaw = op * 34, nx = fx * 1.1, ny = 20 + fy, my = ny + 15;
    { const C = pathOf(spline([[-30 + fx, 46], [30 + fx, 46], [31 + fx, 64 + jaw * 0.7], [17 + fx, 79 + jaw], [-17 + fx, 79 + jaw], [-31 + fx, 64 + jaw * 0.7]], true, 6)); fillG(C, fx, 66 + jaw * 0.6, 2, 38, [[0, 'rgba(242,226,196,0.95)'], [0.5, 'rgba(242,226,196,0.7)'], [0.85, 'rgba(242,226,196,0)'], [1, 'rgba(242,226,196,0)']]); furIn(C, [fx - 32, 50, fx + 32, 82 + jaw], 90, (x, y) => Math.atan2(30, (x - fx) * 0.9), 9, [3, 4, 5, 5], 640, 0.6); }
    for (const s of [-1, 1]) { const p = ellPts(fx + s * 19, 41, 28, 18, s * 0.18, 0, 24), P = pathOf(p); fillG(P, fx + s * 16, 37, 2, 30, [[0, '#fff3da'], [0.65, 'rgba(242,226,196,0.95)'], [1, 'rgba(226,204,166,0.25)']]); furIn(P, bbOf(p), 80, (x, y) => Math.atan2(y - 26, x - fx), 9, [4, 5, 5], 650 + s, 0.7);
      ctx.fillStyle = '#4a3424'; for (const [dx, dy] of [[14, 35], [22, 33], [31, 36], [19, 42], [28, 44]]) { ctx.beginPath(); ctx.arc(s * dx + fx, dy, 1.5, 0, 6.3); ctx.fill(); } }
    for (const s of [-1, 1]) { const bx = s * 76 + fx * 0.6, g = ctx.createRadialGradient(bx, 34, 2, bx, 34, 25); g.addColorStop(0, 'rgba(230,110,90,0.12)'); g.addColorStop(1, 'rgba(240,120,100,0)'); ctx.fillStyle = g; ctx.fillRect(bx - 26, 8, 52, 52); }
    mouth(nx, my, V, E, op, grit, t);
    // ---- нос
    { taper([[nx, ny + 6], [nx, my + 3]], 2.8, TM.line, 0.9); const N = pathOf(spline([[nx - 12, ny - 5], [nx - 6, ny - 8], [nx, ny - 7], [nx + 6, ny - 8], [nx + 12, ny - 5], [nx + 8, ny + 3], [nx, ny + 8], [nx - 8, ny + 3]], true, 6)); outl(N, 2.8, TM.noseD); fillG(N, nx - 3, ny - 6, 1, 18, [[0, '#ffc2b4'], [0.5, TM.nose], [1, '#c86a60']]);
      ctx.fillStyle = '#4a1816'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(nx + s * 5.5, ny + 1, 2.2, 1.3, s * -0.5, 0, 6.3); ctx.fill(); } ctx.fillStyle = 'rgba(255,246,238,0.85)'; ctx.beginPath(); ctx.ellipse(nx - 4, ny - 6, 4.2, 1.7, -0.1, 0, 6.3); ctx.fill(); }
    // ---- глаза
    const blink = !o.noBlink && (((t + 0.4) % 3.9) < 0.1 || ((t + 2.1) % 8.3) < 0.1); for (const s of [-1, 1]) eye(s, s * 46 + fx, -11 + fy, E, o, lx, ly, blink, L);
    // ---- усы: дугой, тонкие; у бровей по две
    for (const s of [-1, 1]) { for (let k = 0; k < 5; k++) { const w = Math.sin(t * 2.6 + k * 0.9 + s) * 2.5; drop([[s * (37 + k % 2 * 5) + fx, 33 + k * 3.4], [s * (86 + k * 5) + fx * 0.5, 22 + k * 12 + w * 0.5], [s * (168 - Math.abs(k - 2) * 9) + fx * 0.3, 26 + k * 25 + w]], 2.3, 0.35, TM.whisk, 0.95); } for (let k = 0; k < 2; k++) drop([[s * (46 + k * 8) + fx, -52], [s * (62 + k * 12) + fx * 0.8, -84 - k * -6], [s * (86 + k * 18), -112 + k * 14]], 1.6, 0.3, TM.whisk, 0.7); }
    if (o.sweat) { const q = (t * 0.9) % 1, x = -L.side * 92 * -1 + fx * 0.3, y = -44 + q * 26; const D = pathOf(spline([[x, y - 15], [x + 8, y + 1], [x + 6, y + 9], [x, y + 12], [x - 6, y + 9], [x - 8, y + 1]], true, 5)); outl(D, 3, '#2a5a86'); fillG(D, x - 2, y + 5, 1, 16, [[0, '#e8f8ff'], [1, '#6cb8ea']]); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x - 3, y + 3, 1.8, 3, 0.3, 0, 6.3); ctx.fill(); }
    if (o.frost) for (let k = 0; k < 14; k++) { const r = rng(k + 3), x = (r() - 0.5) * 210, y = -70 + r() * 150; line([[x, y], [x + 4, y + 6]], { w: 2.2, col: '#ffffff', a: 0.9, pass2: false }); }
    for (const s of [-1, 1]) { ctx.save(); ctx.globalAlpha = E.blush ? 0.4 : 0; ctx.fillStyle = '#e0685a'; ctx.beginPath(); ctx.ellipse(s * 72 + fx * 0.6, 26, 18, 10, 0, 0, 6.3); ctx.fill(); ctx.restore(); }
    hat5(OF.hat, t, o, fx, L, OF);
  }

  function eye(s, ex, ey, E, o, lx, ly, blink, L) {
    const wide = Math.max(0, -E.lid), RX = 31.5, RY = 33.5 * (1 + wide * 0.3), rot = s * 0.06, lid = blink || (E.winkR && s > 0) || E.closed ? 1 : clamp(E.lid * 0.8 - 0.04 + (s > 0 ? (E.squintR || 0) * 0.7 : 0) + (o.squint || 0), -0.2, 1), low = (E.low || 0) * 0.8, ang = (s < 0 ? E.bL : E.bR) < 0 ? -1.2 : 1, kn = (E.knit || 0) * ang - (lid > 0.1 && ang > 0 && !E.knit ? 0.55 : 0), C = ellPts(ex, ey, RX, RY, rot, 0, 40), P = pathOf(C);
    { const k = lid > 0.98 ? 0.12 : 0.5, g = ctx.createRadialGradient(ex, ey + 1, RX * 0.85, ex, ey + 1, RX + 13); g.addColorStop(0, `rgba(66,44,30,${k})`); g.addColorStop(1, 'rgba(66,44,30,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey + 1, RX + 13, 0, 6.3); ctx.fill(); }
    if (lid < 0.98) { ctx.save(); ctx.clip(P); const px = ex + lx * 7, py = ey + ly * 6 + 1, g = ctx.createRadialGradient(px, py + 10, 4, ex, ey, RY * 1.08); g.addColorStop(0, TM.irisL); g.addColorStop(0.55, TM.iris); g.addColorStop(0.9, TM.irisG); g.addColorStop(1, TM.irisD); ctx.fillStyle = g; ctx.fillRect(ex - 50, ey - 60, 100, 120);
      const I = new Path2D(); for (let q = 0; q < 22; q++) { const a = q / 22 * 6.283; strand(I, px + Math.cos(a) * 14, py + Math.sin(a) * 14, a, 14 + (q * 7 % 5), 1.3, 0); } ctx.globalAlpha = 0.28; ctx.fillStyle = '#fff6b8'; ctx.fill(I); ctx.globalAlpha = 1;
      const pr = 12.5 + 10.5 * E.pupil, pg = ctx.createRadialGradient(px, py + pr * 0.7, 1, px, py, pr * 1.1); pg.addColorStop(0, '#4a3418'); pg.addColorStop(0.55, '#1a100a'); pg.addColorStop(1, '#0c0705'); ctx.fillStyle = 'rgba(70,62,14,0.45)'; ctx.beginPath(); ctx.ellipse(px, py, pr + 2.4, pr * 1.06 + 2.4, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(px, py, pr, pr * 1.06, 0, 0, 6.3); ctx.fill();
      { const g2 = ctx.createLinearGradient(0, ey - RY, 0, ey - 4); g2.addColorStop(0, 'rgba(50,30,14,0.42)'); g2.addColorStop(1, 'rgba(50,30,14,0)'); ctx.fillStyle = g2; ctx.fillRect(ex - 50, ey - 60, 100, 60); }
      const b = (dx, dy, r, a = 1) => { ctx.fillStyle = `rgba(255,255,252,${a})`; ctx.beginPath(); ctx.ellipse(px + dx, py + dy, r * 1.05, r, -0.4, 0, 6.3); ctx.fill(); }, q = Math.max(11, pr * 0.62), dn = Math.max(0, lid) * RY * 0.9; b(-q * 0.6, -q * 0.7 + dn, 7.2); b(q * 0.7, q * 0.75, 3.6, 0.92); b(-q * 0.75, q * 0.8, 2.1, 0.7); if (E.sparkle) { b(q * 0.7, -q * 0.75, 4, 0.95); b(0, q * 1.1, 2, 0.9); }
      ctx.restore(); }
    // веки — дугой, мягкие
    const top = ey - RY - 3 + (RY * 2 + 5) * Math.max(0, lid), bw = 9 * (1 - Math.max(0, lid)) + 1.5, T3 = [[ex - RX - 2, top + bw - s * kn * 7], [ex, top - bw * 0.3], [ex + RX + 2, top + bw + s * kn * 7]], by1 = ey + RY + 2 - RY * 1.1 * low, B3 = [[ex - RX - 4, by1 + 4], [ex, by1 - 3], [ex + RX + 4, by1 + 4]];
    const fl = (l3, up) => { const Q = pathOf(spline(l3, false, 8).concat([[ex + RX + 20, up ? ey - 70 : ey + 70], [ex - RX - 20, up ? ey - 70 : ey + 70]])); ctx.save(); ctx.clip(P); ctx.fillStyle = up ? '#8b7357' : '#ad9470'; ctx.fill(Q); ctx.clip(Q); furIn(Q, [ex - RX, ey - RY - 4, ex + RX, ey + RY + 4], 110, (x) => (up ? 1.57 : -1.57) + (ex - x) * 0.012 * (up ? 1 : -1), 9, [2, 3, 3, 4], 700 + s + (up ? 0 : 9), 0.6); ctx.restore(); };
    if (lid >= 0.98) { ctx.save(); ctx.clip(P); ctx.globalAlpha = 0.6; furIn(P, bbOf(C), 110, () => 1.57, 9, [2, 3, 3, 4], 720 + s, 0.6); ctx.restore(); const u = E.closed || E.winkR ? -1 : 1; taper([[ex - RX + 1, ey + 6], [ex, ey + 6 + 12 * u], [ex + RX - 1, ey + 6]], 6, TM.line); }
    else { if (lid > 0.1) fl(T3, true); if (low > 0) fl(B3, false); ctx.save(); if (lid > 0.1) { ctx.globalAlpha = 0.18; outl(P, 1.6, TM.furD); ctx.globalAlpha = 1; ctx.beginPath(); ctx.rect(ex - 60, top + bw * 0.4, 120, 90); ctx.clip(); } if (low > 0) { ctx.beginPath(); ctx.rect(ex - 60, ey - 90, 120, by1 + 3 - ey + 90); ctx.clip(); } outl(P, 2.6); ctx.restore();
      if (lid > 0.1) taper(T3, 7, TM.line); else taper([[ex - RX - 1, ey - RY * 0.45], [ex - RX * 0.62, ey - RY * 0.84], [ex, ey - RY - 0.5], [ex + RX * 0.62, ey - RY * 0.84], [ex + RX + 1, ey - RY * 0.45]], 5, TM.line);
      if (low > 0) taper(B3, 2.6, TM.furD, 0.7); }
    // брови: короткие мягкие мазки
    const br = s < 0 ? E.bL : E.bR, by = ey - RY - 9 - Math.max(-0.1, br) * 7, wor = kn * 10; drop([[ex - s * 17, by - wor + 3], [ex - s * 3, by - 2 - wor * 0.25], [ex + s * 13, by + 3 + wor * 0.3]], 7.4, 1.8, TM.line, 0.9);
  }

  // рот. Речь (V.talk) — форма звука, эмоция двигает только уголки; молчит — рот эмоции
  function mouth(x, y, V, E, op, grit, t = 0) {
    const tk = clamp(V.talk ?? (V.open > 0 || V.press || V.round > 0.5 ? 1 : 0)), m = E.mouth, rd = clamp(lerp(m === 'o' ? 0.9 : 0, V.round, tk)), c = (1 - rd) * (m === 'grin' ? 6 : m === 'smile' ? 5 : m === 'smirk' ? 4 : m === 'frown' ? -3.5 : m === 'o' ? 0 : m === 'flat' ? 0.6 : 2.6);
    if (op < 0.07) { const pr = V.press || 0, w = lerp(3.4, 4.4, pr), wd = lerp(23, 19, pr), f = m === 'frown' ? 1 : 0, sm = m === 'smirk' ? 5 : 0; for (const s of [-1, 1]) taper([[x, y + 1], [x + s * wd * 0.48, y + 7 - f * 3 - pr * 2], [x + s * wd, y + 3 - c * 0.8 + f * 2 - (s > 0 ? sm : 0)]], w, TM.line); if (pr > 0.4) taper([[x - 9, y + 11], [x, y + 12.5], [x + 9, y + 11]], 2, TM.furD, 0.35 * pr); return; }
    const rw = lerp(27 * lerp(m === 'grin' ? 1.1 : 0.95, V.wid, tk), 11.5, rd), h = 5 + op * 37 + rd * 4, top = y + 2 + rd * h * 0.16, up = [], dn = [];
    for (let i = 0; i <= 16; i++) { const u = Math.cos(i / 16 * Math.PI), X = x - u * rw, yc = top + 2 - (m === 'frown' || grit ? 0 : 2.8 * (1 - rd) * (X - x) / rw) - c * (grit ? 0 : 1) * u * u + (grit ? 5 * u * u : 0); up.push([X, yc + 2.6 * Math.sin(Math.PI * Math.abs(u)) * (1 - rd) - rd * h * 0.3 * Math.sqrt(1 - u * u) + (grit ? Math.sin(t * 34 + i) * 0.35 : 0)]); dn.push([X, yc + h * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(u), grit ? 3.4 : 2.2)), lerp(0.62, 0.5, rd)) - (grit ? 4 * (1 - u * u) : 0)]); }
    const Q = up.concat(dn.slice(1, -1).reverse()), P = pathOf(Q.concat([Q[0]])); if (rd > 0.45) outl(P, 9 * rd, 'rgba(222,140,122,0.8)'); outl(P, 4.2); fillG(P, x, top, 2, 46, [[0, '#4a1418'], [1, '#8a3036']]); ctx.save(); ctx.clip(P);
    const bot = top + 2 + h, tg = clamp(lerp(m === 'grin' || m === 'o' ? 1 : 0, V.tongue || 0, tk)), tip = lerp(0, V.tip || 0, tk), te = lerp(grit ? 1 : m === 'grin' ? 0.8 : 0, V.teeth || 0, tk), both = lerp(grit ? 1 : 0, V.both || 0, tk);
    if (tg > 0.05) { ctx.fillStyle = '#f08a8c'; ctx.beginPath(); ctx.ellipse(x, bot + 2, rw * 0.66, (6 + op * 10) * tg + 2, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = 'rgba(255,220,214,0.6)'; ctx.beginPath(); ctx.ellipse(x - 3, bot - 2 - op * 5, rw * 0.26, 2.2, 0, 0, 6.3); ctx.fill(); }
    if (tip > 0.05) { ctx.fillStyle = '#f08a8c'; ctx.beginPath(); ctx.ellipse(x, lerp(bot + 6, top + 11, tip), rw * 0.42, 6.5, 0, 0, 6.3); ctx.fill(); }
    const band = (E1, hh, d) => { const G = E1.map(([a, b]) => [a, b + hh * d]); ctx.fillStyle = '#fffaf0'; ctx.fill(pathOf(E1.concat(G.slice().reverse()))); ctx.strokeStyle = 'rgba(160,110,90,0.32)'; ctx.lineWidth = 0.9; for (const i of [4, 6, 8, 10, 12]) { ctx.beginPath(); ctx.moveTo(E1[i][0], E1[i][1]); ctx.lineTo(G[i][0], G[i][1]); ctx.stroke(); } ctx.beginPath(); G.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.stroke(); };
    if (both > 0.05) band(dn, h * 0.46 * both, -1); if (te > 0.05) band(up, Math.min(h * 0.5, 4 + 3.2 * te) * te, 1);
    if (rd < 0.5 && op > 0.24 && !grit) { ctx.fillStyle = '#fffaf0'; for (const s of [-1, 1]) { const i = s < 0 ? 5 : 11, [a, b] = up[i]; ctx.beginPath(); ctx.moveTo(a - 3.2, b); ctx.quadraticCurveTo(a - 2, b + 11, a, b + 13); ctx.quadraticCurveTo(a + 2, b + 11, a + 3.2, b); ctx.fill(); } }
    const lp = (V.lip || 0) * tk; if (lp > 0.05) { ctx.fillStyle = '#e9b8a0'; ctx.beginPath(); ctx.ellipse(x, bot + 1, rw * 0.8, h * 0.62 * lp + 2, 0, 0, 6.3); ctx.fill(); }
    ctx.restore(); if (lp > 0.4) taper([[x - rw * 0.7, bot - h * 0.42], [x, bot - h * 0.6], [x + rw * 0.7, bot - h * 0.42]], 1.6, TM.line, 0.6 * lp);
  }

  // ---- лапа: пушистый кулачок с пальцами; r — радиус (рука 25, крупная cPaw 82)
  function paw(r, far, seed, L = { side: 1, rim: '#ffe3a8' }) {
    const k = r / 25, sil = tufts(26, a => [Math.cos(a) * r * 1.02, Math.sin(a) * r * 0.94], a => (Math.sin(a) > 0.2 ? 0.1 : 0.15) * r, () => 0.4, seed); outl(sil.P, 3.8 * Math.sqrt(k), TM.furD); ctx.fillStyle = far ? TM.furM : TM.fur; ctx.fill(sil.P); fillG(sil.P, -r * 0.2, -r * 0.3, 1, r * 1.25, [[0, far ? '#b0967a' : '#e4cda6'], [0.6, far ? '#866c50' : '#b39a78'], [1, '#77603f']]);
    furIn(sil.P, [-r * 1.1, -r * 1.1, r * 1.1, r * 1.1], 130 * Math.min(2.6, k), (x, y) => Math.atan2(y + r * 1.6, x * 0.8), 7.5 * Math.sqrt(k) * 1.1, far ? [1, 2, 2, 3] : [2, 3, 3, 4, 4], seed + 1, 0.8 * Math.sqrt(k)); }
  const toes = (r, d) => { for (const q of [-1, 0, 1]) taper([[q * r * 0.36, d * r * 0.95], [q * r * 0.4, d * r * 0.62], [q * r * 0.33, d * r * 0.3]], r * 0.13, TM.line, 0.85); };

  return { head, paw, toes, furIn, strand, outl, fillG, taper, drop, tufts,
    tail(TL, t, L) { // хвост: мягкие пряди, тёмные кольца, тёмный кончик
      const n = TL.length, W = i => lerp(30, 20, i / (n - 1)) * Math.min(1, 0.5 + (n - 1 - i) * 0.12), D = i => { const a = TL[Math.max(0, i - 1)], b = TL[Math.min(n - 1, i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); }, ring = i => i > n * 0.9 || (i / n * 6.5) % 1 < 0.42, P = pathOf(tubeP(TL, 62, 38)), r = rng(911), E = TONE.map(() => new Path2D()), K = new Path2D();
      const tip = TL[n - 1], cap = new Path2D(); cap.arc(tip[0], tip[1], 16, 0, 6.3);
      for (let i = 1; i < n; i++) for (const s of [-1, 1]) for (let q = 0; q < 2; q++) { const d = D(i), w = W(i), x = TL[i][0] - Math.sin(d) * w * 0.7 * s, y = TL[i][1] + Math.cos(d) * w * 0.7 * s, l = 19 + r() * 9, a = d + s * (0.42 + r() * 0.3) + J(i * 3 + q); strand(K, x, y, a, l + 2, 5.2, 0); strand(E[ring(i) ? (q ? 0 : 1) : (q ? 2 : 3)], x, y, a, l, 4, 0); }
      for (let q = 0; q < 9; q++) { const a = D(n - 1) + (q - 4) * 0.3; strand(K, tip[0], tip[1], a, 33 - Math.abs(q - 4) * 3, 6, 0); strand(E[q % 2], tip[0], tip[1], a, 30 - Math.abs(q - 4) * 3, 4.6, 0); }
      ctx.save(); outl(P, 5, TM.furD); outl(cap, 4, TM.furD); ctx.fillStyle = TM.furD; ctx.fill(K); ctx.fillStyle = TM.furM; ctx.fill(P); ctx.fillStyle = TM.furD; ctx.fill(cap); E.forEach((p, i) => { ctx.fillStyle = TONE[i]; ctx.fill(p); });
      const I = TONE.map(() => new Path2D()); for (let j = 0; j < lod(620); j++) { const i = Math.floor(r() * n), d = D(i), o = (r() * 2 - 1), w = W(i) * o; strand(I[ring(i) ? (r() < 0.75 ? 0 : 1) : [2, 3, 3, 4][Math.floor(r() * 4)]], TL[i][0] - Math.sin(d) * w, TL[i][1] + Math.cos(d) * w, d + o * 0.4 + (r() - 0.5) * 0.4 + J(j), 10 + r() * 8, 0.7 + r() * 0.8, (r() - 0.5) * 3); } ctx.globalAlpha = 0.88; [2, 3, 1, 4, 0].forEach(q => { ctx.fillStyle = TONE[q]; ctx.fill(I[q]); }); ctx.restore(); },
    foot(x, y, k, L) { const p = tufts(24, a => [x + Math.cos(a) * 32, y + Math.sin(a) * 16], a => Math.sin(a) > 0.3 ? 2 : 4.5, () => 0.4, 520 + k); outl(p.P, 4.6); ctx.fillStyle = TM.furL; ctx.fill(p.P); fillG(p.P, x, y - 8, 2, 36, [[0, '#d8bf96'], [0.6, '#a58a66'], [1, '#5e4932']]); furIn(p.P, [x - 34, y - 18, x + 34, y + 18], 110, (a, b) => Math.atan2(b - y + 26, a - x), 8, [2, 3, 4, 4, 5], 530 + k, 0.8); for (const q of [-1, 0, 1]) taper([[x + q * 11, y + 14], [x + q * 12, y + 6], [x + q * 10, y - 2]], 3, TM.line, 0.85); },
    body(bp, bob, L, OF) { // объём костюма: свет сбоку, тень под головой и у пояса, складки от плеч
      ctx.save(); ctx.clip(bp.path); let g = ctx.createRadialGradient(L.side * 34, -190 + bob, 8, 0, -170 + bob, 118); g.addColorStop(0, 'rgba(255,240,205,0.20)'); g.addColorStop(0.5, 'rgba(255,240,205,0)'); g.addColorStop(1, 'rgba(12,4,24,0.42)'); ctx.fillStyle = g; ctx.fillRect(-120, -270, 240, 230); g = ctx.createLinearGradient(0, -246 + bob, 0, -206 + bob); g.addColorStop(0, 'rgba(14,4,16,0.55)'); g.addColorStop(1, 'rgba(14,4,16,0)'); ctx.fillStyle = g; ctx.fillRect(-120, -260, 240, 70);
      for (const s of [-1, 1]) { taper([[s * 62, -214 + bob], [s * 56, -180 + bob], [s * 62, -148 + bob]], 4.5, 'rgba(12,4,20,1)', 0.28); taper([[s * 80, -152 + bob], [s * 66, -132 + bob], [s * 46, -118 + bob]], 4, 'rgba(12,4,20,1)', 0.26); taper([[s * 86, -136 + bob], [s * 72, -118 + bob], [s * 54, -104 + bob]], 3, 'rgba(255,240,210,1)', 0.16); } ctx.restore(); } };
})();
head5 = TOM4.head;
paw5 = function (x, y, OF, far, point) { push(x, y, 1); if (OF.mitt) mitt5(OF, far); else if (OF.gloves) { const p = pathOf(spline([[-22, -18], [0, -26], [22, -18], [26, 6], [14, 22], [-14, 22], [-26, 6]], true, 6)); TOM4.outl(p, 5); ctx.fillStyle = '#8a6a44'; ctx.fill(p); shadeG(p, 0, 24, 0, -20, '#2a1608', 0.6); TOM4.toes(23, 1); }
  else { if (point) { const p = pathOf(spline([[2, -10], [14, -24], [33, -47], [43, -47], [43, -37], [20, -6]], true, 6)); TOM4.outl(p, 4.6); ctx.fillStyle = TM.furL; ctx.fill(p); TOM4.furIn(p, [0, -50, 46, 0], 60, () => -0.8, 8, [3, 4, 4], 540, 0.8); } TOM4.paw(25, far, far ? 501 : 500); TOM4.toes(25, 1); } pop(); };
arm5 = function (sh, hand, OF, k, t) {                                       // рукав: локоть, складки, объём
  const el = [(sh[0] + hand[0]) / 2 + (k === 'near' ? 18 : -18), (sh[1] + hand[1]) / 2 + 12], C = spline([sh, el, [hand[0], hand[1] - 14]], false, 8), base = OF.sleeve || (OF.detail === 'overalls' ? OF.shirt : OF.top), P = (() => { const Q = tubeP(C, 48, 40), a0 = Math.atan2(Q[0][1] - sh[1], Q[0][0] - sh[0]); Q.pop(); for (let q = 1; q < 8; q++) { const a = a0 + Math.PI - q / 8 * Math.PI; Q.push([sh[0] + Math.cos(a) * 24, sh[1] + Math.sin(a) * 24]); } Q.push(Q[0]); return Q; })(), p = shape(P, { wash: k === 'near' ? base : shadeC(base), washA: 0.98, w: 3.6, col: TM.line, key: k === 'near' ? 80 : 83 });
  if (OF.detail === 'breton') { ctx.save(); ctx.clip(p.path); for (let y = sh[1] - 60; y < hand[1] + 20; y += 16) { ctx.fillStyle = '#1e2a4a'; ctx.globalAlpha = 0.9; ctx.fillRect(Math.min(sh[0], hand[0]) - 60, y, 160, 7); } ctx.restore(); }
  if (OF.detail === 'quilt' || OF.detail === 'astro') for (let i = 2; i < C.length - 2; i += 3) { const [x, y] = C[i]; pencil([[x - 20, y - 2], [x + 20, y + 4]], { w: 1.8, col: OF.topD, a: 0.8, pass2: false }); }
  arm6(C, p, OF, k, t, sh, hand);
  ctx.save(); ctx.clip(p.path); ctx.lineCap = 'round'; const n = C.length, off = (o, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); C.forEach(([x, y], i) => { const a = C[Math.max(0, i - 1)], b = C[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, X = x - (b[1] - a[1]) / l * o, Y = y + (b[0] - a[0]) / l * o; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); }; off(21, 15, 'rgba(12,4,24,0.22)'); off(25, 9, 'rgba(12,4,24,0.28)'); off(-12, 9, 'rgba(255,240,205,0.13)');
  for (const [q, w] of [[0.36, 1], [0.48, 1.2], [0.6, 0.9]]) { const i = Math.floor(q * (n - 1)), [x, y] = C[i], a = C[i - 1], b = C[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; TOM4.taper([[x + nx * 23, y + ny * 23], [x + nx * 6 + ny * 3, y + ny * 6 - nx * 3], [x - nx * 9 * w, y - ny * 9 * w]], 4, "#0e0418", 0.2); } ctx.restore();
  if (k === 'far') paw5(hand[0], hand[1] + 6, OF, true); };
if (typeof cPaw !== 'undefined') cPaw = function (x, y, s, rot, sleeve, key = 46100) { // крупная лапа для вставок: рукав, манжета, шерсть, пальцы
  push(x, y, s, rot); const a = blob([[-74, 60], [-84, 420], [84, 420], [74, 60], [0, 40]], { wash: sleeve, washA: 1, w: 6, col: TM.line, key }); shadeG(a.path, 86, 0, -50, 0, '#0c0418', 0.5); for (const q of [120, 190, 270]) TOM4.taper([[78, q], [30, q + 16], [-20, q + 8]], 9, '#0c0418', 0.3); const c = rect(-88, 40, 176, 50, { wash: '#fbf0d8', washA: 1, w: 5, col: TM.line }); shadeG(c.path, 90, 0, -40, 0, '#6a4a3a', 0.45);
  push(0, -24, 1); TOM4.paw(80, false, 502); TOM4.toes(80, -1); pop(); pop(); };

/* эмоции: в покое и в речи — хитрый прищур, бровь вверх, ухмылка набок; шок, восторг, страх — глаза распахнуты */
for (const [k, v] of Object.entries({
  neutral: { lid: 0.34, low: 0.12, pupil: 0.62, bL: 0, bR: 0.45, knit: 0, ears: 0, mouth: 'smirk' },
  talk: { lid: 0.27, low: 0.08, pupil: 0.64, bL: 0.1, bR: 0.45, knit: 0, ears: 0.2, mouth: 'smirk' },
  shock: { lid: -0.1, low: 0, pupil: 0.42, bL: 1, bR: 1, knit: -0.2, ears: 1, mouth: 'o' },
  awe: { lid: -0.05, low: 0, pupil: 0.95, bL: 0.7, bR: 0.7, knit: -0.2, ears: 0.6, mouth: 'o', sparkle: 1 },
  smug: { lid: 0.54, low: 0.24, pupil: 0.55, bL: -0.1, bR: 0.7, knit: 0, ears: 0.2, mouth: 'smirk' },
  sideeye: { lid: 0.46, low: 0.15, pupil: 0.52, bL: -0.2, bR: 0.1, knit: 0.1, ears: -0.2, mouth: 'flat', side: 1 },
  annoyed: { lid: 0.44, low: 0.12, pupil: 0.48, bL: -0.4, bR: -0.4, knit: 0.85, ears: -0.8, mouth: 'frown' },
  grin: { lid: 0.32, low: 0.28, pupil: 0.66, bL: 0.4, bR: 0.4, knit: 0, ears: 0.5, mouth: 'grin' },
  laugh: { lid: 1, low: 0.5, pupil: 0.6, bL: 0.6, bR: 0.6, knit: 0, ears: 0.6, mouth: 'grin', closed: 1 },
  scared: { lid: -0.12, low: 0, pupil: 1, bL: 0.9, bR: 0.9, knit: 0.6, ears: -1, mouth: 'frown' },
  cold: { lid: 0.2, low: 0.1, pupil: 0.75, bL: 0.4, bR: 0.4, knit: 0.7, ears: -0.6, mouth: 'frown' },
  proud: { lid: 0.52, low: 0.22, pupil: 0.55, bL: 0.35, bR: 0.35, knit: 0, ears: 0.3, mouth: 'smile', chin: 1 },
  suspicious: { lid: 0.34, low: 0.1, pupil: 0.48, bL: 0.5, bR: -0.4, knit: 0.3, ears: 0, mouth: 'flat', squintR: 0.45 },
  wink: { lid: 0.3, low: 0.1, pupil: 0.62, bL: 0.3, bR: -0.1, knit: 0, ears: 0.4, mouth: 'smirk', winkR: 1 },
  sad: { lid: 0.3, low: 0.08, pupil: 0.85, bL: 0.28, bR: 0.28, knit: 1.1, ears: -0.7, mouth: 'frown', tilt: 0.05 },
  grave: { lid: 0.34, low: 0.06, pupil: 0.5, bL: -0.2, bR: -0.2, knit: 0.25, ears: -0.3, mouth: 'flat' },
  angry: { lid: 0.32, low: 0.2, pupil: 0.38, bL: -0.6, bR: -0.6, knit: 1.1, ears: -1, mouth: 'frown' },
  think: { lid: 0.32, low: 0.05, pupil: 0.5, bL: -0.25, bR: 0.75, knit: 0.1, ears: 0.1, mouth: 'flat', tilt: -0.05 },
  skeptic: { lid: 0.46, low: 0.12, pupil: 0.45, bL: 0.85, bR: -0.3, knit: 0.15, ears: 0, mouth: 'flat', squintR: 0.2 },
  tender: { lid: 0.3, low: 0.2, pupil: 0.85, bL: 0.35, bR: 0.35, knit: 0.55, ears: 0.1, mouth: 'smile' },
  firm: { lid: 0.3, low: 0.1, pupil: 0.45, bL: -0.3, bR: -0.3, knit: 0.55, ears: 0.1, mouth: 'flat' },
  excited: { lid: 0.02, low: 0.08, pupil: 0.8, bL: 0.7, bR: 0.7, knit: 0, ears: 0.8, mouth: 'smile', sparkle: 1 } })) TE[k] = v;
/* русские звуки (tools/lipsync.py): open, wid, round; teeth верхние, both оба ряда, tongue язык внизу, tip кончик у зубов, lip нижняя губа под зубами */
Object.assign(VZ, { X: { open: 0, wid: 0.9, round: 0, talk: 0 }, A: { open: 0, wid: 0.8, round: 0, press: 1 }, B: { open: 0.24, wid: 1.12, round: 0, teeth: 1, tongue: 0.4 }, C: { open: 0.48, wid: 1, round: 0, teeth: 0.8, tongue: 0.8 }, D: { open: 0.92, wid: 1, round: 0.08, teeth: 0.7, tongue: 1 }, E: { open: 0.6, wid: 0.7, round: 0.72, tongue: 0.5 }, F: { open: 0.26, wid: 0.5, round: 1 },
  G: { open: 0.17, wid: 0.72, round: 0, teeth: 1, lip: 1 }, H: { open: 0.46, wid: 0.88, round: 0.1, teeth: 0.8, tip: 1 }, S: { open: 0.14, wid: 0.84, round: 0, teeth: 1, both: 0.9 }, W: { open: 0.26, wid: 0.72, round: 0.42, teeth: 1, both: 0.9 } });
for (const k in VZ) if (k !== 'X') VZ[k].talk = 1;
/* дорожка звуков: LIP из data.js (tools/align.py, [середина звука, код, сила]) переводится в [начало, форма, сила]; нет LIP — VIS (tools/lipsync.py или Rhubarb) */
let CUES4 = null;
function cues4() {
  if (CUES4) return CUES4; if (typeof LIP === 'undefined' || !LIP.length) return CUES4 = typeof VIS === 'undefined' ? [] : VIS;
  const M = { a: ['D', 1], A: ['D', 0.62], o: ['E', 1], u: ['F', 1], e: ['C', 1], E: ['C', 0.62], i: ['B', 1], y: ['B', 1], m: ['A', 1], f: ['G', 1], t: ['S', 1], r: ['S', 1], l: ['H', 1], s: ['W', 1], x: ['X', 1] }, Q = LIP.filter(c => M[c[1]]);      // к, г, х — рот держит форму соседа
  const A = Q.map((c, i) => { const p = Q[i - 1], [v, q] = M[c[1]]; return [p ? Math.max((p[0] + c[0]) / 2, c[0] - 0.12) : Math.max(0, c[0] - 0.08), v, v === 'X' ? 1 : q * c[2]]; }); A.forEach((c, i) => { if (c[1] !== 'A') return; const m = Q[i][0]; c[0] = Math.min(c[0], m - 0.04); if (A[i + 1]) A[i + 1][0] = Math.max(A[i + 1][0], m + 0.035); });
  A.push([Q[Q.length - 1][0] + 0.15, 'X', 1]); return CUES4 = A;
}
function accAt(t) { if (typeof ACC === 'undefined') return 0; let v = 0; for (const a of ACC) { const u = t - a + 0.08; if (u > 0 && u < 0.42) v = Math.max(v, Math.sin(Math.pow(u / 0.42, 0.6) * Math.PI)); if (a > t + 0.2) break; } return v; }      // бровь и кивок на ударном слове
vzAt = function (t) { // соседние звуки перетекают друг в друга, середина звука держит чистую форму; рот чуть опережает голос
  const VIS = cues4(); if (!VIS.length) return VZ.X; t += 0.035; let lo = 0, hi = VIS.length - 1, i = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (VIS[m][0] <= t) { i = m; lo = m + 1; } else hi = m - 1; } if (i < 0) return VZ.X;
  const at = j => { const v = VIS[clamp(j, 0, VIS.length - 1)], z = VZ[v[1]] || VZ.X, a = v[2] ?? 1; return Object.assign({}, z, { open: z.open * a }); }, a = VIS[i][0], b = i + 1 < VIS.length ? VIS[i + 1][0] : a + 0.3, e = Math.min(0.05, (b - a) * 0.35), k = t < a + e ? 0.5 + 0.5 * (t - a) / e : t > b - e ? 0.5 + 0.5 * (b - t) / e : 1; if (k >= 1) return at(i);
  const n = at(t < a + e ? i - 1 : i + 1), c = at(i), o = {}; for (const q of ['open', 'wid', 'round', 'teeth', 'tongue', 'lip', 'press', 'tip', 'both', 'talk']) o[q] = lerp(n[q] || 0, c[q] || 0, k); return o; };
/* тело: поза и анатомия — как в engine/tom.js. turn — разворот (walkPath), noShadow, noChain; цепочка часов — бренд ТОМ-ТУР, выключается const TOM_WATCH = false */
tom = function (o = {}) {
  const t = o.t || 0, E = o.E || mixE(o.expr || 'neutral', o.expr2 || o.expr || 'neutral', o.ek ?? 0), V = o.vis || vzAt(t), OF = OUTFIT[o.outfit] || OUTFIT.puffer;
  const L0 = o.light || { side: 1, rim: '#ffe3a8' }, L = o.flip ? { side: -L0.side, rim: L0.rim } : L0, acc = o.vis ? 0 : accAt(t);     // свет не переворачивается вместе с Томом
  const wk = o.walk, sw = wk !== undefined ? Math.sin(wk) : 0, step = wk !== undefined ? Math.abs(Math.sin(wk)) : 0;
  const breathe = Math.sin(t * 2.4) * 2.4, bob = -step * 10 + breathe * 0.4, sway = Math.sin(t * 0.9) * 3 * (wk === undefined ? 1 : 0);
  const [lx0, ly] = o.look || [0.15, 0], lx = E.side ? lx0 + 0.8 : lx0;
  push(o.x || 0, o.y || 0, o.s || 1, o.rot || 0, o.flip ? -1 : 1);
  if (o.turn !== undefined) ctx.scale(Math.max(0.12, Math.abs(o.turn)), 1);
  if (o.squash) ctx.scale(1 + o.squash * 0.16, 1 - o.squash * 0.16);
  if (!o.noShadow) { ctx.save(); const sg = ctx.createRadialGradient(0, 2, 4, 0, 2, 130); sg.addColorStop(0, 'rgba(20,12,10,0.5)'); sg.addColorStop(1, 'rgba(20,12,10,0)'); ctx.fillStyle = sg; ctx.scale(1, 0.18); ctx.beginPath(); ctx.arc(0, 10, 140, 0, 6.3); ctx.fill(); ctx.restore(); }

  // ---------------------------------------------------------------- хвост: пушистый, кольца, тёмный кончик
  const tw = Math.sin(t * 1.6 + 0.5) * 28 + (o.tailUp ? -60 : 0), tw2 = Math.sin(t * 1.6 + 1.7) * 20;
  const TL = spline([[-44, -120 + bob], [-110, -130 + bob], [-160 + tw * 0.2, -190 + bob], [-170 + tw * 0.6, -270 + bob], [-140 + tw + tw2 * 0.3, -330 + bob], [-104 + tw + tw2, -344 + bob]], false, 8);
  TOM4.tail(TL, t, L);

  // ---------------------------------------------------------------- дальняя рука
  const shF = [-64, -232 + bob], hf = o.handF || [-82 - sw * 16, -140 + bob];
  if (o.prop === 'chisel') prop5('mallet', hf, t, o.propAngF ?? -0.5);
  arm5(shF, hf, OF, 'far', t);

  // ---------------------------------------------------------------- ноги (короткие, пушистые) + штаны
  for (const [k, dx] of [[0, -28], [1, 28]]) {
    const s_ = (k ? sw : -sw) * 22, lift = Math.max(0, k ? sw : -sw) * 14;
    const leg = fluff([[dx - 24, -112 + bob * 0.6], [dx + 24, -112 + bob * 0.6], [dx + 22 + s_ * 0.8, -22 - lift], [dx - 22 + s_ * 0.8, -20 - lift]], 5, 10 + k);
    const lp = shape(leg.concat([leg[0]]), { wash: OF.pants || (k ? TM.fur : TM.furM), washA: 0.98, w: 3, col: TM.line, key: 10 + k });
    if (!OF.pants) fstr(lp.path, lp.bb, 30, 1.5, 12, TM.furD, 0.5, 12 + k); else hatch(lp.path, lp.bb, { gap: 7, a: 0.25, col: '#000', ang: 1.3, key: 13 + k });
    const fx = dx + 4 + s_, fy = -10 - lift;
    if (OF.boots) { boot5(fx, fy, dx + s_ * 0.8, bob, OF, k); continue; }
    TOM4.foot(fx, fy, k, L);
  }

  // ---------------------------------------------------------------- туловище + костюм
  const BD = fluff([[-60, -240 + bob], [60, -240 + bob], [84, -190 + bob], [92, -130 + bob], [76, -96 + bob], [0, -84 + bob], [-76, -96 + bob], [-92, -130 + bob], [-84, -190 + bob]], 4, 30);
  const bp = shape(BD.concat([BD[0]]), { wash: OF.top, washA: 0.98, w: 3.6, col: TM.line, key: 31 });
  shadeG(bp.path, -L.side * 100, -160, L.side * 60, -160, OF.topD, 0.7);
  costume5(OF, bob, t, bp, L, o);
  TOM4.body(bp, bob, L, OF);
  rimL(OF.long ? BD.filter(p => p[1] < -112 + bob) : BD, L.side, L.rim, 0.75, 3);
  // часы-машина времени на цепочке
  if (!o.watchInHand && !o.noChain && (typeof TOM_WATCH === 'undefined' || TOM_WATCH)) { line([[-30, -176 + bob], [-10, -150 + bob], [14, -158 + bob]], { w: 2.4, col: TM.brass, pass2: false }); ell(16, -156 + bob, 10, 10, { wash: TM.brass, washA: 1, w: 2, col: TM.brassD }); }

  // ---------------------------------------------------------------- голова
  const chin = E.chin ? -8 : 0, hx = (o.chatter ? Math.sin(t * 50) * 2.4 : 0) + sway * 0.4, hy = -372 + bob + chin + (o.nod ? Math.sin(t * 8) * 4 : 0);
  // тень головы на воротник
  { const g = ctx.createRadialGradient(0, -258 + bob, 10, 0, -258 + bob, 110); g.addColorStop(0, 'rgba(30,14,10,0.45)'); g.addColorStop(1, 'rgba(30,14,10,0)'); ctx.fillStyle = g; ctx.save(); ctx.scale(1, 0.45); ctx.beginPath(); ctx.arc(0, (-252 + bob) / 0.45, 110, 0, 6.3); ctx.fill(); ctx.restore(); }
  push(hx, hy, 1, (o.tilt || 0) + Math.sin(t * 0.7) * 0.02 + (E.tilt || 0) + acc * 0.02);
  if (acc) ctx.translate(0, acc * 3); head5(o, acc ? Object.assign({}, E, { bL: E.bL + acc * 0.3, bR: E.bR + acc * 0.3 }) : E, V, L, t, lx, ly);
  pop();

  // ---------------------------------------------------------------- ближняя рука + реквизит
  const shN = [64, -232 + bob], hn = o.hand || [82 + sw * 16, -138 + bob];
  const PB = o.prop && PROPS[o.prop], back = PB && PB.back; if (back) prop5(o.prop, hn, t, o.propAng || 0);
  arm5(shN, hn, OF, 'near', t);
  if (OF.detail === 'diver' && !o.noHat) { ctx.save(); const cr = new Path2D(), cl = new Path2D(); cr.rect(20, -300 + bob, 140, 140); ctx.clip(cr); cl.rect(-400, -800, 800, 900); cl.moveTo(hx + 178, hy - 2); cl.arc(hx, hy - 2, 178, 0, 6.2832); ctx.clip(cl, 'evenodd'); diverPlate(bob, L); ctx.restore(); }
  if (o.watchInHand) { line([[30, -176 + bob], [hn[0] - 10, hn[1] + 8], [hn[0] + 4, hn[1] - 20]], { w: 2.4, col: TM.brass, pass2: false }); watch5(hn[0] + 6, hn[1] - 34, 28, t, o.spin || 0, o.glow || 0); }
  if (o.prop === 'coin') { push(hn[0] + 4, hn[1] - 30, 1, 0, Math.cos(t * 9)); ell(0, 0, 20, 20, { wash: TM.brassL, washA: 1, w: 2.4, col: TM.brassD }); txt('60', 0, 1, 17, { col: TM.brassD, font: 'Osw' }); pop(); }
  if (o.prop === 'binoc') { push(hn[0] - 10, hn[1] - 30, 1, -0.2); for (const bx of [-14, 14]) rect(bx - 11, -30, 22, 50, { wash: '#2a2a2a', washA: 1, w: 2 }); pop(); }
  if (PB && !back) prop5(o.prop, hn, t, o.propAng || 0);
  paw5(hn[0], hn[1], OF, false, o.point);
  pop();
};
/* чистый фартук: лямки, кармашек и ТРИ последних трофея. Трофей нового выпуска — в lib/wardrobe_<NNN>.js: (window.TROPHIES = window.TROPHIES || []).push(() => рисунокЕды(0, 0, 0.16)); — ≈ 34 px вокруг (0, 0) */
{ const base = costume5; costume5 = function (OF, bob, t, bp, L, o) { const on = OF.apron || (o && o.apron); base(on ? Object.assign({}, OF, { apron: 0 }) : OF, bob, t, bp, L, o && o.apron ? Object.assign({}, o, { apron: 0 }) : o); if (!on) return; const b = bob, Lx = L || { side: 1 };
    for (const s of [-1, 1]) { TOM4.drop([[s * 27, -196 + b], [s * 38, -222 + b], [s * 46, -246 + b]], 8, 8, TM.line); TOM4.drop([[s * 27, -195 + b], [s * 38, -222 + b], [s * 46, -246 + b]], 5.4, 5.4, '#e8d3a4'); }
    const A = pathOf(spline([[-32, -200 + b], [0, -198 + b], [32, -200 + b], [36, -146 + b], [64, -130 + b], [68, -58 + b], [58, -48 + b], [0, -45 + b], [-58, -48 + b], [-68, -58 + b], [-64, -130 + b], [-36, -146 + b]], true, 6)); TOM4.outl(A, 4.6); ctx.fillStyle = '#fbf0d6'; ctx.fill(A); ctx.save(); ctx.clip(A); ctx.fillStyle = '#e2553a'; ctx.fillRect(-90, -67 + b, 180, 8); ctx.fillRect(-90, -55 + b, 180, 3.4); ctx.restore(); shadeG(A, -Lx.side * 80, 0, Lx.side * 30, 0, '#a8875a', 0.4);
    const K = new Path2D(); K.roundRect(-27, -122 + b, 54, 42, [4, 4, 14, 14]); TOM4.outl(K, 3); ctx.fillStyle = '#f3e2bc'; ctx.fill(K); dashL([[-24, -115 + b], [24, -115 + b]], '#c08a5a', 0.9, 1.5);
    const D = [], F = (n, f) => { if (n) D.push(f); }; F(typeof tomF !== 'undefined', () => tomF(0, 0, 0.16, 0, { key: 90001 })); F(typeof cocoF !== 'undefined', () => cocoF(0, 0, 0.13, 0, { key: 90002, m: 'smile', look: [0, 0] })); F(typeof beanF !== 'undefined', () => beanF(0, 0, 0.17, 0.4, { key: 90003 }));
    D.concat(window.TROPHIES || []).slice(-3).forEach((f, i) => { push([-45, 45, 0][i], [-92, -92, -172][i] + b, 1); f(); pop(); }); }; }
/* ================================ ДЕЙСТВИЯ: Том берёт предметы и ходит по карте (из Тома v3 ТОМ-ТУР) */
/* лапа тянется к точке кадра (X, Y): считает локальную цель, не растягивает руку, наклоняет корпус и переводит взгляд; k 0→1 — насколько дотянулся */
function reachTo(P, X, Y, k = 1, o = {}) {
  const s = P.s || 1, f = P.flip ? -1 : 1, rest = o.far ? [-84, -150] : [84, -150], sh = [o.far ? -64 : 64, -232], tx = (X - P.x) / s * f, ty = (Y - P.y) / s, d = Math.hypot(tx - sh[0], ty - sh[1]), c = d > 118 ? 118 / d : 1, T = [sh[0] + (tx - sh[0]) * c, sh[1] + (ty - sh[1]) * c], e = sm(clamp(k)), H = [lerp(rest[0], T[0], e), lerp(rest[1], T[1], e)];
  P[o.far ? 'handF' : 'hand'] = H; if (o.both) { const g = o.gap ?? 44; P.handF = [lerp(-84, clamp(T[0] - g, -170, 40), e), lerp(-150, T[1] + (o.dy || 6), e)]; }
  if (!o.noLean) P.rot = (P.rot || 0) + clamp((d - 118) / 500, 0, 0.12) * Math.sign(X - P.x) * e; if (!o.noLook) { const a = Math.atan2(ty + 380, tx); P.look = [lerp((P.look || [0, 0])[0], Math.cos(a) * 0.85, e), lerp((P.look || [0, 0])[1], clamp(Math.sin(a) * 0.9, -0.8, 0.9), e)]; }
  P.reach = [P.x + H[0] * s * f, P.y + H[1] * s]; return P;                                                              // reach — где лапа на самом деле: туда и рисовать предмет
}
/* путь ногами: ключи [[t, x, y], …]; шаг привязан к пройденному расстоянию (лапы не скользят), разворот за 0,18 с, наклон вперёд, приседание на остановке */
function walkPath(P, t, K, o = {}) {
  const s = P.s || 1, stride = (o.stride || 62) * s; let D = 0, x = K[0][1], y = K[0][2], dir = 0, mv = 0, tTurn = -9, last = 0, stop = -9;
  for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1], L = Math.hypot(b[1] - a[1], b[2] - a[2]), dx = Math.sign(b[1] - a[1]); if (t < a[0]) break; if (L > 2 && dx && dx !== last) { if (last) tTurn = a[0]; last = dx; }
    const k = clamp((t - a[0]) / Math.max(0.01, b[0] - a[0])), e = k < 0.12 ? k * k / 0.2112 : k > 0.88 ? 1 - (1 - k) * (1 - k) / 0.2112 : (k - 0.06) / 0.88; D += L * clamp(e); x = lerp(a[1], b[1], clamp(e)); y = lerp(a[2], b[2], clamp(e)); mv = k < 1 && L > 2 ? Math.min(1, k * 8, (1 - k) * 8) : 0; dir = dx; if (k >= 1) stop = b[0]; }
  P.x = x; P.y = y; if (mv > 0.02) { P.walk = D / stride * Math.PI; P.rot = (P.rot || 0) + 0.045 * dir * mv; } const f = last < 0; if (!o.noFlip) P.flip = f; const tq = (t - tTurn) / 0.18; if (tq < 1 && tq >= 0) { P.turn = Math.abs(Math.cos(tq * Math.PI)); if (tq < 0.5) P.flip = !f; }
  const st = t - stop; if (mv === 0 && st >= 0 && st < 0.24) P.squash = (P.squash || 0) + Math.sin(st / 0.24 * Math.PI) * 0.1; P.moving = mv; P.dist = D; return P;
}
/* следы лап за Томом по тому же пути */
function pawTrail(t, K, o = {}) {
  const gap = o.gap || 54, col = o.col || '#3a2416'; let n = 0; for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1], L = Math.hypot(b[1] - a[1], b[2] - a[2]); if (L < 2 || t < a[0]) continue; const ang = Math.atan2(b[2] - a[2], b[1] - a[1]), N = Math.floor(L / gap);
    for (let j = 0; j < N; j++, n++) { const q = (j + 0.3) / N, tt = lerp(a[0], b[0], 0.06 + q * 0.88) + 0.12; if (t < tt) break; const s = n % 2 ? 1 : -1, x = lerp(a[1], b[1], q) - Math.sin(ang) * s * 13, y = lerp(a[2], b[2], q) + Math.cos(ang) * s * 9; ctx.save(); ctx.translate(x, y); ctx.rotate(ang + 1.57); ctx.scale(1, 0.8); ctx.globalAlpha = (o.a || 0.5) * clamp((t - tt) / 0.1) * (o.fade ? clamp(1 - (t - tt) / o.fade) : 1); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 4, 8, 6.5, 0, 0, 6.3); ctx.fill(); for (const [dx, dy] of [[-8, -4], [-3, -9], [3, -9], [8, -4]]) { ctx.beginPath(); ctx.arc(dx, dy, 3, 0, 6.3); ctx.fill(); } ctx.restore(); } }
}
