/* 043 — сцена `tower` (1066 → 1070-е): серое утро над Темзой. Норманны строят Белую башню: леса, лестницы, кран-топчак поднимает блок,
   каменщики с долотами, стража с каплевидными щитами и копьями; вокруг кружат вороны. Слева — саксонский Лондон: мазанки с соломой, дым,
   рынок, свинья, люди смотрят на башню. На «Вильгельм» — въезжает король на коне, в короне, указывает мечом; на «Тауэр» — башня в таймлапсе
   растёт ряд за рядом до зубцов и четырёх башенок, пыль; на «следить» — стражник на зубцах и Том с подзорной трубой смотрят вниз на лондонцев
   (сухой гэг), саксы прячутся. Том в кольчуге, на «строит» бьёт долотом по блоку. Свет — холодное солнце слева, контровой тёплый.
   Переход — пепел оседает и превращается в каменную пыль: стена блоков закрывает кадр и рассыпается. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.tw_will = wtk('s3', 'Вильгельм'); EV.tw_build = wtk('s3', 'Тауэр'); EV.tw_watch = wtk('s3', 'следить'); EV.tw_lond = wtk('s3', 'лондонцами.');
  KEYW.push('Тауэр', 'следить');
  SHAKES.push([EV.tw_build + 0.9, 0.25, 6]);
  const grow = t => 0.32 + 0.68 * sm(clamp((t - EV.tw_build + 0.4) / 0.9));
  const hat = (x, y, w, h, o) => { const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; hatch(pathOf(P), bbOf(P), { gap: o.gap, ang: o.ang, col: o.col, a: o.a }); };

  function sky(t) { vgrad(-400, 1400, ['#6a7a8a', '#a8b4b8', '#e0dcc8'], 1); glow(160, 460, 260, 'rgba(255,244,210,1)', 0.7); ell(160, 460, 60, 60, { wash: '#fff8e0', washA: 1, line: false });
    rays(160, 460, 0.6, 0.8, 1600, '#fff4d0', 0.12, 6, t); fogBank(t, 360, 0.5, 43701, { n: 6, col: '#c8ccc8', sp: 10 }); fogBank(t, 640, 0.35, 43702, { n: 6, col: '#dcdcd0', sp: 14 });
    for (let i = 0; i < 7; i++) { const a = t * (0.6 + i * 0.07) + i * 0.9, x = 720 + Math.cos(a) * (260 + i * 30), y = 560 + Math.sin(a) * 90 - i * 18, fl = Math.sin(t * 14 + i) * 14;   // вороны
      pencil([[x - 26, y - fl], [x, y], [x + 26, y - fl]], { w: 5, col: '#14100c', pass2: false }); ell(x, y + 2, 7, 5, { wash: '#14100c', washA: 1, line: false }); } }
  function far(t) { hills(1180, 30, '#7a8478', 43710); thamesBand(1200, 1300, t, { col: '#6a7a78', colD: '#3a4a48', hl: '#dce4dc' });
    for (let i = 0; i < 3; i++) { const x = (200 + i * 380 + t * 18) % 1400 - 100; push(x, 1260, 0.5); blob([[-90, 0], [90, 0], [70, 28], [-70, 28]], { wash: LDC.woodD, washA: 1, w: 3, col: L }); pencil([[0, 0], [0, -120]], { w: 4, col: L, pass2: false });
      blob([[4, -116], [70, -60], [4, -20]], { wash: i % 2 ? '#c8b896' : '#a8402a', washA: 1, w: 2, col: L }); pop(); }
    for (let i = 0; i < 9; i++) { const x = -80 + i * 150; rect(x, 1150, 60, 40, { wash: '#8a8a78', washA: 1, w: 2, col: L }); poly([[x - 8, 1150], [x + 30, 1124], [x + 68, 1150]], { wash: '#a8946a', washA: 1, w: 2, col: L }); } }
  function hut(x, y, s, t, i) { push(x, y, s); rect(-90, -110, 180, 110, { wash: i % 2 ? '#c8b48a' : '#b8a27a', washA: 1, w: 3, col: L }); hat(-90, -110, 180, 110, { gap: 14, ang: 0.7, col: '#5a4a2a', a: 0.4 });
    pencil([[-90, -60], [90, -60]], { w: 4, col: LDC.woodD, pass2: false }); rect(-20, -64, 40, 64, { wash: '#3a2614', washA: 1, w: 2, col: L }); rect(40, -90, 26, 22, { wash: '#e8b860', washA: 0.9, w: 2, col: L });
    blob([[-120, -100], [0, -200], [120, -100], [96, -86], [-96, -86]], { wash: '#c8a858', washA: 1, w: 3, col: L }); for (let q = 0; q < 6; q++) pencil([[-100 + q * 40, -96], [-60 + q * 24, -170 + q * 6]], { w: 2, col: '#8a6a2a', pass2: false });
    smoke(40, -190, t, 4, '#b8b4a8', 0.4, 43720 + i, { sp: 0.5, s0: 14, grow: 40, rise: 220, dx: 40 }); pop(); }
  function saxons(t) { [[-40, 1440, 0.85], [170, 1460, 0.75], [360, 1430, 0.8], [90, 1330, 0.55], [280, 1320, 0.5]].forEach((h, i) => hut(h[0], h[1], h[2], t, i));
    const hide = clamp((t - EV.tw_watch - 0.3) / 0.4);
    [[60, '#6a5a3a', 'calm'], [170, '#3a5a6a', 'shock'], [260, '#7a3a2a', 'shock'], [420, '#5a6a3a', 'calm']].forEach((p, i) => {
      human(p[0] + (i % 2 ? -1 : 1) * hide * 40, 1500 + hide * 30, 0.5, t, { body: p[1], hair: ['#3a2a1a', '#8a5a2a', '#2a1a10', '#c8a060'][i], beard: i % 2 ? 'long' : undefined, armR: t > EV.tw_build ? 'point' : 'hold', armL: 'hold', prop: i === 3 ? 'axe' : undefined, face: t > EV.tw_watch ? 'shock' : p[2], seed: 43730 + i, look: [0.8, -0.6] }); });
    push(480, 1520, 0.6); ell(0, -40, 56, 34, { wash: '#e8a8a0', washA: 1, w: 3, col: L }); ell(56, -50, 22, 18, { wash: '#e8a8a0', washA: 1, w: 2, col: L }); ell(70, -50, 6, 5, { wash: '#a86060', washA: 1, line: false });
    for (let l = 0; l < 4; l++) pencil([[-34 + l * 20, -12], [-34 + l * 20, 0]], { w: 6, col: L, pass2: false }); pop();
    push(250, 1560, 0.7); rect(-80, -50, 160, 14, { wash: LDC.woodL, washA: 1, w: 3, col: L }); for (let q = 0; q < 5; q++) ell(-60 + q * 30, -60, 13, 10, { wash: ['#c8401a', '#e2b23c', '#6a8a3a', '#c8401a', '#8a5a2a'][q], washA: 1, w: 2, col: L });
    pencil([[-70, -36], [-76, 0]], { w: 5, col: L, pass2: false }); pencil([[70, -36], [76, 0]], { w: 5, col: L, pass2: false }); pop(); }
  function tower(t) { const g = grow(t), H = 640 * g, x = 760, y = 1500;
    push(x, y); rect(-280, -H, 560, H, { wash: '#e6dcc4', washA: 1, w: 4, col: L }); hat(-280, -H, 560, H, { gap: 18, ang: 0.9, col: '#8a7a5a', a: 0.3 });
    for (let r = 1; r < H / 40; r++) pencil([[-280, -r * 40], [280, -r * 40 + 2]], { w: 1.5, col: '#a89a7a', pass2: false });
    [-200, -70, 70, 200].forEach(wx => { [140, 330, 520].forEach(wy => { if (wy + 40 < H) { rect(wx - 22, -wy - 60, 44, 60, { wash: '#2a2420', washA: 1, w: 2, col: L }); ell(wx, -wy - 60, 22, 18, { wash: '#2a2420', washA: 1, line: false }); } }); });
    rect(-60, -110, 120, 110, { wash: '#3a2a1a', washA: 1, w: 3, col: L }); ell(0, -110, 60, 40, { wash: '#3a2a1a', washA: 1, line: false });
    if (g > 0.97) { for (let q = 0; q < 10; q++) rect(-280 + q * 58, -H - 30, 34, 30, { wash: '#e6dcc4', washA: 1, w: 3, col: L });
      [-280, 280].forEach(cx => { rect(cx - 44, -H - 110, 88, 110, { wash: '#ded2b8', washA: 1, w: 3, col: L }); blob([[cx - 52, -H - 110], [cx, -H - 170], [cx + 52, -H - 110]], { wash: '#6a6a72', washA: 1, w: 3, col: L }); });
      human(-120, -H - 30, 0.5, t, { body: '#7a7a80', hat: 'helmet', hatCol: '#8a8a90', armR: t > EV.tw_watch ? 'point' : 'hold', prop: 'spear', armL: 'hold', face: t > EV.tw_watch ? 'angry' : 'calm', seed: 43785, flip: true, look: [-0.9, 0.6] });
      [-200, 120, 200].forEach((wx, q) => pencil([[wx - 16, -H - 40], [wx + 16, -H - 40]], { w: 4, col: L, pass2: false }));
      [-140, 140].forEach(bx => rect(bx - 14, -H, 28, H, { wash: '#d6ccb2', washA: 1, w: 2, col: L }));
      pencil([[-280, -H - 170], [-280, -H - 230]], { w: 3, col: L, pass2: false }); blob([[-278, -H - 230], [-200 + Math.sin(t * 5) * 10, -H - 215], [-278, -H - 196]], { wash: '#c8201e', washA: 1, w: 2, col: L }); }
    // леса и лестницы у верхнего края
    if (g < 0.99) { for (let q = 0; q < 6; q++) { const px = -300 + q * 120; pencil([[px, 0], [px, -H - 80]], { w: 6, col: LDC.woodD, pass2: false }); }
      for (let r = 0; r < 3; r++) pencil([[-310, -H + 40 - r * 120], [310, -H + 40 - r * 120]], { w: 8, col: LDC.wood, pass2: false });
      for (let q = 0; q < 3; q++) human(-200 + q * 170, -H + 40, 0.42, t, { body: ['#8a6a3a', '#6a5a4a', '#7a4a2a'][q], hair: '#3a2a1a', armR: 'up', prop: q === 1 ? 'axe' : 'stick', armL: 'hold', face: 'calm', seed: 43740 + q, walk: 0 });
      for (let q = 0; q < 8; q++) { const r = rng(43750 + q + Math.floor(t * 3)); ell(-260 + r() * 520, -H - r() * 40, 6, 4, { wash: '#e8e0d0', washA: 0.7, line: false }); } }
    pop();
    // кран-топчак справа с блоком
    push(1180, 1500); ell(0, -120, 110, 110, { wash: false, w: 10, col: LDC.woodD }); for (let q = 0; q < 8; q++) { const a = t * 1.4 + q * 0.785; pencil([[0, -120], [Math.cos(a) * 104, -120 + Math.sin(a) * 104]], { w: 4, col: LDC.wood, pass2: false }); }
    human(0, -30, 0.45, t, { body: '#7a5a3a', hair: '#2a1a10', walk: t * 8, armL: 'swing', armR: 'swing', seed: 43760 });
    pencil([[-40, 0], [-160, -560]], { w: 12, col: LDC.woodD, pass2: false }); pencil([[-160, -560], [-420, -620]], { w: 10, col: LDC.woodD, pass2: false });
    const by = -560 + Math.min(1, (t * 0.5) % 1.2) * 0 + 140 + Math.sin(t * 1.4) * 60; pencil([[-420, -620], [-420, by - 60]], { w: 3, col: L, pass2: false });
    rect(-470, by - 60, 100, 60, { wash: '#ded2b8', washA: 1, w: 3, col: L }); pop(); }
  function normans(t) {
    [[560, 0], [980, 1], [1110, 2]].forEach((p, i) => { human(p[0], 1600 + i * 8, 0.62, t, { body: '#7a7a80', bodyD: '#4a4a50', legs: '#3a3a40', hat: 'helmet', hatCol: '#8a8a90', armR: 'hold', prop: 'spear', propAng: 0.05, armL: 'hold', face: t > EV.tw_watch ? 'angry' : 'calm', seed: 43770 + i, flip: i === 0, look: [-0.8, 0] });
      push(p[0] + (i === 0 ? 50 : -50), 1600 + i * 8 - 200, 0.62); blob([[-50, -90], [50, -90], [40, 30], [0, 140], [-40, 30]], { wash: ['#c8201e', '#2a4a8a', '#e2b23c'][i], washA: 1, w: 4, col: L }); ell(0, -20, 12, 12, { wash: LDC.bronzeL, washA: 1, w: 2, col: L }); pop(); });
    // Вильгельм на коне
    const k = sm(clamp((t - EV.tw_will + 0.3) / 0.8)), x = lerp(1500, 860, k), gal = k < 1 ? 1 : 0.2;
    push(x, 1640, 1.1, 0, -1);
    for (let l = 0; l < 4; l++) { const lx = -70 + l * 46, sw = Math.sin(t * 14 * gal + l * 1.6) * 24 * gal; pencil([[lx, -90], [lx + sw, -36], [lx + sw * 1.2, 0]], { w: 11, col: '#1a120c', pass2: false }); }
    blob([[-100, -150], [70, -158], [104, -124], [80, -84], [-90, -80]], { wash: '#e8e0d0', washA: 1, w: 3, col: L });
    blob([[70, -146], [128, -226], [170, -222], [176, -200], [118, -134]], { wash: '#e8e0d0', washA: 1, w: 3, col: L }); blob([[-100, -144], [-150, -110], [-136, -94], [-96, -110]], { wash: '#c8c0b0', washA: 1, line: false });
    blob([[-80, -160], [70, -164], [60, -100], [-70, -96]], { wash: '#a8201e', washA: 0.95, w: 2, col: L }); for (let q = 0; q < 4; q++) ell(-50 + q * 34, -130, 9, 9, { wash: LDC.gold, washA: 1, line: false });
    ell(156, -212, 4, 4, { wash: L, washA: 1, line: false }); pop();
    human(x + 10, 1490, 0.7, t, { body: '#8a8a90', bodyD: '#5a5a60', hair: '#5a3a1a', beard: 'long', hat: 'crown', hatCol: LDC.gold, armR: t > EV.tw_will + 0.2 ? 'point' : 'hold', prop: 'sword', propAng: -0.5, armL: 'hold', face: t > EV.tw_build ? 'grin' : 'calm', seed: 43780, flip: true, look: [-0.6, -0.4] });
 }
  function ground(t) { vgrad(1560, 2400, ['#6a5a44', '#4a3e2e'], 1); lightPool(300, 1720, 500, 90, '#fff0c8', 0.25);
    for (let i = 0; i < 26; i++) { const r = rng(43790 + i); ell(-200 + r() * 1500, 1620 + r() * 300, 14 + r() * 30, 4 + r() * 6, { wash: r() > 0.5 ? '#3a3024' : '#8a7a5e', washA: 0.6, line: false }); }
    // стройматериалы: блоки, бадья с раствором, тачка-носилки, бухта каната, долота
    [[620, 1760], [700, 1760], [660, 1700], [900, 1790]].forEach((p, i) => { rect(p[0] - 40, p[1] - 56, 80, 56, { wash: '#ded2b8', washA: 1, w: 3, col: L }); hat(p[0] - 40, p[1] - 56, 80, 56, { gap: 10, ang: 0.9, col: '#8a7a5a', a: 0.4 }); });
    push(820, 1880, 0.8); blob([[-60, -70], [60, -70], [46, 0], [-46, 0]], { wash: LDC.wood, washA: 1, w: 3, col: L }); ell(0, -70, 60, 14, { wash: '#c8c0b0', washA: 1, w: 2, col: L }); pencil([[20, -70], [70, -150]], { w: 5, col: LDC.woodD, pass2: false }); pop();
    push(1040, 1900, 0.8); rect(-90, -40, 180, 30, { wash: LDC.woodL, washA: 1, w: 3, col: L }); pencil([[-90, -26], [-170, -10]], { w: 6, col: LDC.woodD, pass2: false }); pencil([[90, -26], [170, -10]], { w: 6, col: LDC.woodD, pass2: false }); rect(-50, -70, 60, 34, { wash: '#ded2b8', washA: 1, w: 2, col: L }); pop();
    push(500, 1900, 0.8); for (let q = 0; q < 4; q++) ell(0, -10 - q * 8, 50 - q * 6, 14, { wash: q % 2 ? '#c8a870' : '#a88a50', washA: 1, w: 2, col: L }); pop();
    pencil([[560, 1930], [620, 1910]], { w: 5, col: '#5a5a5a', pass2: false }); pencil([[640, 1940], [700, 1930]], { w: 5, col: '#5a5a5a', pass2: false }); }
  function front(t) { push(1040, 2200, 1.3); rect(-160, -200, 320, 200, { wash: '#d8ccb0', washA: 1, w: 4, col: L }); hat(-160, -200, 320, 200, { gap: 14, ang: 0.9, col: '#7a6a4a', a: 0.4 }); pop();
 }

  WORLD.tower = (t, u, cat) => {
    lay(40, () => sky(t)); lay(14, () => far(t)); lay(7, () => saxons(t)); lay(4, () => tower(t)); lay(2.2, () => normans(t)); lay(1, () => { ground(t); cat(); }); lay(0.6, () => front(t));
    lay(3, () => motes(26, [300, 700, 1200, 1600], '#f0e8d8', t, 43800, { sp: 10, vx: 6, sz: 3, a: 0.5, wob: 12 })); depthFog('#c8ccc4', 0.06);
    scr(() => moodDark(400, 1000, 600, 1400, '#1a1a1e', 0.22));
  };
  DIR.tower = {
    outfit: 'kolchuga', light: { side: -1, rim: '#ffe8b8' }, grade: ['#2a3a4a', 0.05],
    hud: t => { if (t > EV.tw_build + 0.9) { const k = popK(t, EV.tw_build + 0.9, 0.3); push(560, 880, k, -0.03); rect(-240, -60, 480, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('БЕЛАЯ БАШНЯ · 1070-е', 0, -8, 42, { col: '#8a2a1a', font: 'Osw' }); txt('СТРОИТ ВИЛЬГЕЛЬМ I', 0, 36, 24, { col: '#3a3022', font: 'Osw' }); pop(); } },
    act: () => [[S0.tower, 'talk'], [EV.tw_will, 'awe'], [EV.tw_build, 'proud'], [EV.tw_watch, 'suspicious'], [EV.tw_lond, 'sideeye']],
    pose: (t, u, b) => { const hit = t > EV.tw_build - 0.2 && t < EV.tw_build + 0.3, spy = t > EV.tw_watch - 0.1;
      return Object.assign(b, { x: 330, y: GR + 120, s: 0.84, look: spy ? [-0.9, 0.3] : t > EV.tw_will ? [0.8, -0.5] : [0.3, -0.3],
        prop: spy ? 'spyglass' : 'chisel', propAng: spy ? -0.2 : -0.9, hand: spy ? [-160, -400] : hit ? [220, -260] : [150, -300], squash: Math.abs(t - EV.tw_build) < 0.1 ? 0.06 : 0 }); },
    cam: () => [[S0.tower, 620, 1020, 0.06], [EV.tw_will, 680, 1080, 0.1], [EV.tw_build - 0.3, 740, 960, -0.08], [EV.tw_watch, 440, 1060, 0.1], [S1.tower, 420, 1080, 0.14]]
  };
  TRANS_IN.tower = { a: 0.04, b: 0.5, fx(k, t, A, B) {                // стена каменных блоков закрывает кадр и рассыпается
    scr(() => { ctx.drawImage(k < 0.5 ? A : B, 0, 0);
      for (let r = 0; r < 12; r++) for (let c = 0; c < 5; c++) { const id = r * 5 + c, rr = rng(43810 + id), d = rr() * 0.3, x = c * 216 + (r % 2) * 108 - 108, y = r * 160;
        const a = k < 0.5 ? clamp((k - d * 0.5) / 0.3) : 1 - clamp((k - 0.5 - d * 0.6) / 0.25), fall = k > 0.5 ? (k - 0.5) * 1600 * (0.6 + rr()) : 0; if (a <= 0) continue;
        ctx.save(); ctx.globalAlpha = a; ctx.translate(x + 108, y + 80 + fall); ctx.rotate((k > 0.5 ? (rr() - 0.5) * (k - 0.5) * 2 : 0)); ctx.fillStyle = r % 2 ? '#ded2b8' : '#d2c6aa'; ctx.fillRect(-106, -78, 212, 156);
        ctx.strokeStyle = '#16120e'; ctx.lineWidth = 4; ctx.strokeRect(-106, -78, 212, 156); ctx.restore(); } }); } };
})();
