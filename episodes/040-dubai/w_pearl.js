/* 040 — сцена `pearl` (s2): «Жили жемчугом: летом ныряльщики уходили в море на месяцы — без аквалангов.»
   1900, жемчужная банка в заливе: разрез — сверху доу с командой (подтягивают верёвки), под водой ныряльщики с зажимом на носу и камнем-грузом
   на верёвке, корзины, раковины на дне, рыбы, кораллы. Главный свет — солнце сверху: лучи в воде, каустика на дне.
   На «жемчугом» Том раскрывает раковину — жемчужина светится; на «летом» — плашка «ЛЕТО = МЕСЯЦЫ В МОРЕ»; на «аквалангов» — перечёркнутый
   акваланг и бирка «ЗАЖИМ ДЛЯ НОСА». */
(() => {
  const L = DBC.ink, WS = 900, BED = 1760;
  EV.pr_pearl = wtk('s2', 'жемчугом:'); EV.pr_sum = wtk('s2', 'летом'); EV.pr_mon = wtk('s2', 'месяцы'); EV.pr_scuba = wtk('s2', 'аквалангов.');
  KEYW.push('жемчугом:', 'аквалангов.');
  function above(t) { vgrad(-600, WS, ['#6ab0e0', '#c8e8f4'], 1); glow(900, 300, 160, 'rgba(255,250,220,1)', 0.35);
    dhow(560, WS - 10, 1.2, t, { seed: 9, crew: 5 }); dhow(-200, WS - 30, 0.6, t, { seed: 10, crew: 3, flip: -1 }); dhow(1260, WS - 26, 0.55, t, { seed: 11, crew: 3 });
    for (let q = 0; q < 3; q++) human(380 + q * 160, WS - 60, 0.5, t, { body: '#f4f0e8', hat: 'turban', hatCol: '#f4f0e8', legs: '#6a4a2a', armR: 'up', seed: 40150 + q, face: 'calm' }); }
  function surface(t) { rect(-900, WS - 4, 2900, 20, { wash: DBC.gulfL, washA: 0.9, line: false }); const pts = []; for (let x = -900; x <= 2000; x += 40) pts.push([x, WS + Math.sin(x * 0.02 + t * 3) * 6]); pencil(pts, { w: 4, col: '#f4ffff', a: 0.9, pass2: false, gap: false }); }
  function sea(t) {                                                  // толща, лучи, ныряльщики на верёвках, дно с раковинами
    vgrad(WS, 2400, ['#3ac0c8', '#1a8a98', '#0a4a5a'], 1); for (let i = 0; i < 5; i++) shaft(100 + i * 230 + Math.sin(t * 0.5 + i) * 30, WS, 90, 1000, 0.1 - i * 0.03, 'rgba(220,255,250,1)', 0.12);
    for (let d = 0; d < 4; d++) { const x = 300 + d * 260, dep = 1250 + (d % 2) * 220 + Math.sin(t * 0.8 + d) * 40; pencil([[x, WS], [x, dep - 120]], { w: 2, col: '#c8b888', pass2: false }); pencil([[x + 20, WS], [x + 20, BED - 20]], { w: 2, col: '#c8b888', pass2: false }); ell(x + 20, BED - 10, 18, 12, { wash: '#6a6a6a', washA: 1, w: 1.4, col: L });
      push(x, dep, 0.7, Math.PI); human(0, 0, 1, t, { body: '#f4f0e8', legs: '#6a4a2a', armR: 'up', seed: 40160 + d, face: 'calm' }); pop(); push(x, dep + 30, 1); blob([[-40, 0], [-36, 50], [36, 50], [40, 0]], { wash: '#a88a4a', washA: 1, w: 1.4, col: L }); pop();
      for (let q = 0; q < 3; q++) { const ph = (t * 1.2 + q / 3 + d * 0.2) % 1; ell(x + Math.sin(t * 3 + q) * 8, dep - 280 - ph * 300, 6, 6, { wash: '#e8ffff', washA: 0.7 * (1 - ph), w: 1, col: '#ffffff' }); } }
    blob([[-900, BED], [-200, BED - 30], [500, BED + 10], [1300, BED - 20], [2000, BED], [2000, 2600], [-900, 2600]], { wash: '#d8c890', washA: 1, w: 2, col: L });
    for (let q = 0; q < 16; q++) oyster(-400 + q * 140, BED + 10 + (q % 3) * 30, 0.6, t, 0); for (let q = 0; q < 7; q++) { push(-300 + q * 300, BED - 10, 1); for (let b = 0; b < 4; b++) line([[0, 0], [Math.cos(-1.5 + b * 0.4) * 60, -40 - b * 16]], { w: 8, col: ['#e86a6a', '#e8a04a', '#c84a8a'][q % 3], pass2: false }); pop(); }
    for (let q = 0; q < 6; q++) { push(-400 + q * 300, BED + 120, 1); ell(0, 0, 40, 10, { wash: '#c8b880', washA: 1, w: 1.2, col: L }); pencil([[-30, 0], [30, -6]], { w: 1.4, col: '#a89868', pass2: false }); pop(); }
    for (let i = 0; i < 9; i++) fishD(-200 + i * 170, 1100 + (i % 3) * 160, 0.8, t, i);
    moodDark(540, 1500, 600, 1500, '#021a22', 0.2);
  }
  function fishD(x, y, s, t, k) { push(x + Math.sin(t + k) * 40, y + Math.sin(t * 2 + k) * 6, s, 0, Math.cos(t * 0.5 + k) > 0 ? 1 : -1); blob([[-40, 0], [-10, -18], [30, -10], [40, 0], [30, 10], [-10, 16]], { wash: ['#f0c040', '#4ad0f0', '#f08a4a'][k % 3], washA: 1, w: 1.4, col: L }); poly([[-38, 0], [-62, -16], [-58, 16]], { wash: ['#f0c040', '#4ad0f0', '#f08a4a'][k % 3], washA: 1, w: 1.2, col: L }); ell(24, -4, 3, 3, { wash: L, washA: 1, line: false }); pop(); }
  function hud(t) {
    if (t > EV.pr_sum - 0.1 && t < EV.pr_scuba) { const k = popK(t, EV.pr_sum - 0.1, 0.3); push(720, 1080, 0.85 * k, -0.03); rect(-220, -60, 440, 120, { wash: 'rgba(8,30,40,0.9)', washA: 0.92, w: 3, col: DBC.gulfL }); txt('ЛЕТО =', 0, -18, 32, { col: '#e8ffff', font: 'Osw' }); txt('МЕСЯЦЫ В МОРЕ', 0, 28, 40, { col: DBC.gulfL, font: 'Osw' }); pop(); }
    if (t > EV.pr_scuba - 0.1) { const k = popK(t, EV.pr_scuba - 0.1, 0.3); push(720, 1080, 0.85 * k, 0.03); rect(-200, -110, 400, 220, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); rect(-60, -80, 120, 120, { wash: '#e8b030', washA: 1, w: 2, col: L }); ell(0, -96, 40, 20, { wash: '#4a4a4a', washA: 1, w: 1.6, col: L });
      pencil([[-120, -90], [120, 50]], { w: 12, col: DBC.red, pass2: false }); pencil([[120, -90], [-120, 50]], { w: 12, col: DBC.red, pass2: false }); txt('ЗАЖИМ ДЛЯ НОСА', 0, 84, 30, { col: L, font: 'Osw' }); pop(); } }
  function front(t) { for (const x of [-260, 1340]) { push(x, 2000, 1.2); for (let q = 0; q < 7; q++) line([[0, 0], [Math.sin(t + q) * 30 + (q - 3) * 30, -500 - q * 40]], { w: 14, col: '#2a6a4a', pass2: false }); pop(); } motes(20, [-100, WS + 40, 1200, BED], '#e8ffff', t, 40170, { sp: -30, vx: 0, sz: 7, a: 0.5, wob: 10 }); }
  function extras(t) {                                              // скат, черепаха, медуза, ныряльщик с корзиной поднимается, коралловый куст
    push(900 + Math.sin(t * 0.6) * 60, 1500, 1, Math.sin(t) * 0.1); blob([[-90, 0], [0, -40], [90, 0], [0, 30]], { wash: '#6a7a8a', washA: 1, w: 1.6, col: L }); pencil([[0, 20], [0, 120]], { w: 3, col: '#6a7a8a', pass2: false }); pop();
    push(-100 + Math.sin(t * 0.4) * 40, 1300, 1); ell(0, 0, 60, 40, { wash: '#6a8a4a', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) ell(-30 + (q % 3) * 30, -10 + Math.floor(q / 3) * 20, 10, 8, { wash: '#4a6a3a', washA: 1, line: false }); ell(70, -4, 18, 14, { wash: '#8aa06a', washA: 1, w: 1.4, col: L }); for (const [dx, dy] of [[-50, 30], [50, 30], [-50, -30], [50, -30]]) ell(dx, dy, 16, 8, { wash: '#8aa06a', washA: 1, w: 1, col: L }); pop();
    push(1180, 1150 + Math.sin(t * 2) * 30, 1); blob([[-40, 0], [-30, -40], [30, -40], [40, 0]], { wash: '#f0c0e0', washA: 0.8, w: 1.4, col: L }); for (let q = 0; q < 5; q++) line([[-30 + q * 15, 0], [-30 + q * 15 + Math.sin(t * 3 + q) * 10, 60]], { w: 2, col: '#f0c0e0', pass2: false }); pop();
    for (let q = 0; q < 3; q++) { push(-300 + q * 650, 1700, 1); for (let b = 0; b < 5; b++) line([[0, 0], [Math.cos(-1.5 + (b - 2) * 0.4) * 80, Math.sin(-1.5 + (b - 2) * 0.4) * 100]], { w: 10, col: ['#e86a6a', '#e8a04a', '#c84a8a'][q], pass2: false }); pop(); }
  }
  function extras2(t) {                                             // берег вдали: хижины и пальмы, ещё доу
    for (let q = 0; q < 4; q++) human(-200 + q * 140, 820, 0.4, t, { body: ['#f4f0e8', '#1a1a1a', '#e8e0d0', '#3a3a5a'][q], hat: q % 2 ? 'scarf' : 'turban', hatCol: q % 2 ? '#1a1a1a' : '#f4f0e8', long: 1, legs: '#6a4a2a', armR: 'wave', seed: 40190 + q, face: 'calm' });
    rect(-900, 820, 2900, 80, { wash: DBC.sandL, washA: 1, w: 1.4, col: L }); for (let q = 0; q < 6; q++) { palmD(-400 + q * 340, 840, 120, t, q); push(-300 + q * 340, 840, 0.4); rect(-60, -80, 120, 80, { wash: '#c8a868', washA: 1, w: 1.4, col: L }); poly([[-70, -80], [0, -130], [70, -80]], { wash: '#a8884a', washA: 1, w: 1.4, col: L }); pop(); }
  }
  WORLD.pearl = (t, u, cat) => { lay(18, () => above(t)); lay(8, () => surface(t)); lay(3, () => sea(t)); lay(1.6, () => extras(t)); lay(12, () => extras2(t)); lay(1, () => { cat(); if (t > EV.pr_pearl - 0.1) oyster(560, 1620, 1.6, t, sm(clamp((t - EV.pr_pearl + 0.1) / 0.4))); }); lay(0.62, () => front(t)); };
  DIR.pearl = {
    outfit: 'sailor', light: { side: 1, rim: '#c8fff8' }, grade: ['#0a3a44', 0.08], hud,
    act: () => [[S0.pearl, 'talk'], [EV.pr_pearl, 'awe'], [EV.pr_sum, 'proud'], [EV.pr_scuba, 'shock']],
    pose: (t, u, b) => Object.assign(b, { x: 330 + Math.sin(t * 0.8) * 20, y: 1680 + Math.sin(t * 2) * 12, s: 0.95, rot: Math.sin(t * 1.3) * 0.05, hand: t > EV.pr_pearl - 0.2 && t < EV.pr_sum ? [230, -80] : [180, -330], look: t > EV.pr_pearl && t < EV.pr_sum ? [0.7, 0.6] : [0.4, -0.6], walk: t * 4 }),
    cam: () => [[S0.pearl, 560, 1000, -0.04], [EV.pr_pearl, 600, 1300, 0.08, 'x'], [EV.pr_sum, 560, 1120, -0.02], [EV.pr_scuba, 580, 1200, 0.04], [S1.pearl, 580, 1200, 0.06]]
  };
  TRANS_IN.pearl = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k), y = lerp(H + 200, -400, e); drawBuf(A); inPath((() => { const p = new Path2D(); p.moveTo(0, H); for (let x = 0; x <= W; x += 40) p.lineTo(x, y + Math.sin(x * 0.01 + t * 5) * 50); p.lineTo(W, H); p.closePath(); return p; })(), () => drawBuf(B));
    scr(() => { const r = rng(40180); for (let i = 0; i < 40; i++) ell(r() * W, y + r() * 600, 8 + r() * 20, 8 + r() * 20, { wash: '#e8ffff', washA: 0.7, w: 1, col: '#ffffff' }); }); } };
})();
