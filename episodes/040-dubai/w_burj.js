/* 040 — сцена `burj` (s7): «А Бурдж-Халифа названа в честь соседа: Абу-Даби спас стройку деньгами.»
   4 января 2010, ночь открытия: Бурдж-Халифа в огнях, салют по ярусам, фонтан внизу, толпа с телефонами, башни Даунтауна.
   Главный свет — огни башни и салют (золото, белое); второй — бирюза фонтана. На «Бурдж-Халифа» буквы «BURJ DUBAI» на табло
   переворачиваются в «BURJ KHALIFA»; на «соседа» — карта-врезка «ДУБАЙ ← АБУ-ДАБИ», по стрелке летит мешок денег; на «спас» — салют. */
(() => {
  const L = DBC.ink, GR = 1560;
  EV.bj_name = wtk('s7', 'Бурдж-Халифа'); EV.bj_ngh = wtk('s7', 'соседа:'); EV.bj_save = wtk('s7', 'спас'); EV.bj_money = wtk('s7', 'деньгами.');
  KEYW.push('соседа:', 'деньгами.');
  function sky(t) { vgrad(-900, 1300, ['#0a0e2a', '#1a1a4a', '#3a2a5a'], 1); const r = rng(40500); for (let i = 0; i < 50; i++) { ctx.fillStyle = 'rgba(255,255,240,0.5)'; ctx.fillRect(r() * 1600 - 260, r() * 600 - 200, 3, 3); }
    if (t > EV.bj_save - 0.1) for (let f = 0; f < 6; f++) { const ph = ((t - EV.bj_save) * 0.9 + f * 0.17) % 1, x = 300 + f * 120, y = 200 + (f % 3) * 100; for (let q = 0; q < 12; q++) { const a = q / 12 * 6.283; pencil([[x, y], [x + Math.cos(a) * ph * 160, y + Math.sin(a) * ph * 160 + ph * ph * 40]], { w: 3, col: ['#ffd24a', '#ffffff', '#ff8ac8'][f % 3], a: 1 - ph, pass2: false }); } } }
  function down(t) {                                                 // башня, Даунтаун, фонтан
    const T = [[-460, 560, '#2a3a6a'], [-280, 700, '#3a4a7a'], [1060, 620, '#2a3a6a'], [1240, 760, '#3a4a7a'], [1420, 520, '#2a3a5a']]; T.forEach(([x, h, c]) => towerD(x, 1300, 160, h, c, t, { night: 1 }));
    burj(560, 1300, 0.8, t, { night: 1 }); if (t > EV.bj_save) for (let q = 0; q < 8; q++) { const on = Math.sin(t * 14 - q) > 0; glow(560 + (q % 2 ? 30 : -30), 1300 - q * 160, 60, on ? 'rgba(255,220,140,1)' : 'rgba(255,255,255,1)', 0.25); }
    push(560, 1360, 1); rect(-420, -30, 840, 60, { wash: '#1a4a6a', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) { const h = 80 + Math.abs(Math.sin(t * 3 + q * 0.7)) * 160; pencil([[-390 + q * 60, -20], [-390 + q * 60 + Math.sin(t + q) * 10, -20 - h]], { w: 6, col: '#c8f8ff', a: 0.8, pass2: false }); } glow(0, -100, 300, 'rgba(120,240,255,1)', 0.18); pop();
    push(560, 1180, 1); rect(-260, -50, 520, 100, { wash: '#141018', washA: 0.95, w: 3, col: DBC.gold }); const flip = t > EV.bj_name ? sm(clamp((t - EV.bj_name) / 0.4)) : 0;
    ctx.save(); ctx.scale(1, Math.abs(1 - flip * 2) + 0.01); txt(flip < 0.5 ? 'BURJ DUBAI' : 'BURJ KHALIFA', 0, 6, 54, { col: DBC.gold, font: 'Osw' }); ctx.restore(); pop();
  }
  function crowd_(t) {                                               // толпа с телефонами, ограждение, флажки
    rect(-900, GR - 40, 2900, 900, { wash: '#3a3448', washA: 1, w: 2, col: L }); for (let q = 0; q < 18; q++) for (let r2 = 0; r2 < 7; r2++) rect(-700 + q * 140 + (r2 % 2) * 70, GR - 30 + r2 * 70, 130, 62, { wash: (q + r2) % 3 ? '#4a4458' : '#2e2a3a', washA: 1, w: 1, col: '#1e1a28' });
    for (let q = 0; q < 9; q++) { const x = -360 + q * 160 + (q > 3 ? 160 : 0); human(x, GR + 10 + (q % 2) * 30, 0.72, t, { body: ['#e83a5a', '#f4f0e8', '#3a6ac8', '#e8b030', '#2a8a6a', '#8a4a8a'][q % 6], hat: ['turban', 'cap', 'scarf', undefined][q % 4], hatCol: '#f4f0e8', long: q % 4 === 2 ? 1 : undefined, legs: '#2a2a36', armR: 'up', prop: q % 2 ? 'phone' : undefined, seed: 40510 + q, face: t > EV.bj_save ? 'grin' : 'smile', flip: x > 560 ? -1 : 1 }); }
    for (let q = 0; q < 10; q++) { pencil([[-700 + q * 260, GR + 60], [-700 + q * 260, GR - 60]], { w: 4, col: '#8a8a8a', pass2: false }); } pencil([[-700, GR - 50], [2000, GR - 50]], { w: 3, col: DBC.gold, pass2: false });
    lightPool(560, GR + 40, 900, 160, 'rgba(255,220,140,1)', 0.25); castShadow(330, GR + 120, 100, 400, 0.5, 0.3);
  }
  function hud(t) {
    if (t > EV.bj_ngh - 0.1) { const k = popK(t, EV.bj_ngh - 0.1, 0.3), a = clamp((t - EV.bj_ngh) / 0.9); push(720, 1040, 0.85 * k, 0.03); rect(-230, -150, 460, 300, { wash: '#e8d8b0', washA: 1, w: 3, col: L }); rect(-230, 40, 460, 110, { wash: '#2a8ab0', washA: 1, line: false });
      ell(140, -40, 16, 16, { wash: DBC.gold, washA: 1, w: 2, col: L }); txt('ДУБАЙ', 140, -84, 30, { col: L, font: 'Osw' }); ell(-140, 20, 16, 16, { wash: DBC.green, washA: 1, w: 2, col: L }); txt('АБУ-ДАБИ', -140, -20, 30, { col: L, font: 'Osw' });
      pencil([[-120, 14], [lerp(-120, 120, a), lerp(14, -34, a)]], { w: 6, col: DBC.green, pass2: false, gap: true }); push(lerp(-120, 120, a), lerp(14, -34, a) - 30, 1); blob([[-26, 20], [-30, -10], [-10, -30], [10, -30], [30, -10], [26, 20]], { wash: '#c8a060', washA: 1, w: 2, col: L }); txt('$', 0, 0, 30, { col: DBC.green, font: 'Osw' }); pop();
      if (t > EV.bj_money - 0.1) txt('СПАС СТРОЙКУ', 0, 110, 36, { col: '#ffffff', font: 'Osw' }); pop(); } }
  function front(t) { palmD(-250, 2150, 1300, t, 5); palmD(1340, 2150, 1200, t, 6); motes(20, [-100, 300, 1200, 1500], '#ffe8a0', t, 40520, { sp: 6, vx: 2, sz: 4, a: 0.6, wob: 10 }); }
  function extras(t) {                                              // средний план: мост-переход с людьми, лимузины, камеры ТВ, воздушные шары
    rect(-900, 1420, 2900, 40, { wash: '#4a4a5a', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) human(-500 + q * 200, 1420, 0.4, t, { body: ['#e83a5a', '#f4f0e8', '#3a6ac8', '#e8b030'][q % 4], legs: '#2a2a36', armR: 'up', prop: q % 2 ? 'phone' : undefined, seed: 40540 + q, face: 'grin' });
    for (let c = 0; c < 2; c++) { push(-300 + c * 1500, 1470, 0.6, 0, c ? -1 : 1); blob([[-180, 0], [-170, -40], [-100, -70], [100, -70], [170, -40], [180, 0]], { wash: '#141018', washA: 1, w: 2, col: L }); for (const d of [-110, 110]) ell(d, 4, 24, 24, { wash: '#2a2a2a', washA: 1, line: false }); pop(); }
    push(1120, 1500, 1); for (const d of [-30, 0, 30]) pencil([[0, -150], [d, 0]], { w: 4, col: '#2a2a2a', pass2: false }); rect(-50, -200, 100, 60, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); ell(60, -170, 22, 22, { wash: '#4a6a8a', washA: 1, w: 2, col: L }); pop();
    for (let q = 0; q < 5; q++) { const x = -200 + q * 300 + Math.sin(t + q) * 20, y = 900 - ((t * 30 + q * 100) % 500); pencil([[x, y + 40], [x, y + 140]], { w: 1.4, col: '#c8c8c8', pass2: false }); ell(x, y, 26, 32, { wash: ['#e83a5a', '#e8b030', '#2a6ad8'][q % 3], washA: 1, w: 1.4, col: L }); }
  }
  function extras2(t) {                                             // дальний план: прожекторы, дроны-огни, отель-парус, вывески ТЦ
    for (let q = 0; q < 4; q++) { const a = -1.2 + q * 0.6 + Math.sin(t * 0.8 + q) * 0.3; push(-200 + q * 500, 1300, 1, a); poly([[-10, 0], [10, 0], [110, -1500], [-110, -1500]], { wash: '#c8e0ff', washA: 0.1, line: false }); pop(); }
    sailHotel(-300, 1300, 0.4, t, { night: 1 }); for (let q = 0; q < 6; q++) { push(-100 + q * 260, 1290, 0.5); rect(-30, -60, 60, 60, { wash: '#2a2a3a', washA: 1, w: 1.4, col: L }); ell(0, -80, 40, 30, { wash: ['#e83a5a', '#e8b030', '#4ad0f0'][q % 3], washA: 0.8, w: 1, col: L }); pop(); } for (let q = 0; q < 24; q++) { const x = 200 + (q % 8) * 90 + Math.sin(t + q) * 10, y = 300 + Math.floor(q / 8) * 70; ell(x, y, 5, 5, { wash: ['#ffd24a', '#4ad0f0', '#ff8ac8'][q % 3], washA: 1, line: false }); }
    for (let q = 0; q < 3; q++) { push(-500 + q * 700, 1300, 1); rect(-120, -60, 240, 60, { wash: '#1a1a2a', washA: 1, w: 2, col: L }); txt(['MALL', 'SOUK', 'OPERA'][q], 0, -26, 34, { col: ['#ff8ac8', '#ffd24a', '#4ad0f0'][q], font: 'Osw' }); pop(); }
  }
  WORLD.burj = (t, u, cat) => { lay(40, () => sky(t)); lay(6, () => down(t)); lay(2.2, () => extras(t)); lay(5, () => extras2(t)); lay(1, () => { crowd_(t); cat(); }); lay(0.62, () => front(t)); if (t > EV.bj_save && t < EV.bj_save + 0.2) screenFill('#fff4d0', 0.3 * (1 - (t - EV.bj_save) / 0.2), 'lighter'); };
  DIR.burj = {
    outfit: 'tux', light: { side: 1, rim: '#ffd890' }, grade: ['#1a0a2a', 0.06], hud,
    act: () => [[S0.burj, 'awe'], [EV.bj_name, 'smug'], [EV.bj_ngh, 'sideeye'], [EV.bj_save, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, prop: 'goblet', hand: t > EV.bj_save ? [200, -420] : [180, -300], look: t > EV.bj_ngh ? [0.9, -0.2] : [0.4, -0.9], point: t > EV.bj_name && t < EV.bj_ngh }),
    cam: () => [[S0.burj, 560, 780, -0.14], [EV.bj_name, 560, 1060, 0.0, 'x'], [EV.bj_ngh, 600, 1120, 0.04], [EV.bj_save, 560, 1000, -0.04, 'x'], [S1.burj, 560, 1000, -0.02]]
  };
  TRANS_IN.burj = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI), r = rng(40530); for (let f = 0; f < 5; f++) { const x = r() * W, y = r() * H * 0.7; for (let q = 0; q < 14; q++) { const ang = q / 14 * 6.283; pencil([[x, y], [x + Math.cos(ang) * 300 * a, y + Math.sin(ang) * 300 * a]], { w: 5, col: ['#ffd24a', '#ffffff', '#ff8ac8'][f % 3], a, pass2: false }); } } }); } };
})();
