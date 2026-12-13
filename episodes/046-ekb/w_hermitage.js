/* 046 — сцена `hermitage` (1924 → 1941). Летняя ночь, затемнение. Главный свет — подвесной фонарь-колпак над платформой: синее-белое пятно,
   вокруг темнота. Начало — фасад вокзала: на «Свердловском» буквы вывески «ЕКАТЕРИНБУРГ» переворачиваются в «СВЕРДЛОВСК» (и бейдж тоже).
   Камера опускается на платформу: на «сорок первом» с паром подходит эшелон — паровоз и теплушки, ящики с номерами.
   На «тайно» солдаты натягивают брезент, Том (ватник) прикладывает палец к губам и подмигивает. На «Эрмитаж» угол брезента приподнят:
   золотая рама картины, мраморная голова, табличка «ЭРМИТАЖ · БОЛЬШЕ 1 000 000 ЭКСПОНАТОВ · 1941–1945».
   На платформе: часовые, сотрудница музея с описью, грузчики с ящиком на жердях, грузовик ЗИС, лошадь с телегой, дым заводов вдали. */
(() => {
  const L = EKC.ink, LAMP = [560, 860];
  EV.hm_sv = wtk('s4', 'Свердловском'); EV.hm_41 = wtk('s4', 'сорок'); EV.hm_secret = wtk('s4', 'тайно'); EV.hm_herm = wtk('s4', 'Эрмитаж.');
  const arrive = t => sm(clamp((t - EV.hm_41 + 0.4) / 1.3)), tarp = t => sm(clamp((t - EV.hm_secret) / 0.5)), lift = t => sm(clamp((t - EV.hm_herm + 0.1) / 0.4));

  function sky(t) { vgrad(-300, 900, ['#05070f', '#0c1428', '#1a2440', '#2a2a3e'], 1); for (let q = 0; q < 30; q++) { const r = rng(47700 + q); ctx.fillStyle = `rgba(230,236,255,${0.3 + 0.3 * Math.sin(t * 2 + q)})`; ctx.fillRect(r() * 1080, r() * 600, 3, 3); }
    for (const [x, a0] of [[150, -1.2], [900, -1.9]]) { const a = a0 + Math.sin(t * 0.4 + x) * 0.25; rays(x, 1000, a, 0.04, 1400, '#c8d8ff', 0.08, 2, t); } }
  function far(t) {                                                         // заводы: трубы с дымом, корпуса, водокачка
    hills(900, 30, '#0e1220', 31, 1); for (const [x, w, h] of [[-40, 260, 160], [260, 200, 120], [640, 300, 190], [960, 220, 140]]) { rect(x, 900 - h, w, h, { wash: '#1a1e2e', washA: 1, w: 1.6, col: L }); for (let q = 0; q < w / 40; q++) rect(x + 10 + q * 40, 900 - h + 20, 22, 30, { wash: '#2a2e40', washA: 1, line: false }); }
    for (const x of [120, 380, 760, 1020]) { rect(x - 14, 560, 28, 340, { wash: '#22263a', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 6; q++) { const ph = (t * 0.25 + q / 6) % 1; ell(x + ph * 60, 550 - ph * 260, 20 + ph * 50, 14 + ph * 30, { wash: '#3a3a4a', washA: 0.6 * (1 - ph), line: false }); } glow(x, 900, 60, '#ff7a3a', 0.2); }
    haze('#1a2238', 0.15); }
  function station(t) {                                                     // фасад вокзала: часы, колонны, вывеска с переворотом букв
    rect(-120, 560, 1320, 420, { wash: '#a89878', washA: 1, w: 2.4, col: L }); for (let i = 0; i < 9; i++) { const x = -60 + i * 150; rect(x, 700, 70, 140, { wash: i === 4 ? '#3a3020' : '#1a1a24', washA: 1, w: 1.6, col: L }); ell(x + 35, 700, 35, 22, { wash: '#1a1a24', washA: 1, w: 1.6, col: L }); rect(x + 80, 640, 26, 340, { wash: '#c8b898', washA: 1, w: 1.4, col: L }); }
    shape([[-140, 560], [540, 420], [1220, 560]], { wash: '#8a7a5a', washA: 1, w: 2.4, col: L }); ell(540, 500, 56, 56, { wash: '#f2ece0', washA: 1, w: 3, col: L });
    for (let q = 0; q < 12; q++) { const a = q / 12 * 6.283; pencil([[540 + Math.cos(a) * 46, 500 + Math.sin(a) * 46], [540 + Math.cos(a) * 52, 500 + Math.sin(a) * 52]], { w: 3, col: L, pass2: false }); }
    pencil([[540, 500], [540 + Math.cos(-1.57 + 0.4) * 34, 500 + Math.sin(-1.57 + 0.4) * 34]], { w: 5, col: L, pass2: false }); pencil([[540, 500], [540 + Math.cos(0.6) * 42, 500 + Math.sin(0.6) * 42]], { w: 3, col: L, pass2: false });
    rect(170, 590, 740, 90, { wash: '#1e2a3a', washA: 1, w: 3, col: L });
    const word = t < EV.hm_sv ? 'ЕКАТЕРИНБУРГ' : 'СВЕРДЛОВСК', fl = Math.abs(t - EV.hm_sv) < 0.25 ? Math.abs(Math.cos((t - EV.hm_sv) * 12)) : 1;
    ctx.save(); ctx.translate(540, 636); ctx.scale(1, fl); txt(word, 0, 0, 64, { col: t < EV.hm_sv ? '#e8d8b0' : '#ff8a7a', font: 'Osw' }); ctx.restore();
    if (t > EV.hm_sv && t < EV.hm_sv + 1.2) { const q = popK(t, EV.hm_sv, 0.3); push(860, 540, q, 0.08); rect(-80, -30, 160, 60, { wash: '#c8302a', washA: 1, w: 3, col: L }); txt('1924', 0, 4, 40, { col: '#fff6e0', font: 'Osw' }); pop(); }
    rect(-120, 960, 1320, 30, { wash: '#6a5a40', washA: 1, w: 2, col: L }); }
  function train(t) {                                                       // паровоз и теплушки въезжают слева
    const dx = lerp(-1200, 0, arrive(t)); push(dx, 0, 1);
    for (let i = 0; i < 3; i++) { const x = 380 + i * 420; rect(x, 1060, 400, 230, { wash: '#6a3a2a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 10; q++) pencil([[x + q * 40, 1060], [x + q * 40, 1290]], { w: 1.4, col: '#3a1e14', a: 0.7, pass2: false });
      shape([[x - 6, 1060], [x + 200, 1030], [x + 406, 1060]], { wash: '#3a2a24', washA: 1, w: 2, col: L }); rect(x + 130, 1110, 140, 180, { wash: i === 0 ? '#14100c' : '#5a3020', washA: 1, w: 2, col: L });
      if (i === 0) for (let q = 0; q < 3; q++) rect(x + 150 + q * 30, 1220 - q * 30, 60, 50, { wash: '#a8845a', washA: 1, w: 1.6, col: L });
      for (const wx of [x + 60, x + 340]) { ell(wx, 1300, 34, 34, { wash: '#1a1a1a', washA: 1, w: 2, col: L }); ell(wx, 1300, 12, 12, { wash: '#8a2a1e', washA: 1, w: 1.4, col: L }); } }
    rect(-260, 1100, 520, 190, { wash: '#1a1a1e', washA: 1, w: 2.4, col: L }); rect(140, 1020, 160, 270, { wash: '#22222a', washA: 1, w: 2.4, col: L }); rect(-200, 1040, 60, 60, { wash: '#22222a', washA: 1, w: 2, col: L });
    ell(-280, 1190, 40, 60, { wash: '#2a2a30', washA: 1, w: 2, col: L }); ell(-282, 1180, 16, 16, { wash: '#ffe8a0', washA: 0.4 + 0.6 * arrive(t), w: 1.4, col: L }); glow(-282, 1180, 90, '#ffe8a0', 0.3 * arrive(t));
    rect(-260, 1200, 40, 20, { wash: '#c8302a', washA: 1, w: 1.4, col: L }); for (const wx of [-150, -20, 110]) { const a = t * (1 - arrive(t)) * 9; push(wx, 1300, 1, a); ell(0, 0, 54, 54, { wash: '#8a1e14', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 8; q++) pencil([[0, 0], [Math.cos(q * 0.785) * 50, Math.sin(q * 0.785) * 50]], { w: 3, col: '#2a0a06', pass2: false }); pop(); }
    pencil([[-150, 1300], [110, 1300]], { w: 8, col: '#5a5a5a', pass2: false }); pop();
    const st = 1 - arrive(t) * 0.6; for (let q = 0; q < 10; q++) { const r = rng(47740 + q), ph = (t * 0.7 + r()) % 1; ell(dx - 200 + r() * 400, 1000 - ph * 300, 60 + ph * 120, 40 + ph * 80, { wash: '#e8eaf0', washA: 0.5 * (1 - ph) * (0.4 + st), line: false }); } }
  function platform(t) {                                                    // платформа: часовые, сотрудница с описью, грузчики, грузовик ЗИС, лошадь
    rect(-300, 1300, 1680, 60, { wash: '#4a4a52', washA: 1, w: 2, col: L }); for (let x = -300; x < 1400; x += 60) pencil([[x, 1300], [x + 20, 1360]], { w: 1.4, col: '#2a2a30', pass2: false });
    for (const [x, sd, f] of [[180, 4760, 1], [980, 4761, -1]]) human(x, 1420, 0.66, t, { body: '#5a5a3a', skin: '#d8b090', hat: 'helmet', hatCol: '#4a5a3a', legs: '#3a3a2a', armR: 'hold', prop: 'spear', seed: sd, flip: f, face: 'calm' });
    human(760, 1430, 0.7, t, { body: '#3a3a4a', skin: '#f0c8a8', hat: 'bun', hatCol: '#6a4a2a', long: 1, legs: '#2a2a32', armL: 'hold', armR: 'hold', prop: 'scroll', seed: 4762, flip: -1, face: 'calm' });
    const cx = 520 + Math.sin(t * 0.8) * 14; for (const [dx, sd] of [[-70, 4763], [70, 4764]]) human(cx + dx, 1440, 0.64, t, { body: '#4a4a40', skin: '#d8b090', hat: 'cap', hatCol: '#2a2a24', legs: '#3a3a32', armL: 'hold', armR: 'hold', seed: sd, flip: 1 });
    rect(cx - 50, 1440 - 250 * 0.64 - 20, 100, 60, { wash: '#a8845a', washA: 1, w: 1.6, col: L }); txt('№ 2117', cx, 1440 - 250 * 0.64 + 10, 18, { col: '#3a2418', font: 'Osw' }); pencil([[cx - 120, 1440 - 250 * 0.64], [cx + 120, 1440 - 250 * 0.64]], { w: 6, col: '#6a4a2a', pass2: false });
    push(1060, 1420, 0.7, 0, -1); rect(-160, -200, 220, 140, { wash: '#3a4a3a', washA: 1, w: 2, col: L }); rect(60, -170, 130, 110, { wash: '#2e3a2e', washA: 1, w: 2, col: L }); rect(70, -160, 60, 50, { wash: '#1a2430', washA: 1, w: 1.4, col: L });
    for (const wx of [-100, 130]) { ell(wx, -40, 40, 40, { wash: '#14141a', washA: 1, w: 2, col: L }); ell(wx, -40, 14, 14, { wash: '#5a5a5a', washA: 1, w: 1.4, col: L }); } pop(); }
  function crates(t) {                                                      // штабель ящиков под брезентом, угол поднимается: рама и мраморная голова
    const tp = tarp(t), lf = lift(t); push(860, 1640, 1);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3 - (i > 1 ? 1 : 0); j++) { const x = -260 + i * 130, y = -j * 100; rect(x, y - 100, 124, 96, { wash: '#a8845a', washA: 1, w: 2, col: L }); pencil([[x, y - 100], [x + 124, y - 4]], { w: 3, col: '#6a4a2a', pass2: false }); txt('№ ' + (1100 + i * 37 + j * 11), x + 62, y - 52, 20, { col: '#3a2418', font: 'Osw' }); }
    if (lf > 0) { push(-200, -300, 1); rect(-80, -130, 160, 190, { wash: EKC.gold, washA: 1, w: 3, col: L }); rect(-64, -114, 128, 158, { wash: '#3a2a1a', washA: 1, w: 2, col: L });
      blob([[-50, 40], [-40, -40], [-10, -90], [30, -70], [50, 0], [50, 40]], { wash: '#7a5a3a', washA: 1, line: false }); ell(0, -50, 24, 30, { wash: '#e8c8a0', washA: 1, w: 1.4, col: L }); glow(0, -30, 140, '#ffe0a0', 0.4 * lf); pop();
      push(-40, -300, 1); ell(0, -40, 40, 50, { wash: '#f2ece0', washA: 1, w: 2, col: L }); blob([[-40, -60], [-20, -96], [20, -96], [44, -60], [30, -70], [0, -80], [-30, -70]], { wash: '#e8e0d0', washA: 1, w: 1.6, col: L }); rect(-30, 6, 60, 50, { wash: '#e8e0d0', washA: 1, w: 1.6, col: L }); pop(); }
    if (tp > 0) { const lx = lf * 330; shape([[-280 + lx, -300 * tp], [260, -300 * tp], [280, 10], [-290 + lx, 10]], { wash: '#4a5a3a', washA: 1, w: 2.4, col: L });
      if (lf > 0) blob([[-280 + lx, -300 * tp], [-330 + lx, -200], [-300 + lx, -60], [-270 + lx, 10], [-250 + lx, -150]], { wash: '#3a4a2e', washA: 1, w: 2, col: L });
      for (let q = 0; q < 6; q++) { const x0 = lerp(-240 + lx, 240, q / 5); pencil([[x0, -280 * tp], [x0 - 6, 0]], { w: 2, col: '#2a3a20', a: 0.5, pass2: false }); } }
    pop(); }
  function ground(t) {                                                      // рельсы, шпалы, фонари, чемоданы, ведро, скамья, кошка
    rect(-300, 1520, 1680, 700, { wash: '#2a2a30', washA: 1, line: false }); for (let q = 0; q < 20; q++) rect(-200 + q * 80, 1540, 30, 40, { wash: '#3a2e24', washA: 1, w: 1, col: L });
    pencil([[-200, 1546], [1300, 1546]], { w: 6, col: '#8a8a98', pass2: false }); pencil([[-200, 1576], [1300, 1576]], { w: 6, col: '#8a8a98', pass2: false });
    rect(-300, 1600, 1680, 600, { wash: '#3a3a42', washA: 1, line: false }); for (let q = 0; q < 30; q++) { const r = rng(47780 + q); ell(r() * 1300 - 100, 1620 + r() * 280, 18, 6, { wash: '#2a2a30', washA: 0.8, line: false }); }
    lightPool(LAMP[0], 1720, 560, 170, 'rgba(200,220,255,0.45)', 0.7);
    for (const [x, c] of [[120, '#6a3a2a'], [190, '#3a4a5a']]) { push(x, 1760, 0.8); rect(-50, -60, 100, 60, { wash: c, washA: 1, w: 1.6, col: L }); pencil([[-16, -60], [-16, -76], [16, -76], [16, -60]], { w: 3, col: L, pass2: false }); pop(); }
    push(420, 1820, 0.8); shape([[-30, 0], [-34, -60], [34, -60], [30, 0]], { wash: '#6a6a72', washA: 1, w: 1.6, col: L }); pop();
    push(640, 1880, 0.7); blob([[-40, 0], [-36, -30], [10, -40], [40, -24], [44, 0]], { wash: '#2a2a2a', washA: 1, w: 1.6, col: L }); poly([[30, -36], [36, -54], [42, -36]], { wash: '#2a2a2a', washA: 1, line: false }); pencil([[-40, -10], [-70, -40 + Math.sin(t * 3) * 10]], { w: 5, col: '#2a2a2a', pass2: false }); ell(38, -30, 3, 3, { wash: '#c8e060', washA: 1, line: false }); pop();
    for (const x of [360, 760]) { push(x, 1700, 0.7); pencil([[0, 0], [0, -40]], { w: 3, col: '#2a2a2a', pass2: false }); rect(-14, -80, 28, 40, { wash: '#ffd890', washA: 1, w: 1.6, col: L }); glow(0, -60, 40, '#ffd890', 0.4); pop(); } }
  function lamp(t) { pencil([[LAMP[0], 0], [LAMP[0], LAMP[1] - 40]], { w: 3, col: '#14141a', pass2: false }); shape([[LAMP[0] - 60, LAMP[1]], [LAMP[0] - 20, LAMP[1] - 44], [LAMP[0] + 20, LAMP[1] - 44], [LAMP[0] + 60, LAMP[1]]], { wash: '#2a3a2a', washA: 1, w: 2, col: L });
    ell(LAMP[0], LAMP[1] + 4, 30, 10, { wash: '#e8f0ff', washA: 1, line: false }); glow(LAMP[0], LAMP[1] + 10, 120, '#d8e8ff', 0.5); rays(LAMP[0], LAMP[1] + 10, 1.57, 0.5, 900, '#d8e8ff', 0.1, 4, t); }
  function front(t) { push(-20, 1960, 1.2); rect(-60, -240, 220, 240, { wash: '#8a6a44', washA: 1, w: 3, col: L }); pencil([[-60, -240], [160, 0]], { w: 5, col: '#5a3a1e', pass2: false }); txt('№ 1001', 50, -120, 30, { col: '#3a2418', font: 'Osw' }); pop();
    rect(1020, -100, 90, 2200, { wash: '#1e1e24', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 12; q++) pencil([[1020, q * 180], [1110, q * 180 + 20]], { w: 3, col: '#14141a', pass2: false }); }
  function hud(t) { if (t > EV.hm_herm - 0.05) ekPlate(t, EV.hm_herm - 0.05, 360, 800, 1, 'ЭРМИТАЖ · 1941–1945', 'БОЛЬШЕ 1 000 000 ЭКСПОНАТОВ', { col: EKC.gold, c2: EKC.goldL });
    if (t > EV.hm_secret && t < EV.hm_herm - 0.1) { const k = popK(t, EV.hm_secret, 0.3); push(760, 820, k, 0.05); rect(-140, -40, 280, 80, { wash: '#c8302a', washA: 1, w: 3, col: L }); txt('СЕКРЕТНО', 0, 4, 46, { col: '#fff6e0', font: 'Osw' }); pop(); } }

  WORLD.hermitage = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(5, () => { push(0, 110, 1); station(t); pop(); }); lay(3, () => train(t)); lay(2, () => platform(t)); lay(1.6, () => ground(t)); lay(1.3, () => crates(t)); lay(2.4, () => lamp(t));
    lay(1, () => { castShadow(320, 1700, 120, 260, -0.3, 0.34, '#04060c'); cat(); }); lay(0.62, () => front(t));
    lay(2.2, () => motes(30, [100, 800, 1000, 1600], '#e8f0ff', t, 47820, { sp: 4, vx: 6, sz: 3, a: 0.4, wob: 20, add: true }));
    scr(() => moodDark(LAMP[0], 1300, 380, 1200, '#02040a', 0.55)); depthFog('#1a2440', 0.03);
  };
  DIR.hermitage = {
    outfit: 'vatnikBK', light: { side: 1, rim: '#c8d8ff' }, grade: ['#0a1430', 0.06], hud,
    act: () => [[S0.hermitage, 'neutral'], [EV.hm_sv, 'sideeye'], [EV.hm_41, 'talk'], [EV.hm_secret, 'wink'], [EV.hm_herm, 'awe']],
    pose: (t, u, b) => { const w1 = clamp((t - EV.hm_41 + 0.3) / 0.8);
      return Object.assign(b, { x: lerp(160, 330, sm(w1)), y: 1700, s: 0.92, walk: w1 > 0 && w1 < 1 ? t * 8 : 0, look: t > EV.hm_herm ? [0.9, -0.3] : t < EV.hm_41 ? [0.4, -0.9] : [0.3, -0.2],
        hand: t > EV.hm_secret && t < EV.hm_herm ? [40, -600] : t > EV.hm_herm ? [220, -480] : [150, -300], point: t > EV.hm_herm, tailUp: t > EV.hm_herm }); },
    cam: () => [[S0.hermitage, 540, 860, 0.1], [EV.hm_sv + 0.4, 540, 880, 0.08], [EV.hm_41 - 0.1, 540, 1000, 0.0], [EV.hm_secret, 560, 1080, 0.06], [EV.hm_herm, 640, 1120, 0.14], [S1.hermitage, 660, 1100, 0.16]]
  };
  TRANS_IN.hermitage = { a: 0.08, b: 0.36, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(e < 0.5 ? A : B, 0, 0); const c = 1 - Math.abs(e - 0.5) * 2;
    for (let q = 0; q < 26; q++) { const r = rng(47840 + q), x = lerp(-400, 1400, clamp(e * 1.4 - r() * 0.3)) + (r() - 0.5) * 300, y = r() * H; ctx.save(); ctx.globalAlpha = 0.9 * c; ctx.fillStyle = q % 2 ? '#f2f4f8' : '#d8dce6'; ctx.beginPath(); ctx.ellipse(x, y, 300 + r() * 260, 200 + r() * 160, 0, 0, 6.283); ctx.fill(); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = 0.8 * c; ctx.fillStyle = '#eef0f6'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); } };
})();
