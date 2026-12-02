/* 038 — сцена `fort` (s2): «Потом мормоны построили форт — и через два года ушли обратно в Юту.»
   1855, мормонский форт у ручья: стены из глиняного сырца, ворота, вышка, поля с бороздами, оросительная канава, фургоны,
   поселенцы с мотыгами и вёдрами, корова. Главный свет — жаркое солнце слева, тени вправо, марево.
   На «форт» стены вырастают ряд за рядом; на «два года» — отрывной календарь 1855 → 1857; на «ушли» ворота закрываются,
   фургоны уезжают вправо к стрелке «ЮТА →», Том машет им вслед. */
(() => {
  const L = VLC.ink, GR = 1560, SUN = [140, 420];
  EV.ft_fort = wtk('s2', 'форт'); EV.ft_two = wtk('s2', 'два'); EV.ft_left = wtk('s2', 'ушли'); EV.ft_utah = wtk('s2', 'Юту.');
  KEYW.push('форт', 'Юту.');
  const wallK = t => sm(clamp((t - EV.ft_fort + 0.3) / 0.8)), leave = t => sm(clamp((t - EV.ft_left) / 1.6));
  function sky(t) { vgrad(-900, 1300, ['#4a8ad8', '#a8d0e8', '#f8e8c8'], 1); glow(SUN[0], SUN[1], 220, 'rgba(255,240,200,1)', 0.4); ell(SUN[0], SUN[1], 56, 56, { wash: '#fffbe8', washA: 1, line: false });
    for (let i = 0; i < 3; i++) { const dx = (t * 10 + i * 160) % 300; blob([[-200 + dx + i * 400, 300 + i * 40], [60 + dx + i * 400, 270 + i * 40], [260 + dx + i * 400, 300 + i * 40], [60 + dx + i * 400, 320 + i * 40]], { wash: '#ffffff', washA: 0.7, line: false }); } }
  function far(t) { mountainsV(1140, t, { col: '#b86a4a', colD: '#8a4a3a' }); depthFog('#f0dcc0', 0.08); }
  function fort(t) {                                                 // форт из сырца, поля, канава, поселенцы
    sandGround(1240, t, { seed: 3 });
    for (let r = 0; r < 6; r++) { pencil([[-400, 1300 + r * 22], [300, 1290 + r * 22]], { w: 4, col: '#8a6a3a', pass2: false }); for (let q = 0; q < 12; q++) ell(-380 + q * 58, 1294 + r * 22, 8, 10, { wash: '#4a8a3a', washA: 1, line: false }); }
    line([[-500, 1440], [0, 1420], [500, 1430], [900, 1410]], { w: 10, col: '#4ac0d8', pass2: false });
    const wk = wallK(t), wh = 200 * wk; push(720, 1340, 1); rect(-300, -wh, 600, wh, { wash: VLC.adobe, washA: 1, w: 2.4, col: L }); for (let q = 0; q < Math.floor(wk * 9); q++) pencil([[-300, -q * 22], [300, -q * 22]], { w: 1.2, col: '#9a5a3a', a: 0.7, pass2: false });
    for (let q = 0; q < 12; q++) for (let r2 = 0; r2 < Math.floor(wk * 9); r2++) pencil([[-290 + q * 50 + (r2 % 2) * 25, -r2 * 22], [-290 + q * 50 + (r2 % 2) * 25, -r2 * 22 - 22]], { w: 1, col: '#9a5a3a', a: 0.5, pass2: false });
    if (wk > 0.9) { const gk = t > EV.ft_left ? sm(clamp((t - EV.ft_left) / 0.4)) : 0; rect(-60, -150, 120, 150, { wash: '#2a1a10', washA: 1, w: 1.6, col: L }); for (const d of [-1, 1]) rect(d < 0 ? -60 : 60 - 60 * (1 - gk * 0.0), -150, d * 60 * (gk * 1), 150, { wash: VLC.wood || '#8a5a32', washA: 1, w: 1.6, col: L });
      for (const d of [-1, 1]) { push(d * 260, -200, 1); rect(-40, -120, 80, 120, { wash: VLC.adobe, washA: 1, w: 2, col: L }); poly([[-50, -120], [0, -160], [50, -120]], { wash: '#8a5a32', washA: 1, w: 1.6, col: L }); rect(-14, -90, 28, 30, { wash: '#2a1a10', washA: 1, line: false }); pop(); }
      if (gk > 0) { push(0, -260, popK(t, EV.ft_left + 0.3, 0.3), -0.08); rect(-110, -30, 220, 60, { wash: '#f4ecd8', washA: 1, w: 2, col: L }); txt('ЗАКРЫТО', 0, 4, 36, { col: VLC.red, font: 'Osw' }); pop(); } }
    pop();
    const P = [[-300, '#5a6a8a', 'up', 'axe'], [-120, '#8a4a3a', 'hold'], [80, '#e8e0c8', 'swing'], [260, '#3a4a6a', 'hold', 'stick'], [1180, '#6a4a3a', 'up', 'axe']];
    P.forEach(([x, c, a, pr], i) => { const out = leave(t) * (i % 2 ? 900 : 700); human(x + out, 1300, 0.6, t, { body: c, hat: i % 2 ? 'brim' : 'scarf', hatCol: i % 2 ? '#3a2a1a' : '#f4ecd8', long: i % 2 ? undefined : 1, legs: '#3a2a1a', armR: a, prop: pr, propAng: Math.sin(t * 6 + i) * 0.5, seed: 38200 + i, walk: leave(t) > 0 && leave(t) < 1 ? t * 8 : 0, face: 'calm', flip: leave(t) > 0 ? -1 : 1 }); });
    push(-500 + leave(t) * 200, 1320, 0.7); blob([[-70, -40], [-60, -90], [60, -100], [90, -70], [70, -40]], { wash: '#f4f0e8', washA: 1, w: 2, col: L }); ell(-30, -70, 18, 14, { wash: '#2a1a1a', washA: 1, line: false }); ell(110, -90, 28, 22, { wash: '#f4f0e8', washA: 1, w: 1.6, col: L }); for (const lx of [-50, -20, 40, 66]) pencil([[lx, -44], [lx, 6]], { w: 7, col: '#3a2a1a', pass2: false }); pop();
  }
  function wagons(t) {                                               // фургоны: стоят, потом уезжают к «ЮТА →»
    for (let w = 0; w < 2; w++) { const x = 40 + w * 420 + leave(t) * (1300 + w * 200); push(x, GR + 40 - w * 20, 0.9 - w * 0.1);
      rect(-180, -110, 360, 60, { wash: '#8a5a32', washA: 1, w: 2, col: L }); blob([[-170, -110], [-160, -230], [0, -270], [160, -230], [170, -110]], { wash: '#f4ecd8', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) pencil([[-120 + q * 80, -110], [-110 + q * 76, -250]], { w: 2, col: '#c8b898', pass2: false });
      for (const d of [-1, 1]) { push(d * 120, -40, 1, leave(t) * 20 * (w + 1)); pencil(ellPts(0, 0, 54, 54, 0, 0, 30), { w: 8, col: '#4a2e18', pass2: false, gap: false }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; pencil([[0, 0], [Math.cos(a) * 50, Math.sin(a) * 50]], { w: 3, col: '#4a2e18', pass2: false }); } pop(); }
      push(250, -60, 0.9); blob([[-60, -30], [-50, -90], [50, -100], [80, -70], [60, -30]], { wash: '#5a3a2a', washA: 1, w: 2, col: L }); ell(100, -96, 26, 20, { wash: '#5a3a2a', washA: 1, w: 1.6, col: L }); for (const lx of [-40, -10, 40, 60]) pencil([[lx, -34], [lx + Math.sin(t * 9 + lx) * 8 * leave(t), 20]], { w: 7, col: '#3a2a1a', pass2: false }); pop(); pop(); }
    if (t > EV.ft_utah - 0.2) { const k = popK(t, EV.ft_utah - 0.2, 0.3); push(1060, GR - 120, k, 0.05); pencil([[0, 120], [0, -40]], { w: 10, col: '#6a4a2a', pass2: false }); poly([[-120, -100], [120, -100], [170, -60], [120, -20], [-120, -20]], { wash: '#f4ecd8', washA: 1, w: 2, col: L }); txt('ЮТА →', 0, -58, 44, { col: VLC.ink, font: 'Osw' }); pop(); }
  }
  function ground(t) { sandGround(GR + 60, t, { seed: 4 }); for (let q = 0; q < 5; q++) { push(-200 + q * 340, GR + 200 + (q % 2) * 60, 1); rect(-30, -60, 60, 60, { wash: '#8a5a32', washA: 1, w: 1.6, col: L }); pencil([[-30, -30], [30, -30]], { w: 3, col: '#3a3a3a', pass2: false }); pop(); }
    push(700, GR + 220, 1); ell(0, -10, 50, 14, { wash: '#6a6a6a', washA: 1, w: 1.6, col: L }); rect(-40, -60, 80, 50, { wash: '#7a7a7a', washA: 1, w: 1.6, col: L }); pop(); tumble(lerp(1400, -300, ((t - S0.fort) * 0.3) % 1), GR + 200, 0.9, t);
    castShadow(330, GR + 120, 100, 400, -0.6, 0.3); }
  function calendar(t) { if (t < EV.ft_two - 0.1) return; const k = popK(t, EV.ft_two - 0.1, 0.3), flip = clamp((t - EV.ft_two) / 0.6); push(760, 1020, 0.85 * k, 0.04);
    rect(-120, -110, 240, 220, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); rect(-120, -110, 240, 50, { wash: VLC.red, washA: 1, w: 2, col: L }); txt('ГОД', 0, -84, 30, { col: '#ffffff', font: 'Osw' }); txt(flip < 0.5 ? '1855' : '1857', 0, 20, 80, { col: L, font: 'Osw' });
    if (flip > 0 && flip < 1) { push(0, -60, 1, 0); poly([[-120, 0], [120, 0], [120 - flip * 40, 170 * (1 - flip)], [-120 + flip * 30, 170 * (1 - flip)]], { wash: '#e8e0d0', washA: 1, w: 1.6, col: L }); pop(); } pop(); }
  function front(t) { push(-260, 2050, 1.3); joshua(0, 0, 2.4, t, 2); pop(); push(1320, 2000, 1.2); for (let q = 0; q < 4; q++) pencil([[q * 40 - 60, 0], [q * 50 - 80, -800]], { w: 14, col: '#5a3a22', pass2: false }); pop(); }
  function extras(t) {                                              // поселенцы у колодца, куры, колокол, бельё
    push(-420, 1560, 0.85); ell(0, -20, 70, 22, { wash: '#8a7a6a', washA: 1, w: 2, col: L }); rect(-70, -80, 140, 60, { wash: '#a89a8a', washA: 1, w: 2, col: L }); for (const d of [-60, 60]) pencil([[d, -80], [d, -200]], { w: 8, col: '#5a3a22', pass2: false }); pencil([[-70, -200], [70, -200]], { w: 8, col: '#5a3a22', pass2: false }); pencil([[0, -200], [0, -120]], { w: 2, col: '#8a7a5a', pass2: false }); rect(-16, -130, 32, 30, { wash: '#8a5a32', washA: 1, w: 1.2, col: L }); pop();
    human(-300, 1580, 0.72, t, { body: '#6a7a8a', hat: 'scarf', hatCol: '#f4ecd8', long: 1, legs: '#3a2a1a', armR: 'hold', seed: 38220, face: 'calm', flip: -1 }); human(-560, 1590, 0.7, t, { body: '#8a5a3a', hat: 'brim', hatCol: '#3a2a1a', legs: '#3a2a1a', armR: 'up', seed: 38221, face: 'smile' });
    for (let q = 0; q < 4; q++) { const hop = Math.abs(Math.sin(t * 6 + q)) * 8; push(-80 + q * 50, 1640 - hop, 0.8, 0, q % 2 ? -1 : 1); blob([[-20, 0], [-16, -26], [10, -28], [20, -12], [14, 0]], { wash: q % 2 ? '#f4f0e8' : '#c86a3a', washA: 1, w: 1.4, col: L }); ell(16, -32, 8, 8, { wash: q % 2 ? '#f4f0e8' : '#c86a3a', washA: 1, w: 1, col: L }); poly([[14, -42], [18, -36], [10, -36]], { wash: VLC.red, washA: 1, line: false }); pop(); }
    push(1240, 1500, 0.9); pencil([[0, 0], [0, -280]], { w: 10, col: '#5a3a22', pass2: false }); pencil([[-60, -280], [60, -280]], { w: 8, col: '#5a3a22', pass2: false }); blob([[-24, -270], [-30, -210], [30, -210], [24, -270]], { wash: VLC.goldD, washA: 1, w: 1.6, col: L }); pop();
  }
  WORLD.fort = (t, u, cat) => { lay(40, () => sky(t)); lay(18, () => far(t)); lay(4, () => fort(t)); lay(1, () => { ground(t); wagons(t); cat(); }); lay(2.2, () => extras(t)); lay(0.62, () => front(t));
    lay(2.4, () => motes(20, [-100, 700, 1200, 1700], '#f8e0c0', t, 38210, { sp: 2, vx: 8, sz: 3, a: 0.5, wob: 10 })); };
  DIR.fort = {
    outfit: 'rubakha', light: { side: -1, rim: '#fff0c0' }, grade: ['#3a2a0a', 0.05], hud: t => calendar(t),
    act: () => [[S0.fort, 'talk'], [EV.ft_fort, 'proud'], [EV.ft_two, 'suspicious'], [EV.ft_left, 'annoyed'], [EV.ft_utah, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, hand: t > EV.ft_left ? [200, -380 + Math.sin(t * 14) * 30] : [180, -300], look: t > EV.ft_left ? [0.9, -0.1] : [0.7, -0.3], point: t > EV.ft_fort && t < EV.ft_two }),
    cam: () => [[S0.fort, 560, 1220, 0.04], [EV.ft_fort, 640, 1160, 0.0, 'x'], [EV.ft_two, 600, 1200, 0.04], [EV.ft_left, 700, 1220, 0.02], [S1.fort, 760, 1220, 0.04]]
  };
  TRANS_IN.fort = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const y = lerp(-1200, H + 200, e); for (let q = 0; q < 8; q++) { rect(-20, y + q * 130, W + 40, 120, { wash: q % 2 ? VLC.adobe : '#b8764a', washA: 1, w: 3, col: VLC.ink }); for (let c = 0; c < 6; c++) pencil([[c * 200 + (q % 2) * 100, y + q * 130], [c * 200 + (q % 2) * 100, y + q * 130 + 120]], { w: 3, col: '#8a4a2a', pass2: false }); } }); } };
})();
