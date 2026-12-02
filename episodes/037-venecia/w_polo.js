/* 037 — сцена `polo` (s3): «Но из болота выросла торговая империя: Марко Поло ушёл отсюда в Китай.»
   1271, Риальто утром: деревянный подъёмный мост Риальто, склады-фондако, у причала галера и когг, тюки шёлка, бочки, ящики
   с перцем, купцы с весами, грузчики. Главный свет — тёплое утреннее солнце справа сверху (лучи над каналом, длинные тени влево).
   Том-купец (красный камзол, берет с пером) на «империя» бросает на весы мешочек — чаша падает, монеты скачут; на «Марко»
   у трапа машет юноша с дорожной сумой; с «Поло» — карта-инфографика на весь кадр: путь Венеция → Акра → Ормуз → Кашгар → Пекин. */
(() => {
  const L = VEC.ink, WL = 1240, SUN = [980, 420];
  EV.pl_emp = wtk('s3', 'империя:'); EV.pl_marco = wtk('s3', 'Марко'); EV.pl_map = wtk('s3', 'Поло') + 0.25; EV.pl_china = wtk('s3', 'Китай.');
  KEYW.push('империя:', 'Китай.');
  function sky(t) { vgrad(-900, WL, ['#5a8ac8', '#a8c8e0', '#f8e0b0'], 1); glow(SUN[0], SUN[1], 220, 'rgba(255,230,170,1)', 0.35); ell(SUN[0], SUN[1], 56, 56, { wash: '#fff6d8', washA: 1, line: false });
    rays(SUN[0], SUN[1], 2.3, 0.6, 1100, 'rgba(255,236,190,1)', 0.12, 7, t);
    for (let i = 0; i < 4; i++) { const dx = (t * 10 + i * 120) % 300; blob([[-300 + dx + i * 300, 260 + i * 60], [-100 + dx + i * 300, 230 + i * 60], [120 + dx + i * 300, 250 + i * 60], [0 + dx + i * 300, 280 + i * 60]], { wash: '#ffffff', washA: 0.7, line: false }); }
    for (let i = 0; i < 6; i++) { const x = 200 + i * 130 + Math.sin(t + i) * 30, y = 520 + (i % 2) * 40; pencil([[x - 14, y - Math.sin(t * 8 + i) * 7], [x, y], [x + 14, y - Math.sin(t * 8 + i) * 7]], { w: 3, col: '#3a3a4a', pass2: false }); } }
  function far(t) {                                                  // даль: колокольни, ранние дома, Риальто деревянный
    campanile(-100, WL - 60, 0.5, t); campanile(1200, WL - 60, 0.45, t);
    for (let i = 0; i < 8; i++) palazzo(-250 + i * 200, WL - 40, 180, 220 + (i % 3) * 40, [VEC.ochre, '#d8a878', VEC.cream, VEC.pink][i % 4], t, { seed: 60 + i, floors: 2, pali: false, chim: 1, door: false, smoke: i % 3 === 0 });
    push(560, WL - 40, 1); for (const d of [-1, 1]) { poly([[d * 420, 0], [d * 380, -120], [d * 90, -150], [d * 90, -110], [d * 360, -80], [d * 400, 0]], { wash: VEC.woodL, washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) pencil([[d * (120 + q * 50), -140 + q * 6], [d * (120 + q * 50), -100 + q * 12]], { w: 3, col: VEC.woodD, pass2: false }); }
    const lift = Math.sin(t * 0.8) * 0.5 + 0.5; for (const d of [-1, 1]) { push(d * 90, -140, 1, -d * lift * 0.5); rect(d < 0 ? 0 : -90, -8, 90, 16, { wash: VEC.wood, washA: 1, w: 1.6, col: L }); pop(); }
    for (let q = 0; q < 3; q++) human(-300 + q * 220, -120, 0.4, t, { body: ['#8a3a3a', '#3a5a8a', '#6a5a3a'][q], hat: 'merchant', hatCol: '#5a2a2a', legs: '#3a2a2a', armR: 'swing', seed: 37300 + q, face: 'smile' }); pop();
    depthFog('#e8e8f0', 0.08); }
  function harbor(t) {                                               // средний план: галера и когг у причала, склады, грузчики
    palazzo(-460, WL, 420, 420, '#d8b888', t, { seed: 71, floors: 2, cols: 4, pali: false, loggia: false }); for (let q = 0; q < 4; q++) { push(-400 + q * 100, WL - 30, 1); blob([[-36, 0], [-36, -90], [0, -120], [36, -90], [36, 0]], { wash: '#2a1a10', washA: 1, w: 1.4, col: L }); pop(); }
    canal(WL, t, { c1: '#3a9a9a', c2: '#1a5a66' });
    push(640, WL + 30, 1, Math.sin(t * 1.2) * 0.01); blob([[-420, -40], [420, -40], [380, 30], [-380, 30]], { wash: '#6a4a2a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 14; q++) pencil([[-360 + q * 54, 10], [-380 + q * 54, 120 + Math.sin(t * 3 + q) * 20]], { w: 4, col: VEC.woodD, pass2: false });
    pencil([[-40, -40], [-20, -600]], { w: 9, col: VEC.woodD, pass2: false }); pencil([[-320, -460], [260, -560]], { w: 6, col: VEC.woodD, pass2: false });
    poly([[-300, -460], [240, -556], [180, -200], [-200, -120]], { wash: '#f4e8d0', washA: 1, w: 2, col: L }); poly([[-300, -460], [240, -556], [200, -420], [-260, -340]], { wash: VEC.cin, washA: 0.8, line: false });
    ell(-10, -320, 46, 46, { wash: VEC.gold, washA: 1, w: 2, col: L }); txt('✦', -10, -316, 50, { col: VEC.cin, font: 'Osw' });
    for (let q = 0; q < 4; q++) human(-280 + q * 160, -40, 0.5, t, { body: ['#5a4a3a', '#7a3a2a', '#3a4a6a', '#6a6a4a'][q], legs: '#3a2a1a', armR: q % 2 ? 'up' : 'hold', seed: 37310 + q, face: 'calm', flip: q % 2 ? -1 : 1 }); pop();
    push(1180, WL + 20, 0.8); blob([[-260, -60], [260, -60], [220, 40], [-220, 40]], { wash: '#5a3a22', washA: 1, w: 2.2, col: L }); pencil([[0, -60], [0, -560]], { w: 8, col: VEC.woodD, pass2: false }); rect(-200, -520, 400, 320, { wash: '#e8d8b8', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) pencil([[-200, -440 + q * 70], [200, -440 + q * 70]], { w: 1.4, col: '#a89878', pass2: false }); pop();
    for (let q = 0; q < 6; q++) { const ph = (t * 0.3 + q / 6) % 1; human(lerp(300, 120, ph), WL - 20, 0.55, t, { body: ['#8a6a4a', '#6a5a4a'][q % 2], legs: '#3a2a1a', armR: 'up', seed: 37320 + q, walk: t * 8, face: 'calm', flip: -1 }); }
  }
  function quay(t) {                                                 // набережная: товары, весы, купцы, юноша Марко у трапа
    rect(-700, 1580, 2400, 900, { wash: '#c8b898', washA: 1, w: 2.4, col: L }); const r = rng(37330); for (let i = 0; i < 70; i++) rect(r() * 2000 - 600, 1600 + r() * 400, 70, 34, { wash: r() > 0.5 ? '#b8a888' : '#d8c8a8', washA: 1, w: 1, col: '#8a7a5a' });
    rect(-700, 1570, 2400, 20, { wash: '#e8dcc0', washA: 1, w: 2, col: L });
    for (let q = 0; q < 3; q++) { push(720 + q * 90, 1600, 1); blob([[-46, 0], [-50, -80], [-40, -100], [40, -100], [50, -80], [46, 0]], { wash: [VEC.cin, '#3a6aa8', VEC.gold][q], washA: 1, w: 1.6, col: L }); pencil([[-46, -50], [46, -50]], { w: 2, col: '#2a1a10', pass2: false }); pop(); }
    for (let q = 0; q < 2; q++) { push(-200 + q * 110, 1610, 1); ell(0, -50, 46, 60, { wash: VEC.wood, washA: 1, w: 1.8, col: L }); for (const y of [-90, -10]) pencil([[-44, y], [44, y]], { w: 3, col: '#3a3a3a', pass2: false }); pop(); }
    push(-60, 1620, 1); rect(-60, -70, 120, 70, { wash: VEC.woodL, washA: 1, w: 1.6, col: L }); for (let q = 0; q < 12; q++) ell(-44 + (q % 6) * 18, -76 - Math.floor(q / 6) * 10, 8, 6, { wash: q % 3 ? '#3a2a1a' : '#c84a2a', washA: 1, line: false }); txt('PEPE', 0, -30, 24, { col: VEC.ink, font: 'Osw' }); pop();
    const tip = t > EV.pl_emp ? Math.min(1, (t - EV.pl_emp) / 0.2) : 0; push(560, 1600, 1); pencil([[0, 0], [0, -260]], { w: 6, col: VEC.goldD, pass2: false }); push(0, -260, 1, -0.25 * tip); pencil([[-140, 0], [140, 0]], { w: 5, col: VEC.goldD, pass2: false });
    for (const d of [-1, 1]) { pencil([[d * 140, 0], [d * 120, 70]], { w: 1.4, col: VEC.goldD, pass2: false }); pencil([[d * 140, 0], [d * 160, 70]], { w: 1.4, col: VEC.goldD, pass2: false }); ell(d * 140, 76, 50, 12, { wash: VEC.gold, washA: 1, w: 1.6, col: L }); } pop(); pop();
    if (t > EV.pl_emp) { const r2 = rng(37340); for (let i = 0; i < 12; i++) { const k = clamp((t - EV.pl_emp) / 0.7), x = 460 + r2() * 220, y0 = 1420; const y = y0 + Math.min(180, k * 400 * (0.6 + r2() * 0.6)) - Math.sin(k * Math.PI * 2) * 30 * (1 - k); ell(x + (r2() - 0.5) * 120 * k, y, 12, 12, { wash: VEC.gold, washA: 1, w: 1.4, col: VEC.goldD }); } }
    human(860, 1640, 0.85, t, { body: '#3a4a7a', hat: 'merchant', hatCol: VEC.cin, legs: '#2a2a3a', armR: t > EV.pl_marco ? 'wave' : 'hold', prop: 'scroll', seed: 37350, face: t > EV.pl_marco ? 'grin' : 'smile', flip: -1 });
    if (t > EV.pl_marco - 0.1) { const k = popK(t, EV.pl_marco - 0.1, 0.3); push(860, 1220, k, 0.04); rect(-130, -32, 260, 64, { wash: 'rgba(16,10,8,0.88)', washA: 0.9, w: 2, col: VEC.gold }); txt('МАРКО ПОЛО, 17', 0, 4, 30, { col: VEC.gold, font: 'Osw' }); pop(); }
    human(1040, 1660, 0.8, t, { body: '#6a3a2a', hat: 'merchant', hatCol: '#3a2a2a', beard: 'long', legs: '#2a2a2a', armR: 'point', seed: 37351, face: 'calm', flip: -1 });
    human(180, 1640, 0.8, t, { body: '#5a7a3a', hat: 'merchant', hatCol: '#2a4a2a', legs: '#3a2a1a', armR: 'hold', prop: 'stick', seed: 37352, face: 'smile' });
    for (let i = 0; i < 3; i++) pigeon(300 + i * 60, 1760 + (i % 2) * 14, 1, t, i + 2);
    push(-300, 1720, 1); blob([[-30, 0], [-20, -40], [30, -50], [60, -30], [40, 0]], { wash: '#c89a5a', washA: 1, w: 1.6, col: L }); ell(66, -54, 18, 14, { wash: '#c89a5a', washA: 1, w: 1.4, col: L }); for (const lx of [-20, -4, 26, 40]) pencil([[lx, -6], [lx, 18]], { w: 5, col: '#8a5a30', pass2: false }); pop();
    for (let q = 0; q < 4; q++) { push(-180 + q * 120, 1900 + (q % 2) * 30, 1); blob([[-50, 0], [-56, -80], [-30, -110], [30, -110], [56, -80], [50, 0]], { wash: ['#d8c090', '#b8a070', '#c8b080', '#a89060'][q], washA: 1, w: 1.8, col: L }); pencil([[-30, -106], [30, -106]], { w: 3, col: '#6a4a2a', pass2: false }); txt(['S', 'V', '✦', 'S'][q], 0, -50, 30, { col: VEC.cin, font: 'Osw' }); pop(); }
    push(560, 1940, 1); rect(-120, -110, 240, 110, { wash: VEC.wood, washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) pencil([[-120, -80 + q * 30], [120, -80 + q * 30]], { w: 1.4, col: VEC.woodD, pass2: false }); for (let q = 0; q < 5; q++) ell(-80 + q * 40, -122, 20, 12, { wash: ['#e8b030', '#c84a2a', '#8a3a8a'][q % 3], washA: 1, w: 1.2, col: L }); pop();
    push(860, 1930, 1); pencil(ellPts(0, -20, 90, 34, 0, 0, 30), { w: 10, col: '#c8a868', pass2: false, gap: false }); pencil(ellPts(0, -40, 70, 26, 0, 0, 30), { w: 10, col: '#b8985a', pass2: false, gap: false }); pop();
    push(1120, 1950, 1); for (let q = 0; q < 3; q++) { push(q * 60 - 60, 0, 1); blob([[-20, 0], [-26, -70], [-10, -96], [10, -96], [26, -70], [20, 0]], { wash: VEC.terra, washA: 1, w: 1.4, col: L }); pop(); } pop();
    castShadow(330, 1700, 100, 560, -0.4, 0.3); lightPool(700, 1700, 800, 140, 'rgba(255,230,170,1)', 0.25);
  }
  function front(t) { push(1320, 1100, 1); pencil([[0, 1400], [0, -500]], { w: 30, col: '#3a2416', pass2: false }); for (let q = 0; q < 5; q++) rect(-200, -400 + q * 70, 220, 16, { wash: '#4a2e18', washA: 1, w: 1.4, col: L }); pop();
    push(-250, 900, 1); line([[0, -400], [200, -300], [420, -340]], { w: 4, col: '#2a1a10', pass2: false }); for (let q = 0; q < 6; q++) poly([[40 + q * 60, -330], [70 + q * 60, -280], [100 + q * 60, -330]], { wash: [VEC.cin, VEC.gold, '#3a6aa8'][q % 3], washA: 1, w: 1.2, col: L }); pop(); }
  function polomap(t) {                                              // карта-инфографика: путь Поло
    scr(() => { const k0 = sm(clamp((t - EV.pl_map) / 0.25)); if (k0 <= 0) return; ctx.save(); ctx.globalAlpha = k0;
      const P = GLOBE.map(570, 1020, 10.2, 62, 38, { land: '#ecd8a8', sea: '#2a6a9a', seaD: '#1a4a7a' });
      const R = [[12.33, 45.44], [24, 37], [35, 33], [44, 33], [56.3, 27.1], [64, 37], [76, 39.5], [90, 41], [105, 40], [116.4, 39.9]];
      GLOBE.route(P, R, clamp((t - EV.pl_map) / 1.3), { col: VEC.cin, w: 14, label: '24 ГОДА ДО ДОМА', t, t0: EV.pl_map + 0.6 });
      GLOBE.city(P, 12.33, 45.44, 'ВЕНЕЦИЯ', { size: 34, left: true }); if (t > EV.pl_china - 0.2) GLOBE.city(P, 116.4, 39.9, 'ПЕКИН', { size: 34, left: true }); GLOBE.city(P, 35, 33, 'АКРА', { size: 26 }); GLOBE.city(P, 56.3, 27.1, 'ОРМУЗ', { size: 26 });
      const [mx, my] = P(R[Math.min(R.length - 1, Math.floor(clamp((t - EV.pl_map) / 1.3) * (R.length - 1)))]); push(mx, my - 40, 1); ell(0, 0, 26, 18, { wash: '#f4e8d0', washA: 1, w: 2, col: L }); pencil([[-14, -18], [-6, -34], [6, -26], [14, -38]], { w: 4, col: VEC.woodD, pass2: false }); pop();
      ctx.restore(); });
  }
  WORLD.polo = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(4, () => harbor(t)); lay(1, () => { quay(t); cat(); }); lay(0.62, () => front(t));
    lay(2.4, () => motes(22, [-100, 700, 1200, 1600], '#fff0c8', t, 37360, { sp: 4, vx: 3, sz: 3, a: 0.5, wob: 8 }));
    if (t > EV.pl_map) polomap(t);
  };
  DIR.polo = {
    outfit: 'explorer', light: { side: 1, rim: '#ffe0a0' }, grade: ['#3a2a1a', 0.05],
    act: () => [[S0.polo, 'smug'], [EV.pl_emp, 'proud'], [EV.pl_marco, 'grin'], [EV.pl_china, 'awe']],
    pose: (t, u, b) => { const w1 = clamp((t - S0.polo) / 0.8), drop = t > EV.pl_emp - 0.25 && t < EV.pl_emp + 0.3;
      return Object.assign(b, { x: lerp(120, 330, sm(w1)), y: 1700, s: 1.0, walk: w1 < 1 ? t * 9 : 0, prop: t < EV.pl_emp + 0.1 ? 'coin' : undefined, hand: drop ? [220, -280] : [180, -320], look: t > EV.pl_marco ? [0.8, -0.2] : [0.7, 0.2], point: t > EV.pl_marco && t < EV.pl_map }); },
    cam: () => [[S0.polo, 600, 1160, 0.12], [EV.pl_emp, 580, 1200, 0.18], [EV.pl_marco, 680, 1140, 0.06, 'x'], [EV.pl_map, 640, 1120, 0.1], [S1.polo, 640, 1120, 0.12]]
  };
  TRANS_IN.polo = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); if (e < 0.5) drawBuf(A); else drawBuf(B);                                   // парус проносится через кадр
    scr(() => { const x = lerp(1500, -900, e); poly([[x, -100], [x + 900, 100], [x + 800, 2100], [x - 100, 1900]], { wash: '#f4e8d0', washA: 1, w: 4, col: VEC.ink }); poly([[x, -100], [x + 900, 100], [x + 860, 700], [x + 20, 560]], { wash: VEC.cin, washA: 0.85, line: false }); ell(x + 440, 1000, 160, 160, { wash: VEC.gold, washA: 1, w: 3, col: VEC.ink }); }); } };
})();
