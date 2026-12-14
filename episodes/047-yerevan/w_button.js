/* 047 — финал, сегодня. Закат с верхней террасы Каскада: солнце садится справа (главный свет), Арарат на горизонте
   горит розовым (альпенглоу — якорь выпуска в последний раз), внизу — город из туфа, круглая опера, зажигаются окна,
   по ступеням Каскада вниз уходят террасы с фонтанами и скульптурами. На террасе — туристы фотографируют гору, пара,
   ребёнок с шаром, музыкант с дудуком, продавец кукурузы, собака. Том в худи «ЕРЕВАН» поворачивается к камере:
   «А твой город старше Рима?» — каменный «ЧЕК № 7: ТВОЙ ГОРОД — ??? ЛЕТ»; на «Пиши» — «ПОДПИШИСЬ» (одна концовка). */
(() => {
  const L = YC.ink, SUN = [960, 820];
  EV.bt_you = WT('x1', 'твой');

  function sky(t) { vgrad(-300, 1100, ['#2a2a5a', '#6a4a7a', '#d86a7a', '#f8a060', '#ffd890'], 1); glow(SUN[0], SUN[1], 300, '#ffd090', 0.6); ell(SUN[0], SUN[1], 66, 66, { wash: '#fff0c0', washA: 1, line: false });
    for (let i = 0; i < 5; i++) { const r = rng(5900 + i), x = ((r() * 1300 + t * 10) % 1500) - 200, y = 300 + i * 80; blob([[x, y], [x + 220, y - 22], [x + 460, y], [x + 360, y + 30], [x + 60, y + 30]], { wash: i % 2 ? '#f8a8a0' : '#b86a9a', washA: 0.55, line: false }); }
    for (let i = 0; i < 5; i++) { const x = ((i * 240 + t * 35) % 1300) - 100, y = 560 + i * 26 + Math.sin(t * 3 + i) * 6; pencil([[x - 11, y], [x, y + 6], [x + 11, y]], { w: 3, col: '#2a1a30', pass2: false }); } }
  function city(t) {                                                          // город внизу: туфовые кварталы, опера, окна загораются, тополя
    blob([[-300, 1040], [1400, 1030], [1400, 1300], [-300, 1300]], { wash: '#7a5a6a', washA: 1, w: 1.4, col: L, a: 0.4 });
    for (let i = 0; i < 22; i++) { const r = rng(5910 + i), x = -120 + i * 62, h = 40 + r() * 70, y = 1080 + (i % 3) * 30; rect(x, y - h, 56, h, { wash: [YC.tuff, '#c88a8a', YC.tuffO, '#a8707a'][i % 4], washA: 1, w: 1, col: L, a: 0.5 });
      for (let w = 0; w < 3; w++) if (hsh(i, w) % 3) rect(x + 8 + w * 16, y - h + 12, 8, 10, { wash: '#ffd890', washA: 0.9, line: false }); }
    push(300, 1140, 0.7); ell(0, -60, 150, 50, { wash: YC.tuffL, washA: 1, w: 2, col: L }); rect(-150, -60, 300, 60, { wash: YC.tuff, washA: 1, w: 2, col: L }); for (let i = 0; i < 8; i++) rect(-130 + i * 36, -50, 14, 40, { wash: '#ffd890', washA: 0.8, line: false }); pop();
    for (let i = 0; i < 12; i++) { const x = -40 + i * 100; pencil([[x, 1200], [x, 1150]], { w: 3, col: '#2a1a14', pass2: false }); ell(x, 1140, 12, 30, { wash: '#3a5a3a', washA: 1, w: 1, col: YC.greenD }); } }
  function cascade(t) {                                                       // ступени Каскада уходят вниз к городу: террасы, фонтаны, скульптуры
    const top = 1560, bot = 1200;
    for (let i = 0; i < 9; i++) { const k0 = i / 9, k1 = (i + 1) / 9, y0 = lerp(top, bot, k0), y1 = lerp(top, bot, k1), w0 = lerp(560, 160, k0), w1 = lerp(560, 160, k1);
      poly([[540 - w0, y0], [540 + w0, y0], [540 + w1, y1], [540 - w1, y1]], { wash: i % 2 ? '#e8c8b0' : '#d8b098', washA: 1, w: 1.4, col: L, a: 0.6 });
      if (i % 3 === 1) { rect(540 - w0 * 0.3, y0 - 10, w0 * 0.6, 8, { wash: '#6aa8c8', washA: 1, line: false }); for (let j = 0; j < 6; j++) { const x = 540 - w0 * 0.28 + j * w0 * 0.11; pencil([[x, y0 - 10], [x, y0 - 10 - 26 * (1 - k0) - Math.sin(t * 9 + j) * 4]], { w: 2, col: '#e8f6ff', a: 0.8, pass2: false }); } } }
    for (const sd of [-1, 1]) { const pts = [[540 + sd * 560, top], [540 + sd * 160, bot]]; pencil(pts, { w: 4, col: '#8a6a5a', pass2: false }); for (let i = 0; i < 6; i++) { const k = i / 6, x = lerp(540 + sd * 600, 540 + sd * 180, k), y = lerp(top - 20, bot - 10, k); ell(x, y - 30 * (1 - k * 0.6), 14 * (1 - k * 0.5), 30 * (1 - k * 0.5), { wash: '#3a6a3a', washA: 1, w: 1, col: YC.greenD }); } }
    push(540, 1370, 0.6); rect(-20, -80, 40, 80, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); ell(0, -110, 40, 36, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); pop();
    for (let i = 0; i < 4; i++) human(400 + i * 90, 1430 - i * 30, 0.22 - i * 0.02, t, { body: ['#e85a4a', '#3a8ae0', '#f2ece0', '#2aa870'][i], skin: '#e2b48e', hat: ['cap', 'none', 'scarf', 'cap'][i], legs: '#3a3a4a', seed: 5920 + i, face: 'smile', flip: i % 2 ? -1 : 1 }); }
  function terrace(t) {                                                       // верхняя терраса: туристы, пара, ребёнок с шаром, дудук, кукуруза, собака
    rect(-300, 1560, 1680, 600, { wash: '#d8b8a0', washA: 1, line: false }); for (let i = 0; i < 8; i++) pencil([[-200, 1590 + i * 44], [1300, 1590 + i * 44]], { w: 1.4, col: '#a88a78', a: 0.6, pass2: false }); for (let i = 0; i < 26; i++) pencil([[-200 + i * 60, 1560], [-300 + i * 70, 1920]], { w: 1.2, col: '#a88a78', a: 0.5, pass2: false });
    for (let i = 0; i < 24; i++) { const x = -100 + i * 56; rect(x, 1500, 14, 60, { wash: '#e8d0b8', washA: 1, w: 1.2, col: L }); } rect(-200, 1490, 1500, 16, { wash: '#c8a088', washA: 1, w: 1.6, col: L });
    human(520, 1620, 0.5, t, { body: '#e8b030', skin: '#e2b48e', hat: 'cap', legs: '#3a3a5a', armR: 'hold', prop: 'phone', seed: 5930, face: 'smile' });
    human(620, 1630, 0.48, t, { body: '#3a8ae0', skin: '#c89878', hat: 'none', legs: '#2a2a3a', armR: 'point', seed: 5931, face: 'grin' }); human(690, 1632, 0.46, t, { body: '#e85a8a', skin: '#e2b48e', hat: 'bun', legs: '#2a2a3a', armL: 'hold', seed: 5932, face: 'smile', long: 1 });
    human(460, 1660, 0.34, t, { body: '#2aa870', skin: '#e2b48e', hat: 'cap', legs: '#2a2a3a', armR: 'up', seed: 5933, face: 'grin' }); pencil([[478, 1520], [482, 1440 + Math.sin(t * 2) * 6]], { w: 1.4, col: L, pass2: false }); ell(484, 1420 + Math.sin(t * 2) * 6, 24, 30, { wash: '#e83a3a', washA: 1, w: 1.4, col: L });
    human(860, 1650, 0.5, t, { body: '#4a3a3a', skin: '#d8a070', hat: 'fur', legs: '#2a2a2a', armL: 'hold', armR: 'hold', prop: 'stick', propAng: -1.3, seed: 5934, face: 'calm', beard: 1, flip: -1 });
    push(1000, 1660, 0.75); rect(-60, -90, 120, 70, { wash: '#8a5a2a', washA: 1, w: 2, col: L }); for (let i = 0; i < 4; i++) ell(-40 + i * 26, -100, 10, 22, { wash: '#f2c040', washA: 1, w: 1.2, col: L }); for (const wx of [-40, 40]) ell(wx, -14, 16, 16, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); pop();
    human(1060, 1690, 0.46, t, { body: '#6a6a7a', skin: '#d8a070', hat: 'cap', legs: '#2a2a2a', armR: 'hold', seed: 5935, face: 'smile', flip: -1 });
    push(760, 1760, 0.6); blob([[-60, -30], [40, -36], [60, -10], [40, 6], [-50, 6]], { wash: '#e8d8b8', washA: 1, w: 2, col: L }); ell(66, -40, 22, 18, { wash: '#e8d8b8', washA: 1, w: 2, col: L }); for (const lx of [-40, -20, 20, 40]) pencil([[lx, 4], [lx, 40]], { w: 5, col: '#c8b898', pass2: false }); pencil([[-60, -24], [-90, -50 + Math.sin(t * 10) * 10]], { w: 5, col: '#e8d8b8', pass2: false }); pop();
    lightPool(SUN[0] - 300, 1700, 640, 170, 'rgba(255,200,140,0.5)', 0.6); }
  function front(t) { push(-20, 1920, 1.2); rect(0, -260, 120, 260, { wash: '#e8d0b8', washA: 1, w: 3, col: L }); rect(-10, -290, 140, 34, { wash: '#c8a088', washA: 1, w: 2, col: L }); pop();
    push(1090, 1920, 1.2); rect(-120, -260, 120, 260, { wash: '#e8d0b8', washA: 1, w: 3, col: L }); rect(-130, -290, 140, 34, { wash: '#c8a088', washA: 1, w: 2, col: L }); pop();
    for (let i = 0; i < 8; i++) { const r = rng(5940 + i), x = 140 + r() * 120 + (i > 3 ? 680 : 0); ell(x, 1900, 40, 30, { wash: i % 2 ? '#3a6a2a' : '#4a7a3a', washA: 1, w: 1.2, col: YC.greenD }); if (i % 2) ell(x, 1880, 9, 9, { wash: '#ffd040', washA: 1, w: 1, col: L }); } }

  WORLD.button = (t, u, cat) => {
    lay(40, () => sky(t)); lay(24, () => ararat(560, 1060, 0.95, t, { side: -1, glowSnow: 1, glowCol: '#ff9a9a', cloud: 0.25, col: '#8a7aa8' })); lay(12, () => city(t));
    lay(20, () => rays(SUN[0], SUN[1], 3.4, 0.8, 1500, '#ffd090', 0.12, 7, t)); lay(5, () => cascade(t)); lay(1.6, () => terrace(t));
    lay(1, () => { castShadow(300, 1700, 120, 320, -0.9, 0.3, '#2a1030'); cat(); }); lay(0.6, () => front(t));
    lay(2.4, () => motes(26, [0, 800, 1080, 1700], '#ffe0b0', t, 5950, { sp: 5, vx: 8, sz: 3, a: 0.45, wob: 20, add: true }));
    scr(() => moodDark(540, 1200, 620, 1300, '#140a1e', 0.3)); depthFog('#e8a090', 0.03);
  };
  DIR.button = {
    outfit: 'hoodieYER', light: { side: 1, rim: '#ffc090' }, grade: ['#4a2a4a', 0.05],
    hud: t => stoneCheck(t, EV.bt_you, 820, 790, [['ТВОЙ ГОРОД', '#3a2416', 38], ['??? ЛЕТ', YC.pom, 56]], { head: 'ЧЕК № 7', seed: 5960, s: 0.9 }),
    act: () => [[S0.button, 'smug'], [EV.bt_you, 'wink'], [EV.endcard, 'grin']],
    pose: (t, u, b) => { const w = clamp((t - S0.button - 0.1) / 0.9);
      return Object.assign(b, { x: lerp(180, 290, sm(w)), y: 1700, s: 0.94, walk: w > 0 && w < 1 ? t * 8 : 0, look: t > EV.bt_you ? [0, 0] : [0.5, -0.5], point: t > EV.bt_you && t < EV.endcard, hand: [210, -360], prop: 'binoc', propAng: -0.2 }); },
    cam: () => [[S0.button, 540, 940, -0.04], [EV.bt_you, 560, 1000, 0.02], [S1.button, 560, 1010, 0.05]]
  };
  TRANS_IN.button = { a: 0.08, b: 0.3, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); for (let i = 0; i <= 12; i++) { const a = i / 12 * 6.283, rr = e * 1500 * (i % 2 ? 0.8 : 1); ctx.lineTo(540 + Math.cos(a) * rr, 1150 + Math.sin(a) * rr); } ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); }); } };   // штамп «+29» лопается звездой — за ним закат
})();
