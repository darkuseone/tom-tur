/* 043 — сцена `boudica` (60 г.): ночь, Лондиниум горит. На холме — войско иценов с факелами, по улице влетает колесница Боудикки
   (рыжие волосы, копьё, два коня), воины с факелами и круглыми щитами; жители бегут с узлами, коза, собака, повозка; горит мост.
   На «Боудикка» — колесница въезжает + плашка; на «сжигает» — крыши проваливаются одна за другой, сноп искр, тряска;
   на «пепла» — камера с Томом проваливается сквозь землю (комья земли), и мы в раскопе под современным Лондоном:
   слои 2026 / 1666 / 1066, ярко-красный слой 60 г. и римский пол под ним; археолог с кисточкой, рейка, сито, прожектор.
   Том в каске археолога, с кисточкой, на «земле» тычет в красный слой. Свет: фаза 1 — пожар (оранжевый), фаза 2 — холодный прожектор + тёплый красный слой.
   Переход — огонь поднимается снизу и съедает утро 47-го. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.bd_queen = wtk('s2', 'Боудикка'); EV.bd_burn = wtk('s2', 'сжигает'); EV.bd_ash = wtk('s2', 'пепла'); EV.bd_earth = wtk('s2', 'земле.');
  KEYW.push('сжигает', 'пепла');
  SHAKES.push([EV.bd_burn + 0.1, 0.4, 10]);
  const DIVE = () => EV.bd_ash - 0.1, under = t => t > DIVE() + 0.24, fall = t => clamp((t - DIVE()) / 0.5);
  const hat = (x, y, w, h, o) => { const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; hatch(pathOf(P), bbOf(P), { gap: o.gap, ang: o.ang, col: o.col, a: o.a }); };
  const flick = (t, s) => 0.8 + 0.2 * Math.sin(t * 13 + s * 7) * Math.sin(t * 7.3 + s * 3);

  function tongue(x, y, h, w, t, seed, a = 1) {                       // язык пламени: внешний оранжевый, ядро жёлтое
    const f = flick(t, seed), hh = h * f, sw = Math.sin(t * 9 + seed) * w * 0.3;
    blob([[x - w, y], [x - w * 0.6, y - hh * 0.4], [x + sw - w * 0.2, y - hh * 0.75], [x + sw * 1.4, y - hh], [x + sw + w * 0.25, y - hh * 0.6], [x + w * 0.7, y - hh * 0.3], [x + w, y]],
      { wash: LDC.fire, washA: 0.9 * a, line: false });
    blob([[x - w * 0.5, y], [x + sw * 0.6 - w * 0.1, y - hh * 0.5], [x + sw * 0.9, y - hh * 0.7], [x + w * 0.4, y - hh * 0.3], [x + w * 0.5, y]], { wash: LDC.fireL, washA: 0.95 * a, line: false });
  }
  function sky(t) { vgrad(-400, 1500, ['#120a12', '#3a1416', '#9a3a1a', '#e2782a'], 1);
    ell(820, 380, 54, 54, { wash: '#e8c8a0', washA: 0.35, line: false });
    fogBank(t, 520, 0.55, 43401, { n: 7, col: '#2a1414', sp: 8 }); fogBank(t, 820, 0.45, 43402, { n: 6, col: '#4a2018', sp: 12 }); fogBank(t, 1080, 0.35, 43403, { n: 6, col: '#6a2a18', sp: 16 });
    glow(560, 1300, 600, 'rgba(255,120,40,1)', 0.35); }
  function far(t) { hills(1230, 40, '#2a1414', 43420); hills(1270, 26, '#3a1a14', 43421);
    for (let i = 0; i < 26; i++) { const r = rng(43430 + i), x = -120 + i * 52 + r() * 20, y = 1225 + Math.sin(i * 0.7) * 14, h = 30 + r() * 10;   // войско иценов на холме
      pencil([[x, y], [x, y - h]], { w: 6, col: '#1a0c0c', pass2: false }); ell(x, y - h - 6, 7, 7, { wash: '#1a0c0c', washA: 1, line: false });
      if (i % 3 === 0) { pencil([[x + 6, y - h], [x + 12, y - h - 46]], { w: 2, col: '#1a0c0c', pass2: false }); }
      if (i % 4 === 1) { pencil([[x - 4, y - h + 6], [x - 10, y - h - 20]], { w: 3, col: '#3a1a0a', pass2: false }); glow(x - 10, y - h - 26, 22, 'rgba(255,170,60,1)', 0.9 * flick(t, i)); ell(x - 10, y - h - 26, 4, 7, { wash: LDC.fireL, washA: 1, line: false }); } }
    push(1010, 1206, 0.5); rect(-30, -90, 8, 90, { wash: '#2a1a0a', washA: 1, line: false }); blob([[-22, -88], [40 + Math.sin(t * 4) * 8, -80], [38, -54], [-22, -60]], { wash: '#6a2a1a', washA: 1, line: false }); pop(); }
  function river(t) { thamesBand(1290, 1420, t, { col: '#5a2a1a', colD: '#2a1210', hl: '#ffb060' });
    for (let i = 0; i < 9; i++) { const x = 80 + i * 110, a = 0.3 + 0.2 * Math.sin(t * 3 + i); pencil([[x, 1310 + i % 3 * 30], [x + 60, 1312 + i % 3 * 30]], { w: 4, col: '#ffb060', a: a, pass2: false }); }
    // горящий мост
    rect(-100, 1286, 1300, 16, { wash: LDC.woodD, washA: 1, w: 2, col: L });
    for (let i = 0; i < 8; i++) { const x = -60 + i * 160; pencil([[x, 1300], [x - 14, 1380]], { w: 6, col: LDC.woodD, pass2: false }); pencil([[x, 1300], [x + 14, 1380]], { w: 6, col: LDC.woodD, pass2: false });
      if (i % 2 === 0) tongue(x + 40, 1288, 70, 26, t, i + 3, 0.9); }
    push(860, 1360, 0.7); blob([[-120, 0], [120, 0], [90, 36], [-90, 36]], { wash: LDC.woodD, washA: 1, w: 3, col: L }); pencil([[0, 0], [0, -160]], { w: 5, col: L, pass2: false }); tongue(0, -10, 150, 40, t, 9, 0.9); pop(); }
  function house(x, y, s, t, i) {                                     // римский дом: беленая стена, фахверк, черепица — горит
    const col = clamp((t - EV.bd_burn - i * 0.16) / 0.35), sink = sm(col) * 70;
    push(x, y, s); rect(-110, -170, 220, 170, { wash: i % 2 ? '#d8c6a0' : '#c8b28a', washA: 1, w: 3, col: L });
    hat(-110, -170, 220, 170, { gap: 16, ang: 0.8, col: '#2a1408', a: 0.35 });
    pencil([[-110, -86], [110, -86]], { w: 5, col: LDC.woodD, pass2: false }); pencil([[-36, -170], [-36, 0]], { w: 5, col: LDC.woodD, pass2: false });
    rect(-80, -150, 34, 44, { wash: '#ffb050', washA: 0.95, w: 2, col: L }); rect(20, -150, 34, 44, { wash: '#ffb050', washA: 0.95, w: 2, col: L }); rect(-16, -70, 44, 70, { wash: '#3a1a0a', washA: 1, w: 2, col: L });
    glow(-63, -128, 40, 'rgba(255,170,60,1)', 0.7); glow(37, -128, 40, 'rgba(255,170,60,1)', 0.7);
    push(0, -170 + sink, 1, sink * 0.004 * (i % 2 ? 1 : -1)); poly([[-134, 0], [0, -96], [134, 0]], { wash: '#a84a2a', washA: 1, w: 3, col: L });
    for (let r = 0; r < 4; r++) pencil([[-110 + r * 8, -14 - r * 20], [110 - r * 8, -14 - r * 20]], { w: 2, col: '#6a2a14', pass2: false }); pop();
    tongue(-40, -180 + sink * 0.5, 120 + col * 80, 44, t, i * 3.1, 1); tongue(50, -170 + sink * 0.5, 90 + col * 90, 36, t, i * 2.3 + 1, 1);
    if (col > 0 && col < 1) for (let q = 0; q < 10; q++) { const r = rng(43450 + i * 20 + q), k = col; ell((r() - 0.5) * 220 * k, -200 - k * 200 * r(), 4, 4, { wash: LDC.fireL, washA: 1 - k, line: false }); }
    pop(); }
  function town(t) { [[60, 1500, 0.95], [300, 1480, 0.85], [540, 1500, 0.95], [790, 1480, 0.85], [1030, 1500, 0.95]].forEach((h, i) => house(h[0], h[1], h[2], t, i));
    // повозка, бегущие жители, коза, собака
    push(170, 1540, 0.8); rect(-90, -60, 180, 50, { wash: LDC.wood, washA: 1, w: 3, col: L }); ell(-56, -6, 30, 30, { wash: LDC.woodD, washA: 1, w: 3, col: L }); ell(56, -6, 30, 30, { wash: LDC.woodD, washA: 1, w: 3, col: L });
    blob([[-80, -60], [-50, -100], [20, -96], [70, -64]], { wash: '#b89a6a', washA: 1, w: 2, col: L }); ell(-20, -104, 20, 14, { wash: '#d8c0a0', washA: 1, w: 2, col: L }); pop();
    const run = (t - S0.boudica) * 60;
    [[460, '#8a5a3a', 'scroll', 0], [620, '#4a5a7a', 0, 1], [740, '#9a7a4a', 'candle', 2], [900, '#6a3a4a', 0, 3]].forEach((p, i) => {
      human(p[0] - run * (1 + i * 0.2), 1560 + i % 2 * 14, 0.5, t, { body: p[1], hair: '#2a1a10', armL: 'hold', armR: i % 2 ? 'up' : 'swing', prop: p[2] || undefined, face: 'shock', walk: t * 14 + i, flip: true, seed: 43460 + i, long: i === 1 });
      if (i % 2 === 0) { push(p[0] - run * (1 + i * 0.2) + 30, 1470 + i % 2 * 14); ell(0, 0, 24, 20, { wash: '#c8b48a', washA: 1, w: 2, col: L }); pop(); } });
    push(360 - run * 1.6, 1580, 0.6, 0, -1); ell(0, -40, 40, 22, { wash: '#e8e0d0', washA: 1, w: 3, col: L }); ell(-44, -56, 14, 12, { wash: '#e8e0d0', washA: 1, w: 2, col: L }); pencil([[-50, -66], [-60, -84]], { w: 3, col: L, pass2: false });
    for (let l = 0; l < 4; l++) pencil([[-24 + l * 16, -24], [-24 + l * 16 + Math.sin(t * 20 + l) * 8, 0]], { w: 4, col: L, pass2: false }); pop();
    push(980 - run * 1.3, 1590, 0.55, 0, -1); ell(0, -36, 46, 20, { wash: '#7a5a3a', washA: 1, w: 3, col: L }); ell(-50, -52, 18, 15, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); pencil([[44, -40], [70, -60]], { w: 4, col: L, pass2: false });
    for (let l = 0; l < 4; l++) pencil([[-28 + l * 18, -20], [-28 + l * 18 + Math.sin(t * 22 + l) * 9, 0]], { w: 4, col: L, pass2: false }); pop(); }
  function horse(x, y, s, t, ph) { const g = Math.sin(t * 16 + ph); push(x, y, s);
    for (let l = 0; l < 4; l++) { const lx = -60 + l * 40, sw = Math.sin(t * 16 + ph + l * 1.6) * 26; pencil([[lx, -80], [lx + sw, -30], [lx + sw * 1.3, 0]], { w: 9, col: '#2a1a10', pass2: false }); }
    blob([[-90, -130 + g * 4], [60, -140], [90, -110], [70, -76], [-80, -70]], { wash: '#5a3a24', washA: 1, w: 3, col: L });
    blob([[60, -130], [110, -200 + g * 5], [150, -196], [156, -176], [104, -120]], { wash: '#5a3a24', washA: 1, w: 3, col: L });
    blob([[66, -140], [96, -206], [80, -200], [50, -138]], { wash: '#1a0e08', washA: 1, line: false }); ell(138, -186, 4, 4, { wash: '#fff', washA: 1, line: false });
    blob([[-90, -124], [-130, -100 + g * 10], [-120, -84], [-86, -96]], { wash: '#1a0e08', washA: 1, line: false }); pop(); }
  function chariot(t) { const k = sm(clamp((t - EV.bd_queen + 0.4) / 0.7)), x = lerp(1600, 720, k);
    push(x, 1660, 1.25); horse(-260, 0, 0.9, t, 0); horse(-200, 20, 0.95, t, 1.4);
    pencil([[-150, -90], [-20, -100]], { w: 6, col: LDC.woodD, pass2: false });
    blob([[-30, -200], [120, -200], [110, -70], [-20, -70]], { wash: '#8a6a3a', washA: 1, w: 3, col: L }); hat(-30, -200, 150, 130, { gap: 10, ang: 0.3, col: '#3a2410', a: 0.5 });
    const sp = t * 12; ell(40, -50, 56, 56, { wash: LDC.woodD, washA: 1, w: 4, col: L }); for (let q = 0; q < 6; q++) { const a = sp + q * 1.047; pencil([[40, -50], [40 + Math.cos(a) * 52, -50 + Math.sin(a) * 52]], { w: 3, col: '#c8a060', pass2: false }); }
    human(50, -180, 0.7, t, { body: '#2e5a3a', bodyD: '#16301c', hair: '#c8401a', long: true, armR: 'up', prop: 'spear', propAng: -0.3, armL: 'point', face: 'angry', seed: 43470, look: [-1, 0], flip: true });
    ell(50, -400, 20, 6, { wash: LDC.gold, washA: 1, w: 2, col: L });
    for (let q = 0; q < 5; q++) { const r = rng(43480 + q); blob([[30 + q * 8, -420], [80 + q * 14 + Math.sin(t * 8 + q) * 14, -400 + r() * 30], [40 + q * 6, -380]], { wash: '#d8501a', washA: 0.9, line: false }); }
    pop();
    // воины с факелами и круглыми щитами
    [[x + 230, 0], [x + 380, 1], [x - 520, 2]].forEach((p, i) => { human(p[0], 1660 + i * 6, 0.62, t, { body: i % 2 ? '#5a4a2a' : '#3a4a3a', hair: i === 1 ? '#c8601a' : '#3a2010', beard: 'long', armR: 'up', prop: 'stick', armL: 'hold', face: 'angry', seed: 43490 + i, flip: true, walk: k < 1 ? t * 12 : 0 });
      const tx = p[0] - 40, ty = 1660 + i * 6 - 380; glow(tx, ty, 90, 'rgba(255,160,60,1)', 0.8); tongue(tx, ty + 14, 60, 18, t, 20 + i, 1);
      push(p[0] + 40, 1660 + i * 6 - 170, 0.62); ell(0, 0, 60, 60, { wash: '#7a5a2a', washA: 1, w: 4, col: L }); ell(0, 0, 16, 16, { wash: LDC.bronzeL, washA: 1, w: 3, col: L }); pop(); }); }
  function groundFar() { vgrad(1500, 4200, ['#3a2216', '#24140e', '#1a100a'], 1); }
  function ground(t) { lightPool(560, 1700, 700, 120, '#ff8a3a', 0.35);
    for (let i = 0; i < 34; i++) { const r = rng(43500 + i), x = -200 + r() * 1500, y = 1620 + r() * 260; ell(x, y, 10 + r() * 30, 4 + r() * 8, { wash: r() > 0.6 ? '#5a3a2a' : '#141010', washA: 0.8, line: false });
      if (i % 4 === 0) { ell(x, y - 4, 5, 3, { wash: '#ff9a4a', washA: 0.6 + 0.4 * Math.sin(t * 6 + i), line: false }); } }
    // обломки быта: амфоры, корзина, табурет, балка
    push(980, 1790, 0.8, 1.2); blob([[-30, -110], [30, -110], [44, -40], [0, 0], [-44, -40]], { wash: '#b0603a', washA: 1, w: 3, col: L }); pop();
    push(870, 1830, 0.7, -0.4); blob([[-30, -110], [30, -110], [44, -40], [0, 0], [-44, -40]], { wash: '#a8583a', washA: 1, w: 3, col: L }); pop();
    push(640, 1820, 0.8); blob([[-60, -60], [60, -60], [50, 0], [-50, 0]], { wash: '#a88a5a', washA: 1, w: 3, col: L }); hat(-60, -60, 120, 60, { gap: 9, ang: 0.6, col: '#5a3a1a', a: 0.6 });
    ell(-10, -74, 14, 10, { wash: '#d8a040', washA: 1, w: 2, col: L }); ell(20, -70, 12, 9, { wash: '#a83a1a', washA: 1, w: 2, col: L }); pop();
    push(480, 1840, 0.8, 0.2); rect(-120, -16, 240, 32, { wash: LDC.woodD, washA: 1, w: 3, col: L }); tongue(-40, -14, 60, 22, t, 31, 1); tongue(60, -14, 50, 18, t, 32, 0.9); pop();
    push(760, 1880, 0.7, 0.5); rect(-50, -50, 100, 14, { wash: LDC.wood, washA: 1, w: 3, col: L }); pencil([[-40, -36], [-50, 20]], { w: 6, col: L, pass2: false }); pencil([[40, -36], [50, 20]], { w: 6, col: L, pass2: false }); pop(); }

  // ---------- фаза 2: раскоп под современным Лондоном
  const RED = [2380, 2450];
  function section(t) { if (!under(t)) return;
    vgrad(1480, 1700, ['#6a6a6a', '#4a4a4a'], 1); rect(-400, 1640, 1900, 30, { wash: '#2a2a2a', washA: 1, w: 3, col: L });
    for (let i = 0; i < 9; i++) pencil([[-300 + i * 200, 1640], [-300 + i * 200, 1670]], { w: 2, col: '#1a1a1a', pass2: false });
    push(900, 1640, 0.9); rect(-160, -150, 320, 120, { wash: LDC.red, washA: 1, w: 4, col: L }); ell(-90, -30, 40, 40, { wash: '#1a1a1a', washA: 1, w: 3, col: L }); ell(100, -30, 40, 40, { wash: '#1a1a1a', washA: 1, w: 3, col: L }); txt('BUS', 0, -100, 30, { col: '#ffe08a', font: 'Osw' }); pop();
    [[120, '#3a3a5a'], [220, '#6a3a2a'], [560, '#2a4a3a']].forEach((p, i) => { pencil([[p[0], 1640], [p[0] - 8, 1560 + Math.sin(t * 9 + i) * 6]], { w: 12, col: p[1], pass2: false }); pencil([[p[0] + 24, 1640], [p[0] + 30, 1560 - Math.sin(t * 9 + i) * 6]], { w: 12, col: p[1], pass2: false });
      ell(p[0] - 10, 1640, 16, 7, { wash: '#1a1a1a', washA: 1, line: false }); ell(p[0] + 30, 1640, 16, 7, { wash: '#1a1a1a', washA: 1, line: false }); });
    const bands = [[1670, 1760, '#5a5450', '2026'], [1760, 2000, '#7a4e36', '1666'], [2000, 2220, '#5e4a34', '1066'], [2220, RED[0], '#6e5a3e', ''], [RED[0], RED[1], '#c8321e', '60'], [RED[1], 2900, '#8a7050', '47'], [2900, 3800, '#6a5a44', '']];
    bands.forEach((b, i) => { rect(-400, b[0], 1900, b[1] - b[0], { wash: b[2], washA: 1, line: false }); pencil([[-400, b[0]], [1500, b[0] + Math.sin(i) * 8]], { w: 3, col: L, pass2: false });
      for (let q = 0; q < 14; q++) { const r = rng(43520 + i * 30 + q); ell(-300 + r() * 1700, b[0] + 10 + r() * (b[1] - b[0] - 20), 6 + r() * 10, 3 + r() * 5, { wash: r() > 0.5 ? '#2a1a10' : '#b8a080', washA: 0.5, line: false }); } });
    // трубы и кабели 2026, кирпичная арка викторианского коллектора
    [[1700, '#2a5aa0'], [1720, '#e0a020'], [1735, '#3a3a3a']].forEach(p => pencil([[-400, p[0]], [1500, p[0] + 4]], { w: 12, col: p[1], pass2: false }));
    push(160, 1960); ell(0, 0, 120, 120, { wash: '#7a3a24', washA: 1, w: 4, col: L }); ell(0, 0, 90, 90, { wash: '#1a120e', washA: 1, w: 3, col: L }); rect(-90, 40, 180, 30, { wash: '#3a4a3a', washA: 0.9, line: false });
    for (let q = 0; q < 18; q++) { const a = q * 0.349; pencil([[Math.cos(a) * 92, Math.sin(a) * 92], [Math.cos(a) * 120, Math.sin(a) * 120]], { w: 2, col: L, pass2: false }); } pop();
    // 1066: горшок, подкова; 1666: обгорелые балки; 47: мозаика, амфора, монеты
    push(760, 2120, 0.6); blob([[-40, -60], [40, -60], [50, 0], [-50, 0]], { wash: '#8a5a3a', washA: 1, w: 3, col: L }); pop();
    push(1000, 2150, 0.5, 0.6); ell(0, 0, 30, 34, { w: 8, col: '#4a4a4a' }); pop();
    pencil([[560, 1880], [760, 1860]], { w: 14, col: '#1a120e', pass2: false }); pencil([[840, 1930], [1020, 1910]], { w: 12, col: '#1a120e', pass2: false });
    for (let q = 0; q < 12; q++) { const x = 560 + (q % 6) * 44, y = 2480 + Math.floor(q / 6) * 44; rect(x, y, 40, 40, { wash: ['#e8d8b0', '#2a4a6a', '#a83a1a', '#e8d8b0'][q % 4], washA: 1, w: 2, col: L }); }
    push(980, 2640, 0.7, 1.4); blob([[-30, -110], [30, -110], [44, -40], [0, 0], [-44, -40]], { wash: '#b0603a', washA: 1, w: 3, col: L }); pop();
    [[880, 2560], [920, 2580], [640, 2700]].forEach(p => { ell(p[0], p[1], 14, 14, { wash: LDC.gold, washA: 1, w: 2, col: L }); });
    // красный слой светится, подпись
    const g = 0.5 + 0.3 * Math.sin(t * 4); glow(600, (RED[0] + RED[1]) / 2, 260, 'rgba(255,90,40,1)', 0.35 * g);
    for (let q = 0; q < 24; q++) { const r = rng(43560 + q); ell(-300 + r() * 1700, RED[0] + 8 + r() * 54, 10 + r() * 14, 3 + r() * 3, { wash: '#1a0a08', washA: 0.85, line: false }); }
    // раскоп: ступень, рейка, сито, ведро, прожектор, натянутая сетка
    rect(120, 2700, 600, 30, { wash: LDC.woodL, washA: 1, w: 3, col: L }); rect(-100, 3100, 1400, 30, { wash: LDC.woodL, washA: 1, w: 3, col: L });
    for (let q = 0; q < 8; q++) pencil([[60, 2200 + q * 110], [120, 2200 + q * 110]], { w: 6, col: LDC.woodD, pass2: false }); pencil([[60, 2160], [60, 3100]], { w: 8, col: LDC.woodD, pass2: false }); pencil([[120, 2160], [120, 3100]], { w: 8, col: LDC.woodD, pass2: false });
    human(420, 3100, 0.62, t, { body: '#e88a1a', legs: '#2a3a5a', hair: '#7a3a1a', hat: 'cap', hatCol: '#f0d020', armR: 'hold', armL: 'hold', prop: 'scroll', face: 'smile', seed: 43575, look: [0.6, -0.4] });
    push(640, 3100, 0.8); rect(-90, -40, 180, 40, { wash: '#d8d0c0', washA: 1, w: 3, col: L }); for (let q = 0; q < 4; q++) { rect(-80 + q * 42, -34, 36, 26, { wash: '#f4f0e6', washA: 1, w: 1.5, col: L }); ell(-62 + q * 42, -22, 8, 6, { wash: ['#c8321e', '#e2b23c', '#7a5a3a', '#2a4a6a'][q], washA: 1, line: false }); } pop();
    push(860, 3100, 0.8); ell(-70, -20, 26, 26, { wash: '#2a2a2a', washA: 1, w: 3, col: L }); blob([[-60, -80], [80, -90], [60, -40], [-50, -40]], { wash: '#3a7a3a', washA: 1, w: 3, col: L }); pencil([[60, -70], [140, -110]], { w: 5, col: L, pass2: false }); pop();
    [[1000, '#e2b23c'], [1070, '#2a5aa0']].forEach(p => { push(p[0], 3100, 0.7); rect(-30, -70, 60, 70, { wash: p[1], washA: 1, w: 3, col: L }); pop(); });
    [[1715, '2026'], [1880, '1666'], [2110, '1066'], [2415, '60'], [2680, '47']].forEach(p => { push(1010, p[0]); rect(-56, -24, 112, 48, { wash: p[1] === '60' ? '#f2e6c8' : '#1a1410', washA: 0.92, w: 2, col: L }); txt(p[1], 0, 10, 32, { col: p[1] === '60' ? '#c8321e' : '#f2e6c8', font: 'Osw' }); pop(); });
    for (let q = 0; q < 10; q++) { rect(720, 1780 + q * 100, 24, 100, { wash: q % 2 ? '#e8e0d0' : LDC.red, washA: 1, w: 2, col: L }); }
    pencil([[160, 2230], [1300, 2236]], { w: 2, col: '#e8e0d0', pass2: false }); pencil([[160, 2560], [1300, 2566]], { w: 2, col: '#e8e0d0', pass2: false });
    push(540, 2700, 0.8); ell(0, -40, 70, 18, { wash: '#a88a5a', washA: 1, w: 3, col: L }); hat(-60, -52, 120, 22, { gap: 7, ang: 0.8, col: L, a: 0.6 }); pop();
    push(620, 2700, 0.7); rect(-34, -80, 68, 80, { wash: '#2a5aa0', washA: 1, w: 3, col: L }); pencil([[-30, -80], [0, -120], [30, -80]], { w: 3, col: L, pass2: false }); pop();
    human(980, 2900, 0.7, t, { body: '#e88a1a', legs: '#2a3a5a', hair: '#3a2a1a', hat: 'cap', hatCol: '#f0d020', armR: 'point', armL: 'hold', prop: 'phone', face: 'shock', seed: 43570, flip: true, look: [-1, 0.2] });
    push(1180, 2200); pencil([[0, 0], [0, 700]], { w: 8, col: '#3a3a3a', pass2: false }); rect(-60, -40, 120, 70, { wash: '#4a4a4a', washA: 1, w: 3, col: L }); ell(0, -5, 44, 28, { wash: '#fffbe8', washA: 1, w: 2, col: L }); pop(); }
  function sectionLight(t) { if (!under(t)) return; glow(1180, 2195, 160, 'rgba(255,250,230,1)', 0.8); shaft(1180, 2195, 300, 1300, 3.6, '#fff8e0', 0.12);
    moodDark(560, 2480, 500, 1300, '#0a0806', 0.4); }
  function front(t) { if (under(t)) return; push(-40, 1960, 1.2, -0.3); rect(-200, -30, 500, 60, { wash: LDC.woodD, washA: 1, w: 4, col: L }); hat(-200, -30, 500, 60, { gap: 12, ang: 0.2, col: '#0a0604', a: 0.6 });
    tongue(120, -26, 160, 50, t, 41, 1); tongue(240, -26, 120, 40, t, 42, 1); pop(); smoke(1100, 1900, t, 5, '#1a1010', 0.5, 43590, { sp: 0.8, s0: 80, grow: 160, rise: 600, dx: -200 }); }
  function dirt(t) { const k = fall(t); if (k <= 0 || k >= 1) return; const a = Math.sin(k * Math.PI);
    scr(() => { for (let q = 0; q < 46; q++) { const r = rng(43600 + q), x = r() * 1080, y = 1920 - ((k * 2.4 + r()) % 1.2) * 2200, s = 40 + r() * 140;
      ell(x, y, s, s * 0.8, { wash: r() > 0.5 ? '#3a2216' : '#5a3a24', washA: a, line: false }); } screenFill('#24140c', a * 0.6); }); }

  WORLD.boudica = (t, u, cat) => {
    lay(40, () => sky(t)); lay(14, () => far(t)); lay(8, () => river(t)); lay(4, () => { groundFar(); town(t); }); lay(2.4, () => chariot(t));
    lay(1, () => { ground(t); section(t); sectionLight(t); cat(); }); lay(0.6, () => front(t));
    if (!under(t)) { lay(3, () => motes(40, [-100, 700, 1200, 1700], '#ffb050', t, 43610, { sp: -60, vx: 10, sz: 4, a: 0.8, wob: 20 })); scr(() => moodDark(540, 1100, 520, 1300, '#0a0404', 0.35)); }
    else lay(1, () => motes(24, [200, 2100, 1200, 2700], '#e8d8b8', t, 43620, { sp: 8, vx: 3, sz: 3, a: 0.4, wob: 10 }));
    dirt(t);
  };
  DIR.boudica = {
    outfit: 'romanL', light: { side: -1, rim: '#ff9a4a' }, grade: ['#3a0a04', 0.08],
    hud: t => { if (t > EV.bd_queen + 0.2 && t < DIVE()) { const k = popK(t, EV.bd_queen + 0.2, 0.3); push(560, 880, k, 0.03); rect(-240, -60, 480, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('БОУДИККА · 60 г.', 0, -8, 44, { col: '#8a2a1a', font: 'Osw' }); txt('ВОССТАНИЕ ИЦЕНОВ', 0, 36, 24, { col: '#3a3022', font: 'Osw' }); pop(); }
      if (t > EV.bd_earth - 0.2) { const k = popK(t, EV.bd_earth - 0.2, 0.3); push(690, 1320, k, -0.03); rect(-210, -60, 420, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('КРАСНЫЙ СЛОЙ · 60 г.', 0, -8, 40, { col: '#c8321e', font: 'Osw' }); txt('ДО СИХ ПОР ПОД ГОРОДОМ', 0, 36, 24, { col: '#3a3022', font: 'Osw' }); pop(); } },
    act: () => [[S0.boudica, 'talk'], [EV.bd_queen, 'shock'], [EV.bd_burn, 'scared'], [EV.bd_ash, 'shock'], [EV.bd_ash + 0.6, 'talk'], [EV.bd_earth, 'smug']],
    pose: (t, u, b) => { const f = sm(fall(t)), dn = under(t);
      return Object.assign(b, { outfit: dn ? 'stroyCH' : 'romanL', x: lerp(330, 360, f), y: lerp(GR + 120, 2700, f), s: 0.84, rot: f > 0 && f < 1 ? Math.sin(f * Math.PI) * 0.4 : 0,
        look: dn ? [0.9, -0.1] : t > EV.bd_queen ? [0.9, -0.2] : [0.3, -0.3], prop: dn ? 'brush' : undefined, propAng: -0.6,
        hand: dn ? (t > EV.bd_earth ? [250, -250] : [180, -300]) : t > EV.bd_burn ? [60, -420] : [120, -260], point: dn && t > EV.bd_earth - 0.1,
        squash: Math.abs(t - DIVE() - 0.52) < 0.1 ? 0.08 : 0, tailUp: t > EV.bd_burn && !dn }); },
    cam: () => [[S0.boudica, 560, 1020, 0.12], [EV.bd_queen, 580, 1060, 0.08], [EV.bd_burn, 600, 1000, 0.14], [DIVE(), 580, 1020, 0.12], [DIVE() + 0.5, 560, 2380, -0.12], [S1.boudica, 600, 2420, -0.04]]
  };
  TRANS_IN.boudica = { a: 0.04, b: 0.45, fx(k, t, A, B) { const e = sm(k);    // огонь поднимается снизу и съедает утро
    scr(() => { ctx.drawImage(A, 0, 0); const y = 1920 - e * 2300; ctx.save(); ctx.beginPath(); ctx.moveTo(0, 1920);
      for (let x = 0; x <= 1080; x += 60) ctx.lineTo(x, y + Math.sin(x * 0.02 + t * 18) * 80 + (x % 120 ? 60 : 0)); ctx.lineTo(1080, 1920); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      for (let x = 0; x <= 1080; x += 90) glow(x, y + Math.sin(x * 0.02 + t * 18) * 80, 120, 'rgba(255,140,40,1)', 0.9 * (1 - e * 0.5)); }); } };
})();
