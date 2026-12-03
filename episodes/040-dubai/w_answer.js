/* 040 — сцена `answer` (s6, ОТВЕТ): «Так нефть? Сегодня — меньше процента экономики. Дубай поднялся на торговле и портах.»
   Порт Джебель-Али на закате: ряды контейнеров, портальные краны, контейнеровозы, грузовики, над портом заходит на посадку самолёт,
   вдали силуэт Даунтауна. Главный свет — закатное солнце за кранами, контровой на Томе. На «нефть» Том держит крошечную бочку;
   на «Сегодня» (EV.answer) — круговая диаграмма: нефть — тонкая чёрная долька «< 1 %», остальное «ТОРГОВЛЯ · ЛОГИСТИКА · ТУРИЗМ»;
   на «портах» кран опускает контейнер с надписью «DUBAI», гудок судна. */
(() => {
  const L = DBC.ink, GR = 1560, SUN = [180, 760];
  EV.an_oil = wtk('s6', 'нефть?'); EV.answer = wtk('s6', 'Сегодня'); EV.an_trade = wtk('s6', 'торговле'); EV.an_port = wtk('s6', 'портах.');
  KEYW.push('экономики.', 'портах.');
  const lower = t => sm(clamp((t - EV.an_port + 0.2) / 0.8));
  function sky(t) { vgrad(-900, 1300, ['#3a4a8a', '#c87a7a', '#f8a868', '#ffd890'], 1); glow(SUN[0], SUN[1], 240, 'rgba(255,200,130,1)', 0.4); ell(SUN[0], SUN[1], 64, 64, { wash: '#fff0c8', washA: 1, line: false });
    const px = lerp(1400, -300, ((t - S0.answer) * 0.15) % 1); push(px, 380 + Math.sin(t) * 10, 0.7, 0.05, -1); blob([[-120, 0], [100, -6], [130, 4], [-110, 14]], { wash: '#f4f0e8', washA: 1, w: 2, col: L }); poly([[-10, 0], [40, -70], [60, -70], [30, 4]], { wash: '#e8e0d8', washA: 1, w: 1.4, col: L }); poly([[-100, 0], [-130, -40], [-110, -40], [-80, 2]], { wash: DBC.red, washA: 1, w: 1.2, col: L }); pop(); }
  function skyline(t) { burj(1100, 1180, 0.38, t); for (let q = 0; q < 7; q++) towerD(-300 + q * 180 + (q > 4 ? 240 : 0), 1180, 120, 240 + (q % 3) * 80, '#6a5a7a', t, {}); depthFog('#f8b890', 0.1); }
  function port(t) {                                                 // краны, контейнеры, суда, грузовики
    waterD(1210, t, { col: '#3a6a8a', d: '#1a4a6a', l: '#f8c890' });
    push(1180, 1240, 0.75, 0, -1); blob([[-420, -40], [420, -40], [460, -120], [-400, -120]], { wash: '#2a3a5a', washA: 1, w: 2.4, col: L }); for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) rect(-360 + c * 76, -170 - r * 50, 70, 46, { wash: ['#c8282a', '#2a6ad8', '#e8b030', '#2a8a4a', '#f4f0e8'][(r + c) % 5], washA: 1, w: 1.2, col: L }); rect(260, -300, 120, 140, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); pop();
    for (let q = 0; q < 3; q++) { const x = -200 + q * 420; push(x, 1240, 0.9); for (const d of [-80, 80]) pencil([[d, 0], [d, -520]], { w: 12, col: '#c84a2a', pass2: false }); pencil([[-80, -260], [80, -260]], { w: 8, col: '#c84a2a', pass2: false }); pencil([[-260, -520], [360, -520]], { w: 14, col: '#c84a2a', pass2: false }); rect(-40, -560, 100, 50, { wash: '#e8e0d0', washA: 1, w: 1.6, col: L });
      if (q === 1) { const lw = lower(t), cy = lerp(-480, -120, lw); pencil([[120, -520], [120, cy - 30]], { w: 2, col: '#2a2a2a', pass2: false }); rect(40, cy - 30, 160, 70, { wash: DBC.gold, washA: 1, w: 2, col: L }); txt('DUBAI', 120, cy + 6, 30, { col: L, font: 'Osw' }); } pop(); }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++) { if ((c + r * 3) % 7 === 0) continue; rect(-600 + c * 120, 1300 - r * 50, 112, 46, { wash: ['#c8282a', '#2a6ad8', '#e8b030', '#2a8a4a', '#8a4a8a'][(r * 2 + c) % 5], washA: 1, w: 1.2, col: L }); }
    for (let q = 0; q < 2; q++) { const x = ((t * (90 + q * 30) + q * 900) % 2400) - 700; push(x, 1340, 0.6); rect(-160, -110, 220, 80, { wash: DBC.red, washA: 1, w: 2, col: L }); rect(60, -100, 90, 70, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); for (const d of [-120, 0, 110]) ell(d, -20, 22, 22, { wash: '#1a1a1a', washA: 1, line: false }); pop(); }
    for (let q = 0; q < 4; q++) human(-100 + q * 260, 1340, 0.5, t, { body: '#e8781a', hat: 'helmet', hatCol: '#f4f0e8', legs: '#2a2a3a', armR: q % 2 ? 'point' : 'hold', seed: 40600 + q, face: 'calm' });
  }
  function dock(t) {                                                 // причал: швартовые тумбы, канаты, паллеты, вилочный погрузчик
    rect(-900, GR - 40, 2900, 900, { wash: '#8a8a86', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) pencil([[-800 + q * 180, GR - 40], [-860 + q * 180, 2300]], { w: 1.4, col: '#6a6a66', pass2: false }); pencil([[-900, GR + 100], [2000, GR + 100]], { w: 6, col: '#e8b030', pass2: false, gap: true });
    for (const x of [-120, 1100]) { push(x, GR + 60, 1); rect(-30, -60, 60, 60, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); ell(0, -62, 40, 14, { wash: '#3a3a3a', washA: 1, w: 1.4, col: L }); pop(); } line([[1100, GR], [1300, GR - 80], [1600, GR - 200]], { w: 8, col: '#c8a868', pass2: false });
    push(860, GR + 160, 1); rect(-100, -110, 160, 90, { wash: '#e8b030', washA: 1, w: 2, col: L }); rect(-60, -200, 80, 90, { wash: '#e8b030', washA: 1, w: 2, col: L }); pencil([[60, -220], [60, -20]], { w: 8, col: '#3a3a3a', pass2: false }); pencil([[60, -60], [160, -60]], { w: 6, col: '#3a3a3a', pass2: false }); for (const d of [-60, 30]) ell(d, -10, 26, 26, { wash: '#1a1a1a', washA: 1, line: false }); human(-20, -110, 0.6, t, { body: '#e8781a', hat: 'helmet', hatCol: '#f4f0e8', legs: '#2a2a3a', armR: 'hold', seed: 40610, face: 'smile' }); pop();
    for (let q = 0; q < 3; q++) rect(400 + q * 110, GR + 200, 100, 40, { wash: '#a8844a', washA: 1, w: 1.4, col: L });
    lightPool(SUN[0] + 400, GR + 80, 900, 160, 'rgba(255,200,130,1)', 0.28); castShadow(330, GR + 120, 100, 500, 0.5, 0.3);
  }
  function pie(t) { if (t < EV.answer - 0.1) return; const k = popK(t, EV.answer - 0.1, 0.3), g = clamp((t - EV.answer) / 0.8); push(720, 1040, 0.85 * k, 0); rect(-240, -200, 480, 400, { wash: '#f4ecd8', washA: 1, w: 3, col: L }); txt('ЭКОНОМИКА ДУБАЯ', 0, -164, 30, { col: L, font: 'Osw' });
    const a1 = -Math.PI / 2 + 6.283 * g, pts = [[0, -10]]; for (let q = 0; q <= 40; q++) { const a = lerp(-Math.PI / 2, a1, q / 40); pts.push([Math.cos(a) * 120, -10 + Math.sin(a) * 120]); } poly(pts, { wash: DBC.gulf, washA: 1, w: 1.6, col: L }); if (g > 0.9) txt('> 99 %', 0, 0, 44, { col: '#ffffff', font: 'Osw' });
    poly([[0, -10], [Math.cos(-Math.PI / 2 - 0.06) * 140, -10 + Math.sin(-Math.PI / 2 - 0.06) * 140], [Math.cos(-Math.PI / 2) * 140, -10 + Math.sin(-Math.PI / 2) * 140]], { wash: '#141010', washA: 1, w: 1.4, col: L }); txt('НЕФТЬ < 1 %', -130, -150 + 20, 26, { col: '#141010', font: 'Osw' });
    txt('ТОРГОВЛЯ · ПОРТЫ', 0, 140, 28, { col: DBC.gulfD, font: 'Osw' }); txt('ТУРИЗМ · ФИНАНСЫ', 0, 176, 26, { col: DBC.goldD, font: 'Osw' }); pop(); }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 30, col: '#5a2a1a', pass2: false }); for (let q = 0; q < 6; q++) pencil([[0, -800 + q * 180], [160, -700 + q * 180]], { w: 10, col: '#5a2a1a', pass2: false }); pop(); push(1330, 1900, 1); for (let q = 0; q < 3; q++) rect(-200, -q * 120 - 110, 300, 110, { wash: ['#2a6ad8', '#c8282a', '#e8b030'][q], washA: 1, w: 2, col: L }); pop(); }
  function extras(t) {                                              // докеры с рацией, стопка паллет, тягач с контейнером, чайки над портом, таможенник
    for (let q = 0; q < 3; q++) human(980 + q * 110, 1640, 0.78, t, { body: '#e8781a', hat: 'helmet', hatCol: ['#f4f0e8', '#e8b030', '#2a6ad8'][q], legs: '#2a2a3a', armR: q === 1 ? 'point' : 'hold', prop: q === 0 ? 'phone' : undefined, seed: 40630 + q, face: 'calm', flip: -1 });
    human(-180, 1640, 0.8, t, { body: '#e8e0d0', bodyD: '#3a4a6a', hat: 'police', hatCol: '#3a4a6a', legs: '#2a2a3a', armR: 'hold', prop: 'scroll', seed: 40633, face: 'calm' });
    for (let q = 0; q < 4; q++) { const x = 200 + q * 260 + Math.sin(t + q) * 50, y = 560 + (q % 2) * 60; pencil([[x - 18, y - Math.sin(t * 8 + q) * 8], [x, y], [x + 18, y - Math.sin(t * 8 + q) * 8]], { w: 3, col: '#f4f0e8', pass2: false }); }
    push(520, 1760, 1); for (let q = 0; q < 4; q++) rect(-80, -q * 24 - 24, 160, 22, { wash: '#a8844a', washA: 1, w: 1.4, col: L }); pop();
  }
  WORLD.answer = (t, u, cat) => { lay(40, () => sky(t)); lay(18, () => skyline(t)); lay(4, () => port(t)); lay(1.8, () => extras(t)); lay(1, () => { dock(t); cat(); }); lay(0.62, () => front(t)); lay(2.4, () => motes(14, [-100, 600, 1200, 1600], '#ffd8a0', t, 40620, { sp: 2, vx: 3, sz: 3, a: 0.4, wob: 10 })); };
  DIR.answer = {
    outfit: 'hoodieDB', light: { side: -1, rim: '#ffc890' }, grade: ['#3a1a1a', 0.05], hud: t => pie(t),
    act: () => [[S0.answer, 'suspicious'], [EV.an_oil, 'sideeye'], [EV.answer, 'proud'], [EV.an_trade, 'grin'], [EV.an_port, 'smug']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, hand: t < EV.answer ? [190, -260] : [180, -320], look: t > EV.an_port ? [0.7, -0.7] : [0.8, -0.2], point: t > EV.an_port }),
    afterCat: (t, u, P) => { if (t > EV.answer + 0.4) return; const x = P.x + P.hand[0] * P.s, y = P.y + P.hand[1] * P.s; push(x, y, 0.6); rect(-30, -60, 60, 70, { wash: '#2a2a2e', washA: 1, w: 2, col: L }); for (const yy of [-45, -10]) pencil([[-30, yy], [30, yy]], { w: 3, col: '#6a6a6a', pass2: false }); txt('OIL', 0, -24, 16, { col: '#f4f0e8', font: 'Osw' }); pop(); },
    cam: () => [[S0.answer, 560, 1080, -0.04], [EV.an_oil, 520, 1140, 0.06], [EV.answer, 600, 1060, -0.02, 'x'], [EV.an_port, 640, 980, -0.08, 'x'], [S1.answer, 640, 980, -0.06]]
  };
  TRANS_IN.answer = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const x = lerp(-W, W, e); rect(x - 20, 200, W + 40, 1500, { wash: '#2a6ad8', washA: 1, w: 6, col: DBC.ink }); for (let q = 0; q < 12; q++) pencil([[x + q * 90 + 40, 220], [x + q * 90 + 40, 1680]], { w: 6, col: '#1a4aa8', pass2: false }); txt('DUBAI', x + W / 2, 960, 160, { col: '#f4f0e8', font: 'Osw' }); }); } };
})();
