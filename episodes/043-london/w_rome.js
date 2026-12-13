/* 043 — сцена `rome` (47 г.): утро на Темзе. Легионеры бьют сваи копром и ставят деревянный мост, кран с топчаком поднимает балку,
   торговое судно под парусом, лодка с брёвнами. На «мост» копёр бьёт — щепки и брызги; на «Темзу» — по мосту проходит первый легионер;
   на «растёт» на северном берегу один за другим вырастают дома Лондиниума, рынок с амфорами, повозка с волом; на «Лондиниум» — мильный камень
   «LONDINIVM» и плашка. Том — в римской тунике, с планом-свитком, на «мост» бьёт колотушкой по свае. Переход — туман рассеивается после стрелок. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.rm_most = wtk('s1', 'мост'); EV.rm_temza = wtk('s1', 'Темзу'); EV.rm_grow = wtk('s1', 'растёт'); EV.rm_lond = wtk('s1', 'Лондиниум.');
  KEYW.push('мост', 'Лондиниум.');
  const grow = t => clamp((t - EV.rm_grow) / 0.9), hitT = t => { const ph = ((t - S0.rome) * 1.25) % 1; return ph; };

  function sky(t) { vgrad(-300, 1300, ['#8ab4cc', '#c8d8d4', '#f2dcb0'], 1); glow(900, 420, 200, 'rgba(255,240,190,1)', 0.8); ell(900, 420, 70, 70, { wash: '#fff6d8', washA: 1, line: false });
    rays(900, 420, 2.4, 0.9, 1500, '#fff0c0', 0.14, 7, t); fogBank(t, 1000, 0.25, 43301, { n: 5, sp: 6 }); }
  function far(t) { blob([[-300, 1120], [-100, 1020], [200, 1060], [500, 990], [800, 1040], [1100, 980], [1400, 1060], [1400, 1200], [-300, 1200]], { wash: '#7a9a6a', washA: 1, w: 1.6, col: '#3a4a32' });
    for (let q = 0; q < 22; q++) { const r = rng(43310 + q), x = -260 + q * 75, y = 1060 + r() * 50; ell(x, y - 40, 40 + r() * 20, 50, { wash: q % 2 ? '#4a6a3e' : '#5a7a48', washA: 1, w: 1.2, col: '#2a3a22' }); }
    for (const [hx, hy] of [[120, 1110], [260, 1120]]) { push(hx, hy, 0.6); poly([[-50, 0], [0, -60], [50, 0]], { wash: '#9a8a5a', washA: 1, w: 1.4, col: L }); rect(-40, 0, 80, 40, { wash: '#8a6a42', washA: 1, w: 1.2, col: L }); pop(); smoke(hx, hy - 50, t, 3, '#bab4a8', 0.4, 43320 + hx, { sp: 0.3, s0: 10, grow: 24, rise: 90 }); } }
  function river(t) { thamesBand(1170, 1480, t, { col: '#5a8a8a', colD: '#2e5050', hl: '#c8e0d8' });
    push(1180 - ((t - S0.rome) * 30), 1260, 0.62); blob([[-260, 0], [-220, 50], [220, 50], [280, -10]], { wash: LDC.wood, washA: 1, w: 2, col: L }); pencil([[0, 0], [0, -420]], { w: 8, col: LDC.woodD, pass2: false });
    blob([[-10, -400], [190, -380], [210, -120], [-10, -100]], { wash: '#e8dcc0', washA: 1, w: 2, col: L }); pencil([[20, -380], [200, -250]], { w: 3, col: '#c8281e', a: 0.6, pass2: false }); pencil([[20, -260], [200, -130]], { w: 3, col: '#c8281e', a: 0.6, pass2: false });
    for (let q = 0; q < 4; q++) rect(-200 + q * 60, -40, 30, 40, { wash: '#c88a4a', washA: 1, w: 1, col: L }); pop(); }
  function bridgeFar(t) {                                              // деревянный мост на сваях, недостроенный край с краном
    rect(-300, 1180, 1140, 34, { wash: LDC.woodL, washA: 1, w: 2.2, col: L }); for (let q = 0; q < 18; q++) { const x = -290 + q * 64; pencil([[x, 1214], [x, 1330]], { w: 9, col: LDC.woodD, pass2: false }); pencil([[x, 1214], [x + 64, 1300]], { w: 3, col: LDC.wood, pass2: false }); }
    pencil([[-300, 1166], [840, 1166]], { w: 4, col: LDC.woodD, pass2: false }); for (let q = 0; q < 24; q++) pencil([[-290 + q * 48, 1166], [-290 + q * 48, 1180]], { w: 2, col: LDC.woodD, pass2: false });
    push(900, 1330, 1); pencil([[0, 0], [-40, -420]], { w: 10, col: LDC.woodD, pass2: false }); pencil([[-40, -420], [120, -380]], { w: 8, col: LDC.woodD, pass2: false });
    const lift = 0.5 + 0.5 * Math.sin((t - S0.rome) * 1.6); pencil([[120, -380], [120, -260 + lift * 80]], { w: 2, col: '#2a2a2a', pass2: false }); rect(60, -270 + lift * 80, 140, 22, { wash: LDC.woodL, washA: 1, w: 1.6, col: L });
    push(-60, -40, 1, (t - S0.rome) * 1.5); pencil(ellPts(0, 0, 70, 70, 0, 6.283, 30), { w: 6, col: LDC.woodD, pass2: false, gap: false }); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; pencil([[0, 0], [Math.cos(a) * 70, Math.sin(a) * 70]], { w: 3, col: LDC.wood, pass2: false }); } pop();
    human(-60, -10, 0.42, t, { body: '#a87a4a', hair: '#3a2010', legs: '#6a4a2a', armR: 'up', armL: 'up', walk: t * 5, seed: 43331, face: 'calm' }); pop();
    if (t > EV.rm_temza) { const k = clamp((t - EV.rm_temza) / 2.4); human(-200 + k * 900, 1170, 0.36, t, { body: '#a8302a', hat: 'helmet', hatCol: '#c8a040', legs: '#6a4a2a', prop: 'spear', armR: 'hold', walk: t * 7, seed: 43332, face: 'calm' }); } }
  function works(t) {                                                  // копёр, легионеры, лодка с брёвнами
    push(640, 1440, 0.95); pencil([[-90, 0], [0, -460]], { w: 12, col: LDC.woodD, pass2: false }); pencil([[90, 0], [0, -460]], { w: 12, col: LDC.woodD, pass2: false }); ell(0, -470, 18, 18, { wash: LDC.wood, washA: 1, w: 1.6, col: L });
    const ph = hitT(t), up = ph < 0.7 ? sm(ph / 0.7) : 1 - sm((ph - 0.7) / 0.3); pencil([[0, -470], [0, -380 + (1 - up) * 230]], { w: 3, col: '#2a2a2a', pass2: false });
    rect(-40, -380 + (1 - up) * 230, 80, 90, { wash: '#6a6a6a', washA: 1, w: 2, col: L }); rect(-14, -140, 28, 160, { wash: LDC.woodL, washA: 1, w: 1.6, col: L });
    pencil([[0, -470], [-180, -60]], { w: 3, col: '#2a2a2a', pass2: false }); pop();
    human(460, 1460, 0.6, t, { body: '#a8302a', hair: '#2a1a10', legs: '#5a3a22', armR: 'up', armL: 'up', seed: 43341, face: 'angry' });
    human(390, 1470, 0.6, t, { body: '#a8302a', hair: '#4a2a10', legs: '#5a3a22', armR: 'up', armL: 'up', seed: 43342, face: 'calm' });
    human(820, 1470, 0.58, t, { body: '#c8a070', hair: '#3a2010', legs: '#6a4a2a', armR: 'hold', armL: 'hold', seed: 43343, face: 'calm', flip: -1 }); rect(730, 1300, 200, 20, { wash: LDC.woodL, washA: 1, w: 1.4, col: L });
    push(1000, 1430, 0.7); blob([[-200, 0], [-170, 46], [170, 46], [210, 0]], { wash: LDC.woodD, washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) ell(-120 + q * 80, -10, 70, 16, { wash: LDC.woodL, washA: 1, w: 1.4, col: L });
    human(-150, 10, 0.7, t, { body: '#8a6a4a', hair: '#2a1a10', legs: '#5a3a22', prop: 'oar', armR: 'hold', seed: 43344, face: 'calm' }); pop();
    if (t > EV.rm_most && t < EV.rm_most + 0.5) { const k = (t - EV.rm_most) / 0.5; for (let q = 0; q < 8; q++) { const a = -0.3 - q * 0.35; ell(640 + Math.cos(a) * k * 160, 1440 - 140 * 0.95 + Math.sin(a) * k * 120 + k * k * 120, 8, 5, { wash: q % 2 ? '#d8e8e8' : LDC.woodL, washA: 1 - k, line: false }); } } }
  function town(t) {                                                   // вырастающий Лондиниум
    const g = grow(t), H = [[560, 1520, 0.8], [760, 1480, 0.7], [960, 1510, 0.85], [1160, 1490, 0.7], [860, 1380, 0.55], [1060, 1370, 0.5]];
    H.forEach(([x, y, s], q) => { const k = popK(t, EV.rm_grow + q * 0.12, 0.3); if (t < EV.rm_grow + q * 0.12) return; push(x, y, s * k);
      rect(-110, -150, 220, 150, { wash: q % 2 ? '#c8a878' : '#d8b888', washA: 1, w: 2, col: L }); for (let k2 = 0; k2 < 5; k2++) pencil([[-110 + k2 * 55, -150], [-110 + k2 * 55, 0]], { w: 4, col: LDC.woodD, pass2: false });
      poly([[-130, -150], [0, -250], [130, -150]], { wash: q % 3 ? '#b88a4a' : '#a83a22', washA: 1, w: 2, col: L }); rect(-26, -80, 52, 80, { wash: '#3a2412', washA: 1, w: 1.4, col: L }); pop(); });
    if (t < EV.rm_grow) { push(900, 1500, 0.8); for (let q = 0; q < 6; q++) pencil([[-200 + q * 80, 0], [-200 + q * 80, -60]], { w: 6, col: LDC.woodD, pass2: false }); pop(); }
    push(1240, 1580, 0.8); for (let q = 0; q < 5; q++) { push(-120 + q * 50, 0, 1, (q - 2) * 0.08); blob([[-14, 0], [-20, -50], [-10, -80], [10, -80], [20, -50], [14, 0]], { wash: '#c86a3a', washA: 1, w: 1.4, col: L }); pop(); } pop();
    push(560 + g * 120, 1620, 0.75); ell(-60, 0, 40, 40, { wash: LDC.woodD, washA: 1, w: 2, col: L }); rect(-120, -110, 200, 70, { wash: LDC.wood, washA: 1, w: 2, col: L }); blob([[90, -60], [120, -120], [220, -120], [240, -60], [200, -20], [100, -20]], { wash: '#8a7a6a', washA: 1, w: 2, col: L });
    for (const lx of [120, 200]) pencil([[lx, -20], [lx, 40]], { w: 8, col: '#6a5a4a', pass2: false }); pencil([[220, -110], [250, -150]], { w: 4, col: '#e8dcc0', pass2: false }); pop();
    human(1000, 1640, 0.68, t, { body: '#6a8a5a', hair: '#8a4a1a', legs: '#4a3a2a', armR: 'hold', seed: 43351, face: 'smile', long: 1, flip: -1 });
    human(1160, 1650, 0.7, t, { body: '#8a5a7a', hair: '#2a1a10', beard: 'long', legs: '#4a3a2a', armR: 'point', seed: 43352, face: 'calm', flip: -1 });
    human(840, 1660, 0.66, t, { body: '#c8b07a', hair: '#1a1210', legs: '#5a3a22', armR: 'hold', prop: 'stick', seed: 43353, face: 'calm' }); }
  function ground(t) { rect(-300, 1480, 1700, 600, { wash: '#8a7a52', washA: 1, w: 2, col: L }); for (let q = 0; q < 60; q++) { const r = rng(43360 + q); ell(-280 + r() * 1660, 1500 + r() * 540, 4 + r() * 10, 3 + r() * 6, { wash: r() < 0.5 ? '#6a5a3a' : '#a8946a', washA: 1, line: false }); }
    for (let q = 0; q < 14; q++) pencil([[-300 + q * 130, 1700 + (q % 3) * 40], [-200 + q * 130, 1690 + (q % 3) * 40]], { w: 3, col: '#5a4a2e', a: 0.6, pass2: false });
    lightPool(700, 1700, 700, 140, 'rgba(255,230,170,1)', 0.25); }
  function front(t) {
    for (let q = 0; q < 16; q++) { const r = rng(43370 + q), x = -120 + q * 34; pencil([[x, 2000], [x + (r() - 0.5) * 40, 1760 - r() * 100]], { w: 5, col: q % 2 ? '#5a7a3a' : '#7a9a4a', pass2: false }); }
    push(1060, 1980, 1.15); for (let q = 0; q < 3; q++) { push(-80 + q * 70, 0, 1, (q - 1) * 0.1); blob([[-20, 0], [-28, -70], [-14, -110], [14, -110], [28, -70], [20, 0]], { wash: '#b85a2a', washA: 1, w: 2, col: L }); pencil([[-14, -110], [-26, -130]], { w: 4, col: '#b85a2a', pass2: false }); pencil([[14, -110], [26, -130]], { w: 4, col: '#b85a2a', pass2: false }); pop(); } pop();
    push(-40, 1960, 1.1); for (let q = 0; q < 4; q++) ell(0, -30 - q * 44, 160, 24, { wash: q % 2 ? LDC.woodL : LDC.wood, washA: 1, w: 2, col: L }); pop(); }
  function stone(t) { if (t < EV.rm_lond - 0.1) return; const k = popK(t, EV.rm_lond - 0.1, 0.35); push(960, 1760, k);
    blob([[-80, 0], [-70, -220], [-40, -260], [40, -260], [70, -220], [80, 0]], { wash: '#c8c0a8', washA: 1, w: 2.4, col: L }); txt('LONDINIVM', 0, -190, 26, { col: '#3a3022', font: 'Osw' }); txt('M · P · I', 0, -140, 22, { col: '#3a3022', font: 'Osw' });
    pencil([[-50, -110], [50, -110]], { w: 2, col: '#5a5040', pass2: false }); pop(); }

  WORLD.rome = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(9, () => { river(t); bridgeFar(t); }); lay(4, () => works(t)); lay(2.2, () => { ground(t); town(t); }); lay(1, () => { stone(t); cat(); }); lay(0.62, () => front(t));
    lay(3, () => motes(18, [100, 900, 1000, 1500], '#fff0c8', t, 43380, { sp: 6, vx: 4, sz: 3, a: 0.4, wob: 10 })); depthFog('#c8d4cc', 0.05);
  };
  DIR.rome = {
    outfit: 'romanL', light: { side: 1, rim: '#fff0c0' }, grade: ['#4a3a1a', 0.05],
    hud: t => { if (t > EV.rm_lond) { const k = popK(t, EV.rm_lond, 0.3); push(560, 880, k, -0.03); rect(-240, -60, 480, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('ЛОНДИНИУМ · ≈ 47 г.', 0, -8, 44, { col: '#8a2a1a', font: 'Osw' }); txt('МОСТ ЧЕРЕЗ ТЕМЗУ', 0, 36, 24, { col: '#3a3022', font: 'Osw' }); pop(); } },
    act: () => [[S0.rome, 'awe'], [EV.rm_most, 'proud'], [EV.rm_temza, 'talk'], [EV.rm_grow, 'grin'], [EV.rm_lond, 'proud']],
    pose: (t, u, b) => { const w = sm(clamp((t - EV.rm_temza) / 0.8)), hit = t > EV.rm_most - 0.15 && t < EV.rm_most + 0.25;
      return Object.assign(b, { x: lerp(310, 420, w), y: GR + 120, s: 0.84, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.rm_grow ? [0.8, -0.2] : [-0.4, -0.3], prop: 'scroll', propAng: -0.4,
        hand: hit ? [-60, -520] : t > EV.rm_lond ? [190, -440] : [150, -300], point: t > EV.rm_grow && t < EV.rm_lond, squash: Math.abs(t - EV.rm_most - 0.1) < 0.1 ? 0.05 : 0 }); },
    cam: () => [[S0.rome, 560, 1040, 0.14], [EV.rm_most, 620, 1060, 0.08], [EV.rm_temza, 560, 1000, -0.04], [EV.rm_grow, 700, 1060, 0.0], [EV.rm_lond, 720, 1100, 0.08], [S1.rome, 700, 1080, 0.12]]
  };
  TRANS_IN.rome = { a: 0.05, b: 0.5, fx(k, t, A, B) { const e = sm(k);   // туман рассеивается от центра
    scr(() => { ctx.drawImage(B, 0, 0); ctx.save(); ctx.globalAlpha = 1 - e; ctx.fillStyle = '#e8eee8'; ctx.fillRect(0, 0, W, H); ctx.restore();
      for (let q = 0; q < 14; q++) { const r = rng(43390 + q), a = r() * 6.283, d = e * (600 + r() * 600), x = 540 + Math.cos(a) * d, y = 960 + Math.sin(a) * d * 1.4; ctx.save(); ctx.globalAlpha = 0.8 * (1 - e); const g = ctx.createRadialGradient(x, y, 0, x, y, 420); g.addColorStop(0, '#f4f6f2'); g.addColorStop(1, 'rgba(244,246,242,0)'); ctx.fillStyle = g; ctx.fillRect(x - 420, y - 420, 840, 840); ctx.restore(); } }); } };
})();
