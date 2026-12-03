/* 041 — сцена `answer` (s6, ОТВЕТ): «Как вставал? Каждый раз строил шире и быстрее — и уже в шестьдесят четвёртом пустил первый в мире скоростной поезд.»
   1964: эстакада Токайдо-синкансэн, белый поезд-«пуля» с синей полосой пролетает мимо, внизу стадион и олимпийские флажки (без символики
   колец — цветные флажки), новые бетонные дома, скоростная дорога, Токийская башня. Главный свет — ясное утро, солнце справа, блики на поезде.
   На «шире» город на заднем плане «раздвигается»: улицы-просеки; на «быстрее» — шкала «1945 → 1964 = 19 ЛЕТ»; на «поезд» синкансэн
   проносится через кадр, Том держит шляпу, табло «210 КМ/Ч · 1964». */
(() => {
  const L = TKC.ink, GR = 1560, SUN = [960, 420];
  EV.an_how = wtk('s6', 'вставал?'); EV.answer = wtk('s6', 'Строил'); EV.an_wide = wtk('s6', 'шире'); EV.an_fast = wtk('s6', 'быстрее'); EV.an_train = wtk('s6', 'поезд.');
  KEYW.push('быстрее.', 'поезд.');
  function sky(t) { vgrad(-900, 1300, ['#3a7ad8', '#9ac8ec', '#f0f4f4'], 1); glow(SUN[0], SUN[1], 200, 'rgba(255,250,220,1)', 0.35); ell(SUN[0], SUN[1], 54, 54, { wash: '#fffbe8', washA: 1, line: false }); fuji(-100, 1120, 0.6, t); }
  function city(t) {                                                 // новый Токио 1964: бетон, стадион, Токийская башня, хайвей
    tokyoTower(820, 1160, 0.7, t); const w = sm(clamp((t - EV.an_wide) / 0.8));
    for (let i = 0; i < 9; i++) { const x = -500 + i * 200 + (i - 4) * 30 * w; rect(x, 1160 - (180 + (i % 3) * 60), 150, 180 + (i % 3) * 60, { wash: ['#d8d4cc', '#c8c4bc', '#e8e4dc'][i % 3], washA: 1, w: 2, col: L }); windows(x + 10, 1160 - (180 + (i % 3) * 60) + 16, 130, 150 + (i % 3) * 60, 4, 5, 41600 + i, 0.2, '#ffe8b0', '#5a6a7a', 1); }
    push(300, 1160, 1); blob([[-260, 0], [-240, -90], [0, -130], [240, -90], [260, 0]], { wash: '#e8e4dc', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) { pencil([[-200 + q * 56, -110], [-200 + q * 56, -180]], { w: 3, col: '#5a5a5a', pass2: false }); rect(-200 + q * 56, -180, 30, 20, { wash: ['#2a6ad8', '#e8b030', '#1a1a1a', '#2a8a4a', '#d0342a'][q % 5], washA: 1, line: false }); } pop();
    rect(-900, 1160, 2900, 26, { wash: '#8a8a86', washA: 1, w: 1.6, col: L }); for (let c = 0; c < 4; c++) { const x = ((t * 260 + c * 600) % 2600) - 800; push(x, 1160, 0.4); blob([[-110, 0], [-100, -40], [-40, -70], [50, -70], [100, -40], [110, 0]], { wash: ['#f4f0e8', '#d0342a', '#2a6ad8', '#e8b030'][c], washA: 1, w: 2, col: L }); pop(); }
    depthFog('#e8f0f8', 0.07); }
  function viaduct(t) {                                              // эстакада синкансэна и сам поезд
    rect(-900, 1300, 2900, 40, { wash: TKC.concrete, washA: 1, w: 2, col: L }); for (let q = 0; q < 9; q++) rect(-700 + q * 300, 1340, 60, 160, { wash: '#a8a8a2', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) pencil([[-800 + q * 200, 1300], [-800 + q * 200, 1180]], { w: 3, col: '#5a5a5a', pass2: false }); pencil([[-900, 1190], [2000, 1190]], { w: 2, col: '#3a3a3a', pass2: false });
    const tr = clamp((t - EV.an_train + 0.6) / 1.0), x = lerp(2400, -1400, tr); if (tr > 0 && tr < 1) { shinkansen(x, 1300, 1.0, t); for (let q = 0; q < 8; q++) pencil([[x + 500 + q * 60, 1200 + q * 12], [x + 900 + q * 120, 1200 + q * 12]], { w: 4, col: '#ffffff', a: 0.7, pass2: false }); }
  }
  function ground(t) {                                               // сквер под эстакадой: люди с флажками, школьники, фотограф, велосипед
    rect(-900, GR - 40, 2900, 900, { wash: '#a8b888', washA: 1, w: 2, col: L }); for (let q = 0; q < 40; q++) pencil([[-800 + q * 70, GR + (q % 5) * 60], [-796 + q * 70, GR - 14 + (q % 5) * 60]], { w: 2, col: '#6a8a4a', pass2: false });
    shape([[400, 2400], [480, GR - 40], [640, GR - 40], [900, 2400]], { wash: '#d8d0c0', washA: 1, w: 1.4, col: L });
    const P = [[-200, '#1a2a4a', 'cap', 'wave'], [-60, '#1a2a4a', 'cap', 'wave'], [80, '#1a2a4a', 'cap', 'up'], [760, '#e8e0d0', 'brim', 'hold'], [900, '#d0342a', 'scarf', 'wave'], [1060, '#3a3a3a', 'brim', 'hold']];
    P.forEach(([x, c, h, a], i) => { human(x, GR + 40 + (i % 2) * 30, i < 3 ? 0.6 : 0.8, t, { body: c, hat: h, hatCol: i < 3 ? '#e8e0d0' : '#2a2a2a', long: i === 4 ? 1 : undefined, legs: '#2a2a2a', armR: t > EV.an_train ? 'up' : a, prop: i === 5 ? 'phone' : undefined, seed: 41610 + i, face: t > EV.an_train ? 'grin' : 'smile', flip: x > 500 ? -1 : 1 }); if (a === 'wave') { push(x + 40, GR - 200, 0.6); pencil([[0, 0], [0, -60]], { w: 2, col: '#3a3a3a', pass2: false }); rect(0, -60, 40, 26, { wash: '#f4f0e8', washA: 1, w: 1, col: L }); ell(20, -47, 8, 8, { wash: TKC.cin, washA: 1, line: false }); pop(); } });
    push(1200, GR + 200, 0.9); for (const d of [-50, 50]) pencil(ellPts(d, 0, 34, 34, 0, 0, 20), { w: 4, col: '#2a2a2a', pass2: false, gap: false }); line([[-50, 0], [0, -46], [50, 0]], { w: 4, col: '#2a6ad8', pass2: false }); pop();
    castShadow(330, GR + 120, 100, 400, -0.5, 0.3); lightPool(SUN[0] - 300, GR + 60, 800, 140, 'rgba(255,250,220,1)', 0.2);
  }
  function hud(t) {
    if (t > EV.an_fast - 0.1 && t < EV.an_train) { const k = popK(t, EV.an_fast - 0.1, 0.3), g = clamp((t - EV.an_fast) / 0.6); push(720, 1040, 0.85 * k, -0.02); rect(-240, -70, 480, 140, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: TKC.gold }); txt('1945', -170, -14, 34, { col: '#f4e8d0', font: 'Osw' }); txt('1964', 170, -14, 34, { col: '#f4e8d0', font: 'Osw' }); pencil([[-120, -14], [lerp(-120, 120, g), -14]], { w: 10, col: TKC.gold, pass2: false }); txt('= 19 ЛЕТ', 0, 44, 36, { col: TKC.gold, font: 'Osw' }); pop(); }
    if (t > EV.an_train - 0.1) { const k = popK(t, EV.an_train - 0.1, 0.3); push(720, 1040, 0.85 * k, 0.03); rect(-240, -80, 480, 160, { wash: TKC.paper, washA: 1, w: 3, col: L }); txt('ПЕРВЫЙ В МИРЕ', 0, -30, 34, { col: L, font: 'Osw' }); txt('СИНКАНСЭН · 1964', 0, 30, 40, { col: '#2a4a9a', font: 'Osw' }); pop(); } }
  function front(t) { push(-260, 2100, 1.2); sakuraTree(0, 0, 2.4, t, 2); pop(); push(1330, 1000, 1); rect(-80, -900, 160, 2300, { wash: '#a8a8a2', washA: 1, w: 2, col: L }); pop(); }
  function extras(t) {                                               // ещё горожане: клерк с портфелем, мама с ребёнком, продавец мороженого с тележкой, собака
    human(560, 1600, 0.75, t, { body: '#2a2a3a', hat: 'brim', hatCol: '#2a2a2a', legs: '#2a2a3a', armR: 'hold', seed: 41630, face: t > EV.an_train ? 'shock' : 'smile', look: [0.4, -0.6] });
    human(-340, 1620, 0.75, t, { body: '#e87a9a', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 41631, face: 'smile' }); human(-260, 1640, 0.45, t, { body: '#e8b030', hat: 'cap', hatCol: '#2a6ad8', legs: '#2a2a2a', armR: t > EV.an_train ? 'up' : 'wave', seed: 41632, face: 'grin' });
    push(1180, 1560, 0.8); rect(-80, -120, 160, 100, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); txt('АЙСУ', 0, -70, 26, { col: TKC.cin, font: 'Osw' }); for (const d of [-50, 50]) ell(d, -10, 22, 22, { wash: '#2a2a2a', washA: 1, line: false }); human(110, 0, 1, t, { body: '#f4f0e8', hat: 'cap', hatCol: '#f4f0e8', legs: '#2a2a2a', armR: 'hold', seed: 41633, face: 'smile', flip: -1 }); pop();
    push(-60, 1660, 0.7); blob([[-40, 0], [-30, -30], [30, -34], [44, -14], [34, 2]], { wash: '#a87848', washA: 1, w: 1.4, col: L }); ell(44, -40, 16, 14, { wash: '#a87848', washA: 1, w: 1.2, col: L }); pop();
    for (let q = 0; q < 4; q++) human(-500 + q * 130, 1440, 0.5, t, { body: ['#3a3a4a', '#e8e0d0', '#2a5a8a', '#8a3a2a'][q], hat: q % 2 ? 'brim' : 'cap', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: t > EV.an_train ? 'up' : 'swing', seed: 41640 + q, face: 'smile' }); }
  function fg(t) {                                                   // передний план: скамейка, велосипеды, клумба, урна
    push(900, 1960, 1.2); rect(-170, -70, 340, 20, { wash: TKC.wood, washA: 1, w: 2, col: L }); rect(-170, -130, 340, 18, { wash: TKC.wood, washA: 1, w: 2, col: L }); for (const d of [-150, 150]) pencil([[d, -50], [d, 0]], { w: 8, col: '#3a3a3a', pass2: false }); pop();
    push(80, 1980, 1.2); rect(-150, -40, 300, 40, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) ell(-130 + q * 37, -50, 16, 16, { wash: ['#e83a5a', '#f4e040', '#f4f0e8', '#e87a2a'][q % 4], washA: 1, w: 1, col: L }); pop();
    push(1240, 1960, 1.2); rect(-30, -90, 60, 90, { wash: '#4a6a4a', washA: 1, w: 2, col: L }); pop(); }
  WORLD.answer = (t, u, cat) => { lay(40, () => sky(t)); lay(10, () => city(t)); lay(3, () => viaduct(t)); lay(2, () => extras(t)); lay(1, () => { ground(t); cat(); }); lay(0.75, () => fg(t));  lay(0.62, () => front(t)); lay(2.4, () => motes(16, [-100, 500, 1200, 1700], TKC.sakura, t, 41620, { sp: 14, vx: 8, sz: 5, a: 0.7, wob: 12 })); };
  DIR.answer = {
    outfit: 'hoodieTK', light: { side: 1, rim: '#fff8e0' }, grade: ['#1a2a3a', 0.04], hud,
    act: () => [[S0.answer, 'suspicious'], [EV.answer, 'proud'], [EV.an_wide, 'talk'], [EV.an_fast, 'smug'], [EV.an_train, 'shock']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, hand: t > EV.an_train ? [60, -440] : [180, -300], look: t > EV.an_train ? [0.9, -0.5] : [0.6, -0.4], squash: t > EV.an_train && t < EV.an_train + 0.3 ? 0.06 : 0, tailUp: t > EV.an_train, point: t > EV.an_wide && t < EV.an_fast }),
    cam: () => [[S0.answer, 560, 1080, -0.04], [EV.answer, 600, 1060, 0.0, 'x'], [EV.an_fast, 580, 1080, 0.02], [EV.an_train, 600, 1120, 0.06, 'x'], [S1.answer, 600, 1120, 0.08]]
  };
  TRANS_IN.answer = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1, 540, 960, 1, null, e < 0.5 ? -e * 1600 : (1 - e) * 1600, 0); scr(() => { const a = Math.sin(e * Math.PI); for (let q = 0; q < 10; q++) pencil([[0, 200 + q * 150], [W, 200 + q * 150]], { w: 8, col: '#ffffff', a: a * 0.8, pass2: false }); }); } };
})();
