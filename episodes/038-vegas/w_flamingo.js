/* 038 — сцена `flamingo` (s5): «И только потом пришёл гангстер Багси Сигел: его «Фламинго» стоил шесть миллионов.»
   26 декабря 1946, ночь: отель «Фламинго» — низкий корпус в стиле модерн, розовая неоновая вывеска с птицей, пальмы, бассейн с подсветкой,
   кадиллаки 40-х, гости в вечерних платьях, швейцар. Главный свет — розовый неон вывески, второй — бирюза бассейна.
   На «гангстер» из кадиллака выходит человек в костюме и шляпе (плашка «БАГСИ СИГЕЛ»); на «Фламинго» неоновая птица вспыхивает по частям;
   на «шесть миллионов» — ценник «ПЛАН $1 МЛН → $6 МЛН», купюры летят, Том веером раскрывает карты. */
(() => {
  const L = VLC.ink, GR = 1560;
  EV.fm_gang = wtk('s5', 'гангстер'); EV.fm_name = wtk('s5', 'Сигел:'); EV.fm_flam = wtk('s5', '«Фламинго»'); EV.fm_six = wtk('s5', 'шесть');
  KEYW.push('Сигел:', 'миллионов.');
  const on = t => sm(clamp((t - EV.fm_flam + 0.1) / 0.5));
  function sky(t) { vgrad(-900, 1300, ['#0a0a2a', '#1a1a4a', '#4a2a6a'], 1); const r = rng(38500); for (let i = 0; i < 70; i++) { ctx.fillStyle = 'rgba(255,250,240,0.7)'; ctx.fillRect(r() * 1600 - 260, r() * 900 - 200, 3, 3); } ell(880, 380, 50, 50, { wash: '#f4f0e0', washA: 1, line: false }); glow(880, 380, 120, 'rgba(240,240,220,1)', 0.2); mountainsV(1160, t, { col: '#2a1a3a', colD: '#1a1028' }); }
  function hotel(t) {                                                // корпус отеля, вывеска-фламинго, пальмы
    rect(-500, 960, 1700, 360, { wash: '#f4e8e0', washA: 1, w: 2.4, col: L }); for (let f = 0; f < 3; f++) for (let c = 0; c < 16; c++) rect(-470 + c * 104, 990 + f * 100, 70, 60, { wash: (c + f) % 3 ? '#ffd890' : '#3a2a4a', washA: 1, w: 1.2, col: L });
    rect(-520, 940, 1740, 26, { wash: '#e8a0b8', washA: 1, w: 1.6, col: L }); rect(250, 1180, 260, 140, { wash: '#ffe8b0', washA: 1, w: 2, col: L }); rect(220, 1160, 320, 26, { wash: VLC.pink, washA: 1, w: 1.6, col: L });
    push(380, 760, 1); rect(-260, -160, 520, 300, { wash: '#141018', washA: 0.95, w: 2, col: L }); const k = on(t);
    if (k > 0) glow(0, 0, 300, 'rgba(255,80,160,1)', 0.25 * k);
    const pc = k > 0.2 ? VLC.pink : '#5a3a4a', pc2 = k > 0.6 ? VLC.pink : '#5a3a4a';
    line([[-120, 60], [-60, 20], [0, -10], [40, -60], [30, -110], [60, -130], [90, -110]], { w: 10, col: pc, pass2: false }); blob([[-150, 40], [-90, 0], [-20, 10], [-40, 60], [-120, 80]], { wash: k > 0.4 ? VLC.pink : '#5a3a4a', washA: 1, w: 3, col: pc2 });
    pencil([[-80, 80], [-80, 140]], { w: 6, col: pc2, pass2: false }); line([[-70, 80], [-50, 110], [-70, 140]], { w: 6, col: pc2, pass2: false }); poly([[90, -110], [130, -100], [100, -90]], { wash: pc2, washA: 1, line: false });
    txt('Flamingo', 120, 100, 70, { col: k > 0.8 ? VLC.pink : '#5a3a4a', font: 'Hand' }); pop();
    for (let p = 0; p < 6; p++) { const x = -420 + p * 330, h = 420 + (p % 2) * 80, sw = Math.sin(t * 0.9 + p) * 10; line([[x, 1330], [x + 10, 1330 - h * 0.5], [x + sw, 1330 - h]], { w: 14, col: '#5a3a2a', pass2: false }); for (let q = 0; q < 7; q++) { const a = q / 7 * 6.283; line([[x + sw, 1330 - h], [x + sw + Math.cos(a) * 110, 1330 - h + Math.sin(a) * 40 + 30]], { w: 10, col: '#1a5a3a', pass2: false }); } }
    for (let q = 0; q < 4; q++) human(-300 + q * 150, 1330, 0.55, t, { body: ['#e83a5a', '#f4f0e8', '#2a2a3a', '#c8a030'][q], hat: q === 2 ? 'brim' : undefined, hatCol: '#1a1a1a', long: q % 2 === 0 ? 1 : undefined, legs: '#1a1a1a', armR: q === 1 ? 'wave' : 'hold', seed: 38510 + q, face: 'smile', flip: q % 2 ? -1 : 1 });
  }
  function pool(t) {                                                 // бассейн, шезлонги, кадиллак и гангстер
    rect(-900, 1360, 2900, 300, { wash: '#d8c8b8', washA: 1, w: 2, col: L }); ell(900, 1440, 360, 60, { wash: '#2ad0e0', washA: 1, w: 3, col: L }); for (let q = 0; q < 5; q++) pencil([[620 + q * 120, 1430 + Math.sin(t * 3 + q) * 6], [700 + q * 120, 1428]], { w: 3, col: '#c8ffff', pass2: false }); lightPool(900, 1440, 400, 80, 'rgba(60,230,240,1)', 0.3);
    for (let q = 0; q < 3; q++) { push(-200 + q * 170, 1440, 0.8); pencil([[-60, 0], [60, -20], [90, -60]], { w: 6, col: '#f4f0e8', pass2: false }); for (let s2 = 0; s2 < 4; s2++) pencil([[-50 + s2 * 30, -4 - s2 * 5], [-50 + s2 * 30, 4 - s2 * 5]], { w: 3, col: VLC.pink, pass2: false }); pop(); }
    const ck = sm(clamp((t - EV.fm_gang + 0.6) / 0.7)); push(lerp(1700, 1060, ck), 1560, 0.95, 0, -1); blob([[-260, 0], [-250, -70], [-160, -100], [-80, -170], [100, -170], [180, -100], [260, -80], [270, 0]], { wash: '#1a1a22', washA: 1, w: 2.4, col: L });
    for (const d of [-150, 160]) { ell(d, 4, 42, 42, { wash: '#141014', washA: 1, w: 2, col: '#888' }); ell(d, 4, 18, 18, { wash: '#c8c8c8', washA: 1, line: false }); } rect(-60, -150, 120, 50, { wash: '#4a6a8a', washA: 1, w: 1.4, col: L }); pencil([[-260, -40], [270, -40]], { w: 3, col: '#c8c8c8', pass2: false }); pop();
    if (t > EV.fm_gang) { const k = sm(clamp((t - EV.fm_gang) / 0.5)); human(lerp(1000, 820, k), 1580, 0.9, t, { body: '#3a3a44', bodyD: '#1a1a22', hat: 'brim', hatCol: '#2a2a2e', legs: '#2a2a30', armR: 'hold', seed: 38520, walk: k < 1 ? t * 7 : 0, face: 'smile', flip: -1 });
      if (t > EV.fm_name - 0.1) { push(820, 1180, popK(t, EV.fm_name - 0.1, 0.3), -0.03); rect(-140, -32, 280, 64, { wash: 'rgba(16,10,8,0.88)', washA: 0.9, w: 2, col: VLC.pink }); txt('БАГСИ СИГЕЛ', 0, 4, 34, { col: '#ffc8e0', font: 'Osw' }); pop(); } }
    human(560, 1580, 0.85, t, { body: '#8a1a2a', hat: 'cap', hatCol: '#8a1a2a', legs: '#1a1a1a', armR: 'hold', seed: 38521, face: 'calm', flip: -1 });
  }
  function floor_(t) { rect(-900, GR + 40, 2900, 900, { wash: '#3a2a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 20; q++) for (let r2 = 0; r2 < 8; r2++) if ((q + r2) % 2) rect(-700 + q * 120, GR + 40 + r2 * 70, 120, 70, { wash: '#2a1a2a', washA: 1, line: false });
    lightPool(380, GR + 120, 700, 140, 'rgba(255,80,160,1)', 0.28); castShadow(330, GR + 150, 100, 400, 0.3, 0.3);
    for (let q = 0; q < 6; q++) chip(-120 + q * 90, GR + 320, 24, [VLC.red, '#2a6ad8', VLC.green, '#141014'][q % 4], q);
    if (t > EV.fm_six) { const r = rng(38530); for (let i = 0; i < 16; i++) { const k = clamp((t - EV.fm_six - r() * 0.4) / 1.2); if (k <= 0) continue; push(r() * 1200 - 100, lerp(600, GR + 300, k), 1, Math.sin(t * 6 + i) * 0.6); rect(-40, -18, 80, 36, { wash: '#9ad08a', washA: 1, w: 1.4, col: '#2a5a2a' }); txt('$', 0, 2, 26, { col: '#2a5a2a', font: 'Osw' }); pop(); } } }
  function price(t) { if (t < EV.fm_six - 0.15) return; const k = popK(t, EV.fm_six - 0.15, 0.3), v = Math.round(1 + 5 * sm(clamp((t - EV.fm_six) / 0.8))); push(700, 1100, 0.9 * k, 0.03);
    rect(-240, -80, 480, 160, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: VLC.gold }); txt('ПЛАН $1 МЛН', 0, -30, 34, { col: '#c8c0b0', font: 'Osw' }); pencil([[-120, -30], [120, -30]], { w: 4, col: VLC.red, pass2: false }); txt('ВЫШЛО $' + v + ' МЛН', 0, 30, 50, { col: VLC.gold, font: 'Osw' }); pop(); }
  function front(t) { push(-250, 1000, 1); line([[0, 1300], [20, 200], [-10, -800]], { w: 26, col: '#2a1a1a', pass2: false }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; line([[-10, -800], [-10 + Math.cos(a) * 260, -800 + Math.sin(a) * 100 + 60]], { w: 18, col: '#0a2a1a', pass2: false }); } pop(); }
  function extras(t) {                                              // оркестр у бассейна: саксофонист, контрабас, танцующая пара, швейцар
    push(-380, 1480, 0.85); rect(-160, -20, 320, 30, { wash: '#4a2a3a', washA: 1, w: 2, col: L }); pop();
    human(-460, 1460, 0.66, t, { body: '#f4f0e8', bodyD: '#1a1a1a', legs: '#1a1a1a', armR: 'up', seed: 38540, face: 'smile' }); push(-420, 1300, 0.66); line([[0, 0], [20, 60], [10, 120], [30, 140]], { w: 10, col: VLC.gold, pass2: false }); pop();
    human(-300, 1460, 0.66, t, { body: '#f4f0e8', bodyD: '#1a1a1a', legs: '#1a1a1a', armR: 'hold', seed: 38541, face: 'calm', flip: -1 }); push(-260, 1460, 0.66); blob([[-30, 0], [-40, -120], [-20, -200], [20, -200], [40, -120], [30, 0]], { wash: '#8a4a1a', washA: 1, w: 2, col: L }); pencil([[0, -200], [0, -300]], { w: 6, col: '#3a1a0a', pass2: false }); pop();
    const sw = Math.sin(t * 3) * 20; human(80 + sw, 1500, 0.7, t, { body: '#e83a5a', long: 1, hat: 'bun', hatCol: '#2a1a1a', legs: '#1a1a1a', armR: 'up', seed: 38542, face: 'grin' }); human(150 + sw, 1500, 0.72, t, { body: '#1a1a1a', bodyD: '#0a0a0a', legs: '#1a1a1a', armR: 'up', seed: 38543, face: 'grin', flip: -1 });
    for (let q = 0; q < 4; q++) { const ph = (t * 0.6 + q / 4) % 1; txt('♪', -380 + ph * 80 + q * 20, 1180 - ph * 200, 40, { col: VLC.pink, a: 1 - ph }); }
  }
  WORLD.flamingo = (t, u, cat) => { lay(40, () => sky(t)); lay(8, () => hotel(t)); lay(3, () => pool(t)); lay(1, () => { floor_(t); cat(); }); lay(2.0, () => extras(t)); lay(0.62, () => front(t)); };
  DIR.flamingo = {
    outfit: 'tux', light: { side: 1, rim: '#ff8ac8' }, grade: ['#2a0a2a', 0.06], hud: t => price(t),
    act: () => [[S0.flamingo, 'smug'], [EV.fm_gang, 'sideeye'], [EV.fm_flam, 'awe'], [EV.fm_six, 'shock']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 150, s: 1.0, hand: t > EV.fm_six ? [180, -340] : [170, -280], look: t > EV.fm_gang ? [0.9, -0.1] : [0.6, -0.5], point: t > EV.fm_flam && t < EV.fm_six }),
    afterCat: (t, u, P) => { const x = P.x + P.hand[0] * P.s, y = P.y + P.hand[1] * P.s, k = t > EV.fm_six ? sm(clamp((t - EV.fm_six) / 0.3)) : 0.2; for (let q = 0; q < 5; q++) card(x, y, 0.7, (q - 2) * 0.25 * k, ['A', 'K', 'Q', 'J', '10'][q], ['♠', '♥', '♦', '♣', '♥'][q]); },
    cam: () => [[S0.flamingo, 560, 1160, 0.04], [EV.fm_gang, 680, 1200, 0.08, 'x'], [EV.fm_flam, 520, 1000, -0.04, 'x'], [EV.fm_six, 560, 1160, 0.06], [S1.flamingo, 560, 1160, 0.08]]
  };
  TRANS_IN.flamingo = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const r = rng(38540); for (let i = 0; i < 26; i++) { const a = Math.sin(e * Math.PI); card(r() * W, lerp(-200, H + 200, (e + r()) % 1), 3 * a + 0.1, r() * 6, ['A', 'K', '7'][i % 3], ['♠', '♥', '♦'][i % 3]); } }); } };
})();
