/* 042 — сцена `hook`. 0–1,25 с: глобус — старт над Москвой, пунктир Москва → Самара, наезд в Самарскую Луку.
   С 0 с карточка-комментарий зрителя «Зачем Сталину бункер в Самаре?» (хук-приём «чужой вопрос»).
   1,25 с: вечерняя улица Фрунзе, жёлтый фасад бывшего обкома (вход в музей «Бункер Сталина») → на «под» провал вниз:
   клеть лифта едет сквозь грунт, шкала глубины 0 → −37 м на «тридцать семь метров» →
   зал заседаний бункера (2026, музей): дубовые панели, длинный стол с зелёным сукном, телефоны, карта СССР, зелёная лампа,
   пустое кресло Сталина; экскурсия. На «Сталин» Том показывает на кресло, на «разу» хлопает по спинке — облачко пыли, штамп «НИ РАЗУ».
   На «Отматываем» Том берётся за штурвал гермодвери — дверь проворачивается (переход в отмотку). Планы — window.SQ (петля, ответ). */
(() => {
  const G1 = 1.25, L = SMC.ink, GR = 1560;
  EV.hk_zoom = 0.38; EV.hk_land = G1; EV.hk_dive = Math.max(G1 + 0.45, wtk('h1', 'под'));
  EV.hk_37 = wtk('h1', 'тридцать'); EV.hk_metr = wtk('h1', 'метров.'); EV.hk_arrive = Math.max(EV.hk_metr + 0.25, EV.hk_dive + 1.2);
  EV.hk_stalin = wtk('h1', 'Сталин'); EV.hk_razu = wtk('h1', 'разу.'); EV.hk_go = wtk('h2', 'Отматываем');
  KEYW.push('метров.', 'разу.');
  SHAKES.push([EV.hk_arrive, 0.25, 7]);
  const depth = t => 37 * sm(clamp((t - EV.hk_dive) / (EV.hk_metr + 0.15 - EV.hk_dive)));

  // ===================== улица (поверхность)
  function streetSky(t) { vgrad(-600, 1400, ['#1a2a4a', '#3a5a86', '#c88a5a'], 1); const r = rng(42010); for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,250,240,0.5)'; ctx.fillRect(r() * 1600 - 260, r() * 500 - 300, 3, 3); } }
  function streetFar(t) { for (let i = 0; i < 7; i++) { const x = -420 + i * 300, h = 360 + (i % 3) * 80; rect(x, 1180 - h, 260, h, { wash: ['#4a5a78', '#5a6a86', '#3e4e6a'][i % 3], washA: 1, w: 1.6, col: L });
      windows(x + 16, 1180 - h + 30, 228, h - 60, 5, Math.floor(h / 60), 42020 + i, 0.55, '#ffd890', '#22304a', 1); rect(x - 8, 1180 - h - 14, 276, 16, { wash: '#6a7a96', washA: 1, w: 1.2, col: L }); }
    depthFog('#6a7aa0', 0.06); }
  function obkom(t) {                                                // бывший обком: жёлтый фасад, белые пилястры, вход в музей
    rect(-300, 560, 1500, 720, { wash: '#e0c070', washA: 1, w: 2.4, col: L });
    for (let q = 0; q < 9; q++) { const x = -260 + q * 170; rect(x, 600, 34, 680, { wash: '#f4eee0', washA: 1, w: 1.6, col: L }); }
    for (let r2 = 0; r2 < 4; r2++) for (let q = 0; q < 8; q++) { const x = -200 + q * 170, y = 640 + r2 * 150; rect(x, y, 90, 110, { wash: (q + r2) % 3 ? '#ffe2a0' : '#3a4a66', washA: 1, w: 1.6, col: L }); pencil([[x + 45, y], [x + 45, y + 110]], { w: 1.4, col: L, pass2: false }); pencil([[x - 8, y - 10], [x + 98, y - 10]], { w: 4, col: '#f4eee0', pass2: false }); }
    rect(-320, 540, 1540, 36, { wash: '#f4eee0', washA: 1, w: 2, col: L }); rect(-320, 1240, 1540, 40, { wash: '#b8a070', washA: 1, w: 2, col: L });
    rect(430, 1040, 200, 220, { wash: '#4a2e16', washA: 1, w: 2.4, col: L }); rect(440, 1050, 85, 200, { wash: '#6a4424', washA: 1, w: 1.4, col: L }); rect(535, 1050, 85, 200, { wash: '#6a4424', washA: 1, w: 1.4, col: L });
    signBoard(530, 990, 330, 70, 'БУНКЕР СТАЛИНА', { bg: SMC.bordo, col: SMC.paper, frame: SMC.gold, size: 38 });
    glow(530, 1000, 220, 'rgba(255,210,140,1)', 0.25); lightPool(530, 1270, 260, 40, 'rgba(255,210,140,1)', 0.3); }
  function streetMid(t) { for (let q = 0; q < 5; q++) { const ph = (t * 0.08 + q / 5) % 1, x = lerp(-300, 1400, q % 2 ? ph : 1 - ph);
      human(x, 1400, 0.62, t, { body: ['#3a3a4a', '#7a1a24', '#2a4a6a', '#5a4a3a', '#2a2a2a'][q], hat: q % 2 ? 'fur' : 'cap', hatCol: '#2a2a2a', legs: '#1e1e24', armR: q === 2 ? 'hold' : 'swing', prop: q === 1 ? 'phone' : undefined, seed: 42030 + q, face: 'calm', flip: q % 2 ? 1 : -1 }); }
    const cx = ((t * 260) % 2200) - 600; push(cx, 1470, 0.6); blob([[-130, 0], [-120, -50], [-60, -90], [70, -90], [120, -50], [130, 0]], { wash: '#c8c8cc', washA: 1, w: 2, col: L }); for (const d of [-80, 80]) ell(d, -4, 26, 26, { wash: '#1a1a1a', washA: 1, line: false }); glow(130, -30, 60, 'rgba(255,240,200,1)', 0.4); pop(); }
  function sidewalk(t) { rect(-900, GR - 60, 2900, 900, { wash: '#8a8c94', washA: 1, w: 2, col: L }); for (let q = 0; q < 18; q++) pencil([[-800 + q * 150, GR - 60], [-860 + q * 150, 2300]], { w: 1.4, col: '#6a6c74', pass2: false });
    blob([[-900, GR - 40], [-300, GR - 70], [400, GR - 50], [1200, GR - 70], [2000, GR - 40], [2000, GR - 10], [-900, GR - 10]], { wash: SMC.snow, washA: 0.9, w: 1.4, col: '#8a96a8' });
    push(860, GR + 60, 1); pencil([[0, 0], [0, -560]], { w: 12, col: '#2a2a2e', pass2: false }); pencil([[0, -560], [-80, -600]], { w: 8, col: '#2a2a2e', pass2: false }); ell(-90, -596, 34, 16, { wash: '#ffe8b0', washA: 1, w: 1.6, col: L }); glow(-90, -590, 120, 'rgba(255,220,150,1)', 0.35); pop();
    lightPool(780, GR + 70, 300, 60, 'rgba(255,220,150,1)', 0.25); castShadow(330, GR + 100, 100, 300, -0.3, 0.25);
    push(120, GR + 40, 0.8); rect(-40, -90, 80, 90, { wash: '#2a4a3a', washA: 1, w: 1.8, col: L }); txt('УРНА', 0, -44, 18, { col: SMC.paper, font: 'Osw' }); pop(); }
  function streetFront(t) { push(-230, 1100, 1); pencil([[0, 900], [0, -700]], { w: 30, col: '#2a221c', pass2: false }); for (let q = 0; q < 6; q++) pencil([[0, -200 - q * 80], [(q % 2 ? 1 : -1) * 160, -300 - q * 90]], { w: 8, col: '#2a221c', pass2: false }); pop();
    motes(30, [-200, 0, 1300, 1700], '#ffffff', t, 42040, { sp: 60, vx: -14, sz: 4, a: 0.7, wob: 10 }); }

  // ===================== шахта (клеть лифта сквозь грунт)
  function shaftBack(t) { const off = depth(t) * 160; screenFill('#1a140e', 1);
    const strata = ['#6a4a2e', '#8a6a42', '#5a3e26', '#a08058', '#4a3424', '#7a5a3a'];
    for (let i = -2; i < 14; i++) { const y = 2200 - ((off + i * 230) % (16 * 230)) - 600; }
    for (let i = 0; i < 16; i++) { const y = ((i * 230 - off) % 3680 + 3680) % 3680 - 600; rect(-600, y, 2300, 232, { wash: strata[i % 6], washA: 1, line: false });
      const r = rng(42050 + i); for (let k = 0; k < 9; k++) ell(-500 + r() * 2100, y + 30 + r() * 170, 10 + r() * 22, 8 + r() * 12, { wash: '#c8b090', washA: 0.6, w: 1, col: '#3a2a1a' });
      pencil([[-600, y], [1700, y + (r() - 0.5) * 40]], { w: 2, col: '#2a1a0e', a: 0.6, pass2: false }); }
    moodDark(540, 960, 300, 900, '#0a0604', 0.6); }
  function shaftWall(t) { const off = depth(t) * 160;                 // бетонные кольца шахты, лампы, отметки глубины
    rect(230, -400, 620, 2800, { wash: '#7a7870', washA: 1, w: 2.4, col: L });
    for (let i = 0; i < 12; i++) { const y = ((i * 300 - off * 1.0) % 3600 + 3600) % 3600 - 500; pencil([[230, y], [850, y]], { w: 4, col: '#4a4842', pass2: false });
      if (i % 2 === 0) { ell(300, y + 150, 22, 14, { wash: '#ffe0a0', washA: 1, w: 1.4, col: L }); glow(300, y + 150, 90, 'rgba(255,220,150,1)', 0.35); } }
    for (let m = 5; m <= 35; m += 5) { const y = 1300 - (m * 160 - off); if (y < -200 || y > 2100) continue; signBoard(760, y, 120, 54, '−' + m + ' м', { bg: '#f2e6c8', size: 30 }); }
    for (const x of [380, 700]) pencil([[x, -400], [x, 2400]], { w: 5, col: '#2a2a2a', pass2: false });
    for (const [x, c] of [[250, '#8a3a2a'], [276, '#3a5a3a'], [820, '#5a5a6a']]) { rect(x - 9, -400, 18, 2800, { wash: c, washA: 1, w: 1.4, col: L }); for (let i = 0; i < 9; i++) { const y = ((i * 420 - off) % 3780 + 3780) % 3780 - 500; rect(x - 14, y, 28, 18, { wash: '#8a8a80', washA: 1, w: 1.2, col: L }); } }
    hatch(pathOf([[230, -400], [850, -400], [850, 2400], [230, 2400]]), { x: 230, y: -400, w: 620, h: 2800 }, { ang: 0.9, gap: 26, w: 1.2, col: '#5a5850', a: 0.35 }); }
  function cage(t) { const L2 = '#1e2226';                            // клеть: пол, рама, лампа сверху (главный свет)
    rect(150, GR + 40, 780, 40, { wash: '#3a3e44', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 8; q++) pencil([[170 + q * 96, GR + 44], [170 + q * 96, GR + 76]], { w: 2, col: '#5a5e66', pass2: false });
    for (const x of [160, 920]) pencil([[x, GR + 40], [x, 640]], { w: 10, col: L2, pass2: false }); pencil([[160, 640], [920, 640]], { w: 10, col: L2, pass2: false });
    pencil([[540, 640], [540, -400]], { w: 6, col: '#2a2a2a', pass2: false }); pencil([[500, 640], [500, -400]], { w: 3, col: '#3a3a3a', pass2: false });
    ell(540, 700, 60, 22, { wash: '#e8f0e0', washA: 1, w: 2, col: L }); glow(540, 710, 160, 'rgba(220,255,230,1)', 0.35); shaft(540, 720, 300, 900, 0, 'rgba(220,255,220,1)', 0.12);
    lightPool(540, GR + 50, 360, 50, 'rgba(220,255,220,1)', 0.35);
    human(270, GR + 40, 0.74, t, { body: SMC.bordo, hair: '#3a2410', armR: 'point', seed: 42055, face: 'smile', look: 1 });
    human(840, GR + 44, 0.72, t, { body: '#3a6a8a', hat: 'cap', hatCol: '#1a1a1a', legs: '#22222a', armR: 'up', prop: 'phone', seed: 42056, face: 'shock', flip: -1 });
    push(700, GR + 30, 1); rect(-40, -120, 80, 120, { wash: '#4a4a40', washA: 1, w: 1.8, col: L }); txt('ПРОТИВОГАЗ', 0, -60, 12, { col: SMC.paper, font: 'Osw' }); pop(); }
  function cageFront(t) { for (const x of [60, 1020]) { pencil([[x, -400], [x, 2400]], { w: 22, col: '#14161a', pass2: false }); for (let q = 0; q < 12; q++) pencil([[x - 30, -300 + q * 220], [x + 30, -200 + q * 220]], { w: 8, col: '#14161a', pass2: false }); }
    motes(24, [100, 200, 1000, 1800], '#e8d8b8', t, 42060, { sp: -260, vx: 4, sz: 4, a: 0.6, wob: 4 }); }

  // ===================== зал заседаний бункера (общий с ответом и кнопкой)
  function wall(t, o = {}) { rect(-400, 300, 1900, 1000, { wash: '#5a3a22', washA: 1, w: 2, col: L });
    for (let q = 0; q < 12; q++) { const x = -380 + q * 160; rect(x, 340, 140, 900, { wash: q % 2 ? '#6a4628' : '#5e3e24', washA: 1, w: 1.6, col: '#2a1608' }); rect(x + 18, 380, 104, 360, { wash: '#744e2c', washA: 1, w: 1.2, col: '#2a1608' }); rect(x + 18, 780, 104, 400, { wash: '#744e2c', washA: 1, w: 1.2, col: '#2a1608' }); }
    rect(-400, 290, 1900, 40, { wash: '#3a2412', washA: 1, w: 2, col: L });
    push(300, 820, 0.62); rect(-330, -250, 660, 420, { wash: '#efe6cc', washA: 1, w: 3, col: L }); blob([[-290, -120], [-200, -200], [-40, -220], [120, -210], [260, -170], [300, -60], [240, 40], [60, 80], [-120, 90], [-260, 40]], { wash: '#e8b8a0', washA: 1, w: 2, col: '#7a3a2a' });
    txt('СССР', 0, -80, 50, { col: '#7a1a24', font: 'Osw' }); ell(-190, -40, 10, 10, { wash: SMC.red, washA: 1, w: 1.4, col: L }); txt('Москва', -190, -10, 22, { col: L, font: 'Osw' });
    if (o.pinK !== undefined) { const kk = o.pinK; ell(-110, 20, 12 * kk, 12 * kk, { wash: SMC.gold, washA: 1, w: 1.4, col: L }); if (kk > 0.5) { txt('Куйбышев', -110, 52, 22, { col: L, font: 'Osw' }); pencil([[-190, -40], [-110, 20]], { w: 4, col: SMC.red, pass2: false, gap: true }); } }
    pop();
    push(800, 860, 0.8); rect(-120, -170, 240, 300, { wash: '#efe6cc', washA: 1, w: 2.4, col: L }); txt('ПЛАН', 0, -130, 26, { col: SMC.bordo, font: 'Osw' }); txt('ОБОРОНЫ', 0, -98, 26, { col: SMC.bordo, font: 'Osw' });
      for (let q = 0; q < 6; q++) pencil([[-90, -60 + q * 30], [lerp(40, 90, (q * 37 % 10) / 10), -60 + q * 30]], { w: 2, col: '#6a5a4a', a: 0.7, pass2: false }); rect(-120, -170, 240, 300, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1, col: L }); pop();
    for (const x of [100, 980]) { push(x, 600, 1); rect(-8, -40, 16, 60, { wash: SMC.bronze, washA: 1, w: 1.4, col: L }); ell(0, -50, 30, 20, { wash: '#f4e2b8', washA: 1, w: 1.6, col: L }); glow(0, -50, 120, 'rgba(255,210,140,1)', 0.3); pop(); }
    push(540, 380, 1); ell(0, 0, 40, 40, { wash: '#f2ece0', washA: 1, w: 2, col: L }); pencil([[0, 0], [0, -26]], { w: 3, col: L, pass2: false }); pencil([[0, 0], [18, 8]], { w: 3, col: L, pass2: false }); pop();
    rect(1080, 420, 120, 80, { wash: '#3a3a36', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 6; q++) pencil([[1090, 430 + q * 12], [1190, 430 + q * 12]], { w: 2, col: '#1a1a1a', pass2: false });
    moodDark(540, 900, 500, 1300, '#0a0604', 0.45); }
  function table(t, o = {}) {                                        // длинный стол заседаний: сукно, стулья, графины, телефоны, бумаги
    for (let q = 0; q < 8; q++) { const x = -160 + q * 180; rect(x - 40, 1000, 80, 190, { wash: '#3a2212', washA: 1, w: 2, col: L }); rect(x - 32, 1010, 64, 120, { wash: '#2c5c3c', washA: 1, w: 1.2, col: L }); }
    rect(-300, 1150, 1700, 70, { wash: '#2c5c3c', washA: 1, w: 2.4, col: L }); rect(-300, 1220, 1700, 30, { wash: '#4a2e16', washA: 1, w: 2, col: L });
    for (let q = 0; q < 6; q++) { const x = -200 + q * 280; rect(x, 1250, 24, 120, { wash: '#3a2212', washA: 1, w: 1.6, col: L }); }
    for (let q = 0; q < 7; q++) { const x = -120 + q * 200; rect(x, 1140, 90, 14, { wash: '#f4efe2', washA: 1, w: 1, col: L, rot: (q % 3 - 1) * 0.05 }); }
    for (const x of [60, 560, 960]) { push(x, 1150, 1); blob([[-16, 0], [-14, -50], [-6, -66], [6, -66], [14, -50], [16, 0]], { wash: '#c8e0e8', washA: 0.7, w: 1.4, col: L }); ell(0, -70, 8, 5, { wash: '#a8c8d0', washA: 1, w: 1, col: L }); for (const d of [-36, 36]) rect(d - 9, -32, 18, 32, { wash: '#d8ecf0', washA: 0.6, w: 1, col: L }); pop(); }
    for (const [x, c] of [[260, '#1a1a1a'], [760, '#e8dcc0'], [1160, '#1a1a1a']]) { push(x, 1150, 1); rect(-40, -30, 80, 30, { wash: c, washA: 1, w: 1.6, col: L }); blob([[-46, -40], [-30, -58], [30, -58], [46, -40], [30, -34], [-30, -34]], { wash: c, washA: 1, w: 1.6, col: L }); pop(); }
    push(410, 1150, 1); rect(-50, -16, 100, 16, { wash: '#2a1a0e', washA: 1, w: 1.4, col: L }); ell(-20, -24, 12, 8, { wash: '#1a1a2a', washA: 1, w: 1, col: L }); pencil([[10, -16], [40, -60]], { w: 3, col: '#2a2a2a', pass2: false }); pop();
    if (o.papers) { const r = rng(42070); for (let q = 0; q < 10; q++) rect(-200 + r() * 1400, 1120 + r() * 20, 60, 40, { wash: '#f4efe2', washA: 1, w: 1, col: L, rot: r() - 0.5 }); } }
  function chair(t, dust) {                                          // пустое кресло Сталина + табличка музея
    push(720, GR + 70, 1); rect(-90, -330, 180, 220, { wash: '#2c5c3c', washA: 1, w: 2.4, col: L }); rect(-110, -340, 220, 30, { wash: '#4a2e16', washA: 1, w: 2, col: L });
    for (let q = 0; q < 5; q++) ell(-60 + q * 30, -230, 5, 5, { wash: SMC.bronzeL, washA: 1, line: false });
    rect(-110, -120, 220, 50, { wash: '#2c5c3c', washA: 1, w: 2, col: L }); for (const d of [-130, 110]) rect(d, -200, 24, 110, { wash: '#4a2e16', washA: 1, w: 1.8, col: L });
    for (const d of [-100, 84]) rect(d, -70, 18, 70, { wash: '#3a2212', washA: 1, w: 1.6, col: L });
    pop();
    push(860, GR + 120, 0.9); pencil([[0, 0], [0, -150]], { w: 6, col: SMC.bronze, pass2: false }); rect(-80, -210, 160, 70, { wash: SMC.paper, washA: 1, w: 1.8, col: L, rot: -0.05 }); txt('место', 0, -190, 20, { col: L, font: 'Osw' }); txt('Сталина', 0, -162, 26, { col: SMC.bordo, font: 'Osw' }); pop();
    if (dust > 0 && dust < 1) for (let q = 0; q < 10; q++) { const a = q / 10 * 6.283, d = 40 + dust * 160; ell(720 + Math.cos(a) * d, GR - 240 + Math.sin(a) * d * 0.5 - dust * 60, 26 + dust * 30, 20 + dust * 20, { wash: '#d8ccb0', washA: 0.7 * (1 - dust), line: false }); } }
  function door(t, rot) {                                            // гермодверь со штурвалом (справа)
    push(990, GR + 40, 1); rect(-150, -720, 320, 720, { wash: '#4a5a62', washA: 1, w: 3, col: L }); rect(-130, -700, 280, 680, { wash: '#5c6c74', washA: 1, w: 2, col: L });
    for (let q = 0; q < 8; q++) ell(-112, -660 + q * 86, 7, 7, { wash: '#8a9aa2', washA: 1, w: 1, col: L });
    hatchWheel(0, -360, 110, rot, { col: '#8a7040', colD: '#4a3a1c', colL: '#d0b070' }); rect(-40, -640, 80, 40, { wash: '#c8281e', washA: 1, w: 1.4, col: L }); txt('ГЕРМО', 0, -620, 18, { col: '#fff', font: 'Osw' });
    pop(); }
  function floor(t, o = {}) { rect(-900, GR - 300, 2900, 1300, { wash: '#6a4022', washA: 1, w: 2, col: L });
    for (let q = 0; q < 30; q++) { const x = -800 + q * 100; pencil([[x, GR - 280], [x - 60, GR + 900]], { w: 1.4, col: '#4a2a14', pass2: false }); }
    for (let q = 0; q < 6; q++) pencil([[-900, GR - 200 + q * 120], [2000, GR - 200 + q * 120]], { w: 1.2, col: '#4a2a14', a: 0.6, pass2: false });
    shape([[-200, GR - 280], [1300, GR - 280], [1600, GR + 900], [-500, GR + 900]], { wash: '#8a1a22', washA: 1, w: 2, col: L }); pencil([[-160, GR - 270], [-450, GR + 900]], { w: 6, col: SMC.gold, a: 0.7, pass2: false }); pencil([[1260, GR - 270], [1550, GR + 900]], { w: 6, col: SMC.gold, a: 0.7, pass2: false });
  }
  function desk(t) {
    push(380, GR - 160, 1); rect(-110, -100, 220, 100, { wash: '#4a2e16', washA: 1, w: 2, col: L }); for (const d of [-96, 80]) rect(d, 0, 16, 90, { wash: '#3a2212', washA: 1, w: 1.4, col: L });
    blob([[-10, -100], [-6, -180], [6, -180], [10, -100]], { wash: SMC.bronze, washA: 1, w: 1.4, col: L }); blob([[-70, -170], [70, -170], [40, -230], [-40, -230]], { wash: '#2f7a46', washA: 1, w: 2, col: L });
    rect(-80, -120, 70, 12, { wash: '#f4efe2', washA: 1, w: 1, col: L }); ell(60, -112, 20, 8, { wash: '#c8c8c0', washA: 1, w: 1, col: L }); pop();
    lightPool(380, GR - 150, 340, 70, 'rgba(255,220,140,1)', 0.35); glow(380, GR - 330, 110, 'rgba(255,220,150,1)', 0.3);
    castShadow(330, GR + 100, 110, 360, 0.5, 0.3); castShadow(720, GR + 70, 140, 300, 0.5, 0.25); }
  function visitors(t, o = {}) {                                     // экскурсия 2026: гид с указкой, туристы с телефонами, смотрительница
    human(-40, 1500, 0.86, t, { body: SMC.bordo, hair: '#3a2410', armR: 'point', prop: 'stick', propAng: -1.1, seed: 42080, face: 'smile' });
    const tur = [[120, '#2a4a7a', 'cap'], [230, '#e8e0d0', undefined], [1140, '#3a6a3a', 'fur'], [1260, '#c89a3a', undefined], [1360, '#2a2a2a', 'cap']];
    tur.forEach(([x, c, h], i) => human(x, 1500 + (i % 2) * 14, 0.84, t, { body: c, hat: h, hatCol: '#1a1a1a', hair: '#4a2a14', legs: '#22222a', armR: i % 2 ? 'hold' : 'up', prop: i % 2 ? undefined : 'phone', seed: 42090 + i, face: i === 1 ? 'shock' : 'calm', flip: x > 600 ? -1 : 1 }));
    human(1470, 1510, 0.84, t, { body: '#6a5a8a', hair: '#c8c8c8', hat: 'scarf', hatCol: '#a83a3a', armR: 'hold', seed: 42099, face: 'calm', flip: -1 });
    push(1470, 1510, 0.84); rect(-60, -120, 120, 20, { wash: '#4a2e16', washA: 1, w: 1.4, col: L }); pop(); }
  function backTourist(x, y, s, body, hair, o = {}) {                // турист спиной к нам, у края кадра
    push(x, y, s, o.rot || 0); blob([[-170, 260], [-160, 60], [-110, -10], [110, -10], [160, 60], [170, 260]], { wash: body, washA: 1, w: 2.4, col: L });
    pencil([[-60, 0], [0, 40], [60, 0]], { w: 3, col: L, a: 0.6, pass2: false }); ell(0, -90, 82, 92, { wash: hair, washA: 1, w: 2.4, col: L });
    if (o.hat) blob([[-88, -110], [-70, -170], [0, -196], [70, -170], [88, -110]], { wash: o.hat, washA: 1, w: 2, col: L });
    if (o.phone) { pencil([[120, 40], [200, -120]], { w: 30, col: body, pass2: false }); rect(170, -260, 90, 150, { wash: '#1a1a22', washA: 1, w: 2, col: L, rot: 0.1 }); rect(180, -248, 70, 120, { wash: '#7ab8e0', washA: 1, line: false, rot: 0.1 }); glow(215, -190, 60, 'rgba(160,210,255,1)', 0.3); }
    pop(); }
  function roomFront(t) { backTourist(-30, 1830, 1.15, '#3a4a6a', '#2a1a10', { phone: true }); backTourist(1130, 1860, 1.1, '#7a3a2a', '#c8a070', { hat: '#2a2a2a', rot: 0.05 }); for (const x of [-120, 1200]) { push(x, GR + 200, 1); pencil([[0, 0], [0, -260]], { w: 16, col: '#8a6a2a', pass2: false }); ell(0, -270, 22, 22, { wash: SMC.gold, washA: 1, w: 2, col: L }); pop(); }
    line([[-120, GR - 80], [200, GR - 20], [540, GR + 10]], { w: 12, col: '#8a1a22', pass2: false }); line([[1200, GR - 80], [1000, GR - 30], [860, GR]], { w: 12, col: '#8a1a22', pass2: false });
    push(1240, 380, 1); rect(-120, -700, 260, 900, { wash: '#3a3c40', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 8; q++) pencil([[-120, -620 + q * 110], [140, -620 + q * 110]], { w: 3, col: '#24262a', pass2: false }); pop(); }
  window.SQ = { wall, table, chair, door, floor, desk, visitors, roomFront };

  function hud(t) {
    if (t < EV.hk_arrive) { const k = popK(t, 0.15, 0.3), m = sm(clamp((t - G1) / 0.4)); push(lerp(540, 600, m), lerp(1340, 780, m), k * lerp(1, 0.64, m), -0.02);
      ctx.save(); ctx.fillStyle = 'rgba(250,246,238,0.96)'; ctx.fillRect(-380, -80, 760, 160); ctx.restore(); pencil([[-380, -80], [380, -80], [380, 80], [-380, 80], [-380, -80]], { w: 3, col: L, pass2: false });
      poly([[-260, 80], [-220, 80], [-280, 130]], { wash: '#faf6ee', washA: 1, w: 3, col: L }); ell(-310, -16, 44, 44, { wash: '#8ab89a', washA: 1, w: 2, col: L }); ell(-310, -30, 16, 16, { wash: '#e8f4ec', washA: 1, line: false }); ell(-310, 10, 26, 16, { wash: '#e8f4ec', washA: 1, line: false });
      txt('комментарий зрителя', 20, -46, 26, { col: '#7a7a82', font: 'Osw' }); txt('Зачем Сталину бункер в Самаре?', 20, 12, 40, { col: L, font: 'Osw' }); pop(); }
    if (t > EV.hk_dive - 0.1 && t < EV.hk_arrive + 0.7) { const a = clamp((t - EV.hk_dive + 0.1) / 0.2) * (1 - clamp((t - EV.hk_arrive - 0.3) / 0.4)), d = depth(t);
      push(150, 1000, 1); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(16,10,8,0.85)'; ctx.fillRect(-70, -320, 140, 640); ctx.restore();
      for (let m = 0; m <= 37; m += 1) { const y = -300 + m / 37 * 600; pencil([[-30, y], [m % 5 ? 0 : 20, y]], { w: m % 5 ? 2 : 4, col: SMC.paper, a, pass2: false }); }
      const yy = -300 + d / 37 * 600; poly([[-60, yy - 16], [-30, yy], [-60, yy + 16]], { wash: SMC.gold, washA: a, line: false });
      pop(); push(150, 1380, 1 + 0.25 * popK(t, EV.hk_metr, 0.35)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(16,10,8,0.9)'; ctx.fillRect(-120, -50, 240, 100); ctx.restore();
      txt('−' + Math.round(d) + ' м', 0, 6, 64, { col: d > 36.5 ? '#ff6a4a' : SMC.paper, font: 'Osw', a }); pop(); }
    if (t > EV.hk_razu - 0.05 && t < EV.hk_go + 0.6) { const k = popK(t, EV.hk_razu - 0.05, 0.3); push(700, 880, k, -0.12); rect(-170, -60, 340, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#d8281e' }); txt('НИ РАЗУ', 0, 8, 72, { col: '#d8281e', font: 'Osw' }); pop(); } }

  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, SM_GLOBE))); return; }
    if (t < EV.hk_dive) { lay(40, () => streetSky(t)); lay(12, () => streetFar(t)); lay(5, () => obkom(t)); lay(2.4, () => streetMid(t)); lay(1, () => { sidewalk(t); cat(); }); lay(0.62, () => streetFront(t)); GLOBE.burst(t, G1); return; }
    if (t < EV.hk_arrive) { lay(20, () => shaftBack(t)); lay(4, () => shaftWall(t)); lay(1, () => { cage(t); cat(); }); lay(0.62, () => cageFront(t)); return; }
    const dust = clamp((t - EV.hk_razu) / 0.7), rot = t > EV.hk_go ? sm(clamp((t - EV.hk_go - 0.2) / 1.2)) * 3.2 : 0;
    lay(12, () => wall(t)); lay(8, () => floor(t)); lay(6, () => table(t)); lay(3, () => visitors(t)); lay(1, () => { desk(t); chair(t, dust); door(t, rot); cat(); }); lay(0.62, () => roomFront(t));
    lay(2.5, () => motes(26, [200, 500, 800, 1400], '#ffe8b8', t, 42100, { sp: 6, vx: 3, sz: 3, a: 0.5, wob: 10 }));
    depthFog('#2a1a0e', 0.05);
  };
  DIR.hook = {
    outfit: 'hoodieSMR', light: { side: 1, rim: '#ffd89a' }, grade: ['#2a1a0a', 0.06], hud,
    act: () => [[0, 'awe'], [EV.hk_land, 'suspicious'], [EV.hk_dive, 'shock'], [EV.hk_37, 'awe'], [EV.hk_arrive, 'suspicious'], [EV.hk_stalin, 'sideeye'], [EV.hk_razu, 'smug'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => {
      if (t < EV.hk_dive) { const w1 = clamp((t - G1) / 0.5); return Object.assign(b, { x: lerp(-40, 330, sm(w1)), y: GR + 120, s: 1.0, walk: w1 < 1 ? t * 9 : 0, look: [0.6, -0.3], point: t > G1 + 0.3 }); }
      if (t < EV.hk_arrive) return Object.assign(b, { x: 540, y: GR + 30, s: 0.98, look: [0, -0.9], hand: [150, -300], handF: [-150, -300], tailUp: true, squash: Math.abs(t - EV.hk_metr) < 0.12 ? 0.05 : 0 });
      const w2 = sm(clamp((t - EV.hk_stalin + 0.3) / 0.5)), w3 = sm(clamp((t - EV.hk_go) / 0.45));
      const x = t < EV.hk_go ? lerp(300, 450, w2) : lerp(450, 760, w3);
      return Object.assign(b, { x, y: GR + 120, s: 0.9, walk: (w2 > 0 && w2 < 1) || (w3 > 0 && w3 < 1) ? t * 9 : 0, look: t > EV.hk_go ? [0.9, -0.2] : [0.7, -0.3],
        point: t > EV.hk_stalin && t < EV.hk_razu, hand: t > EV.hk_go + 0.4 ? [170, -310] : t > EV.hk_razu - 0.1 ? [230, -260] : [160, -300], handF: t > EV.hk_go + 0.4 ? [120, -330] : undefined,
        squash: Math.abs(t - EV.hk_razu) < 0.1 ? 0.05 : 0, tailUp: t > EV.hk_go, watchInHand: false }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 560, 920, -0.12], [EV.hk_dive - 0.05, 540, 980, -0.04], [EV.hk_dive, 540, 1040, 0.16, 'x'], [EV.hk_dive + 0.4, 540, 960, 0], [EV.hk_arrive - 0.01, 540, 940, 0.06],
      [EV.hk_arrive, 600, 980, -0.16, 'x'], [EV.hk_stalin, 500, 1020, -0.06], [EV.hk_razu, 520, 1060, 0.02], [EV.hk_go, 700, 1060, 0.0], [S1.hook, 820, 1100, 0.14]]
  };
  TRANS_IN.tunnel = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.5, 820, 1000, 1, null, 0, 0, e * 1.6); scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); }); } };
})();
