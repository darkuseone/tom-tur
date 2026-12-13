/* 045 — сцена `citadel` (1176). Жаркий день к вечеру, солнце справа (с запада, со стороны Гизы).
   Слева — отрог Мукаттам, на нём растут стены Цитадели: зубцы, круглые башни, ворота, леса, каменщики; Саладин на коне с жёлтым знаменем (без надписей).
   По дороге к крепости тянутся волы с повозками и верблюды с блоками. Справа — малая пирамида Гизы: рабочие ломами снимают блоки, за ней — целые большие пирамиды.
   «Цитадель» — стена подрастает рядами, башни вырастают; «разбирает» — камера перелетает к пирамидам, Том бежит туда;
   «камень» — Том ломом сбивает блок, он кувыркается вниз; «малые» — пунктирная дуга «малые пирамиды → стены Цитадели» + табличка. */
(() => {
  const L = CAC.ink;
  EV.ct_sal = wtk('s4', 'Саладин'); EV.ct_build = wtk('s4', 'Цитадель'); EV.ct_dis = wtk('s4', 'разбирает'); EV.ct_stone = wtk('s4', 'камень');
  EV.ct_small = wtk('s4', 'малые'); EV.ct_giza = wtk('s4', 'Гизы.');
  SHAKES.push([EV.ct_stone + 0.45, 0.18, 6]);
  const rise = t => sm(clamp((t - EV.ct_build + 0.2) / 0.8)), run = t => sm(clamp((t - EV.ct_dis + 0.15) / 0.55));
  const PYX = 880, PYY = 1500;                                                 // малая пирамида

  function sky(t) { vgrad(-300, 1300, ['#2a5aa0', '#5a90c8', '#e8c898', '#ffb070'], 1);
    glow(1500, 900, 600, 'rgba(255,200,120,1)', 0.4); ell(1500, 900, 80, 80, { wash: '#fff0c8', washA: 1, line: false });
    for (let q = 0; q < 5; q++) { const x = ((q * 360 + t * 10) % 2000) - 500, y = 320 + q * 70; blob([[x, y], [x + 150, y - 20], [x + 320, y - 4], [x + 360, y + 16], [x + 60, y + 18]], { wash: '#f8e0c0', washA: 0.45, line: false }); }
    for (let q = 0; q < 4; q++) { const bx = ((q * 300 + t * 40) % 1800) - 300, by = 600 + q * 40, f = Math.sin(t * 9 + q) * 8; pencil([[bx - 16, by - f], [bx, by], [bx + 16, by - f]], { w: 3, col: '#3a2a20', pass2: false }); } }
  function far(t) {                                                             // долина Нила, город с минаретами, большие пирамиды Гизы справа
    const v = blob([[-600, 1120], [800, 1100], [1800, 1110], [1800, 1220], [-600, 1220]], { wash: '#8aa860', washA: 1, w: 1.6, col: L }); shadeG(v.path, 0, 1100, 0, 1220, '#4a6a3a', 0.4);
    nileBand(-600, 1800, 1150, 1180, t, { seed: 45960, flow: 18, reeds: false });
    for (let q = 0; q < 14; q++) { const r = rng(45970 + q), x = -300 + q * 70, h = 40 + r() * 60; rect(x, 1110 - h, 50 + r() * 30, h, { wash: '#d8c098', washA: 1, w: 1.2, col: L }); if (q % 4 === 1) minaretCA(x + 20, 1110, 0.28, { col: '#e8d4a8', colD: '#a88a5a', cap: '#c8b088', win: '#3a2a1a' }); if (q % 5 === 2) domeCA(x + 30, 1110, 60, 60, {}); }
    pyramidCA(1400, 1110, 420, 290, t, { side: 1, lit: '#f6dcae', dk: '#a8784a', rows: 0, blocks: false }); pyramidCA(1680, 1112, 380, 270, t, { side: 1, lit: '#f0d4a0', dk: '#a07040', rows: 0, blocks: false, cap: true });
    for (let q = 0; q < 6; q++) palmCA(700 + q * 90, 1120, 0.24, t, { bend: 0.1 }); }
  function citadel(t) {                                                         // отрог Мукаттам и растущие стены Цитадели
    const cl = blob([[-600, 1500], [-500, 1150], [-300, 1100], [200, 1080], [600, 1120], [760, 1300], [860, 1500]], { wash: '#c8a070', washA: 1, w: 2.4, col: L }); shadeG(cl.path, 700, 0, -600, 0, '#6a4424', 0.45);
    for (let q = 0; q < 6; q++) pencil([[-500 + q * 30, 1160 + q * 50], [620 - q * 20, 1270 + q * 40]], { w: 2, col: '#7a5230', a: 0.5, pass2: false });
    const r = rise(t), wh = lerp(130, 380, r), base = 1100;
    const w = rect(-300, base - wh, 860, wh, { wash: '#e0c088', washA: 1, w: 2.4, col: L }); shadeG(w.path, 560, 0, -300, 0, '#8a6038', 0.4);
    for (let y = base - 30; y > base - wh; y -= 30) pencil([[-300, y], [560, y]], { w: 1.4, col: '#8a6038', a: 0.6, pass2: false });
    for (let x = -290; x < 560; x += 40) rect(x, base - wh - 22, 24, 22, { wash: '#e0c088', washA: 1, w: 1.6, col: L });
    for (const [tx, th] of [[-320, 1.15], [120, 1.22], [560, 1.12]]) { const h = wh * th + 40; const tw = rect(tx - 50, base - h, 100, h, { wash: '#d8b47a', washA: 1, w: 2.2, col: L }); shadeG(tw.path, tx + 50, 0, tx - 50, 0, '#7a5230', 0.45);
      for (let x = tx - 46; x < tx + 46; x += 26) rect(x, base - h - 20, 18, 20, { wash: '#d8b47a', washA: 1, w: 1.4, col: L }); rect(tx - 8, base - h + 40, 16, 30, { wash: '#2a1a10', washA: 1, w: 1, col: L }); }
    blob([[300, base], [300, base - 130], [350, base - 180], [400, base - 130], [400, base]], { wash: '#3a2410', washA: 1, w: 2, col: L });
    for (const x of [-180, -100, -20]) pencil([[x, base], [x, base - wh - 80]], { w: 6, col: CAC.wood, pass2: false }); pencil([[-190, base - wh - 40], [-10, base - wh - 40]], { w: 6, col: CAC.wood, pass2: false });
    for (const [x, ar] of [[-150, 'swing'], [-50, 'up']]) human(x, base - wh - 40, 0.5, t, { body: '#8a6a4a', skin: '#a8724a', armR: ar, prop: ar === 'swing' ? 'axe' : null, seed: 151 + x, face: 'calm', hat: 'turban', hatCol: '#e8dcc0' });
    if (r > 0 && r < 1) for (let q = 0; q < 6; q++) { const rr = rng(hsh(FRAME, 45980 + q)); ell(-300 + rr() * 860, base - wh - rr() * 30, 5, 4, { wash: '#f0dcb0', washA: 1, line: false }); }
    for (let q = 0; q < 3; q++) human(420 + q * 70, base + 4, 0.48, t, { body: ['#3a3a4a', '#6a2a1a', '#3a4a3a'][q], skin: '#a8724a', armL: 'hold', prop: 'spear', seed: 161 + q, face: 'calm', hat: 'helmet' }); }
  function pyramid(t) {                                                         // малая пирамида: снимают облицовку и блоки
    const part = lerp(0.25, 0.55, sm(clamp((t - EV.ct_dis) / 1.2)));
    pyramidCA(PYX, PYY, 520, 360, t, { side: 1, lit: '#f0d0a0', dk: '#a8784a', rows: 14, part, skyCol: '#e8c898' });
    for (let q = 0; q < 10; q++) { const r = rng(45990 + q); rect(PYX - 280 + r() * 560, PYY - 30 - r() * 40, 46, 30, { wash: r() > 0.5 ? '#e0c088' : '#c8a070', washA: 1, w: 1.4, col: L }); }
    for (const [x, y, f] of [[PYX - 140, PYY - 190, 1], [PYX + 60, PYY - 260, -1], [PYX + 170, PYY - 120, -1]]) { human(x, y, 0.48, t, { body: '#8a5a3a', skin: '#9a6a44', armR: 'swing', prop: 'stick', seed: 171 + x, face: 'angry', hat: 'scarf', hatCol: '#e8dcc0', flip: f }); pencil([[x + 20 * f, y - 90], [x + 70 * f, y - 10]], { w: 5, col: '#5a5a5a', pass2: false }); }
    human(PYX - 300, PYY, 0.5, t, { body: '#e8dcc0', skin: '#a8724a', armL: 'hold', prop: 'scroll', seed: 181, face: 'calm', hat: 'turban', hatCol: '#f6f0e0', long: 1 }); }
  function road(t) {                                                            // дорога: волы с повозками, верблюды с блоками
    const rd = blob([[-600, 1640], [300, 1600], [1700, 1580], [1700, 1660], [300, 1690], [-600, 1720]], { wash: '#c8a070', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 2; q++) pencil([[-600, 1660 + q * 30], [1700, 1600 + q * 30]], { w: 3, col: '#9a7448', a: 0.6, pass2: false });
    for (let q = 0; q < 3; q++) { const x = ((1500 - t * 40 + q * 520) % 2000) - 400, y = 1660 - (x + 600) * 0.03; push(x, y, 0.55);
      for (const dx of [-170, -100]) { blob([[dx - 40, -60], [dx - 30, -110], [dx + 40, -110], [dx + 50, -70], [dx + 40, -56]], { wash: '#8a6a4a', washA: 1, w: 1.6, col: L }); blob([[dx - 40, -100], [dx - 80, -90], [dx - 90, -70], [dx - 60, -64]], { wash: '#8a6a4a', washA: 1, w: 1.4, col: L }); for (const lx of [-30, 30]) pencil([[dx + lx, -60], [dx + lx + Math.sin(t * 6 + q) * 8, 0]], { w: 7, col: '#5a4030', pass2: false }); pencil([[dx - 76, -94], [dx - 90, -112]], { w: 3, col: '#e8dcc0', pass2: false }); }
      rect(-40, -100, 200, 50, { wash: '#7a5230', washA: 1, w: 1.8, col: L }); for (const wx of [0, 120]) ell(wx, -36, 34, 34, { col: '#4a3018', w: 6 }); for (let b = 0; b < 3; b++) rect(-30 + b * 62, -150, 58, 48, { wash: '#e0c088', washA: 1, w: 1.4, col: L }); pop(); }
    for (let q = 0; q < 2; q++) camelCA(((300 + t * 30 + q * 700) % 1700) - 300, 1650, 0.55, t, { walk: 1, flip: -1, saddle: false }); }
  function saladin(t) {                                                         // Саладин на коне с жёлтым знаменем, двое стражников
    if (t < EV.ct_sal - 0.2) return; const k = popK(t, EV.ct_sal - 0.2, 0.35);
    push(40, 1800, k); horseCA(0, 0, 1.05, t, { col: '#3a2a20', plume: '#e8c030', blanket: '#e8c030' }); human(-10, -176, 0.74, t, { body: '#e8c030', bodyD: '#8a6a10', skin: '#b8885a', armR: 'point', armL: 'hold', seed: 191, face: 'calm', hat: 'turban', hatCol: '#f6f0e0', beard: 'short', hair: '#2a1a10', look: -0.4 });
    pencil([[-70, -190], [-70, -620]], { w: 6, col: CAC.woodD, pass2: false }); const wv = Math.sin(t * 4) * 12; blob([[-70, -616], [70, -600 + wv], [70, -510 + wv], [-70, -526]], { wash: '#f0c830', washA: 1, w: 2, col: L }); pop();
    for (const x of [-200, -140]) human(x, 1780, 0.66, t, { body: '#5a2a1a', skin: '#a8724a', armL: 'hold', prop: 'spear', seed: 193 + x, face: 'calm', hat: 'helmet', flip: -1 }); }
  function block(t) {                                                           // блок, который сбивает Том, и лом
    if (t < EV.ct_stone - 0.4) return; const k = clamp((t - EV.ct_stone) / 0.6), x = 880 + k * 120, y = 1540 + k * k * 220, a = k * 2.4;
    push(x, y, 1, a); rect(-46, -32, 92, 64, { wash: '#e0c088', washA: 1, w: 2, col: L }); pencil([[-46, -32], [46, -32]], { w: 3, col: '#fff0c8', pass2: false }); pop();
    if (k >= 1 && t < EV.ct_stone + 1) for (let q = 0; q < 10; q++) { const r = rng(46000 + q), d = (t - EV.ct_stone - 0.6) * 300 * r(), aa = -3.1 + r() * 3.1; ell(1000 + Math.cos(aa) * d, 1760 + Math.sin(aa) * d * 0.4, 6, 4, { wash: '#f0dcb0', washA: 1 - clamp((t - EV.ct_stone - 0.6) / 0.4), line: false }); } }
  function ground(t) {                                                          // каменная крошка, тёсаные блоки, верёвки, кувшины, инструменты, корзины
    const g = rect(-600, 1700, 2400, 500, { wash: '#d8b47a', washA: 1, line: false }); shadeG(g.path, 0, 1700, 0, 2100, '#8a6038', 0.5);
    for (let q = 0; q < 50; q++) { const r = rng(46010 + q); ell(-500 + r() * 2200, 1730 + r() * 300, 4 + r() * 10, 3 + r() * 5, { wash: r() > 0.5 ? '#f0dcb0' : '#a8804a', washA: 1, w: 1, col: L, a: 0.5 }); }
    for (const [x, y] of [[-120, 1900], [-30, 1920], [1200, 1880], [1280, 1900]]) rect(x, y - 50, 84, 50, { wash: '#e0c088', washA: 1, w: 1.8, col: L });
    for (const [x, y] of [[180, 1900], [1360, 1860]]) for (let q = 0; q < 4; q++) ell(x, y - q * 6, 40 - q * 5, 12, { col: '#c8b888', w: 4 });
    for (const [x, y] of [[300, 1880], [340, 1890]]) blob([[x - 20, y], [x - 28, y - 40], [x - 12, y - 64], [x + 12, y - 64], [x + 28, y - 40], [x + 20, y]], { wash: '#a8603a', washA: 1, w: 1.6, col: L });
    for (const [x, a] of [[760, 0.4], [800, -0.3]]) { push(x, 1900, 1, a); rect(-5, -60, 10, 60, { wash: '#6a6a6a', washA: 1, w: 1.2, col: L }); rect(-14, -80, 28, 24, { wash: CAC.wood, washA: 1, w: 1.2, col: L }); pop(); }
    blob([[560, 1900], [552, 1860], [620, 1860], [612, 1900]], { wash: '#a8844a', washA: 1, w: 1.6, col: L }); }
  function lever(t) {                                                           // лом в руках Тома у пирамиды
    if (run(t) < 0.9) return; const k = sm(clamp((t - EV.ct_stone + 0.2) / 0.3)); push(840, 1560, 1, -0.4 - k * 0.5); pencil([[0, 0], [0, -200]], { w: 8, col: '#5a5a5a', pass2: false }); pop(); }
  function arc(t) {                                                             // пунктирная дуга «малые пирамиды → стены Цитадели»
    if (t < EV.ct_small - 0.1) return; const k = sm(clamp((t - EV.ct_small + 0.1) / 0.6)); const P = []; for (let q = 0; q <= 30; q++) { const u = q / 30 * k; P.push([lerp(PYX, 120, u), lerp(PYY - 380, 860, u) - Math.sin(u * Math.PI) * 130]); }
    ctx.save(); ctx.setLineDash([22, 14]); ctx.lineDashOffset = -t * 60; pencil(P, { w: 9, col: '#e8302a', pass2: false, gap: false }); ctx.restore();
    if (k > 0.2) { const [hx, hy] = P[P.length - 1]; push(hx, hy, 1); rect(-22, -16, 44, 32, { wash: '#e0c088', washA: 1, w: 2, col: '#e8302a' }); pop(); } }
  function hud(t) {
    if (t > EV.ct_small + 0.2) { const k = popK(t, EV.ct_small + 0.2, 0.3); push(560, 760, k * 0.92, -0.03); rect(-250, -62, 500, 124, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: '#e8302a' });
      txt('МАЛЫЕ ПИРАМИДЫ ГИЗЫ', 0, -18, 38, { col: CAC.paper, font: 'Osw' }); txt('→ НА КАМЕНЬ ДЛЯ ЦИТАДЕЛИ', 0, 30, 28, { col: '#ffb09a', font: 'Osw' }); pop(); } }
  function front(t) {                                                           // передний план: крупный тёсаный блок с отметиной каменотёса, кувшин
    const b = rect(-220, 1940, 220, 150, { wash: '#a8804a', washA: 1, w: 2.6, col: '#000' }); shadeG(b.path, 0, 1880, 0, 2080, '#3a2410', 0.55); pencil([[-180, 1990], [-150, 2020], [-120, 1990]], { w: 4, col: '#3a2410', pass2: false });
    const c = rect(1120, 1950, 240, 140, { wash: '#9a7444', washA: 1, w: 2.6, col: '#000' }); shadeG(c.path, 0, 1900, 0, 2100, '#3a2410', 0.6); }

  WORLD.citadel = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(4.5, () => citadel(t)); lay(4, () => arc(t)); lay(3, () => pyramid(t)); lay(2.2, () => road(t)); lay(1.6, () => ground(t)); lay(1.5, () => saladin(t));
    lay(1, () => { cat(); castShadow(lerp(380, 760, run(t)), 1720, 120, 220, -0.6, 0.32, '#4a2a10'); lever(t); block(t); }); lay(0.6, () => front(t));
    lay(2.6, () => motes(28, [-200, 900, 1500, 1800], '#fff0c8', t, 46020, { sp: 10, vx: -12, sz: 3, a: 0.5, wob: 10 }));
    lay(30, () => rays(1500, 900, 3.3, 0.9, 1800, 'rgba(255,210,140,1)', 0.08, 7, t));
    scr(() => moodDark(560, 1200, 620, 1400, '#2a1408', 0.3)); depthFog('#f0d0a0', 0.04);
  };
  DIR.citadel = {
    outfit: 'ayyub', light: { side: 1, rim: '#ffc070' }, grade: ['#3a1a08', 0.04], hud,
    act: () => [[S0.citadel, 'smug'], [EV.ct_sal, 'awe'], [EV.ct_build, 'proud'], [EV.ct_dis, 'shock'], [EV.ct_stone, 'grin'], [EV.ct_small, 'sideeye']],
    pose: (t, u, b) => { const r = run(t), w1 = clamp(u / 0.6); return Object.assign(b, { x: lerp(lerp(180, 380, sm(w1)), 760, r), y: 1720, s: 0.95, walk: (w1 < 1 || (r > 0 && r < 1)) ? t * 11 : 0,
      look: r > 0.5 ? [0.6, -0.5] : [-0.4, -0.6], hand: r > 0.9 ? [160, -340] : [150, -300], point: t > EV.ct_build && t < EV.ct_dis - 0.15, squash: Math.abs(t - EV.ct_stone) < 0.1 ? 0.05 : 0 }); },
    cam: () => [[S0.citadel, 300, 1080, -0.05], [EV.ct_build, 280, 1040, 0.02], [EV.ct_dis - 0.1, 320, 1060, 0], [EV.ct_dis + 0.45, 860, 1100, 0.04], [EV.ct_small, 820, 1080, -0.04], [S1.citadel, 640, 1040, -0.12]]
  };
  TRANS_IN.citadel = { a: 0.0, b: 0.42, fx(k, t, A, B) { const e = sm(k);            // стена из блоков: ряды каменных блоков падают сверху и сменяют ночь на день 1176
    scr(() => { ctx.drawImage(A, 0, 0); const cw = 216, ch = 160; for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) { const d = (11 - r) * 0.05 + ((c * 37 + r * 13) % 7) * 0.01, kk = clamp((e - d) / 0.3); if (kk <= 0) continue;
      const x = c * cw - (r % 2) * 108, y = r * ch; ctx.save(); ctx.beginPath(); ctx.rect(x, y - (1 - kk) * 200, cw, ch); ctx.clip(); ctx.drawImage(B, 0, -(1 - kk) * 200); ctx.restore(); if (kk < 1) { ctx.strokeStyle = '#3a2410'; ctx.lineWidth = 4; ctx.strokeRect(x, y - (1 - kk) * 200, cw, ch); } } }); } };
})();
