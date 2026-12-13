/* 046 — сцена `idol` (≈ 10 000 до н. э.). Торфяное озеро в уральской тайге на закате: низкое солнце справа сквозь туман — главный свет,
   лучи между елями, золотая дорожка по воде. В центре — высокий идол из лиственницы на подпорках, по нему лестница из жердей:
   резчик наверху долбит лицо, второй внизу режет зигзаги — щепа летит. Том (шкура) помогает каменным теслом.
   На «Двенадцать тысяч» — табло «≈ 12 000 ЛЕТ НАЗАД». На «вырезают» — удар тесла, щепа, узор проявляется снизу вверх.
   На «идола» — камера поднимается к лицу идола, глаза ловят закатный свет. На «вдвое» — инфографика «ИДОЛ ≈ 12 000 / ПИРАМИДЫ ≈ 4 500».
   Вокруг — стойбище: чум из коры и шкур, вешала с рыбой, долблёнка с рыбаком, лось на том берегу, утки, дети, старик у костра. */
(() => {
  const L = EKC.ink, SUN = [930, 860];
  EV.id_12 = wtk('s1', 'Двенадцать'); EV.id_carve = wtk('s1', 'вырезают'); EV.id_idol = wtk('s1', 'идола'); EV.id_pyr = wtk('s1', 'вдвое'); EV.id_old = wtk('s1', 'старше');
  const HIT = [EV.id_carve - 0.05, EV.id_carve + 0.4, EV.id_carve + 0.85];
  HIT.forEach(h => SHAKES.push([h, 0.08, 2]));
  const hitK = t => { let m = 0; for (const h of HIT) { const d = t - h; if (d > 0 && d < 0.5) m = Math.max(m, 1 - d / 0.5); } return m; };

  function sky(t) { vgrad(-300, 1150, ['#1a2a4a', '#3a5a6a', '#8a8a6a', '#e8a85a', '#ffd890'], 1); glow(SUN[0], SUN[1], 260, '#ffe0a0', 0.5); ell(SUN[0], SUN[1], 70, 70, { wash: '#fff2c8', washA: 1, line: false });
    for (let q = 0; q < 5; q++) { const r = rng(46900 + q), x = ((r() * 1300 + t * 6) % 1500) - 200; blob([[x, 420 + q * 70], [x + 160, 400 + q * 70], [x + 380, 414 + q * 70], [x + 300, 440 + q * 70], [x + 60, 446 + q * 70]], { wash: q % 2 ? '#e8b878' : '#8a7a8a', washA: 0.45, line: false }); } }
  function ural(t) { hills(980, 140, '#5a6a8a', 3, 1); hills(1010, 90, '#4a5a6e', 7, 1); haze('#e8b880', 0.12); }
  function taiga(t) {                                                       // дальний берег: ели и лиственницы, лось у воды, дым над чумами
    for (let q = 0; q < 26; q++) { const r = rng(46920 + q), x = q * 48 - 60 + r() * 20; spruceEK(x, 1060, 120 + r() * 120, 46920 + q, { col: '#2a4a46', colD: '#1a3a36', line: false, larch: q % 4 === 0 }); }
    haze('#e8b880', 0.1);
    push(260, 1062, 0.5); const ph = t * 2; for (const [lx, d] of [[-40, 0], [-20, 1], [30, 0.5], [50, 1.5]]) pencil([[lx, -80], [lx + Math.sin(ph + d) * 4, 0]], { w: 8, col: '#3a2a1e', pass2: false });
    blob([[-60, -150], [10, -170], [60, -150], [64, -90], [0, -76], [-60, -90]], { wash: '#4a3424', washA: 1, w: 2, col: L }); blob([[50, -160], [90, -150], [120, -110], [110, -96], [70, -110]], { wash: '#4a3424', washA: 1, w: 2, col: L });
    for (const sx of [-1, 1]) pencil([[60, -164], [60 + sx * 30, -210], [60 + sx * 60, -200], [60 + sx * 50, -232]], { w: 6, col: '#c8b088', pass2: false }); pop();
    for (const x of [600, 760]) for (let q = 0; q < 5; q++) { const ph2 = (t * 0.3 + q * 0.2) % 1; blob([[x - 20 - ph2 * 40, 1000 - ph2 * 200], [x + ph2 * 30, 990 - ph2 * 220], [x + 20 + ph2 * 50, 1004 - ph2 * 200]], { wash: '#d8d0c8', washA: 0.3 * (1 - ph2), line: false }); } }
  function lake(t) {                                                        // озеро: золотая дорожка от солнца, долблёнка с рыбаком, утки, туман
    rect(-200, 1060, 1480, 200, { wash: '#4a6a7a', washA: 1, w: 2, col: L }); vgrad(1060, 1260, ['rgba(255,200,120,0.25)', 'rgba(20,40,60,0.3)'], 1);
    for (let q = 0; q < 14; q++) { const yy = 1070 + q * 13, ww = 30 + q * 10 + Math.sin(t * 3 + q) * 10; ctx.save(); ctx.globalAlpha = 0.7 - q * 0.04; ctx.fillStyle = '#ffd890'; ctx.fillRect(SUN[0] - 60 - ww / 2 + Math.sin(t * 2 + q) * 8, yy, ww, 5); ctx.restore(); }
    for (let q = 0; q < 16; q++) { const r = rng(46960 + q), x = (r() * 1300 + t * 10) % 1300 - 100; pencil([[x, 1080 + r() * 170], [x + 60, 1081 + r() * 170]], { w: 2, col: '#9ac0c8', a: 0.5, pass2: false }); }
    const bx = 420 + Math.sin(t * 0.4) * 30; push(bx, 1150, 0.7); blob([[-140, 0], [-120, 20], [120, 20], [150, -4]], { wash: '#5a3a20', washA: 1, w: 2, col: L });
    human(0, 6, 0.6, t, { body: '#8a6a4a', skin: '#d8a878', hat: 'fur', hatCol: '#6a4a2a', legs: '#5a4a3a', armL: 'hold', armR: 'hold', prop: 'oar', seed: 4691 }); pop();
    for (let q = 0; q < 4; q++) { const x = 820 - q * 40 + Math.sin(t + q) * 10, y = 1200 + q * 6; blob([[x - 16, y], [x - 6, y - 12], [x + 12, y - 10], [x + 18, y]], { wash: '#5a4a2a', washA: 1, w: 1.2, col: L }); ell(x + 14, y - 16, 6, 6, { wash: '#2a5a3a', washA: 1, w: 1, col: L }); }
    for (let q = 0; q < 6; q++) { const r = rng(46990 + q), x = ((r() * 1400 + t * 18) % 1500) - 200; blob([[x, 1230], [x + 200, 1200], [x + 420, 1226], [x + 300, 1250], [x + 60, 1252]], { wash: '#f0e0d0', washA: 0.3, line: false }); } }
  function camp(t) {                                                        // стойбище: чум из коры, вешала с рыбой, женщина скоблит шкуру, дети, старик
    blob([[-200, 1300], [300, 1250], [700, 1270], [1280, 1240], [1280, 1700], [-200, 1700]], { wash: '#5a5a2a', washA: 1, w: 2, col: L });
    push(140, 1320, 0.9); shape([[-130, 0], [0, -260], [130, 0]], { wash: '#8a6a44', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 6; q++) pencil([[-130 + q * 44, 0], [0, -260]], { w: 2, col: L, a: 0.5, pass2: false });
    for (let q = 0; q < 4; q++) pencil([[-90 + q * 10, -110 + q * 30], [90 - q * 10, -110 + q * 30]], { w: 3, col: '#5a3a1e', a: 0.6, pass2: false }); shape([[-30, 0], [0, -80], [30, 0]], { wash: '#1a1008', washA: 1, w: 2, col: L });
    for (const sx of [-1, 1]) pencil([[0, -260], [sx * 30, -320]], { w: 4, col: '#3a2418', pass2: false }); pop();
    push(330, 1300, 0.85); for (const lx of [-90, 90]) pencil([[lx, 0], [lx, -170]], { w: 6, col: '#5a3a1e', pass2: false }); pencil([[-110, -160], [110, -160]], { w: 5, col: '#5a3a1e', pass2: false });
    for (let q = 0; q < 6; q++) { const x = -80 + q * 32, sw = Math.sin(t * 2 + q) * 3; blob([[x + sw, -158], [x - 10 + sw, -120], [x + sw, -96], [x + 10 + sw, -120]], { wash: '#c8a868', washA: 1, w: 1.4, col: L }); } pop();
    human(520, 1310, 0.62, t, { body: '#7a5a3a', skin: '#d8a878', hat: 'hood', hatCol: '#6a4a2a', long: 1, legs: '#5a4a3a', armR: 'hold', prop: 'stick', seed: 4692, flip: -1, face: 'calm' });
    push(470, 1312, 0.62); for (const lx of [-50, 50]) pencil([[lx, 0], [lx, -120]], { w: 4, col: '#5a3a1e', pass2: false }); rect(-50, -120, 100, 100, { wash: '#a8845a', washA: 1, w: 1.6, col: L }); pop();
    human(980, 1300, 0.58, t, { body: '#6a4a2a', skin: '#c89868', hat: 'fur', hatCol: '#e8e0d0', legs: '#4a3a2a', armL: 'hold', armR: 'hold', prop: 'spear', seed: 4693, beard: true, flip: -1 });
    human(1060, 1310, 0.4, t, { body: '#8a6a4a', skin: '#d8a878', hat: 'hood', legs: '#5a4a3a', armL: 'wave', armR: 'swing', seed: 4694, face: 'grin', flip: -1 });
    human(1110, 1320, 0.36, t, { body: '#a8845a', skin: '#d8a878', hat: 'bun', hatCol: '#3a2418', long: 1, legs: '#5a4a3a', armR: 'point', seed: 4695, face: 'smile', flip: -1 }); }
  function shigir(x, y, s, t, o = {}) {                                     // Шигирский идол: высокая доска из лиственницы, лицо наверху, лица и зигзаги по телу
    const H = 1100, Wd = 110, cv = o.carve ?? 1; push(x, y, s);
    shape([[-Wd / 2, 0], [-Wd / 2 + 6, -H + 120], [-Wd / 2 + 20, -H + 40], [0, -H], [Wd / 2 - 20, -H + 40], [Wd / 2 - 6, -H + 120], [Wd / 2, 0]], { wash: '#8a5a2e', washA: 1, w: 3, col: L });
    pencil([[Wd / 2 - 8, 0], [Wd / 2 - 12, -H + 120]], { w: 10, col: '#e8b060', a: 0.6, pass2: false });
    const cut = -H * cv; ctx.save(); ctx.beginPath(); ctx.rect(-Wd, cut - 20, Wd * 2, H * 2); ctx.clip();
    for (let q = 0; q < 22; q++) { const yy = -60 - q * 38; if (yy < -H + 260) break; const P = []; for (let i = 0; i <= 6; i++) P.push([-Wd / 2 + 10 + i * (Wd - 20) / 6, yy + (i % 2 ? -14 : 8)]); pencil(P, { w: 4, col: '#3a200e', pass2: false }); pencil(P.map(p => [p[0] + 2, p[1] + 3]), { w: 2, col: '#f0c078', a: 0.6, pass2: false }); }
    for (const fy of [-330, -560]) { ell(0, fy, 36, 44, { wash: '#7a4a24', washA: 1, w: 2.4, col: L }); for (const ex of [-14, 14]) ell(ex, fy - 10, 7, 4, { wash: '#1a0e06', washA: 1, line: false }); pencil([[0, fy - 6], [0, fy + 12]], { w: 3, col: '#3a200e', pass2: false }); ell(0, fy + 24, 8, 5, { wash: '#1a0e06', washA: 1, line: false }); }
    ctx.restore();
    if (cv > 0.85) { const fy = -H + 170; ell(0, fy, 50, 64, { wash: '#9a6430', washA: 1, w: 3, col: L }); pencil([[-38, fy - 40], [38, fy - 40]], { w: 5, col: '#3a200e', pass2: false });
      for (const ex of [-18, 18]) { ell(ex, fy - 16, 11, 6, { wash: '#1a0e06', washA: 1, line: false }); if (o.eyes) glow(ex, fy - 16, 16, '#ffd070', o.eyes * 0.6); }
      pencil([[0, fy - 30], [0, fy + 14]], { w: 6, col: '#3a200e', pass2: false }); ell(0, fy + 34, 16, 10, { wash: '#1a0e06', washA: 1, w: 2, col: L }); for (let q = -2; q <= 2; q++) pencil([[q * 18, fy - 60], [q * 18, fy - 80]], { w: 4, col: '#3a200e', pass2: false }); }
    pop(); }
  function work(t) {                                                        // идол на подпорках, лестница из жердей, резчики; щепа
    const cv = clamp(0.5 + 0.5 * (t - EV.id_carve) / 1.4), hk = hitK(t);
    pencil([[650, 1660], [560, 1100]], { w: 8, col: '#5a3a1e', pass2: false }); pencil([[790, 1660], [880, 1100]], { w: 8, col: '#5a3a1e', pass2: false });
    shigir(720, 1660, 0.8, t, { carve: cv, eyes: clamp((t - EV.id_idol) / 0.4) });
    pencil([[600, 1660], [640, 840]], { w: 7, col: '#6a4a2a', pass2: false }); pencil([[640, 1660], [680, 840]], { w: 7, col: '#6a4a2a', pass2: false }); for (let q = 0; q < 10; q++) { const yy = 1620 - q * 80; pencil([[600 + (1660 - yy) * 0.049, yy], [640 + (1660 - yy) * 0.049, yy]], { w: 5, col: '#6a4a2a', pass2: false }); }
    human(612, 1010, 0.6, t, { body: '#6a4a2a', skin: '#c89868', hat: 'fur', hatCol: '#5a3a1e', legs: '#4a3a2a', armR: hk > 0.5 ? 'up' : 'hold', armL: 'hold', prop: 'axe', seed: 4696, beard: true, face: 'calm', flip: 1 });
    human(860, 1660, 0.78, t, { body: '#7a5a3a', skin: '#d8a878', hat: 'hood', hatCol: '#5a3a1e', legs: '#5a4a3a', armR: Math.sin(t * 9) > 0 ? 'up' : 'hold', prop: 'axe', seed: 4697, flip: -1, face: 'calm' });
    for (const [hx, hy] of [[720, 900], [760, 1520], [560, 1560]]) for (let q = 0; q < 8; q++) { const r = rng(47010 + q + hx), ph = ((t * 1.6 + r()) % 1); if (hk < 0.05 && hx !== 760) continue;
      const P = [hx + (r() - 0.5) * 160 * ph, hy - 60 * ph + 200 * ph * ph]; poly([[P[0], P[1]], [P[0] + 12, P[1] - 4], [P[0] + 6, P[1] + 6]], { wash: '#e8b870', washA: 1 - ph, line: false }); } }
  function ground(t) {                                                      // торф и мох, камни, кости, кремнёвые отщепы, корзины, костёр, шкура, рыба
    rect(-300, 1600, 1680, 600, { wash: '#4a3a22', washA: 1, line: false }); for (let q = 0; q < 40; q++) { const r = rng(47030 + q); ell(r() * 1300 - 100, 1620 + r() * 300, 20 + r() * 40, 8 + r() * 8, { wash: q % 3 ? '#5a6a2a' : '#6a4a2a', washA: 0.8, line: false }); }
    lightPool(720, 1700, 520, 130, 'rgba(255,190,110,0.45)', 0.7);
    push(380, 1760, 1); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; ell(Math.cos(a) * 60, Math.sin(a) * 18, 16, 10, { wash: '#6a6a6a', washA: 1, w: 1.4, col: L }); }
    for (let q = 0; q < 5; q++) { const ph = (t * 2 + q * 0.2) % 1; blob([[-20 + q * 8, -10 - ph * 60], [0, -50 - ph * 90], [20 - q * 6, -10 - ph * 60]], { wash: q % 2 ? '#ffb040' : '#ff6a20', washA: 0.9 * (1 - ph * 0.5), line: false }); }
    glow(0, -30, 120, '#ffa040', 0.35); pop();
    for (const [x, y, w] of [[150, 1820, 60], [1000, 1780, 44], [560, 1880, 30]]) blob([[x - w, y], [x - w * 0.6, y - w * 0.6], [x + w * 0.5, y - w * 0.7], [x + w, y]], { wash: '#7a7468', washA: 1, w: 1.6, col: L });
    for (const [x, y, r] of [[900, 1800, 0.3], [960, 1820, -0.4]]) { push(x, y, 1, r); pencil([[-40, 0], [40, 0]], { w: 8, col: '#e8e0c8', pass2: false }); ell(-42, 0, 8, 10, { wash: '#e8e0c8', washA: 1, w: 1, col: L }); ell(42, 0, 8, 10, { wash: '#e8e0c8', washA: 1, w: 1, col: L }); pop(); }
    for (let q = 0; q < 7; q++) { const r = rng(47080 + q); poly([[460 + r() * 200, 1800 + r() * 40], [480 + r() * 200, 1790 + r() * 40], [470 + r() * 200, 1812 + r() * 40]], { wash: '#3a3a4a', washA: 1, w: 1, col: L }); }
    push(1080, 1740, 0.8); shape([[-60, 0], [-70, -90], [70, -90], [60, 0]], { wash: '#b89060', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) pencil([[-66, -18 * q], [66, -18 * q]], { w: 2, col: '#6a4a2a', a: 0.6, pass2: false }); pop();
    blob([[200, 1880], [260, 1840], [420, 1846], [460, 1890], [300, 1900]], { wash: '#8a6a44', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) pencil([[220 + q * 36, 1850], [230 + q * 36, 1890]], { w: 2, col: '#5a4a30', a: 0.5, pass2: false });
    for (let q = 0; q < 3; q++) { push(1000 + q * 30, 1880 + q * 6, 0.6, 0.2 * q); blob([[-40, 0], [-10, -16], [30, -10], [50, 0], [30, 10], [-10, 12]], { wash: '#a8b0b8', washA: 1, w: 1.4, col: L }); pop(); } }
  function front(t) {                                                       // осока и папоротник, ствол берёзы слева
    for (let q = 0; q < 34; q++) { const r = rng(47100 + q), x = r() * 1240 - 80, h = 120 + r() * 160, sw = Math.sin(t * 1.4 + q) * 10; pencil([[x, 1960], [x + sw + (r() - 0.5) * 40, 1960 - h]], { w: 6, col: q % 3 ? '#2a3a14' : '#4a5a1e', pass2: false }); }
    rect(-80, 0, 110, 2000, { wash: '#e8e4d8', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 14; q++) { const r = rng(47140 + q); rect(-60 + r() * 60, r() * 1900, 20 + r() * 30, 6 + r() * 6, { wash: '#1a1a1a', washA: 1, line: false }); }
    pencil([[30, 0], [30, 2000]], { w: 10, col: '#ffd080', a: 0.35, pass2: false }); }
  function hud(t) {
    ekPlate(t, EV.id_12, 340, 760, 0.9, '≈ 12 000 ЛЕТ НАЗАД', 'ШИГИРСКИЙ ИДОЛ · УРАЛ', { t1: EV.id_pyr - 0.1 });
    if (t > EV.id_pyr - 0.1) { const k = popK(t, EV.id_pyr - 0.1, 0.35), p = clamp((t - EV.id_pyr) / 0.7); push(330, 820, k, -0.02); rect(-250, -130, 500, 260, { wash: 'rgba(14,10,8,0.92)', washA: 0.94, w: 3, col: EKC.goldL });
      rect(-220, -86, 400 * p, 50, { wash: '#a8642e', washA: 1, w: 2, col: L }); txt('ИДОЛ ≈ 12 000 ЛЕТ', -200, -110, 30, { col: EKC.paper, font: 'Osw', align: 'left' });
      rect(-220, 30, 150 * p, 50, { wash: EKC.gold, washA: 1, w: 2, col: L }); txt('ПИРАМИДЫ ≈ 4 500', -200, 6, 30, { col: EKC.goldL, font: 'Osw', align: 'left' });
      poly([[-30 + 150 * p, 80], [0 + 150 * p, 36], [30 + 150 * p, 80]], { wash: '#e8c070', washA: p, w: 2, col: L });
      if (t > EV.id_old) { const q = popK(t, EV.id_old, 0.3); push(150, 60, q, -0.1); rect(-90, -34, 180, 68, { wash: '#ff2a2a', washA: 1, w: 3, col: L }); txt('ВДВОЕ!', 0, 4, 42, { col: '#fff6e0', font: 'Osw' }); pop(); }
      pop(); } }

  WORLD.idol = (t, u, cat) => {
    lay(40, () => sky(t)); lay(22, () => ural(t)); lay(12, () => taiga(t)); lay(6, () => lake(t)); lay(3, () => camp(t)); lay(1.6, () => ground(t)); lay(1.25, () => work(t));
    lay(1, () => { castShadow(320, 1700, 120, 240, -0.8, 0.3, '#1a1008'); cat(); });
    lay(0.62, () => front(t)); lay(2, () => motes(40, [0, 600, 1100, 1700], '#ffe0a0', t, 47160, { sp: 8, vx: -10, sz: 3, a: 0.55, wob: 12, add: true }));
    lay(8, () => rays(SUN[0], SUN[1], 3.4, 0.7, 1400, '#ffe0a0', 0.14, 7, t));
    scr(() => moodDark(720, 1100, 520, 1300, '#140a06', 0.4)); depthFog('#e8b070', 0.03);
  };
  DIR.idol = {
    outfit: 'caveman', light: { side: 1, rim: '#ffd080' }, grade: ['#3a2a10', 0.05], hud,
    act: () => [[S0.idol, 'awe'], [EV.id_carve, 'proud'], [EV.id_idol, 'awe'], [EV.id_pyr, 'smug'], [EV.id_old + 0.3, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - S0.idol - 0.2) / 0.8), hk = hitK(t);
      return Object.assign(b, { x: lerp(160, 420, sm(w1)), y: 1700, s: 0.92, walk: w1 > 0 && w1 < 1 ? t * 9 : 0, look: t > EV.id_idol && t < EV.id_pyr ? [0.6, -1] : [0.7, -0.3],
        hand: t > EV.id_carve - 0.3 && t < EV.id_idol ? [240, -460 + hk * 140] : t > EV.id_pyr ? [-200, -560] : [150, -300], point: t > EV.id_pyr, squash: hk > 0.85 ? 0.05 : 0 }); },
    cam: () => [[S0.idol, 560, 960, 0.0], [EV.id_carve - 0.3, 600, 1000, 0.1], [EV.id_idol, 700, 900, 0.18], [EV.id_pyr - 0.15, 660, 920, 0.14], [EV.id_pyr + 0.3, 560, 960, 0.0], [S1.idol, 540, 980, 0.05]]
  };
  TRANS_IN.idol = { a: 0.1, b: 0.34, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(B, 0, 0); ctx.save(); ctx.globalAlpha = 1 - e; ctx.drawImage(A, 0, 0); ctx.restore();
    for (let q = 0; q < 14; q++) { const r = rng(47180 + q), a = r() * 6.283, d = e * (500 + r() * 700); ctx.save(); ctx.globalAlpha = 0.85 * (1 - e); ctx.fillStyle = q % 2 ? '#d8f0e0' : '#f6ecd8'; ctx.beginPath(); ctx.ellipse(540 + Math.cos(a) * d, 960 + Math.sin(a) * d, 300 + r() * 200, 180 + r() * 120, a, 0, 6.283); ctx.fill(); ctx.restore(); } }); } };
})();
