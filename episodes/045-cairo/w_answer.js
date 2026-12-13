/* 045 — сцена `answer` (1378). Предзакатное солнце слева, красно-золотой свет, длинные тени вправо; за Сфинксом — разлив Нила и мамлюкский Каир.
   «Летописец аль-Макризи» — лента-летопись. «нос отбил» — камера к лицу: шейх на помосте заносит молот над долотом.
   «шейх-фанатик» (EV.answer) — удар: нос откалывается и падает в песок, пыль, тряска, плашка «ШЕЙХ САИМ АД-ДАХР · 1378».
   «злился» — шейх грозит кулаком вниз. «крестьяне молятся» — камера отъезжает к крестьянам с дарами у подножия, плашка «ДАРЫ — РАДИ УРОЖАЯ». */
(() => {
  const L = CAC.ink, RD = '#e0302a';
  EV.an_chron = wtk('s7', 'Летописец'); EV.an_nose = wtk('s7', 'нос'); EV.answer = wtk('s7', 'шейх-фанатик'); EV.an_angry = wtk('s7', 'злился,'); EV.an_farm = wtk('s7', 'крестьяне'); EV.an_pray = wtk('s7', 'Сфинксу.');
  SHAKES.push([EV.answer, 0.25, 9]);
  const HX = 640, HY = 990, HS = 1.2;                                           // голова Сфинкса (анфас)
  const SHX = 770, SHY = 1196;                                                   // шейх на помосте справа от носа
  const NOSE = [HX, HY + 20 * HS];

  function sky(t) { vgrad(-300, 1300, ['#3a4a7a', '#a86a6a', '#f0a060', '#f8c070'], 1);
    glow(140, 860, 380, 'rgba(255,200,120,1)', 0.55); ell(140, 860, 70, 70, { wash: '#ffe6b0', washA: 1, line: false });
    for (let q = 0; q < 5; q++) { const x = ((q * 360 + t * 7) % 1900) - 400, y = 360 + q * 80; blob([[x, y], [x + 220, y - 20], [x + 420, y + 6], [x + 330, y + 24], [x + 40, y + 20]], { wash: '#f8b890', washA: 0.4, line: false }); }
    for (let q = 0; q < 4; q++) { const x = 300 + q * 90 + Math.sin(t * 1.3 + q) * 16, y = 520 + (q % 2) * 30; pencil([[x - 14, y], [x, y - 8], [x + 14, y]], { w: 2.4, col: '#2a1a1a', pass2: false }); } }
  function far(t) {                                                              // разлив Нила с отражением солнца, поля, пальмы, мамлюкский Каир с куполами и минаретами, фелуки
    const w = rect(-500, 1060, 2200, 120, { wash: '#c88a6a', washA: 1, line: false }); shadeG(w.path, 0, 1060, 0, 1180, '#5a6a8a', 0.5);
    for (let q = 0; q < 9; q++) pencil([[60 + q * 30 - 40, 1080 + q * 10], [60 + q * 30 + 40, 1080 + q * 10]], { w: 3, col: '#ffd8a0', a: 0.7, pass2: false });
    for (let q = 0; q < 4; q++) felucca(-200 + q * 380 + ((t * 12) % 120), 1120 + (q % 2) * 20, 0.32, t);
    const f = blob([[-500, 1180], [400, 1160], [1600, 1170], [1600, 1260], [-500, 1260]], { wash: '#6a8a3a', washA: 1, w: 1.6, col: L }); hatch(f.path, f.bb, { gap: 10, ang: 0.1, col: '#3a5a1a', a: 0.35, w: 1 });
    for (let q = 0; q < 12; q++) palmCA(-420 + q * 170 + (q % 3) * 30, 1180, 0.32 + (q % 2) * 0.06, t, { bend: 0.1 });
    for (const [x, h] of [[1000, 200], [1180, 240], [1320, 170]]) minaretCA(x, 1064, h / 300, {}); domeCA(1100, 1064, 120, 100, {}); domeCA(1250, 1064, 90, 70, {});
    for (let q = 0; q < 8; q++) rect(940 + q * 50, 1064 - 30 - (q % 3) * 16, 44, 30 + (q % 3) * 16, { wash: '#d8a878', washA: 1, w: 1.2, col: L });
    pyramidCA(-60, 1064, 520, 360, t, { side: 1, lit: '#f2b880', dk: '#8a5236', rows: 14, cap: true }); }
  function sphinx(t) {                                                           // Сфинкс по грудь в песке; нос до удара, потом сколы и следы долота
    const hit = t > EV.answer, ck = clamp((t - EV.answer) / 0.8);
    push(HX, HY, HS); sphinxHead(0, 0, 1, t, { nose: hit ? 0 : 1, marks: hit ? 1 : 0, chip: hit && ck < 1 ? ck : 0 }); pop();
    const sd = blob([[HX - 560, HY + 560], [HX - 420, HY + 330], [HX - 200, HY + 300], [HX + 200, HY + 304], [HX + 420, HY + 330], [HX + 560, HY + 560]], { wash: '#eeb880', washA: 1, w: 2.2, col: L }); shadeG(sd.path, HX - 500, 0, HX + 500, 0, '#9a5a2a', 0.45);
    for (let q = 0; q < 7; q++) pencil([[HX - 460 + q * 140, HY + 380 + (q % 2) * 30], [HX - 380 + q * 140, HY + 368 + (q % 2) * 30]], { w: 2, col: '#b06a3a', a: 0.6, pass2: false });
    rect(SHX - 90, SHY, 200, 16, { wash: '#7a5230', washA: 1, w: 1.8, col: L });   // помост
    for (const x of [SHX - 80, SHX + 100]) pencil([[x, SHY + 16], [x + 30, HY + 420]], { w: 8, col: '#5a3a1a', pass2: false });
    pencil([[SHX + 150, HY + 440], [SHX + 60, SHY]], { w: 7, col: '#6a4424', pass2: false }); pencil([[SHX + 190, HY + 440], [SHX + 100, SHY]], { w: 7, col: '#6a4424', pass2: false });
    for (let q = 1; q < 7; q++) { const u = q / 7; pencil([[lerp(SHX + 150, SHX + 60, u), lerp(HY + 440, SHY, u)], [lerp(SHX + 190, SHX + 100, u), lerp(HY + 440, SHY, u)]], { w: 5, col: '#6a4424', pass2: false }); }
    sheikh(t);
    if (hit) { const k = clamp((t - EV.answer) / 0.6), x = lerp(NOSE[0], NOSE[0] + 70, k), y = lerp(NOSE[1], HY + 480, k * k), r = k * 4;   // нос падает в песок
      push(x, y, HS * 0.7, r); blob([[-12, -50], [-34, 30], [-26, 40], [0, 46], [26, 40], [34, 30], [12, -50]], { wash: CAC.stone, washA: 1, w: 2.4, col: L }); pop();
      if (t < EV.answer + 0.7) { const d = clamp((t - EV.answer) / 0.7); ctx.save(); ctx.globalAlpha = 0.45 * (1 - d); for (let q = 0; q < 14; q++) { const a = q * 0.45 + 0.3, rr = (60 + (q % 3) * 40) * d; ell(NOSE[0] + 30 + Math.cos(a) * rr, NOSE[1] + 30 + Math.sin(a) * rr * 0.7 + d * 60, 10 + 14 * d, 8 + 10 * d, { wash: '#d8a870', washA: 1, line: false }); } ctx.restore(); } } }
  function sheikh(t) {                                                           // шейх: тёмная латаная ряса, серая борода; молот и долото у носа
    const angry = t > EV.answer, sw = t < EV.answer ? clamp((t - EV.an_nose) / Math.max(0.2, EV.answer - EV.an_nose - 0.12)) : 1, fist = t > EV.an_angry ? Math.sin(t * 12) * 0.2 : 0;
    human(SHX, SHY, 0.62, t, { body: '#4a3a2a', bodyD: '#1e140c', legs: '#3a2a1a', skin: '#b07a4a', hat: 'turban', hatCol: '#d8d0c0', beard: 'long', hair: '#8a8a8a', armL: 'up', armR: t > EV.an_angry ? 'up' : 'point', seed: 341, face: angry ? 'angry' : 'calm', long: 1, flip: -1, look: -0.6 });
    for (let q = 0; q < 3; q++) rect(SHX - 20 + q * 12, SHY - 110 + q * 20, 14, 12, { wash: ['#6a5a3a', '#2a3a2a', '#5a2a1a'][q], washA: 1, w: 1, col: L });
    if (t < EV.answer + 0.5) { pencil([[NOSE[0] + 34, NOSE[1] - 4], [NOSE[0] + 110, NOSE[1] - 30]], { w: 7, col: '#8a8a92', pass2: false });   // долото у носа
      const a = t < EV.answer ? lerp(-0.2, -1.6, Math.sin(sw * Math.PI * 0.5)) * (sw < 0.85 ? 1 : (1 - sw) / 0.15) : 0.2 + fist;
      push(NOSE[0] + 150, NOSE[1] - 70, 1, a); pencil([[0, 0], [-40, 30]], { w: 6, col: '#5a3a1a', pass2: false }); rect(-62, 18, 40, 26, { wash: '#4a4a52', washA: 1, w: 1.6, col: L }); pop(); } }
  function farmers(t) {                                                          // крестьяне с дарами у подножия: корзины хлеба, кувшины, снопы, коза, лампы, курильница
    const look = t > EV.answer ? 0.6 : -0.2, pray = t > EV.an_farm;
    const P = [[180, 1600, '#e8dcc8', 'scarf', '#2a4a8a'], [300, 1620, '#c8a070', 'turban', '#f0ece0'], [430, 1600, '#2a2a3a', 'scarf', '#8a2a2a'], [860, 1610, '#d8c8a8', 'turban', '#f0ece0'], [990, 1600, '#6a8a5a', 'scarf', '#e8e0d0'], [1110, 1620, '#3a3a5a', 'turban', '#e8e0d0']];
    P.forEach(([x, y, c, h, hc], i) => human(x, y, i === 2 ? 0.5 : 0.6, t, { body: c, legs: '#5a4a3a', skin: ['#8a5a3a', '#a06a42', '#7a4a2a'][i % 3], hat: h, hatCol: hc, armL: pray ? 'up' : 'hold', armR: pray ? 'up' : 'down', seed: 350 + i, face: t > EV.answer && t < EV.an_farm + 0.4 ? 'shock' : 'calm', long: 1, look: x < 640 ? look : -look, flip: x < 640 ? 1 : -1 }));
    human(560, 1630, 0.38, t, { body: '#e8dcc8', legs: '#5a4a3a', skin: '#8a5a3a', seed: 361, face: t > EV.answer ? 'shock' : 'smile', armR: 'point', look: 0.4 }); human(740, 1640, 0.36, t, { body: '#c8604a', legs: '#5a4a3a', skin: '#a06a42', hat: 'scarf', hatCol: '#e8c050', seed: 363, face: 'calm', armL: 'hold' });
    for (const [x, y] of [[520, 1660], [620, 1676], [700, 1662]]) { const b = blob([[x - 34, y], [x - 40, y - 40], [x + 40, y - 40], [x + 34, y]], { wash: '#b88a4a', washA: 1, w: 1.8, col: L }); hatch(b.path, b.bb, { gap: 6, ang: 0.8, col: '#6a4a20', a: 0.4, w: 1 }); for (let q = 0; q < 3; q++) ell(x - 20 + q * 20, y - 44, 14, 9, { wash: '#e0a050', washA: 1, w: 1.2, col: L }); }
    for (const [x, y] of [[380, 1680], [900, 1676]]) { blob([[x - 18, y], [x - 26, y - 36], [x - 14, y - 60], [x + 14, y - 60], [x + 26, y - 36], [x + 18, y]], { wash: '#a8502a', washA: 1, w: 1.8, col: L }); ell(x, y - 60, 10, 4, { wash: '#4a1a0a', washA: 1, line: false }); }
    for (const x of [460, 820]) { pencil([[x, 1680], [x - 10, 1610]], { w: 10, col: '#e0b850', pass2: false }); pencil([[x + 8, 1680], [x + 4, 1606]], { w: 10, col: '#d8a840', pass2: false }); for (let q = 0; q < 4; q++) ell(x - 12 + q * 8, 1600 - (q % 2) * 6, 6, 12, { wash: '#e8c060', washA: 1, w: 1, col: L }); }
    for (const x of [600, 680]) { ell(x, 1600, 14, 7, { wash: '#c89a5a', washA: 1, w: 1.4, col: L }); const f = 1 + Math.sin(t * 9 + x) * 0.15; blob([[x - 5, 1594], [x, 1594 - 18 * f], [x + 5, 1594]], { wash: '#ffd070', washA: 1, line: false }); }
    ell(640, 1610, 20, 10, { wash: '#8a6a3a', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 3; q++) { const y = 1590 - q * 40 - ((t * 30) % 40); ctx.save(); ctx.globalAlpha = 0.3 - q * 0.08; ell(640 + Math.sin(t * 2 + q) * 12, y, 16 + q * 8, 10 + q * 4, { wash: '#f0e8e0', washA: 1, line: false }); ctx.restore(); }
    push(1220, 1660, 0.5); blob([[-60, -60], [-40, -100], [40, -100], [70, -70], [60, -40], [-50, -40]], { wash: '#f0ece0', washA: 1, w: 1.8, col: L }); for (const lx of [-40, -20, 30, 50]) pencil([[lx, -44], [lx, 0]], { w: 5, col: '#5a4a3a', pass2: false }); blob([[60, -96], [100, -110], [110, -84], [80, -76]], { wash: '#f0ece0', washA: 1, w: 1.6, col: L }); pop();   // коза
    donkeyCA(60, 1640, 0.5, t, {}); }
  function ground(t) {                                                           // песок со следами, верёвки, корзина с каменной крошкой, кетмень, второй кувшин
    const g = rect(-600, 1680, 2300, 600, { wash: '#eab47a', washA: 1, line: false }); shadeG(g.path, -300, 0, 1300, 0, '#9a5a2a', 0.35); hatch(g.path, g.bb, { gap: 16, ang: 0.06, col: '#c07a40', a: 0.2, w: 1 });
    for (let q = 0; q < 16; q++) { const r = rng(46300 + q); ell(-100 + r() * 1300, 1720 + r() * 300, 9, 4, { wash: '#b87a40', washA: 0.6, line: false }); }
    for (let q = 0; q < 6; q++) castShadow(200 + q * 160, 1700, 50, 200, 1.0, 0.18, '#5a2a10');
    pencil([[860, 1880], [940, 1850], [1020, 1880], [960, 1910], [880, 1900]], { w: 4, col: '#a8844a', pass2: false });
    blob([[1080, 1900], [1070, 1850], [1160, 1850], [1150, 1900]], { wash: '#9a6a3a', washA: 1, w: 1.8, col: L }); for (let q = 0; q < 5; q++) rect(1086 + q * 14, 1840, 12, 10, { wash: CAC.stone, washA: 1, w: 1, col: L });
    pencil([[440, 1900], [560, 1820]], { w: 6, col: '#6a4424', pass2: false }); poly([[556, 1810], [586, 1824], [566, 1840]], { wash: '#6a6a72', washA: 1, w: 1.4, col: L }); }
  function chronicle(t) {                                                        // лента-летопись аль-Макризи (экранные координаты)
    if (t < EV.an_chron - 0.05 || t > EV.answer + 0.2) return; const k = popK(t, EV.an_chron - 0.05, 0.35), a = 1 - clamp((t - EV.answer) / 0.2);
    scr(() => { ctx.save(); ctx.globalAlpha = a; push(540, 800, k, -0.015);
      for (const sx of [-1, 1]) { ell(sx * 300, 0, 26, 74, { wash: '#a87a48', washA: 1, w: 2.4, col: L }); ell(sx * 300, -74, 14, 8, { wash: '#6a4424', washA: 1, w: 1.4, col: L }); ell(sx * 300, 74, 14, 8, { wash: '#6a4424', washA: 1, w: 1.4, col: L }); }
      const p = rect(-290, -70, 580, 140, { wash: '#f2e2bc', washA: 1, w: 2.4, col: '#6a4424' }); shadeG(p.path, -290, 0, 290, 0, '#c8a070', 0.25);
      txt('ЛЕТОПИСЬ АЛЬ-МАКРИЗИ', 0, -28, 40, { col: '#3a2410', font: 'Osw' }); txt('КАИР, XV ВЕК', 0, 14, 26, { col: '#8a4a1a', font: 'Osw' });
      for (let q = 0; q < 2; q++) { const P = []; for (let i = 0; i <= 24; i++) P.push([220 - i * 18, 42 + q * 14 + Math.sin(i * 1.7 + q) * 4]); pencil(P, { w: 2, col: '#3a2410', a: 0.7, pass2: false }); }
      pop(); ctx.restore(); }); }
  function plates(t) {                                                           // плашки: имя виновника, потом причина
    if (t > EV.answer + 0.1 && t < EV.an_farm) { const q = popK(t, EV.answer + 0.1, 0.3); scr(() => { push(700, 1330, q, -0.03); rect(-230, -46, 460, 92, { wash: 'rgba(20,6,4,0.92)', washA: 0.94, w: 4, col: RD }); txt('ШЕЙХ САИМ АД-ДАХР', 0, -12, 36, { col: '#ffd0c0', font: 'Osw' }); txt('1378 · ОТБИЛ НОС', 0, 26, 26, { col: '#fff6e8', font: 'Osw' }); pop(); }); }
    if (t > EV.an_farm) { const q = popK(t, EV.an_farm, 0.3); scr(() => { push(600, 1330, q, 0.02); rect(-250, -46, 500, 92, { wash: 'rgba(16,10,4,0.9)', washA: 0.92, w: 3, col: CAC.gold }); txt('ДАРЫ СФИНКСУ —', 0, -12, 34, { col: '#ffe08a', font: 'Osw' }); txt('РАДИ УРОЖАЯ И РАЗЛИВА НИЛА', 0, 26, 24, { col: '#f2e2bc', font: 'Osw' }); pop(); }); } }
  function front(t) {                                                             // передний план: заросли папируса слева, тёмный ствол пальмы справа
    for (let q = 0; q < 9; q++) { const x = -40 + q * 26, h = 260 + (q % 3) * 70, bx = Math.sin(t * 1.4 + q) * 8; pencil([[x, 2000], [x + bx, 2000 - h]], { w: 6, col: '#2a3a14', pass2: false }); for (let i = 0; i < 6; i++) { const a = -2.4 + i * 0.35; pencil([[x + bx, 2000 - h], [x + bx + Math.cos(a) * 46, 2000 - h + Math.sin(a) * 46]], { w: 2.4, col: '#3a5a1a', pass2: false }); } }
    for (let q = 0; q < 5; q++) { const a = 1.9 + q * 0.3; pencil([[1200, -60], [1200 + Math.cos(a) * 280, -60 + Math.sin(a) * 280 + 50]], { w: 22 - q * 2, col: '#2a2a14', pass2: false }); } }

  WORLD.answer = (t, u, cat) => {
    lay(40, () => sky(t)); lay(14, () => far(t)); lay(5, () => sphinx(t)); lay(2.3, () => farmers(t)); lay(1.5, () => ground(t));
    lay(1, () => { castShadow(240, 1760, 130, 280, 1.0, 0.34, '#4a1a08'); cat(); scroll(t); }); lay(0.6, () => front(t));
    lay(2.6, () => motes(28, [-100, 1300, 900, 1800], '#ffe0b0', t, 46310, { sp: 7, vx: 12, sz: 3, a: 0.45, wob: 6 }));
    lay(30, () => rays(140, 860, 0.0, 1.1, 1700, 'rgba(255,200,120,1)', 0.08, 6, t));
    scr(() => moodDark(560, 1050, 520, 1400, '#2a0e06', 0.32)); depthFog('#ffd0a0', 0.035); chronicle(t); plates(t);
  };
  function scroll(t) { if (t > EV.answer + 0.3) return; push(440, 1440, 1, -0.2); rect(-70, -50, 140, 100, { wash: '#f2e2bc', washA: 1, w: 2, col: '#6a4424' }); for (const sx of [-1, 1]) ell(sx * 70, 0, 10, 54, { wash: '#a87a48', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 4; q++) pencil([[-50, -30 + q * 18], [50, -30 + q * 18]], { w: 1.6, col: '#3a2410', a: 0.6, pass2: false }); pop(); }
  DIR.answer = {
    outfit: 'mamluk', light: { side: -1, rim: '#ffc890' }, grade: ['#2a0e06', 0.04], hud: () => {},
    act: () => [[S0.answer, 'suspicious'], [EV.an_nose, 'scared'], [EV.answer, 'shock'], [EV.an_angry, 'annoyed'], [EV.an_farm, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: lerp(330, 250, clamp((t - EV.an_farm) / 0.6)), y: 1760, s: 0.95, walk: 0, look: t > EV.an_nose ? [0.8, -0.6] : [0.4, 0.2], hand: [100, -300], point: t > EV.an_farm, squash: t > EV.answer && t < EV.answer + 0.18 ? 0.14 : 0 }),
    cam: () => [[S0.answer, 560, 1080, -0.02], [EV.an_nose - 0.1, 600, 1060, 0.04], [EV.an_nose + 0.5, 650, 1010, 0.2], [EV.answer + 0.6, 650, 1020, 0.22], [EV.an_farm - 0.1, 640, 1060, 0.14], [EV.an_farm + 0.5, 600, 1200, -0.02], [S1.answer, 580, 1200, -0.05]]
  };
  TRANS_IN.answer = { a: 0.0, b: 0.42, fx(k, t, A, B) { const e = clamp(k), cw = A.width, ch = A.height, sc = cw / 1080;   // камень трескается от удара и осыпается кусками
    scr(() => { ctx.drawImage(B, 0, 0); const C = [640 * sc, 1000 * sc], R = [0, 230, 620, 2300], N = 12, pt = (ri, j) => { const r = rng(46400 + ri * 31 + j), a = (j + (ri ? r() * 0.6 - 0.3 : 0)) / N * 2 * Math.PI, rr = R[ri] * sc * (ri && ri < 3 ? 0.85 + r() * 0.3 : 1); return [C[0] + Math.cos(a) * rr, C[1] + Math.sin(a) * rr]; };
      for (let ri = 0; ri < 3; ri++) for (let j = 0; j < N; j++) { const d = ri * 0.12 + (j % 4) * 0.03, kk = clamp((e - d) / 0.55); const P = [pt(ri, j), pt(ri, j + 1), pt(ri + 1, j + 1), pt(ri + 1, j)];
        if (kk >= 1) continue; const cx = P.reduce((s, p) => s + p[0], 0) / 4, cy = P.reduce((s, p) => s + p[1], 0) / 4, dy = kk * kk * 1400 * sc, rot = (j % 2 ? 1 : -1) * kk * 0.6;
        ctx.save(); ctx.translate(cx, cy + dy); ctx.rotate(rot); ctx.translate(-cx, -cy); ctx.beginPath(); P.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip(); ctx.drawImage(A, 0, 0);
        ctx.strokeStyle = '#2a1408'; ctx.lineWidth = 6 * sc; ctx.stroke(); ctx.restore(); } }); } };
})();
