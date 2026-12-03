/* 040 — сцена `clan` (s1): «В восемьсот тридцать третьем тут поселились Мактумы — и правят до сих пор.»
   1833, мыс Шиндага у устья залива: хижины-«ариш» из пальмовых листьев, лодки на берегу, рыбаки с сетями, козы, верблюды, женщины у колодца,
   дым очагов; к берегу подходят лодки рода Мактум с людьми и скарбом. Главный свет — утреннее солнце над заливом справа, бирюзовые блики.
   На «поселились» лодки утыкаются в песок, люди сходят на берег; на «Мактумы» — плашка «РОД АЛЬ МАКТУМ»; на «правят» — шкала
   «1833 ━━━━ 2026 = 193 ГОДА», Том ставит шест-опору новой хижины. */
(() => {
  const L = DBC.ink, GR = 1560, SUN = [940, 520];
  EV.cl_land = wtk('s1', 'поселились'); EV.cl_name = wtk('s1', 'Мактумы'); EV.cl_rule = wtk('s1', 'правят');
  KEYW.push('Мактумы', 'пор.');
  const land = t => sm(clamp((t - EV.cl_land + 0.8) / 1.2));
  function sky(t) { vgrad(-900, 1300, ['#4a8ad0', '#a8d0e8', '#f8e8c8'], 1); glow(SUN[0], SUN[1], 200, 'rgba(255,240,200,1)', 0.35); ell(SUN[0], SUN[1], 52, 52, { wash: '#fffbe8', washA: 1, line: false });
    for (let i = 0; i < 5; i++) { const x = 160 + i * 150 + Math.sin(t * 0.7 + i) * 40, y = 440 + (i % 2) * 40; pencil([[x - 16, y - Math.sin(t * 8 + i) * 7], [x, y], [x + 16, y - Math.sin(t * 8 + i) * 7]], { w: 3, col: '#3a3a4a', pass2: false }); } }
  function far(t) { waterD(1120, t); blob([[-900, 1140], [-300, 1110], [300, 1130], [800, 1120], [1600, 1135], [1900, 1150], [1900, 1180], [-900, 1180]], { wash: DBC.sandL, washA: 1, w: 1.4, col: L }); for (let i = 0; i < 6; i++) palmD(-300 + i * 340, 1150, 200, t, i); depthFog('#e8f0f4', 0.08); }
  function village(t) {                                              // хижины-ариш, лодки, рыбаки, верблюды, козы
    sandGround(1240, t, { col: DBC.sand, seed: 1 });
    for (let h = 0; h < 5; h++) { const x = -420 + h * 260 + (h > 2 ? 200 : 0); push(x, 1300, 0.9); rect(-90, -150, 180, 150, { wash: '#c8a868', washA: 1, w: 2, col: L }); for (let q = 0; q < 9; q++) pencil([[-86 + q * 20, -146], [-86 + q * 20, -4]], { w: 1.4, col: '#8a6a3a', pass2: false });
      poly([[-110, -150], [0, -230], [110, -150]], { wash: '#a8884a', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) pencil([[-100 + q * 26, -152], [-6 + q * 2, -224]], { w: 1, col: '#7a5a2a', pass2: false }); rect(-26, -90, 52, 90, { wash: '#3a2a1a', washA: 1, w: 1.2, col: L });
      const ph = (t * 0.4 + h * 0.3) % 1; ell(60 + ph * 40, -250 - ph * 120, 14 + ph * 20, 10 + ph * 14, { wash: '#d8d0c8', washA: 0.5 * (1 - ph), line: false }); pop(); }
    for (let q = 0; q < 3; q++) { push(-200 + q * 300, 1360, 0.6); blob([[-200, -20], [200, -20], [170, 20], [-170, 20]], { wash: DBC.wood, washA: 1, w: 2, col: L, rot: 0.08 * (q - 1) }); pop(); }
    camel(980, 1320, 0.6, t, { flip: -1 }); camel(1140, 1340, 0.55, t, {});
    for (let q = 0; q < 4; q++) { const hop = Math.abs(Math.sin(t * 3 + q)) * 4; push(-60 + q * 70, 1360 - hop, 0.7, 0, q % 2 ? -1 : 1); blob([[-30, 0], [-26, -30], [20, -34], [34, -16], [24, 0]], { wash: q % 2 ? '#f4f0e8' : '#3a2a1a', washA: 1, w: 1.4, col: L }); ell(36, -38, 12, 10, { wash: q % 2 ? '#f4f0e8' : '#3a2a1a', washA: 1, w: 1.2, col: L }); for (const lx of [-20, 20]) pencil([[lx, 0], [lx, 18]], { w: 3, col: '#3a2a1a', pass2: false }); pop(); }
    const P = [[100, '#f4f0e8', 'hold', 'stick'], [300, '#3a3a5a', 'hold'], [560, '#f4f0e8', 'up'], [760, '#6a4a3a', 'hold', 'oar']];
    P.forEach(([x, c, a, pr], i) => human(x, 1340, 0.62, t, { body: c, hat: i % 2 ? 'scarf' : 'turban', hatCol: i % 2 ? '#1a1a1a' : '#f4f0e8', long: 1, legs: '#6a4a2a', armR: a, prop: pr, seed: 40100 + i, face: 'calm', flip: x > 500 ? -1 : 1 }));
  }
  function beach(t) {                                                // ближний берег: прибывающие лодки, сети, корзины с рыбой, Том с шестом
    sandGround(GR - 40, t, { col: DBC.sandL, seed: 2 }); waterD(GR + 260, t);
    const lk = land(t); for (let b = 0; b < 2; b++) { const x = lerp(1600 + b * 200, 760 + b * 330, lk); push(x, GR + 230, 0.85, 0, -1); dhow(0, 0, 0.9, t, { seed: 5 + b, sail: b === 0, crew: 2 }); pop(); }
    if (lk > 0.9) for (let q = 0; q < 4; q++) human(700 + q * 110, GR + 120 + (q % 2) * 30, 0.8, t, { body: ['#f4f0e8', '#e8e0d0', '#3a3a5a', '#f4f0e8'][q], hat: q === 2 ? 'scarf' : 'turban', hatCol: q === 2 ? '#1a1a1a' : '#f4f0e8', long: 1, legs: '#6a4a2a', armR: q === 0 ? 'wave' : 'hold', prop: q === 1 ? 'scroll' : undefined, seed: 40110 + q, walk: t * 5, face: 'smile', flip: -1 });
    push(-260, GR + 120, 1); for (let q = 0; q < 6; q++) pencil([[q * 30, 0], [q * 34 + 20, -100]], { w: 1.2, col: '#6a5a3a', pass2: false }); for (let q = 0; q < 4; q++) pencil([[0, -q * 24], [180, -q * 24 - 10]], { w: 1.2, col: '#6a5a3a', pass2: false }); pop();
    for (let q = 0; q < 2; q++) { push(40 + q * 120, GR + 160, 1); blob([[-46, 0], [-50, -60], [-30, -80], [30, -80], [50, -60], [46, 0]], { wash: '#b8944a', washA: 1, w: 1.6, col: L }); for (let f = 0; f < 3; f++) push(-20 + f * 20, -86, 0.5), blob([[-30, 0], [-10, -12], [20, -8], [30, 0], [20, 6]], { wash: '#a8c0c8', washA: 1, w: 1, col: L }), pop(); pop(); }
    castShadow(330, GR + 120, 100, 500, -0.4, 0.3); lightPool(700, GR + 60, 800, 140, 'rgba(255,240,200,1)', 0.22);
  }
  function hud(t) {
    if (t > EV.cl_name - 0.1 && t < EV.cl_rule) { const k = popK(t, EV.cl_name - 0.1, 0.3); push(470, 730, 0.85 * k, -0.03); rect(-220, -50, 440, 100, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: DBC.gold }); txt('РОД АЛЬ МАКТУМ', 0, 6, 44, { col: DBC.gold, font: 'Osw' }); pop(); }
    if (t > EV.cl_rule - 0.1) { const k = popK(t, EV.cl_rule - 0.1, 0.3), g = clamp((t - EV.cl_rule) / 0.8); push(470, 730, 0.85 * k, 0); rect(-320, -70, 640, 140, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: DBC.gold }); txt('1833', -250, -20, 34, { col: '#f4e8d0', font: 'Osw' }); txt('2026', 250, -20, 34, { col: '#f4e8d0', font: 'Osw' });
      pencil([[-200, -20], [lerp(-200, 200, g), -20]], { w: 10, col: DBC.gold, pass2: false }); txt('= 193 ГОДА', 0, 40, 40, { col: DBC.gold, font: 'Osw' }); pop(); } }
  function front(t) { palmD(-260, 2150, 1300, t, 3); push(1330, 2100, 1); for (let q = 0; q < 8; q++) line([[0, 0], [Math.cos(-1.2 - q * 0.12) * 420, Math.sin(-1.2 - q * 0.12) * 900]], { w: 12, col: '#3a6a3a', pass2: false }); pop(); }
  function extras(t) {                                              // женщина у колодца с кувшином, ребёнок с козлёнком, сушка рыбы, дым очага
    push(1080, 1640, 1); ell(0, -10, 70, 22, { wash: '#a8946a', washA: 1, w: 2, col: L }); rect(-60, -70, 120, 60, { wash: '#c8b088', washA: 1, w: 2, col: L }); pencil([[-50, -70], [-50, -180], [50, -180], [50, -70]], { w: 6, col: DBC.woodD, pass2: false }); pop();
    human(1220, 1660, 0.8, t, { body: '#1a1a1a', hat: 'scarf', hatCol: '#1a1a1a', long: 1, legs: '#1a1a1a', armR: 'up', seed: 40140, face: 'calm', flip: -1 }); push(1250, 1380, 0.8); blob([[-20, 0], [-24, -40], [-10, -56], [10, -56], [24, -40], [20, 0]], { wash: '#c86a3a', washA: 1, w: 1.4, col: L }); pop();
    human(-120, 1700, 0.55, t, { body: '#f4f0e8', legs: '#6a4a2a', armR: 'wave', seed: 40141, face: 'grin' });
    push(-380, 1600, 1); pencil([[-60, 0], [-60, -160]], { w: 5, col: DBC.woodD, pass2: false }); pencil([[60, 0], [60, -160]], { w: 5, col: DBC.woodD, pass2: false }); pencil([[-60, -150], [60, -150]], { w: 3, col: '#6a5a3a', pass2: false }); for (let q = 0; q < 5; q++) { push(-48 + q * 24, -140, 0.4, Math.PI / 2); blob([[-30, 0], [-10, -12], [20, -8], [30, 0], [20, 6]], { wash: '#a8b0b0', washA: 1, w: 1, col: L }); pop(); } pop();
  }
  WORLD.clan = (t, u, cat) => { lay(40, () => sky(t)); lay(16, () => far(t)); lay(4, () => village(t)); lay(1.8, () => extras(t)); lay(1, () => { beach(t); cat(); }); lay(0.62, () => front(t)); lay(2.4, () => motes(16, [-100, 600, 1200, 1600], '#f8f0d8', t, 40120, { sp: 2, vx: 4, sz: 3, a: 0.5, wob: 10 })); };
  DIR.clan = {
    outfit: 'moro', light: { side: 1, rim: '#fff0c8' }, grade: ['#2a2a1a', 0.05], hud,
    act: () => [[S0.clan, 'talk'], [EV.cl_land, 'awe'], [EV.cl_name, 'proud'], [EV.cl_rule, 'smug']],
    pose: (t, u, b) => Object.assign(b, { x: 320, y: GR + 120, s: 1.0, prop: 'trowel', hand: t > EV.cl_rule ? [200, -380] : [180, -300], look: t > EV.cl_land ? [0.9, -0.1] : [0.5, -0.5], point: t > EV.cl_land && t < EV.cl_name }),
    cam: () => [[S0.clan, 560, 1140, -0.04], [EV.cl_land, 640, 1180, 0.0, 'x'], [EV.cl_name, 600, 1160, 0.02], [EV.cl_rule, 560, 1120, -0.02], [S1.clan, 560, 1120, 0.0]]
  };
  TRANS_IN.clan = { a: 0.1, b: 0.35, fx(k, t, A, B) { const e = sm(k); drawBuf(B); scr(() => { const r = rng(40130); for (let i = 0; i < 40; i++) ell(r() * W, r() * H + e * 300, 120 + r() * 240, 60 + r() * 120, { wash: DBC.sandD, washA: 0.9 * (1 - e), line: false, rot: r() }); ctx.save(); ctx.globalAlpha = (1 - e) * 0.8; ctx.fillStyle = DBC.sand; ctx.fillRect(0, 0, W, H); ctx.restore(); }); } };
})();
