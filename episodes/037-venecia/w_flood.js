/* 037 — сцена `flood` (s6): «А в шестьдесят шестом море зашло в гости: вода поднялась почти на два метра.»
   4 ноября 1966, площадь Сан-Марко: собор с куполами и золотой мозаикой, колокольня, аркады Прокураций, кафе со столиками,
   фонари, голуби. Главный свет — холодный штормовой день с одним разрывом в тучах (столб света на собор), дождь косыми штрихами.
   На «море» в арку с лагуны вкатывается волна; на «гости» Том запрыгивает на столик кафе, стулья всплывают; вода растёт по кадру;
   на «два метра» рядом с Томом — рейка-инфографика 0 → 194 СМ с отметками «КОТ», «ЧЕЛОВЕК», люди бредут по пояс, гондола плывёт по площади. */
(() => {
  const L = VEC.ink, FL = 1600;
  EV.fl_sea = wtk('s6', 'море'); EV.fl_guest = wtk('s6', 'гости:'); EV.fl_rise = wtk('s6', 'поднялась'); EV.fl_two = wtk('s6', 'метра.');
  KEYW.push('гости:', 'метра.');
  const lvl = t => 380 * sm(clamp((t - EV.fl_sea) / Math.max(0.8, EV.fl_two + 0.4 - EV.fl_sea)));     // подъём воды в px мира (≈ 2 м)
  function sky(t) { vgrad(-900, 1300, ['#3a4250', '#6a7484', '#9aa2aa'], 1); for (let i = 0; i < 6; i++) { const dx = (t * 14 + i * 80) % 300; blob([[-400 + dx + i * 260, 200 + (i % 3) * 90], [-160 + dx + i * 260, 150 + (i % 3) * 90], [80 + dx + i * 260, 190 + (i % 3) * 90], [-80 + dx + i * 260, 240 + (i % 3) * 90]], { wash: i % 2 ? '#4a5260' : '#5a6270', washA: 0.85, line: false }); }
    shaft(380, 200, 260, 1300, -0.2, 'rgba(230,240,255,1)', 0.14); }
  function basilica(t) {                                             // собор Сан-Марко + колокольня (дальний/средний план)
    campanile(1180, FL - 40, 0.9, t);
    push(470, FL - 40, 1.2); rect(-420, -480, 840, 480, { wash: '#e8dcc8', washA: 1, w: 2.2, col: L });
    for (let i = 0; i < 5; i++) { const x = -340 + i * 170, big = i === 2; shape([[x - 70, 0], [x - 70, -260], [x, -(big ? 420 : 360)], [x + 70, -260], [x + 70, 0]], { wash: '#c8b8a0', washA: 1, w: 1.8, col: L });
      shape([[x - 54, -20], [x - 54, -250], [x, -(big ? 390 : 330)], [x + 54, -250], [x + 54, -20]], { wash: VEC.gold, washA: 1, w: 1.4, col: L }); for (let q = 0; q < 3; q++) ell(x - 24 + q * 24, -230, 10, 14, { wash: ['#2a5aa8', VEC.cin, '#2a8a5a'][q], washA: 1, line: false }); }
    for (let i = 0; i < 5; i++) { const x = -340 + i * 170; push(x, -560, 1); blob([[-80, 0], [-70, -90], [-30, -140], [0, -150], [30, -140], [70, -90], [80, 0]], { wash: '#9aa8a8', washA: 1, w: 2, col: L }); pencil([[0, -150], [0, -200]], { w: 4, col: VEC.goldD, pass2: false }); ell(0, -206, 10, 10, { wash: VEC.gold, washA: 1, line: false }); pop(); }
    for (let i = 0; i < 4; i++) { const x = -260 + i * 170; push(x, -500, 0.6); blob([[-30, 0], [-26, -50], [0, -70], [26, -50], [30, 0]], { wash: '#e8dcc8', washA: 1, w: 1.4, col: L }); pop(); }
    for (let i = 0; i < 4; i++) { push(-150 + i * 100, -440, 0.7); blob([[-30, 0], [-20, -60], [20, -66], [40, -30], [30, 0]], { wash: '#a87a3a', washA: 1, w: 1.4, col: L }); pop(); }
    pop(); depthFog('#a8b0b8', 0.07);
  }
  function arcades(t) {                                              // Прокурации: аркады по бокам, кафе, люди с зонтами
    for (const side of [-1, 1]) { const x0 = side < 0 ? -700 : 1220; rect(x0, FL - 700, 560, 700, { wash: '#e8dccc', washA: 1, w: 2, col: L });
      for (let f = 0; f < 3; f++) for (let c = 0; c < 5; c++) { const x = x0 + 40 + c * 104, y = FL - 660 + f * 210; shape([[x, y + 200], [x, y + 60], [x + 40, y], [x + 80, y + 60], [x + 80, y + 200]], { wash: f === 2 ? '#3a3028' : '#5a6070', washA: 1, w: 1.4, col: L }); } }
    for (let i = 0; i < 6; i++) { const x = -40 + i * 220, umb = ['#2a3a6a', VEC.cin, '#2a2a2a', '#3a6a4a'][i % 4]; human(x, FL - 30, 0.6, t, { body: ['#5a4a3a', '#3a3a4a', '#8a3a3a', '#4a5a6a'][i % 4], hat: i % 2 ? 'brim' : undefined, hatCol: '#3a3a3a', legs: '#2a2a2a', armR: 'up', seed: 37600 + i, face: t > EV.fl_guest ? 'shock' : 'calm', flip: i % 2 ? -1 : 1 });
      push(x + 20, FL - 300, 0.6); blob([[-110, 0], [-80, -60], [0, -80], [80, -60], [110, 0]], { wash: umb, washA: 1, w: 1.6, col: L }); pencil([[0, -80], [0, 90]], { w: 3, col: '#2a2a2a', pass2: false }); pop(); }
  }
  function piazza(t) {                                               // мостовая в «ёлочку», столики, фонари, голуби, гондола, волна
    rect(-700, FL, 2600, 900, { wash: '#b8b0a0', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 10; q++) pencil([[-700, FL + 30 + q * 50], [1900, FL + 30 + q * 50]], { w: 3, col: '#f4f0e8', a: 0.7, pass2: false });
    for (let q = 0; q < 16; q++) pencil([[-700 + q * 170, FL], [-760 + q * 170, 2400]], { w: 1.4, col: '#8a8270', a: 0.6, pass2: false });
    for (let i = 0; i < 3; i++) { const x = -200 + i * 420; push(x, FL + 80, 1); pencil([[0, 0], [0, -520]], { w: 9, col: '#1e1e22', pass2: false }); for (const d of [-1, 0, 1]) { rect(d * 50 - 16, -600, 32, 60, { wash: '#f8f0d0', washA: 1, w: 1.6, col: L }); } pop(); }
    pigeon(-200, FL - 460, 1, t, 1); pigeon(-170, FL - 470, 1, t, 2); pigeon(640, FL - 470, 1, t, 3);
    const lv = lvl(t), fl = t > EV.fl_guest ? sm(clamp((t - EV.fl_guest) / 0.8)) : 0;
    for (let i = 0; i < 4; i++) { const x = 700 + i * 200, y = FL + 170 - lv * fl * (0.8 + (i % 2) * 0.2) + Math.sin(t * 2 + i) * 6; push(x, y, 1, Math.sin(t + i) * 0.2 * fl); rect(-40, -60, 80, 12, { wash: '#f4f0e8', washA: 1, w: 1.4, col: L }); for (const d of [-1, 1]) pencil([[d * 30, -48], [d * 34, 0]], { w: 4, col: '#2a2a2a', pass2: false }); pencil([[-30, -60], [-34, -130]], { w: 4, col: '#2a2a2a', pass2: false }); pop(); }
    const gx = lerp(1600, 900, sm(clamp((t - EV.fl_rise) / 2))); if (t > EV.fl_rise - 0.2) gondola(gx, FL + 200 - lv, 0.6, t, { pass: '#3a6ac8', seed: 4, flip: -1 });
  }
  function table(t) { push(600, 1720, 1); ell(0, -160, 130, 26, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); pencil([[0, -150], [0, 0]], { w: 8, col: '#2a2a2a', pass2: false }); pencil([[-60, 0], [60, 0]], { w: 8, col: '#2a2a2a', pass2: false });
    rect(-60, -200, 22, 40, { wash: '#f8f0d8', washA: 0.9, w: 1.2, col: L }); ell(50, -176, 30, 8, { wash: '#f4f0e8', washA: 1, w: 1.2, col: L }); pop(); }
  function water(t) {                                                // вода площади: полупрозрачная толща поверх, рябь, волна из арки
    const lv = lvl(t); if (lv <= 2) return; const y = FL + 240 - lv;
    rect(-900, y, 2900, 1400, { wash: '#3a7a80', washA: 0.55, line: false }); const pts = []; for (let x = -900; x <= 2000; x += 40) pts.push([x, y + Math.sin(x * 0.015 + t * 4) * 8]); pencil(pts, { w: 5, col: '#c8f0f0', a: 0.9, pass2: false, gap: false });
    for (let i = 0; i < 10; i++) pencil([[-600 + i * 260 + Math.sin(t + i) * 20, y + 40 + (i % 3) * 40], [-480 + i * 260 + Math.sin(t + i) * 20, y + 44 + (i % 3) * 40]], { w: 3, col: '#a8e0e0', a: 0.6, pass2: false });
    for (let i = 0; i < 3; i++) { const x = 160 + i * 300; human(x, y + 160, 0.75, t, { body: ['#3a4a6a', '#6a3a2a', '#2a5a3a'][i], hat: i === 1 ? 'brim' : undefined, hatCol: '#2a2a2a', legs: '#1a1a1a', armR: 'up', seed: 37620 + i, walk: t * 4, face: 'shock', flip: i % 2 ? -1 : 1 }); }
    rect(-900, y + 70, 2900, 1400, { wash: '#2a6a70', washA: 0.5, line: false });
    if (t > EV.fl_sea - 0.1 && t < EV.fl_guest + 0.6) { const k = clamp((t - EV.fl_sea + 0.1) / 0.9); push(lerp(-500, 1400, k), FL + 160, 1); blob([[-300, 60], [-200, -60], [-40, -160], [80, -140], [40, -80], [140, -100], [300, 60]], { wash: '#4a9aa0', washA: 0.95, w: 3, col: L }); for (let q = 0; q < 8; q++) ell(-60 + q * 20, -150 + Math.sin(q) * 14, 16, 10, { wash: '#f4ffff', washA: 0.9, line: false }); pop(); }
  }
  function gauge(t) {                                                // рейка 0 → 194 см
    if (t < EV.fl_rise - 0.2) return; const k = popK(t, EV.fl_rise - 0.2, 0.3), v = Math.round(194 * sm(clamp((t - EV.fl_rise) / Math.max(0.6, EV.fl_two - EV.fl_rise + 0.2))));
    push(860, 1060, 0.9 * k, 0); rect(-40, -320, 80, 640, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); for (let i = 0; i <= 10; i++) { pencil([[-40, 320 - i * 64], [i % 2 ? -10 : 10, 320 - i * 64]], { w: 3, col: VEC.cin, pass2: false }); if (i % 2 === 0) txt(String(i * 20), 64, 320 - i * 64, 24, { col: '#f4f0e8', font: 'Osw' }); }
    rect(-40, 320 - v * 3.2, 80, v * 3.2, { wash: '#3a9aa8', washA: 0.85, line: false }); pencil([[-60, 320 - 100 * 3.2], [60, 320 - 100 * 3.2]], { w: 3, col: '#ffe08a', pass2: false }); txt('КОТ', -110, 320 - 100 * 3.2, 26, { col: '#ffe08a', font: 'Osw' });
    pencil([[-60, 320 - 175 * 3.2], [60, 320 - 175 * 3.2]], { w: 3, col: '#ffe08a', pass2: false }); txt('ЧЕЛОВЕК', -150, 320 - 175 * 3.2, 26, { col: '#ffe08a', font: 'Osw' });
    rect(-110, -400, 220, 70, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: '#8ae0f0' }); txt('+' + v + ' СМ', 0, -364, 44, { col: '#bff0f8', font: 'Osw' }); pop(); }
  function rain(t) { const r = rng(hsh(FRAME, 37630)); for (let i = 0; i < 70; i++) { const x = r() * 1500 - 200, y = r() * 1900; pencil([[x, y], [x - 16, y + 50]], { w: 2, col: '#d8e4f0', a: 0.5, pass2: false }); } }
  function front(t) { push(-250, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 36, col: '#2a2a30', pass2: false }); pencil([[-40, -900], [40, -900]], { w: 50, col: '#2a2a30', pass2: false }); pop();
    push(1340, 1500, 1); shape([[-200, 900], [-200, -700], [-100, -900], [0, -940], [100, -900], [200, -700], [200, 900]], { wash: '#d8ccbc', washA: 1, w: 2, col: L }); pop(); }
  WORLD.flood = (t, u, cat) => {
    lay(40, () => sky(t)); lay(7, () => basilica(t)); lay(4, () => arcades(t)); lay(1, () => { piazza(t); table(t); cat(); water(t); }); lay(0.62, () => front(t));
    lay(2.5, () => rain(t)); lay(1.6, () => motes(14, [-100, 600, 1200, 1700], '#e8f0f8', t, 37640, { sp: 30, vx: -8, sz: 3, a: 0.4, stretch: 4 }));
    lightPool(420, FL + 60, 600, 120, 'rgba(230,240,255,1)', 0.2); moodDark(540, 1000, 700, 1600, '#0a1018', 0.18);
  };
  DIR.flood = {
    outfit: 'director', light: { side: -1, rim: '#d8e8ff' }, grade: ['#1a2a3a', 0.08],
    hud: t => gauge(t),
    act: () => [[S0.flood, 'neutral'], [EV.fl_sea, 'shock'], [EV.fl_guest, 'annoyed'], [EV.fl_rise, 'scared'], [EV.fl_two, 'shock']],
    pose: (t, u, b) => { const up = sm(clamp((t - EV.fl_guest) / 0.35)), x = lerp(300, 600, up), y = lerp(1720, 1560, up) - Math.sin(up * Math.PI) * 120;
      return Object.assign(b, { x, y, s: 0.95, look: t > EV.fl_rise ? [0.2, 0.8] : [-0.8, 0], hand: t > EV.fl_rise ? [150, -400] : [160, -300], squash: Math.abs(t - EV.fl_guest - 0.35) < 0.08 ? 0.06 : 0, tailUp: t > EV.fl_guest, sweat: t > EV.fl_rise }); },
    cam: () => [[S0.flood, 520, 1240, 0.06], [EV.fl_sea, 460, 1240, 0.02, 'x'], [EV.fl_guest, 600, 1240, 0.1], [EV.fl_rise, 620, 1200, 0.06], [EV.fl_two, 640, 1160, 0.12, 'x'], [S1.flood, 640, 1160, 0.14]]
  };
  TRANS_IN.flood = { a: 0.15, b: 0.35, fx(k, t, A, B) { const e = sm(k), y = lerp(H + 200, -400, e); drawBuf(A); inPath((() => { const p = new Path2D(); p.moveTo(0, H); for (let x = 0; x <= W; x += 40) p.lineTo(x, y + Math.sin(x * 0.012 + t * 6) * 60); p.lineTo(W, H); p.closePath(); return p; })(), () => drawBuf(B));
    scr(() => { const pts = []; for (let x = 0; x <= W; x += 40) pts.push([x, y + Math.sin(x * 0.012 + t * 6) * 60]); pencil(pts, { w: 16, col: '#e8ffff', a: 0.9, pass2: false, gap: false }); }); } };
})();
