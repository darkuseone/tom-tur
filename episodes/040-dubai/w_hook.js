/* 040 — сцена `hook`. 0–1,25 с: глобус — Персидский залив, от Дубая золотые пунктиры торговых путей (Индия, Басра, Занзибар, Иран) →
   наезд → облака → набережная Дубай-Крика на закате: на заднем плане Бурдж-Халифа и стеклянные башни, на воде абры и доу, туристы.
   Главный свет — закатное солнце слева, золото на стекле. На «Пятьдесят девять тысяч» левая половина кадра «сворачивается» в 1968-й:
   низкие дома с барджилями в сепии вместо башен (граница-шторка); табло «1968: 59 000 · 2024: 3 825 000»; на «нефть» над горизонтом
   проступает призрак нефтяной вышки со штампом «?». Планы — window.DQ (петля). */
(() => {
  const G1 = 1.25, L = DBC.ink, GR = 1560, SUN = [140, 640];
  EV.hk_zoom = 0.38; EV.hk_land = G1; EV.hk_59 = Math.max(G1 + 0.05, wtk('h1', 'Пятьдесят')); EV.hk_68 = wtk('h1', 'восьмом!'); EV.hk_oil = wtk('h1', 'нефть?'); EV.hk_go = wtk('h2', 'Отматываем');
  KEYW.push('восьмом!', 'нефть?');
  const split = t => t > EV.hk_59 && t < EV.hk_go ? sm(clamp((t - EV.hk_59) / 0.6)) * (1 - sm(clamp((t - EV.hk_oil - 0.4) / 0.5))) : 0;
  function sky(t) { vgrad(-900, 1300, ['#3a4a8a', '#c87a8a', '#f8b070', '#ffe0a0'], 1); glow(SUN[0], SUN[1], 240, 'rgba(255,210,140,1)', 0.4); ell(SUN[0], SUN[1], 64, 64, { wash: '#fff0c8', washA: 1, line: false });
    for (let i = 0; i < 4; i++) { const x = 500 + i * 140 + Math.sin(t * 0.8 + i) * 30, y = 420 + (i % 2) * 40; pencil([[x - 16, y - Math.sin(t * 7 + i) * 7], [x, y], [x + 16, y - Math.sin(t * 7 + i) * 7]], { w: 3, col: '#3a2a3a', pass2: false }); } }
  function skyline(t) {                                              // Бурдж-Халифа, башни, отель-парус
    burj(760, 1200, 0.62, t); const T = [[-380, 520, '#6a9ac8'], [-200, 680, '#8ab0d8'], [-20, 460, '#5a8ab8'], [160, 600, '#7aa8d0'], [960, 500, '#6a98c8'], [1120, 640, '#8ab8e0'], [1300, 420, '#5a88b8']];
    T.forEach(([x, h, c], i) => towerD(x, 1200, 150, h, c, t, { top: i % 3 === 0 ? 80 : 0 })); sailHotel(400, 1200, 0.55, t); depthFog('#f8c8a0', 0.08); }
  function old68(t) {                                                // сепия 1968: низкие дома с барджилями (левая шторка)
    const s = split(t); if (s <= 0) return; const X = -900 + s * 1500; ctx.save(); ctx.beginPath(); ctx.rect(-900, -900, X + 900, 3000); ctx.clip();
    vgrad(-900, 1300, ['#c8a878', '#e8d0a0'], 1); for (let i = 0; i < 7; i++) barjeel(-500 + i * 220, 1200, 180, 110 + (i % 3) * 30, t, { col: '#d8c098', tower: i % 2 === 0 });
    for (let i = 0; i < 3; i++) palmD(-300 + i * 400, 1200, 260, t, i); ctx.restore(); pencil([[X, -900], [X, 2000]], { w: 10, col: DBC.gold, pass2: false }); }
  function creek(t) {                                                // залив: абры, доу, набережная напротив
    waterD(1230, t); for (let a = 0; a < 3; a++) { const x = ((t * (60 + a * 20) + a * 600) % 2200) - 600; push(x, 1300 + a * 60, 0.6); blob([[-140, -10], [140, -10], [120, 20], [-120, 20]], { wash: DBC.wood, washA: 1, w: 2, col: L }); rect(-100, -70, 200, 16, { wash: DBC.red, washA: 1, w: 1.4, col: L }); for (const d of [-90, 90]) pencil([[d, -60], [d, -10]], { w: 4, col: DBC.woodD, pass2: false });
      for (let q = 0; q < 3; q++) human(-60 + q * 60, -10, 0.36, t, { body: ['#e83a5a', '#f4f0e8', '#3a6ac8'][q], legs: '#2a2a2a', armR: 'hold', seed: 40040 + a * 3 + q, face: 'smile' }); pop(); }
    dhow(1100, 1290, 0.7, t, { seed: 2, flip: -1 });
    if (t > EV.hk_oil - 0.1 && t < EV.hk_go + 0.2) { const k = sm(clamp((t - EV.hk_oil + 0.1) / 0.4)); push(900, 1200, 1.3); pencil([[-80, 0], [0, -420 * k]], { w: 6, col: '#f4f0e8', a: 0.8, pass2: false }); pencil([[80, 0], [0, -420 * k]], { w: 6, col: '#f4f0e8', a: 0.8, pass2: false }); for (let q = 0; q < 4; q++) pencil([[-70 + q * 16, -60 - q * 90 * k], [70 - q * 16, -60 - q * 90 * k]], { w: 4, col: '#f4f0e8', a: 0.8, pass2: false });
      push(0, -480 * k, k, -0.1); ell(0, 0, 70, 70, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: DBC.red }); txt('?', 0, 6, 90, { col: DBC.red, font: 'Osw' }); pop(); pop(); }
  }
  function prom(t) {                                                 // набережная: плитка, туристы, торговец специями, кошки, фонари
    rect(-900, GR - 40, 2900, 900, { wash: '#d8c8a8', washA: 1, w: 2, col: L }); for (let q = 0; q < 18; q++) for (let r = 0; r < 7; r++) rect(-700 + q * 140 + (r % 2) * 70, GR - 30 + r * 70, 130, 62, { wash: (q + r) % 3 ? '#e4d4b4' : '#c8b494', washA: 1, w: 1, col: '#a8987a' });
    pencil([[-900, GR - 44], [2000, GR - 44]], { w: 8, col: '#8a7a5a', pass2: false });
    push(1000, GR + 130, 1); rect(-150, -100, 300, 100, { wash: DBC.wood, washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) { blob([[-130 + q * 56, -100], [-120 + q * 56, -150], [-90 + q * 56, -156], [-80 + q * 56, -100]], { wash: ['#c8282a', '#e8b030', '#8a4a1a', '#2a7a3a', '#e8781a'][q], washA: 1, w: 1.4, col: L }); } pop();
    human(1180, GR + 140, 0.82, t, { body: '#f4f0e8', hat: 'turban', hatCol: '#f4f0e8', long: 1, legs: '#f4f0e8', armR: 'hold', seed: 40050, face: 'smile', flip: -1 });
    const P = [[-140, '#3a6ac8', 'phone'], [120, '#e86a8a', null], [700, '#2a2a3a', 'phone'], [-320, '#e8b030', null]];
    P.forEach(([x, c, pr], i) => human(x, GR + 50 + (i % 2) * 30, 0.8, t, { body: c, hat: i % 2 ? 'brim' : 'cap', hatCol: '#f4f0e8', legs: '#2a2a36', armR: pr ? 'up' : 'swing', prop: pr || undefined, seed: 40060 + i, face: t > EV.hk_59 && t < EV.hk_go ? 'shock' : 'smile', flip: x > 500 ? -1 : 1 }));
    for (let q = 0; q < 2; q++) { push(400 + q * 80, GR + 330, 0.9, 0, q ? -1 : 1); blob([[-30, 0], [-20, -26], [20, -28], [34, -10], [24, 4]], { wash: q ? '#e8a858' : '#5a5a5a', washA: 1, w: 1.4, col: L }); line([[-30, -10], [-50, -40]], { w: 4, col: q ? '#e8a858' : '#5a5a5a', pass2: false }); pop(); }
    lightPool(SUN[0] + 400, GR + 80, 900, 160, 'rgba(255,210,140,1)', 0.25); castShadow(330, GR + 120, 100, 500, 0.5, 0.3);
  }
  function board(t) { if (t < EV.hk_68 - 0.1 || t > EV.hk_go) return; const k = popK(t, EV.hk_68 - 0.1, 0.3); push(720, 1060, 0.85 * k, -0.02); rect(-250, -90, 500, 180, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: DBC.gold });
    txt('1968: 59 000', 0, -32, 50, { col: '#e8d0a0', font: 'Osw' }); txt('2024: 3 825 000', 0, 40, 50, { col: DBC.gold, font: 'Osw' }); pop(); }
  function front(t) { palmD(-250, 2100, 1300, t, 7); push(1330, 1000, 1); pencil([[0, 1300], [0, -600]], { w: 14, col: '#2a2a2e', pass2: false }); for (const d of [-1, 1]) rect(d * 40 - 20, -660, 40, 60, { wash: '#ffe0a0', washA: 1, w: 2, col: L }); pop(); }
  window.DQ = { sky, skyline, creek, prom, front };
  function extras(t) {                                              // фотограф с селфи-палкой, семья с коляской, продавец каркаде с подносом
    human(560, 1700, 0.78, t, { body: '#e8e0d0', hat: 'brim', hatCol: '#e8b030', legs: '#2a2a36', armR: 'up', prop: 'phone', seed: 40080, face: 'grin', flip: -1 });
    human(-300, 1680, 0.8, t, { body: '#1a1a1a', hat: 'scarf', hatCol: '#1a1a1a', long: 1, legs: '#1a1a1a', armR: 'hold', seed: 40081, face: 'smile' }); push(-200, 1690, 0.8); rect(-50, -80, 100, 60, { wash: '#4a8ad8', washA: 1, w: 2, col: L }); for (const d of [-40, 40]) ell(d, -10, 16, 16, { wash: '#2a2a2a', washA: 1, line: false }); pop();
    human(860, 1720, 0.8, t, { body: '#f4f0e8', hat: 'turban', hatCol: DBC.red, long: 1, legs: '#f4f0e8', armR: 'up', seed: 40082, face: 'smile', flip: -1 }); push(900, 1440, 0.8); ell(0, 0, 60, 12, { wash: '#c8c8c8', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 3; q++) rect(-36 + q * 26, -30, 18, 30, { wash: '#a8202a', washA: 0.8, w: 1, col: L }); pop();
  }
  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1.8, () => extras(t)); lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, DB_GLOBE))); return; }
    lay(40, () => sky(t)); lay(14, () => { skyline(t); old68(t); }); lay(4, () => creek(t)); lay(1, () => { prom(t); cat(); }); lay(0.62, () => front(t));
    lay(2.2, () => motes(16, [-100, 600, 1200, 1500], '#ffe8c0', t, 40070, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 }));
    GLOBE.burst(t, G1);
  };
  DIR.hook = {
    outfit: 'hoodieDB', light: { side: -1, rim: '#ffc890' }, grade: ['#3a1a2a', 0.05], hud: t => board(t),
    act: () => [[0, 'awe'], [EV.hk_land, 'suspicious'], [EV.hk_59, 'shock'], [EV.hk_68, 'awe'], [EV.hk_oil, 'sideeye'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - G1) / 0.8); return Object.assign(b, { x: lerp(-40, 320, sm(w1)), y: GR + 120, s: 1.0, walk: w1 < 1 ? t * 9 : 0, look: t > EV.hk_oil ? [0.9, -0.5] : [0.6, -0.4], hand: t > EV.hk_go ? [170, -360] : [160, -300], point: t > EV.hk_oil && t < EV.hk_go, watchInHand: t > EV.hk_go, glow: t > EV.hk_go ? 0.5 : 0, tailUp: t > EV.hk_go }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 600, 1000, -0.2], [G1 + 0.6, 580, 1080, -0.12], [EV.hk_68, 560, 1060, -0.14, 'x'], [EV.hk_oil, 660, 1100, -0.04, 'x'], [EV.hk_go, 480, 1160, 0.1], [S1.hook, 480, 1180, 0.18]]
  };
  TRANS_IN.tunnel = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.4, 540, 960, 1, null, 0, e * 300, 0); scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); }); } };
})();
