/* 039 — сцена `rename` (s5): «Кёнигсберг стал Калининградом, а сто тысяч немцев выселили в Германию.»
   1946–1948, полуразрушенный вокзал: над входом вывеска «KÖNIGSBERG» перекрашивается в «КАЛИНИНГРАД», на путях — товарный эшелон,
   в вагоны с узлами садятся немецкие семьи (без насилия), с другой стороны прибывают переселенцы с чемоданами. Главный свет — серое утро,
   пар паровоза, тёплый свет из окон вокзала. На «Кёнигсберг» Том кистью закрашивает старое имя; на «Калининградом» — новое имя;
   на «немцев» эшелон трогается влево; на «Германию» — счётчик «≈ 102 000 · 1947–1948». */
(() => {
  const L = KGC.ink, GR = 1560;
  EV.rn_old = wtk('s5', 'Кёнигсберг'); EV.rn_new = wtk('s5', 'Калининградом,'); EV.rn_ger = wtk('s5', 'немцев'); EV.rn_out = wtk('s5', 'Германию.');
  KEYW.push('Калининградом,', 'Германию.');
  const paint = t => sm(clamp((t - EV.rn_old) / Math.max(0.5, EV.rn_new - EV.rn_old + 0.3))), go = t => sm(clamp((t - EV.rn_ger) / 2.4));
  function sky(t) { vgrad(-900, 1300, ['#7a8290', '#a8b0b8', '#d8d4cc'], 1); for (let i = 0; i < 5; i++) { const dx = (t * 6 + i * 120) % 300; blob([[-300 + dx + i * 300, 260 + (i % 3) * 80], [-40 + dx + i * 300, 220 + (i % 3) * 80], [200 + dx + i * 300, 250 + (i % 3) * 80], [-20 + dx + i * 300, 290 + (i % 3) * 80]], { wash: '#c8ccd2', washA: 0.8, line: false }); } }
  function station(t) {                                              // вокзал: фасад с арками, часы, вывеска, выбитые окна
    rect(-400, 700, 1400, 560, { wash: '#b8a890', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 5; q++) { shape([[-320 + q * 280, 1260], [-320 + q * 280, 960], [-220 + q * 280, 880], [-120 + q * 280, 960], [-120 + q * 280, 1260]], { wash: q % 2 ? '#ffd890' : '#3a3a44', washA: 1, w: 2, col: L }); }
    blob([[-400, 700], [-300, 640], [-200, 690], [-100, 620], [0, 700]], { wash: '#6a5a4a', washA: 1, w: 1.6, col: L }); rect(200, 520, 200, 180, { wash: '#b8a890', washA: 1, w: 2, col: L }); ell(300, 600, 60, 60, { wash: '#f4f0e8', washA: 1, w: 3, col: L }); pencil([[300, 600], [300, 556]], { w: 4, col: L, pass2: false }); pencil([[300, 600], [330, 610]], { w: 4, col: L, pass2: false });
    push(300, 760, 1); rect(-320, -50, 640, 100, { wash: '#2a3a4a', washA: 1, w: 3, col: L }); const p = paint(t);
    ctx.save(); ctx.beginPath(); ctx.rect(-320 + 640 * p, -50, 640, 100); ctx.clip(); txt('KÖNIGSBERG', 0, 6, 70, { col: '#e8e0d0', font: 'Osw' }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(-320, -50, 640 * p, 100); ctx.clip(); rect(-320, -50, 640, 100, { wash: '#8a2a20', washA: 1, line: false }); txt('КАЛИНИНГРАД', 0, 6, 64, { col: '#f4e8c0', font: 'Osw' }); ctx.restore(); pop();
    depthFog('#c8c8c8', 0.06); }
  function tracks(t) {                                               // пути, эшелон, люди садятся/прибывают
    rect(-900, 1300, 2900, 160, { wash: '#6a625a', washA: 1, w: 2, col: L }); for (const y of [1340, 1400]) pencil([[-900, y], [2000, y]], { w: 6, col: '#3a3a3a', pass2: false }); for (let q = 0; q < 30; q++) rect(-880 + q * 100, 1330, 18, 80, { wash: '#4a3a2a', washA: 1, line: false });
    const gx = -go(t) * 1400; push(gx, 1340, 1); for (let w = 0; w < 5; w++) { const x = -100 + w * 330; rect(x - 150, -230, 300, 200, { wash: '#7a3a2a', washA: 1, w: 2, col: L }); rect(x - 40, -200, 80, 150, { wash: '#2a1a14', washA: 1, w: 1.4, col: L }); for (const d of [-100, 100]) ell(x + d, -20, 26, 26, { wash: '#1a1a1a', washA: 1, line: false }); }
      rect(1500, -300, 280, 270, { wash: '#1a1a1e', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) { const ph = (t * 0.8 + q / 4) % 1; ell(1560 + ph * 80, -360 - ph * 300, 60 + ph * 100, 40 + ph * 60, { wash: '#f0f0ec', washA: 0.8 * (1 - ph), line: false }); } pop();
    for (let q = 0; q < 5; q++) human(-60 + q * 110 + gx * (q < 3 ? 0.4 : 0), 1330, 0.66, t, { body: ['#5a5a6a', '#6a4a3a', '#4a5a4a', '#7a6a5a', '#3a3a4a'][q], hat: q % 2 ? 'scarf' : 'brim', hatCol: '#c8c0b0', long: q % 2 ? 1 : undefined, legs: '#2a2a2a', armR: 'hold', seed: 39500 + q, face: 'calm', flip: -1 });
    for (let q = 0; q < 4; q++) { const ph = clamp((t - S0.rename - q * 0.4) / 3); human(lerp(1500, 900 + q * 90, ph), 1440, 0.7, t, { body: ['#3a4a6a', '#6a5a3a', '#4a6a4a', '#8a4a3a'][q], hat: q % 2 ? 'cap' : 'scarf', hatCol: ['#3a3a3a', '#e8283a'][q % 2], long: q % 2 ? undefined : 1, legs: '#2a2a2a', armR: 'hold', seed: 39510 + q, walk: ph < 1 ? t * 8 : 0, face: 'smile', flip: -1 }); rect(lerp(1500, 900 + q * 90, ph) - 70, 1380, 40, 34, { wash: '#6a4a2a', washA: 1, w: 1.2, col: L }); }
  }
  function platform(t) { rect(-900, GR - 40, 2900, 900, { wash: '#8a8278', washA: 1, w: 2, col: L }); rect(-900, GR - 50, 2900, 20, { wash: '#e8d070', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 14; q++) pencil([[-800 + q * 180, GR - 30], [-860 + q * 180, 2300]], { w: 1.4, col: '#6a6258', pass2: false });
    push(-200, GR + 140, 1); for (let q = 0; q < 3; q++) rect(-60 + q * 20, -60 - q * 40, 120, 50, { wash: ['#6a4a2a', '#8a5a32', '#5a3a22'][q], washA: 1, w: 1.6, col: L }); pop();
    push(620, GR + 200, 1); rect(-20, -60, 40, 60, { wash: '#c8c8c8', washA: 1, w: 1.4, col: L }); rect(-26, -80, 52, 24, { wash: KGC.brick, washA: 1, w: 1.2, col: L }); pop();
    push(980, GR + 160, 1); pencil([[0, 0], [0, -300]], { w: 8, col: '#2a2a2e', pass2: false }); rect(-30, -350, 60, 60, { wash: '#ffe0a0', washA: 1, w: 2, col: L }); glow(0, -320, 70, 'rgba(255,220,150,1)', 0.3); pop();
    castShadow(330, GR + 120, 100, 400, 0.4, 0.3); lightPool(300, GR + 80, 700, 140, 'rgba(255,240,210,1)', 0.15); }
  function counter(t) { if (t < EV.rn_out - 0.15) return; const k = popK(t, EV.rn_out - 0.15, 0.3), n = Math.round(102000 * sm(clamp((t - EV.rn_out) / 0.7))); push(720, 1100, 0.85 * k, 0.03); rect(-240, -70, 480, 140, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: '#c8c0b0' });
    txt('≈ ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), 0, -14, 56, { col: '#f4e8d0', font: 'Osw' }); txt('ВЫСЕЛЕНЫ · 1947–1948', 0, 42, 28, { col: '#c8c0b0', font: 'Osw' }); pop(); }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 34, col: '#2a2420', pass2: false }); pencil([[0, -700], [300, -700]], { w: 16, col: '#2a2420', pass2: false }); pop(); }
  function extras(t) {                                              // носильщик с тачкой, плакат на стене, милиционер, собака с хозяйкой, газетный киоск
    push(1240, 1660, 1); rect(-80, -60, 160, 50, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); ell(80, -6, 22, 22, { wash: '#2a2a2a', washA: 1, line: false }); for (let q = 0; q < 3; q++) rect(-60 + q * 44, -110, 40, 50, { wash: ['#8a5a32', '#6a4a2a', '#a8844a'][q], washA: 1, w: 1.2, col: L }); pop();
    human(1140, 1660, 0.84, t, { body: '#5a5a4a', hat: 'cap', hatCol: '#3a3a3a', legs: '#2a2a2a', armR: 'hold', seed: 39530, face: 'calm', flip: -1 });
    human(-200, 1640, 0.84, t, { body: '#e8e0d0', bodyD: '#3a4a6a', hat: 'police', hatCol: '#3a4a6a', legs: '#2a2a3a', armR: 'hold', seed: 39531, face: 'calm' });
    push(-360, 1300, 1); rect(-110, -140, 220, 140, { wash: '#f4ecd8', washA: 1, w: 2, col: L }); txt('ПЕРЕСЕЛЕНЦЫ', 0, -100, 26, { col: KGC.brickD, font: 'Osw' }); txt('ДОБРО', 0, -60, 30, { col: L, font: 'Osw' }); txt('ПОЖАЛОВАТЬ', 0, -26, 26, { col: L, font: 'Osw' }); pop();
    push(500, 1720, 0.9); blob([[-40, 0], [-30, -30], [30, -34], [50, -16], [36, 0]], { wash: '#8a6a4a', washA: 1, w: 1.6, col: L }); ell(56, -38, 16, 12, { wash: '#8a6a4a', washA: 1, w: 1.4, col: L }); pop(); human(440, 1720, 0.82, t, { body: '#6a3a5a', hat: 'scarf', hatCol: '#c8c0b0', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 39532, face: 'calm' });
  }
  WORLD.rename = (t, u, cat) => { lay(40, () => sky(t)); lay(8, () => station(t)); lay(3, () => tracks(t)); lay(1.6, () => extras(t)); lay(1, () => { platform(t); cat(); }); lay(0.62, () => front(t)); lay(2.4, () => motes(16, [-100, 500, 1200, 1600], '#e8e8e8', t, 39520, { sp: 3, vx: -4, sz: 3, a: 0.4, wob: 8 })); };
  DIR.rename = {
    outfit: 'vatnik', light: { side: -1, rim: '#e8e0d0' }, grade: ['#1a1e24', 0.06], hud: t => counter(t),
    act: () => [[S0.rename, 'neutral'], [EV.rn_old, 'talk'], [EV.rn_new, 'proud'], [EV.rn_ger, 'neutral'], [EV.rn_out, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, prop: t < EV.rn_ger ? 'brush' : undefined, hand: t < EV.rn_ger ? [200, -420 + Math.sin(t * 10) * 30] : [170, -300], look: t < EV.rn_ger ? [0.3, -0.9] : [0.9, -0.2] }),
    cam: () => [[S0.rename, 520, 1000, 0.0], [EV.rn_old, 480, 920, 0.02], [EV.rn_new, 520, 960, 0.04], [EV.rn_ger, 620, 1100, -0.02, 'x'], [S1.rename, 640, 1100, 0.0]]
  };
  TRANS_IN.rename = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1, 540, 960, 1, null, e < 0.5 ? e * 1200 : -(1 - e) * 1200, 0); scr(() => { const a = Math.sin(e * Math.PI); rect(-20, 200, W + 40, 1400, { wash: '#7a3a2a', washA: a, w: 4, col: KGC.ink }); rect(W * 0.4, 300, 200, 1200, { wash: '#2a1a14', washA: a, line: false }); }); } };
})();
