/* 042 — сцена `razin` (1670). Закат над Волгой: Том-казак на палубе головного струга Разина, флотилия идёт к Самаре на высоком берегу.
   Главный свет — низкое красное солнце справа за крепостью (контровой). Дальний план — Жигули фиолетовыми горбами, средний — струги флотилии с вёслами,
   ближний — соседний струг с гребцами, знаменосцем и барабанщиком; палуба: мачта, парус, канаты, бочки, сундук, пушечка, Разин на носу.
   «Не устерегла» — Том разводит лапами; «берёт» — струг тычется в берег (тряска), над башней крепости вместо царского стяга поднимается красный стяг Разина;
   «Разин» — Разин оборачивается, вскидывает саблю (сигнал, без удара), плашка «БУНТ СТЕПАНА РАЗИНА». Вход — дым пищали заволакивает кадр. */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.rz_not = wtk('s2', 'устерегла'); EV.rz_take = wtk('s2', 'берёт'); EV.rz_razin = wtk('s2', 'Разин.');
  KEYW.push('устерегла:', 'берёт', 'Разин.');
  SHAKES.push([EV.rz_take, 0.3, 9]);
  const bump = t => t > EV.rz_take ? Math.exp(-(t - EV.rz_take) * 5) * Math.sin((t - EV.rz_take) * 30) : 0;
  const rock = t => Math.sin(t * 1.4) * 0.012 + bump(t) * 0.02;

  function sky(t) { vgrad(-500, 1250, ['#3a2a5a', '#8a3a5a', '#e0603a', '#f8b058'], 1);
    glow(760, 1000, 420, 'rgba(255,140,60,1)', 0.55); ell(760, 1000, 90, 90, { wash: '#ffe0a0', washA: 1, line: false });
    rays(760, 1000, -1.57, 1.6, 1400, 'rgba(255,170,90,1)', 0.12, 9, t);
    for (let q = 0; q < 5; q++) { const x = ((q * 300 - t * 10) % 1700) - 300, y = 240 + q * 110; pencil([[x - 200, y], [x, y - 14], [x + 240, y + 6]], { w: 18, col: '#c85a5a', a: 0.45, pass2: false }); } }
  function hills(t) { shape([[-500, 1080], [-200, 960], [100, 990], [300, 930], [480, 1000], [560, 1060], [-500, 1060]], { wash: '#5a3a6a', washA: 1, w: 1.6, col: '#2a1a3a' });
    const r = rng(42210); for (let q = 0; q < 30; q++) { const x = -450 + r() * 980, y = 990 + r() * 70; ell(x, y, 16, 12, { wash: '#4a2e5a', washA: 0.9, line: false }); } depthFog('#e08060', 0.12); }
  function fortress(t) {                                             // Самара на высоком берегу справа, против солнца
    shape([[300, 1060], [440, 980], [640, 960], [1140, 950], [1400, 1060]], { wash: '#4a2a2a', washA: 1, w: 1.8, col: L });
    for (let x = 380; x < 1140; x += 16) { const h = 70 + ((x * 3) % 7) * 2; rect(x, 980 - h, 16, h + 4, { wash: '#3a2020', washA: 1, w: 0.8, col: '#1a0a0a' }); }
    push(560, 980, 1.25); rect(-40, -230, 80, 230, { wash: '#3a2020', washA: 1, w: 1.6, col: L }); poly([[-56, -230], [0, -330], [56, -230]], { wash: '#2a1414', washA: 1, w: 1.6, col: L });
    const fl = clamp((t - EV.rz_take - 0.1) / 0.7); pencil([[0, -330], [0, -420]], { w: 4, col: L, pass2: false });
    if (fl < 0.5) poly([[0, -420], [60, -405 + Math.sin(t * 6) * 4], [0, -390]], { wash: '#e8e0c0', washA: 1 - fl * 2, w: 1.4, col: L });
    else { const wv = Math.sin(t * 7) * 6; poly([[0, -420], [90, -410 + wv], [86, -370 + wv], [0, -376]], { wash: '#c8201a', washA: (fl - 0.5) * 2, w: 1.6, col: L }); } pop();
    push(860, 980, 1.1); rect(-34, -150, 68, 150, { wash: '#3a2020', washA: 1, w: 1.4, col: L }); poly([[-40, -150], [0, -200], [40, -150]], { wash: '#2a1414', washA: 1, w: 1.4, col: L }); ell(0, -214, 14, 16, { wash: '#5a4a4a', washA: 1, w: 1.2, col: L }); pop();
    for (let q = 0; q < 6; q++) { const x = 440 + q * 110; ell(x, 940, 6, 6, { wash: '#ffb050', washA: 1, line: false }); glow(x, 940, 26, 'rgba(255,170,80,1)', 0.4); }
    smoke(700, 920, t, 6, '#6a4a4a', 0.35, 42220, { sp: 0.2, s0: 20, grow: 80, rise: 300, dx: -60 }); }
  function water(t) { rect(-600, 1050, 2400, 700, { wash: '#6a2e3a', washA: 1, w: 1.4, col: '#3a1a22' }); vgrad(1050, 1500, ['rgba(255,150,80,0.5)', 'rgba(80,30,50,0)'], 1);
    for (let q = 0; q < 24; q++) { const x = 820 + Math.sin(q * 2.1) * (30 + q * 6) + Math.sin(t * 3 + q) * 8, y = 1070 + q * 18; pencil([[x - 30 - q * 2, y], [x + 30 + q * 2, y]], { w: 3, col: '#ffd090', a: 0.75 - q * 0.025, pass2: false }); }
    for (let q = 0; q < 20; q++) { const r = rng(42230 + q), x = -400 + r() * 1900, y = 1080 + r() * 400; pencil([[x, y], [x + 40 + r() * 50, y]], { w: 2, col: '#e8a080', a: 0.35, pass2: false }); } }
  function flotilla(t) {                                             // струги флотилии
    const P = [[-120, 1110, 0.3], [180, 1130, 0.36], [470, 1100, 0.26], [1180, 1120, 0.3], [-300, 1190, 0.46], [1240, 1210, 0.5]];
    P.forEach(([x, y, s], i) => strug(x + t * 16, y, s, t, { sail: true, sailCol: i % 2 ? '#c8682a' : '#b04a2a', crew: 5, flip: 1 })); }
  function sideBoat(t) {                                             // соседний струг: гребцы, знаменосец, барабанщик
    push(-60 + t * 10, 1420, 0.9, rock(t + 1));
    blob([[-520, -60], [-420, 40], [420, 40], [560, -90], [600, -140], [480, -70], [-500, -90]], { wash: '#5a3420', washA: 1, w: 2.4, col: L });
    for (let q = 0; q < 6; q++) pencil([[-460 + q * 160, -40], [520, -40]].slice(0, 2), { w: 1, col: '#3a1a0a', a: 0.3, pass2: false });
    for (let q = 0; q < 5; q++) { const x = -330 + q * 150, ph = Math.sin(t * 5 + q * 0.6); human(x, -70, 0.62, t, { body: ['#a83a2a', '#2a4a3a', '#6a4a2a', '#3a3a5a', '#8a2a2a'][q], hat: 'fur', hatCol: '#2a1a10', legs: '#2a2a2a', armR: 'hold', armL: 'hold', seed: 42240 + q, face: 'angry', beard: q % 2 ? 'long' : undefined });
      pencil([[x + 30, -230], [x + 140 + ph * 50, 90]], { w: 8, col: '#8a6a3a', pass2: false }); ell(x + 140 + ph * 50, 100, 18, 40, { wash: '#8a6a3a', washA: 1, w: 1.4, col: L, rot: 0.5 }); }
    human(440, -90, 0.66, t, { body: '#c8301e', hat: 'fur', hatCol: '#2a1a10', armR: 'up', seed: 42246, face: 'grin', flip: -1 });
    pencil([[470, -430], [470, -60]], { w: 6, col: '#3a2a1a', pass2: false }); const wv = Math.sin(t * 6) * 10; poly([[470, -430], [600, -420 + wv], [590, -340 + wv], [470, -350]], { wash: '#c8201a', washA: 1, w: 2, col: L });
    human(-460, -80, 0.6, t, { body: '#3a3a3a', hat: 'cap', hatCol: '#8a2a1a', armL: 'up', armR: 'up', seed: 42247, face: 'grin' }); ell(-460, -160, 46, 30, { wash: '#a0703c', washA: 1, w: 2, col: L });
    pop(); }
  function deck(t) {                                                 // палуба головного струга: мачта, парус, канаты, бочки, сундук, пушечка
    push(540, GR, 1, rock(t));
    shape([[-800, -110], [800, -130], [900, 500], [-900, 500]], { wash: '#8a5a32', washA: 1, w: 2.4, col: L });
    for (let q = 0; q < 10; q++) { const x = -700 + q * 160; pencil([[x * 0.85, -110], [x * 1.25, 500]], { w: 2, col: '#5a3418', pass2: false }); }
    for (let q = 0; q < 4; q++) pencil([[-900, -40 + q * 120], [900, -60 + q * 120]], { w: 1.4, col: '#5a3418', a: 0.5, pass2: false });
    pencil([[-380, -120], [-380, -2200]], { w: 34, col: '#5a3a1e', pass2: false }); pencil([[-900, -1880], [-60, -1920]], { w: 16, col: '#5a3a1e', pass2: false });
    const bl = Math.sin(t * 2) * 16, SP = [[-880, -1870], [-80, -1910], [-20 + bl, -1060], [-860 + bl * 0.5, -1010]];
    shape(SP, { wash: '#b8602e', washA: 0.95, w: 2.4, col: L }); hatch(pathOf(SP), { x: -900, y: -1920, w: 900, h: 920 }, { ang: 0.3, gap: 20, w: 1.4, col: '#7a3014', a: 0.35 });
    rect(-560, -1500, 150, 180, { wash: '#a04e22', washA: 0.9, w: 1.4, col: '#6a2a10', rot: 0.05 }); pencil([[-860 + bl * 0.5, -1010], [-20 + bl, -1060]], { w: 6, col: '#7a3a18', pass2: false });
    for (const [a, b] of [[[-380, -1900], [-760, -120]], [[-380, -1900], [780, -140]], [[-20, -1060], [420, -130]]]) pencil([a, b], { w: 3, col: '#3a2a1a', pass2: false });
    for (const [x, s] of [[-560, 1], [-430, 0.86]]) { push(x, -60, s); rect(-60, -150, 120, 150, { wash: '#7a4e2a', washA: 1, w: 2, col: L }); for (const d of [-118, -36]) pencil([[-62, d], [62, d]], { w: 5, col: '#2a2a2a', pass2: false }); pop(); }
    push(-250, -40, 1); rect(-90, -90, 180, 90, { wash: '#6a3a1a', washA: 1, w: 2, col: L }); blob([[-90, -90], [-70, -130], [70, -130], [90, -90]], { wash: '#7a4a24', washA: 1, w: 2, col: L }); rect(-14, -80, 28, 30, { wash: SMC.gold, washA: 1, w: 1.4, col: L }); pop();
    push(470, -70, 1); for (const d of [-40, 40]) ell(d, 0, 36, 36, { wash: '#4a2a12', washA: 1, w: 2, col: L }); rect(-80, -80, 140, 50, { wash: '#2a2a2a', washA: 1, w: 2, col: L, rot: -0.15 }); ell(80, -96, 22, 22, { wash: '#1a1a1a', washA: 1, w: 1.6, col: L }); pop();
    push(-660, -40, 1); for (let q = 0; q < 5; q++) pencil(ellPts(0, 0, 70 - q * 10, 24 - q * 3, 0, 0, 24), { w: 4, col: '#b89060', pass2: false, gap: false }); pop();
    pop(); }
  function razin(t) {                                                // Разин на носу (справа), сабля вверх на «Разин»
    const up = t > EV.rz_razin - 0.1, tr = popK(t, EV.rz_razin - 0.1, 0.35);
    push(860, GR - 20, 1, rock(t)); human(0, 0, 0.98, t, { body: '#a8241c', bodyD: '#5a0e0a', trim: SMC.gold, belt: '#e8c040', hat: 'fur', hatCol: '#2a1a10', legs: '#2a2a3a', boots: '#6a1a12', beard: 'long',
      armR: up ? 'up' : 'point', prop: 'sword', propAng: up ? -1.4 : -0.2, seed: 42250, face: up ? 'grin' : 'angry', flip: up ? -1 : 1, look: up ? -1 : 1, long: 1 });
    if (tr > 0) glow(60, -560, 80, 'rgba(255,220,150,1)', 0.3 * tr); pop();
    lightPool(860, GR + 10, 160, 26, 'rgba(255,160,90,1)', 0.3); }
  function gunwale(t) {                                              // передний план: борт струга, уключины, вёсла, брызги
    push(540, 1890, 1, rock(t) * 0.5); shape([[-800, -60], [800, -90], [800, 200], [-800, 200]], { wash: '#5a3418', washA: 1, w: 3, col: L });
    for (let q = 0; q < 4; q++) pencil([[-800, -30 + q * 36], [800, -60 + q * 36]], { w: 2, col: '#3a1e0c', pass2: false });
    for (let q = 0; q < 3; q++) { const x = -420 + q * 420, ph = Math.sin(t * 5 + q); rect(x - 14, -110, 28, 60, { wash: '#3a2a1a', washA: 1, w: 1.6, col: L }); pencil([[x, -90], [x + 200 + ph * 60, 260]], { w: 16, col: '#8a6a3a', pass2: false }); } pop();
    if (bump(t) !== 0) for (let q = 0; q < 14; q++) { const a = -2.6 + q * 0.18, d = (t - EV.rz_take) * 900; ell(900 + Math.cos(a) * d, 1700 + Math.sin(a) * d * 0.7, 14, 10, { wash: '#f0d8c8', washA: clamp(1 - (t - EV.rz_take) * 2), line: false }); }
    motes(18, [-100, 600, 1180, 1700], '#ffc890', t, 42260, { sp: -14, vx: 10, sz: 3, a: 0.55, wob: 10 }); }

  WORLD.razin = (t, u, cat) => {
    lay(40, () => sky(t)); lay(22, () => hills(t)); lay(16, () => fortress(t)); lay(12, () => water(t)); lay(9, () => flotilla(t)); lay(4, () => sideBoat(t));
    lay(1, () => { deck(t); razin(t); cat(); }); lay(0.62, () => gunwale(t)); depthFog('#e07050', 0.04);
  };
  DIR.razin = {
    outfit: 'kazakS', light: { side: 1, rim: '#ff9a5a' }, grade: ['#c84a3a', 0.08],
    hud: t => { if (t > EV.rz_razin && t < S1.razin) { const k = popK(t, EV.rz_razin, 0.3); push(560, 860, k, 0.03); rect(-290, -50, 580, 100, { wash: SMC.paper, washA: 0.95, w: 2.4, col: L }); txt('БУНТ СТЕПАНА РАЗИНА', 0, 12, 42, { col: SMC.bordo, font: 'Osw' }); pop(); } },
    act: () => [[S0.razin, 'annoyed'], [EV.rz_not, 'sideeye'], [EV.rz_take, 'shock'], [EV.rz_razin, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 360, y: GR + 120, s: 0.88, rot: rock(t), look: t > EV.rz_razin ? [0.9, -0.4] : t > EV.rz_take ? [0.6, -0.5] : [0, 0],
      hand: t > EV.rz_not && t < EV.rz_take ? [210, -320] : t > EV.rz_razin ? [220, -380] : undefined, handF: t > EV.rz_not && t < EV.rz_take ? [-210, -320] : undefined,
      squash: bump(t) * 0.06, nod: t > EV.rz_not && t < EV.rz_not + 0.5 ? 0.3 : 0 }),
    cam: () => [[S0.razin, 520, 960, -0.06], [EV.rz_not, 480, 1000, 0.02], [EV.rz_take - 0.05, 620, 900, 0.04], [EV.rz_take + 0.3, 640, 860, 0.12], [EV.rz_razin, 640, 980, 0.04], [S1.razin, 680, 1000, 0.12]]
  };
  TRANS_IN.razin = { a: 0.25, b: 0.35, fx(k, t, A, B) { const e = sm(k);                 // выстрел пищали: вспышка справа, дым заволакивает и редеет
    scr(() => { ctx.drawImage(e < 0.5 ? A : B, 0, 0); const r = rng(42270), cov = 1 - Math.abs(e - 0.5) * 2;
      if (e < 0.25) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,200,120,${0.8 * (1 - e * 4)})`; ctx.beginPath(); ctx.arc(1080, 1200, 220, 0, 6.283); ctx.fill(); ctx.restore(); }
      ctx.save(); for (let q = 0; q < 34; q++) { const x = 1100 - r() * 1300 * Math.min(1, e * 2.2), y = 1200 + (r() - 0.5) * 1700 * Math.min(1, e * 1.6), rad = (160 + r() * 260) * (0.4 + cov);
        ctx.fillStyle = `rgba(${200 + q % 3 * 12},${196 + q % 4 * 8},${188 + q % 2 * 10},${0.85 * cov + 0.1})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.283); ctx.fill(); } ctx.restore(); }); } };
})();
