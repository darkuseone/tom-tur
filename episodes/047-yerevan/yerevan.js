/* 047 Ереван — общие детали выпуска.
   Палитра «туф и абрикос»: розовый/оранжевый туф, абрикосовый закат, сине-лиловый Арарат со снегом, бронза Урарту, гранат.
   Сквозная нить — «чек в камне»: каменная табличка-чек с клинописной строкой в каждой эпохе (stoneCheck).
   Якорь — Арарат (Масис справа, Сис слева, как видно из Еревана) одной композицией на горизонте всех нарисованных эпох. */
const YC = { ink: '#1c120a', tuff: '#d98a76', tuffL: '#f2b8a2', tuffD: '#8a4436', tuffDD: '#5a2a22', tuffO: '#e0a070', tuffB: '#4a3438',
  apricot: '#f29a30', apricotL: '#ffc860', pom: '#b81e2a', pomD: '#6a0c14', bronze: '#c48a34', bronzeL: '#f0c060', bronzeD: '#6a4416',
  snow: '#f6f2ec', araC: '#9a86a8', araD: '#5a4a6a', paper: '#f6ecd6', blue: '#2a6a9a', green: '#5a8a3a', greenD: '#2a4a1a', night: '#1a1428' };
const YER_LL = [44.51, 40.18], EREB_LL = [44.535, 40.14], ROME_LL = [12.49, 41.89], ARARAT_LL = [44.298, 39.702];

// ---------- Арарат: Масис (большой, справа) + Сис (малый, слева). y — линия горизонта, s — масштаб (рост Масиса ≈ 560·s)
function ararat(x, y, s, t, o = {}) {
  const C = o.col || YC.araC, CD = o.colD || YC.araD, SN = o.snow || YC.snow, L = o.ink || '#2a2038', a = o.a ?? 1, sd = o.side ?? -1;
  push(x, y, s); ctx.save(); ctx.globalAlpha *= a;
  const sis = [[-980, 40], [-760, -120], [-610, -262], [-560, -318], [-512, -300], [-380, -170], [-250, -90], [-140, 40]];
  poly(sis, { wash: C, washA: 1, w: 2 / s * 0.6, col: L });
  poly(sd < 0 ? [[-560, -318], [-512, -300], [-380, -170], [-250, -90], [-140, 40], [-470, 40]] : [[-980, 40], [-760, -120], [-610, -262], [-560, -318], [-600, 40]], { wash: CD, washA: 0.5, line: false });
  poly([[-640, -250], [-600, -282], [-560, -318], [-512, -300], [-470, -262], [-500, -252], [-528, -270], [-552, -242], [-584, -266], [-612, -240]], { wash: SN, washA: 1, w: 1.2 / s * 0.6, col: L });
  const mas = [[-420, 40], [-300, -70], [-180, -180], [-80, -320], [-10, -462], [40, -536], [96, -560], [140, -548], [196, -480], [300, -340], [430, -200], [600, -80], [800, 40]];
  poly(mas, { wash: C, washA: 1, w: 2.2 / s * 0.6, col: L });
  poly(sd < 0 ? [[96, -560], [140, -548], [196, -480], [300, -340], [430, -200], [600, -80], [800, 40], [180, 40], [120, -300]] : [[-420, 40], [-300, -70], [-180, -180], [-80, -320], [-10, -462], [40, -536], [96, -560], [60, -300], [-40, 40]], { wash: CD, washA: 0.45, line: false });
  for (let q = 0; q < 9; q++) { const r = rng(4700 + q), x0 = -300 + q * 120 + r() * 40; pencil([[lerp(96, x0, 0.25), lerp(-560, 40, 0.25)], [lerp(96, x0, 0.6) + (r() - 0.5) * 30, lerp(-560, 40, 0.6)], [x0, 20]], { w: 1.4 / s * 0.6, col: L, a: 0.35, pass2: false }); }
  const cap = [[-80, -330], [-30, -400], [-10, -462], [40, -536], [96, -560], [140, -548], [196, -480], [250, -400], [300, -350], [262, -360], [236, -330], [210, -372], [180, -340], [150, -392], [120, -350], [90, -400], [60, -360], [30, -420], [0, -380], [-24, -400], [-50, -350]];
  poly(cap, { wash: SN, washA: 1, w: 1.6 / s * 0.6, col: L });
  poly([[96, -560], [140, -548], [196, -480], [250, -400], [300, -350], [262, -360], [236, -330], [210, -372], [180, -340], [150, -392], [120, -420]], { wash: o.snowD || '#c8c4d8', washA: sd < 0 ? 0.6 : 0.2, line: false });
  if (o.glowSnow) { ctx.save(); ctx.globalAlpha *= o.glowSnow; poly(cap, { wash: o.glowCol || '#ffb08a', washA: 0.55, line: false }); ctx.restore(); }
  if (o.cloud) { const k = o.cloud; for (let q = 0; q < 4; q++) blob([[-140 + q * 90 + Math.sin(t * 0.3 + q) * 20, -300 + q * 6], [-40 + q * 90, -336], [70 + q * 90, -318], [40 + q * 90, -286], [-120 + q * 90, -282]], { wash: '#fbf6f0', washA: 0.75 * k, line: false }); }
  ctx.restore(); pop();
}

// ---------- кладка из туфа: блоки разного оттенка (розовый, оранжевый, лиловый, чёрный), растворные швы
function tuffWall(x, y, w, h, o = {}) {
  const bh = o.bh || 44, r = rng(o.seed || 4720), cols = o.cols || [YC.tuff, YC.tuffO, '#c87a72', '#b8707a', YC.tuffL, '#a86a5a'], L = o.ink || YC.ink;
  rect(x, y, w, h, { wash: o.base || YC.tuffD, washA: 1, w: 2, col: L });
  for (let yy = y, row = 0; yy < y + h - 4; yy += bh, row++) { let xx = x - (row % 2 ? bh * 0.9 : 0);
    while (xx < x + w) { const bw = bh * (1.5 + r() * 1.2), x0 = Math.max(x, xx), x1 = Math.min(x + w, xx + bw - 4), hh = Math.min(bh - 4, y + h - yy - 4);
      if (x1 - x0 > 8 && hh > 6) { rect(x0 + 2, yy + 2, x1 - x0, hh, { wash: cols[Math.floor(r() * cols.length)], washA: 1, w: 1.1, col: L, a: 0.55 });
        if (r() < 0.35) pencil([[x0 + 8, yy + hh - 6], [x1 - 6, yy + hh - 8]], { w: 1, col: L, a: 0.25, pass2: false }); }
      xx += bw; } }
  if (o.light) ctx.save(), ctx.globalAlpha = o.light, rect(x, y, w, h * 0.3, { wash: '#ffe0b0', washA: 0.3, line: false }), ctx.restore();
}

// ---------- клинопись: строки клиньев (головка-треугольник + хвост). k — доля проявления (резчик идёт слева направо)
function wedge(x, y, sz, ang, col, a = 1) { push(x, y, 1, ang); poly([[0, -sz * 0.45], [sz * 0.75, 0], [0, sz * 0.45]], { wash: col, washA: a, line: false }); pencil([[sz * 0.6, 0], [sz * 1.9, 0]], { w: sz * 0.22, col, a, pass2: false, gap: false }); pop(); }
function cuneiform(x, y, w, rows, k = 1, o = {}) {
  const sz = o.sz || 14, lh = o.lh || sz * 2.6, col = o.col || YC.tuffDD, r = rng(o.seed || 4730), a = o.a ?? 0.85; let n = 0, tot = 0;
  const cells = []; for (let i = 0; i < rows; i++) { let xx = 0; while (xx < w - sz * 2) { const kind = r(), gap = sz * (1.2 + r() * 1.4); cells.push([xx, i, kind]); xx += gap; } if (o.rule !== false) cells.push([-1, i, -1]); }
  tot = cells.length;
  for (const [xx, i, kind] of cells) { if (n++ / tot > k) break; const yy = y + i * lh;
    if (kind < 0) { pencil([[x - 6, yy + lh * 0.55], [x + w, yy + lh * 0.55]], { w: 1.2, col, a: a * 0.6, pass2: false }); continue; }
    if (kind < 0.45) wedge(x + xx, yy, sz, 0, col, a);
    else if (kind < 0.8) wedge(x + xx + sz * 0.4, yy - sz * 0.8, sz * 0.9, Math.PI / 2, col, a);
    else { wedge(x + xx, yy - sz * 0.3, sz * 0.7, 0.6, col, a); wedge(x + xx, yy + sz * 0.3, sz * 0.7, -0.6, col, a); } }
  return k >= 1 ? null : [x + (cells[Math.min(tot - 1, Math.floor(k * tot))] || [0])[0], y + ((cells[Math.min(tot - 1, Math.floor(k * tot))] || [0, 0])[1]) * lh];
}

// ---------- «чек в камне» — сквозная нить: табличка из розового туфа, зубчатый низ как у кассового чека, клинописная строка
function stoneCheck(t, t0, x, y, lines, o = {}) {
  if (t < t0) return; const k = popK(t, t0, 0.35), s = (o.s || 1) * k, w = o.w || 300, h = 74 + lines.length * 56;
  push(x, y, s, (o.rot ?? -0.04) + Math.sin(t * 1.6) * 0.01);
  ctx.save(); ctx.globalAlpha *= 0.35; rect(-w / 2 + 10, -h / 2 + 14, w, h, { wash: '#0a0604', washA: 1, line: false }); ctx.restore();
  const pts = [[-w / 2, -h / 2], [w / 2, -h / 2]]; for (let i = 0; i <= 12; i++) pts.push([w / 2 - i * w / 12, h / 2 + (i % 2 ? -12 : 0)]);
  poly(pts, { wash: o.col || YC.tuff, washA: 1, w: 3, col: YC.ink });
  const r = rng(4740); for (let q = 0; q < 14; q++) ell(-w / 2 + 20 + r() * (w - 40), -h / 2 + 16 + r() * (h - 40), 3 + r() * 5, 2 + r() * 3, { wash: YC.tuffD, washA: 0.45, line: false });
  cuneiform(-w / 2 + 24, -h / 2 + 22, w - 48, 1, 1, { sz: 9, lh: 18, seed: o.seed || 4741, rule: false, col: YC.tuffDD });
  txt(o.head || 'ЧЕК', 0, -h / 2 + 52, 22 * s, { col: YC.tuffDD, font: 'Osw' });
  lines.forEach((ln, i) => { const [s1, c1, sz1] = Array.isArray(ln) ? ln : [ln, YC.ink, 40]; txt(s1, 0, -h / 2 + 96 + i * 56, (sz1 || 40) * s, { col: c1 || YC.ink, font: 'Osw' }); });
  pop();
}

// ---------- урартская крепость на холме: стены с контрфорсами, зубцы-ступени, ворота с башнями, храм Халди (квадратная башня)
function urartuFort(x, y, s, t, o = {}) {
  const C = o.col || '#c88a5a', CD = o.colD || '#7a4a2a', L = YC.ink, half = o.half || 620;
  push(x, y, s);
  blob([[-half - 260, 60], [-half - 80, -40], [-half + 40, -60], [half - 40, -64], [half + 100, -30], [half + 300, 60], [half + 300, 300], [-half - 300, 300]], { wash: o.hill || '#a8784a', washA: 1, w: 2.4, col: L });
  for (let q = 0; q < 20; q++) { const r = rng(4750 + q); ell(-half + r() * half * 2, -30 + r() * 140, 10 + r() * 20, 5 + r() * 8, { wash: '#8a5a3a', washA: 0.6, w: 1, col: L, a: 0.4 }); }
  tuffWall(-half, -260, half * 2, 70, { bh: 34, seed: 4751, cols: ['#a8705a', '#9a6a52', '#b07a60', '#8a5a48'], base: '#6a4030' });  // каменный цоколь
  rect(-half, -400, half * 2, 145, { wash: C, washA: 1, w: 2.2, col: L });                                            // сырцовая стена
  for (let q = 0; q < 16; q++) pencil([[-half + 10, -390 + q * 9], [half - 10, -390 + q * 9]], { w: 0.8, col: CD, a: 0.25, pass2: false });
  for (let bx = -half; bx <= half - 40; bx += 92) { rect(bx, -420, 40, 230, { wash: lerpC(C, '#ffe0b0', 0.18), washA: 1, w: 1.8, col: L }); rect(bx + 30, -420, 10, 230, { wash: CD, washA: 0.6, line: false }); }   // контрфорсы
  for (let bx = -half; bx < half; bx += 46) poly([[bx, -400], [bx, -430], [bx + 10, -430], [bx + 10, -444], [bx + 28, -444], [bx + 28, -430], [bx + 38, -430], [bx + 38, -400]], { wash: C, washA: 1, w: 1.4, col: L });   // зубцы-ступени
  for (const gx of [-70, 70]) { rect(gx - 50, -520, 100, 330, { wash: lerpC(C, '#ffe0b0', 0.1), washA: 1, w: 2.4, col: L }); for (let q = 0; q < 3; q++) poly([[gx - 50 + q * 34, -520], [gx - 50 + q * 34, -548], [gx - 26 + q * 34, -548], [gx - 26 + q * 34, -520]], { wash: C, washA: 1, w: 1.4, col: L }); rect(gx - 8, -470, 16, 40, { wash: '#2a140a', washA: 1, w: 1, col: L }); }
  poly([[-30, -190], [-30, -330], [0, -360], [30, -330], [30, -190]], { wash: '#2a140a', washA: 1, w: 2, col: L });                       // ворота
  if (o.gate) { rect(-26, -330, 52, 140 * (1 - o.gate), { wash: '#6a3a1a', washA: 1, w: 1.4, col: L }); }
  rect(260, -640, 150, 250, { wash: lerpC(C, '#fff0d0', 0.22), washA: 1, w: 2.4, col: L });                                           // храм Халди
  poly([[250, -640], [420, -640], [420, -660], [250, -660]], { wash: CD, washA: 1, w: 1.6, col: L });
  for (let q = 0; q < 4; q++) rect(270 + q * 36, -678, 20, 18, { wash: C, washA: 1, w: 1.2, col: L });
  rect(318, -540, 34, 80, { wash: '#2a140a', washA: 1, w: 1.4, col: L }); ell(335, -600, 18, 18, { wash: YC.bronze, washA: 1, w: 1.6, col: L });   // щит-бронза на храме
  rect(-420, -560, 190, 160, { wash: lerpC(C, '#ffe0b0', 0.12), washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) rect(-400 + q * 60, -520, 26, 40, { wash: '#3a1a0a', washA: 0.9, w: 1, col: L });   // дворец
  for (const [fx, fy] of [[-180, -440], [480, -440]]) { pencil([[fx, fy], [fx, fy - 120]], { w: 3, col: L, pass2: false }); blob([[fx, fy - 120], [fx + 60 + Math.sin(t * 5 + fx) * 8, fy - 110], [fx + 56, fy - 84], [fx, fy - 90]], { wash: o.flag || YC.pom, washA: 1, w: 1.4, col: L }); }
  pop();
}

// ---------- армянская церковь: крестово-купольный объём, барабан с коническим шатром, крест, арочные окна. ruin 0..1 — обрушение
function armChurch(x, y, s, t, o = {}) {
  const C = o.col || YC.tuff, CD = o.colD || YC.tuffD, L = YC.ink, ru = o.ruin || 0;
  push(x, y, s, ru * 0.04);
  rect(-150, -220, 300, 220, { wash: C, washA: 1, w: 2.4, col: L });
  poly([[-170, -220], [0, -320], [170, -220]], { wash: CD, washA: 1, w: 2.2, col: L });
  rect(-60, -150, 120, 150, { wash: lerpC(C, '#000000', 0.3), washA: 1, line: false }); poly([[-40, 0], [-40, -90], [0, -120], [40, -90], [40, 0]], { wash: '#2a140a', washA: 1, w: 2, col: L });
  for (const wx of [-110, 110]) poly([[wx - 12, -110], [wx - 12, -160], [wx, -174], [wx + 12, -160], [wx + 12, -110]], { wash: o.lit ? '#ffd890' : '#2a140a', washA: 1, w: 1.4, col: L });
  for (let q = 0; q < 6; q++) pencil([[-150, -40 - q * 30], [150, -40 - q * 30]], { w: 0.8, col: CD, a: 0.3, pass2: false });
  if (ru < 0.5) { push(0, -320, 1, ru * 1.2); rect(-55, -130, 110, 130, { wash: lerpC(C, '#ffe0c0', 0.15), washA: 1, w: 2, col: L });
    for (const wx of [-24, 24]) poly([[wx - 7, -30], [wx - 7, -70], [wx, -80], [wx + 7, -70], [wx + 7, -30]], { wash: '#2a140a', washA: 1, w: 1.2, col: L });
    poly([[-70, -130], [0, -230], [70, -130]], { wash: CD, washA: 1, w: 2, col: L });
    pencil([[0, -230], [0, -300]], { w: 6, col: L, pass2: false }); pencil([[-22, -276], [22, -276]], { w: 6, col: L, pass2: false }); pop(); }
  else { for (let q = 0; q < 7; q++) { const r = rng(4760 + q); poly([[-90 + q * 28, -320 + r() * 30], [-60 + q * 28, -340 + r() * 20], [-50 + q * 28, -300]], { wash: q % 2 ? C : CD, washA: 1, w: 1.4, col: L }); } }
  pop();
}

// ---------- абрикосовое дерево (символ Армении): ствол, крона, оранжевые плоды; в цвету — o.bloom
function apricotTree(x, y, s, t, seed, o = {}) {
  const r = rng(seed), L = YC.ink; push(x, y, s);
  pencil([[0, 0], [-6, -80], [8, -160], [-4, -220]], { w: 14, col: '#4a2a14', pass2: false }); pencil([[0, -120], [60, -190]], { w: 8, col: '#4a2a14', pass2: false }); pencil([[-4, -150], [-70, -210]], { w: 8, col: '#4a2a14', pass2: false });
  for (let q = 0; q < 7; q++) { const a = q / 7 * 6.283, cx = Math.cos(a) * 90, cy = -240 + Math.sin(a) * 60; blob([[cx - 70, cy], [cx - 30, cy - 50], [cx + 40, cy - 46], [cx + 70, cy + 4], [cx + 20, cy + 40], [cx - 50, cy + 34]], { wash: q % 2 ? (o.leaf || YC.green) : (o.leafD || '#4a7a2a'), washA: 1, w: 1.6, col: YC.greenD }); }
  blob([[-70, -260], [-10, -320], [70, -290], [60, -230], [-40, -220]], { wash: o.leaf || '#6a9a3a', washA: 1, w: 1.4, col: YC.greenD });
  for (let q = 0; q < 16; q++) { const fx = (r() - 0.5) * 240, fy = -240 + (r() - 0.5) * 140 + Math.sin(t * 2 + q) * 2; ell(fx, fy, 9, 9, { wash: o.bloom ? '#fff0f0' : YC.apricot, washA: 1, w: 1.2, col: o.bloom ? '#c8a0a0' : '#8a4a0a' }); if (!o.bloom) ell(fx - 3, fy - 3, 3, 3, { wash: YC.apricotL, washA: 1, line: false }); }
  pop();
}

// ---------- ковёр (на стене/на земле): кайма, ромбы-медальоны
function carpet(x, y, w, h, o = {}) {
  const C = o.col || '#9a1a1a', C2 = o.col2 || '#1a2a5a', C3 = o.col3 || '#e8b040', L = YC.ink;
  rect(x, y, w, h, { wash: C, washA: 1, w: 2, col: L }); rect(x + 10, y + 10, w - 20, h - 20, { wash: C2, washA: 1, w: 1.4, col: L }); rect(x + 22, y + 22, w - 44, h - 44, { wash: C, washA: 1, w: 1.2, col: L });
  const n = Math.max(1, Math.round((h - 44) / (w - 44))); for (let i = 0; i < n; i++) { const cy = y + 22 + (h - 44) * (i + 0.5) / n, cx = x + w / 2, rr = Math.min(w - 60, (h - 44) / n - 16) / 2;
    poly([[cx, cy - rr], [cx + rr, cy], [cx, cy + rr], [cx - rr, cy]], { wash: C3, washA: 1, w: 1.2, col: L }); poly([[cx, cy - rr * 0.5], [cx + rr * 0.5, cy], [cx, cy + rr * 0.5], [cx - rr * 0.5, cy]], { wash: C2, washA: 1, w: 1, col: L }); }
  for (let q = 0; q < Math.floor(w / 14); q++) { pencil([[x + 6 + q * 14, y + h], [x + 6 + q * 14, y + h + 14]], { w: 1.4, col: '#e8d8b0', pass2: false }); }
}

// ---------- корзина с гранатами/абрикосами, кувшин-карас, лаваш на шесте — быт рынка
function fruitBasket(x, y, s, kind = 'pom') { push(x, y, s); blob([[-60, -40], [60, -40], [50, 20], [-50, 20]], { wash: '#a8743a', washA: 1, w: 2, col: YC.ink }); for (let q = 0; q < 4; q++) pencil([[-56, -30 + q * 14], [56, -30 + q * 14]], { w: 1, col: '#5a3a14', a: 0.5, pass2: false });
  for (let q = 0; q < 6; q++) { const fx = -42 + q * 17, fy = -46 - (q % 2) * 12; ell(fx, fy, 16, 15, { wash: kind === 'pom' ? YC.pom : YC.apricot, washA: 1, w: 1.4, col: YC.ink }); if (kind === 'pom') poly([[fx - 4, fy - 14], [fx, fy - 22], [fx + 4, fy - 14]], { wash: YC.pomD, washA: 1, line: false }); } pop(); }
function karas(x, y, s, col = '#b8643a') { push(x, y, s); blob([[-20, -150], [20, -150], [70, -90], [60, -20], [30, 0], [-30, 0], [-60, -20], [-70, -90]], { wash: col, washA: 1, w: 2.2, col: YC.ink }); rect(-24, -170, 48, 22, { wash: lerpC(col, '#000000', 0.2), washA: 1, w: 1.6, col: YC.ink }); pencil([[-62, -90], [62, -90]], { w: 2, col: '#5a2a0a', a: 0.6, pass2: false }); pop(); }

// ---------- карта Армянского нагорья для MAPFLY: горы, подписи (общая для хука, «14 раз» и ответа)
const YMTS = [[44.298, 39.702, 1.7, 'АРАРАТ'], [44.40, 39.65, 0.95], [44.20, 40.53, 1.1, 'АРАГАЦ'], [44.52, 42.70, 1.2], [42.44, 43.35, 1.4, 'ЭЛЬБРУС'], [45.3, 40.7, 0.7], [45.7, 40.1, 0.65], [46.1, 39.5, 0.7], [43.2, 40.9, 0.6], [42.3, 39.6, 0.7], [41.2, 40.4, 0.75], [47.0, 41.6, 0.8], [45.5, 42.4, 0.9], [43.0, 38.6, 0.8]];
const YLAB = [[42.6, 39.0, 'ТУРЦИЯ', 46], [45.25, 40.35, 'АРМЕНИЯ', 34], [48.0, 40.6, 'АЗЕРБАЙДЖАН', 32], [43.6, 42.1, 'ГРУЗИЯ', 34], [48.5, 36.0, 'ИРАН', 46], [50.6, 42.0, 'Каспий', 44, { hand: true, col: '#2a5a6a' }],
  [35.0, 43.2, 'Чёрное море', 46, { hand: true, col: '#2a5a6a' }], [12.8, 43.2, 'ИТАЛИЯ', 46], [18.5, 35.5, 'Средиземное море', 46, { hand: true, col: '#2a5a6a' }], [44.8, 32.8, 'ИРАК', 40], [38.5, 35.0, 'СИРИЯ', 36]];
function yerMap(t, c, o = {}) { const V = MAPFLY.view(c, { cy: o.cy || 980, cx: o.cx ?? 540 });
  MAPFLY.base(t, V, { fills: o.fills, labels: o.labels || YLAB, mountains: o.mountains || YMTS, zNear: [120, 200], tint: o.tint }); return V; }

// ---------- край стола под картой (хук и ответ): доска, компас, чернильница с пером, гранаты, абрикосы, лупа, камешек с клинописью
function yerDesk(t) {                                                        // край стола: доска, компас, чернильница с пером, гранат, лупа, абрикосы, камешек с клинописью
  rect(-200, 1800, 1480, 220, { wash: '#6a3a1e', washA: 1, w: 3, col: YC.ink }); for (let q = 0; q < 7; q++) pencil([[-200, 1818 + q * 16], [1300, 1822 + q * 16 + Math.sin(q) * 4]], { w: 1.4, col: '#3a1a0a', a: 0.5, pass2: false });
  rect(-200, 1800, 1480, 10, { wash: '#a8643a', washA: 1, line: false });
  push(560, 1830, 1); ell(0, 0, 70, 30, { wash: YC.bronze, washA: 1, w: 2.4, col: YC.ink }); ell(0, -4, 56, 22, { wash: '#f6ecd6', washA: 1, w: 1.6, col: YC.ink }); const na = Math.sin(t * 2) * 0.4; pencil([[-Math.cos(na) * 44, -4 - Math.sin(na) * 16], [Math.cos(na) * 44, -4 + Math.sin(na) * 16]], { w: 4, col: YC.pom, pass2: false }); pop();
  push(760, 1842, 1); blob([[-34, 0], [-30, -50], [30, -50], [34, 0]], { wash: '#1a1a2a', washA: 1, w: 2.2, col: YC.ink }); rect(-14, -62, 28, 14, { wash: '#3a3a4a', washA: 1, w: 1.4, col: YC.ink }); pencil([[6, -60], [60, -170], [70, -176]], { w: 3, col: '#f2ece0', pass2: false }); blob([[40, -120], [70, -176], [56, -110]], { wash: '#f2ece0', washA: 1, w: 1.2, col: YC.ink }); pop();
  fruitBasket(940, 1850, 0.9, 'pom'); fruitBasket(400, 1870, 0.7, 'apr');
  push(1010, 1760, 1, -0.4); ell(0, 0, 58, 58, { wash: 'rgba(220,240,255,0.25)', washA: 1, w: 5, col: YC.bronzeD }); pencil([[40, 40], [96, 96]], { w: 12, col: '#4a2a14', pass2: false }); pop();
  push(80, 1880, 1, 0.08); rect(-70, -40, 140, 70, { wash: YC.tuff, washA: 1, w: 2.2, col: YC.ink }); cuneiform(-58, -30, 116, 2, 1, { sz: 8, lh: 22, seed: 4809, rule: false }); pop();
}

// ---------- отмотка «камень с клинописью»: Том делает полный оборот с часами, вокруг крутятся назад каменные кольца с клинописью,
//            годы улетают в прошлое, в конце огромный клин-резец врезается в камеру — тёмная щель — вспышка (≈ 0,1 с) → Эребуни
function wTunnelYer(t, u, cat) {
  screenFill('#1a0e0a', 1);
  const cx = 540, cy = 900, p = u / (S1.tunnel - S0.tunnel);
  for (let k = 0; k < 11; k++) { const ph = (u * 0.95 + k / 11) % 1, z = Math.pow(ph, 2.2), r = 40 + z * 1500, a = Math.min(1, ph * 2.2) * (1 - ph * 0.25), rot = -t * (k % 2 ? 1.3 : 0.9) - k;
    push(cx, cy, 1, rot);
    ctx.save(); ctx.globalAlpha = a * 0.9; ctx.lineWidth = 10 + z * 110; ctx.strokeStyle = k % 3 === 0 ? '#c8786a' : k % 3 === 1 ? '#b0605a' : '#d89a70'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 6.283); ctx.stroke(); ctx.restore();
    pencil(ellPts(0, 0, r + 5 + z * 55, r + 5 + z * 55, 0, 0.02, 80), { w: 1.6 + z * 4, col: '#3a160e', a: 0.7 * a, pass2: false, gap: false });
    const n = 18 + k % 3 * 4; for (let i = 0; i < n; i++) { const aa = i / n * 6.283; push(Math.cos(aa) * r, Math.sin(aa) * r, 1, aa + Math.PI / 2); const sz = 4 + z * 26, kd = (i + k) % 3;
      if (kd === 0) wedge(-sz, 0, sz, 0, '#3a140c', 0.9 * a); else if (kd === 1) wedge(0, -sz, sz, Math.PI / 2, '#3a140c', 0.9 * a); else { wedge(-sz, -sz * 0.4, sz * 0.8, 0.6, '#3a140c', 0.9 * a); wedge(-sz, sz * 0.4, sz * 0.8, -0.6, '#3a140c', 0.9 * a); } pop(); }
    pop(); }
  glow(cx, cy, 240, 'rgba(255,190,120,0.9)', 0.28);
  const yrs = ['2026', '1968', '1924', '1921', '1679', '1513', '782 ДО Н. Э.'];
  yrs.forEach((y, k) => { const ph = (u * 1.0 + k / yrs.length) % 1, z = Math.pow(ph, 2), a = k * 0.9 + u; txt(y, cx + Math.cos(a) * z * 600, cy + Math.sin(a) * z * 820, 20 + z * 110, { col: '#ffe0c0', font: 'Osw', a: (1 - ph) * 0.9 }); });
  motes(40, [0, 0, 1080, 1920], '#e8b8a0', t, 4790, { sp: -40, vx: 30, sz: 4, a: 0.6, wob: 40 });
  cat();
  const rush = sm(clamp((p - 0.62) / 0.24));                                              // клин-резец летит в камеру
  if (rush > 0) { const sz = 60 + Math.pow(rush, 2.4) * 2600, ang = 0.35 - rush * 0.35; push(cx - 40, cy - 60 + rush * 40, 1, ang);
    poly([[-sz * 1.2, -sz * 0.6], [sz * 0.5, 0], [-sz * 1.2, sz * 0.6]], { wash: '#2a0c06', washA: 1, w: 3, col: '#0a0402' });
    poly([[-sz * 1.2, -sz * 0.6], [sz * 0.5, 0], [-sz * 0.7, -sz * 0.1]], { wash: '#5a2418', washA: 0.8, line: false }); pop(); }
  const fl = clamp((p - 0.9) / 0.1); if (fl > 0) screenFill('#ffe8c8', fl);
}
WORLD.tunnel = wTunnelYer;
DIR.tunnel.outfit = 'hoodieYER'; DIR.tunnel.grade = ['#6a2a18', 0.12]; DIR.tunnel.light = { side: 1, rim: '#ffb890' };
