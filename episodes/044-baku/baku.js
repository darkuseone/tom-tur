/* 044 Баку — общие детали города: палитра «огонь и нефть» (оранжевый, чёрный мазут, бирюза Каспия, ночное золото),
   глобус по смыслу (золотая дуга Баку → Стокгольм: деньги нефти в Нобелевку → наезд на Апшерон), горящая земля, деревянные вышки,
   нефтяной фонтан, Каспий, верблюд с бурдюками, Девичья башня, Пламенные башни, азербайджанский ковёр, Нобелевская медаль с огненным
   ломтиком 1/8, бейдж-нить «ОГОНЬ БАКУ» (что горит в каждой эпохе), отмотка — Том на ковре-самолёте делает полный оборот. */
const BKC = { ink: '#140c08', oil: '#0e0a08', oilL: '#3a2a1e', fire: '#ff7a1a', fireL: '#ffd060', fireD: '#c83a10', sea: '#1f9a9a', seaD: '#0a4a52',
  seaL: '#7ad8cc', sand: '#d8b47a', sandD: '#9a7444', sandL: '#f0d8a4', stone: '#c9a46a', stoneD: '#7a5a32', stoneL: '#ecd2a0', night: '#14101e',
  nightL: '#3a2e4a', gold: '#e8b43a', goldD: '#8a6012', goldL: '#ffe48a', wood: '#6a4426', woodD: '#3a2210', woodL: '#a8764a', red: '#b8282a',
  redD: '#5a0e10', paper: '#f2e6c8', teal: '#1f8a8a', brick: '#a85a3a', steel: '#5a6670', steelD: '#2a3238', steelL: '#9aa8b2', blue: '#2a4a8a' };

// ---------- глобус: старт над Стокгольмом, золотая дуга «деньги нефти» Баку → Стокгольм, наезд на Апшерон
const BK_ABS = [[49.40, 40.28], [49.55, 40.32], [49.70, 40.33], [49.80, 40.36], [49.87, 40.37], [49.95, 40.33], [50.02, 40.35], [50.12, 40.37], [50.25, 40.40],
  [50.37, 40.42], [50.30, 40.47], [50.20, 40.52], [50.05, 40.58], [49.90, 40.60], [49.75, 40.58], [49.60, 40.55], [49.48, 40.52], [49.30, 40.62], [49.10, 41.0],
  [48.6, 41.6], [47.8, 41.5], [47.8, 39.4], [48.9, 39.5], [49.3, 39.9], [49.3, 40.2]];
const BK_SEA = [[49.1, 39.2], [51.2, 39.2], [51.2, 41.9], [48.9, 41.9], [49.3, 40.62], [49.48, 40.52], [49.3, 40.2], [49.3, 39.9]];
function bkDetail(pr, R, t) {
  GLOBE.fill(pr(BK_SEA), '#1f8aa0'); GLOBE.fill(pr(BK_ABS), '#d8b47a'); pencil(pr(BK_ABS).concat([pr([BK_ABS[0]])[0]]), { w: 4, col: '#6a4a24', a: 0.6, pass2: false, gap: false });
  const [sx, sy] = pr([[49.87, 40.40]])[0]; for (let q = 0; q < 46; q++) { const r = rng(44000 + q); ctx.fillStyle = 'rgba(255,220,150,0.9)'; ctx.fillRect(sx - 140 + r() * 260, sy - 70 + r() * 120, 6, 6); }
  for (const [lo, la] of [[49.89, 40.50], [50.05, 40.42]]) { const [fx, fy] = pr([[lo, la]])[0]; gasFlame(fx, fy, 0.5, t, 44010 + lo * 10); }
}
function bkExtra(pr, R, t) {
  const A = [49.87, 40.4], B = [18.07, 59.33], N = 40, pts = []; for (let i = 0; i <= N; i++) { const u = i / N; pts.push([lerp(A[0], B[0], u), lerp(A[1], B[1], u) + Math.sin(u * Math.PI) * 4]); }
  const P = pr(pts).filter(p => p && isFinite(p[0])), k = clamp((t - 0.1) / 0.45); if (P.length < 2) return;
  const n = Math.max(2, Math.floor(P.length * k)), Q = P.slice(0, n); pencil(Q, { w: 16, col: 'rgba(255,200,90,0.35)', pass2: false, gap: false }); pencil(Q, { w: 6, col: BKC.goldL, pass2: false, gap: true });
  const tip = Q[Q.length - 1]; if (k > 0.05) { ell(tip[0], tip[1], 16, 16, { wash: BKC.gold, washA: 1, w: 2, col: BKC.ink }); }
  if (R < 2600) { const [bx, by] = pr([B])[0]; if (isFinite(bx)) { ell(bx, by, 10, 10, { wash: '#fff6e0', washA: 1, w: 2, col: BKC.ink }); push(bx + 18, by - 30, 1); ctx.save(); ctx.font = '600 30px Osw'; const w = ctx.measureText('СТОКГОЛЬМ · НОБЕЛЬ').width + 22; ctx.fillStyle = 'rgba(16,10,8,0.85)'; ctx.fillRect(0, -22, w, 44); ctx.restore(); txt('СТОКГОЛЬМ · НОБЕЛЬ', w / 2, 0, 30, { col: BKC.goldL, font: 'Osw' }); pop(); } }
}
const BK_GLOBE = { lon: 49.87, lat: 40.4, label: 'БАКУ', fromLon: 22, fromLat: 56, Rend: 24000, detail: bkDetail, extra: bkExtra };

// ---------- огонь из земли: газовое пламя (синий корень, оранжевые языки, жёлтое ядро)
function gasFlame(x, y, s, t, seed, a = 1) {
  const r = rng(seed | 0); push(x, y, s);
  for (let q = 0; q < 4; q++) { const ph = t * (7 + q) + seed + q * 1.7, h = (150 + r() * 90) * (0.82 + 0.18 * Math.sin(ph)), w = 34 + r() * 26, dx = (q - 1.5) * 26 + Math.sin(ph * 0.7) * 8;
    blob([[dx - w, 0], [dx - w * 0.7, -h * 0.4], [dx + Math.sin(ph) * 16, -h], [dx + w * 0.7, -h * 0.4], [dx + w, 0]], { wash: q % 2 ? BKC.fireD : BKC.fire, washA: 0.9 * a, line: false }); }
  for (let q = 0; q < 2; q++) { const ph = t * 9 + seed + q, h = 90 * (0.8 + 0.2 * Math.sin(ph)), dx = (q - 0.5) * 30; blob([[dx - 18, 0], [dx + Math.sin(ph) * 8, -h], [dx + 18, 0]], { wash: BKC.fireL, washA: 0.95 * a, line: false }); }
  ell(0, -4, 70, 10, { wash: '#4a7aff', washA: 0.5 * a, line: false }); pop();
}
function burningSeam(x0, x1, y, t, seed, s = 0.8, a = 1) { for (let x = x0, i = 0; x < x1; x += 90 * s, i++) gasFlame(x + (i % 2) * 20, y + (i % 3) * 6, s * (0.8 + 0.3 * ((i * 7) % 5) / 5), t, seed + i * 13, a); }

// конь (арбы, вороты, всадники) — общий для сцен 044
function horseBK(x, y, s, t, o = {}) { const L = BKC.ink, ph = t * 5, w = o.walk ? 1 : 0; push(x, y, s, 0, o.flip || 1); const c = o.col || '#7a4e2c';
    for (let k = 0; k < 4; k++) { const lx = [-90, -60, 60, 90][k], sw = w * Math.sin(ph + k * 1.6) * 14; pencil([[lx, -150], [lx + sw, -70], [lx + sw * 0.6, -6]], { w: 15, col: lerpC(c, '#000000', 0.25), pass2: false }); }
    const b = blob([[-130, -150], [-110, -220], [60, -230], [130, -200], [140, -140], [100, -110], [-110, -110]], { wash: c, washA: 1, w: 2.4, col: L }); shadeG(b.path, 0, -110, 0, -230, '#2a1608', 0.45);
    blob([[100, -200], [150, -300], [200, -320], [214, -290], [170, -260], [140, -160]], { wash: c, washA: 1, w: 2.2, col: L }); blob([[190, -320], [240, -300], [250, -270], [214, -270], [196, -290]], { wash: c, washA: 1, w: 2, col: L });
    ell(216, -306, 4, 4, { wash: '#0a0604', washA: 1, line: false }); for (let q = 0; q < 7; q++) pencil([[110 + q * 10, -200 - q * 14], [96 + q * 10, -180 - q * 14]], { w: 6, col: '#1a0e06', pass2: false });
    pencil([[-130, -190], [-180, -150], [-196, -90]], { w: 14, col: '#1a0e06', pass2: false }); if (o.harness) pencil([[60, -220], [-40, -150], [-150, -160]], { w: 5, col: BKC.red, pass2: false }); pop(); }
// ---------- деревянная нефтяная вышка (пирамида из брусьев, раскосы, полати, «фонарь», будка) — по эпохе темнее/в мазуте
function derrickBK(x, y, s, t, o = {}) {
  push(x, y, s, 0, o.flip || 1); const L = BKC.ink, wd = o.wood || BKC.wood, H = o.h || 560, b = 130, tp = 30;
  if (o.boards) { shape([[-b, 0], [-tp, -H], [tp, -H], [b, 0]], { wash: o.boardCol || '#4a3020', washA: 0.95, w: 2, col: L }); for (let q = 1; q < 14; q++) { const f = q / 14; pencil([[-lerp(b, tp, f), -H * f], [lerp(b, tp, f), -H * f]], { w: 1.4, col: L, a: 0.4, pass2: false }); } }
  for (const sd of [-1, 1]) pencil([[sd * b, 0], [sd * tp, -H]], { w: 14, col: wd, pass2: false });
  if (!o.boards) for (let k = 0; k < 7; k++) { const f0 = k / 7, f1 = (k + 1) / 7, w0 = lerp(b, tp, f0), w1 = lerp(b, tp, f1); pencil([[-w0, -H * f0], [w1, -H * f1]], { w: 6, col: wd, a: 0.9, pass2: false }); pencil([[w0, -H * f0], [-w1, -H * f1]], { w: 6, col: wd, a: 0.9, pass2: false }); pencil([[-w1, -H * f1], [w1, -H * f1]], { w: 8, col: wd, pass2: false }); }
  rect(-tp - 18, -H - 44, tp * 2 + 36, 44, { wash: '#4a3420', washA: 1, w: 2, col: L }); pencil([[-tp - 26, -H - 44], [tp + 26, -H - 44]], { w: 6, col: L, pass2: false });
  const sh = rect(-b - 96, -126, 96, 126, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); hatch(sh.path, sh.bb, { gap: 10, a: 0.3, col: '#2a1808', ang: 0, w: 1.2 }); poly([[-b - 106, -126], [-b - 48, -168], [-b + 10, -126]], { wash: '#4a3020', washA: 1, w: 2, col: L });
  if (o.lamp) { ell(-b - 48, -96, 10, 12, { wash: BKC.fireL, washA: 1, w: 1.4, col: L }); glow(-b - 48, -96, 60, 'rgba(255,200,110,1)', 0.25); }
  if (o.soak) { const p = shape([[-b, 0], [-tp, -H], [tp, -H], [b, 0]], { line: false }); wash(p.path, BKC.oil, 0.35 * o.soak); }
  pencil([[0, -H], [0, -40]], { w: 3, col: '#2a2420', a: 0.8, pass2: false }); pop();
}
// фонтан нефти: чёрный столб, грибовидная шапка, дождь капель, блик огня по краю
function gusherBK(x, y, h, t, k, o = {}) {
  if (k <= 0) return; const hh = h * sm(clamp(k * 1.6)), r = rng(hsh(FRAME, 4401));
  const P = []; for (let q = 0; q <= 12; q++) { const f = q / 12, w = 24 + f * 64 + Math.sin(t * 20 + q) * 9; P.push([x - w, y - hh * f]); } for (let q = 12; q >= 0; q--) { const f = q / 12, w = 24 + f * 64 + Math.cos(t * 18 + q) * 9; P.push([x + w, y - hh * f]); }
  shape(P, { wash: BKC.oil, washA: 1, w: 2, col: '#000', a: 0.6 }); pencil([[x - 10, y], [x - 16, y - hh]], { w: 4, col: o.rim || '#e8a04a', a: 0.6, pass2: false, gap: false });
  const cap = y - hh; for (let q = 0; q < 14; q++) { const a = -Math.PI + q / 13 * Math.PI, d = 140 + 80 * Math.sin(t * 6 + q); blob([[x + Math.cos(a) * d * 0.4, cap + Math.sin(a) * 30], [x + Math.cos(a) * d, cap + Math.sin(a) * d * 0.5], [x + Math.cos(a) * d * 1.3, cap + 40 + q * 2], [x + Math.cos(a) * d * 0.8, cap + 50]], { wash: '#1a120a', washA: 0.95, w: 1.4, col: '#000', a: 0.5 }); }
  ctx.save(); for (let i = 0; i < 60; i++) { const ph = (t * 0.9 + r()) % 1, sx = x + (r() - 0.5) * 500 * (0.3 + ph), sy = cap + ph * (hh + 200) * (0.6 + r() * 0.6); ctx.fillStyle = '#120a04'; ctx.globalAlpha = 0.85; ctx.fillRect(sx, sy, 4 + r() * 4, 10 + r() * 16); } ctx.restore(); ctx.globalAlpha = 1;
}
// Каспий: бирюзовая полоса, гребни, блики
function caspian(y0, y1, t, o = {}) { vgrad(y0, y1, [o.col || BKC.sea, o.colD || BKC.seaD], 1);
  for (let q = 0; q < 30; q++) { const r = rng(44100 + q), f = r(), yy = y0 + 10 + f * (y1 - y0 - 16), x = ((r() * 1700 + t * (16 + r() * 30)) % 2000) - 400, w = 50 + 150 * f;
    pencil([[x, yy], [x + w * 0.5, yy - 3 - f * 4], [x + w, yy]], { w: 2 + f * 4, col: o.hl || BKC.seaL, a: 0.65, pass2: false }); } }
// верблюд с бурдюками нефти
function camelBK(x, y, s, t, o = {}) { push(x, y, s, 0, o.flip || 1); const st = Math.sin(t * 4 + x) * (o.walk ? 12 : 0), L = BKC.ink, c = o.col || '#c08a52';
  for (const [lx, ph] of [[-62, 0], [-40, 1], [52, 1], [74, 0]]) pencil([[lx, -86], [lx + (ph ? st : -st), 0]], { w: 11, col: lerpC(c, '#000000', 0.2), pass2: false });
  blob([[-92, -84], [-70, -150], [-34, -176], [-6, -140], [26, -172], [60, -150], [96, -90], [60, -70], [-60, -70]], { wash: c, washA: 1, w: 2.2, col: L });
  pencil([[86, -110], [122, -176], [150, -190]], { w: 22, col: c, pass2: false }); ell(166, -192, 26, 15, { wash: c, washA: 1, w: 1.8, col: L }); ell(172, -198, 3, 3, { wash: L, washA: 1, line: false });
  if (o.load !== false) { for (const dx of [-30, 30]) { blob([[dx - 26, -150], [dx + 26, -150], [dx + 30, -96], [dx, -84], [dx - 30, -96]], { wash: '#3a2a1a', washA: 1, w: 2, col: L }); pencil([[dx - 18, -110], [dx + 18, -108]], { w: 3, col: BKC.oil, a: 0.7, pass2: false }); }
    rect(-44, -186, 88, 22, { wash: BKC.red, washA: 1, w: 1.6, col: L }); for (let q = 0; q < 5; q++) pencil([[-40 + q * 20, -186], [-34 + q * 20, -164]], { w: 3, col: BKC.gold, a: 0.8, pass2: false }); }
  pop(); }
// Девичья башня: каменный цилиндр с «килем»-контрфорсом, бойницы, ярусы кладки
function maidenTower(x, y, s, t, o = {}) { push(x, y, s); const L = BKC.ink, c = o.col || BKC.stone, H = 760, R = 150;
  const k = shape([[R - 10, -40], [R + 90, -60], [R + 60, -H + 60], [R - 10, -H + 40]], { wash: lerpC(c, '#000000', 0.18), washA: 1, w: 2.4, col: L });
  const b = shape([[-R, 0], [-R + 6, -H], [R - 6, -H], [R, 0]], { wash: c, washA: 1, w: 2.6, col: L }); shadeG(b.path, -R, 0, R, 0, '#2a1808', 0.4);
  for (let q = 1; q < 16; q++) pencil([[-R + 2, -q * H / 16], [R - 2, -q * H / 16 - 4]], { w: 1.4, col: L, a: 0.28, pass2: false });
  for (const [wx, wy] of [[-60, -220], [30, -380], [-20, -540], [60, -640], [-80, -470]]) rect(wx - 8, wy - 22, 16, 44, { wash: '#2a1a10', washA: 1, w: 1.4, col: L });
  for (let q = 0; q < 9; q++) rect(-R + 6 + q * 33, -H - 30, 20, 30, { wash: c, washA: 1, w: 1.8, col: L });
  if (o.flag) { pencil([[0, -H - 30], [0, -H - 130]], { w: 4, col: L, pass2: false }); for (let q = 0; q < 3; q++) rect(2, -H - 128 + q * 18, 70, 18, { wash: ['#3aa8e0', '#e83a3a', '#3aa85a'][q], washA: 1, w: 1, col: L, a: 0.4 }); }
  pop(); }
// Пламенные башни: три стеклянных «языка пламени», на фасадах — бегущий огонь из светодиодов (o.led 0..1)
function flameTowers(x, y, s, t, o = {}) { push(x, y, s); const L = BKC.ink, led = o.led ?? 0, night = o.night ?? 0;
  const T = [[-210, 0.86, -0.06], [0, 1, 0], [210, 0.9, 0.06]];
  T.forEach(([dx, hk, lean], i) => { const H = 900 * hk, w = 120, pts = [[dx - w, 0], [dx - w * 1.02, -H * 0.4], [dx - w * 0.7 + lean * 200, -H * 0.8], [dx + lean * 300, -H], [dx + w * 0.75 + lean * 200, -H * 0.78], [dx + w * 1.02, -H * 0.4], [dx + w, 0]];
    const b = blob(pts, { wash: lerpC('#5a7aa0', '#1a1830', night), washA: 1, w: 2.6, col: L }); shadeG(b.path, dx - w, 0, dx + w, 0, '#0a0a20', 0.45);
    for (let q = 1; q < 12; q++) pencil([[dx - w * (1 - q * 0.02), -H * q / 13], [dx + w * (1 - q * 0.02), -H * q / 13 - 6]], { w: 1.4, col: night ? '#3a3a5a' : '#cfe4f4', a: 0.35, pass2: false });
    if (led > 0) { ctx.save(); ctx.beginPath(); pts.forEach(([px, py], j) => j ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); ctx.clip();
      ctx.fillStyle = `rgba(120,20,6,${0.75 * led})`; ctx.fillRect(dx - w * 1.4, -H * 1.1, w * 2.8, H * 1.2);
      for (let q = 0; q < 5; q++) { const ph = t * 2.2 + q * 1.3 + i, cx = dx + (q - 2) * w * 0.42 + lean * 120, hh = H * (0.75 + 0.2 * Math.sin(ph)), ww = w * 0.36;
        blob([[cx - ww, 20], [cx - ww * 0.9, -hh * 0.4], [cx + Math.sin(ph) * ww * 0.6, -hh * 0.75], [cx + Math.sin(ph * 1.3) * ww * 0.3, -hh], [cx + ww * 0.6, -hh * 0.55], [cx + ww, 20]], { wash: q % 2 ? BKC.fire : BKC.fireD, washA: 0.95 * led, line: false });
        blob([[cx - ww * 0.45, 20], [cx + Math.sin(ph) * ww * 0.3, -hh * 0.55], [cx + ww * 0.45, 20]], { wash: BKC.fireL, washA: 0.9 * led, line: false }); }
      for (let q = 1; q < 16; q++) { ctx.fillStyle = `rgba(20,4,2,${0.35 * led})`; ctx.fillRect(dx - w * 1.4, -H * q / 16, w * 2.8, 3); }
      ctx.restore(); glow(dx, -H * 0.5, 260, 'rgba(255,150,60,1)', 0.18 * led); } });
  pop(); }
// азербайджанский ковёр: красное поле, медальоны-гёль, кайма с зигзагом, бахрома
function carpetBK(x, y, w, h, t, o = {}) { push(x, y, o.s || 1, o.rot || 0); const L = BKC.ink, f = o.field || BKC.red, bd = o.border || BKC.seaD;
  rect(-w / 2, -h / 2, w, h, { wash: bd, washA: 1, w: 2.4, col: L }); rect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52, { wash: f, washA: 1, w: 1.8, col: L });
  for (let q = 0; q < Math.floor((w - 20) / 30); q++) { const xx = -w / 2 + 16 + q * 30; for (const yy of [-h / 2 + 13, h / 2 - 13]) poly([[xx, yy - 8], [xx + 15, yy + 8], [xx + 30, yy - 8]], { line: false, wash: BKC.gold, washA: 0.9 }); }
  const n = Math.max(1, Math.round(h / w * 2)); for (let q = 0; q < n; q++) { const cy = -h / 2 + (q + 0.5) * h / n, rx = (w - 90) * 0.38, ry = Math.min(rx, h / n * 0.38);
    poly([[0, cy - ry], [rx, cy], [0, cy + ry], [-rx, cy]], { wash: BKC.seaD, washA: 1, w: 1.6, col: L }); poly([[0, cy - ry * 0.6], [rx * 0.6, cy], [0, cy + ry * 0.6], [-rx * 0.6, cy]], { wash: BKC.gold, washA: 1, w: 1.2, col: L });
    poly([[0, cy - ry * 0.28], [rx * 0.28, cy], [0, cy + ry * 0.28], [-rx * 0.28, cy]], { wash: BKC.red, washA: 1, line: false }); }
  for (const sx of [-1, 1]) for (let q = 0; q < 10; q++) pencil([[sx * (w / 2), -h / 2 + 10 + q * (h - 20) / 9], [sx * (w / 2 + 16), -h / 2 + 12 + q * (h - 20) / 9]], { w: 2, col: BKC.paper, a: 0.8, pass2: false });
  pop(); }
// Нобелевская медаль: золотой диск, обобщённый бородатый профиль, надпись; огненный ломтик 1/8 (o.slice 0..1)
function nobelMedal(x, y, r, t, o = {}) { push(x, y, 1, o.rot || 0); const L = BKC.ink;
  ell(0, 0, r + 10, r + 10, { wash: BKC.goldD, washA: 1, w: 3, col: L }); const d = ell(0, 0, r, r, { wash: BKC.gold, washA: 1, w: 2, col: L }); shadeG(d.path, -r, -r, r, r, '#5a3a08', 0.35);
  push(-r * 0.08, r * 0.02, r / 200); blob([[-40, -120], [10, -140], [60, -110], [74, -60], [96, -36], [70, -20], [80, 10], [60, 40], [70, 90], [20, 120], [-30, 110], [-70, 60], [-80, -20], [-70, -90]], { wash: lerpC(BKC.gold, BKC.goldL, 0.45), washA: 1, w: 2, col: BKC.goldD });
  blob([[20, 40], [70, 50], [60, 110], [10, 126], [-10, 90]], { wash: lerpC(BKC.gold, BKC.goldD, 0.25), washA: 1, w: 1.4, col: BKC.goldD }); pop();
  for (let q = 0; q < 40; q++) { const a = -2.6 + q * 0.13; if (a > 0.5 && a < 2.6) continue; ctx.fillStyle = BKC.goldD; ctx.fillRect(Math.cos(a) * r * 0.86 - 3, Math.sin(a) * r * 0.86 - 3, 6, 6); }
  const sl = o.slice || 0; if (sl > 0) { const a0 = -1.9, a1 = a0 + 6.283 / 8, P = [[0, 0]]; for (let q = 0; q <= 10; q++) { const a = lerp(a0, a1, q / 10); P.push([Math.cos(a) * (r + 6), Math.sin(a) * (r + 6)]); }
    push(Math.cos((a0 + a1) / 2) * 30 * sl, Math.sin((a0 + a1) / 2) * 30 * sl, 1); shape(P, { wash: BKC.fire, washA: 0.95, w: 3, col: L }); shape(P.map(([px, py]) => [px * 0.7, py * 0.7]), { wash: BKC.fireL, washA: 0.8, line: false });
    gasFlame(Math.cos((a0 + a1) / 2) * r * 0.7, Math.sin((a0 + a1) / 2) * r * 0.7 - 10, 0.45 * sl, t, 44070); pop(); }
  pop(); }
// динамит (шашка с фитилём) — миф «только динамит»
function dynamite(x, y, s, t, o = {}) { push(x, y, s, o.rot || 0); const L = BKC.ink; for (const dx of [-26, 0, 26]) { const b = rect(dx - 12, -90, 24, 150, { wash: '#c8281e', washA: 1, w: 2, col: L }); shadeG(b.path, dx - 12, 0, dx + 12, 0, '#4a0808', 0.4); }
  rect(-44, -40, 88, 20, { wash: '#2a1a10', washA: 1, w: 1.6, col: L }); pencil([[0, -90], [10, -130], [30, -140]], { w: 3, col: '#3a2a1a', pass2: false }); if (o.lit) { ell(30, -142, 8, 8, { wash: BKC.fireL, washA: 1, line: false }); glow(30, -142, 30, 'rgba(255,220,120,1)', 0.4); }
  if (o.cross) { const k = o.cross; pencil([[-80, -160], [-80 + 160 * k, -160 + 220 * k]], { w: 14, col: '#ff3a2a', pass2: false }); if (k > 0.5) pencil([[80, -160], [80 - 160 * (k - 0.5) * 2, -160 + 220 * (k - 0.5) * 2]], { w: 14, col: '#ff3a2a', pass2: false }); }
  pop(); }

// ---------- бейдж-нить «ОГОНЬ БАКУ»: что горит в каждой эпохе
const BK_FIRE = { fire: ['ГАЗ ИЗ ЗЕМЛИ', 'ГОРИТ САМ'], well: ['НЕФТЬ', 'ИЗ СКВАЖИНЫ'], nobel: ['КЕРОСИН', 'ЗАВОД НОБЕЛЕЙ'], boom: ['ФОНТАНЫ', '≈ 50 % МИРА'],
  war: ['НЕФТЬ ФРОНТУ', '> 70 % СССР'], rocks: ['ОГОНЬ В МОРЕ', 'ГОРОД НА СВАЯХ'], answer: ['ПРЕМИЯ', '12 % ФОНДА'], today: ['ОГНИ НА БАШНЯХ', '10 000+'] };
function bkBadge(t, name) { const S = BK_FIRE[name]; if (!S || t < S0[name] + 0.25 || (typeof BK_MAPON !== 'undefined' && BK_MAPON(t))) return; const k = popK(t, S0[name] + 0.25, 0.3), L = BKC.ink;
  push(214, 372, 0.9 * k, -0.03); rect(-150, -96, 300, 192, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: BKC.fire });
  gasFlame(-100, 34, 0.34, t, 44090); txt('ОГОНЬ БАКУ', 40, -64, 20, { col: BKC.fireL, font: 'Osw' }); txt(S[0], 40, -24, S[0].length > 12 ? 20 : S[0].length > 8 ? 26 : 32, { col: BKC.paper, font: 'Osw' });
  txt(S[1], 30, 46, S[1].length > 10 ? 26 : 34, { col: name === 'answer' ? BKC.goldL : BKC.fire, font: 'Osw' }); pop(); }

// ---------- плашка-инфографика (общая): тёмная карточка с цветной рамкой, 2 строки
function bkPlate(t, t0, x, y, s, l1, l2, o = {}) { if (t < t0) return; const k = popK(t, t0, 0.3); push(x, y, s * k, o.rot ?? -0.03);
  ctx.save(); ctx.font = `700 ${(o.size || 44) / S}px Osw`; const w = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width * (o.size2 || 30) / (o.size || 44) : 0) + 60; ctx.restore();
  rect(-w / 2, -54, w, l2 ? 118 : 78, { wash: o.bg || 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: o.edge || BKC.fire });
  txt(l1, 0, -14, o.size || 44, { col: o.col || BKC.paper, font: 'Osw' }); if (l2) txt(l2, 0, 36, o.size2 || 30, { col: o.col2 || BKC.fireL, font: 'Osw' }); pop(); }

// ---------- отмотка 044: Том на ковре-самолёте делает полный оборот, кольца ковровой каймы уносятся в прошлое, вспышка пламени
function wTunnelBK(t, u, cat) {
  const p = u / (S1.tunnel - S0.tunnel), a = -6.283 * sm(clamp(p / 0.75));
  lay(30, () => scr(() => { const g = ctx.createRadialGradient(540, 980, 60, 540, 980, 1300); g.addColorStop(0, '#6a2a10'); g.addColorStop(0.5, '#2a0e08'); g.addColorStop(1, '#080404'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (let q = 0; q < 9; q++) { const ph = (p * 1.4 + q / 9) % 1, rr = 300 + ph * 1200, n = 8; const P = []; for (let i = 0; i <= n * 2; i++) { const an = i / (n * 2) * 6.283 + p * (q % 2 ? 2 : -2), rad = rr * (i % 2 ? 0.9 : 1); P.push([540 + Math.cos(an) * rad, 980 + Math.sin(an) * rad]); }
      pencil(P, { w: 6 + ph * 18, col: [BKC.red, BKC.gold, BKC.teal][q % 3], a: 0.75 * (1 - ph), pass2: false, gap: false }); }
    const yrs = ['2026', '1949', '1941', '1901', '1870-е', '1846', '1700-е']; yrs.forEach((y, k) => { const ph = (p * 1.2 + k / yrs.length) % 1, z = Math.pow(ph, 2), b = k * 0.9 - p * 3; txt(y, 540 + Math.cos(b) * (460 + z * 400), 980 + Math.sin(b) * (460 + z * 600), 24 + z * 110, { col: '#ffe0a8', font: 'Osw', a: (1 - ph) * 0.9 }); });
    carpetBK(540, 980, 520, 760, t, { rot: a * 0.5 + 0.3, s: 0.9 }); }));
  lay(1, () => cat());
  scr(() => { if (p > 0.72) { const k = sm((p - 0.72) / 0.28); ctx.save(); ctx.globalAlpha = k; const g = ctx.createRadialGradient(540, 1100, 20, 540, 1100, 200 + k * 1500); g.addColorStop(0, '#fff4c0'); g.addColorStop(0.45, '#ffa040'); g.addColorStop(1, 'rgba(200,60,10,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    for (let q = 0; q < 7; q++) gasFlame(80 + q * 160, 1960, 2.2 * k, t, 44200 + q, k); } });
}
WORLD.tunnel = wTunnelBK;
DIR.tunnel = { outfit: 'hoodieBAKU', light: { side: 1, rim: '#ffb060' }, grade: ['#2a1008', 0.1], act: () => [[S0.tunnel, 'grin'], [S0.tunnel + 0.75, 'awe']],
  pose: (t, u, b) => { const p = u / (S1.tunnel - S0.tunnel), a = -6.283 * sm(clamp(p / 0.75)), R = 300;
    return Object.assign(b, { x: 540 + Math.sin(a) * R, y: 980 - Math.cos(a) * R + 20, s: 0.78, rot: a, look: [0, -0.4], hand: [150, -380], handF: [-150, -380], tailUp: true, watchInHand: true, glow: 0.3, spin: p * 4 }); },
  cam: () => [[S0.tunnel, 540, 960, 0], [S0.tunnel + 0.9, 540, 940, 0.08], [S1.tunnel, 540, 920, 0.16]] };
