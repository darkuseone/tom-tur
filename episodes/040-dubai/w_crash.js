/* 040 — сцена `crash` (s3): «Но в тридцатые японцы научились выращивать жемчуг — и промысел рухнул.»
   1930-е, жемчужный рынок у залива: купец с весами и подносом жемчуга, вытащенные на берег доу без парусов, ныряльщики без дела сидят в тени,
   пустые корзины, сохнущие сети. Главный свет — жёсткое полуденное солнце сверху, короткие тени, марево.
   На «японцы» — врезка-открытка: японская жемчужная ферма (плоты, корзины, женщины-ныряльщицы, гора Фудзи на горизонте);
   на «выращивать» с неба сыплются одинаковые жемчужины — на весах их гора; на «рухнул» график «ЦЕНА» обрывается вниз, мачта доу падает. */
(() => {
  const L = DBC.ink, GR = 1560;
  EV.cr_jp = wtk('s3', 'японцы'); EV.cr_grow = wtk('s3', 'выращивать'); EV.cr_fall = wtk('s3', 'рухнул.');
  KEYW.push('жемчуг', 'рухнул.');
  const fall = t => sm(clamp((t - EV.cr_fall) / 0.6));
  function sky(t) { vgrad(-900, 1300, ['#7ab0d8', '#d8e8f0', '#f8ecd0'], 1); glow(540, 200, 200, 'rgba(255,250,220,1)', 0.35); ell(540, 200, 60, 60, { wash: '#fffbe8', washA: 1, line: false }); }
  function shore(t) {                                                // залив, вытащенные доу, ныряльщики в тени, барджили
    waterD(1140, t, { col: '#5ab0b8' }); for (let i = 0; i < 6; i++) barjeel(-500 + i * 300, 1150, 200, 120 + (i % 3) * 30, t, { tower: i % 2 === 0 });
    sandGround(1220, t, { seed: 3 }); for (let q = 0; q < 3; q++) { const x = -200 + q * 420; push(x, 1300, 0.7, -0.08 + q * 0.05); blob([[-260, -40], [-200, 20], [220, 20], [300, -70], [250, -50], [-240, -60]], { wash: '#7a5030', washA: 1, w: 2.4, col: L });
      const fk = q === 1 ? fall(t) : 0; push(0, -50, 1, fk * 1.2); pencil([[0, 0], [0, -330]], { w: 8, col: DBC.woodD, pass2: false }); pop(); pop(); }
    for (let q = 0; q < 4; q++) { push(-300 + q * 160, 1300, 1); rect(-80, -140, 160, 10, { wash: '#a8884a', washA: 1, w: 1.4, col: L }); for (const d of [-70, 70]) pencil([[d, -140], [d, 0]], { w: 4, col: '#6a4a2a', pass2: false }); pop();
      human(-300 + q * 160, 1320, 0.6, t, { body: '#f4f0e8', hat: 'turban', hatCol: '#f4f0e8', legs: '#6a4a2a', armR: 'hold', seed: 40250 + q, face: t > EV.cr_fall ? 'shock' : 'calm' }); }
    for (let q = 0; q < 3; q++) { push(700 + q * 200, 1300, 1); for (let s2 = 0; s2 < 5; s2++) pencil([[s2 * 20, 0], [s2 * 22 + 10, -80]], { w: 1, col: '#6a5a3a', pass2: false }); pop(); }
  }
  function market(t) {                                               // ближний план: купец, весы, поднос жемчуга, ковёр, кофейник
    sandGround(GR - 40, t, { col: DBC.sandL, seed: 4 }); push(780, GR + 40, 1); rect(-260, -30, 520, 30, { wash: '#a8282a', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) rect(-250 + q * 64, -26, 40, 22, { wash: q % 2 ? DBC.gold : '#2a4a8a', washA: 1, line: false }); pop();
    human(900, GR + 20, 0.92, t, { body: '#e8e0d0', hat: 'turban', hatCol: '#e8e0d0', beard: 'long', long: 1, legs: '#e8e0d0', armR: 'hold', seed: 40260, face: t > EV.cr_fall ? 'shock' : 'calm', flip: -1 });
    const pile = clamp((t - EV.cr_grow) / 0.8); push(620, GR - 20, 1); pencil([[0, 0], [0, -200]], { w: 6, col: DBC.goldD, pass2: false }); push(0, -200, 1, -0.3 * pile); pencil([[-140, 0], [140, 0]], { w: 5, col: DBC.goldD, pass2: false });
      for (const d of [-1, 1]) { pencil([[d * 140, 0], [d * 120, 60]], { w: 1.4, col: DBC.goldD, pass2: false }); pencil([[d * 140, 0], [d * 160, 60]], { w: 1.4, col: DBC.goldD, pass2: false }); ell(d * 140, 66, 50, 12, { wash: DBC.gold, washA: 1, w: 1.6, col: L }); }
      ell(140, 54, 10, 10, { wash: DBC.pearl, washA: 1, w: 1, col: '#a8a0b0' }); for (let q = 0; q < Math.floor(pile * 18); q++) ell(-140 + (q % 6) * 12 - 30, 54 - Math.floor(q / 6) * 12, 7, 7, { wash: '#f8f4ff', washA: 1, w: 1, col: '#c8c0d8' }); pop(); pop();
    push(240, GR + 160, 1); ell(0, -20, 40, 50, { wash: '#c8a040', washA: 1, w: 2, col: L }); line([[30, -40], [70, -70], [80, -60]], { w: 6, col: '#c8a040', pass2: false }); ell(0, -74, 16, 10, { wash: '#c8a040', washA: 1, w: 1.4, col: L }); pop();
    if (t > EV.cr_grow - 0.1) { const r = rng(40270); for (let i = 0; i < 20; i++) { const k = clamp((t - EV.cr_grow - r() * 0.5) / 0.9); if (k <= 0 || k >= 1) continue; ell(400 + r() * 500, lerp(600, GR - 80, k), 9, 9, { wash: '#f8f4ff', washA: 1, w: 1, col: '#c8c0d8' }); } }
    castShadow(330, GR + 120, 100, 200, 0, 0.35); lightPool(540, GR + 60, 700, 140, 'rgba(255,250,220,1)', 0.25);
  }
  function hud(t) {
    if (t > EV.cr_jp - 0.1 && t < EV.cr_fall) { const k = popK(t, EV.cr_jp - 0.1, 0.3); push(740, 1040, 0.8 * k, 0.04); rect(-230, -170, 460, 340, { wash: '#f4ecd8', washA: 1, w: 4, col: L }); rect(-210, -150, 420, 230, { wash: '#a8d0e8', washA: 1, w: 2, col: L });
      poly([[-60, -40], [20, -140], [100, -40]], { wash: '#8a8aa8', washA: 1, w: 2, col: L }); poly([[-6, -110], [20, -140], [46, -110]], { wash: '#ffffff', washA: 1, line: false }); rect(-210, -20, 420, 100, { wash: '#4a8ab0', washA: 1, line: false });
      for (let q = 0; q < 3; q++) { rect(-180 + q * 130, 10, 100, 20, { wash: DBC.wood, washA: 1, w: 1.4, col: L }); for (let b = 0; b < 3; b++) pencil([[-170 + q * 130 + b * 34, 30], [-170 + q * 130 + b * 34, 70]], { w: 2, col: '#3a3a3a', pass2: false }); }
      txt('ЯПОНИЯ · ЖЕМЧУЖНАЯ ФЕРМА', 0, 130, 28, { col: L, font: 'Osw' }); pop(); }
    if (t > EV.cr_fall - 0.1) { const k = popK(t, EV.cr_fall - 0.1, 0.3), g = clamp((t - EV.cr_fall) / 0.6); push(720, 1060, 0.85 * k, -0.03); rect(-230, -130, 460, 260, { wash: '#f4ecd8', washA: 1, w: 3, col: L }); txt('ЦЕНА ЖЕМЧУГА', 0, -96, 30, { col: L, font: 'Osw' });
      const pts = [[-190, -40], [-120, -60], [-50, -50], [10, -70]]; if (g > 0) pts.push([lerp(10, 80, g), lerp(-70, 90, g)]); if (g > 0.6) pts.push([lerp(80, 190, (g - 0.6) / 0.4), 100]); pencil(pts, { w: 8, col: DBC.red, pass2: false }); pop(); } }
  function front(t) { push(-260, 1000, 1); rect(-150, -900, 300, 2300, { wash: '#c8b088', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) pencil([[-150, -800 + q * 200], [150, -800 + q * 200]], { w: 2, col: '#a8906a', pass2: false }); pop(); }
  function extras(t) {                                              // мальчишка с пустой корзиной, кот на мешках, торговец закрывает лавку, верблюд с поклажей уходит
    human(1180, 1660, 0.6, t, { body: '#e8e0d0', hat: 'cap', hatCol: '#f4f0e8', legs: '#6a4a2a', armR: 'hold', seed: 40280, face: 'calm', flip: -1 }); push(1230, 1600, 0.7); blob([[-30, 0], [-34, -40], [34, -40], [30, 0]], { wash: '#b8944a', washA: 1, w: 1.4, col: L }); pop();
    push(-160, 1700, 1); for (let q = 0; q < 3; q++) blob([[-60 + q * 50, 0], [-56 + q * 50, -50], [-14 + q * 50, -56], [-10 + q * 50, 0]], { wash: '#c8b080', washA: 1, w: 1.4, col: L }); push(0, -70, 0.8); blob([[-30, 0], [-20, -24], [20, -26], [34, -10], [24, 4]], { wash: '#e8a858', washA: 1, w: 1.4, col: L }); pop(); pop();
    human(1000, 1600, 0.7, t, { body: '#4a3a5a', hat: 'turban', hatCol: '#e8e0d0', long: 1, legs: '#e8e0d0', armR: 'up', seed: 40281, face: 'calm', flip: -1 });
    camel(lerp(600, 1600, ((t - S0.crash) * 0.15) % 1), 1700, 0.6, t, { walk: 1 });
  }
  function extras2(t) {                                             // задний план: пустые жемчужные доу на якоре, чайки, рыбак с удочкой
    for (let q = 0; q < 3; q++) dhow(-300 + q * 600, 1180, 0.4, t, { seed: 20 + q, sail: false, crew: 0 });
    for (let q = 0; q < 5; q++) { const x = 100 + q * 200 + Math.sin(t * 0.7 + q) * 40, y = 500 + (q % 2) * 40; pencil([[x - 16, y - Math.sin(t * 8 + q) * 7], [x, y], [x + 16, y - Math.sin(t * 8 + q) * 7]], { w: 3, col: '#3a3a4a', pass2: false }); }
    human(1300, 1250, 0.5, t, { body: '#e8e0d0', hat: 'turban', hatCol: '#e8e0d0', legs: '#6a4a2a', armR: 'hold', prop: 'stick', seed: 40295, face: 'calm', flip: -1 });
  }
  WORLD.crash = (t, u, cat) => { lay(40, () => sky(t)); lay(5, () => shore(t)); lay(1.8, () => extras(t)); lay(4.5, () => extras2(t)); lay(1, () => { market(t); cat(); }); lay(0.62, () => front(t)); lay(2.4, () => motes(14, [-100, 600, 1200, 1600], '#fff8e0', t, 40280, { sp: 1, vx: 3, sz: 3, a: 0.4, wob: 10 })); };
  DIR.crash = {
    outfit: 'moro', light: { side: 1, rim: '#fff8d8' }, grade: ['#3a2a1a', 0.05], hud,
    act: () => [[S0.crash, 'neutral'], [EV.cr_jp, 'suspicious'], [EV.cr_grow, 'shock'], [EV.cr_fall, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, hand: t > EV.cr_fall ? [120, -440] : [180, -300], look: [0.8, -0.2], squash: t > EV.cr_fall && t < EV.cr_fall + 0.3 ? 0.06 : 0, point: t > EV.cr_grow && t < EV.cr_fall }),
    cam: () => [[S0.crash, 560, 1040, 0.04], [EV.cr_jp, 600, 1020, 0.06], [EV.cr_grow, 600, 1120, 0.12, 'x'], [EV.cr_fall, 560, 1020, 0.02, 'x'], [S1.crash, 560, 1020, 0.04]]
  };
  TRANS_IN.crash = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const r = rng(40290); for (let i = 0; i < 60; i++) { const x = lerp(-200, W + 200, (r() + e * 1.5) % 1.3), y = r() * H; ell(x, y, 26 * Math.sin(e * Math.PI) + 4, 26 * Math.sin(e * Math.PI) + 4, { wash: '#f8f4ff', washA: 1, w: 2, col: '#c8c0d8' }); } }); } };
})();
