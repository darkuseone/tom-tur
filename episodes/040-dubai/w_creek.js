/* 040 — сцена `creek` (s4): «Тогда шейх Рашид занял у Кувейта и углубил залив для больших кораблей.»
   1959–1961, Дубай-Крик: землечерпалка с ковшовой цепью черпает ил, баржа с грязью, рабочие с лопатами, абры, на берегу склады и барджили,
   у причала входит большой грузовой пароход. Главный свет — утреннее солнце слева, блики на мокром иле. На «занял» — карточка
   «ЗАЙМ КУВЕЙТА · £400 000»; на «углубил» ковши черпают, шкала глубины опускается; на «кораблей» входит пароход с гудком. */
(() => {
  const L = DBC.ink, GR = 1560, SUN = [140, 480];
  EV.ck_loan = wtk('s4', 'занял'); EV.ck_deep = wtk('s4', 'углубил'); EV.ck_ship = wtk('s4', 'кораблей.');
  KEYW.push('Кувейта', 'кораблей.');
  const dk = t => sm(clamp((t - EV.ck_deep) / 1.6));
  function sky(t) { vgrad(-900, 1300, ['#5a9ad8', '#b8d8ec', '#f8e8c8'], 1); glow(SUN[0], SUN[1], 200, 'rgba(255,240,200,1)', 0.35); ell(SUN[0], SUN[1], 52, 52, { wash: '#fffbe8', washA: 1, line: false }); }
  function bank(t) {                                                 // противоположный берег: склады, барджили, мечеть, пальмы
    for (let i = 0; i < 7; i++) barjeel(-500 + i * 270, 1160, 220, 130 + (i % 3) * 40, t, { tower: i % 2 === 1 }); push(980, 1160, 1); rect(-60, -200, 120, 200, { wash: DBC.coral, washA: 1, w: 2, col: L }); blob([[-70, -200], [-50, -260], [0, -290], [50, -260], [70, -200]], { wash: '#e8e0c8', washA: 1, w: 2, col: L }); rect(110, -340, 40, 340, { wash: DBC.coral, washA: 1, w: 2, col: L }); poly([[100, -340], [130, -400], [160, -340]], { wash: DBC.coral, washA: 1, w: 1.6, col: L }); pop();
    for (let i = 0; i < 5; i++) palmD(-300 + i * 400, 1160, 220, t, i); depthFog('#e8eef0', 0.07); }
  function water(t) {                                                // залив: землечерпалка, баржа, пароход, абры
    waterD(1180, t, { col: lerpC('#8a9a7a', DBC.gulf, dk(t)) });
    push(560, 1260, 0.9); blob([[-260, -40], [260, -40], [230, 30], [-230, 30]], { wash: '#5a5a5a', washA: 1, w: 2, col: L }); rect(-200, -160, 180, 120, { wash: '#e8e0d0', washA: 1, w: 2, col: L }); pencil([[60, -40], [260, -260]], { w: 12, col: '#4a4a4a', pass2: false });
      for (let q = 0; q < 8; q++) { const ph = (t * 0.6 + q / 8) % 1, x = lerp(60, 260, ph), y = lerp(-40, -260, ph); push(x, y, 1, 0.8); rect(-20, -14, 40, 28, { wash: '#3a3a3a', washA: 1, w: 1.4, col: L }); if (ph < 0.6) ell(0, -14, 16, 8, { wash: '#6a5a3a', washA: 1, line: false }); pop(); } pencil([[-120, -160], [-120, -260]], { w: 8, col: '#3a3a3a', pass2: false }); for (let q = 0; q < 3; q++) { const ph = (t * 0.5 + q / 3) % 1; ell(-120 + ph * 40, -280 - ph * 100, 20 + ph * 20, 14 + ph * 14, { wash: '#4a4a4a', washA: 0.5 * (1 - ph), line: false }); } pop();
    push(-120, 1300, 0.8); blob([[-200, -30], [200, -30], [180, 20], [-180, 20]], { wash: '#6a5a3a', washA: 1, w: 2, col: L }); blob([[-170, -30], [-140, -80], [120, -80], [170, -30]], { wash: '#5a4a2a', washA: 1, w: 1.6, col: L }); pop();
    const sk = sm(clamp((t - EV.ck_ship + 0.6) / 1.4)); push(lerp(1700, 1100, sk), 1250, 0.9, 0, -1); blob([[-320, -40], [320, -40], [360, -110], [-300, -110]], { wash: '#2a2a3a', washA: 1, w: 2.4, col: L }); rect(-160, -220, 260, 110, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) ell(-130 + q * 50, -170, 10, 10, { wash: '#4a6a8a', washA: 1, line: false }); rect(0, -300, 50, 80, { wash: DBC.red, washA: 1, w: 2, col: L }); pop();
    for (let a = 0; a < 2; a++) { const x = ((t * 70 + a * 900) % 2200) - 600; push(x, 1340 + a * 40, 0.55); blob([[-140, -10], [140, -10], [120, 20], [-120, 20]], { wash: DBC.wood, washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) human(-60 + q * 60, -10, 0.36, t, { body: ['#f4f0e8', '#3a3a5a', '#e8e0d0'][q], hat: 'turban', hatCol: '#f4f0e8', legs: '#6a4a2a', armR: 'hold', seed: 40300 + a * 3 + q, face: 'calm' }); pop(); }
  }
  function quay(t) {                                                 // ближний берег: ил, рабочие с лопатами, тачки, мешки, весы
    blob([[-900, GR - 40], [400, GR - 60], [1200, GR - 30], [2000, GR - 50], [2000, 2400], [-900, 2400]], { wash: '#9a8a6a', washA: 1, w: 2, col: L }); const r = rng(40310); for (let i = 0; i < 60; i++) { ctx.fillStyle = 'rgba(70,60,40,0.4)'; ctx.fillRect(r() * 2600 - 700, GR + r() * 500, 12, 4); }
    for (let q = 0; q < 4; q++) human(560 + q * 170, GR + 20 + (q % 2) * 40, 0.82, t, { body: ['#e8e0d0', '#6a5a4a', '#f4f0e8', '#4a5a6a'][q], hat: q % 2 ? 'cap' : 'turban', hatCol: q % 2 ? '#3a3a3a' : '#f4f0e8', legs: '#4a3a2a', armR: 'up', prop: 'axe', propAng: Math.sin(t * 5 + q) * 0.6, seed: 40320 + q, face: 'calm', flip: q > 1 ? -1 : 1 });
    push(-200, GR + 180, 1); rect(-70, -60, 140, 50, { wash: '#6a6a6a', washA: 1, w: 2, col: L }); ell(80, -6, 22, 22, { wash: '#2a2a2a', washA: 1, line: false }); ell(-10, -70, 60, 20, { wash: '#6a5a3a', washA: 1, line: false }); pop();
    for (let q = 0; q < 5; q++) blob([[1100 + q * 50, GR + 240 - (q % 2) * 30], [1110 + q * 50, GR + 190 - (q % 2) * 30], [1150 + q * 50, GR + 186 - (q % 2) * 30], [1160 + q * 50, GR + 240 - (q % 2) * 30]], { wash: '#c8b080', washA: 1, w: 1.2, col: L });
    castShadow(330, GR + 120, 100, 500, 0.5, 0.3); lightPool(400, GR + 60, 800, 140, 'rgba(255,240,200,1)', 0.2); }
  function hud(t) {
    if (t > EV.ck_loan - 0.1 && t < EV.ck_ship) { const k = popK(t, EV.ck_loan - 0.1, 0.3); push(720, 1080, 0.85 * k, -0.03); rect(-220, -90, 440, 180, { wash: '#f4ecd8', washA: 1, w: 3, col: L }); txt('ЗАЙМ КУВЕЙТА', 0, -40, 40, { col: L, font: 'Osw' }); txt('£400 000', 0, 30, 60, { col: DBC.green, font: 'Osw' }); push(150, 60, 1, -0.2); ell(0, 0, 40, 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: DBC.red }); txt('1959', 0, 4, 22, { col: DBC.red, font: 'Osw' }); pop(); pop(); }
    if (t > EV.ck_deep - 0.1) { const k = popK(t, EV.ck_deep - 0.1, 0.3), d = dk(t); push(900, 1200, 0.8 * k, 0); rect(-40, -200, 80, 400, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); rect(-40, -200, 80, 140 + 260 * d, { wash: '#3a9ab0', washA: 0.9, line: false }); for (let q = 0; q < 6; q++) pencil([[-40, -200 + q * 80], [-10, -200 + q * 80]], { w: 3, col: L, pass2: false }); txt('ГЛУБЖЕ', 0, 240, 28, { col: '#f4f0e8', font: 'Osw' }); pop(); } }
  function front(t) { palmD(-250, 2150, 1300, t, 9); push(1330, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 26, col: '#3a2a1a', pass2: false }); pencil([[0, -700], [-300, -500]], { w: 10, col: '#3a2a1a', pass2: false }); pencil([[-300, -500], [-300, -260]], { w: 2, col: '#2a2a2a', pass2: false }); pop(); }
  function extras(t) {                                              // инженер с чертежом, водонос, торговец тканями, мальчишки ныряют с причала
    human(-180, 1660, 0.82, t, { body: '#f4f0e8', bodyD: '#a8a098', hat: 'brim', hatCol: '#f4f0e8', legs: '#4a4a5a', armR: 'hold', prop: 'scroll', seed: 40350, face: 'calm' });
    human(1200, 1680, 0.78, t, { body: '#3a4a6a', hat: 'turban', hatCol: '#e8e0d0', long: 1, legs: '#e8e0d0', armR: 'up', seed: 40351, face: 'smile', flip: -1 }); push(1250, 1390, 0.8); for (let q = 0; q < 3; q++) rect(-30, -q * 30, 60, 26, { wash: ['#c8282a', '#2a6ad8', '#e8b030'][q], washA: 1, w: 1, col: L }); pop();
    for (let q = 0; q < 2; q++) { const ph = (t * 0.7 + q * 0.5) % 1; push(900 + q * 80, lerp(1500, 1700, ph) - Math.sin(ph * Math.PI) * 120, 0.5, ph * 3); human(0, 0, 1, t, { body: '#e8e0d0', legs: '#6a4a2a', armR: 'up', seed: 40352 + q, face: 'grin' }); pop(); }
  }
  WORLD.creek = (t, u, cat) => { lay(40, () => sky(t)); lay(14, () => bank(t)); lay(4, () => water(t)); lay(1.8, () => extras(t)); lay(1, () => { quay(t); cat(); }); lay(0.62, () => front(t)); lay(2.4, () => motes(14, [-100, 600, 1200, 1600], '#f8f0d8', t, 40330, { sp: 2, vx: 4, sz: 3, a: 0.4, wob: 10 })); };
  DIR.creek = {
    outfit: 'iron', light: { side: -1, rim: '#fff0c8' }, grade: ['#2a2a1a', 0.05], hud,
    act: () => [[S0.creek, 'talk'], [EV.ck_loan, 'smug'], [EV.ck_deep, 'proud'], [EV.ck_ship, 'awe']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, prop: 'trowel', propAng: t > EV.ck_deep && t < EV.ck_ship ? Math.sin(t * 8) * 0.6 : 0, hand: [190, -300], look: t > EV.ck_ship ? [0.9, -0.2] : [0.6, -0.3], point: t > EV.ck_ship }),
    cam: () => [[S0.creek, 560, 1060, -0.02], [EV.ck_loan, 600, 1060, 0.0], [EV.ck_deep, 620, 1120, 0.06, 'x'], [EV.ck_ship, 700, 1060, -0.02, 'x'], [S1.creek, 720, 1060, 0.0]]
  };
  TRANS_IN.creek = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI), r = rng(40340); for (let i = 0; i < 24; i++) blob([[r() * W - 200, r() * H], [r() * W, r() * H], [r() * W + 200, r() * H]], { wash: '#6a5a3a', washA: 0.9 * a, line: false }); ctx.save(); ctx.globalAlpha = a * 0.7; ctx.fillStyle = '#7a6a4a'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); } };
})();
