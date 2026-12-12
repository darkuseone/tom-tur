/* 042 — сцена `fort` (1586, ГЛАВА 1 ВОЛГА). Утро: деревянная крепость на высоком берегу у слияния Самары и Волги, за рекой — Жигули.
   Главный свет — низкое солнце слева (золото), тени вправо. Тын из заострённых брёвен, сторожевая башня с шатром и билом, ворота, рубленая церковь.
   Средний план: стрельцы с бердышами, плотники тешут бревно, двое несут бревно, баба с коромыслом, телега с брёвнами, мальчишка с собакой.
   На «брёвен» Том стучит лапой по свежему бревну (щепа), на «Волгу» показывает на реку — по ней идут струги, на «кочевников» — всадники с пылью на горизонте слева,
   дозорный бьёт в било, Том прикладывает лапу ко лбу. Вход — волжская волна прокатывается справа налево. */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.ft_log = wtk('s1', 'брёвен'); EV.ft_volga = wtk('s1', 'Волгу'); EV.ft_nomad = wtk('s1', 'кочевников');
  KEYW.push('брёвен', 'Волгу', 'кочевников.');
  const nom = t => clamp((t - EV.ft_nomad + 0.35) / 1.4);

  function sky(t) { vgrad(-500, 1150, ['#6a8ab8', '#a8c0d8', '#f4d8a0', '#f0b070'], 1);
    glow(150, 560, 340, 'rgba(255,220,150,1)', 0.5); ell(150, 560, 70, 70, { wash: '#fff2c8', washA: 1, line: false });
    rays(150, 560, 0.35, 1.1, 1300, 'rgba(255,230,170,1)', 0.13, 7, t);
    for (let q = 0; q < 4; q++) { const x = ((q * 330 + t * 14) % 1700) - 300, y = 260 + q * 90; blob([[x - 140, y], [x - 90, y - 46], [x, y - 60], [x + 100, y - 40], [x + 150, y], [x + 60, y + 18], [x - 80, y + 16]], { wash: '#fff4e0', washA: 0.75, w: 1.2, col: '#c8a888' }); }
    for (let q = 0; q < 5; q++) { const x = (q * 170 + t * 40) % 1300 - 100, y = 420 + Math.sin(t * 2 + q) * 20; pencil([[x - 12, y], [x, y - 8], [x + 12, y]], { w: 2.4, col: '#3a2a1a', pass2: false }); } }
  function zhiguli(t) {                                              // Жигули за Волгой: лесистые горбы
    const pts = [[-500, 1100], [-200, 1010], [100, 960], [300, 930], [520, 880], [720, 900], [900, 860], [1120, 900], [1400, 950], [1700, 1020], [1700, 1150], [-500, 1150]];
    shape(pts, { wash: '#6a8a7a', washA: 1, w: 1.8, col: '#3a5a4a' }); const r = rng(42110);
    for (let q = 0; q < 70; q++) { const x = -400 + r() * 2000, top = 900 + Math.abs(x - 900) * 0.08 + 20; const y = top + r() * 150; ell(x, y, 20 + r() * 14, 16 + r() * 10, { wash: ['#4a6a52', '#5a7a5e', '#3e5a48'][q % 3], washA: 0.9, line: false }); }
    shape([[100, 960], [300, 930], [380, 990], [200, 1010]], { wash: '#c8b890', washA: 0.8, w: 1.2, col: '#8a7a5a' });   // скальный выход
    depthFog('#c8d0c8', 0.16); }
  function volga(t) {                                                // Волга с бликами и стругами
    rect(-600, 1060, 2400, 260, { wash: SMC.volga, washA: 1, w: 1.6, col: SMC.volgaD }); vgrad(1060, 1320, ['rgba(160,200,230,0.5)', 'rgba(30,80,120,0)'], 1);
    for (let q = 0; q < 26; q++) { const r = rng(42120 + q), x = -300 + r() * 1800, y = 1080 + r() * 220, w = 30 + r() * 70, ph = Math.sin(t * 3 + q); pencil([[x, y], [x + w, y + ph * 2]], { w: 2, col: '#e8f2f8', a: 0.4 + 0.3 * ph, pass2: false }); }
    for (let q = 0; q < 14; q++) { const x = 60 + q * 22 + Math.sin(t * 4 + q) * 6, y = 1090 + q * 14; pencil([[x - 20, y], [x + 20, y]], { w: 3, col: '#fff0c0', a: 0.7, pass2: false }); }
    const sv = clamp((t - EV.ft_volga + 0.2) / 1.6);
    strug(lerp(1180, 820, sv) + t * 6, 1140, 0.34, t, { flip: -1, sail: true, sailCol: '#efe4c8', mark: 'krest', crew: 3 });
    strug(lerp(-160, 180, sv) + t * 10, 1150, 0.4, t, { sail: true, sailCol: '#e8d8b8', crew: 4 });
    strug(560 + t * 4, 1100, 0.24, t, { sail: false, crew: 2 }); }
  function nomads(t) {                                               // всадники на горизонте слева (лево-бережная степь)
    const k = nom(t); if (k <= 0) return;
    for (let q = 0; q < 7; q++) { const x = lerp(-420, -40, k) + q * 64 - (q % 2) * 20, y = 1050 + (q % 3) * 8; ctx.save(); ctx.globalAlpha = clamp(k * 2); smHorse(x, y, 0.2, t, { col: '#2a1e16', walk: t * 14 + q, gallop: true, rider: '#3a2a20', riderHat: '#5a3a1a', spear: q % 2 === 0 }); ctx.restore();
      ell(x - 60, y - 10, 40 + k * 30, 16 + k * 10, { wash: '#d8c098', washA: 0.5 * k, line: false }); }
    smoke(-140 + k * 200, 1030, t, 6, '#d8c098', 0.45 * k, 42130, { sp: 0.6, s0: 40, grow: 90, rise: 40, dx: -60 }); }
  function bank(t) {                                                 // высокий берег под крепостью и склон к реке
    shape([[-600, 1180], [-100, 1170], [300, 1210], [560, 1180], [780, 1150], [1100, 1140], [1700, 1150], [1700, 1400], [-600, 1400]], { wash: '#8a7a4a', washA: 1, w: 2, col: L });
    shape([[480, 1186], [1700, 1146], [1700, 1260], [480, 1300]], { wash: '#a89058', washA: 0.8, line: false }); const r = rng(42140);
    for (let q = 0; q < 40; q++) { const x = -500 + r() * 2100, y = 1190 + r() * 180; pencil([[x, y], [x + 4, y - 12 - r() * 10]], { w: 1.6, col: '#5a6a2a', pass2: false }); }
    hatch(pathOf([[480, 1200], [1700, 1160], [1700, 1300], [480, 1330]]), { x: 480, y: 1160, w: 1220, h: 170 }, { ang: -0.6, gap: 14, w: 1.2, col: '#6a5a32', a: 0.35 }); }
  function fortress(t) {                                             // крепость: тын, башни, церковь, избы
    const B = 1190;
    for (let q = 0; q < 3; q++) smoke(780 + q * 150, 940 - q * 20, t, 5, '#d8d0c8', 0.35, 42150 + q, { sp: 0.18, s0: 14, grow: 60, rise: 260, dx: 40 });
    for (let q = 0; q < 4; q++) { const x = 720 + q * 140; poly([[x, B - 200], [x + 60, B - 270], [x + 120, B - 200]], { wash: '#6a4a2a', washA: 1, w: 1.8, col: L }); rect(x + 8, B - 200, 104, 60, { wash: '#8a6038', washA: 1, w: 1.4, col: L }); }
    push(960, B - 150, 1); rect(-50, -230, 100, 230, { wash: '#9a6a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 9; q++) pencil([[-50, -220 + q * 26], [50, -220 + q * 26]], { w: 1.2, col: '#5a3a1a', pass2: false });
    poly([[-60, -230], [0, -330], [60, -230]], { wash: '#6a4a2a', washA: 1, w: 1.8, col: L }); blob([[-26, -330], [-30, -370], [0, -410], [30, -370], [26, -330]], { wash: '#8a9aa8', washA: 1, w: 1.8, col: L });
    pencil([[0, -410], [0, -460]], { w: 4, col: L, pass2: false }); pencil([[-14, -446], [14, -446]], { w: 4, col: L, pass2: false }); pop();
    for (let x = 520; x < 1400; x += 22) { const h = 150 + ((x * 7) % 11) * 2; rect(x, B - h, 22, h + 10, { wash: (x / 22) % 2 ? '#8a5e34' : '#7a5230', washA: 1, w: 1.2, col: '#3a2410' }); poly([[x, B - h], [x + 11, B - h - 22], [x + 22, B - h]], { wash: '#9a6e40', washA: 1, w: 1, col: '#3a2410' }); }
    rect(520, B - 70, 880, 10, { wash: '#5a3a1a', washA: 1, line: false });
    push(640, B, 1); rect(-80, -420, 160, 430, { wash: '#8a5a32', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 16; q++) pencil([[-80, -410 + q * 27], [80, -410 + q * 27]], { w: 1.4, col: '#4a2a12', pass2: false });
    rect(-100, -470, 200, 60, { wash: '#7a4e2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) rect(-86 + q * 48, -456, 24, 30, { wash: '#2a1a0e', washA: 1, w: 1, col: L });
    poly([[-110, -470], [0, -640], [110, -470]], { wash: '#5e3e22', washA: 1, w: 2.2, col: L }); hatch(pathOf([[-110, -470], [0, -640], [110, -470]]), { x: -110, y: -640, w: 220, h: 170 }, { ang: 1.2, gap: 12, w: 1.2, col: '#3a2410', a: 0.5 });
    pencil([[0, -640], [0, -690]], { w: 4, col: L, pass2: false }); poly([[0, -690], [40, -676], [0, -662]], { wash: SMC.red, washA: 1, w: 1.4, col: L });
    const hit = t > EV.ft_nomad ? Math.abs(Math.sin((t - EV.ft_nomad) * 14)) : 0;
    human(-30, -416, 0.42, t, { body: '#7a2a22', hat: 'helmet', armR: t > EV.ft_nomad ? 'up' : 'hips', prop: 'stick', propAng: -0.6 - hit * 0.8, seed: 42160, face: t > EV.ft_nomad ? 'shock' : 'calm', flip: -1 });
    rect(40, -500, 46, 70, { wash: '#a07848', washA: 1, w: 1.6, col: L, rot: 0.1 }); pop();
    push(1120, B, 1); rect(-110, -300, 220, 310, { wash: '#8a5a32', washA: 1, w: 2.4, col: L }); rect(-60, -170, 120, 170, { wash: '#3a2410', washA: 1, w: 2, col: L });
    poly([[-130, -300], [0, -420], [130, -300]], { wash: '#5e3e22', washA: 1, w: 2, col: L }); pencil([[-60, -170], [0, -200], [60, -170]], { w: 3, col: L, pass2: false });
    ell(0, -250, 22, 26, { wash: '#d8c8a0', washA: 1, w: 1.6, col: L }); txt('✝', 0, -242, 26, { col: L, font: 'Osw' }); pop();
    lightPool(640, B + 10, 200, 26, 'rgba(255,220,150,1)', 0.22); }
  function midGround(t) {                                            // берег среднего плана: стрельцы, плотники, телега, коромысло
    shape([[-700, 1330], [200, 1300], [700, 1320], [1700, 1300], [1700, 1700], [-700, 1700]], { wash: '#9a8a52', washA: 1, w: 2, col: L });
    const r = rng(42170); for (let q = 0; q < 50; q++) { const x = -600 + r() * 2300, y = 1320 + r() * 300; pencil([[x, y], [x - 4, y - 14], [x + 3, y - 20]], { w: 1.6, col: '#5e6a2c', pass2: false }); }
    for (let q = 0; q < 8; q++) ell(-400 + r() * 2000, 1360 + r() * 240, 14 + r() * 10, 6, { wash: '#7a6a50', washA: 1, w: 1, col: L });
    human(1060, 1420, 0.74, t, { body: '#8a2a22', bodyD: '#4a1210', hat: 'fur', hatCol: '#8a2a22', boots: '#3a1a0a', legs: '#5a3a28', armR: 'hold', prop: 'spear', propAng: -0.15, beard: 'long', seed: 42171, face: 'calm', flip: -1, long: 1 });
    human(1200, 1426, 0.74, t, { body: '#2a5a3a', bodyD: '#123020', hat: 'fur', hatCol: '#2a5a3a', boots: '#3a1a0a', legs: '#5a3a28', armR: 'hold', prop: 'spear', propAng: 0.1, beard: 'long', seed: 42172, face: t > EV.ft_nomad ? 'shock' : 'calm', flip: -1, long: 1, look: t > EV.ft_nomad ? -1 : 0 });
    const cw = (t * 70) % 1600 - 300;                               // двое несут бревно
    push(cw, 1450, 0.78); for (const [dx, sd] of [[-130, 42173], [130, 42174]]) human(dx, 0, 1, t, { body: '#d8c8a0', bodyD: '#8a7a5a', hat: 'cap', hatCol: '#6a4a2a', legs: '#5a4a3a', armL: 'up', armR: 'up', seed: sd, face: 'calm', beard: 'long' });
    rect(-260, -430, 520, 36, { wash: '#a0703c', washA: 1, w: 2, col: L, rot: 0.03 }); ell(-260, -412, 18, 18, { wash: '#e0b880', washA: 1, w: 1.6, col: L }); pop();
    const sw = Math.sin(t * 9);                                     // плотник тешет бревно
    push(500, 1440, 0.78); rect(-160, -60, 320, 50, { wash: '#a0703c', washA: 1, w: 2, col: L }); for (const d of [-130, 130]) poly([[d - 30, 0], [d, -60], [d + 30, 0]], { wash: '#6a4a2a', washA: 1, w: 1.6, col: L });
    human(-40, 0, 1, t, { body: '#e8dcc0', bodyD: '#a09070', hat: 'cap', hatCol: '#3a2a1a', legs: '#4a3a2a', armR: 'up', prop: 'axe', propAng: -0.4 + sw * 0.6, seed: 42175, face: 'angry', beard: 'long' });
    if (sw > 0.85) for (let q = 0; q < 4; q++) ell(40 + q * 16, -90 - q * 12, 8, 5, { wash: '#f0d8a8', washA: 1, w: 1, col: L, rot: q }); pop();
    push(-140, 1430, 0.76); smHorse(0, 0, 1, t, { col: '#7a4a28', walk: 0, cart: true });     // телега с брёвнами у ворот
    rect(-430, -150, 240, 70, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (const d of [-400, -220]) ell(d, -50, 44, 44, { wash: '#5a3a1a', washA: 1, w: 2, col: L });
    for (let q = 0; q < 3; q++) rect(-450, -190 - q * 26, 280, 26, { wash: '#a0703c', washA: 1, w: 1.4, col: L }); pop();
    human(820, 1470, 0.72, t, { body: '#a83a3a', hat: 'scarf', hatCol: '#e8c040', legs: '#6a3a2a', armL: 'up', armR: 'up', seed: 42176, face: 'smile', flip: -1, long: 1 });   // баба с коромыслом
    push(820, 1470, 0.72); pencil([[-150, -440], [0, -460], [150, -440]], { w: 8, col: '#6a4a2a', pass2: false }); for (const d of [-150, 150]) { pencil([[d, -440], [d, -340]], { w: 2, col: L, pass2: false }); rect(d - 34, -340, 68, 70, { wash: '#8a6a4a', washA: 1, w: 1.6, col: L }); } pop();
    human(260, 1500, 0.56, t, { body: '#d8c088', hat: 'cap', hatCol: '#5a3a1a', legs: '#5a4a3a', armR: 'point', seed: 42177, face: 'grin' });
    push(340 + Math.sin(t * 6) * 8, 1500, 0.5); blob([[-60, -10], [-50, -60], [40, -66], [70, -50], [90, -80], [110, -60], [80, -30], [60, -10]], { wash: '#c8a070', washA: 1, w: 2, col: L }); for (const d of [-40, 40]) pencil([[d, -14], [d, 30]], { w: 8, col: '#a07850', pass2: false }); pop();
    castShadow(1060, 1420, 60, 160, 0.5, 0.25); castShadow(1200, 1426, 60, 160, 0.5, 0.25); }
  function near(t) {                                                 // площадка Тома: груда брёвен, козлы, пень с топором, бочка, котёл
    shape([[-700, GR - 70], [300, GR - 90], [1700, GR - 60], [1700, 2400], [-700, 2400]], { wash: '#8a7a42', washA: 1, w: 2, col: L });
    const r = rng(42180); for (let q = 0; q < 60; q++) { const x = -600 + r() * 2300, y = GR - 60 + r() * 500; pencil([[x, y], [x - 6, y - 18], [x + 4, y - 28]], { w: 2, col: ['#5a6a28', '#6a7a32', '#4a5a20'][q % 3], pass2: false }); }
    for (let q = 0; q < 14; q++) ell(-200 + r() * 1400, GR + r() * 300, 10 + r() * 8, 4 + r() * 3, { wash: '#f0d8a8', washA: 0.9, w: 0.8, col: '#8a6a3a', rot: r() * 3 });   // щепа
    const knock = popK(t, EV.ft_log, 0.3);
    push(560, GR + 60, 1); for (let q = 0; q < 4; q++) { const y = -q * 48, w = 520 - q * 60; rect(-w / 2, y - 48, w, 48, { wash: q % 2 ? '#a0703c' : '#94663a', washA: 1, w: 2, col: L }); ell(w / 2, y - 24, 26, 24, { wash: '#e8c48a', washA: 1, w: 1.8, col: L }); pencil(ellPts(w / 2, y - 24, 14, 12, 0, 0, 20), { w: 1.2, col: '#a07040', pass2: false, gap: false }); }
    if (knock > 0 && t < EV.ft_log + 0.6) for (let q = 0; q < 6; q++) { const a = -1.2 - q * 0.3, d = 40 + (t - EV.ft_log) * 300; ell(-100 + Math.cos(a) * d, -150 + Math.sin(a) * d, 10, 5, { wash: '#f0d8a8', washA: 1, w: 1, col: L, rot: a }); }
    pop();
    push(980, GR + 40, 1); rect(-60, -110, 120, 110, { wash: '#8a6038', washA: 1, w: 2, col: L }); ell(0, -110, 60, 18, { wash: '#d8b078', washA: 1, w: 2, col: L }); pencil(ellPts(0, -110, 30, 9, 0, 0, 20), { w: 1.2, col: '#a07040', pass2: false });
    pencil([[0, -120], [70, -260]], { w: 8, col: '#6a4a2a', pass2: false }); poly([[-14, -130], [30, -150], [20, -100], [-10, -106]], { wash: '#9aa0a8', washA: 1, w: 1.6, col: L }); pop();
    push(-60, GR + 30, 1); rect(-60, -140, 120, 140, { wash: '#7a5230', washA: 1, w: 2, col: L }); for (const d of [-110, -40]) pencil([[-62, d], [62, d]], { w: 5, col: '#3a3a3a', pass2: false }); ell(0, -140, 60, 16, { wash: '#5a3a1a', washA: 1, w: 1.8, col: L }); pop();
    push(170, GR + 80, 1); for (const d of [-50, 50]) pencil([[0, -180], [d, 0]], { w: 6, col: '#3a2a1a', pass2: false }); pencil([[-40, -180], [40, -180]], { w: 4, col: '#3a2a1a', pass2: false });
    blob([[-44, -120], [-40, -60], [40, -60], [44, -120]], { wash: '#2a2a2a', washA: 1, w: 2, col: L }); smoke(0, -130, t, 4, '#e8e0d0', 0.4, 42181, { sp: 0.4, s0: 10, grow: 40, rise: 160 });
    glow(0, -20, 60, 'rgba(255,160,80,1)', 0.35 + Math.sin(t * 13) * 0.08); for (let q = 0; q < 4; q++) poly([[-30 + q * 20, -10], [-20 + q * 20, -50 - Math.sin(t * 15 + q) * 14], [-10 + q * 20, -10]], { wash: '#ffb040', washA: 0.9, line: false }); pop();
    lightPool(400, GR + 90, 520, 70, 'rgba(255,214,140,1)', 0.25); castShadow(560, GR + 60, 400, 160, 0.45, 0.25); }
  function front(t) {                                                // заострённые колья и высокая трава у края кадра
    for (let q = 0; q < 5; q++) { const x = -160 + q * 58, h = 640 + (q % 2) * 80; push(x, 2000, 1, -0.32 + q * 0.04); rect(-22, -h, 44, h, { wash: '#6a4424', washA: 1, w: 2.4, col: L }); poly([[-22, -h], [0, -h - 70], [22, -h]], { wash: '#c09060', washA: 1, w: 2, col: L }); pop(); }
    for (let q = 0; q < 18; q++) { const x = 760 + q * 26, sw = Math.sin(t * 2 + q) * 10; pencil([[x, 2000], [x + sw * 0.5, 1820], [x + sw, 1700 + (q % 3) * 30]], { w: 5, col: ['#4a5a1e', '#5a6a28'][q % 2], pass2: false }); }
    motes(20, [-100, 300, 1180, 1700], '#fff2c8', t, 42190, { sp: 10, vx: 8, sz: 3, a: 0.5, wob: 14 }); }

  WORLD.fort = (t, u, cat) => {
    lay(40, () => sky(t)); lay(20, () => zhiguli(t)); lay(14, () => nomads(t)); lay(12, () => volga(t)); lay(7, () => { bank(t); fortress(t); });
    lay(3, () => midGround(t)); lay(1, () => { near(t); cat(); }); lay(0.62, () => front(t)); depthFog('#f0d8a8', 0.04);
  };
  DIR.fort = {
    outfit: 'kolchuga', light: { side: -1, rim: '#ffcf7a' }, grade: ['#f0b060', 0.06],
    hud: t => { if (t > EV.ft_nomad + 0.1 && t < S1.fort) { const k = popK(t, EV.ft_nomad + 0.1, 0.3); push(300, 860, k, -0.04); rect(-190, -46, 380, 92, { wash: SMC.paper, washA: 0.95, w: 2.4, col: L }); txt('НОГАЙСКИЕ НАБЕГИ', 0, 10, 40, { col: SMC.bordo, font: 'Osw' }); pop(); } },
    act: () => [[S0.fort, 'proud'], [EV.ft_log, 'grin'], [EV.ft_volga, 'talk'], [EV.ft_nomad, 'suspicious']],
    pose: (t, u, b) => { const w = clamp((t - S0.fort) / 0.9);
      return Object.assign(b, { x: lerp(120, 330, sm(w)), y: GR + 130, s: 0.88, walk: w < 1 ? t * 9 : 0, look: t > EV.ft_nomad ? [-0.9, -0.4] : t > EV.ft_volga ? [-0.6, -0.2] : [0.6, -0.1],
        hand: t > EV.ft_log - 0.05 && t < EV.ft_volga - 0.1 ? [190, -230] : t > EV.ft_nomad ? [-40, -470] : undefined, point: t > EV.ft_volga && t < EV.ft_nomad, squash: Math.abs(t - EV.ft_log) < 0.1 ? 0.05 : 0, flip: t > EV.ft_volga ? -1 : 1 }); },
    cam: () => [[S0.fort, 600, 980, -0.06], [EV.ft_log, 540, 1000, 0.06], [EV.ft_volga, 480, 960, -0.02], [EV.ft_nomad, 340, 940, 0.08], [S1.fort, 280, 930, 0.16]]
  };
  TRANS_IN.fort = { a: 0.2, b: 0.4, fx(k, t, A, B) { const e = sm(k), xw = lerp(1500, -500, e);  // волжская волна справа налево
    scr(() => { ctx.drawImage(A, 0, 0); const crest = y => xw + Math.sin(y * 0.008 + t * 7) * 70 + Math.pow((y - 960) / 960, 2) * 260;
      ctx.save(); ctx.beginPath(); ctx.moveTo(crest(0), 0); for (let y = 0; y <= 1920; y += 40) ctx.lineTo(crest(y), y); ctx.lineTo(2000, 1920); ctx.lineTo(2000, 0); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.beginPath(); for (let y = 0; y <= 1920; y += 40) ctx.lineTo(crest(y) + 40, y); for (let y = 1920; y >= 0; y -= 40) ctx.lineTo(crest(y) + 220, y); ctx.closePath(); ctx.fillStyle = 'rgba(46,106,150,0.85)'; ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(240,248,255,0.95)'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); for (let y = 0; y <= 1920; y += 40) ctx.lineTo(crest(y) + 30, y); ctx.stroke();
      ctx.fillStyle = 'rgba(240,248,255,0.8)'; const r = rng(42199); for (let q = 0; q < 40; q++) { const y = r() * 1920; ctx.beginPath(); ctx.arc(crest(y) - r() * 120, y, 6 + r() * 14, 0, 6.283); ctx.fill(); } ctx.restore(); }); } };
})();
