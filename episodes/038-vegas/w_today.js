/* 038 — сцена `today` (t1): «А знаменитый Стрип — вообще не Лас-Вегас: казино стоят в посёлке Парадиз.»
   2026, закат над Стрипом: башни отелей, Сфера с глазом, колесо обозрения, пальмы, поток машин, пешеходный мост, туристы.
   Главный свет — закатное солнце за горами слева, первые неоны. На «Стрип» камера отъезжает; на «не» по асфальту ползёт красная пунктирная
   граница «ГРАНИЦА ГОРОДА», Том перешагивает её; на «Парадиз» — дорожный знак «PARADISE · CLARK COUNTY» и карта-врезка:
   город Лас-Вегас севернее, Стрип — в посёлке Парадиз (с 1950-го). */
(() => {
  const L = VLC.ink, GR = 1560, SUN = [120, 820];
  EV.td_strip = wtk('t1', 'Стрип'); EV.td_not = wtk('t1', 'не'); EV.td_par = wtk('t1', 'Парадиз.');
  KEYW.push('Лас-Вегас:', 'Парадиз.');
  function sky(t) { vgrad(-900, 1300, ['#2a3a7a', '#a86a9a', '#f8a070', '#ffd890'], 1); glow(SUN[0], SUN[1], 260, 'rgba(255,200,140,1)', 0.4); ell(SUN[0], SUN[1], 70, 70, { wash: '#ffe8b0', washA: 1, line: false }); mountainsV(1080, t, { col: '#6a3a5a', colD: '#4a2a4a' }); }
  function strip(t) {                                                // башни, Сфера, колесо, пешеходный мост
    const T = [[-420, 560, '#e8d8c0'], [-220, 720, '#c8b8a8'], [520, 640, '#f4e8d8'], [760, 780, '#d8c8b8'], [1180, 600, '#c8a888'], [1380, 700, '#e8d0c0']];
    T.forEach(([x, h, c], i) => { rect(x, 1240 - h, 180, h, { wash: c, washA: 1, w: 2, col: L }); windows(x + 14, 1240 - h + 30, 152, h - 60, 5, Math.floor(h / 40), 38800 + i, 0.4, '#ffd890', '#8a7a8a', 1); rect(x - 6, 1240 - h - 40, 192, 40, { wash: '#1a1418', washA: 1, w: 1.6, col: L }); txt(['ARIA', 'BELLA', 'LUXE', 'GRAND', 'SANDS', 'PALM'][i], x + 90, 1240 - h - 18, 30, { col: [VLC.pink, VLC.gold, VLC.cyan][i % 3], font: 'Osw' }); });
    push(150, 1240, 1); for (let q = 0; q < 16; q++) { const a = q / 16 * 6.283 + t * 0.2; pencil([[0, -330], [Math.cos(a) * 280, -330 + Math.sin(a) * 280]], { w: 2, col: '#e8e8f0', pass2: false }); ell(Math.cos(a) * 280, -330 + Math.sin(a) * 280, 16, 16, { wash: '#f4f0e8', washA: 1, w: 1.4, col: L }); }
    pencil(ellPts(0, -330, 280, 280, 0, 0, 60), { w: 6, col: '#e8e8f0', pass2: false, gap: false }); pencil([[-100, 0], [0, -330], [100, 0]], { w: 10, col: '#c8c8d0', pass2: false }); pop();
    push(1000, 1240, 1); ell(0, -230, 220, 220, { wash: '#1a1a3a', washA: 1, w: 3, col: L }); ctx.save(); ctx.beginPath(); ctx.arc(0, -230, 216, 0, 6.283); ctx.clip(); vgrad(-460, 0, ['#f8f4f0', '#e0e8f0'], 1); ell(Math.sin(t) * 20, -230, 110, 110, { wash: '#4a8ad8', washA: 1, w: 3, col: L }); ell(Math.sin(t) * 24, -230, 52, 52, { wash: '#141014', washA: 1, line: false }); ell(Math.sin(t) * 24 - 20, -250, 16, 16, { wash: '#ffffff', washA: 1, line: false }); ctx.restore(); pop();
    rect(-300, 1100, 1000, 30, { wash: '#d8d0c8', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) human(-260 + q * 100, 1100, 0.32, t, { body: ['#e83a5a', '#2a6ad8', '#f4f0e8', '#ffc83a'][q % 4], legs: '#2a2a2a', armR: q % 3 ? 'swing' : 'hold', prop: q % 4 === 0 ? 'phone' : undefined, seed: 38810 + q, walk: t * 6, face: 'smile' });
    depthFog('#d8a8b8', 0.06);
  }
  function road(t) {                                                 // бульвар: машины, пальмы, туристы
    rect(-900, 1280, 2900, 240, { wash: '#3a343c', washA: 1, w: 2, col: L }); for (let q = 0; q < 12; q++) rect(-800 + q * 240, 1394, 120, 10, { wash: '#f4f0e0', washA: 0.8, line: false });
    for (let c = 0; c < 5; c++) { const dir = c % 2 ? -1 : 1, x = ((t * (240 + c * 50) * dir + c * 600) % 2600 + 2600) % 2600 - 800, y = 1350 + (c % 2) * 100; push(x, y, 0.75, 0, dir); blob([[-110, 0], [-100, -40], [-40, -70], [50, -70], [100, -40], [110, 0]], { wash: ['#e8283a', '#f4f0e8', '#2a6ad8', '#ffc83a', '#1a1a1a'][c], washA: 1, w: 2, col: L }); for (const d of [-60, 60]) ell(d, 4, 22, 22, { wash: '#141014', washA: 1, line: false }); pop(); }
    for (let p = 0; p < 7; p++) { const x = -500 + p * 300, sw = Math.sin(t * 0.9 + p) * 8; line([[x, 1290], [x + sw, 960]], { w: 12, col: '#6a4a2a', pass2: false }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; line([[x + sw, 960], [x + sw + Math.cos(a) * 90, 960 + Math.sin(a) * 30 + 26]], { w: 9, col: '#2a6a3a', pass2: false }); } }
  }
  function walk(t) {                                                 // тротуар, граница города, знак, туристы
    rect(-900, GR - 20, 2900, 900, { wash: '#b8a8a0', washA: 1, w: 2, col: L }); for (let q = 0; q < 16; q++) pencil([[-800 + q * 170, GR - 20], [-860 + q * 170, 2400]], { w: 1.4, col: '#988880', pass2: false });
    if (t > EV.td_not - 0.05) { const k = sm(clamp((t - EV.td_not + 0.05) / 0.5)); pencil([[-900, GR + 200], [lerp(-900, 2000, k), GR + 200 - k * 20]], { w: 10, col: VLC.red, pass2: false, gap: true }); if (k > 0.5) { push(860, GR + 150, 1, -0.02); rect(-170, -30, 340, 60, { wash: 'rgba(16,10,8,0.85)', washA: 0.9, w: 2, col: VLC.red }); txt('ГРАНИЦА ГОРОДА', 0, 4, 30, { col: '#ffc8c8', font: 'Osw' }); pop(); } }
    push(560, GR + 20, 1); pencil([[0, 0], [0, -360]], { w: 10, col: '#8a8a8a', pass2: false }); const sk = t > EV.td_par - 0.1 ? popK(t, EV.td_par - 0.1, 0.3) : 0; if (sk > 0) { push(0, -400, sk, 0.03); rect(-170, -60, 340, 120, { wash: '#1a6a3a', washA: 1, w: 3, col: '#f4f4f0' }); txt('PARADISE', 0, -16, 46, { col: '#ffffff', font: 'Osw' }); txt('CLARK COUNTY', 0, 32, 26, { col: '#ffffff', font: 'Osw' }); pop(); } pop();
    const P = [[-120, '#2a6ad8', 'phone'], [120, '#e83a5a', null], [900, '#ffc83a', 'phone'], [1080, '#3a3a44', null], [1240, '#4a8a6a', null]];
    P.forEach(([x, c, pr], i) => human(x, GR + 40 + (i % 2) * 40, 0.8, t, { body: c, hat: i % 2 ? 'brim' : 'cap', hatCol: '#f4f0e8', legs: '#2a2a36', armR: pr ? 'up' : 'swing', prop: pr || undefined, seed: 38820 + i, face: 'smile', flip: x > 600 ? -1 : 1 }));
    for (let q = 0; q < 4; q++) chip(-200 + q * 300, GR + 330, 24, [VLC.red, '#2a6ad8', VLC.green, '#141014'][q], q);
    lightPool(SUN[0] + 300, GR + 80, 800, 160, 'rgba(255,200,140,1)', 0.25); castShadow(330, GR + 150, 100, 500, 0.4, 0.3);
  }
  function mapcard(t) { if (t < EV.td_par + 0.15) return; const k = popK(t, EV.td_par + 0.15, 0.3); push(720, 1040, 0.85 * k, 0.03); rect(-220, -170, 440, 340, { wash: '#f4ecd8', washA: 1, w: 3, col: L });
    shape([[-180, -140], [180, -140], [180, -20], [-180, -20]], { wash: '#c8d8f0', washA: 1, w: 2, col: '#2a4a8a' }); txt('ГОРОД ЛАС-ВЕГАС', 0, -80, 30, { col: '#2a4a8a', font: 'Osw' });
    shape([[-180, -20], [180, -20], [180, 140], [-180, 140]], { wash: '#f8c8d8', washA: 1, w: 2, col: VLC.pinkD }); pencil([[-10, -10], [10, 130]], { w: 10, col: VLC.pink, pass2: false }); txt('СТРИП', 70, 40, 30, { col: VLC.pinkD, font: 'Osw' }); txt('ПАРАДИЗ · С 1950', 0, 110, 28, { col: VLC.pinkD, font: 'Osw' });
    pencil([[-190, -20], [190, -20]], { w: 6, col: VLC.red, pass2: false, gap: true }); pop(); }
  function front(t) { push(-260, 1000, 1); line([[0, 1300], [16, 200], [-10, -700]], { w: 26, col: '#2a1a1a', pass2: false }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; line([[-10, -700], [-10 + Math.cos(a) * 260, -700 + Math.sin(a) * 100 + 60]], { w: 18, col: '#0a2a1a', pass2: false }); } pop(); }
  function extras(t) {                                              // «Элвис» с гитарой, уличный художник, туристы с пакетами
    human(1000, 1640, 0.82, t, { body: '#f4f0e8', bodyD: '#c8a030', legs: '#f4f0e8', armR: 'hold', seed: 38830, face: 'grin', flip: -1 }); push(1000, 1640 - 330 * 0.82, 0.82); blob([[-30, -10], [-40, -60], [0, -90], [40, -60], [30, -10]], { wash: '#141014', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 6; q++) ell(-40 + q * 16, 40, 5, 5, { wash: VLC.gold, washA: 1, line: false }); pop();
    push(980, 1590, 0.82); blob([[-60, 0], [-40, -60], [20, -70], [60, -20], [30, 10]], { wash: '#c86a2a', washA: 1, w: 2, col: L }); pencil([[40, -50], [140, -160]], { w: 6, col: '#5a3a22', pass2: false }); pop();
    push(-380, 1600, 0.9); for (const d of [-40, 0, 40]) pencil([[0, -220], [d, 0]], { w: 4, col: '#5a3a22', pass2: false }); rect(-70, -320, 140, 110, { wash: '#f4ecd8', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) line([[-50, -290 + q * 30], [0, -300 + q * 30], [50, -280 + q * 30]], { w: 4, col: [VLC.pink, VLC.cyan, VLC.gold][q], pass2: false }); pop();
    human(-300, 1620, 0.74, t, { body: '#5a3a5a', hat: 'cap', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: 'up', seed: 38831, face: 'smile' });
    for (let q = 0; q < 2; q++) { const x = 1200 + q * 90; human(x, 1660, 0.76, t, { body: ['#2a8a6a', '#e8b030'][q], hat: 'brim', hatCol: '#f4f0e8', legs: '#2a2a36', armR: 'hold', seed: 38832 + q, face: 'smile', flip: -1 }); rect(x - 70, 1560, 40, 50, { wash: [VLC.pink, '#f4f0e8'][q], washA: 1, w: 1.4, col: L }); }
  }
  WORLD.today = (t, u, cat) => { lay(40, () => sky(t)); lay(12, () => strip(t)); lay(4, () => road(t)); lay(1, () => { walk(t); cat(); }); lay(2.0, () => extras(t)); lay(0.62, () => front(t)); };
  DIR.today = {
    outfit: 'hoodieLV', light: { side: -1, rim: '#ffc890' }, grade: ['#2a1a2a', 0.04], hud: t => mapcard(t),
    act: () => [[S0.today, 'talk'], [EV.td_strip, 'smug'], [EV.td_not, 'laugh'], [EV.td_par, 'wink']],
    pose: (t, u, b) => { const step = sm(clamp((t - EV.td_not - 0.2) / 0.6)); return Object.assign(b, { x: lerp(260, 340, step), y: lerp(GR + 150, GR + 260, step), s: 1.0, walk: step > 0 && step < 1 ? t * 9 : 0, hand: [170, -300], look: [0.8, -0.3], point: t > EV.td_par - 0.1 }); },
    cam: () => [[S0.today, 560, 1120, 0.06], [EV.td_strip, 560, 1020, -0.06, 'x'], [EV.td_not, 560, 1180, 0.04], [EV.td_par, 600, 1180, 0.06], [S1.today, 600, 1180, 0.08]]
  };
  TRANS_IN.today = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI); for (let q = 0; q < 10; q++) pencil([[0, q * 200 + 60], [W, q * 200 + 60 + Math.sin(t * 8 + q) * 30]], { w: 30, col: [VLC.pink, VLC.cyan, VLC.gold][q % 3], a: a * 0.85, pass2: false }); }); } };
})();
