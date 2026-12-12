/* 042 — сцена `evac` (1941, ГЛАВА 2 ВОЙНА). Две фазы.
   1) Карта-инфографика (GLOBE.map): Европейская часть СССР, Волга; серая зона наступления и стрелки к Москве («немцы под Москвой»),
      на «Куйбышев» — красная стрелка-маршрут Москва → Куйбышев с паровозиком, плашка «15.10.1941 · ЭВАКУАЦИЯ». Том в тулупе у края карты с указкой.
   2) На «едет» — ночной заснеженный вокзал Куйбышева: прибывает поезд (пар, фонарь паровоза — главный свет), люди с портфелями и ящиками, красноармейцы,
      женщины с детьми; Том дышит на лапы и смотрит на вагоны. Вход — паровозный пар снизу. */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.ev_mos = wtk('s5', 'Москвой'); EV.ev_kuy = wtk('s5', 'Куйбышев'); EV.ev_train = wtk('s5', 'едет'); EV.ev_gov = wtk('s5', 'правительство.');
  KEYW.push('немцы', 'Москвой', 'правительство.');
  window.SM_MAPON = t => (t >= S0.evac && t < EV.ev_train) || (typeof SM_MAPON2 !== 'undefined' && SM_MAPON2(t));
  const VOLGA = [[35.9, 56.9], [39.9, 57.6], [42.5, 56.6], [44.0, 56.3], [47.0, 55.9], [49.1, 55.8], [48.6, 55.0], [48.4, 54.3], [49.4, 53.5], [50.1, 53.2], [49.4, 53.0], [48.4, 52.6], [46.0, 51.5], [45.3, 50.1], [44.5, 48.7]];
  const FRONT = [[35.9, 56.86], [35.95, 56.03], [36.03, 55.5], [36.47, 55.0], [37.0, 54.2], [36.07, 52.97], [36.2, 51.7]];
  const ZONE = FRONT.concat([[28, 51], [28, 58]]);

  function mapPhase(t) {
    scr(() => {
      const zk = sm(clamp((t - S0.evac) / 1.6)), cx = lerp(560, 540, zk), k = lerp(70, 86, zk);
      const P = GLOBE.map(cx, 1000, k, 43.5, 54.3, { sea: '#4a7aa8', seaD: '#2a4a70', land: '#dccca4' });
      pencil(VOLGA.map(P), { w: 12, col: '#3a6a9a', pass2: false, gap: false }); pencil(VOLGA.map(P), { w: 5, col: '#7ab0d8', pass2: false, gap: false });
      const r = rng(42505); for (let q = 0; q < 70; q++) { const [x, y] = P([30 + r() * 28, 48 + r() * 12]); ell(x, y, 16 + r() * 22, 10 + r() * 12, { wash: r() > 0.5 ? '#b8c090' : '#c8b890', washA: 0.45, line: false }); }
      pencil([[36.0, 54.2], [38.5, 54.8], [41.5, 55.0], [43.0, 55.9], [44.0, 56.3]].map(P), { w: 5, col: '#5a8ab8', a: 0.8, pass2: false, gap: false });
      pencil([[49.1, 55.8], [51.5, 55.7], [53.5, 56.3], [56.2, 58.0]].map(P), { w: 6, col: '#5a8ab8', a: 0.8, pass2: false, gap: false });
      for (const [lo, la, n] of [[49.1, 55.8, 'Казань'], [44.0, 56.3, 'Горький'], [46.0, 51.5, 'Саратов'], [44.5, 48.7, 'Сталинград']]) { const [x, y] = P([lo, la]); ell(x, y, 7, 7, { wash: '#3a2a1a', washA: 1, line: false }); txt(n, x + 14, y - 10, 24, { col: '#3a2a1a', font: 'Osw' }); }
      const vm = P([47.2, 55.4]); txt('ВОЛГА', vm[0], vm[1], 30, { col: '#2a5a8a', font: 'Osw' });
      const fa = clamp((t - S0.evac - 0.15) / 0.5);
      if (fa > 0) { GLOBE.zone(P, ZONE, '#5a5a62', 0.5 * fa, { edge: '#3a3a42', w: 5 });
        pencil(FRONT.map(P), { w: 9, col: '#c8281e', a: fa, pass2: false, gap: false });
        const fl = P([33.6, 56.4]); push(fl[0], fl[1], fa, -0.1); rect(-120, -30, 240, 60, { wash: '#2a2a30', washA: 0.85, line: false }); txt('ФРОНТ · ОКТ 1941', 0, 10, 28, { col: '#f4ece0', font: 'Osw' }); pop(); }
      const ak = clamp((t - EV.ev_mos + 0.7) / 0.8);
      for (const [a, b] of [[[31.5, 56.4], [35.6, 56.0]], [[31.5, 54.3], [35.9, 55.3]], [[33.5, 52.5], [36.6, 54.3]]]) GLOBE.route(P, [a, b], ak, { col: '#7a7a84', w: 10, bend: 0.1 });
      const mk = popK(t, EV.ev_mos - 0.1, 0.3); GLOBE.city(P, 37.62, 55.75, 'МОСКВА', { k: 1, size: 34, left: false, col: mk > 0 && Math.sin(t * 12) > 0 ? '#ff5a3a' : '#c8281e' });
      const rk = clamp((t - EV.ev_kuy + 0.2) / 0.6);
      GLOBE.city(P, 50.15, 53.2, 'КУЙБЫШЕВ', { k: rk > 0 ? 1 : 0.7, size: rk > 0 ? 38 : 30, col: SMC.gold, left: true });
      GLOBE.route(P, [[37.62, 55.75], [50.15, 53.2]], rk, { col: '#c8281e', w: 14, bend: -0.18, dash: true,
        icon: (x, y, ang) => { push(x, y, 0.5, 0); loco(0, 20, 0.6, t, { star: true, cars: 0, smoke: true }); pop(); } });
      vgrad(0, 1920, ['rgba(20,14,10,0.25)', 'rgba(20,14,10,0)', 'rgba(20,14,10,0.35)'], 1);
    }); }
  // ---------- ночной вокзал
  function nightSky(t) { vgrad(-500, 1100, ['#0e1428', '#1e2a48', '#3a4a6a'], 1); for (let q = 0; q < 40; q++) { const r = rng(42510 + q); ctx.fillStyle = 'rgba(240,240,255,0.6)'; ctx.fillRect(r() * 1600 - 260, r() * 700 - 300, 3, 3); }
    for (let q = 0; q < 2; q++) { const x = 200 + q * 600; pencil([[x, 1000], [x + Math.sin(t * 0.6 + q) * 200, -200]], { w: 40, col: 'rgba(200,220,255,0.08)', pass2: false }); } }
  function nightTown(t) { const B = 1120; for (let q = 0; q < 9; q++) { const x = -500 + q * 250, h = 200 + (q * 37 % 4) * 50; rect(x, B - h, 230, h, { wash: '#1e2438', washA: 1, w: 1.4, col: '#0a0c18' }); windows(x + 14, B - h + 20, 200, h - 40, 4, Math.floor(h / 55), 42520 + q, 0.12, '#ffe0a0', '#1a2030', 0.9);
      for (let k = 0; k < 4; k++) rect(x + 20 + k * 50, B - h + 30, 30, 30, { wash: '#0e1220', washA: 0.6, line: false }); }
    push(-100, B, 1); rect(-30, -460, 60, 460, { wash: '#2a3040', washA: 1, w: 1.4, col: L }); glow(0, -470, 30, 'rgba(255,60,40,1)', 0.6); pop(); depthFog('#2a3450', 0.2); }
  function platform(t) { const B = 1300;
    rect(-800, B - 40, 2700, 60, { wash: '#4a4e5a', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) pencil([[-800, B - 30 + q * 16], [1900, B - 30 + q * 16]], { w: 3, col: '#7a7e88', pass2: false });
    const arr = clamp((t - EV.ev_train + 0.3) / 1.4), lx = lerp(1700, 420, 1 - Math.pow(1 - arr, 3));
    loco(lx, B - 40, 0.9, t, { flip: -1, star: true, cars: 4, carCol: '#3a4a3a', smoke: true });
    glow(lx - 300, B - 260, 260, 'rgba(255,240,190,1)', 0.55); shaft(lx - 330, B - 260, 140, 900, 1.57, 'rgba(255,240,190,1)', 0.12);
    smoke(lx + 80, B - 460, t, 7, '#d8dce8', 0.55, 42530, { sp: 0.5, s0: 30, grow: 140, rise: 200, dx: 140 });
    for (let q = 0; q < 6; q++) { const x = -500 + q * 340; pencil([[x, B - 40], [x, 300]], { w: 10, col: '#2a2e38', pass2: false }); pencil([[x - 80, 300], [x + 80, 300]], { w: 8, col: '#2a2e38', pass2: false }); }
    rect(-800, 260, 2700, 40, { wash: '#2a2e38', washA: 1, w: 1.6, col: L }); signBoard(-160, 380, 360, 70, 'КУЙБЫШЕВ', { bg: '#e8e0c8', size: 44 }); }
  function crowd(t) { const B = 1470;
    shape([[-800, 1290], [1900, 1290], [1900, 1700], [-800, 1700]], { wash: '#6a6e7a', washA: 1, w: 2, col: L }); const r = rng(42540);
    for (let q = 0; q < 30; q++) ell(-700 + r() * 2500, 1300 + r() * 380, 30 + r() * 40, 8, { wash: '#e8ecf4', washA: 0.7, line: false });
    const P = [[-260, '#2a2a34', 'gat', 'hold'], [-120, '#3a3a2a', 'cap', 'hold'], [40, '#5a4a3a', 'fur', 'hold'], [700, '#2a3a2e', 'cap', 'hold'], [840, '#4a3a4a', 'scarf', 'hold'], [1000, '#2a2a2a', 'gat', 'point'], [1160, '#6a3a2a', 'fur', 'hold']];
    P.forEach(([x, c, h, a], i) => human(x, B + (i % 2) * 16, 0.74, t, { body: c, hat: h === 'gat' ? 'merchant' : h, hatCol: i === 1 || i === 3 ? '#4a5a3a' : '#1a1a1a', legs: '#1e1e24', armR: a, armL: i % 3 ? 'hold' : undefined, seed: 42541 + i, face: i % 3 ? 'calm' : 'shock', flip: x > 500 ? -1 : 1, long: i % 2 }));
    for (const x of [-260, 1000]) rect(x + 30, B - 220, 70, 54, { wash: '#4a2a14', washA: 1, w: 1.4, col: L });
    human(900, B + 30, 0.48, t, { body: '#c8402a', hat: 'scarf', hatCol: '#e8e0d0', legs: '#2a2a2a', armR: 'up', seed: 42549, face: 'calm' });
    for (let q = 0; q < 3; q++) { const x = 300 + q * 120, y = B + 10 - (q === 2 ? 90 : 0); rect(x - 60, y - 90, 120, 90, { wash: '#6a5030', washA: 1, w: 2, col: L }); txt(q === 1 ? 'СЕКРЕТНО' : 'НКИД', x, y - 40, 20, { col: '#e8dcc0', font: 'Osw' }); }
    castShadow(-120, B, 60, 200, 2.6, 0.3); castShadow(700, B, 60, 200, 2.6, 0.3); }
  function nearSnow(t) { shape([[-900, GR - 80], [2100, GR - 80], [2100, 2400], [-900, 2400]], { wash: '#c8d0e0', washA: 1, w: 2, col: '#5a6478' });
    const r = rng(42550); for (let q = 0; q < 30; q++) ell(-800 + r() * 2800, GR - 40 + r() * 400, 40 + r() * 60, 10, { wash: '#e8eef8', washA: 0.9, w: 1, col: '#8a94a8' });
    push(820, GR + 40, 1); rect(-14, -620, 28, 620, { wash: '#2a2e38', washA: 1, w: 2, col: L }); blob([[-50, -620], [50, -620], [30, -680], [-30, -680]], { wash: '#2a2e38', washA: 1, w: 1.6, col: L }); ell(0, -600, 26, 16, { wash: '#ffe8b0', washA: 1, w: 1.4, col: L }); glow(0, -600, 160, 'rgba(255,220,150,1)', 0.45); pop();
    lightPool(820, GR + 60, 260, 50, 'rgba(255,220,150,1)', 0.35);
    for (let q = 0; q < 3; q++) { push(1180 + q * 40, GR + 50 - q * 60, 1); rect(-70, -90, 140, 90, { wash: ['#5a3a1a', '#6a4a24', '#4a2e14'][q], washA: 1, w: 2, col: L }); pencil([[-70, -45], [70, -45]], { w: 4, col: '#2a2a2a', pass2: false }); pop(); }
    push(-40, GR + 40, 1); rect(-80, -60, 160, 60, { wash: '#3a2a1a', washA: 1, w: 2, col: L }); for (const d of [-60, 60]) ell(d, 0, 22, 22, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); rect(-70, -130, 140, 70, { wash: '#7a6a4a', washA: 1, w: 1.6, col: L }); pop(); }
  function snowFront(t) { motes(70, [-200, -200, 1300, 2000], '#ffffff', t, 42560, { sp: 160, vx: -40, sz: 6, a: 0.85, wob: 20 });
    push(1120, 1960, 1.2); blob([[-240, 0], [-200, -120], [-60, -170], [100, -150], [220, -80], [260, 0]], { wash: '#e8eef8', washA: 1, w: 2, col: '#8a94a8' }); pop(); }

  WORLD.evac = (t, u, cat) => {
    if (t < EV.ev_train) { mapPhase(t); lay(1, () => cat()); return; }
    lay(40, () => nightSky(t)); lay(16, () => nightTown(t)); lay(6, () => platform(t)); lay(3, () => crowd(t)); lay(1, () => { nearSnow(t); cat(); }); lay(0.62, () => snowFront(t));
    if (t < EV.ev_train + 0.25) scr(() => { ctx.save(); ctx.globalAlpha = 1 - (t - EV.ev_train) / 0.25; ctx.fillStyle = '#f4f0e8'; ctx.fillRect(0, 0, W, H); ctx.restore(); });
  };
  DIR.evac = {
    outfit: 'tulup', light: { side: 1, rim: '#ffe0a0' }, grade: ['#3a4a6a', 0.08],
    hud: t => { if (t > EV.ev_kuy + 0.1 && t < S1.evac) { const kk = popK(t, EV.ev_kuy + 0.1, 0.3); push(t < EV.ev_train ? 600 : 560, t < EV.ev_train ? 1250 : 830, kk, -0.03); rect(-300, -54, 600, 108, { wash: SMC.paper, washA: 0.96, w: 3, col: L }); txt('15.10.1941 · ЭВАКУАЦИЯ', 0, 14, 46, { col: SMC.bordo, font: 'Osw' }); pop(); } },
    act: () => [[S0.evac, 'cold'], [EV.ev_mos - 0.4, 'scared'], [EV.ev_kuy, 'awe'], [EV.ev_train, 'cold'], [EV.ev_gov, 'awe']],
    pose: (t, u, b) => t < EV.ev_train
      ? Object.assign(b, { x: 200, y: GR + 200, s: 0.8, look: t > EV.ev_kuy ? [0.9, -0.6] : [0.4, -0.8], point: true, hand: t > EV.ev_kuy ? [260, -520] : [180, -560], frost: 0 })
      : Object.assign(b, { x: 360, y: GR + 130, s: 0.88, look: [0.8, -0.3], frost: 1, chatter: t < EV.ev_gov, hand: t > EV.ev_gov ? [220, -330] : [60, -430], handF: t < EV.ev_gov ? [-20, -430] : undefined }),
    cam: () => [[S0.evac, 540, 960, 0], [EV.ev_mos, 540, 960, 0.02], [EV.ev_train - 0.01, 560, 980, 0.04], [EV.ev_train, 600, 960, -0.08, 'x'], [S1.evac, 640, 1000, 0.08]]
  };
  TRANS_IN.evac = { a: 0.2, b: 0.35, fx(k, t, A, B) { const e = sm(k), cov = 1 - Math.abs(e - 0.5) * 2;   // паровозный пар: струи снизу
    scr(() => { ctx.drawImage(e < 0.5 ? A : B, 0, 0); ctx.save(); const r = rng(42570);
      for (let q = 0; q < 40; q++) { const x = r() * 1200 - 60, sp = 0.6 + r() * 0.8, y = 2100 - e * 2600 * sp + r() * 300, rad = (120 + r() * 220) * (0.3 + cov);
        ctx.fillStyle = `rgba(${236 + q % 3 * 6},${238 + q % 2 * 6},244,${0.9 * cov + 0.05})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.283); ctx.fill(); } ctx.restore(); }); } };
})();
