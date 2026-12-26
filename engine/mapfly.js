/* MAPFLY — карта-полёт в рисовке ТОМ-ТУР (владелец 13.12.2026: «анимация карты как в вирусных map-роликах, но в нашем стиле»).
   Иллюстрированная акварельная карта на тёплой бумаге по реальной географии (Natural Earth → tools/geo.py → episodes/<эп>/geo.js),
   непрерывный полёт камеры континент → страна → город с наклоном 2.5D, без склеек.
   Всё рисуется в экранных координатах (вызывать внутри scr). Основное:
     const V = MAPFLY.view(MAPFLY.fly(t, KEYS), { cy: 960 });   KEYS: [[t, lon, lat, z (px на градус), tilt (рад), rot (рад)], ...]
     MAPFLY.base(t, V, { geo: GEO, fills: { ARM: ['#d8604a', k, [lon, lat]] }, mountains: [[lon, lat, size, 'ИМЯ']], labels: [[lon, lat, 'ТУРЦИЯ', size]] });
     const [x, y, f] = V.P([lon, lat]);                   — точка карты на экране + масштаб перспективы
     MAPFLY.stand(V, lon, lat, k, s, () => {...});         — объект встаёт из бумаги (поп-ап книжка), основание в (0,0), рисовать вверх
     MAPFLY.pin(V, lon, lat, 'ЕРЕВАН', k) · MAPFLY.route(V, [[lon,lat],...], k, {icon}) · MAPFLY.badge(x, y, {icon, num, sub, k})
     MAPFLY.split(k, drawA, drawB) — сплит рваной бумагой · MAPFLY.calendar(x, y, year, k, prev, flip) · MAPFLY.meter(x, y, frac, label, k)
     MAPFLY.weather(t, 'snow'|'rain'|'dust', a) · MAPFLY.paper(a) — зерно и обожжённые края поверх.
   Где применять: длинные ролики — карта как хребет между главами; шортс — 1–3 карточных бита ≤ 4–6 с (войны, смена границ, маршруты, сравнения, «где это»). */
const MAPFLY = (() => {
  const D = Math.PI / 180;
  const PAL = { sea: '#7fb0bd', seaD: '#5f93a6', wave: '#e9f3ef', wet: '#3c7d93', land: '#ead8a8', land2: '#dcc48c', ink: '#2e2116', border: '#7a4a32',
    river: '#3e7fa2', lake: '#6fa8bb', label: '#4a2e1e', snow: '#fbf7ee', rock: '#9a7a5a', rockD: '#5e4430', paper: '#f7eed8' };
  const ease = u => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;

  function fly(t, keys) {                                            // keys: [t, lon, lat, z, tilt, rot] — z в логарифме, дальний перелёт с «подскоком»
    if (t <= keys[0][0]) return cam(keys[0]);
    for (let i = 0; i < keys.length - 1; i++) {
      const A = keys[i], B = keys[i + 1]; if (t > B[0]) continue;
      const u = ease(clamp((t - A[0]) / ((B[0] - A[0]) || 1e-6))), zm = Math.min(A[3], B[3]);
      const dpx = Math.hypot((B[1] - A[1]) * zm * Math.cos(A[2] * D), (B[2] - A[2]) * zm);
      const hop = dpx > 700 ? Math.log(700 / dpx) * Math.sin(Math.PI * u) : 0;
      const w = clamp(u * 1.15 - 0.075);                                // центр догоняет чуть позже — наезд «по дуге»
      return { lon: lerp(A[1], B[1], w), lat: lerp(A[2], B[2], w), z: Math.exp(lerp(Math.log(A[3]), Math.log(B[3]), u) + hop),
        tilt: lerp(A[4] || 0, B[4] || 0, u), rot: lerp(A[5] || 0, B[5] || 0, u) };
    }
    return cam(keys[keys.length - 1]);
  }
  const cam = k => ({ lon: k[1], lat: k[2], z: k[3], tilt: k[4] || 0, rot: k[5] || 0 });

  function view(c, o = {}) {                                         // проекция: равнопромежуточная с cos(lat0) + поворот + наклон плоскости
    const cx = o.cx ?? W / 2, cy = o.cy ?? H / 2, DC = 1900, co = Math.cos(c.lat * D), sr = Math.sin(c.rot), cr = Math.cos(c.rot), st = Math.sin(c.tilt), ct = Math.cos(c.tilt);
    const lim = st > 0.01 ? 0.86 * DC / st : 1e9;
    const P = ([lo, la]) => {
      const X = (lo - c.lon) * c.z * co, Y = -(la - c.lat) * c.z;
      const x = X * cr - Y * sr; let y = X * sr + Y * cr; y = Math.min(y, lim);
      const f = DC / (DC - y * st); return [cx + x * f, cy + y * ct * f, f];
    };
    return { P, c, cx, cy, z: c.z, co };
  }

  function boilPts(V, pts, amp, key) {                               // контур «кипит» на двойках, как линия персонажей
    const r = rng(hsh(FRAME >> 1, key)); const out = new Array(pts.length);
    for (let i = 0; i < pts.length; i++) { const p = V.P(pts[i]); out[i] = [p[0] + (r() - 0.5) * amp, p[1] + (r() - 0.5) * amp]; }
    return out;
  }
  function path(S, close) { ctx.beginPath(); S.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); if (close) ctx.closePath(); }
  function onScreen(S, m = 200) { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const [x, y] of S) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > d) d = y; } return b > -m && a < W + m && d > -m && c < H + m; }

  function lod(V, o) {                                               // какой набор данных виден: far (континент) ↔ near (место), плавная смена
    const g = o.geo || GEO, zn = o.zNear || [70, 110], z0 = zn[0], z1 = zn[1], bb = g.nearBB;
    if (!g.far) return [[g.near, 1]];
    if (bb) { const hw = (W * 0.75) / (V.z * V.co), hh = (H * 0.75) / V.z;                    // подробные данные — только когда кадр внутри их рамки
      const m = Math.min(V.c.lon - hw - bb[0], bb[2] - V.c.lon - hw, V.c.lat - hh - bb[1], bb[3] - V.c.lat - hh); if (m < 0) return [[g.far, 1]]; }
    if (V.z >= z1) return [[g.near, 1]]; if (V.z <= z0) return [[g.far, 1]];
    const k = (V.z - z0) / (z1 - z0); return [[g.far, 1 - k], [g.near, k]];
  }
  function rings(V, data, iso) { const out = []; for (const c of data.cn) if (!iso || c[0] === iso) for (const r of c[2]) out.push(r); return out; }

  function waves(V, t, a = 1) {                                      // штрихи волн на воде: решётка в градусах, шаг подбирается к зуму (без дрожи при наезде)
    const px = 130, stepDeg = px / V.z, oct = Math.log2(stepDeg), n0 = Math.floor(oct), fr = oct - n0;
    [[Math.pow(2, n0), 1 - fr], [Math.pow(2, n0 + 1), fr]].forEach(([st, al]) => {
      if (al < 0.03) return; const span = (W * 1.2) / (V.z * V.co), spanY = (H * 1.3) / V.z;
      ctx.save(); ctx.strokeStyle = PAL.wave; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.globalAlpha = 0.5 * al * a;
      for (let lo = Math.floor((V.c.lon - span) / st) * st; lo <= V.c.lon + span; lo += st)
        for (let la = Math.floor((V.c.lat - spanY) / st) * st; la <= V.c.lat + spanY; la += st) {
          const r = rng(hsh(Math.round(lo * 1000), Math.round(la * 1000))), p = V.P([lo + (r() - 0.5) * st * 0.8, la + (r() - 0.5) * st * 0.8]);
          if (p[0] < -40 || p[0] > W + 40 || p[1] < -40 || p[1] > H + 40) continue;
          const s = 13 * p[2], ph = Math.sin(t * 1.6 + r() * 6) * 3;
          ctx.beginPath(); ctx.moveTo(p[0] - s, p[1] + ph * 0.3); ctx.quadraticCurveTo(p[0] - s / 2, p[1] - s * 0.45 + ph * 0.2, p[0], p[1]); ctx.quadraticCurveTo(p[0] + s / 2, p[1] - s * 0.45, p[0] + s, p[1]); ctx.stroke();
        }
      ctx.restore();
    });
  }

  function base(t, V, o = {}) {                                      // вся подложка: море, суша, озёра, реки, границы, рельеф, подписи
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, o.sea || PAL.sea); g.addColorStop(1, o.seaD || PAL.seaD); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    waves(V, t, o.waves ?? 1);
    lod(V, o).forEach(([data, al], li) => {
      if (al < 0.02) return; ctx.save(); ctx.globalAlpha = al;
      const R = rings(V, data).map((r, i) => boilPts(V, r, 1.6, i * 7 + li)).filter(S => onScreen(S));
      ctx.lineJoin = 'round';
      R.forEach(S => { path(S, true); ctx.strokeStyle = PAL.wet; ctx.globalAlpha = 0.22 * al; ctx.lineWidth = 26; ctx.stroke(); ctx.lineWidth = 10; ctx.globalAlpha = 0.25 * al; ctx.stroke(); });
      ctx.globalAlpha = al; ctx.fillStyle = o.land || PAL.land; R.forEach(S => { path(S, true); ctx.fill(); });
      if (o.tint !== false) data.cn.forEach((c, ci) => {                   // каждая страна — свой лёгкий акварельный оттенок
        const r = rng(hsh(c[0].charCodeAt(0), c[0].charCodeAt(1), c[0].charCodeAt(2))), col = ['#c9b57a', '#d9b88a', '#b9c08a', '#d6c49a', '#c8a87a'][Math.floor(r() * 5)];
        ctx.globalAlpha = 0.32 * al; ctx.fillStyle = col; c[2].forEach(rr => { const S = rr.map(V.P); if (onScreen(S)) { path(S, true); ctx.fill(); } });
      });
      blooms(V, R, al, o);
      ctx.globalAlpha = al;
      if (o.fills) Object.keys(o.fills).forEach(iso => { const f = o.fills[iso]; if (f && f[1] > 0) paintRings(V, rings(V, data, iso), f[0], f[1], f[2], al, f[3] || {}); });
      if (o.under) o.under(V, t, al);                                  // слой под береговой линией (исторические территории L01)
      if (o.borders !== false) { ctx.setLineDash([11, 8]); ctx.strokeStyle = PAL.border; ctx.lineWidth = 2.4; ctx.globalAlpha = 0.75 * al;
      data.cn.forEach(c => c[2].forEach((rr, i) => { const S = boilPts(V, rr, 1.2, i * 13 + 5); if (onScreen(S)) { path(S, true); ctx.stroke(); } })); }
      ctx.setLineDash([]); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.6; ctx.globalAlpha = 0.85 * al; R.forEach(S => { path(S, true); ctx.stroke(); });
      if (data.lakes) data.lakes.forEach(([n, rr], i) => { const S = boilPts(V, rr, 1.2, 900 + i); if (!onScreen(S)) return; path(S, true); ctx.globalAlpha = al; ctx.fillStyle = PAL.lake; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2; ctx.globalAlpha = 0.8 * al; ctx.stroke(); });
      if (data.rivers) { ctx.strokeStyle = PAL.river; ctx.lineCap = 'round'; data.rivers.forEach(([n, l], i) => { const S = boilPts(V, l, 1, 700 + i); if (!onScreen(S)) return; ctx.globalAlpha = 0.85 * al; ctx.lineWidth = clamp(V.z / 90, 1.6, 6); path(S, false); ctx.stroke(); }); }
      ctx.restore();
    });
    if (o.detail) o.detail(V, t);
    (o.labels || []).forEach(l => label(V, ...l));
    (o.mountains || []).slice().sort((a, b) => V.P([a[0], a[1]])[1] - V.P([b[0], b[1]])[1]).forEach(m => mountain(V, ...m));
  }

  function blooms(V, R, al, o) {                                    // акварельные «цветы» внутри суши — живые пятна, едут вместе с картой
    if (o.blooms === false) return; ctx.save(); ctx.beginPath(); R.forEach(S => { S.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); }); ctx.clip();
    const st = Math.pow(2, Math.round(Math.log2(420 / V.z))), span = W / (V.z * V.co), spanY = H / V.z;
    for (let lo = Math.floor((V.c.lon - span) / st) * st; lo <= V.c.lon + span; lo += st)
      for (let la = Math.floor((V.c.lat - spanY) / st) * st; la <= V.c.lat + spanY; la += st) {
        const r = rng(hsh(Math.round(lo * 100), Math.round(la * 100), 77)), p = V.P([lo + r() * st, la + r() * st]), rad = (150 + r() * 160) * p[2];
        if (p[0] < -rad || p[0] > W + rad || p[1] < -rad || p[1] > H + rad) continue;
        const gg = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rad), cc = ['rgba(120,150,70,', 'rgba(170,120,60,', 'rgba(110,140,90,', 'rgba(190,150,80,'][Math.floor(r() * 4)];
        gg.addColorStop(0, cc + (0.22 * al) + ')'); gg.addColorStop(0.75, cc + (0.12 * al) + ')'); gg.addColorStop(1, cc + '0)'); ctx.fillStyle = gg; ctx.fillRect(p[0] - rad, p[1] - rad, rad * 2, rad * 2);
      }
    ctx.restore();
  }

  function paintRings(V, RR, col, k, from, al = 1, o = {}) {          // акварельный разлив цвета по стране от точки from, мокрый край
    const S = RR.map(r => r.map(V.P)).filter(s => onScreen(s, 400)); if (!S.length) return;
    const fp = from ? V.P(from) : [W / 2, H / 2]; let far = 0; S.forEach(s => s.forEach(([x, y]) => { far = Math.max(far, Math.hypot(x - fp[0], y - fp[1])); }));
    const R = far * 1.05 * clamp(k), r = rng(hsh(col.length, 31, Math.round(fp[0])));
    const ph = [r() * 6, r() * 6, r() * 6];
    ctx.save(); ctx.beginPath(); S.forEach(s => { s.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); }); ctx.clip();
    const front = []; for (let i = 0; i <= 72; i++) { const a = i / 72 * 6.2832, n = 1 + 0.07 * Math.sin(a * 3 + ph[0]) + 0.05 * Math.sin(a * 7 + ph[1] + FRAME * 0.0) + 0.03 * Math.sin(a * 13 + ph[2]); front.push([fp[0] + Math.cos(a) * R * n, fp[1] + Math.sin(a) * R * n]); }
    path(front, true); ctx.globalAlpha = (o.a ?? 0.62) * al; ctx.fillStyle = col; ctx.fill();
    if (k < 0.999) { ctx.globalAlpha = 0.45 * al; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke(); ctx.globalAlpha = 0.25 * al; ctx.lineWidth = 22; ctx.stroke(); }
    ctx.restore();
    if (k > 0.97) { ctx.save(); ctx.globalAlpha = 0.9 * al; ctx.strokeStyle = o.edge || col; ctx.lineWidth = 4.5; S.forEach(s => { path(s, true); ctx.stroke(); }); ctx.restore(); }
  }
  function territory(V, key, col, k, from, o = {}) { const RR = (o.geo || GEO).hist[key]; if (RR && k > 0) paintRings(V, RR, col, k, from, o.al ?? 1, o); }   // L01: историческая территория (GEO.hist, примерные границы)
  function paint(V, iso, col, k, from, o = {}) { const g = o.geo || GEO; lod(V, o).forEach(([data, al]) => { if (al > 0.02) paintRings(V, rings(V, data, iso), col, k, from, al, o); }); }
  function zone(V, poly, col, k = 1, o = {}) { paintRings(V, [poly], col, k, o.from || poly[0], 1, o); if (o.dash !== false && k > 0.97) { const S = poly.map(V.P); ctx.save(); ctx.setLineDash([16, 10]); ctx.strokeStyle = o.edge || PAL.ink; ctx.lineWidth = 4; path(S, true); ctx.stroke(); ctx.restore(); } }

  function label(V, lon, lat, s, size = 40, o = {}) {               // подпись страны/моря: разрядка, лёгкий наклон, проявление
    const [x, y, f] = V.P([lon, lat]), k = o.k ?? 1; if (k <= 0 || x < -300 || x > W + 300 || y < -100 || y > H + 100) return;
    ctx.save(); ctx.globalAlpha = (o.a ?? 0.8) * clamp(k); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(f, f);
    ctx.font = `${o.hand ? '700 ' : '600 '}${size}px ${o.hand ? 'Hand' : 'Osw'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const sp = o.hand ? s : s.split('').join(' '); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(247,238,216,0.7)'; ctx.strokeText(sp, 0, 0); ctx.fillStyle = o.col || PAL.label; ctx.fillText(sp, 0, 0); ctx.restore();
  }

  function mountain(V, lon, lat, size = 1, name, o = {}) {          // гора-рисунок, как на старых картах: неровный гребень, свет и тень, снег, штрих
    const [x, y, f] = V.P([lon, lat]), s = size * f * clamp(Math.sqrt(V.z / (o.zRef || 260)), 0.42, o.max || 1.35) * (o.k ?? 1); if (s <= 0.01 || x < -300 || x > W + 300 || y < -50 || y > H + 400) return;
    const h = 110 * s, w = 120 * s, r = rng(hsh(Math.round(lon * 100), Math.round(lat * 100)));
    ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = PAL.rockD; ctx.beginPath(); ctx.ellipse(x + w * 0.3, y + 3 * s, w * 1.15, 13 * s, 0, 0, 6.28); ctx.fill(); ctx.restore();
    const sx = x + (r() - 0.5) * w * 0.2, T = [sx, y - h], L = [], Rr = [];                         // левый и правый склоны — ломаные с уступами
    for (let i = 1; i <= 4; i++) { const u = i / 5; L.push([lerp(sx, x - w, u) + (r() - 0.5) * w * 0.12, lerp(y - h, y, u) + (r() - 0.3) * h * 0.1]); Rr.push([lerp(sx, x + w, u) + (r() - 0.5) * w * 0.12, lerp(y - h, y, u) + (r() - 0.3) * h * 0.1]); }
    const out = [[x - w, y], ...L.slice().reverse(), T, ...Rr, [x + w, y]];
    poly(out, { wash: o.col || '#b49470', washA: 1, w: 2.6, col: PAL.ink });
    const ridge = [T, [lerp(sx, x + w * 0.1, 0.5) + w * 0.06, y - h * 0.5], [x + w * 0.12, y]];
    poly([...ridge, [x + w, y], ...Rr.slice().reverse()], { wash: PAL.rockD, washA: 0.5, line: false });
    pencil(ridge, { w: 1.8, col: PAL.ink, a: 0.7, gap: false, pass2: false });
    for (let i = 0; i < 6; i++) { const u = 0.25 + i * 0.12, a0 = [lerp(T[0], x + w, u), lerp(T[1], y, u)]; pencil([a0, [a0[0] - w * 0.12, a0[1] + h * 0.1]], { w: 1.5, col: PAL.ink, a: 0.45, gap: false, pass2: false }); }
    if ((o.snow ?? size > 0.6)) { const c = 0.34, sn = [[lerp(T[0], L[1][0], c * 1.6), lerp(T[1], L[1][1], c * 1.6)], L[0], T, Rr[0], [lerp(T[0], Rr[1][0], c * 1.6), lerp(T[1], Rr[1][1], c * 1.6)]];
      const zig = []; for (let i = 0; i <= 5; i++) { const u = i / 5; zig.push([lerp(sn[4][0], sn[0][0], u), lerp(sn[4][1], sn[0][1], u) + (i % 2 ? -h * 0.08 : h * 0.03)]); }
      poly([...sn.slice(0, 5), ...zig], { wash: PAL.snow, washA: 1, w: 1.8, col: PAL.ink }); }
    if (o.hump !== false) [[-1.25, 0.38], [1.2, 0.32]].forEach(([dx, hk]) => { const hx = x + dx * w, hh2 = h * hk; blob([[hx - w * 0.45, y + 2], [hx - w * 0.1, y - hh2], [hx + w * 0.3, y - hh2 * 0.7], [hx + w * 0.45, y + 2]], { wash: '#c4a67a', washA: 1, w: 1.6, col: PAL.ink, a: 0.6 }); });
    if (name && (o.nameK ?? 1) > 0) { label({ P: () => [x, y + 30 * f, f] }, 0, 0, name, 32, { k: o.nameK ?? 1, hand: true, col: '#3a2416' }); }
  }

  function stand(V, lon, lat, k, s, fn, o = {}) {                    // поп-ап: объект поднимается из бумаги на шарнире основания
    if (k <= 0) return; const [x, y, f] = V.P([lon, lat]), kk = clamp(k, 0, 1.3), sc = s * f;
    ctx.save(); ctx.globalAlpha = 0.3 * clamp(k); ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.ellipse(x + 10 * sc, y + 2, (o.sw || 70) * sc, 13 * sc, 0, 0, 6.28); ctx.fill(); ctx.restore();
    push(x, y, sc); ctx.transform(1, 0, 0, kk, 0, 0); fn(); pop();
    return [x, y, sc];
  }

  function pin(V, lon, lat, name, k = 1, o = {}) {                   // булавка-капля + бумажная бирка с названием
    const kk = clamp(k, 0, 1.3); if (kk <= 0) return; const [x, y, f] = V.P([lon, lat]), s = (o.s || 1) * Math.min(f, 1.4);
    ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#1a0e08'; ctx.beginPath(); ctx.ellipse(x, y, 16 * s, 6 * s, 0, 0, 6.28); ctx.fill(); ctx.restore();
    push(x, y, s * kk); blob([[0, 0], [-26, -52], [-20, -86], [0, -98], [20, -86], [26, -52]], { wash: o.col || '#d2382a', washA: 1, w: 3, col: PAL.ink }); ell(0, -74, 10, 10, { wash: '#fff6e6', washA: 1, w: 2, col: PAL.ink }); pop();
    if (name) { ctx.save(); ctx.font = `600 ${(o.size || 40) * s}px Osw`; const tw = ctx.measureText(name).width, dx = o.left ? -tw - 70 * s : 34 * s, by = y - 86 * s * kk; ctx.restore();
      push(x + dx + tw / 2 + 14 * s, by, clamp(k * 1.2)); rect(-tw / 2 - 16 * s, -30 * s, tw + 32 * s, 60 * s, { wash: PAL.paper, washA: 1, w: 2.4, col: PAL.ink }); txt(name, 0, 2 * s, (o.size || 40) * s, { font: 'Osw', col: '#2a1810' }); pop(); }
  }

  function arcPts(V, pts, bend, n = 60) {                            // ломаная в градусах → гладкая дуга на экране
    const S = pts.map(V.P); if (S.length === 2) { const [a, b] = S, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], qx = mx - dy * bend, qy = my + dx * bend, L = [];
      for (let i = 0; i <= n; i++) { const u = i / n; L.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * qx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * qy + u * u * b[1]]); } return L; }
    return spline(S.map(p => [p[0], p[1]]), false, 10);
  }
  function route(V, pts, k, o = {}) {                                // пунктир-маршрут (поход, караван, флот) с жетоном на острие
    if (k <= 0) return null; const L = arcPts(V, pts, o.bend ?? 0.22), d = [0]; for (let i = 1; i < L.length; i++) d.push(d[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]));
    const cut = d[d.length - 1] * clamp(k), Q = [L[0]]; let ang = 0, tip = L[0];
    for (let i = 1; i < L.length; i++) { if (d[i] <= cut) { Q.push(L[i]); tip = L[i]; ang = Math.atan2(L[i][1] - L[i - 1][1], L[i][0] - L[i - 1][0]); } else { const f = (cut - d[i - 1]) / ((d[i] - d[i - 1]) || 1); tip = [lerp(L[i - 1][0], L[i][0], f), lerp(L[i - 1][1], L[i][1], f)]; Q.push(tip); ang = Math.atan2(L[i][1] - L[i - 1][1], L[i][0] - L[i - 1][0]); break; } }
    const w = o.w || 7; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; path(Q, false); ctx.strokeStyle = 'rgba(30,18,10,0.55)'; ctx.lineWidth = w + 6; ctx.setLineDash([w * 2.6, w * 1.6]); ctx.lineDashOffset = -FRAME * 1.5; ctx.stroke();
    ctx.strokeStyle = o.col || '#fff6e2'; ctx.lineWidth = w; ctx.stroke(); ctx.restore();
    if (o.icon) o.icon(tip[0], tip[1], ang); else { push(tip[0], tip[1], 1, ang); poly([[w * 3.4, 0], [-w * 1.4, -w * 2.4], [-w * 0.5, 0], [-w * 1.4, w * 2.4]], { wash: o.col || '#fff6e2', washA: 1, w: 3, col: PAL.ink }); pop(); }
    return tip;
  }

  const ICON = {                                                     // иконки бейджей: всё своё, рисованное, без насилия
    house: () => { poly([[-22, 6], [-22, -14], [0, -32], [22, -14], [22, 6]], { wash: '#c8583a', washA: 1, w: 2.6, col: PAL.ink }); rect(-6, -8, 12, 14, { wash: '#3a2416', washA: 1, w: 1.5, col: PAL.ink }); },
    people: () => { [-14, 14, 0].forEach((dx, i) => { ell(dx, -26 + (i === 2 ? -4 : 0), 8, 8, { wash: '#5a4a3a', washA: 1, w: 2, col: PAL.ink }); poly([[dx - 12, 8], [dx - 10, -14 + (i === 2 ? -4 : 0)], [dx + 10, -14 + (i === 2 ? -4 : 0)], [dx + 12, 8]], { wash: i === 2 ? '#c8583a' : '#7a6a5a', washA: 1, w: 2, col: PAL.ink }); }); },
    crown: () => { poly([[-22, 4], [-24, -22], [-11, -10], [0, -28], [11, -10], [24, -22], [22, 4]], { wash: '#e8b83a', washA: 1, w: 2.6, col: PAL.ink }); },
    stone: () => { poly([[-24, 8], [-20, -26], [18, -30], [24, 8]], { wash: '#b8a088', washA: 1, w: 2.6, col: PAL.ink }); for (let i = 0; i < 4; i++) pencil([[-14, -18 + i * 7], [12, -20 + i * 7]], { w: 2, col: PAL.ink, a: 0.7, gap: false, pass2: false }); },
    flag: () => { pencil([[-16, 10], [-16, -32]], { w: 3.5, col: PAL.ink, gap: false, pass2: false }); poly([[-16, -32], [22, -26], [-16, -14]], { wash: '#d2382a', washA: 1, w: 2.4, col: PAL.ink }); },
    swap: () => { pencil([[-20, -16], [18, -16]], { w: 4, col: '#c8383a', gap: false, pass2: false }); poly([[18, -24], [28, -16], [18, -8]], { wash: '#c8383a', washA: 1, w: 2, col: PAL.ink }); pencil([[20, 2], [-18, 2]], { w: 4, col: '#2e7a4a', gap: false, pass2: false }); poly([[-18, -6], [-28, 2], [-18, 10]], { wash: '#2e7a4a', washA: 1, w: 2, col: PAL.ink }); },
    quake: () => { pencil([[-26, -10], [-16, -10], [-10, -26], [-2, 6], [6, -20], [12, -10], [26, -10]], { w: 4, col: '#c8383a', gap: false, pass2: false }); },
    mount: () => { poly([[-26, 8], [-4, -28], [6, -14], [12, -22], [28, 8]], { wash: '#9a7a5a', washA: 1, w: 2.4, col: PAL.ink }); poly([[-12, -14], [-4, -28], [4, -16]], { wash: '#fbf7ee', washA: 1, w: 1.6, col: PAL.ink }); },
    fountain: () => { for (let i = -2; i <= 2; i++) pencil([[i * 6, 6], [i * 9, -18 - Math.abs(2 - Math.abs(i)) * 6]], { w: 3, col: '#3e8fc2', gap: false, pass2: false }); ell(0, 8, 24, 6, { wash: '#7fb0bd', washA: 1, w: 2, col: PAL.ink }); }
  };
  function badge(x, y, o = {}) {                                     // бумажная плашка: иконка + большое число + подпись (как «1 600+ домов»)
    const k = o.k ?? 1; if (k <= 0) return; const s = (o.s || 1) * clamp(k, 0, 1.3);
    ctx.save(); ctx.font = `700 ${58}px Osw`; const nw = ctx.measureText(o.num || '').width; ctx.font = `600 22px Osw`; const sw = ctx.measureText(o.sub || '').width; ctx.restore();
    const wdt = Math.max(nw, sw) + 104, hh = o.sub ? 104 : 84;
    if (o.stick) { const [px, py] = o.stick; pencil([[x, y + hh / 2 * s], [px, py]], { w: 3, col: PAL.ink, a: 0.8, gap: false, pass2: false }); ell(px, py, 7, 7, { wash: '#d2382a', washA: 1, w: 2, col: PAL.ink }); }
    push(x, y, s, o.rot ?? -0.03); ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#1a0e08'; ctx.fillRect(-wdt / 2 + 8, -hh / 2 + 10, wdt, hh); ctx.restore();
    rect(-wdt / 2, -hh / 2, wdt, hh, { wash: o.bg || PAL.paper, washA: 1, w: 3, col: PAL.ink });
    push(-wdt / 2 + 44, o.sub ? 4 : 10, 1); (ICON[o.icon] || ICON.stone)(); pop();
    txt(o.num || '', -wdt / 2 + 86 + nw / 2, o.sub ? -12 : 0, 58, { font: 'Osw', col: o.col || '#b8281e' });
    if (o.sub) txt(o.sub, -wdt / 2 + 86 + sw / 2, 30, 22, { font: 'Osw', col: '#3a2416' });
    pop();
  }

  function split(k, fa, fb, o = {}) {                                // сплит рваной бумагой: правая половина «надрывается» и въезжает
    if (k <= 0) { fa(); return; } const x0 = lerp(W + 140, o.x ?? W / 2, sm(clamp(k))), sl = o.slant ?? 0.12, r = rng(hsh(77, o.seed || 3));
    const edge = []; for (let y = -40; y <= H + 40; y += 26) edge.push([x0 + (y - H / 2) * sl + (r() - 0.5) * 22, y]);
    fa();
    ctx.save(); ctx.beginPath(); ctx.moveTo(W + 10, -40); edge.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(W + 10, H + 40); ctx.closePath(); ctx.clip(); fb(); ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(20,10,4,0.4)'; ctx.lineWidth = 18; path(edge.map(([x, y]) => [x - 8, y]), false); ctx.stroke();
    ctx.strokeStyle = PAL.paper; ctx.lineWidth = 10; path(edge, false); ctx.stroke(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; path(edge.map(([x, y]) => [x + 5, y]), false); ctx.stroke(); ctx.restore();
  }

  function calendar(x, y, year, k, prev, flip = 1, o = {}) {           // отрывной календарь: верхний лист с прошлым годом улетает
    if (k <= 0) return; const s = (o.s || 1) * clamp(k, 0, 1.3);
    push(x, y, s, o.rot ?? 0.04); ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#1a0e08'; ctx.fillRect(-92, -78, 196, 170); ctx.restore();
    rect(-100, -88, 200, 176, { wash: PAL.paper, washA: 1, w: 3, col: PAL.ink }); rect(-100, -88, 200, 44, { wash: '#c8383a', washA: 1, w: 3, col: PAL.ink });
    [-50, 50].forEach(dx => ell(dx, -88, 8, 12, { wash: '#4a4a4a', washA: 1, w: 2, col: PAL.ink }));
    txt(String(year), 0, 22, o.size || 78, { font: 'Osw', col: '#2a1810' }); if (o.sub) txt(o.sub, 0, -66, 22, { font: 'Osw', col: '#fff6e6' });
    if (prev !== undefined && flip < 1) { const f = sm(flip); push(0, -44 - f * 220, 1 - f * 0.3, -f * 1.4); ctx.globalAlpha = 1 - f; rect(-100, 0, 200, 132, { wash: PAL.paper, washA: 1, w: 3, col: PAL.ink }); txt(String(prev), 0, 66, o.size || 78, { font: 'Osw', col: '#2a1810' }); ctx.globalAlpha = 1; pop(); }
    pop();
  }

  function meter(x, y, frac, lab, k, o = {}) {                       // шкала-сравнение (возраст, мощность, население) с подписью
    if (k <= 0) return; const w = o.w || 300, f = clamp(frac) * sm(clamp(k * 1.4));
    push(x, y, 1, o.rot || 0); rect(-w / 2 - 8, -34, w + 16, 92, { wash: PAL.paper, washA: 1, w: 3, col: PAL.ink }); txt(lab, 0, -10, o.size || 36, { font: 'Osw', col: o.col || '#b8281e' });
    rect(-w / 2, 24, w, 18, { wash: '#d8ccb0', washA: 1, w: 2, col: PAL.ink }); rect(-w / 2, 24, w * f, 18, { wash: o.col || '#d2382a', washA: 1, w: 2, col: PAL.ink }); pop();
  }

  function weather(t, kind, a = 1, seed = 1) {
    if (a <= 0) return;
    if (kind === 'snow') motes(140, [0, 0, W, H], '#ffffff', t, 900 + seed, { sp: 180, vx: -60, sz: 5, a: 0.8 * a });
    else if (kind === 'rain') { const r = rng(hsh(FRAME, 5)); ctx.save(); ctx.strokeStyle = 'rgba(220,235,245,0.55)'; ctx.globalAlpha = a; ctx.lineWidth = 2; for (let i = 0; i < 160; i++) { const x = r() * W, y = r() * H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 46); ctx.stroke(); } ctx.restore(); }
    else if (kind === 'dust') motes(90, [0, 0, W, H], '#e8c890', t, 910 + seed, { sp: 30, vx: 120, sz: 4, a: 0.6 * a });
    else if (kind === 'clouds') { const r = rng(seed * 31); for (let i = 0; i < 7; i++) { const cx = ((r() * W * 1.6 + t * 40 * (0.6 + r())) % (W * 1.6)) - W * 0.3, cy = r() * H; ctx.save(); ctx.globalAlpha = 0.16 * a; ctx.fillStyle = '#1a2a30'; ctx.beginPath(); ctx.ellipse(cx + 60, cy + 120, 260, 120, 0, 0, 6.28); ctx.fill(); ctx.restore(); ell(cx, cy, 240, 110, { wash: '#ffffff', washA: 0.55 * a, line: false }); } }
  }

  function paper(a = 1) {                                            // бумага поверх карты: зерно и тёплые обожжённые края
    const r = rng(4971); ctx.save(); ctx.globalAlpha = 0.07 * a; ctx.fillStyle = '#3a2410'; for (let i = 0; i < 380; i++) ctx.fillRect(r() * W, r() * H, 3, 3); ctx.restore();
    const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.36, W / 2, H / 2, H * 0.72); g.addColorStop(0, 'rgba(60,30,10,0)'); g.addColorStop(1, `rgba(60,30,10,${0.42 * a})`); ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }

  function compass(x, y, s = 1, rot = 0) {                           // роза ветров в углу
    push(x, y, s, rot); ell(0, 0, 54, 54, { wash: PAL.paper, washA: 0.9, w: 2.4, col: PAL.ink });
    poly([[0, -70], [10, -10], [0, 0], [-10, -10]], { wash: '#c8383a', washA: 1, w: 2, col: PAL.ink }); poly([[0, 70], [10, 10], [0, 0], [-10, 10]], { wash: '#2e2116', washA: 1, w: 2, col: PAL.ink });
    poly([[70, 0], [10, 10], [0, 0], [10, -10]], { wash: '#e8d8b0', washA: 1, w: 2, col: PAL.ink }); poly([[-70, 0], [-10, 10], [0, 0], [-10, -10]], { wash: '#e8d8b0', washA: 1, w: 2, col: PAL.ink });
    txt('С', 0, -92, 30, { font: 'Osw', col: '#2a1810' }); pop();
  }

  return { fly, view, waves, base, paint, territory, zone, label, mountain, stand, pin, route, arcPts, badge, ICON, split, calendar, meter, weather, paper, compass, PAL };
})();
