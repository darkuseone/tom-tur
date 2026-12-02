/* 039 — сцена `blast` (s6): «А руины замка с подвалами взорвали в шестьдесят восьмом — по решению Брежнева.»
   1968: руины замка на Королевской горе, внизу — разрез: сводчатые подвалы с ящиками и «?»; подрывники тянут провод, оцепление, толпа
   горожан смотрит из-за ограждения, «Москвич» и автобус. Главный свет — пасмурный день; вспышка подрыва. На «подвалами» камера опускается
   к разрезу подвалов; на «взорвали» — вспышка, столб пыли, руины оседают, своды подвалов засыпает; на «Брежнева» — документ «РЕШЕНИЕ · 1967»
   со штампом (без портрета). */
(() => {
  const L = KGC.ink, GR = 1560, TOP = 1180;
  EV.bl_cell = wtk('s6', 'подвалами'); EV.bl_boom = wtk('s6', 'взорвали'); EV.bl_brezh = wtk('s6', 'Брежнева.');
  KEYW.push('подвалами', 'Брежнева.');
  SHAKES.push([EV.bl_boom + 0.05, 0.6, 14]);
  const dust = t => clamp((t - EV.bl_boom) / 1.6), fall = t => sm(clamp((t - EV.bl_boom - 0.1) / 0.8));
  function sky(t) { vgrad(-900, 1300, ['#7a8492', '#a8b0b8', '#d0ccc4'], 1); }
  function hill(t) {                                                 // руины оседают, пыль, подвалы в разрезе
    const f = fall(t); push(560, TOP - f * 200, 0.7); ctx.save(); ctx.beginPath(); ctx.rect(-1000, -1400, 2000, 1400 + 0 * f); ctx.clip(); castleK(0, 0, 1, t, { ruin: 1 }); ctx.restore(); pop();
    rect(-900, TOP, 2900, 900, { wash: '#5a4a3a', washA: 1, w: 2, col: L });
    for (let v = 0; v < 4; v++) { const x = -140 + v * 240; shape([[x - 100, TOP + 300], [x - 100, TOP + 130], [x - 60, TOP + 80], [x, TOP + 60], [x + 60, TOP + 80], [x + 100, TOP + 130], [x + 100, TOP + 300]], { wash: '#2a1e18', washA: 1, w: 3, col: KGC.brickD });
      crate(x - 30, TOP + 290, 0.6, v % 2 ? '?' : ''); if (v === 1 || v === 2) { rect(x + 10, TOP + 140, 60, 90, { wash: '#3a2a20', washA: 1, w: 3, col: '#c8a040' }); txt('?', x + 40, TOP + 190, 50, { col: KGC.amberL, font: 'Osw' }); }
      if (f > 0) { blob([[x - 100, TOP + 300], [x - 100, TOP + 300 - 220 * f], [x - 30, TOP + 300 - 240 * f], [x + 40, TOP + 300 - 210 * f], [x + 100, TOP + 300 - 230 * f], [x + 100, TOP + 300]], { wash: '#7a6250', washA: 1, w: 1.6, col: L }); } }
    pencil([[-900, TOP + 2], [2000, TOP + 2]], { w: 4, col: '#3a2a1a', pass2: false });
    const d = dust(t); if (d > 0 && d < 1) { for (let i = 0; i < 14; i++) { const a = -Math.PI * (0.05 + i / 15), r2 = 100 + d * 700; ell(560 + Math.cos(a) * r2, TOP - 200 + Math.sin(a) * r2 * 0.9, 120 + d * 160, 90 + d * 100, { wash: '#a89888', washA: 0.85 * (1 - d * 0.7), line: false }); } if (d < 0.2) glow(560, TOP - 300, 500, 'rgba(255,230,180,1)', 0.7 * (1 - d / 0.2)); }
  }
  function crowd_(t) {                                               // оцепление, толпа, подрывники, провод, машины
    for (let q = 0; q < 16; q++) pencil([[-700 + q * 160, GR - 60], [-700 + q * 160, GR - 150]], { w: 5, col: '#e8e0d0', pass2: false }); pencil([[-700, GR - 130], [1800, GR - 130]], { w: 3, col: KGC.brick, pass2: false });
    for (let q = 0; q < 9; q++) human(-500 + q * 160 + (q > 4 ? 300 : 0), GR - 60, 0.7, t, { body: ['#3a4a5a', '#6a4a3a', '#5a5a5a', '#2a3a2a', '#7a3a3a'][q % 5], hat: ['cap', 'brim', 'scarf', undefined][q % 4], hatCol: '#3a3a3a', long: q % 4 === 2 ? 1 : undefined, legs: '#2a2a2a', armR: t > EV.bl_boom && t < EV.bl_boom + 0.8 ? 'up' : (q % 3 ? 'hold' : 'point'), seed: 39600 + q, face: t > EV.bl_boom ? 'shock' : 'calm', flip: q > 4 ? -1 : 1 });
    line([[900, GR - 40], [700, TOP + 100], [600, TOP - 40]], { w: 3, col: '#c8282a', pass2: false }); push(980, GR - 40, 1); rect(-40, -50, 80, 50, { wash: '#4a4a3a', washA: 1, w: 2, col: L }); pencil([[0, -50], [0, -100]], { w: 5, col: '#3a3a3a', pass2: false }); pencil([[-30, -100], [30, -100]], { w: 8, col: '#3a3a3a', pass2: false }); pop();
    human(1060, GR - 30, 0.78, t, { body: '#4a5a3a', hat: 'helmet', hatCol: '#e8b030', legs: '#2a2a2a', armR: 'hold', seed: 39610, face: 'calm', flip: -1 });
    push(-420, GR + 10, 0.85); blob([[-130, 0], [-120, -50], [-60, -90], [60, -90], [110, -50], [130, 0]], { wash: '#5a8a9a', washA: 1, w: 2, col: L }); rect(-50, -80, 100, 30, { wash: '#a8c8d8', washA: 1, w: 1.2, col: L }); for (const d of [-80, 80]) ell(d, 4, 24, 24, { wash: '#1a1a1a', washA: 1, line: false }); pop();
  }
  function ground(t) { rect(-900, GR, 2900, 900, { wash: '#7a7268', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) pencil([[-800 + q * 180, GR], [-860 + q * 180, 2300]], { w: 1.4, col: '#5a5248', pass2: false });
    push(800, GR + 240, 1); for (let q = 0; q < 5; q++) rect(-100 + q * 40, -20 - (q % 2) * 20, 36, 20, { wash: KGC.brick, washA: 1, w: 1, col: L, rot: q * 0.3 }); pop();
    castShadow(330, GR + 120, 100, 400, 0.3, 0.3); }
  function doc(t) { if (t < EV.bl_brezh - 0.15) return; const k = popK(t, EV.bl_brezh - 0.15, 0.3); push(720, 1080, 0.85 * k, 0.04); rect(-200, -150, 400, 300, { wash: '#f4ecd8', washA: 1, w: 3, col: L }); txt('РЕШЕНИЕ', 0, -100, 40, { col: L, font: 'Osw' }); for (let q = 0; q < 4; q++) pencil([[-150, -50 + q * 30], [150, -50 + q * 30]], { w: 2, col: '#8a7a6a', pass2: false }); txt('СНЕСТИ РУИНЫ ЗАМКА', 0, 80, 26, { col: KGC.brickD, font: 'Osw' });
    push(110, 110, 1, -0.2); ell(0, 0, 50, 50, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: KGC.brickD }); txt('1967', 0, 4, 26, { col: KGC.brickD, font: 'Osw' }); pop(); pop(); }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 24, col: '#2a2a2a', pass2: false }); for (let q = 0; q < 3; q++) line([[0, -500 + q * 200], [160, -620 + q * 200]], { w: 10, col: '#2a2a2a', pass2: false }); pop(); }
  function extras(t) {                                              // фотограф, мальчишки на заборе, милиционер со свистком, тачка, громкоговоритель
    push(1220, GR + 40, 1); for (const d of [-40, 0, 40]) pencil([[0, -180], [d, 0]], { w: 4, col: '#3a3a3a', pass2: false }); rect(-40, -230, 80, 54, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); ell(40, -204, 20, 20, { wash: '#4a6a8a', washA: 1, w: 2, col: L }); pop();
    human(1300, GR + 60, 0.82, t, { body: '#4a4a5a', hat: 'brim', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: 'hold', seed: 39630, face: 'calm', flip: -1 });
    human(-220, GR + 80, 0.84, t, { body: '#e8e0d0', bodyD: '#3a4a6a', hat: 'police', hatCol: '#3a4a6a', legs: '#2a2a3a', armR: 'up', seed: 39631, face: 'calm' });
    for (let q = 0; q < 2; q++) human(140 + q * 70, GR - 120, 0.55, t, { body: ['#c83a3a', '#3a6ac8'][q], hat: 'cap', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: 'up', seed: 39632 + q, face: t > EV.bl_boom ? 'grin' : 'smile' });
    push(620, GR + 220, 1); rect(-70, -60, 140, 50, { wash: '#6a6a6a', washA: 1, w: 2, col: L }); ell(80, -6, 22, 22, { wash: '#2a2a2a', washA: 1, line: false }); pencil([[-70, -40], [-150, -10]], { w: 5, col: '#6a4a2a', pass2: false }); for (let q = 0; q < 4; q++) rect(-60 + q * 30, -86, 28, 26, { wash: KGC.brick, washA: 1, w: 1, col: L }); pop();
    push(-460, GR - 200, 1); pencil([[0, 0], [0, -260]], { w: 8, col: '#3a3a3a', pass2: false }); poly([[0, -260], [80, -300], [80, -220]], { wash: '#8a8a8a', washA: 1, w: 1.6, col: L }); pop();
  }
  function extras2(t) {                                             // голуби взлетают от взрыва, флаг на мачте
    for (let q = 0; q < 8; q++) { const ph = t > EV.bl_boom ? clamp((t - EV.bl_boom) / 1.5) : 0; const x = 200 + q * 90 + ph * 300, y = 1000 - ph * 500 - q * 20; pencil([[x - 14, y - Math.sin(t * 12 + q) * 8], [x, y], [x + 14, y - Math.sin(t * 12 + q) * 8]], { w: 3, col: '#3a3a3a', pass2: false }); }
  }
  WORLD.blast = (t, u, cat) => { lay(40, () => sky(t)); lay(6, () => hill(t)); lay(2.4, () => crowd_(t)); lay(1.2, () => extras(t)); lay(5, () => extras2(t)); lay(1, () => { ground(t); cat(); }); lay(0.62, () => front(t)); lay(1.6, () => motes(24, [-100, 600, 1200, 1700], '#b8a898', t, 39620, { sp: 4, vx: 6, sz: 4, a: 0.5 * (dust(t) > 0 ? 1 : 0.3), wob: 10 }));
    if (t > EV.bl_boom && t < EV.bl_boom + 0.25) screenFill('#fff4e0', 0.6 * (1 - (t - EV.bl_boom) / 0.25), 'lighter'); };
  DIR.blast = {
    outfit: 'soviet', light: { side: 1, rim: '#e8e0d0' }, grade: ['#1a1e24', 0.06], hud: t => doc(t),
    act: () => [[S0.blast, 'neutral'], [EV.bl_cell, 'suspicious'], [EV.bl_boom, 'shock'], [EV.bl_brezh, 'annoyed']],
    pose: (t, u, b) => { const ears = t > EV.bl_boom - 0.2 && t < EV.bl_boom + 0.9; return Object.assign(b, { x: 300, y: GR + 120, s: 1.0, hand: ears ? [60, -400] : [170, -300], handF: ears ? [-60, -400] : undefined, squash: ears ? 0.06 : 0, look: t > EV.bl_cell && t < EV.bl_boom ? [0.6, 0.6] : [0.7, -0.5], point: t > EV.bl_cell && t < EV.bl_boom - 0.2 }); },
    cam: () => [[S0.blast, 560, 1080, -0.02], [EV.bl_cell, 600, 1260, 0.06, 'x'], [EV.bl_boom, 560, 1060, -0.06, 'x'], [EV.bl_brezh, 580, 1100, 0.0], [S1.blast, 580, 1100, 0.02]]
  };
  TRANS_IN.blast = { a: 0.12, b: 0.35, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1 + Math.sin(e * Math.PI) * 0.12); scr(() => { const a = Math.sin(e * Math.PI); for (let q = 0; q < 4; q++) pencil(ellPts(540, 960, 200 + e * 1200 + q * 120, (200 + e * 1200 + q * 120) * 0.8, 0, 0, 60), { w: 30 - q * 6, col: '#e8e0d0', a: a * 0.7, pass2: false, gap: false }); }); } };
})();
