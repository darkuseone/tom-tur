/* 041 — сцена `today` (t1): «Сегодня тут тридцать три миллиона. Но в двадцать пятом ООН вывела первой Джакарту.»
   2026, смотровая площадка над Токио на закате: море крыш до горизонта, Скайтри, Фудзи, поезда, туристы у стекла с телефонами.
   Главный свет — закат за Фудзи, стекло отражает. На «тридцать три» — счётчик «≈ 33 000 000»; на «Джакарту» — пьедестал «ООН · 2025»:
   1 ДЖАКАРТА ≈ 42 МЛН, 2 ДАККА ≈ 37 МЛН, 3 ТОКИО ≈ 33 МЛН; Том смеётся и разводит лапами. */
(() => {
  const L = TKC.ink, GR = 1560, SUN = [200, 760];
  EV.td_33 = wtk('t1', 'тридцать'); EV.td_un = wtk('t1', 'ООН'); EV.td_jak = wtk('t1', 'Джакарту.');
  KEYW.push('миллиона.', 'Джакарту.');
  function sky(t) { vgrad(-900, 1300, ['#2a3a7a', '#c87a8a', '#f8b070', '#ffe0a0'], 1); glow(SUN[0], SUN[1], 240, 'rgba(255,200,130,1)', 0.4); fuji(200, 1000, 0.8, t); ell(SUN[0], SUN[1] + 40, 60, 60, { wash: '#fff0c8', washA: 0.9, line: false }); }
  function sprawl(t) {                                               // море крыш, Скайтри, поезда
    push(980, 1180, 0.8); pencil([[0, 0], [0, -1000]], { w: 22, col: '#c8d0d8', pass2: false }); for (let q = 0; q < 3; q++) ell(0, -620 - q * 150, 50 - q * 10, 16, { wash: '#a8b8c8', washA: 1, w: 1.4, col: L }); pop();
    const r = rng(41700); for (let row = 0; row < 5; row++) for (let i = 0; i < 26; i++) { const x = -800 + i * 110 + (row % 2) * 55 + r() * 20, h = 40 + r() * (60 + row * 60), y = 1060 + row * 40; rect(x, y - h, 90, h, { wash: lerpC('#8a7a8a', '#4a4a5a', row / 5), washA: 1, w: 1, col: L }); if (row > 2) windows(x + 8, y - h + 8, 74, h - 16, 3, Math.max(1, Math.floor(h / 30)), 41710 + row * 30 + i, 0.4, '#ffd890', '#3a3a4a', 1); }
    for (let c = 0; c < 2; c++) { const x = ((t * (200 + c * 100) + c * 1000) % 2600) - 800; push(x, 1240, 0.35); shinkansen(0, 0, 1, t); pop(); }
    depthFog('#f0b8a0', 0.08); }
  function deck(t) {                                                 // смотровая: стекло, перила, туристы с телефонами, бинокль-автомат
    rect(-900, 1300, 2900, 20, { wash: '#a8a8b0', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) pencil([[-800 + q * 300, 400], [-800 + q * 300, 1300]], { w: 6, col: '#3a3a44', pass2: false }); pencil([[-900, 1240], [2000, 1240]], { w: 8, col: '#c8c8d0', pass2: false });
    rect(-900, GR - 40, 2900, 900, { wash: '#4a4650', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) pencil([[-800 + q * 180, GR - 40], [-860 + q * 180, 2300]], { w: 1.4, col: '#3a3640', pass2: false });
    const P = [[620, '#e83a5a', 'phone'], [760, '#2a2a3a', null], [900, '#e8e0d0', 'phone'], [1060, '#3a6ac8', null], [1200, '#e8b030', 'phone'], [-200, '#4a8a6a', 'phone']];
    P.forEach(([x, c, pr], i) => human(x, GR + 40 + (i % 2) * 30, 0.8, t, { body: c, hat: ['cap', undefined, 'scarf', 'brim'][i % 4], hatCol: '#f4f0e8', long: i === 2 ? 1 : undefined, legs: '#2a2a36', armR: pr ? 'up' : 'swing', prop: pr || undefined, seed: 41720 + i, face: t > EV.td_jak ? 'shock' : 'smile', flip: -1 }));
    push(460, GR + 60, 1); pencil([[0, 0], [0, -200]], { w: 10, col: '#3a3a3a', pass2: false }); rect(-50, -270, 100, 70, { wash: '#2a6ad8', washA: 1, w: 2, col: L }); for (const d of [-20, 20]) ell(d, -236, 14, 14, { wash: '#1a1a1a', washA: 1, w: 1.4, col: '#888' }); pop();
    lightPool(SUN[0] + 300, GR + 80, 900, 160, 'rgba(255,200,130,1)', 0.28); castShadow(330, GR + 120, 100, 500, 0.5, 0.3);
  }
  function hud(t) {
    if (t > EV.td_33 - 0.1 && t < EV.td_un) { const k = popK(t, EV.td_33 - 0.1, 0.3), n = Math.round(33000000 * sm(clamp((t - EV.td_33) / 0.7))); push(720, 1040, 0.85 * k, -0.02); rect(-250, -70, 500, 140, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: TKC.gold }); txt('≈ ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), 0, -12, 56, { col: TKC.gold, font: 'Osw' }); txt('АГЛОМЕРАЦИЯ ТОКИО', 0, 44, 26, { col: TKC.paper, font: 'Osw' }); pop(); }
    if (t > EV.td_un - 0.1) { const k = popK(t, EV.td_un - 0.1, 0.3); push(700, 1060, 0.85 * k, 0); rect(-260, -200, 520, 400, { wash: TKC.paper, washA: 1, w: 3, col: L }); txt('ООН · 2025', 0, -166, 32, { col: L, font: 'Osw' });
      const S = [[0, 'ДЖАКАРТА', '≈ 42 МЛН', 170, '#e8b030'], [-160, 'ДАККА', '≈ 37 МЛН', 130, '#c8c8c8'], [160, 'ТОКИО', '≈ 33 МЛН', 100, '#c87a4a']];
      S.forEach(([x, n, v, h, c], i) => { const on = i === 0 ? t > EV.td_jak - 0.2 : true; rect(x - 70, 160 - h, 140, h, { wash: c, washA: 1, w: 2, col: L }); txt(String(i + 1), x, 160 - h / 2, 50, { col: L, font: 'Osw' }); txt(n, x, 160 - h - 56, 26, { col: on ? L : '#8a8a8a', font: 'Osw' }); txt(v, x, 160 - h - 24, 24, { col: on ? TKC.cinD : '#8a8a8a', font: 'Osw' }); }); pop(); } }
  function front(t) { push(-260, 1000, 1); rect(-60, -900, 120, 2300, { wash: '#2a2a32', washA: 1, w: 2, col: L }); pop(); push(1330, 1000, 1); rect(-60, -900, 120, 2300, { wash: '#2a2a32', washA: 1, w: 2, col: L }); pop(); }
  function extras(t) {                                               // дальняя часть смотровой: туристы, школьники с гидом и флажком, пара с селфи-палкой
    for (let q = 0; q < 5; q++) human(-500 + q * 120, 1470, 0.55, t, { body: '#1a2a4a', hat: 'cap', hatCol: '#e8e0d0', legs: '#2a2a2a', armR: q === 2 ? 'up' : 'swing', seed: 41740 + q, face: 'grin', flip: -1 });
    push(-640, 1470, 0.55); human(0, 0, 1, t, { body: '#e8b030', hat: 'brim', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: 'up', seed: 41746, face: 'smile' }); pencil([[40, -260], [40, -420]], { w: 3, col: '#2a2a2a', pass2: false }); rect(40, -420, 60, 40, { wash: TKC.cin, washA: 1, w: 1, col: L }); pop();
    push(1000, 1480, 0.6); human(-50, 0, 1, t, { body: '#c83a7a', long: 1, legs: '#2a2a2a', armR: 'up', seed: 41747, face: 'grin', flip: -1 }); human(50, 0, 1, t, { body: '#3a3a4a', hat: 'cap', hatCol: '#e8e0d0', legs: '#2a2a2a', armR: 'up', seed: 41748, face: 'grin', flip: -1 }); pencil([[0, -260], [-60, -420]], { w: 3, col: '#2a2a2a', pass2: false }); rect(-80, -450, 40, 60, { wash: '#1a1a1a', washA: 1, w: 1, col: L }); pop();
    for (let q = 0; q < 3; q++) { const x = ((t * 30 + q * 400) % 1400) - 200, y = 600 + q * 70; push(x, y, 0.4); pencil([[-40, 0], [0, -8], [40, 0]], { w: 3, col: '#3a3a4a', pass2: false }); pop(); } }
  function fg(t) {                                                   // передний план: стекло с бликами, рюкзак, стаканчик, табличка
    for (let q = 0; q < 3; q++) pencil([[100 + q * 400, 400], [260 + q * 400, 1200]], { w: 30, col: '#ffffff', a: 0.08, pass2: false });
    push(860, 1960, 1.2); blob([[-60, 0], [-70, -110], [-40, -140], [40, -140], [70, -110], [60, 0]], { wash: '#2a6a8a', washA: 1, w: 2, col: L }); rect(-40, -80, 80, 50, { wash: '#1a4a6a', washA: 1, w: 1.4, col: L }); pop();
    push(1060, 1970, 1.2); rect(-24, -70, 48, 70, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); rect(-24, -50, 48, 20, { wash: '#2a8a4a', washA: 1, line: false }); pop();
    push(260, 1960, 1.2); pencil([[0, 0], [0, -150]], { w: 6, col: '#3a3a3a', pass2: false }); rect(-90, -220, 180, 80, { wash: '#2a2a32', washA: 1, w: 2, col: L }); txt('634 М', 0, -180, 34, { col: TKC.gold, font: 'Osw' }); pop(); }
  function cafe(t) {                                                 // кафе на смотровой: стойка, бариста, столик с парой, кофемашина, меню
    push(-520, 1600, 0.8); rect(-160, -150, 320, 150, { wash: '#6a4a3a', washA: 1, w: 2, col: L }); rect(-170, -170, 340, 24, { wash: '#e8e0d0', washA: 1, w: 2, col: L }); rect(-60, -260, 90, 90, { wash: '#3a3a3a', washA: 1, w: 2, col: L }); ell(-14, -220, 18, 18, { wash: '#c8c8c8', washA: 1, w: 1, col: L });
      human(90, -150, 0.9, t, { body: '#2a2a2a', hat: 'cap', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: 'hold', seed: 41750, face: 'smile', flip: -1 }); rect(-150, -420, 160, 120, { wash: '#1a1a1a', washA: 1, w: 2, col: '#888' }); txt('MENU', -70, -400, 22, { col: TKC.gold, font: 'Osw' }); for (let q = 0; q < 3; q++) pencil([[-130, -370 + q * 24], [-20, -370 + q * 24]], { w: 2, col: '#e8e0d0', pass2: false }); pop();
    push(80, 1640, 0.8); ell(0, -110, 90, 18, { wash: '#f4f0e8', washA: 1, w: 2, col: L }); pencil([[0, -100], [0, 0]], { w: 6, col: '#3a3a3a', pass2: false }); for (const d of [-30, 30]) rect(d - 10, -140, 20, 26, { wash: '#f4f0e8', washA: 1, w: 1.4, col: L }); human(-140, 0, 0.9, t, { body: '#4a7a5a', legs: '#2a2a2a', armR: 'hold', seed: 41751, face: t > EV.td_jak ? 'shock' : 'smile' }); human(140, 0, 0.9, t, { body: '#e8b0c0', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 41752, face: t > EV.td_jak ? 'shock' : 'smile', flip: -1 }); pop(); }
  WORLD.today = (t, u, cat) => { lay(40, () => sky(t)); lay(12, () => sprawl(t)); lay(2.2, () => extras(t)); lay(1.6, () => cafe(t)); lay(1, () => { deck(t); cat(); }); lay(0.75, () => fg(t));  lay(0.62, () => front(t)); lay(2.4, () => motes(12, [-100, 500, 1200, 1500], '#ffe8c0', t, 41730, { sp: 1, vx: 2, sz: 3, a: 0.4, wob: 8 })); };
  DIR.today = {
    outfit: 'hoodieTK', light: { side: -1, rim: '#ffc890' }, grade: ['#2a1a2a', 0.04], hud,
    act: () => [[S0.today, 'awe'], [EV.td_33, 'proud'], [EV.td_un, 'sideeye'], [EV.td_jak, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, hand: t > EV.td_jak ? [200, -420] : [180, -300], handF: t > EV.td_jak ? [-200, -420] : undefined, look: [0.7, -0.3] }),
    cam: () => [[S0.today, 560, 1080, -0.06], [EV.td_33, 580, 1060, -0.02, 'x'], [EV.td_un, 580, 1080, 0.02], [S1.today, 580, 1080, 0.04]]
  };
  TRANS_IN.today = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI); for (let q = 0; q < 12; q++) { const x = q * 100; rect(x, lerp(H, -H, (e + q * 0.03) % 1), 90, H, { wash: [TKC.neonP, TKC.neonC, TKC.gold][q % 3], washA: a * 0.85, line: false }); } }); } };
})();
