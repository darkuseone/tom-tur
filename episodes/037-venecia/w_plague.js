/* 037 — сцена `plague` (s5): «Потом чума унесла почти каждого третьего. В память — храм на миллионе свай.»
   1630, ночь у Гранд-канала: луна, тёмные палаццо с редкими окнами, двери с меловыми крестами, костёр (жгут вещи — без тел),
   лодка с доктором-«клювом», пустая набережная. Главный свет сначала — холодная луна + оранжевый костёр.
   На «чума» над каналом проходит лодка с доктором в маске-клюве; на «третьего» — инфографика «1 ИЗ 3 · ≈ 46 000»: три фигуры, одна гаснет;
   на «память» Том зажигает свечу, на набережную выходит процессия со свечами; на «храм» за каналом встаёт белая Салюте в лесах,
   рассвет заливает кадр тёплым светом; на «свай» под храмом — разрез со сваями и счётчик «≈ 1 000 000». */
(() => {
  const L = VEC.ink, WL = 1240, MOON = [860, 360];
  EV.pq_plague = wtk('s5', 'чума'); EV.pq_third = wtk('s5', 'третьего.'); EV.pq_mem = wtk('s5', 'память'); EV.pq_church = wtk('s5', 'храм'); EV.pq_piles = wtk('s5', 'свай.');
  KEYW.push('третьего.', 'свай.');
  const dawn = t => sm(clamp((t - EV.pq_church) / 0.8));
  function sky(t) { const d = dawn(t); vgrad(-900, WL, [lerpC('#0a1030', '#6a7ab8', d), lerpC('#1a2450', '#f0b890', d), lerpC('#2a3060', '#ffe0a8', d)], 1);
    if (d < 1) { glow(MOON[0], MOON[1], 160, 'rgba(200,220,255,1)', 0.3 * (1 - d)); ell(MOON[0], MOON[1], 56, 56, { wash: '#f0f4ff', washA: 1 - d, line: false }); }
    const r = rng(37500); for (let i = 0; i < 60; i++) { ctx.fillStyle = `rgba(255,255,240,${0.6 * (1 - d)})`; ctx.fillRect(r() * 1600 - 260, r() * 900 - 200, 3, 3); }
    if (d > 0) { glow(200, WL - 80, 400, 'rgba(255,200,130,1)', 0.35 * d); rays(200, WL - 80, -1.0, 0.8, 1400, 'rgba(255,220,160,1)', 0.12 * d, 6, t); } }
  function far(t) {                                                  // противоположный берег: тёмные дома, Салюте растёт на «храм»
    const d = dawn(t); for (let i = 0; i < 8; i++) palazzo(-300 + i * 220, WL - 20, 200, 240 + (i % 3) * 50, lerpC('#3a3a5a', [VEC.ochre, VEC.pink, VEC.cream][i % 3], d * 0.7), t, { seed: 80 + i, floors: 2, pali: false, chim: 1, door: false, night: d < 0.5 });
    if (t > EV.pq_church - 0.1) { const k = sm(clamp((t - EV.pq_church + 0.1) / 0.6)); ctx.save(); ctx.beginPath(); ctx.rect(-600, WL - 1200 + (1 - k) * 900, 2400, 1400); ctx.clip();
      salute(760, WL - 10, 0.95, t, { col: lerpC('#8a8aa0', '#f8f2e4', d) }); for (let q = 0; q < 5; q++) pencil([[520 + q * 120, WL], [520 + q * 120, WL - 720 + (q % 2) * 80]], { w: 4, col: VEC.woodD, a: 0.7 * (1 - d * 0.5), pass2: false });
      for (let q = 0; q < 5; q++) pencil([[480, WL - 140 - q * 130], [1040, WL - 140 - q * 130]], { w: 3, col: VEC.woodD, a: 0.6 * (1 - d * 0.5), pass2: false }); ctx.restore(); }
    depthFog(lerpC('#2a3050', '#f8e0c0', d), 0.08);
  }
  function canalP(t) {                                               // канал: лодка доктора, отражения, сваи-разрез под храмом
    canal(WL, t, { c1: lerpC('#1a3a50', '#3a8a98', dawn(t)), c2: '#0a2030', hl: lerpC('#6a8ab8', '#ffe0b0', dawn(t)) });
    const bx = lerp(1500, -600, clamp((t - EV.pq_plague + 0.5) / 4)); push(bx, WL + 60 + Math.sin(t * 2) * 3, 0.85);
    blob([[-260, -20], [260, -20], [220, 24], [-220, 24]], { wash: '#1a1410', washA: 1, w: 2, col: L }); rect(-120, -60, 180, 40, { wash: '#4a4a3a', washA: 1, w: 1.4, col: L });
    human(-180, -20, 0.6, t, { body: '#2a2a2a', hat: 'hood', hatCol: '#1a1a1a', long: 1, legs: '#1a1a1a', armR: 'hold', prop: 'oar', propAng: 0.4 + Math.sin(t * 2) * 0.2, seed: 37510, face: 'calm' });
    push(120, -20, 0.7); human(0, 0, 1, t, { body: '#1a1a1e', hat: 'brim', hatCol: '#1a1a1e', long: 1, legs: '#1a1a1a', armR: 'hold', prop: 'stick', seed: 37511, face: 'calm', flip: -1 }); poly([[-12, -330], [-110, -300], [-14, -296]], { wash: '#f4ecd8', washA: 1, w: 2, col: L }); ell(-24, -322, 12, 12, { wash: '#a8c8d8', washA: 1, w: 2, col: L }); pop();
    rect(-70, -60, 30, 40, { wash: '#ffd890', washA: 1, w: 1.2, col: L }); glow(-55, -40, 50, 'rgba(255,210,130,1)', 0.3); pop();
    if (t > EV.pq_piles - 0.1) { const k = sm(clamp((t - EV.pq_piles + 0.1) / 0.4)); rect(420, WL + 20, 700, 380 * k, { wash: '#0e3a44', washA: 0.9, line: false }); for (let q = 0; q < 16; q++) pile(450 + q * 42, WL + 24, 340 * k, 22, t, { col: q % 2 ? VEC.larch : VEC.wood }); }
  }
  function quayP(t) {                                                // набережная: двери с крестами, костёр, процессия со свечами
    rect(-700, 1580, 2600, 900, { wash: '#6a6a72', washA: 1, w: 2.4, col: L }); const r = rng(37520); for (let i = 0; i < 60; i++) rect(r() * 2200 - 600, 1600 + r() * 400, 70, 34, { wash: r() > 0.5 ? '#5a5a62' : '#7a7a82', washA: 1, w: 1, col: '#3a3a42' });
    rect(-700, 1570, 2600, 20, { wash: '#9a9aa2', washA: 1, w: 2, col: L });
    for (let q = 0; q < 2; q++) { push(-420 + q * 1500, 1580, 1); rect(-140, -620, 280, 620, { wash: '#5a4a4a', washA: 1, w: 2, col: L }); vwin(0, -260, 130, 250, { glass: '#1a1410', trim: '#8a8a8a' }); pencil([[-40, -200], [40, -110]], { w: 8, col: '#f4f0e8', pass2: false }); pencil([[40, -200], [-40, -110]], { w: 8, col: '#f4f0e8', pass2: false }); vwin(0, -520, 90, 140, { lit: dawn(t) < 0.3, glass: '#1a1a2a' }); pop(); }
    push(760, 1660, 1); for (let q = 0; q < 5; q++) pencil([[-60 + q * 30, 0], [-20 + q * 10, -40]], { w: 7, col: '#3a2a1a', pass2: false }); for (let q = 0; q < 6; q++) { const fl = Math.sin(t * 13 + q * 2) * 14; poly([[-60 + q * 22, -20], [-50 + q * 22, -110 - fl - (q % 2) * 30], [-38 + q * 22, -20]], { wash: q % 2 ? '#ff8a2a' : '#ffd24a', washA: 1, line: false }); }
    for (let q = 0; q < 4; q++) { const ph = (t * 0.5 + q / 4) % 1; ell(-10 + ph * 50, -150 - ph * 300, 24 + ph * 40, 18 + ph * 30, { wash: '#3a3a3a', washA: 0.5 * (1 - ph), line: false }); } glow(-10, -60, 110, 'rgba(255,150,60,1)', 0.35); pop();
    lightPool(760, 1700, 380, 100, 'rgba(255,150,60,1)', 0.35);
    if (t > EV.pq_mem - 0.1) { const k = clamp((t - EV.pq_mem + 0.1) / 1.0); for (let q = 0; q < 5; q++) { const x = lerp(1400, 700, k) + q * 130; human(x, 1660, 0.85, t, { body: ['#4a3a5a', '#e8e0d0', '#2a2a3a', '#5a2a2a', '#e8e0d0'][q], hat: q % 2 ? 'hood' : 'scarf', hatCol: ['#2a2a3a', '#e8e0d0'][q % 2], long: 1, legs: '#2a2a2a', armR: 'hold', prop: 'candle', seed: 37530 + q, walk: t * 6, face: 'calm', flip: -1 }); glow(x + 34, 1470, 30, 'rgba(255,210,130,1)', 0.35); } }
    for (let q = 0; q < 2; q++) human(-300 + q * 140, 1600, 0.65, t, { body: '#3a3a44', hat: 'hood', hatCol: '#2a2a2a', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 37540 + q, face: 'calm' });
    push(560, 1900, 1); rect(-110, -150, 220, 150, { wash: '#b8b0a0', washA: 1, w: 2, col: L }); rect(-130, -170, 260, 30, { wash: '#d8d0c0', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) rect(-90 + q * 70, -130, 40, 100, { wash: '#9a9284', washA: 1, w: 1.2, col: L }); pencil([[-80, -170], [-80, -300], [80, -300], [80, -170]], { w: 6, col: '#3a3a3a', pass2: false }); pencil([[0, -300], [0, -230]], { w: 2, col: '#8a7a5a', pass2: false }); rect(-18, -230, 36, 34, { wash: VEC.wood, washA: 1, w: 1.2, col: L }); pop();
    push(980, 1960, 1, 0.08); rect(-160, -90, 320, 70, { wash: VEC.woodD, washA: 1, w: 2, col: L }); for (const d of [-1, 1]) pencil(ellPts(d * 110, -10, 40, 40, 0, 0, 20), { w: 8, col: '#3a2a1a', pass2: false, gap: false }); pencil([[160, -60], [300, -110]], { w: 7, col: VEC.woodD, pass2: false }); for (let q = 0; q < 3; q++) blob([[-140 + q * 90, -90], [-130 + q * 90, -150], [-70 + q * 90, -150], [-60 + q * 90, -90]], { wash: '#8a7a5a', washA: 1, w: 1.4, col: L }); pop();
    for (let q = 0; q < 2; q++) { push(-300 + q * 100, 1980, 1); ell(0, -50, 44, 58, { wash: VEC.wood, washA: 1, w: 1.8, col: L }); pencil([[-42, -80], [42, -80]], { w: 3, col: '#3a3a3a', pass2: false }); pop(); }
    push(200, 1920, 1); ell(0, -20, 70, 30, { wash: '#3a2a1a', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 3; q++) rect(-50 + q * 30, -60, 24, 40, { wash: '#a89878', washA: 1, w: 1, col: L }); pop();
    push(-120, 1960, 1); blob([[-40, 0], [-30, -40], [40, -46], [56, -20], [44, 0]], { wash: '#5a5a5a', washA: 1, w: 1.6, col: L }); ell(60, -50, 16, 12, { wash: '#5a5a5a', washA: 1, w: 1.4, col: L }); pop();
    castShadow(330, 1700, 100, 520, 0.5, 0.3);
  }
  function third(t) {                                                // инфографика «1 из 3»
    if (t < EV.pq_third - 0.2 || t > EV.pq_mem + 0.3) return; const k = popK(t, EV.pq_third - 0.2, 0.3), fade = clamp((t - EV.pq_third) / 0.5);
    push(700, 1100, 0.85 * k, -0.02); rect(-250, -150, 500, 300, { wash: 'rgba(14,12,20,0.9)', washA: 0.92, w: 3, col: '#c8c8d8' });
    for (let q = 0; q < 3; q++) { const x = -140 + q * 140, gray = q === 2 ? fade : 0; ell(x, -70, 26, 26, { wash: lerpC('#f4e0c0', '#4a4a52', gray), washA: 1, w: 2, col: L }); blob([[x - 44, 30], [x - 36, -30], [x + 36, -30], [x + 44, 30]], { wash: lerpC('#c8a070', '#4a4a52', gray), washA: 1, w: 2, col: L }); }
    txt('1 ИЗ 3 · ≈ 46 000', 0, 96, 46, { col: '#f4e8d0', font: 'Osw' }); pop(); }
  function counterP(t) { if (t < EV.pq_piles - 0.05) return; const k = popK(t, EV.pq_piles - 0.05, 0.3), n = Math.round(1000000 * sm(clamp((t - EV.pq_piles) / 0.6)));
    push(760, 960, 0.85 * k, 0.03); rect(-240, -60, 480, 120, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: VEC.gold }); txt('≈ ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), 0, -8, 56, { col: VEC.gold, font: 'Osw' }); txt('СВАЙ ПОД САЛЮТЕ', 0, 40, 26, { col: '#f4e8d0', font: 'Osw' }); pop(); }
  function front(t) { push(-230, 1000, 1); pencil([[0, 1300], [0, -700]], { w: 34, col: '#141018', pass2: false }); for (let q = 0; q < 3; q++) pencil([[0, -500 + q * 200], [180, -560 + q * 200]], { w: 8, col: '#141018', pass2: false }); pop();
    push(1320, 1700, 1); rect(-160, -900, 320, 1400, { wash: '#1a1418', washA: 1, w: 2, col: L }); pop(); }
  WORLD.plague = (t, u, cat) => {
    lay(40, () => sky(t)); lay(12, () => far(t)); lay(3.5, () => canalP(t)); lay(1, () => { quayP(t); cat(); }); lay(0.62, () => front(t));
    lay(2.4, () => motes(30, [-100, 700, 1200, 1700], dawn(t) > 0.5 ? '#ffe8c0' : '#c8c8d8', t, 37550, { sp: 3, vx: -2, sz: 3, a: 0.5, wob: 8 }));
    moodDark(540, 1000, 600, 1500, '#04040c', 0.3 * (1 - dawn(t)));
    if (t > EV.pq_church && t < EV.pq_church + 0.3) screenFill('#ffe0a0', 0.15 * (1 - (t - EV.pq_church) / 0.3), 'lighter');
  };
  DIR.plague = {
    outfit: 'dutch', light: { side: 1, rim: '#ffb070' }, grade: ['#101830', 0.08],
    hud: t => { third(t); counterP(t); },
    act: () => [[S0.plague, 'neutral'], [EV.pq_plague, 'scared'], [EV.pq_third, 'neutral'], [EV.pq_mem, 'neutral'], [EV.pq_church, 'awe'], [EV.pq_piles, 'proud']],
    pose: (t, u, b) => Object.assign(b, { x: 330, y: 1720, s: 1.0, prop: t > EV.pq_mem ? 'lantern' : undefined, hand: t > EV.pq_mem ? [170, -280] : [150, -240], look: t > EV.pq_church ? [0.7, -0.6] : (t > EV.pq_plague ? [0.8, 0] : [0.3, 0]), glow: t > EV.pq_mem ? 0.4 : 0 }),
    cam: () => [[S0.plague, 560, 1150, 0.1], [EV.pq_plague, 620, 1120, 0.04], [EV.pq_third, 560, 1150, 0.08], [EV.pq_church, 620, 1020, -0.04, 'x'], [EV.pq_piles, 640, 1080, 0.0], [S1.plague, 640, 1080, 0.02]]
  };
  TRANS_IN.plague = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B);                                              // дым костра заволакивает кадр
    scr(() => { const r = rng(37560), a = Math.sin(e * Math.PI); for (let i = 0; i < 30; i++) ell(r() * W, r() * H, (200 + r() * 300) * (0.6 + a), (140 + r() * 200) * (0.6 + a), { wash: i % 2 ? '#2a2a30' : '#4a4048', washA: 0.85 * a, line: false }); }); } };
})();
