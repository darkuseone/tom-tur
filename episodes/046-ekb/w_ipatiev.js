/* 046 — сцена `ipatiev` (1918). Летняя ночь, луна справа в рваных облаках — главный свет, холодный контровой. Вознесенская горка:
   на заднем плане Вознесенская церковь с колокольней, тополя, деревянные дома. В центре — Ипатьевский дом: белый особняк, полуподвал слева,
   справа высокий дощатый забор до карниза, ворота, будка часового. У ворот грузовик с тусклыми фарами, часовые с винтовками, человек в кожанке курит.
   На «подвале» — камера к зарешеченным окнам полуподвала: в них жёлтый свет. На «расстреливают» свет в окнах гаснет — больше ничего не показываем,
   весь кадр темнеет. На «царя» — плашка «17 ИЮЛЯ 1918 / НИКОЛАЙ II, СЕМЬЯ И СЛУГИ». Том в сюртуке под фонарём снимает шляпу. */
(() => {
  const L = EKC.ink, MOON = [900, 330];
  EV.ip_cellar = wtk('s3', 'подвале'); EV.ip_house = wtk('s3', 'Ипатьевского'); EV.ip_shoot = wtk('s3', 'расстреливают'); EV.ip_tsar = wtk('s3', 'царя'); EV.ip_fam = wtk('s3', 'семьёй.');
  const lit = t => t < EV.ip_shoot + 0.2 ? 1 : clamp(1 - (t - EV.ip_shoot - 0.2) / 0.12), dark = t => clamp((t - EV.ip_shoot - 0.2) / 0.4);

  function sky(t) { vgrad(-300, 1100, ['#04060e', '#0a1226', '#16244a', '#24365e'], 1); for (let q = 0; q < 40; q++) { const r = rng(47500 + q); ctx.fillStyle = `rgba(230,236,255,${0.3 + 0.4 * Math.sin(t * 2.4 + q)})`; ctx.fillRect(r() * 1080, r() * 700, 3, 3); }
    glow(MOON[0], MOON[1], 220, '#c8d8ff', 0.35); ell(MOON[0], MOON[1], 56, 56, { wash: '#eef2ff', washA: 1, line: false }); ell(MOON[0] + 16, MOON[1] - 10, 12, 10, { wash: '#c8d0e8', washA: 0.8, line: false });
    for (let q = 0; q < 4; q++) { const x = ((q * 400 + t * 14) % 1600) - 300; blob([[x, 300 + q * 50], [x + 200, 270 + q * 50], [x + 460, 296 + q * 50], [x + 360, 330 + q * 50], [x + 60, 336 + q * 50]], { wash: '#1a2442', washA: 0.85, w: 1.4, col: '#5a6a9a' }); } }
  function far(t) {                                                         // Вознесенская церковь с колокольней и куполами, тополя, крыши
    hills(1040, 60, '#0e1428', 21, 1);
    push(820, 1040, 0.75); rect(-120, -260, 240, 260, { wash: '#2a3050', washA: 1, w: 2, col: L }); for (let i = 0; i < 4; i++) rect(-100 + i * 56, -200, 26, 60, { wash: '#14182a', washA: 1, w: 1.2, col: L });
    rect(-60, -380, 120, 120, { wash: '#2a3050', washA: 1, w: 2, col: L }); blob([[-62, -380], [-56, -440], [0, -500], [56, -440], [62, -380]], { wash: '#3a4a3a', washA: 1, w: 2, col: L }); pencil([[0, -500], [0, -560]], { w: 4, col: '#c8a850', pass2: false }); pencil([[-16, -540], [16, -540]], { w: 4, col: '#c8a850', pass2: false });
    rect(-220, -520, 90, 520, { wash: '#262c4a', washA: 1, w: 2, col: L }); for (let i = 0; i < 3; i++) rect(-196, -470 + i * 120, 40, 60, { wash: '#14182a', washA: 1, w: 1.2, col: L }); shape([[-230, -520], [-175, -640], [-120, -520]], { wash: '#3a4a3a', washA: 1, w: 2, col: L }); pencil([[-175, -640], [-175, -690]], { w: 4, col: '#c8a850', pass2: false }); pop();
    for (const [x, h] of [[60, 300], [180, 380], [380, 260], [1040, 340]]) { pencil([[x, 1060], [x, 1060 - h * 0.5]], { w: 8, col: '#0a0e1a', pass2: false }); blob([[x - 50, 1060 - h * 0.4], [x - 60, 1060 - h * 0.8], [x, 1060 - h], [x + 60, 1060 - h * 0.8], [x + 50, 1060 - h * 0.4]], { wash: '#141c30', washA: 1, w: 1.4, col: '#2a3456' }); }
    for (const [x, w] of [[-60, 220], [200, 180], [1000, 200]]) { rect(x, 980, w, 90, { wash: '#2a2a3a', washA: 1, w: 1.6, col: L }); shape([[x - 10, 980], [x + w / 2, 930], [x + w + 10, 980]], { wash: '#1a1a26', washA: 1, w: 1.6, col: L }); rect(x + w * 0.4, 1000, 30, 30, { wash: '#ffd890', washA: 0.6 + 0.4 * (Math.sin(t * 0.8 + x) > 0), w: 1, col: L }); }
    haze('#1a2448', 0.18); }
  function house(t) {                                                       // Ипатьевский дом + забор справа + ворота + будка часового
    const lk = lit(t); ipatiev(560, 1440, 0.86, t, { lit: true, cellar: lk > 0.5, wall: '#c8c4bc', dark: true });
    if (lk > 0.02) for (const wx of [-360, -250, -140]) { glow(560 + (wx + 30) * 0.86, 1440 - 93 * 0.86, 90, '#ffc060', 0.4 * lk); rays(560 + (wx + 30) * 0.86, 1440 - 70 * 0.86, 1.6, 0.4, 160, '#ffd080', 0.15 * lk, 3, t); }
    for (let b = 0; b < 20; b++) { const bx = 700 + b * 30; shape([[bx, 1470], [bx, 1100 + (b % 2) * 8], [bx + 14, 1086 + (b % 2) * 8], [bx + 28, 1100 + (b % 2) * 8], [bx + 28, 1470]], { wash: b % 2 ? '#4a3a30' : '#3e3028', washA: 1, w: 1.6, col: L }); }
    pencil([[700, 1160], [1300, 1160]], { w: 5, col: '#2a1e16', pass2: false }); pencil([[700, 1400], [1300, 1400]], { w: 5, col: '#2a1e16', pass2: false });
    push(780, 1250, 1, -0.04); rect(-50, -66, 100, 132, { wash: '#d8ccb0', washA: 0.85, w: 1.6, col: L }); rect(-40, -56, 80, 30, { wash: '#a83a2a', washA: 0.9, line: false }); for (let q = 0; q < 4; q++) pencil([[-36, -10 + q * 16], [36, -10 + q * 16]], { w: 2, col: L, a: 0.5, pass2: false }); pop();
    push(1010, 1470, 0.85); rect(-50, -220, 100, 220, { wash: '#5a4a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 7; q++) pencil([[-50, -q * 32], [50, -q * 32]], { w: 1.4, col: L, a: 0.5, pass2: false }); shape([[-60, -220], [0, -270], [60, -220]], { wash: '#3a2e24', washA: 1, w: 2, col: L }); rect(-26, -170, 52, 50, { wash: '#1a1410', washA: 1, w: 1.4, col: L }); pop(); }
  function street(t) {                                                      // улица: грузовик у ворот, часовые, человек в кожанке, телеграфный столб, булыжник
    rect(-300, 1440, 1680, 160, { wash: '#2a2a34', washA: 1, w: 2, col: L }); for (let q = 0; q < 40; q++) { const r = rng(47540 + q); ell(r() * 1300 - 100, 1450 + r() * 140, 22, 10, { wash: '#3a3a46', washA: 1, w: 1, col: '#1a1a22' }); }
    pencil([[120, 1460], [120, 860]], { w: 9, col: '#1a140e', pass2: false }); for (const yy of [880, 910]) pencil([[60, yy], [180, yy]], { w: 5, col: '#1a140e', pass2: false }); pencil([[120, 884], [1300, 820]], { w: 1.6, col: '#5a6a8a', pass2: false }); pencil([[120, 912], [1300, 860]], { w: 1.6, col: '#5a6a8a', pass2: false });
    push(880, 1560, 0.9); rect(-200, -200, 160, 140, { wash: '#2e3a2e', washA: 1, w: 2, col: L }); rect(-190, -190, 70, 60, { wash: '#1a2430', washA: 1, w: 1.4, col: L }); rect(-40, -150, 300, 90, { wash: '#3a4a3a', washA: 1, w: 2, col: L });
    for (let b = 0; b < 6; b++) pencil([[-30 + b * 50, -150], [-30 + b * 50, -60]], { w: 2, col: L, a: 0.5, pass2: false }); rect(-240, -120, 60, 60, { wash: '#2e3a2e', washA: 1, w: 2, col: L });
    for (const wx of [-170, 180]) { ell(wx, -40, 46, 46, { wash: '#14141a', washA: 1, w: 2, col: L }); ell(wx, -40, 16, 16, { wash: '#5a5a5a', washA: 1, w: 1.4, col: L }); }
    ell(-250, -100, 16, 14, { wash: '#ffe0a0', washA: 1, w: 1.4, col: L }); glow(-250, -100, 80, '#ffe0a0', 0.35); rays(-260, -100, 3.14, 0.25, 360, '#ffe0a0', 0.12, 3, t);
    for (let q = 0; q < 5; q++) { const ph = (t * 1.5 + q / 5) % 1; ell(270 + ph * 60, -40 - ph * 40, 12 + ph * 24, 8 + ph * 16, { wash: '#8a8a9a', washA: 0.4 * (1 - ph), line: false }); }
    human(-150, -150, 0.42, t, { body: '#3a3a3a', skin: '#c8a888', hat: 'cap', hatCol: '#1a1a1a', legs: '#2a2a2a', armR: 'hold', armL: 'hold', seed: 4750 }); pop();
    for (const [x, sd, f] of [[640, 4751, 1], [1060, 4752, -1]]) human(x, 1520, 0.68, t, { body: '#4a4a3a', skin: '#c8a888', hat: 'cap', hatCol: '#2a2a24', legs: '#3a3a32', armR: 'hold', prop: 'spear', seed: sd, flip: f, face: 'calm' });
    human(560, 1530, 0.7, t, { body: '#1a1414', skin: '#d8b090', hat: 'cap', hatCol: '#14100e', legs: '#2a2420', armR: 'hold', seed: 4753, flip: -1, face: 'calm' });
    const ph = (t * 0.7) % 1; ell(530, 1530 - 316 * 0.7, 4, 4, { wash: '#ff7a30', washA: 1, line: false }); glow(530, 1530 - 316 * 0.7, 16, '#ff7a30', 0.5); blob([[526, 1300 - ph * 80], [540 + ph * 20, 1280 - ph * 100], [550, 1300 - ph * 80]], { wash: '#9a9aaa', washA: 0.4 * (1 - ph), line: false });
    human(1180, 1530, 0.6, t, { body: '#5a4a3a', skin: '#c8a888', hat: 'fur', hatCol: '#3a2e24', legs: '#3a3a32', armR: 'hold', prop: 'candle', seed: 4754, flip: -1, beard: true, face: 'calm' }); }
  function ground(t) {                                                      // деревянный тротуар, лужи с отражением луны, колодец, ведро, бочка, газета, спящая собака
    rect(-300, 1600, 1680, 600, { wash: '#1e2030', washA: 1, line: false }); for (let q = 0; q < 12; q++) { pencil([[-200, 1620 + q * 26], [1300, 1620 + q * 26]], { w: 2, col: '#14141e', a: 0.7, pass2: false }); }
    for (let x = -100; x < 1300; x += 120) pencil([[x, 1600], [x, 1920]], { w: 1.4, col: '#14141e', a: 0.5, pass2: false });
    lightPool(860, 1700, 460, 140, 'rgba(255,200,120,0.45)', 0.6);
    for (const [x, y, w] of [[700, 1760, 120], [1000, 1860, 90]]) { blob([[x - w, y], [x - w * 0.4, y - 16], [x + w * 0.6, y - 12], [x + w, y + 4], [x, y + 14]], { wash: '#2a3456', washA: 1, w: 1.4, col: L }); ell(x + 10, y - 2, 12, 5, { wash: '#c8d8ff', washA: 0.8, line: false }); }
    push(1080, 1700, 0.8); rect(-70, -80, 140, 80, { wash: '#4a3a2e', washA: 1, w: 2, col: L }); for (const lx of [-60, 60]) pencil([[lx, -80], [lx, -240]], { w: 7, col: '#3a2e24', pass2: false }); pencil([[-70, -240], [70, -240]], { w: 7, col: '#3a2e24', pass2: false });
    shape([[-14, -170], [-18, -130], [18, -130], [14, -170]], { wash: '#6a6a6a', washA: 1, w: 1.4, col: L }); pencil([[0, -240], [0, -170]], { w: 2, col: '#8a8a8a', pass2: false }); pop();
    push(560, 1800, 0.8); shape([[-40, 0], [-46, -110], [46, -110], [40, 0]], { wash: '#5a3e2a', washA: 1, w: 2, col: L }); for (const yy of [-20, -90]) pencil([[-44, yy], [44, yy]], { w: 4, col: '#2a2a2a', pass2: false }); pop();
    push(420, 1860, 0.8, -0.2); rect(-60, -36, 120, 72, { wash: '#d8d0c0', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 5; q++) pencil([[-50, -24 + q * 12], [50, -24 + q * 12]], { w: 1.4, col: L, a: 0.4, pass2: false }); pop();
    push(860, 1680, 0.7); blob([[-70, 0], [-60, -40], [20, -50], [70, -30], [76, 0]], { wash: '#6a5040', washA: 1, w: 2, col: L }); blob([[50, -46], [90, -60], [110, -40], [96, -20], [60, -24]], { wash: '#6a5040', washA: 1, w: 2, col: L });
    if (t > EV.ip_shoot + 0.3) ell(98, -44, 4, 4, { wash: '#ffe080', washA: 1, line: false }); pop(); }
  function front(t) {                                                       // фонарь над Томом (керосиновый на столбе), ветки тополя, крапива
    push(990, 1720, 1.1, 0, -1); pencil([[0, 0], [0, -520]], { w: 10, col: '#14100e', pass2: false }); pencil([[0, -500], [70, -520]], { w: 6, col: '#14100e', pass2: false });
    shape([[50, -520], [90, -520], [100, -470], [40, -470]], { wash: '#ffd890', washA: 1, w: 2, col: L }); poly([[40, -520], [70, -550], [100, -520]], { wash: '#14100e', washA: 1, w: 1.6, col: L }); glow(70, -495, 160, '#ffc870', 0.4); pop();
    for (let q = 0; q < 26; q++) { const r = rng(47580 + q), x = r() * 1240 - 80, h = 80 + r() * 140, sw = Math.sin(t * 1.1 + q) * 6; blob([[x - 14, 1990], [x + sw, 1990 - h], [x + 14, 1990]], { wash: '#0e1a12', washA: 1, w: 1, col: '#1e2e22' }); }
    for (let q = 0; q < 8; q++) { const x = 1000 + q * 18, y = -40 + q * 40; blob([[x, y], [x + 60, y + 20], [x + 30, y + 40]], { wash: '#0a120c', washA: 1, line: false }); } }
  function hud(t) { ekPlate(t, EV.ip_tsar - 0.1, 540, 800, 1.1, '17 ИЮЛЯ 1918', 'НИКОЛАЙ II, СЕМЬЯ И СЛУГИ', { col: '#d84a3a', c2: '#ffd8c8', size: 52, size2: 32 }); }

  function people(t) {                                                      // ночная улица живёт: патруль с фонарём, извозчик, женщина в платке, сторож, собака
    const dt = t - S0.ipatiev;
    push(430 - dt * 22, 1452, 0.55, 0, -1);                                // извозчик: лошадь + пролётка, едет влево
    for (const [lx, ph] of [[-60, 0], [-40, 1.6], [50, 0.8], [70, 2.4]]) { const sw = Math.sin(t * 6 + ph) * 10; pencil([[lx, -120], [lx + sw, -60], [lx + sw * 0.6, 0]], { w: 7, col: '#2a1c12', pass2: false }); }
    ell(0, -150, 92, 46, { wash: '#4a3020', washA: 1, w: 2, col: L }); blob([[58, -176], [96, -252], [132, -244], [92, -146]], { wash: '#4a3020', washA: 1, w: 2, col: L }); ell(132, -244, 36, 20, { wash: '#4a3020', washA: 1, w: 2, col: L });
    pencil([[-88, -164], [-112, -96]], { w: 6, col: '#1a120c', pass2: false }); pencil([[110, -236], [-140, -170]], { w: 1.6, col: '#1a120c', pass2: false });
    rect(-300, -190, 170, 90, { wash: '#1e1a16', washA: 1, w: 2, col: L }); ell(-250, -80, 50, 50, { wash: '#14100c', washA: 1, w: 2, col: '#5a4a3a' }); for (let q = 0; q < 6; q++) pencil([[-250, -80], [-250 + Math.cos(q + t * 4) * 46, -80 + Math.sin(q + t * 4) * 46]], { w: 1.4, col: '#5a4a3a', pass2: false });
    human(-200, -180, 0.62, t, { body: '#2a2a3a', skin: '#c8a888', hat: 'brim', hatCol: '#1a1a1a', legs: '#2a2a2a', armR: 'hold', armL: 'hold', seed: 4768, beard: true, face: 'calm' }); pop();
    for (let q = 0; q < 3; q++) { const x = -80 + dt * 42 + q * 72; human(x, 1474, 0.5, t, { body: '#3a3a2e', skin: '#c8a888', hat: 'cap', hatCol: '#22221c', legs: '#2a2a24', armL: 'swing', armR: 'hold', prop: 'spear', seed: 4760 + q, face: 'calm' }); }
    const lx = -80 + dt * 42 + 160, ly = 1474 - 120; pencil([[lx, ly - 30], [lx, ly]], { w: 2, col: '#1a140e', pass2: false }); rect(lx - 9, ly, 18, 24, { wash: '#ffd890', washA: 1, w: 1.4, col: L }); glow(lx, ly + 12, 90, '#ffd890', 0.4);
    human(360 - dt * 26, 1488, 0.52, t, { body: '#5a3a4a', skin: '#e0c0a0', hat: 'scarf', hatCol: '#2a2a3a', long: 1, legs: '#2a2a2a', armL: 'hold', armR: 'swing', seed: 4765, flip: -1, face: 'calm' });
    human(196, 1470, 0.46, t, { body: '#4a4030', skin: '#c8a888', hat: 'fur', hatCol: '#3a3020', legs: '#2a2420', armR: 'hold', seed: 4766, beard: true, face: 'calm' });
    dogEK(740, 1574, 0.42, t, '#6a5a4a', 4767, { flip: -1 }); }
  WORLD.ipatiev = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(3.2, () => house(t)); lay(2.6, () => people(t)); lay(2.2, () => street(t)); lay(1.5, () => ground(t));
    lay(1, () => { castShadow(820, 1700, 120, 300, -0.9, 0.36, '#04040c'); cat(); }); lay(0.62, () => front(t));
    lay(2.6, () => motes(26, [0, 600, 1080, 1700], '#ffe8b0', t, 47620, { sp: 6, vx: 4, sz: 3, a: 0.5, wob: 30, add: true }));
    lay(12, () => rays(MOON[0], MOON[1], 2.2, 0.4, 1200, '#b8c8ff', 0.08, 5, t));
    scr(() => moodDark(560, 1250, 420, 1200, '#02030a', 0.55)); if (dark(t) > 0) scr(() => screenFill('#02030a', 0.28 * dark(t))); depthFog('#2a3456', 0.03);
  };
  DIR.ipatiev = {
    outfit: 'architect', light: { side: 1, rim: '#ffd890' }, grade: ['#0a1030', 0.08], hud,
    act: () => [[S0.ipatiev, 'cold'], [EV.ip_cellar, 'neutral'], [EV.ip_shoot, 'shock'], [EV.ip_tsar, 'scared'], [EV.ip_fam, 'neutral']],
    pose: (t, u, b) => { const w1 = clamp((t - S0.ipatiev - 0.2) / 0.9), hat = t > EV.ip_tsar - 0.2;
      return Object.assign(b, { x: lerp(1000, 820, sm(w1)), y: 1700, s: 0.92, walk: w1 > 0 && w1 < 1 ? t * 7 : 0, flip: true, look: t > EV.ip_cellar && t < EV.ip_tsar ? [0.9, 0.1] : [0.6, -0.2],
        hand: hat ? [60, -560] : t > EV.ip_cellar && t < EV.ip_shoot ? [200, -460] : [150, -300], point: t > EV.ip_cellar && t < EV.ip_shoot, squash: Math.abs(t - EV.ip_shoot - 0.25) < 0.1 ? 0.04 : 0 }); },
    cam: () => [[S0.ipatiev, 560, 960, 0.0], [EV.ip_cellar, 540, 1140, 0.14], [EV.ip_shoot + 0.2, 520, 1170, 0.18], [EV.ip_tsar, 540, 1000, 0.04], [S1.ipatiev, 560, 980, 0.08]]
  };
  TRANS_IN.ipatiev = { a: 0.1, b: 0.34, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(A, 0, 0); const yW = H * (1 - e * 1.15), P = new Path2D(); P.moveTo(0, H); for (let x = 0; x <= W; x += 40) P.lineTo(x, yW + Math.sin(x * 0.012 + t * 8) * 40); P.lineTo(W, H); P.closePath();
    ctx.save(); ctx.clip(P); ctx.drawImage(B, 0, 0); ctx.fillStyle = `rgba(4,6,14,${0.6 * (1 - e)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.strokeStyle = '#0a0c18'; ctx.lineWidth = 26; ctx.beginPath(); for (let x = 0; x <= W; x += 40) { const y = yW + Math.sin(x * 0.012 + t * 8) * 40; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }); } };
})();
