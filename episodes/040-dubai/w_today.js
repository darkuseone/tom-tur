/* 040 — сцена `today` (t1): «Сейчас тут почти четыре миллиона — и девять из десяти приезжие.»
   2024, станция метро на эстакаде у Шейх-Зайед-роуд: поезд без машиниста, стеклянные башни, на платформе люди со всего мира (разные костюмы),
   чемоданы, курьер на самокате. Главный свет — яркий день, блики на стекле; второй — холодные тени под эстакадой.
   На «четыре миллиона» — счётчик 59 000 → 3 825 000; на «девять из десяти» — инфографика: 10 фигурок, 9 подсвечены «ПРИЕЗЖИЕ», 1 — «МЕСТНЫЙ». */
(() => {
  const L = DBC.ink, GR = 1560, SUN = [960, 360];
  EV.td_mil = wtk('t1', 'миллиона'); EV.td_nine = wtk('t1', 'девять'); EV.td_come = wtk('t1', 'приезжие.');
  KEYW.push('миллиона', 'приезжие.');
  function sky(t) { vgrad(-900, 1300, ['#3a8ad8', '#8ac0e8', '#e8f0f4'], 1); glow(SUN[0], SUN[1], 220, 'rgba(255,250,230,1)', 0.35); ell(SUN[0], SUN[1], 56, 56, { wash: '#fffbe8', washA: 1, line: false }); }
  function city(t) { burj(200, 1200, 0.55, t); const T = [[-420, 640, '#5a8ac0'], [400, 760, '#7aa8d8'], [580, 560, '#4a7ab0'], [760, 820, '#8ab8e0'], [960, 600, '#5a90c8'], [1140, 700, '#6aa0d0'], [1320, 540, '#4a80b8']]; T.forEach(([x, h, c], i) => towerD(x, 1200, 160, h, c, t, { top: i % 3 === 1 ? 70 : 0 })); depthFog('#e8f0f8', 0.08); }
  function metro(t) {                                                // эстакада, станция-«ракушка», поезд, дорога внизу
    rect(-900, 1180, 2900, 40, { wash: '#c8c8c8', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) rect(-700 + q * 330, 1220, 60, 200, { wash: '#b8b8b8', washA: 1, w: 2, col: L });
    push(540, 1180, 1); blob([[-420, 0], [-380, -200], [-200, -280], [200, -280], [380, -200], [420, 0]], { wash: '#d8e0e8', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 8; q++) pencil([[-360 + q * 100, -10], [-300 + q * 80, -260]], { w: 2, col: '#8aa0b8', pass2: false }); pop();
    const tx = lerp(1700, -200, sm(clamp((t - S0.today) / 3))); push(tx, 1170, 1); rect(-500, -140, 1000, 120, { wash: '#e8e8ec', washA: 1, w: 2, col: L }); rect(-500, -60, 1000, 16, { wash: DBC.red, washA: 1, line: false }); for (let q = 0; q < 10; q++) rect(-480 + q * 98, -126, 76, 56, { wash: '#3a5a7a', washA: 1, w: 1, col: L }); pop();
    rect(-900, 1420, 2900, 120, { wash: '#4a4a50', washA: 1, w: 2, col: L }); for (let c = 0; c < 5; c++) { const dir = c % 2 ? -1 : 1, x = ((t * (300 + c * 40) * dir + c * 600) % 2600 + 2600) % 2600 - 800; push(x, 1490, 0.6, 0, dir); blob([[-110, 0], [-100, -40], [-40, -70], [50, -70], [100, -40], [110, 0]], { wash: ['#f4f0e8', '#1a1a1a', '#c8282a', '#e8b030', '#4a8ad8'][c], washA: 1, w: 2, col: L }); pop(); }
  }
  function platform(t) {                                             // платформа: люди со всего мира, чемоданы, самокат, скамья, автомат
    rect(-900, GR - 40, 2900, 900, { wash: '#d8d4cc', washA: 1, w: 2, col: L }); for (let q = 0; q < 16; q++) pencil([[-800 + q * 170, GR - 40], [-860 + q * 170, 2300]], { w: 1.4, col: '#b8b4ac', pass2: false }); pencil([[-900, GR - 20], [2000, GR - 20]], { w: 10, col: '#e8b030', pass2: false });
    const P = [[60, '#f4f0e8', 'turban', '#f4f0e8', 1], [200, '#1a1a1a', 'scarf', '#1a1a1a', 1], [520, '#e8781a', undefined, null, 0], [660, '#2a6ad8', 'cap', '#e8283a', 0], [820, '#c84a8a', 'scarf', '#e8b030', 1], [980, '#3a8a5a', 'brim', '#f4f0e8', 0], [1140, '#e8e0d0', 'turban', '#e8b030', 1], [-160, '#8a4a2a', 'cap', '#2a2a2a', 0]];
    P.forEach(([x, c, h, hc, lng], i) => human(x, GR + 30 + (i % 2) * 40, 0.8, t, { body: c, hat: h, hatCol: hc || '#2a2a2a', long: lng || undefined, legs: '#2a2a36', armR: i % 3 === 0 ? 'hold' : (i % 3 === 1 ? 'up' : 'swing'), prop: i % 3 === 1 ? 'phone' : undefined, seed: 40700 + i, face: 'smile', flip: x > 500 ? -1 : 1 }));
    for (let q = 0; q < 3; q++) { push(140 + q * 420, GR + 120, 1); rect(-30, -70, 60, 70, { wash: ['#c8282a', '#2a6ad8', '#e8b030'][q], washA: 1, w: 2, col: L }); pencil([[-14, -70], [-14, -100], [14, -100], [14, -70]], { w: 4, col: '#3a3a3a', pass2: false }); pop(); }
    const sx = lerp(1500, -400, ((t - S0.today) * 0.25) % 1); push(sx, GR + 260, 0.85, 0, -1); pencil([[-60, 0], [60, 0], [70, -140]], { w: 6, col: '#3a3a3a', pass2: false }); for (const d of [-60, 60]) ell(d, 0, 16, 16, { wash: '#1a1a1a', washA: 1, line: false }); human(0, 0, 0.8, t, { body: '#2a8a4a', hat: 'helmet', hatCol: '#2a8a4a', legs: '#2a2a2a', armR: 'hold', seed: 40710, face: 'smile' }); rect(-70, -260, 70, 60, { wash: '#2a8a4a', washA: 1, w: 1.4, col: L }); pop();
    castShadow(330, GR + 120, 100, 300, -0.2, 0.3); lightPool(540, GR + 60, 900, 160, 'rgba(255,250,230,1)', 0.2);
  }
  function hud(t) {
    if (t > EV.td_mil - 0.15 && t < EV.td_nine) { const k = popK(t, EV.td_mil - 0.15, 0.3), g = sm(clamp((t - EV.td_mil) / 0.7)), n = Math.round(lerp(59000, 3825000, g)); push(720, 1060, 0.85 * k, -0.03); rect(-250, -70, 500, 140, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: DBC.gold }); txt(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), 0, -10, 60, { col: DBC.gold, font: 'Osw' }); txt('ЖИТЕЛЕЙ · 2024', 0, 44, 26, { col: '#f4e8d0', font: 'Osw' }); pop(); }
    if (t > EV.td_nine - 0.1) { const k = popK(t, EV.td_nine - 0.1, 0.3); push(720, 1060, 0.85 * k, 0.02); rect(-250, -120, 500, 240, { wash: '#f4ecd8', washA: 1, w: 3, col: L });
      for (let q = 0; q < 10; q++) { const x = -200 + q * 44, on = q < 9 && t > EV.td_nine + q * 0.05; ell(x, -50, 14, 14, { wash: on ? DBC.gold : '#8a8a8a', washA: 1, w: 1.4, col: L }); blob([[x - 18, 20], [x - 14, -30], [x + 14, -30], [x + 18, 20]], { wash: on ? DBC.gold : '#2a8a4a', washA: 1, w: 1.4, col: L }); }
      txt('9 ИЗ 10 — ПРИЕЗЖИЕ', 0, 80, 38, { col: L, font: 'Osw' }); pop(); } }
  function front(t) { push(-260, 1000, 1); rect(-60, -900, 120, 2300, { wash: '#b8b8b8', washA: 1, w: 2, col: L }); pop(); palmD(1340, 2150, 1200, t, 8); }
  function extras(t) {                                              // витрины ТЦ под эстакадой, туристы с пакетами, полицейский на скутере, такси
    for (let q = 0; q < 5; q++) { const x = -500 + q * 340; rect(x, 1240, 300, 170, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); rect(x + 10, 1260, 280, 110, { wash: ['#e8b030', '#c84a8a', '#2a8ad8', '#2a8a4a', '#e86a4a'][q], washA: 0.7, w: 1.4, col: L }); txt(['GOLD', 'SALE', 'MALL', 'CAFE', 'SPICE'][q], x + 150, 1390, 30, { col: L, font: 'Osw' }); }
    for (let q = 0; q < 3; q++) human(-300 + q * 600, 1440, 0.55, t, { body: ['#e8b030', '#2a6ad8', '#e83a5a'][q], hat: 'cap', hatCol: '#f4f0e8', legs: '#2a2a36', armR: 'hold', seed: 40730 + q, face: 'smile' });
    const px = lerp(1500, -400, ((t - S0.today) * 0.3) % 1); push(px, 1500, 0.6, 0, -1); for (const d of [-50, 50]) ell(d, 0, 22, 22, { wash: '#1a1a1a', washA: 1, line: false }); blob([[-70, -10], [-50, -60], [60, -60], [70, -10]], { wash: '#f4f0e8', washA: 1, w: 2, col: L }); human(0, -40, 0.9, t, { body: '#3a4a6a', hat: 'police', hatCol: '#3a4a6a', legs: '#2a2a3a', armR: 'hold', seed: 40733, face: 'calm' }); pop();
  }
  function extras2(t) {                                             // небо: самолёт Emirates-подобный (без логотипа), вертолёт, рекламный щит
    const px = lerp(1500, -400, ((t - S0.today) * 0.12) % 1); push(px, 420, 0.6, 0.04, -1); blob([[-140, 0], [120, -6], [150, 4], [-130, 14]], { wash: '#f4f0e8', washA: 1, w: 2, col: L }); poly([[-10, 0], [50, -80], [74, -80], [36, 4]], { wash: '#e8e0d8', washA: 1, w: 1.4, col: L }); poly([[-120, 0], [-150, -46], [-126, -46], [-96, 2]], { wash: DBC.red, washA: 1, w: 1.2, col: L }); pop();
    push(900, 1100, 1); rect(-150, -120, 300, 120, { wash: '#1a1a2a', washA: 1, w: 2, col: L }); txt('EXPO', 0, -76, 40, { col: DBC.gold, font: 'Osw' }); txt('WELCOME', 0, -30, 30, { col: '#f4f0e8', font: 'Osw' }); pencil([[0, 0], [0, 100]], { w: 10, col: '#6a6a6a', pass2: false }); pop();
  }
  WORLD.today = (t, u, cat) => { lay(40, () => sky(t)); lay(14, () => city(t)); lay(4, () => metro(t)); lay(1.8, () => extras(t)); lay(8, () => extras2(t)); lay(1, () => { platform(t); cat(); }); lay(0.62, () => front(t)); lay(2.4, () => motes(12, [-100, 600, 1200, 1600], '#ffffff', t, 40720, { sp: 1, vx: 2, sz: 3, a: 0.4, wob: 10 })); };
  DIR.today = {
    outfit: 'hoodieDB', light: { side: 1, rim: '#fff0c8' }, grade: ['#1a2a3a', 0.04], hud,
    act: () => [[S0.today, 'awe'], [EV.td_mil, 'shock'], [EV.td_nine, 'smug'], [EV.td_come, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 320, y: GR + 130, s: 1.0, hand: [180, -300], look: [0.8, -0.3], point: t > EV.td_nine }),
    cam: () => [[S0.today, 560, 1080, -0.04], [EV.td_mil, 580, 1040, 0.0, 'x'], [EV.td_nine, 600, 1100, 0.04], [S1.today, 600, 1100, 0.06]]
  };
  TRANS_IN.today = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI); for (let q = 0; q < 8; q++) { const x = lerp(-400, W + 400, (e + q * 0.12) % 1); poly([[x, 0], [x + 120, 0], [x - 280, H], [x - 400, H]], { wash: '#e8f4ff', washA: a * 0.8, line: false }); } }); } };
})();
