/* 038 — сцена `dam` (s4): «В тридцать первом Невада разрешила азарт, а рядом начали плотину Гувера.»
   1931, вечер: Фремонт-стрит — первые клубы с лампочными вывесками, игровые столы в дверях, рабочие в касках идут с получкой;
   за городом — каньон Колорадо, бетонная дуга плотины растёт, канатная дорога с ковшом, прожекторы стройки.
   Главный свет — первые неоновые вывески (тёплые лампы), второй — синие сумерки и прожекторы плотины.
   На «разрешила» — штамп «ЗАКОН 1931 ✓» и вывески зажигаются цепочкой; на «азарт» Том бросает кости — они катятся по столу;
   на «плотину» камера уходит к каньону, ковш едет по канату, табло «ГОРОД: 5 → 25 ТЫС.». */
(() => {
  const L = VLC.ink, GR = 1560;
  EV.dm_law = wtk('s4', 'разрешила'); EV.dm_dice = wtk('s4', 'азарт,'); EV.dm_dam = wtk('s4', 'плотину'); EV.dm_hoover = wtk('s4', 'Гувера.');
  KEYW.push('азарт,', 'Гувера.');
  const lit = (t, i) => t > EV.dm_law + i * 0.08;
  function sky(t) { vgrad(-900, 1300, ['#1a2a5a', '#4a4a8a', '#d8806a', '#f8b878'], 1); const r = rng(38400); for (let i = 0; i < 30; i++) { ctx.fillStyle = 'rgba(255,250,240,0.6)'; ctx.fillRect(r() * 1600 - 260, r() * 600 - 200, 3, 3); } }
  function canyon(t) {                                               // каньон с плотиной, канатка, прожекторы
    shape([[-900, 1300], [-900, 700], [-300, 640], [200, 760], [260, 1300]], { wash: '#8a4a3a', washA: 1, w: 2, col: L }); shape([[2000, 1300], [2000, 680], [1400, 640], [880, 760], [820, 1300]], { wash: '#9a5a3a', washA: 1, w: 2, col: L });
    for (let q = 0; q < 8; q++) pencil([[-700 + q * 120, 720 + q * 20], [-680 + q * 120, 1280]], { w: 2, col: '#6a3a2a', a: 0.6, pass2: false });
    const dk = sm(clamp((t - S0.dam) / (S1.dam - S0.dam))) * 0.4 + 0.5; shape([[260, 1300], [250, 1300 - 520 * dk], [540, 1300 - 560 * dk], [830, 1300 - 520 * dk], [820, 1300]], { wash: '#b8ac98', washA: 1, w: 2.4, col: L }); shape([[540, 1300], [540, 1300 - 560 * dk], [830, 1300 - 520 * dk], [820, 1300]], { wash: '#8a7e6a', washA: 0.5, line: false }); for (let q = 0; q < 4; q++) rect(330 + q * 130, 1300 - 560 * dk - 40, 50, 50, { wash: '#a89c88', washA: 1, w: 1.4, col: L });
    for (let q = 0; q < 6; q++) pencil([[270, 1300 - q * 80 * dk], [810, 1300 - q * 80 * dk]], { w: 1.4, col: '#a8a090', pass2: false }); for (let q = 0; q < 8; q++) pencil([[300 + q * 70, 1300], [300 + q * 70, 1300 - 540 * dk]], { w: 1, col: '#a8a090', a: 0.6, pass2: false });
    pencil([[-300, 660], [1400, 660]], { w: 3, col: '#2a2a2a', pass2: false }); const bx = lerp(-200, 1300, ((t - S0.dam) * 0.25) % 1); push(bx, 660, 1); pencil([[0, 0], [0, 140]], { w: 3, col: '#2a2a2a', pass2: false }); rect(-40, 140, 80, 60, { wash: '#6a6a6a', washA: 1, w: 2, col: L }); pop();
    for (let q = 0; q < 6; q++) human(300 + q * 90, 1300 - 540 * dk, 0.32, t, { body: '#6a5a3a', hat: 'helmet', hatCol: '#f4f0e8', legs: '#3a2a1a', armR: q % 2 ? 'up' : 'hold', seed: 38410 + q, face: 'calm' });
    for (const x of [-200, 1300]) { pencil([[x, 1300], [x, 900]], { w: 8, col: '#3a3a3a', pass2: false }); shaft(x, 900, 80, 600, x < 0 ? -0.5 : 0.5, 'rgba(200,220,255,1)', 0.12); glow(x, 900, 50, 'rgba(220,235,255,1)', 0.35); }
    depthFog('#8a7aa8', 0.08);
  }
  function fremont(t) {                                              // улица: клубы, лампочные вывески, рабочие
    const S = [[-520, 'CLUB', VLC.gold], [-120, 'CASINO', VLC.red], [980, 'BAR', VLC.cyan], [1300, 'HOTEL', VLC.gold]];
    S.forEach(([x, n, c], i) => { rect(x - 170, 1080, 340, 300, { wash: ['#6a4a3a', '#5a3a4a', '#4a4a5a', '#6a5a3a'][i], washA: 1, w: 2, col: L }); rect(x - 50, 1240, 100, 140, { wash: lit(t, i) ? '#ffe0a0' : '#3a2a1a', washA: 1, w: 1.6, col: L });
      for (let q = 0; q < 2; q++) rect(x - 140 + q * 200, 1140, 80, 70, { wash: lit(t, i) ? '#ffd890' : '#2a2a3a', washA: 1, w: 1.2, col: L });
      rect(x - 150, 980, 300, 100, { wash: '#1a1418', washA: 1, w: 2, col: L }); txt(n, x, 1032, 54, { col: lit(t, i) ? c : '#4a4450', font: 'Osw' }); for (let q = 0; q < 12; q++) ell(x - 140 + q * 25.5, 972, 6, 6, { wash: lit(t, i) && Math.sin(t * 9 - q) > 0 ? VLC.gold : '#5a4a2a', washA: 1, line: false });
      if (lit(t, i)) { glow(x, 1030, 120, 'rgba(255,200,120,1)', 0.22); lightPool(x, 1400, 220, 50, 'rgba(255,210,140,1)', 0.3); } });
    for (let q = 0; q < 6; q++) { const ph = (t * 0.15 + q / 6) % 1; human(lerp(-500, 1400, ph), 1400, 0.66, t, { body: ['#6a5a3a', '#4a4a3a', '#7a6a4a'][q % 3], hat: q % 2 ? 'helmet' : 'cap', hatCol: q % 2 ? '#f4f0e8' : '#3a2a1a', legs: '#3a2a2a', armR: q === 2 ? 'wave' : 'swing', prop: q === 4 ? 'stick' : undefined, seed: 38420 + q, walk: t * 7, face: 'smile' }); }
    push(-300, 1420, 0.7); blob([[-140, 0], [-130, -50], [-60, -90], [60, -90], [120, -50], [140, 0]], { wash: '#1a1a1e', washA: 1, w: 2, col: L }); for (const d of [-80, 80]) ell(d, 4, 28, 28, { wash: '#141014', washA: 1, w: 1, col: '#888' }); pop();
  }
  function street(t) {                                               // ближний план: игровой стол, кости, бутылки, плевательница
    rect(-900, GR, 2900, 900, { wash: '#7a6250', washA: 1, w: 2, col: L }); const r = rng(38430); for (let i = 0; i < 60; i++) { ctx.fillStyle = 'rgba(40,30,20,0.35)'; ctx.fillRect(r() * 2600 - 700, GR + 20 + r() * 600, 10, 3); }
    push(700, GR + 100, 1); rect(-260, -120, 520, 30, { wash: '#1e6a3a', washA: 1, w: 2, col: L }); rect(-270, -130, 540, 14, { wash: '#6a3a1a', washA: 1, w: 1.6, col: L }); for (const d of [-220, 220]) pencil([[d, -90], [d, 0]], { w: 10, col: '#4a2e18', pass2: false });
    for (let q = 0; q < 6; q++) chip(-180 + q * 60, -140, 22, [VLC.red, '#2a6ad8', VLC.green][q % 3], 0); txt('CRAPS', 120, -104, 22, { col: '#f4e8c8', font: 'Osw' });
    if (t > EV.dm_dice) { const k = clamp((t - EV.dm_dice) / 0.7); for (let d = 0; d < 2; d++) { push(lerp(-300, 40 + d * 60, k), -150 - Math.abs(Math.sin(k * 9)) * 60 * (1 - k), 1, k * 12 + d); rect(-16, -16, 32, 32, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); ell(0, 0, 4, 4, { wash: L, washA: 1, line: false }); ell(-8, -8, 4, 4, { wash: L, washA: 1, line: false }); pop(); } } pop();
    human(1020, GR + 80, 0.9, t, { body: '#2a2a3a', hat: 'brim', hatCol: '#1a1a1a', legs: '#2a2a2a', armR: 'hold', seed: 38440, face: 'smile', flip: -1 });
    for (let q = 0; q < 3; q++) { push(-200 + q * 40, GR + 260, 1); rect(-10, -60, 20, 60, { wash: ['#3a6a3a', '#6a3a1a', '#3a3a6a'][q], washA: 0.9, w: 1.4, col: L }); pop(); }
    castShadow(330, GR + 120, 100, 400, 0.4, 0.3);
  }
  function hud(t) {
    if (t > EV.dm_law - 0.1 && t < EV.dm_dam) { const k = popK(t, EV.dm_law - 0.1, 0.3); push(720, 1080, 0.9 * k, -0.08); rect(-210, -70, 420, 140, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: VLC.green }); txt('ЗАКОН 1931 ✓', 0, 6, 54, { col: VLC.green, font: 'Osw' }); pop(); }
    if (t > EV.dm_hoover - 0.2) { const k = popK(t, EV.dm_hoover - 0.2, 0.3); push(700, 1100, 0.9 * k, 0.03); rect(-230, -60, 460, 120, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: VLC.gold }); txt('ГОРОД: 5 → 25 ТЫС.', 0, 6, 44, { col: VLC.gold, font: 'Osw' }); pop(); } }
  function front(t) { push(-250, 1000, 1); pencil([[0, 1300], [0, -800]], { w: 20, col: '#2a1a22', pass2: false }); for (let q = 0; q < 4; q++) ell(0, -760 + q * 40, 14, 14, { wash: VLC.gold, washA: 1, line: false }); pop(); }
  function extras(t) {                                              // автобус рабочих, газетчик, пёс, бочки с водой
    const bx = lerp(1600, -600, ((t - S0.dam) * 0.18) % 1); push(bx, 1470, 0.7, 0, -1); rect(-220, -170, 440, 140, { wash: '#e8b030', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 6; q++) rect(-200 + q * 70, -150, 54, 50, { wash: '#3a4a5a', washA: 1, w: 1.2, col: L }); for (const d of [-140, 140]) ell(d, -30, 34, 34, { wash: '#141014', washA: 1, line: false }); txt('BOULDER CITY', 0, -70, 30, { col: L, font: 'Osw' }); pop();
    human(980, 1540, 0.72, t, { body: '#5a6a8a', hat: 'cap', hatCol: '#3a3a3a', legs: '#3a2a1a', armR: 'up', prop: 'scroll', seed: 38460, face: 'grin', flip: -1 }); push(1060, 1560, 0.7); txt('EXTRA!', 0, -270, 30, { col: VLC.red, font: 'Osw' }); pop();
    push(-120, 1600, 0.8); blob([[-50, 0], [-40, -40], [30, -46], [60, -26], [40, 0]], { wash: '#c8945a', washA: 1, w: 1.6, col: L }); ell(66, -50, 20, 16, { wash: '#c8945a', washA: 1, w: 1.4, col: L }); for (const lx of [-30, -10, 30, 46]) pencil([[lx, -6], [lx, 18]], { w: 5, col: '#8a5a30', pass2: false }); pencil([[-50, -30], [-80, -60 + Math.sin(t * 12) * 10]], { w: 4, col: '#c8945a', pass2: false }); pop();
    for (let q = 0; q < 2; q++) { push(1240 + q * 70, 1600, 0.8); ell(0, -50, 34, 46, { wash: '#6a6a6a', washA: 1, w: 1.6, col: L }); txt('H2O', 0, -50, 20, { col: '#f4f0e8', font: 'Osw' }); pop(); }
  }
  WORLD.dam = (t, u, cat) => { lay(40, () => sky(t)); lay(14, () => canyon(t)); lay(5, () => fremont(t)); lay(1, () => { street(t); cat(); }); lay(2.2, () => extras(t)); lay(0.62, () => front(t));
    lay(2.4, () => motes(14, [-100, 700, 1200, 1700], '#ffd890', t, 38450, { sp: 2, vx: 2, sz: 3, a: 0.4, wob: 10 })); };
  DIR.dam = {
    outfit: 'iron', light: { side: 1, rim: '#ffc888' }, grade: ['#2a1a3a', 0.06], hud,
    act: () => [[S0.dam, 'talk'], [EV.dm_law, 'proud'], [EV.dm_dice, 'grin'], [EV.dm_dam, 'awe'], [EV.dm_hoover, 'smug']],
    pose: (t, u, b) => { const th = t > EV.dm_dice - 0.2 && t < EV.dm_dice + 0.3; return Object.assign(b, { x: 320, y: GR + 120, s: 1.0, hand: th ? [240, -260] : [180, -300], look: t > EV.dm_dam ? [0.4, -0.9] : [0.8, 0.1], point: t > EV.dm_dam && t < EV.dm_hoover + 0.4 }); },
    cam: () => [[S0.dam, 600, 1260, 0.06], [EV.dm_law, 560, 1200, 0.0], [EV.dm_dice, 640, 1300, 0.1, 'x'], [EV.dm_dam, 600, 1120, -0.04, 'x'], [S1.dam, 600, 1120, -0.02]]
  };
  TRANS_IN.dam = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const y = lerp(-H, H, e); rect(-20, y, W + 40, H, { wash: '#c8c0b0', washA: 1, w: 4, col: VLC.ink }); for (let q = 0; q < 8; q++) pencil([[0, y + q * 240], [W, y + q * 240]], { w: 3, col: '#8a8270', pass2: false }); }); } };
})();
