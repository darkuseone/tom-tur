/* 043 — сцена `fire` (1666). Фаза А — ночь, пекарня Томаса Фарринера на Пудинг-лейн: кирпичная печь с огнём (главный свет), полки с хлебом,
   мешки муки, дрова, хлебная лопата, свеча, кот на мешке, пекарь спит на табурете. На «шестьсот» Том с фонарём заглядывает в печь,
   на «Пудинг-лейн» из печи выскакивает искра → дрова и мешковина вспыхивают. На «сгорает» — огненный выдох на весь кадр,
   и мы на берегу Темзы: горит вся улица фахверковых домов с нависающими этажами, вдали горит башня старого собора Св. Павла,
   люди с кожаными вёдрами, команда с пожарным багром тянет дом, лодки увозят пожитки, собака; плашка-карта: огонь растекается
   от Пудинг-лейн по Сити + счётчик 0 → 13 200 домов, 87 церквей. Том в чёрном камзоле и капотене. Переход — заслонка печи раскрывается. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.fr_600 = wtk('s4', 'шестьсот'); EV.fr_bake = wtk('s4', 'пекарня'); EV.fr_lane = wtk('s4', 'Пудинг-лейн,'); EV.fr_burn = wtk('s4', 'сгорает'); EV.fr_13 = wtk('s4', 'тринадцать'); EV.fr_houses = wtk('s4', 'домов!');
  KEYW.push('Пудинг-лейн,', 'сгорает', 'домов!');
  const SW = () => EV.fr_burn - 0.12, wide = t => t >= SW(), ign = t => clamp((t - EV.fr_lane - 0.25) / 0.5);
  SHAKES.push([SW(), 0.4, 9]);
  const hat = (x, y, w, h, o) => { const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; hatch(pathOf(P), bbOf(P), { gap: o.gap, ang: o.ang, col: o.col, a: o.a }); };
  const flick = (t, s) => 0.8 + 0.2 * Math.sin(t * 13 + s * 7) * Math.sin(t * 7.3 + s * 3);
  function tongue(x, y, h, w, t, seed, a = 1) { const f = flick(t, seed), hh = h * f, sw = Math.sin(t * 9 + seed) * w * 0.3;
    blob([[x - w, y], [x - w * 0.6, y - hh * 0.4], [x + sw - w * 0.2, y - hh * 0.75], [x + sw * 1.4, y - hh], [x + sw + w * 0.25, y - hh * 0.6], [x + w * 0.7, y - hh * 0.3], [x + w, y]], { wash: LDC.fire, washA: 0.9 * a, line: false });
    blob([[x - w * 0.5, y], [x + sw * 0.6 - w * 0.1, y - hh * 0.5], [x + sw * 0.9, y - hh * 0.7], [x + w * 0.4, y - hh * 0.3], [x + w * 0.5, y]], { wash: LDC.fireL, washA: 0.95 * a, line: false }); }

  // ---------- фаза А: пекарня
  function bakeryBack(t) { vgrad(-300, 1700, ['#1a0e08', '#3a2014', '#4a2a18'], 1);
    for (let r = 0; r < 24; r++) for (let c = 0; c < 9; c++) { const x = -260 + c * 170 + (r % 2) * 85, y = -200 + r * 74; rect(x, y, 160, 66, { wash: (r * 7 + c * 3) % 5 ? '#5a2e1c' : '#6a3a22', washA: 0.9, w: 1.5, col: '#1a0c06' }); }
    // полки с хлебом
    [[860, 820], [860, 1040]].forEach((p, i) => { rect(p[0] - 220, p[1], 440, 18, { wash: LDC.woodL, washA: 1, w: 3, col: L });
      for (let q = 0; q < 6; q++) { ell(p[0] - 180 + q * 72, p[1] - 26, 32, 24, { wash: q % 2 ? '#c8862a' : '#b87420', washA: 1, w: 2, col: L }); pencil([[p[0] - 196 + q * 72, p[1] - 34], [p[0] - 166 + q * 72, p[1] - 38]], { w: 2, col: '#7a4410', pass2: false }); } });
    rect(1000, 560, 120, 160, { wash: '#1a2030', washA: 1, w: 4, col: L }); pencil([[1060, 560], [1060, 720]], { w: 3, col: L, pass2: false }); pencil([[1000, 640], [1120, 640]], { w: 3, col: L, pass2: false });
    ell(1080, 600, 14, 14, { wash: '#e8e0c0', washA: 0.8, line: false }); }
  function oven(t) { const x = 420, y = 1420, k = ign(t);
    push(x, y); blob([[-300, 0], [-300, -420], [-200, -560], [200, -560], [300, -420], [300, 0]], { wash: '#8a3a22', washA: 1, w: 4, col: L });
    for (let r = 0; r < 10; r++) pencil([[-290, -r * 52], [290, -r * 52]], { w: 2, col: '#4a1a0e', pass2: false });
    ell(0, -210, 170, 130, { wash: '#2a0a04', washA: 1, w: 5, col: L }); glow(0, -200, 300, 'rgba(255,140,40,1)', 0.85 * flick(t, 1));
    for (let q = 0; q < 5; q++) tongue(-110 + q * 55, -110, 120 + q % 2 * 40, 34, t, q, 1);
    for (let q = 0; q < 3; q++) ell(-70 + q * 70, -120, 30, 18, { wash: '#d8a040', washA: 1, w: 2, col: L });
    rect(-60, -640, 120, 100, { wash: '#6a2a18', washA: 1, w: 3, col: L }); smoke(0, -650, t, 5, '#3a2a24', 0.5, 43901, { sp: 0.6, s0: 30, grow: 80, rise: 400, dx: 40 });
    pop();
    lightPool(420, 1480, 520, 90, '#ff9a3a', 0.5); shaft(420, 1210, 380, 700, 0.15, '#ffb060', 0.12);
    // искра → дрова и мешковина
    if (t > EV.fr_lane) { const sk = clamp((t - EV.fr_lane) / 0.3); ell(lerp(420, 720, sk), lerp(1200, 1420, sk) - Math.sin(sk * Math.PI) * 140, 9, 9, { wash: LDC.fireL, washA: 1, line: false }); glow(lerp(420, 720, sk), lerp(1200, 1420, sk) - Math.sin(sk * Math.PI) * 140, 40, 'rgba(255,200,80,1)', 1); }
    push(760, 1500); for (let q = 0; q < 7; q++) { rect(-150 + (q % 4) * 70, -40 - Math.floor(q / 4) * 34, 66, 30, { wash: LDC.wood, washA: 1, w: 2, col: L }); }
    if (k > 0) { for (let q = 0; q < 5; q++) tongue(-140 + q * 60, -70, 70 + k * 160, 30, t, q + 5, k); glow(-20, -120, 200 * k, 'rgba(255,150,40,1)', 0.9 * k); } pop(); }
  function bakers(t) {
    human(880, 1560, 0.72, t, { body: '#e8e0d0', legs: '#4a3a2a', hair: '#5a4a3a', hat: 'bun', hatCol: '#f0ece0', armL: 'hold', armR: 'hold', face: t > EV.fr_lane + 0.5 ? 'shock' : 'calm', seed: 43910, flip: true, look: [-0.5, 0.2] });
    if (t < EV.fr_lane + 0.5) txt('z z z', 900, 1060 - ((t * 30) % 40), 34, { col: '#e8e0d0', font: 'Osw' });
    push(900, 1580); rect(-60, -110, 120, 20, { wash: LDC.woodL, washA: 1, w: 3, col: L }); pencil([[-50, -90], [-60, 0]], { w: 6, col: L, pass2: false }); pencil([[50, -90], [60, 0]], { w: 6, col: L, pass2: false }); pop();
    [[160, 1560], [240, 1580], [1150, 1600]].forEach((p, i) => { push(p[0], p[1], 0.9); blob([[-50, 0], [-60, -110], [-20, -140], [30, -140], [60, -110], [50, 0]], { wash: '#d8ccaa', washA: 1, w: 3, col: L }); txt('FLOUR', 0, -60, 22, { col: '#6a5a3a', font: 'Osw' }); pop(); });
    push(220, 1410, 0.8); ell(0, -30, 46, 26, { wash: '#2a2a2a', washA: 1, w: 3, col: L }); ell(-44, -54, 20, 18, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); poly([[-56, -68], [-52, -86], [-44, -70]], { wash: '#2a2a2a', washA: 1, line: false }); poly([[-38, -70], [-32, -86], [-28, -68]], { wash: '#2a2a2a', washA: 1, line: false });
    ell(-50, -56, 4, 3, { wash: '#e8d040', washA: 1, line: false }); pencil([[40, -30], [80, -60 + Math.sin(t * 3) * 10]], { w: 5, col: '#2a2a2a', pass2: false }); pop();
    pencil([[640, 1600], [900, 1180]], { w: 8, col: LDC.woodD, pass2: false }); rect(860, 1120, 90, 70, { wash: LDC.woodL, washA: 1, w: 3, col: L });
    candle(1180, 1050, 0.8, t, 0, 1); }
  function floorA(t) { vgrad(1560, 2400, ['#3a2416', '#24160c'], 1); for (let q = 0; q < 10; q++) pencil([[-200 + q * 160, 1580], [-260 + q * 190, 2400]], { w: 2, col: '#1a0e06', pass2: false });
    for (let i = 0; i < 18; i++) { const r = rng(43920 + i); ell(-100 + r() * 1300, 1620 + r() * 300, 10 + r() * 16, 3, { wash: '#e8dcc0', washA: 0.4, line: false }); } }

  // ---------- фаза Б: горит Сити
  function skyB(t) { vgrad(-400, 1400, ['#1a0a0a', '#5a1a10', '#d2601e', '#f0a040'], 1); fogBank(t, 500, 0.6, 43930, { n: 7, col: '#2a1410', sp: 10 }); fogBank(t, 860, 0.45, 43931, { n: 6, col: '#5a2414', sp: 14 });
    glow(600, 1100, 700, 'rgba(255,130,40,1)', 0.45); }
  function stPauls(t) { push(820, 1180, 0.9); rect(-260, -200, 520, 200, { wash: '#4a2a1e', washA: 1, w: 3, col: L }); rect(-60, -560, 120, 360, { wash: '#3a2018', washA: 1, w: 3, col: L });
    for (let q = 0; q < 4; q++) rect(-34 + (q % 2) * 40, -520 + Math.floor(q / 2) * 120, 26, 60, { wash: '#ffb050', washA: 0.95, line: false });
    for (let q = 0; q < 6; q++) rect(-240 + q * 80, -150, 30, 70, { wash: '#ffb050', washA: 0.9, line: false });
    tongue(0, -560, 260, 70, t, 2, 1); tongue(-180, -200, 180, 60, t, 3, 1); tongue(170, -200, 160, 60, t, 4, 1); pop(); }
  function jetty(x, y, s, t, i) { push(x, y, s);
    const C = [['#d8c8a0', '#e0d0aa', '#d4c4a0'], ['#c8a878', '#d4b488', '#c0a070'], ['#b8b0a0', '#c8c0aa', '#b0a890']][i % 3];
    rect(-110, -150, 220, 150, { wash: C[0], washA: 1, w: 3, col: L }); rect(-130, -310, 260, 160, { wash: C[1], washA: 1, w: 3, col: L }); rect(-150, -450, 300, 140, { wash: C[2], washA: 1, w: 3, col: L });
    [[-110, -150, 220, 150], [-130, -310, 260, 160], [-150, -450, 300, 140]].forEach(f => { pencil([[f[0], f[1] + f[3] / 2], [f[0] + f[2], f[1] + f[3] / 2]], { w: 7, col: '#3a2010', pass2: false }); pencil([[f[0] + 20, f[1]], [f[0] + f[2] - 20, f[1] + f[3]]], { w: 5, col: LDC.woodD, pass2: false }); });
    [[-80, -290], [20, -290], [-100, -430], [0, -430], [90, -430]].forEach((w, q) => { rect(w[0], w[1], 44, 50, { wash: '#ffb050', washA: 1, w: 2, col: L }); pencil([[w[0], w[1]], [w[0] + 44, w[1] + 50]], { w: 1.5, col: '#8a4a1a', pass2: false }); pencil([[w[0] + 44, w[1]], [w[0], w[1] + 50]], { w: 1.5, col: '#8a4a1a', pass2: false }); if (q % 2) tongue(w[0] + 22, w[1] + 10, 50, 18, t, i + q, 0.9); });
    [-130, -60, 60, 130].forEach(bx => pencil([[bx, -150], [bx - 14, -170], [bx, -170]], { w: 6, col: LDC.woodD, pass2: false }));
    for (let r = 0; r < 4; r++) pencil([[-160 + r * 10, -470 - r * 30], [160 - r * 10, -470 - r * 30]], { w: 2, col: '#2a1a10', pass2: false }); rect(-30, -90, 60, 90, { wash: '#2a1a0a', washA: 1, w: 2, col: L });
    poly([[-170, -450], [0, -600], [170, -450]], { wash: '#5a3a2a', washA: 1, w: 3, col: L });
    tongue(-60, -470, 180 + i % 3 * 50, 60, t, i * 2.1, 1); tongue(70, -460, 150 + i % 2 * 60, 50, t, i * 1.7 + 1, 1); glow(0, -500, 220, 'rgba(255,150,40,1)', 0.6); pop(); }
  function street(t) { [[-60, 1440, 0.9], [200, 1420, 0.85], [470, 1440, 0.9], [740, 1420, 0.85], [1010, 1440, 0.9], [1240, 1420, 0.85]].forEach((h, i) => jetty(h[0], h[1], h[2], t, i));
    smoke(300, 900, t, 6, '#2a1410', 0.5, 43940, { sp: 0.8, s0: 50, grow: 140, rise: 700, dx: -100 }); }
  function quay(t) { thamesBand(1500, 1700, t, { col: '#5a2a1a', colD: '#2a1210', hl: '#ffb060' });
    [[180, 0], [900, 1]].forEach((p, i) => { const x = p[0] + Math.sin(t + i) * 10; push(x, 1600, 0.75); blob([[-160, 0], [160, 0], [130, 50], [-130, 50]], { wash: LDC.woodD, washA: 1, w: 3, col: L });
      rect(-100, -60, 70, 60, { wash: '#8a5a2a', washA: 1, w: 2, col: L }); rect(-20, -40, 60, 40, { wash: '#6a7a8a', washA: 1, w: 2, col: L }); ell(80, -30, 34, 30, { wash: '#c8a060', washA: 1, w: 2, col: L });
      human(60, 0, 0.5, t, { body: '#4a3a5a', hair: '#3a2a1a', armR: 'hold', prop: 'oar', armL: 'hold', seed: 43950 + i, face: 'shock' }); pop(); }); }
  function people(t) { const pull = Math.sin(t * 6) * 10;
    // команда с багром тянет горящий дом
    pencil([[620 + pull, 1700], [880, 1360]], { w: 8, col: LDC.woodD, pass2: false }); pencil([[880, 1360], [900, 1330], [870, 1340]], { w: 5, col: '#4a4a4a', pass2: false });
    [[560, 0], [640, 1], [720, 2]].forEach((p, i) => human(p[0] + pull, 1740 + i * 4, 0.6, t, { body: ['#5a3a2a', '#3a4a5a', '#6a5a3a'][i], hair: '#2a1a10', hat: i === 1 ? 'tricorn' : undefined, armR: 'hold', armL: 'hold', face: 'angry', seed: 43960 + i, flip: true, walk: Math.sin(t * 6 + i) * 0.3 }));
    // цепочка с вёдрами
    [[900, 0], [990, 1], [1080, 2]].forEach((p, i) => { human(p[0], 1760, 0.58, t, { body: ['#7a3a2a', '#4a5a3a', '#3a3a5a'][i], hair: '#4a2a1a', long: i === 1, armR: 'up', armL: 'up', face: 'shock', seed: 43970 + i, flip: i % 2 === 0 });
      const bx = p[0] + Math.sin(t * 4 + i) * 30; push(bx, 1440); blob([[-20, -40], [20, -40], [14, 0], [-14, 0]], { wash: '#4a2a14', washA: 1, w: 2, col: L }); pop(); });
    human(1160, 1770, 0.58, t, { body: '#8a6a4a', hair: '#c8a060', long: true, armR: 'hold', prop: 'candle', armL: 'hold', face: 'shock', seed: 43980, flip: true, walk: t * 10 });
    push(1240 - (t * 50) % 300, 1790, 0.5, 0, -1); ell(0, -40, 40, 20, { wash: '#a87a4a', washA: 1, w: 3, col: L }); ell(-44, -54, 16, 14, { wash: '#a87a4a', washA: 1, w: 2, col: L }); for (let l = 0; l < 4; l++) pencil([[-24 + l * 16, -24], [-24 + l * 16 + Math.sin(t * 20 + l) * 8, 0]], { w: 4, col: L, pass2: false }); pop(); }
  function quayFront(t) { push(0, 140); vgrad(1700, 2400, ['#4a3a2e', '#2a2018'], 1); for (let q = 0; q < 12; q++) rect(-200 + q * 140, 1700, 136, 40, { wash: '#5a4a3a', washA: 1, w: 2, col: '#1a120c' });
    // пожитки на набережной: сундук, стул, часы, корзина, свёрнутый ковёр
    push(760, 1900, 0.8); rect(-70, -70, 140, 70, { wash: '#6a3a1a', washA: 1, w: 3, col: L }); rect(-70, -80, 140, 16, { wash: '#8a5a2a', washA: 1, w: 2, col: L }); ell(0, -40, 8, 8, { wash: LDC.gold, washA: 1, line: false }); pop();
    push(960, 1930, 0.8, 0.3); rect(-40, -100, 80, 16, { wash: LDC.wood, washA: 1, w: 2, col: L }); pencil([[-36, -84], [-40, 0]], { w: 5, col: L, pass2: false }); pencil([[36, -84], [40, 0]], { w: 5, col: L, pass2: false }); pencil([[-36, -100], [-30, -190]], { w: 5, col: L, pass2: false }); pencil([[36, -100], [30, -190]], { w: 5, col: L, pass2: false }); pop();
    push(1100, 1920, 0.8); rect(-36, -200, 72, 200, { wash: '#5a3018', washA: 1, w: 3, col: L }); ell(0, -150, 26, 26, { wash: '#f0e6cc', washA: 1, w: 2, col: L }); pencil([[0, -150], [0, -168]], { w: 2, col: L, pass2: false }); pencil([[0, -150], [12, -150]], { w: 2, col: L, pass2: false }); pop();
    push(620, 1960, 0.8); blob([[-130, -30], [130, -40], [130, 10], [-130, 10]], { wash: '#8a2a2a', washA: 1, w: 3, col: L }); for (let q = 0; q < 4; q++) pencil([[-100 + q * 60, -30], [-100 + q * 60, 6]], { w: 3, col: LDC.gold, pass2: false }); pop(); pop(); }
  function burst(t) { const k = clamp((t - SW() + 0.25) / 0.5); if (k <= 0 || k >= 1) return; const a = Math.sin(k * Math.PI);
    scr(() => { screenFill('#ff8a2a', a * 0.85); for (let q = 0; q < 10; q++) { const r = rng(43990 + q); glow(r() * 1080, 1920 - k * 2400 * (0.5 + r()), 300, 'rgba(255,230,140,1)', a); } }); }

  WORLD.fire = (t, u, cat) => {
    if (!wide(t)) { lay(1.6, () => bakeryBack(t)); lay(1.15, () => oven(t)); lay(1, () => { floorA(t); bakers(t); cat(); });
      lay(0.62, () => { pencil([[1000, 2300], [1080, 1500]], { w: 30, col: LDC.woodD, pass2: false }); ell(80, 2100, 220, 120, { wash: '#d8ccaa', washA: 1, w: 4, col: L }); });
      lay(1, () => motes(20, [100, 900, 1000, 1500], '#ffd8a0', t, 43995, { sp: -20, vx: 5, sz: 3, a: 0.6, wob: 10 })); scr(() => moodDark(420, 1100, 420, 1300, '#0a0402', 0.5)); }
    else { lay(40, () => skyB(t)); lay(12, () => stPauls(t)); lay(5, () => street(t)); lay(3.2, () => quay(t)); lay(1.6, () => people(t)); lay(1, () => { quayFront(t); cat(); });
      lay(0.6, () => { smoke(100, 1900, t, 4, '#1a0e0a', 0.6, 43996, { sp: 0.8, s0: 80, grow: 160, rise: 500, dx: 100 }); tongue(-40, 2100, 260, 90, t, 9, 1); });
      lay(3, () => motes(50, [-100, 500, 1200, 1700], '#ffb050', t, 43997, { sp: -80, vx: 20, sz: 4, a: 0.85, wob: 20 })); scr(() => moodDark(560, 1000, 600, 1400, '#0a0402', 0.3)); }
    burst(t);
  };
  function fireMap(t) { const k = clamp((t - EV.fr_13 + 0.2) / 1.6), pk = popK(t, SW() + 0.3, 0.3); push(560, 900, pk, -0.02);
    rect(-250, -190, 500, 380, { wash: '#efe2c0', washA: 0.97, w: 3, col: L });
    blob([[-230, 110], [-100, 120], [40, 100], [230, 120], [230, 170], [-230, 170]], { wash: '#8aa8b0', washA: 1, w: 2, col: L }); txt('ТЕМЗА', 120, 150, 20, { col: '#2a4a5a', font: 'Osw' });
    pencil(ellPts(0, 110, 220, 220, 0, 0, 30).filter(p => p[1] <= 110), { w: 4, col: '#7a5a3a' });
    const fp = []; for (let q = 0; q < 24; q++) { const a = q / 24 * 6.283, r = (30 + k * 190) * (0.75 + 0.25 * Math.sin(q * 2.3 + t * 3)); fp.push([60 + Math.cos(a) * r * 1.2, 80 + Math.sin(a) * r * 0.7]); }
    if (k > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-240, -180, 480, 290); ctx.clip(); blob(fp, { wash: '#d8321e', washA: 0.75, w: 2, col: '#8a1a0e' }); ctx.restore(); }
    ell(60, 86, 8, 8, { wash: '#1a0a04', washA: 1, line: false }); txt('ПУДИНГ-ЛЕЙН', 60, 66, 18, { col: '#1a0a04', font: 'Osw' });
    const n = Math.round(13200 * sm(k) / 100) * 100; txt(n.toLocaleString('ru-RU') + ' ДОМОВ', 0, -130, 44, { col: '#a81a0e', font: 'Osw' });
    if (t > EV.fr_houses) txt('+ 87 ЦЕРКВЕЙ', 0, -84, 30, { col: '#3a3022', font: 'Osw' }); pop(); }
  DIR.fire = {
    outfit: 'dutch', light: { side: -1, rim: '#ffb060' }, grade: ['#3a1404', 0.07],
    hud: t => { if (t > EV.fr_lane && !wide(t)) { const k = popK(t, EV.fr_lane, 0.3); push(560, 880, k, 0.03); rect(-230, -60, 460, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('ПУДИНГ-ЛЕЙН · 2.09.1666', 0, -8, 38, { col: '#8a2a1a', font: 'Osw' }); txt('ПЕКАРНЯ ТОМАСА ФАРРИНЕРА', 0, 36, 22, { col: '#3a3022', font: 'Osw' }); pop(); }
      if (wide(t)) fireMap(t); },
    act: () => [[S0.fire, 'talk'], [EV.fr_bake, 'smug'], [EV.fr_lane, 'shock'], [EV.fr_burn, 'scared'], [EV.fr_houses, 'shock']],
    pose: (t, u, b) => { const w = wide(t);
      return Object.assign(b, { x: 300, y: w ? 1860 : GR + 120, s: w ? 0.84 : 0.9, look: w ? [0.6, -0.5] : t > EV.fr_lane ? [0.9, 0.1] : [0.5, -0.1], prop: w ? undefined : 'lantern', propAng: 0,
        hand: w ? [-80, -460] : t > EV.fr_lane ? [80, -480] : [140, -300], tailUp: t > EV.fr_lane, squash: Math.abs(t - EV.fr_lane - 0.3) < 0.1 ? 0.07 : 0 }); },
    cam: () => [[S0.fire, 520, 1080, 0.1], [EV.fr_bake, 480, 1120, 0.16], [EV.fr_lane, 560, 1180, 0.2], [SW() - 0.01, 600, 1200, 0.24], [SW(), 640, 1100, -0.06], [S1.fire, 600, 1140, 0.06]]
  };
  TRANS_IN.fire = { a: 0.04, b: 0.45, fx(k, t, A, B) { const e = sm(k);     // чугунная заслонка печи раскрывается
    scr(() => { ctx.drawImage(e < 0.35 ? A : B, 0, 0); const o = clamp((e - 0.3) / 0.7), h = 960 * (1 - o), cl = clamp(e / 0.3);
      ctx.save(); ctx.fillStyle = '#1e1a18'; ctx.globalAlpha = Math.max(cl, 1 - o > 0 ? 1 : 0) * (o < 1 ? 1 : 0); ctx.fillRect(0, 0, 1080, h * cl + (1 - cl) * 0); ctx.fillRect(0, 1920 - h * cl, 1080, h * cl); ctx.restore();
      if (o > 0 && o < 1) { glow(540, 960, 600 * o + 200, 'rgba(255,150,50,1)', 0.8 * (1 - o)); pencil([[0, h], [1080, h]], { w: 10, col: '#4a4440', pass2: false }); pencil([[0, 1920 - h], [1080, 1920 - h]], { w: 10, col: '#4a4440', pass2: false }); } }); } };
})();
