/* 037 — сцена `arsenal` (s4): «А флот собирали как на конвейере: королю Франции сделали галеру, пока он обедал.»
   1574, Арсенал: кирпичные эллинги с арками и деревянными фермами, канал-«конвейер», корпуса галер на разных стадиях,
   рабочие с тёслами и верёвками, котёл смолы с огнём, склады вёсел. Главный свет — солнце сквозь огромные арки слева (столбы
   света с пылью), второй — оранжевый огонь котла. Справа стол короля Генриха III: корона, курица, вино, слуга.
   На «конвейере» корпуса сдвигаются на шаг; на «Франции» — плашка «ГЕНРИХ III»; на «галеру» на стапеле перед королём
   галера собирается по стадиям (кили → рёбра → обшивка → мачта), часы «ОБЕД» бегут 0:00 → 2:00; на «обедал» — спуск на воду, всплеск. */
(() => {
  const L = VEC.ink, FL = 1560;
  EV.ar_conv = wtk('s4', 'конвейере:'); EV.ar_king = wtk('s4', 'Франции'); EV.ar_gal = wtk('s4', 'галеру,'); EV.ar_lunch = wtk('s4', 'обедал.');
  KEYW.push('конвейере:', 'обедал.');
  const stage = t => clamp((t - EV.ar_gal + 0.2) / Math.max(0.6, EV.ar_lunch - EV.ar_gal + 0.2));
  function hall(t) {                                                 // эллинг: кирпичные стены, арки с солнцем, фермы крыши
    vgrad(-800, 2000, ['#3a2a22', '#5a3a2a', '#2a1a14'], 1);
    for (let i = 0; i < 6; i++) { const x = -500 + i * 340; rect(x, 200, 300, FL - 200, { wash: VEC.brick, washA: 1, w: 2, col: L }); for (let q = 0; q < 26; q++) pencil([[x + 4, 240 + q * 50], [x + 296, 240 + q * 50]], { w: 1, col: '#6a2a1a', a: 0.5, pass2: false }); }
    for (let i = 0; i < 5; i++) { const x = -350 + i * 340; push(x + 170, FL, 1); shape([[-130, 0], [-130, -700], [-90, -840], [0, -890], [90, -840], [130, -700], [130, 0]], { wash: '#8ac0e8', washA: 1, w: 2.4, col: L });
      rect(-128, -300, 256, 300, { wash: '#2a8a98', washA: 1, line: false }); rect(-128, -330, 256, 30, { wash: '#c8a878', washA: 1, line: false }); for (let q = 0; q < 3; q++) rect(-110 + q * 80, -380, 60, 50, { wash: [VEC.ochre, VEC.pink, VEC.cream][q], washA: 1, w: 1, col: L });
      blob([[-100, -650], [-40, -680], [30, -660], [80, -640], [0, -630]], { wash: '#ffffff', washA: 0.8, line: false }); push(i * 20 - 30, -320, 0.25); blob([[-300, 0], [300, 0], [260, 40], [-260, 40]], { wash: '#3a2a1a', washA: 1, line: false }); pencil([[0, 0], [0, -400]], { w: 6, col: '#3a2a1a', pass2: false }); pop(); for (let q = 0; q < 8; q++) pencil([[-130 + q * 4, -700 - q * 20], [130 - q * 4, -700 - q * 20]], { w: 0.8, col: '#ffffff', a: 0.2, pass2: false }); pop(); }
    for (let i = 0; i < 12; i++) { const x = -600 + i * 200; pencil([[x, 160], [x + 100, 40], [x + 200, 160]], { w: 7, col: VEC.woodD, pass2: false }); pencil([[x + 100, 40], [x + 100, 160]], { w: 5, col: VEC.woodD, pass2: false }); }
    rect(-700, 150, 2600, 20, { wash: VEC.woodD, washA: 1, w: 1.6, col: L });
    for (let i = 0; i < 4; i++) shaft(-180 + i * 340, 760, 220, 1100, -0.35, 'rgba(255,230,180,1)', 0.14);
    for (let i = 0; i < 10; i++) { push(1300 + (i % 2) * 20, 400 + i * 60, 1, -0.2); pencil([[0, 0], [380, 0]], { w: 10, col: VEC.woodL, pass2: false }); ell(400, 0, 30, 12, { wash: VEC.woodL, washA: 1, w: 1.2, col: L }); pop(); }
  }
  function hull(x, base, s, k, t, o = {}) {                         // корпус галеры на стадии k 0..1
    push(x, base, s); const L2 = 460;
    if (k > 0) pencil([[-L2, 0], [L2 * (2 * Math.min(1, k * 4) - 1), 0]], { w: 12, col: VEC.woodD, pass2: false });
    const nr = Math.floor(clamp((k - 0.15) / 0.3) * 13); for (let i = 0; i < nr; i++) { const xx = -L2 + 40 + i * 68; line([[xx - 60, -150], [xx - 20, -40], [xx, 0], [xx + 20, -40], [xx + 60, -150]], { w: 6, col: VEC.wood, pass2: false }); }
    if (k > 0.45) { const pk = clamp((k - 0.45) / 0.3); shape([[-L2, 0], [-L2 - 60, -150], [-L2 + (2 * L2 + 120) * pk - 60, -150], [-L2 + 2 * L2 * pk, 0]], { wash: VEC.woodL, washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) pencil([[-L2 - 40, -30 - q * 32], [-L2 + 2 * L2 * pk, -30 - q * 32]], { w: 1.4, col: VEC.wood, pass2: false }); }
    if (k > 0.75) { const mk = clamp((k - 0.75) / 0.2); pencil([[0, -150], [0, -150 - 520 * mk]], { w: 10, col: VEC.woodD, pass2: false }); if (mk > 0.6) { pencil([[-260, -560], [200, -660]], { w: 6, col: VEC.woodD, pass2: false }); poly([[-240, -560], [190, -656], [140, -320], [-180, -260]], { wash: '#f4e8d0', washA: 1, w: 2, col: L }); }
      for (let q = 0; q < 10; q++) pencil([[-L2 + 60 + q * 86, -130], [-L2 + 20 + q * 86, 40]], { w: 4, col: VEC.woodD, pass2: false }); }
    if (o.lion && k > 0.9) { ell(L2 - 40, -100, 30, 30, { wash: VEC.gold, washA: 1, w: 1.6, col: L }); }
    pop(); }
  function line_(t) {                                                // канал-конвейер с корпусами и рабочими (средний план)
    rect(-700, FL - 260, 2600, 80, { wash: '#2a6a70', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) pencil([[-700 + q * 260, FL - 230], [-560 + q * 260, FL - 228]], { w: 2, col: VEC.lagoonL, a: 0.6, pass2: false });
    const sh = sm(clamp((t - EV.ar_conv) / 0.6)) * 280;
    for (let i = 0; i < 5; i++) { hull(-400 + i * 560 - sh, FL - 250, 0.5, [0.2, 0.4, 0.6, 0.85, 1][i], t); }
    for (let i = 0; i < 7; i++) { const x = -300 + i * 230 - sh * 0.5; human(x, FL - 250, 0.5, t, { body: ['#6a4a2a', '#8a6a4a', '#5a5a6a', '#7a3a2a'][i % 4], hat: i % 3 ? 'cap' : undefined, hatCol: '#4a3a2a', legs: '#3a2a1a', armR: i % 2 ? 'up' : 'hold', prop: i % 3 === 0 ? 'axe' : undefined, propAng: Math.sin(t * 8 + i) * 0.6, seed: 37400 + i, face: 'calm', flip: i % 2 ? -1 : 1 }); }
  }
  function floor_(t) {                                               // пол: доски, стружка, котёл смолы, стапель перед королём
    rect(-700, FL, 2600, 900, { wash: '#6a4a2a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 14; q++) pencil([[-700, FL + 20 + q * 50], [1900, FL + 20 + q * 50]], { w: 1.4, col: '#4a2e18', a: 0.7, pass2: false });
    const r = rng(37410); for (let i = 0; i < 40; i++) { const x = r() * 2000 - 500, y = FL + 30 + r() * 500; pencil([[x, y], [x + 10, y - 8], [x + 18, y]], { w: 2, col: VEC.woodL, pass2: false }); }
    push(120, FL + 80, 1); ell(0, 0, 90, 26, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); rect(-90, -80, 180, 80, { wash: '#3a3a3a', washA: 1, w: 2, col: L }); ell(0, -80, 90, 22, { wash: '#1a1410', washA: 1, w: 1.6, col: L });
    for (let q = 0; q < 5; q++) { const fl = Math.sin(t * 13 + q) * 10; poly([[-70 + q * 34, 26], [-56 + q * 34, -30 - fl], [-42 + q * 34, 26]], { wash: q % 2 ? '#ff9a2a' : '#ffd24a', washA: 1, line: false }); } glow(0, 10, 120, 'rgba(255,150,60,1)', 0.3);
    for (let q = 0; q < 3; q++) { const ph = (t * 0.6 + q / 3) % 1; ell(10 + ph * 30, -110 - ph * 200, 20 + ph * 30, 14 + ph * 20, { wash: '#3a3030', washA: 0.5 * (1 - ph), line: false }); } pop();
    lightPool(120, FL + 120, 300, 70, 'rgba(255,150,60,1)', 0.3);
    push(600, FL + 120, 1); for (let q = 0; q < 8; q++) rect(-420 + q * 110, -16, 90, 30, { wash: VEC.woodD, washA: 1, w: 1.4, col: L }); hull(0, -20, 0.62, stage(t), t, { lion: 1 });
    if (t > EV.ar_lunch) { const k = clamp((t - EV.ar_lunch) / 0.6); for (let i = 0; i < 16; i++) { const a = -Math.PI * (0.05 + i / 17), d = 60 + k * 320; ell(Math.cos(a) * d, -10 + Math.sin(a) * d * 0.7 + k * k * 200, 12, 16, { wash: '#a8e0e8', washA: 0.9 * (1 - k), line: false }); } } pop();
  }
  function king(t) {                                                 // стол короля: курица, вино, слуга, часы обеда
    const x = 960, y = FL + 220; push(x, y, 1); rect(-200, -140, 400, 24, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); rect(-190, -116, 380, 110, { wash: VEC.cin, washA: 1, w: 2, col: L });
    ell(-90, -150, 60, 16, { wash: '#e8e0d0', washA: 1, w: 1.6, col: L }); blob([[-130, -160], [-120, -200], [-60, -206], [-40, -170], [-70, -150]], { wash: '#c88a3a', washA: 1, w: 1.6, col: L });
    blob([[60, -144], [52, -200], [88, -200], [80, -144]], { wash: '#a8202a', washA: 0.7, w: 1.6, col: L }); ell(140, -150, 30, 10, { wash: VEC.gold, washA: 1, w: 1.4, col: L });
    pop(); human(x + 60, y - 140, 0.9, t, { body: '#1a2a6a', bodyD: '#0a1440', hat: 'crown', hatCol: VEC.gold, legs: '#1a1a3a', armR: t > EV.ar_lunch ? 'up' : 'hold', prop: 'goblet', seed: 37420, face: t > EV.ar_lunch ? 'shock' : 'smile', flip: -1 });
    human(x + 260, y - 140, 0.85, t, { body: '#e8e0d0', legs: '#2a2a2a', armR: 'hold', seed: 37421, face: 'calm', flip: -1 });
    if (t > EV.ar_king - 0.1) { const k = popK(t, EV.ar_king - 0.1, 0.3); push(x + 60, y - 470, k, -0.04); rect(-130, -30, 260, 60, { wash: '#1a2a6a', washA: 0.92, w: 2, col: VEC.gold }); txt('ГЕНРИХ III', 0, 4, 34, { col: VEC.gold, font: 'Osw' }); pop(); }
  }
  function clock(t) { if (t < EV.ar_gal - 0.2) return; const k = popK(t, EV.ar_gal - 0.2, 0.3), mins = Math.round(120 * stage(t)), done = t > EV.ar_lunch;
    push(700, 1130, 0.8 * k, 0.03); ell(0, 0, 100, 100, { wash: '#f4ecd8', washA: 1, w: 4, col: VEC.goldD }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; pencil([[Math.cos(a) * 84, Math.sin(a) * 84], [Math.cos(a) * 94, Math.sin(a) * 94]], { w: 3, col: L, pass2: false }); }
    const a = stage(t) * 6.283 * 2 - Math.PI / 2; pencil([[0, 0], [Math.cos(a) * 76, Math.sin(a) * 76]], { w: 5, col: VEC.cin, pass2: false }); ell(0, 0, 8, 8, { wash: L, washA: 1, line: false });
    rect(-120, 112, 240, 70, { wash: done ? '#1e5a3a' : 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: VEC.gold }); txt('ОБЕД ' + Math.floor(mins / 60) + ':' + String(mins % 60).padStart(2, '0'), 0, 148, 40, { col: done ? '#bff0c8' : VEC.gold, font: 'Osw' }); pop(); }
  function clutter(t) {                                             // передний край пола: бухта каната, вёсла, якорь, бочки, ведро
    push(80, 1960, 1); pencil(ellPts(0, -20, 100, 36, 0, 0, 30), { w: 12, col: '#c8a868', pass2: false, gap: false }); pencil(ellPts(0, -44, 76, 28, 0, 0, 30), { w: 12, col: '#b8985a', pass2: false, gap: false }); pop();
    push(420, 1990, 1, -0.05); for (let q = 0; q < 5; q++) { pencil([[-260, -q * 22], [240, -q * 22 - 10]], { w: 10, col: VEC.woodL, pass2: false }); ell(250, -q * 22 - 10, 34, 12, { wash: VEC.woodL, washA: 1, w: 1.2, col: L }); } pop();
    push(760, 1980, 1); pencil([[0, 0], [0, -160]], { w: 12, col: '#3a3a3a', pass2: false }); line([[-80, -40], [-60, 0], [0, 10], [60, 0], [80, -40]], { w: 12, col: '#3a3a3a', pass2: false }); pencil(ellPts(0, -176, 22, 22, 0, 0, 20), { w: 8, col: '#3a3a3a', pass2: false, gap: false }); pop();
    for (let q = 0; q < 2; q++) { push(1000 + q * 110, 1990, 1); ell(0, -60, 50, 66, { wash: VEC.wood, washA: 1, w: 1.8, col: L }); for (const y of [-100, -20]) pencil([[-48, y], [48, y]], { w: 3, col: '#3a3a3a', pass2: false }); pop(); }
  }
  function front(t) { push(-240, 1200, 1); pencil([[0, 1200], [0, -900]], { w: 40, col: '#2a1a10', pass2: false }); pencil([[0, -500], [260, -700]], { w: 14, col: '#2a1a10', pass2: false }); line([[200, -660], [260, -200], [240, 300]], { w: 4, col: '#c8a868', pass2: false }); rect(200, 260, 80, 90, { wash: VEC.woodD, washA: 1, w: 2, col: L }); pop();
    push(1560, 1900, 1); for (let q = 0; q < 4; q++) rect(-200, -80 * q - 70, 300, 64, { wash: q % 2 ? VEC.wood : VEC.woodL, washA: 1, w: 1.6, col: L }); pop(); }
  WORLD.arsenal = (t, u, cat) => {
    lay(12, () => hall(t)); lay(4, () => line_(t)); lay(1, () => { floor_(t); king(t); clutter(t); cat(); }); lay(0.62, () => front(t));
    lay(2.6, () => motes(40, [-200, 300, 1300, 1600], '#ffe8c0', t, 37430, { sp: 2, vx: 3, sz: 3, a: 0.6, wob: 10 }));
    moodDark(540, 900, 700, 1500, '#0a0604', 0.2);
  };
  DIR.arsenal = {
    outfit: 'founder', light: { side: -1, rim: '#ffc888' }, grade: ['#3a1a0a', 0.06],
    hud: t => clock(t),
    act: () => [[S0.arsenal, 'grin'], [EV.ar_conv, 'proud'], [EV.ar_king, 'sideeye'], [EV.ar_gal, 'awe'], [EV.ar_lunch, 'laugh']],
    pose: (t, u, b) => { const hit = Math.sin(t * 14) > 0.6 && t < EV.ar_king;
      return Object.assign(b, { x: 250, y: 1760, s: 1.0, prop: 'chisel', propAng: hit ? -0.5 : 0.2, hand: hit ? [200, -250] : [190, -300], look: t > EV.ar_king ? [0.9, 0.1] : [0.6, 0.2], squash: hit ? 0.03 : 0, point: t > EV.ar_lunch - 0.05 }); },
    cam: () => [[S0.arsenal, 560, 1260, 0.0], [EV.ar_conv, 520, 1180, -0.06, 'x'], [EV.ar_king, 640, 1280, 0.0], [EV.ar_gal, 600, 1300, 0.02], [EV.ar_lunch, 620, 1330, 0.08, 'x'], [S1.arsenal, 620, 1330, 0.1]]
  };
  TRANS_IN.arsenal = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B);                                             // вихрь стружки
    scr(() => { const r = rng(37440); for (let i = 0; i < 50; i++) { const a = r() * 6.283 + e * 5, d = (1 - Math.abs(e - 0.5) * 2) * (200 + r() * 900); push(540 + Math.cos(a) * d, 960 + Math.sin(a) * d, 1, a); pencil([[-40, 0], [-10, -20], [20, -10], [40, 10]], { w: 8, col: i % 2 ? VEC.woodL : VEC.larch, a: Math.sin(e * Math.PI), pass2: false }); pop(); } }); } };
})();
