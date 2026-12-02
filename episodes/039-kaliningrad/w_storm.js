/* 039 — сцена `storm` (s4): «В апреле сорок пятого город взяли штурмом — и комнату больше никто не видел.»
   9 апреля 1945, после штурма: руины замка в дыму, на уцелевшей стене белая простыня (капитуляция), солдаты (без знаков) осматривают
   развалины, грузовик, по улице идут жители с узлами. Главный свет — бледное апрельское солнце сквозь дым (пыльные лучи).
   На «штурмом» — далёкие вспышки и дым, тряска; на «никто» Том заглядывает в пролом — в зале пустые рамы на стенах, вместо янтаря «?»;
   на «видел» — штамп «ПРОПАЛА» на досье. */
(() => {
  const L = KGC.ink, GR = 1560, SUN = [860, 420];
  EV.st_storm = wtk('s4', 'штурмом'); EV.st_none = wtk('s4', 'никто'); EV.st_saw = wtk('s4', 'видел.');
  KEYW.push('штурмом', 'видел.');
  SHAKES.push([EV.st_storm + 0.05, 0.4, 8]);
  function sky(t) { vgrad(-900, 1300, ['#6a6a70', '#9a9a98', '#c8bca8'], 1); glow(SUN[0], SUN[1], 180, 'rgba(255,240,210,1)', 0.25); ell(SUN[0], SUN[1], 44, 44, { wash: '#f8f0e0', washA: 0.8, line: false }); rays(SUN[0], SUN[1], 2.4, 0.5, 1200, 'rgba(255,240,210,1)', 0.1, 5, t);
    for (let i = 0; i < 6; i++) { const ph = (t * 0.1 + i / 6) % 1; ell(-300 + i * 320 + ph * 120, 1000 - ph * 600, 160 + ph * 200, 110 + ph * 120, { wash: '#4a4644', washA: 0.5 * (1 - ph), line: false }); }
    if (t > EV.st_storm - 0.05) for (let i = 0; i < 4; i++) { const ph = t - EV.st_storm - i * 0.2; if (ph > 0 && ph < 0.3) glow(-200 + i * 400, 1120, 200, 'rgba(255,220,160,1)', 0.6 * (1 - ph / 0.3)); } }
  function ruins(t) {                                                // руины замка, белая простыня, обломки домов
    castleK(560, 1080, 0.65, t, { ruin: 1 }); push(760, 900, 1); pencil([[0, 0], [0, 140]], { w: 4, col: '#3a3a3a', pass2: false }); const pts = []; for (let q = 0; q <= 6; q++) pts.push([q * 26, Math.sin(t * 4 + q) * 6]); for (let q = 6; q >= 0; q--) pts.push([q * 26, 70 + Math.sin(t * 4 + q) * 6]); shape(pts, { wash: '#f4f4f0', washA: 1, w: 1.6, col: L }); pop();
    for (let i = 0; i < 6; i++) { const x = -500 + i * 330; push(x, 1220, 1); blob([[-130, 0], [-120, -200 - (i % 3) * 60], [-60, -260], [-20, -160], [40, -230], [110, -150], [130, 0]], { wash: '#6a5048', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) rect(-80 + q * 60, -140, 30, 44, { wash: '#1a1210', washA: 1, w: 1, col: L }); pop(); }
    depthFog('#a8a4a0', 0.1);
  }
  function hall(t) {                                                 // пролом в стене: в зале пустые рамы — «?»
    if (t < EV.st_none - 0.2) return; const k = sm(clamp((t - EV.st_none + 0.2) / 0.4)); push(820, 1160, k);
    blob([[-230, 160], [-250, -60], [-200, -200], [-60, -250], [100, -230], [230, -120], [240, 80], [200, 170]], { wash: '#2a1e18', washA: 1, w: 4, col: '#5a4840' });
    for (let q = 0; q < 3; q++) { rect(-170 + q * 120, -150, 90, 170, { wash: '#3a2a20', washA: 1, w: 4, col: '#c8a040' }); txt('?', -125 + q * 120, -60, 70, { col: KGC.amberL, font: 'Osw' }); } pop(); }
  function street(t) {                                               // ближний план: кирпичный щебень, солдаты, грузовик, жители
    rect(-900, GR - 40, 2900, 900, { wash: '#7a6a5a', washA: 1, w: 2, col: L }); const r = rng(39400);
    for (let i = 0; i < 40; i++) { const x = r() * 2400 - 600, y = GR + r() * 400; rect(x, y, 30 + r() * 40, 14 + r() * 10, { wash: r() > 0.5 ? KGC.brick : '#8a8278', washA: 1, w: 1, col: L, rot: r() - 0.5 }); }
    for (let q = 0; q < 3; q++) human(520 + q * 150, GR + 20 + (q % 2) * 30, 0.82, t, { body: '#6a6a4a', bodyD: '#4a4a32', hat: 'helmet', hatCol: '#5a5a3a', legs: '#3a3a2a', armR: q === 1 ? 'point' : 'hold', seed: 39410 + q, face: 'calm', flip: q === 2 ? -1 : 1 });
    push(1180, GR + 60, 0.85, 0, -1); rect(-200, -160, 240, 120, { wash: '#5a5a3a', washA: 1, w: 2, col: L }); rect(40, -200, 140, 160, { wash: '#4a4a32', washA: 1, w: 2, col: L }); rect(60, -180, 100, 60, { wash: '#8a9aa8', washA: 1, w: 1.4, col: L }); for (const d of [-120, 120]) ell(d, -30, 40, 40, { wash: '#1a1a1a', washA: 1, w: 1.4, col: '#666' }); pop();
    for (let q = 0; q < 3; q++) { const ph = (t * 0.2 + q / 3) % 1; human(lerp(-500, 400, ph), GR + 120 + q * 40, 0.78, t, { body: ['#5a4a4a', '#4a4a5a', '#6a5a3a'][q], hat: 'scarf', hatCol: '#c8c0b0', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 39420 + q, walk: t * 6, face: 'calm' }); }
    castShadow(330, GR + 120, 100, 400, -0.4, 0.3); lightPool(SUN[0] - 200, GR + 60, 800, 140, 'rgba(255,240,210,1)', 0.18); }
  function stamp(t) { if (t < EV.st_saw - 0.1) return; const k = popK(t, EV.st_saw - 0.1, 0.25); push(720, 1180, 1.0 * k, -0.12); rect(-210, -54, 420, 108, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: KGC.brickD }); txt('ПРОПАЛА', 0, 6, 76, { col: KGC.brickD, font: 'Osw' }); pop(); }
  function front(t) { push(-260, 1100, 1); blob([[-200, 1200], [-160, -200], [-60, -400], [40, -260], [140, -500], [220, 1200]], { wash: '#2a2220', washA: 1, w: 2, col: L }); pop(); motes(30, [-100, 500, 1200, 1800], '#c8c0b0', t, 39430, { sp: 6, vx: 8, sz: 4, a: 0.6, wob: 12 }); }
  function extras(t) {                                              // санитарка с сумкой, полевая кухня с котлом, телефонист с катушкой, старик с тачкой
    push(-300, 1660, 1); rect(-90, -120, 180, 100, { wash: '#5a5a3a', washA: 1, w: 2, col: L }); ell(0, -130, 70, 24, { wash: '#6a6a4a', washA: 1, w: 1.6, col: L }); pencil([[40, -150], [60, -260]], { w: 8, col: '#3a3a3a', pass2: false }); for (let q = 0; q < 3; q++) { const ph = (t * 0.6 + q / 3) % 1; ell(60 + ph * 20, -280 - ph * 140, 20 + ph * 30, 14 + ph * 20, { wash: '#e8e8e8', washA: 0.6 * (1 - ph), line: false }); } for (const d of [-60, 60]) ell(d, -10, 22, 22, { wash: '#2a2a2a', washA: 1, line: false }); pop();
    human(-140, 1660, 0.8, t, { body: '#6a6a4a', hat: 'cap', hatCol: '#5a5a3a', legs: '#3a3a2a', armR: 'hold', prop: 'stick', seed: 39450, face: 'calm' });
    human(1240, 1650, 0.8, t, { body: '#6a6a4a', hat: 'scarf', hatCol: '#e8e0d0', long: 1, legs: '#3a3a2a', armR: 'hold', seed: 39451, face: 'calm', flip: -1 }); push(1300, 1560, 0.8); rect(-20, -20, 40, 30, { wash: '#e8e0d0', washA: 1, w: 1.4, col: L }); pencil([[-12, -6], [12, -6]], { w: 4, col: '#c8282a', pass2: false }); pencil([[0, -16], [0, 6]], { w: 4, col: '#c8282a', pass2: false }); pop();
    push(980, 1720, 1); pencil(ellPts(0, -30, 34, 34, 0, 0, 20), { w: 8, col: '#3a3a3a', pass2: false, gap: false }); line([[0, -30], [-200, -10], [-400, -60]], { w: 2, col: '#2a2a2a', pass2: false }); pop();
  }
  function extras2(t) {                                             // табличка-указатель, воронки, обгоревшее дерево, разбитый трамвай
    push(-120, 1380, 1); pencil([[0, 0], [0, -200]], { w: 6, col: '#3a3a3a', pass2: false }); rect(-10, -200, 160, 44, { wash: '#f4f0e8', washA: 1, w: 1.6, col: L }); txt('ЗАМОК →', 70, -176, 24, { col: L, font: 'Osw' }); pop();
    for (let q = 0; q < 3; q++) { push(-500 + q * 120, 1440, 0.6); blob([[-40, 0], [-30, -40], [30, -46], [40, 0]], { wash: ['#8a7a6a', '#6a5a4a', '#a89878'][q], washA: 1, w: 1.4, col: L }); pencil([[-20, -40], [20, -40]], { w: 2, col: '#3a3a3a', pass2: false }); pop(); }
    for (let q = 0; q < 3; q++) ell(200 + q * 360, 1420, 90, 22, { wash: '#4a3a30', washA: 1, w: 1.6, col: L });
    push(1200, 1360, 1); pencil([[0, 0], [10, -300]], { w: 16, col: '#2a1e18', pass2: false }); line([[6, -200], [-80, -280]], { w: 8, col: '#2a1e18', pass2: false }); line([[8, -240], [90, -320]], { w: 8, col: '#2a1e18', pass2: false }); pop();
    push(80, 1400, 0.7); rect(-200, -160, 400, 140, { wash: '#a83a2a', washA: 1, w: 2, col: L, rot: 0.08 }); for (let q = 0; q < 5; q++) rect(-180 + q * 74, -140, 56, 50, { wash: '#1a1210', washA: 1, w: 1, col: L }); pop();
  }
  WORLD.storm = (t, u, cat) => { lay(40, () => sky(t)); lay(7, () => ruins(t)); lay(3, () => hall(t)); lay(1.6, () => extras(t)); lay(2.2, () => extras2(t)); lay(1, () => { street(t); cat(); }); lay(0.62, () => front(t)); };
  DIR.storm = {
    outfit: 'voen', light: { side: 1, rim: '#f4e8d0' }, grade: ['#2a2a2a', 0.08],
    hud: t => stamp(t),
    act: () => [[S0.storm, 'neutral'], [EV.st_storm, 'scared'], [EV.st_none, 'suspicious'], [EV.st_saw, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, prop: t > EV.st_none ? 'lantern' : undefined, hand: t > EV.st_none ? [220, -330] : [170, -300], look: t > EV.st_none ? [0.9, -0.3] : [0.6, -0.6], point: t > EV.st_saw }),
    cam: () => [[S0.storm, 560, 1080, 0.0], [EV.st_storm, 600, 1000, -0.04, 'x'], [EV.st_none, 680, 1100, 0.06, 'x'], [EV.st_saw, 640, 1120, 0.06], [S1.storm, 640, 1120, 0.08]]
  };
  TRANS_IN.storm = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI), r = rng(39440); for (let i = 0; i < 30; i++) ell(r() * W, r() * H, (200 + r() * 260) * (0.5 + a), (140 + r() * 160) * (0.5 + a), { wash: '#8a8278', washA: 0.95 * a, line: false }); }); } };
})();
