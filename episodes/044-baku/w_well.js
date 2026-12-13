/* 044 — сцена `well` (s2, 1846): «А под огнём — нефть. В сорок шестом тут бурят первую в мире скважину — раньше Америки!»
   Биби-Эйбатская бухта, полдень. Главный свет — солнце справа сверху: жёсткие тени влево, блики на нефтяных лужах, бирюзовый Каспий.
   Вдали мечеть Биби-Эйбат на холме, у берега колодцы-кюи с воротами, конь ходит по кругу и тянет бадью, арбы с бочками, верблюды с бурдюками.
   Передний план — разрез земли: песок, глина, камень и чёрный пласт нефти. На «бурят» Том с рабочими дёргает канат ударного станка —
   долото уходит вниз по разрезу, счётчик глубины тикает до ≈ 21 м; на «первую» долото пробивает пласт, нефть поднимается по стволу;
   на «Америки!» — табло «БАКУ 1846 · США 1859». Переход — нефть поднимается из-под земли и заливает кадр, потом стекает. */
(() => {
  const L = BKC.ink;
  EV.wl_oil = wtk('s2', 'нефть.'); EV.wl_46 = wtk('s2', 'сорок'); EV.wl_drill = wtk('s2', 'бурят'); EV.wl_first = wtk('s2', 'первую'); EV.wl_usa = wtk('s2', 'Америки!');
  KEYW.push('нефть.', 'бурят', 'Америки!');
  for (let q = 0; q < 4; q++) SHAKES.push([EV.wl_drill + q * 0.32, 0.12, 5]);
  const depth = t => clamp((t - EV.wl_drill) / (EV.wl_first + 0.2 - EV.wl_drill)), hit = t => t > EV.wl_first + 0.2 ? sm(clamp((t - EV.wl_first - 0.2) / 0.5)) : 0;
  const BX = 700, G0 = 1660, OIL = 1960;                                   // ствол скважины, поверхность, кровля нефтяного пласта

  function kuyu(x, y, s, t, k) {                                           // колодец-кюи: сруб, ворот, бадья с нефтью
    push(x, y, s); rect(-70, -60, 140, 60, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) pencil([[-70, -20 * q - 10], [70, -20 * q - 10]], { w: 1.4, col: L, a: 0.5, pass2: false });
    for (const sd of [-1, 1]) pencil([[sd * 60, -60], [sd * 60, -170]], { w: 10, col: BKC.wood, pass2: false }); pencil([[-70, -160], [70, -160]], { w: 14, col: '#5a3a20', pass2: false });
    const a = t * 3 + x; pencil([[60, -160], [60 + Math.cos(a) * 34, -160 + Math.sin(a) * 34]], { w: 6, col: '#3a2410', pass2: false });
    const by = -150 + 90 * (0.5 + 0.5 * Math.sin(t * 1.5 + x)); pencil([[0, -160], [0, by - 40]], { w: 2, col: '#2a2016', pass2: false });
    blob([[-20, by - 40], [20, by - 40], [16, by], [-16, by]], { wash: '#4a3020', washA: 1, w: 1.6, col: L }); ell(0, by - 40, 20, 5, { wash: BKC.oil, washA: 1, line: false }); pop(); }
  function arba(x, y, s, t, o = {}) {                                      // арба: два больших колеса, бочки с нефтью
    push(x, y, s, 0, o.flip || 1); rect(-150, -150, 300, 30, { wash: '#6a4a2a', washA: 1, w: 2, col: L });
    for (const dx of [-70, 50]) { const b = ell(dx, -200, 50, 60, { wash: '#5a3a1a', washA: 1, w: 2, col: L }); pencil([[dx - 50, -220], [dx + 50, -220]], { w: 4, col: '#2a1808', pass2: false }); pencil([[dx - 50, -180], [dx + 50, -180]], { w: 4, col: '#2a1808', pass2: false }); ell(dx, -260, 46, 10, { wash: BKC.oil, washA: 1, w: 1.4, col: L }); }
    for (const dx of [-110, 110]) { ell(dx, -60, 64, 64, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#4a2e14' }); for (let q = 0; q < 6; q++) { const a = q / 6 * Math.PI + t * (o.roll || 0); pencil([[dx + Math.cos(a) * 62, -60 + Math.sin(a) * 62], [dx - Math.cos(a) * 62, -60 - Math.sin(a) * 62]], { w: 4, col: '#4a2e14', pass2: false }); } }
    pencil([[150, -136], [300, -110]], { w: 7, col: '#5a3a20', pass2: false }); pop(); }

  function sky(t) { vgrad(-300, 1300, ['#7ab8d8', '#c8e0e0', '#f6e6c0'], 1); glow(980, 150, 220, 'rgba(255,250,220,1)', 0.5); ell(980, 150, 70, 70, { wash: '#fff6d8', washA: 1, line: false });
    rays(980, 150, 2.3, 0.9, 1300, '#fff0c0', 0.1, 7, t);
    for (let q = 0; q < 5; q++) { const x = ((q * 340 + t * 8) % 1800) - 400, y = 260 + q * 60; blob([[x, y], [x + 120, y - 34], [x + 260, y - 20], [x + 300, y + 16], [x + 30, y + 22]], { wash: '#fffaf0', washA: 0.85, w: 1.4, col: '#8aa8b8', a: 0.4 }); }
    for (let q = 0; q < 6; q++) { const x = ((q * 210 + t * 50) % 1600) - 200, y = 520 + (q % 3) * 40 + Math.sin(t * 3 + q) * 8; pencil([[x - 16, y], [x, y - 8 + Math.sin(t * 10 + q) * 5], [x + 16, y]], { w: 3, col: '#3a3a40', pass2: false }); } }
  function far(t) {                                                         // бухта, холм с мечетью Биби-Эйбат, дальний берег
    caspian(1080, 1300, t); blob([[-400, 1110], [-100, 1060], [200, 1090], [300, 1140], [-400, 1160]], { wash: '#b8a07a', washA: 1, w: 2, col: L });
    const h = blob([[-400, 1300], [-300, 1120], [-120, 1040], [100, 1050], [260, 1150], [420, 1300]], { wash: '#c8a478', washA: 1, w: 2.2, col: L }); shadeG(h.path, -400, 0, 420, 0, '#6a4a2a', 0.35); hatch(h.path, h.bb, { gap: 16, ang: -0.5, col: '#7a5a3a', a: 0.25, w: 1.2 });
    push(40, 1060, 0.7); rect(-80, -80, 160, 80, { wash: '#e8dcc0', washA: 1, w: 2, col: L }); blob([[-60, -80], [-50, -130], [0, -160], [50, -130], [60, -80]], { wash: '#d8ccb0', washA: 1, w: 2, col: L });
    for (const dx of [-40, 0, 40]) shape([[dx - 12, 0], [dx - 12, -40], [dx, -54], [dx + 12, -40], [dx + 12, 0]], { wash: '#3a3020', washA: 1, w: 1.4, col: L });
    rect(100, -230, 30, 230, { wash: '#e8dcc0', washA: 1, w: 2, col: L }); poly([[96, -230], [115, -270], [134, -230]], { wash: '#7a9aa0', washA: 1, w: 1.6, col: L }); rect(94, -170, 42, 10, { wash: '#c8b898', washA: 1, w: 1.4, col: L }); pop();
    for (let q = 0; q < 3; q++) { push(-300 + q * 160, 1120 + q * 10, 0.28); horseBK(0, 0, 1, t + q, { col: '#6a4a2a', walk: 1 }); pop(); }
    for (let q = 0; q < 4; q++) { const x = 840 + q * 70, y = 1150; const by = y + 36 + Math.sin(t * 2 + q) * 3; poly([[x + 4, by - 8], [x + 24, by - 70], [x + 46, by - 8]], { wash: '#f0e8d8', washA: 1, w: 1.4, col: L }); blob([[x - 6, by - 6], [x + 56, by - 6], [x + 46, by + 8], [x + 4, by + 8]], { wash: '#6a4426', washA: 1, w: 1.4, col: L }); } }
  function wells(t) {                                                       // поле колодцев: кюи, конный ворот, нефтяные пруды, рабочие
    const g = blob([[-400, 1330], [-100, 1290], [400, 1310], [900, 1280], [1500, 1310], [1500, 1600], [-400, 1600]], { wash: '#c8a26e', washA: 1, w: 2, col: L }); hatch(g.path, g.bb, { gap: 18, ang: 0.15, col: '#8a6a40', a: 0.22, w: 1.2 });
    for (const [x, y, rx] of [[120, 1400, 130], [880, 1380, 170], [520, 1440, 90]]) { ell(x, y, rx, rx * 0.18, { wash: BKC.oil, washA: 1, w: 1.8, col: L }); pencil([[x - rx * 0.5, y - 4], [x + rx * 0.2, y - 6]], { w: 4, col: '#8ad0e0', a: 0.6, pass2: false }); }
    [[-60, 1380], [260, 1360], [1040, 1350], [1220, 1390]].forEach(([x, y], i) => kuyu(x, y, 0.62, t + i, 1));
    push(620, 1360, 0.6); ell(0, 0, 220, 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#8a6a40' }); rect(-14, -170, 28, 170, { wash: BKC.wood, washA: 1, w: 2, col: L }); const a = t * 0.9;
    pencil([[0, -150], [Math.cos(a) * 200, -110 + Math.sin(a) * 30]], { w: 10, col: '#5a3a20', pass2: false }); push(Math.cos(a) * 200, Math.sin(a) * 36, 0.55, 0, Math.sin(a) > 0 ? -1 : 1); horseBK(0, 0, 1, t, { walk: 1, harness: 1 }); pop(); pop();
    [[160, '#e8dcc8', 'fur', 'hold'], [300, '#5a6a8a', 'fur', 'up'], [980, '#8a5a3a', 'fur', 'hold'], [1130, '#e8dcc8', 'turban', 'swing']].forEach(([x, c, h, ar], i) =>
      human(x, 1440, 0.5, t, { body: c, hair: '#1a1410', beard: 1, legs: '#4a3a2a', skin: '#b07a4e', hat: h, hatCol: h === 'fur' ? '#2a1a10' : '#f0e8d0', armR: ar, seed: 44500 + i, face: 'calm', flip: i % 2 ? -1 : 1 }));
    castShadow(300, 1440, 60, 120, -0.7, 0.3); castShadow(980, 1440, 60, 120, -0.7, 0.3); }
  function camp(t) {                                                        // у буровой: арба с бочками, верблюды с бурдюками, инженер с бумагой, бочки
    arba(1040, 1580, 0.62, t, { flip: -1 }); push(1240, 1590, 0.6, 0, -1); horseBK(0, 0, 1, t, { col: '#8a6a4a' }); pop();
    camelBK(-40, 1560, 0.6, t, { col: '#b8844a' }); camelBK(120, 1590, 0.56, t, { col: '#c89a5a', flip: -1 });
    human(260, 1590, 0.58, t, { body: '#2a3a5a', legs: '#2a2a3a', skin: '#e0b090', hair: '#3a2a1a', beard: 1, hat: 'cap', hatCol: '#1a2a4a', armR: 'hold', prop: 'scroll', seed: 44510, face: 'calm', trim: '#d8a83a' });
    for (const [x, y] of [[880, 1600], [930, 1610], [905, 1570]]) { const b = ell(x, y - 40, 28, 40, { wash: '#6a4426', washA: 1, w: 1.8, col: L }); pencil([[x - 28, y - 56], [x + 28, y - 56]], { w: 3, col: '#2a1808', pass2: false }); pencil([[x - 28, y - 24], [x + 28, y - 24]], { w: 3, col: '#2a1808', pass2: false }); }
    for (const x of [380, 420]) { pencil([[x, 1600], [x + 30, 1470]], { w: 5, col: '#5a3a20', pass2: false }); poly([[x + 22, 1474], [x + 50, 1458], [x + 40, 1490]], { wash: '#8a8a90', washA: 1, w: 1.4, col: L }); }
    castShadow(1040, 1580, 200, 160, -0.7, 0.3); }
  function rig(t) {                                                         // ударный станок 1846: тренога из брусьев, блок, канат, долото; разрез земли до пласта
    const d = depth(t), h = hit(t), bit = G0 + d * (OIL - G0 + 10), jump = t > EV.wl_drill && t < EV.wl_first + 0.2 ? Math.abs(Math.sin((t - EV.wl_drill) * Math.PI / 0.32)) * 40 : 0;
    const g = shape([[-400, G0], [1500, G0 - 10], [1500, 2400], [-400, 2400]], { wash: '#d0a874', washA: 1, w: 2.4, col: L });
    const strata = [[G0 + 40, '#b88a58'], [G0 + 140, '#a0704a'], [G0 + 230, '#8a6a5a'], [OIL - 20, '#6a5a52']]; strata.forEach(([y, c], i) => { const s = shape([[-400, y], [200, y + 12 * Math.sin(i)], [800, y - 8], [1500, y + 6], [1500, 2400], [-400, 2400]], { wash: c, washA: 1, w: 1.6, col: L, a: 0.7 }); hatch(s.path, s.bb, { gap: 14 + i * 2, ang: 0.2 * (i % 2 ? 1 : -1), col: '#3a2418', a: 0.2, w: 1.2 }); });
    const oilP = shape([[-400, OIL], [300, OIL - 14], [900, OIL + 6], [1500, OIL - 8], [1500, OIL + 120], [-400, OIL + 130]], { wash: '#120a06', washA: 1, w: 2, col: L });
    if (t > EV.wl_oil) { const k = sm(clamp((t - EV.wl_oil) / 0.4)); wash(oilP.path, '#ff9a3a', 0.12 * k + 0.1 * h); for (let q = 0; q < 8; q++) pencil([[q * 200 - 300, OIL + 30 + (q % 3) * 20], [q * 200 - 220, OIL + 28 + (q % 3) * 20]], { w: 3, col: '#c8a060', a: 0.5 * k, pass2: false }); }
    for (let q = 0; q < 14; q++) { const r = rng(44520 + q); ell(r() * 1700 - 300, G0 + 60 + r() * 330, 10 + r() * 18, 6 + r() * 8, { wash: '#8a7464', washA: 1, w: 1.2, col: L }); }
    rect(BX - 12, G0, 24, bit - G0, { wash: '#2a1a10', washA: 1, w: 1.6, col: L }); pencil([[BX, G0 - 520], [BX, bit - 60 - jump]], { w: 3, col: '#3a2a1a', pass2: false });
    poly([[BX - 16, bit - 60 - jump], [BX + 16, bit - 60 - jump], [BX + 10, bit - jump], [BX, bit + 14 - jump], [BX - 10, bit - jump]], { wash: '#6a6a72', washA: 1, w: 1.8, col: L });
    if (h > 0) { rect(BX - 10, bit - (bit - G0) * h, 20, (bit - G0) * h, { wash: BKC.oil, washA: 1, line: false }); ell(BX, G0 - 6, 70 * h, 14 * h, { wash: BKC.oil, washA: 1, w: 1.4, col: L }); for (let q = 0; q < 6; q++) { const a = q / 5 * Math.PI; ell(BX + Math.cos(a) * 60 * h, G0 - 20 - Math.sin(a) * 50 * h - Math.sin(t * 12 + q) * 8, 8, 10, { wash: '#1a1008', washA: 1, line: false }); } }
    for (let q = 0; q <= 4; q++) { const y = G0 + q * (OIL - G0) / 4; pencil([[BX + 40, y], [BX + 70, y]], { w: 3, col: '#2a1a10', pass2: false }); txt(['0', '5', '10', '15', '21 м'][q], BX + 120, y + 12, 34, { col: '#2a1a10', font: 'Osw' }); }
    for (const sd of [-1, 1]) pencil([[BX + sd * 150, G0], [BX + sd * 20, G0 - 520]], { w: 16, col: BKC.wood, pass2: false });
    pencil([[BX - 90, G0 - 300], [BX + 90, G0 - 300]], { w: 10, col: BKC.wood, pass2: false }); pencil([[BX - 120, G0 - 140], [BX + 120, G0 - 140]], { w: 10, col: BKC.wood, pass2: false });
    ell(BX, G0 - 530, 26, 26, { wash: '#4a3420', washA: 1, w: 2, col: L }); pencil([[BX, G0 - 530], [BX - 340, G0 - 140 - jump * 0.3]], { w: 3, col: '#3a2a1a', pass2: false });
    [[BX - 230, '#e8dcc8'], [BX + 200, '#6a3a2a']].forEach(([x, c], i) => human(x, G0, 0.62, t, { body: c, legs: '#3a3026', skin: '#b07a4e', hair: '#1a1410', beard: 1, hat: 'fur', hatCol: '#2a1a10', armR: i ? 'hold' : 'up', armL: i ? undefined : 'up', seed: 44530 + i, face: t > EV.wl_first + 0.3 ? 'happy' : 'calm', flip: i ? -1 : 1 }));
    lightPool(BX, G0, 600, 60, '#fff0c0', 0.25); castShadow(BX, G0, 220, 300, -0.7, 0.35); }
  function front(t) { push(0, 300, 1);
    for (const [x, s] of [[-30, 1.2]]) { push(x, 1900, s); const b = blob([[-52, 0], [-62, -70], [-52, -150], [52, -150], [62, -70], [52, 0]], { wash: '#6a4424', washA: 1, w: 2.4, col: L }); shadeG(b.path, -60, 0, 60, 0, '#1a0a04', 0.5);
      for (const y of [-26, -70, -122]) pencil([[-58, y], [58, y]], { w: 6, col: '#2a1808', pass2: false }); ell(0, -150, 52, 12, { wash: BKC.oil, washA: 1, w: 1.6, col: L }); pencil([[-30, -152], [10, -154]], { w: 3, col: '#8ad0e0', a: 0.6, pass2: false });
      pencil([[30, -150], [36, -40]], { w: 7, col: BKC.oil, a: 0.7, pass2: false }); pop(); }
    pencil([[60, 1900], [420, 1820]], { w: 14, col: '#6a4a2a', pass2: false }); for (let q = 0; q < 5; q++) pencil([[80 + q * 70, 1900 - q * 15], [100 + q * 70, 1860 - q * 15]], { w: 5, col: '#2a1808', pass2: false }); pop(); }

  WORLD.well = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(8, () => wells(t)); lay(4, () => camp(t)); lay(1.6, () => rig(t)); lay(1, () => { cat(); castShadow(300, 1760, 110, 240, -0.7, 0.35); }); lay(0.6, () => front(t));
    lay(3, () => motes(26, [0, 1080, 1100, 1700], '#fff0c8', t, 44540, { sp: -10, vx: 14, sz: 3, a: 0.5, wob: 10 }));
    scr(() => moodDark(820, 700, 700, 1500, '#2a1a10', 0.25)); depthFog('#f0e0c0', 0.05);
  };
  DIR.well = {
    outfit: 'neftyanik', light: { side: 1, rim: '#fff0c0' }, grade: ['#f0d8a0', 0.04],
    hud: t => { bkPlate(t, EV.wl_46, 560, 790, 0.8, '1846 · ПЕРВАЯ СКВАЖИНА', 'ГЛУБИНА ≈ 21 М');
      if (t > EV.wl_usa - 0.1) { const k = popK(t, EV.wl_usa - 0.1, 0.3); push(720, 1100, 0.9 * k, 0.03); rect(-230, -110, 460, 220, { wash: 'rgba(18,10,6,0.92)', washA: 1, w: 3, col: BKC.gold });
        txt('БАКУ  1846', 0, -30, 64, { col: '#ffcf6a', font: 'Osw' }); txt('США  1859', 0, 40, 52, { col: '#c8c0b0', font: 'Osw' }); pencil([[-150, 28], [150, 28]], { w: 6, col: BKC.red, pass2: false }); txt('НА 13 ЛЕТ РАНЬШЕ', 0, 96, 34, { col: BKC.fireL, font: 'Osw' }); pop(); } },
    act: () => [[S0.well, 'curious'], [EV.wl_oil, 'shock'], [EV.wl_46, 'talk'], [EV.wl_drill, 'determined'], [EV.wl_first, 'shock'], [EV.wl_first + 0.5, 'grin'], [EV.wl_usa, 'proud']],
    pose: (t, u, b) => { const w = sm(clamp((u - 0.05) / 0.3)), pull = t > EV.wl_drill && t < EV.wl_first + 0.2, ph = pull ? Math.abs(Math.sin((t - EV.wl_drill) * Math.PI / 0.32)) : 0;
      return Object.assign(b, { x: lerp(120, 340, w), y: 1760, s: 0.9, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.wl_usa ? [0.6, -0.3] : [0.9, 0.3],
        hand: pull ? [160, -360 + ph * 120] : t > EV.wl_usa ? [140, -440] : [150, -300], handF: pull ? [120, -340 + ph * 120] : undefined, squash: pull ? ph * 0.05 : 0, tailUp: t > EV.wl_first + 0.3 }); },
    cam: () => [[S0.well, 560, 1260, 0.02], [EV.wl_oil, 600, 1420, 0.08], [EV.wl_drill - 0.2, 600, 1330, 0.04], [EV.wl_first + 0.2, 640, 1420, 0.1], [EV.wl_usa, 620, 1260, 0.04], [S1.well, 600, 1240, 0.08]]
  };
  TRANS_IN.well = { a: 0.0, b: 0.45, fx(k, t, A, B) { const e = sm(k);    // нефть поднимается снизу и заливает кадр, потом стекает вниз, открывая 1846
    scr(() => { const lvl = e < 0.5 ? H * (1 - e * 2.1) : H * ((e - 0.5) * 2.1); ctx.drawImage(e < 0.5 ? A : B, 0, 0);
      ctx.save(); ctx.beginPath(); if (e < 0.5) { ctx.moveTo(0, H); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, lvl + Math.sin(x * 0.012 + t * 8) * 30); ctx.lineTo(W, H); }
      else { ctx.moveTo(0, 0); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, lvl + Math.sin(x * 0.012 + t * 8) * 30); ctx.lineTo(W, 0); } ctx.closePath();
      ctx.fillStyle = '#0c0704'; ctx.fill(); ctx.strokeStyle = 'rgba(255,190,110,0.8)'; ctx.lineWidth = 8; ctx.stroke(); ctx.clip();
      ctx.globalAlpha = 0.35; ctx.strokeStyle = '#6aa8b8'; ctx.lineWidth = 6; for (let q = 0; q < 8; q++) { ctx.beginPath(); const y = (q * 260 + t * 300) % H; ctx.moveTo(100 + q * 90, y); ctx.quadraticCurveTo(400, y - 40, 900 - q * 40, y + 20); ctx.stroke(); } ctx.restore(); }); } };
})();
