/* 048 — s5 «А в сороковом, по договору Москвы и Берлина, немцы уехали, бросив сто двадцать домов.» (осень 1940)
   Та же улица колонии через полвека: в конце улицы уже стоит кирха (1929). Осень, пасмурно, ветер гонит листья, лужи. Свет — холодный
   низкий луч справа сквозь разрыв в тучах (на кирху и мокрую дорогу). «сороковом» — календарь 1940. «Москвы и Берлина» — на экран падает
   лист «ДОГОВОР · 1940», два штампа МОСКВА и БЕРЛИН (только текст, без символики). «немцы уехали» — вереница телег уходит по дороге вдаль,
   соседи машут. «сто двадцать» — ставни захлопываются, окна заколачивают крест-накрест, счётчик «120 ДОМОВ» и «106 ХОЗЯЙСТВ».
   «домов.» — пустая улица, у калитки сидит оставленная собака. Щит-улика 5/7. Переход — шахматная доска складывается пополам. */
(() => {
  const L = AC.ink, s5 = LS('s5');
  EV.ex_cal = s5 + 0.1; EV.ex_doc = WT('s5', 'договору'); EV.ex_st1 = WT('s5', 'Москвы') + 0.25; EV.ex_st2 = WT('s5', 'Берлина,') + 0.1; EV.ex_go = WT('s5', 'уехали,'); EV.ex_num = WT('s5', 'двадцать'); EV.ex_end = WT('s5', 'домов.');
  const ROWL = [[500, 0.36, 0], [400, 0.52, 1], [230, 0.74, 2], [-40, 1.05, 3]], ROWR = [[780, 0.36, 4], [880, 0.52, 5], [1050, 0.74, 6], [1320, 1.05, 7]];
  const SHUT = i => EV.ex_num - 0.2 + i * 0.12;

  function sky(t) { vgrad(-600, 1300, ['#4a5468', '#8a94a4', '#c8c4b8'], 1);
    for (let q = 0; q < 6; q++) { const cx = (q * 300 + t * 26) % 1800 - 300; blob([[cx - 180, 380 + (q % 3) * 60], [cx - 80, 300 + (q % 3) * 60], [cx + 90, 310 + (q % 3) * 60], [cx + 200, 380 + (q % 3) * 60], [cx + 40, 430 + (q % 3) * 60]], { wash: q % 2 ? '#6a7080' : '#7a8090', washA: 0.9, line: false }); }
    glow(940, 420, 260, 'rgba(255,240,200,1)', 0.45); }
  function far(t) { blob([[-300, 950], [100, 880], [500, 900], [900, 870], [1400, 890], [1400, 1010], [-300, 1010]], { wash: '#8a8a5a', washA: 1, w: 1.6, col: '#4a4a2a' });
    for (let q = 0; q < 8; q++) { push(-150 + q * 200, 1000, 0.4); pencil([[0, 0], [0, -300]], { w: 8, col: '#4a3420', pass2: false }); for (let b = 0; b < 5; b++) pencil([[0, -120 - b * 36], [(b % 2 ? 1 : -1) * (40 + b * 6), -170 - b * 36]], { w: 3, col: '#4a3420', pass2: false }); blob([[-30, -420], [30, -400], [40, -320], [-40, -300]], { wash: '#c89a3a', washA: 0.8, line: false }); pop(); }
    kirche(640, 1015, 0.42, t, { mode: 'kirche' }); rays(980, 380, 2.3, 0.3, 900, 'rgba(255,240,200,1)', 0.12, 5, t); }
  function street(t) {
    rect(-400, 1000, 1900, 1000, { wash: '#8a8a5a', washA: 1, line: false }); const rg = rng(4950); for (let q = 0; q < 70; q++) { const gx = rg() * 1500 - 200, gy = 1010 + Math.pow(rg(), 1.6) * 900; pencil([[gx, gy], [gx + 3, gy - 6 - (gy - 1000) * 0.03]], { w: 1.5, col: q % 3 ? '#6a6a3a' : '#9a8a4a', pass2: false }); }
    poly([[230, 1950], [600, 1010], [680, 1010], [910, 1950]], { wash: '#7a6448', washA: 1, line: false }); for (let q = 0; q < 5; q++) { const f = 0.3 + q * 0.15, y = 1010 + f * f * 940; ell(lerp(640, 560 + q * 30, f), y, 20 + f * 60, 5 + f * 12, { wash: '#a8b0b8', washA: 0.7, w: 1, col: '#5a5040' }); }
    const draw = ([x, s, i], fl) => { const y = 1000 + s * 600, empty = t > SHUT(i); germanHouse(x, y, s, t, { flip: fl, seed: 4960 + i, roof: i % 2 ? AC.roof : '#9a4a2a', trim: ['#3a6a9a', '#4a8a5a', '#8a3a3a'][i % 3], empty, smoke: !empty && i % 3 === 0 });
      treeA(x + 215 * s * fl, y + 14, s * 0.6, t, 4970 + i, { leaf: '#c8902a', leafD: '#a86a1a', leafL: '#e0b04a' }); fence(x - 140 * s, x + 140 * s, y + 4, s * 0.9, { seed: 4980 + i, col: '#a89878' }); };
    ROWL.forEach(h => draw(h, 1)); ROWR.forEach(h => draw(h, -1));
    const NB = [[300, 1440, 0.34, -1, '#4a6a8a', 'cap'], [190, 1460, 0.36, 1, '#8a4a3a', 'scarf'], [980, 1430, 0.34, 1, '#5a5a3a', 'cap'], [1080, 1450, 0.36, -1, '#7a3a5a', 'bun']];
    for (let q = 0; q < 4; q++) { const [nx, ny, ns, nf, nb, nh] = NB[q]; human(nx, ny, ns, t, { body: nb, skin: '#e0b48e', hat: nh, legs: '#3a3024', long: q % 2, armR: t > EV.ex_go + q * 0.2 ? 'wave' : 'down', seed: 4950 + q, face: 'calm', flip: nf }); }
    push(820, 1470, 0.62); pencil([[0, 0], [0, -260]], { w: 10, col: '#5a3a1a', pass2: false }); poly([[-150, -250], [120, -250], [160, -215], [120, -180], [-150, -180]], { wash: '#c8a878', washA: 1, w: 2.2, col: L }); pop();
  }
  function signTxt() { txt('НА ЗАПАД →', 820 - 8, 1470 - 214 * 0.62, 26, { font: 'Osw', col: AC.ink }); }
  function exodus(t) {
    const go = t - EV.ex_go;
    for (let q = 0; q < 3; q++) { const f = clamp((go - q * 0.35) / 2.6), y = lerp(1620 - q * 60, 1080, sm(f)), sc = lerp(0.6, 0.12, sm(f)); if (f >= 1) continue; cart(lerp(560 + q * 30, 640, sm(f)), y, sc, t, { load: [['trunk', 'bundle', 'chair'], ['sack', 'clock', 'bundle'], ['bundle', 'trunk', 'sack']][q], hcol: ['#5a3a2a', '#8a6a4a', '#3a2a20'][q], flip: -1, walk: f > 0 ? t * 7 : 0, roll: f * -30, bcol: ['#c8583a', '#3a6a9a', '#8a3a6a'][q] }); }
    const fam = clamp(go / 3); [[460, '#4a5a3a', 'cap', 0], [520, '#2a3a5a', 'bun', 1], [600, '#7a2a2a', 'scarf', 1]].forEach(([x, b, h, lg], i) => { const f = clamp(fam - i * 0.05), sc = lerp(0.7, 0.22, sm(f)); if (f < 1) human(lerp(x, 620, sm(f)), lerp(1720, 1150, sm(f)), sc, t, { body: b, skin: '#ecc8a0', hat: h, legs: '#3a3024', long: lg, armR: 'hold', prop: i === 0 ? 'stick' : undefined, seed: 4990 + i, face: 'calm', walk: f > 0 ? t * 8 : undefined }); });
    human(1000, 1660, 0.66, t, { body: '#6a3a3a', skin: '#e0b48e', hat: 'scarf', legs: '#3a3024', long: 1, armR: t > EV.ex_go ? 'wave' : 'down', seed: 4993, face: 'calm', flip: -1 }); human(1120, 1690, 0.7, t, { body: '#3a4a5a', skin: '#e0b48e', hat: 'cap', legs: '#2a2a32', armR: t > EV.ex_go + 0.3 ? 'wave' : 'hips', seed: 4994, face: 'calm', flip: -1 });
    human(880, 1640, 0.42, t, { body: '#c8a040', skin: '#ecc8a0', legs: '#3a3024', armR: 'wave', seed: 4995, face: 'shock', flip: -1 });
    push(760, 1760, 0.55); const wag = Math.sin(t * 8) * 0.3; blob([[-50, -20], [-40, -60], [30, -64], [50, -20], [30, 0], [-40, 0]], { wash: '#8a6a4a', washA: 1, w: 1.8, col: L }); ell(50, -86, 26, 24, { wash: '#8a6a4a', washA: 1, w: 1.6, col: L }); poly([[38, -104], [44, -130], [56, -104]], { wash: '#6a4a2a', washA: 1, w: 1.2, col: L }); ell(62, -90, 4, 4, { wash: L, washA: 1, line: false });
    push(-50, -40, 1, wag - 0.6); pencil([[0, 0], [-40, -30]], { w: 6, col: '#6a4a2a', pass2: false }); pop(); pop();
  }
  function leaves(t) { const r = rng(4996); for (let q = 0; q < 26; q++) { const ph = (t * (0.2 + r() * 0.15) + r()) % 1, x = (r() * 1400 - 200) - ph * 400, y = 300 + ph * 1600; push(x + Math.sin(t * 3 + q) * 30, y, 1, t * 3 + q); ell(0, 0, 12, 6, { wash: q % 3 ? '#c8902a' : '#a84a1a', washA: 0.9, w: 1, col: '#5a3a14' }); pop(); } }
  function treaty(t) { const k = popK(t, EV.ex_doc, 0.4) * clamp((EV.ex_go + 0.6 - t) / 0.4); if (k <= 0) return;
    push(450, 860, clamp(k, 0, 1.2), -0.04); ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#140a04'; ctx.fillRect(-190, -130, 400, 280); ctx.restore(); rect(-200, -140, 400, 280, { wash: AC.paper, washA: 1, w: 2.6, col: L });
    txt('ДОГОВОР', 0, -96, 46, { font: 'Osw', col: AC.ink }); txt('О ПЕРЕСЕЛЕНИИ · 1940', 0, -54, 24, { font: 'Osw', col: '#5a3a1a' }); for (let l = 0; l < 4; l++) pencil([[-160, -10 + l * 22], [160 - (l % 2) * 40, -10 + l * 22]], { w: 1.4, col: L, a: 0.5, pass2: false });
    [[EV.ex_st1, -90, 'МОСКВА', '#2a4a8a'], [EV.ex_st2, 90, 'БЕРЛИН', '#8a2a2a']].forEach(([ts, sx, nm, c]) => { const sk = popK(t, ts, 0.25); if (sk <= 0) return; push(sx, 90, 2.2 - clamp(sk, 0, 1.2) * 1.2, (sx > 0 ? 0.12 : -0.1)); ctx.save(); ctx.globalAlpha = 0.85; ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 76, 44, 0, 0, 6.283); ctx.stroke(); ctx.restore(); txt(nm, 0, 2, 28, { font: 'Osw', col: c }); pop(); });
    pop(); }

  WORLD.exodus = (t, u, cat) => {
    lay(40, () => sky(t));
    lay(5, () => far(t));
    lay(1.7, () => { street(t); signTxt(); });
    lay(1.4, () => exodus(t));
    lay(1.2, () => leaves(t));
    lay(1, () => { castShadow(300, 1720, 110, 280, -0.8, 0.25, '#1a1a24'); cat(); });
    lay(0.75, () => { fence(-100, 220, 1950, 1.3, { seed: 4997, col: '#a89878' }); push(1040, 1960, 1); rect(-80, -90, 160, 90, { wash: '#6a4a2a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 3; q++) pencil([[-80, -60 + q * 26], [80, -60 + q * 26]], { w: 2, col: '#3a2410', pass2: false }); pop();
      push(900, 1930, 1); ell(0, 0, 70, 16, { wash: '#a8b0b8', washA: 0.8, w: 1.4, col: '#5a5040' }); pop(); });
    scr(() => { moodDark(540, 1100, 500, 1200, '#1a1a24', 0.3); haze('#8a94a4', 0.06); treaty(t);
      MAPFLY.calendar(860, 860, '1940', popK(t, EV.ex_cal, 0.35) * clamp((EV.ex_num - t) / 0.3), undefined, 1, { sub: 'ОСЕНЬ', s: 0.8 });
      const n = Math.round(120 * sm(clamp((t - EV.ex_num) / 1.0)));
      MAPFLY.badge(330, 800, { icon: 'house', num: String(n), sub: 'ДОМОВ БРОСИЛИ', k: popK(t, EV.ex_num, 0.35), s: 0.9 });
      MAPFLY.badge(330, 930, { icon: 'people', num: '106', sub: 'ХОЗЯЙСТВ УЕХАЛИ', k: popK(t, EV.ex_num + 0.35, 0.35), s: 0.85 });
      shieldCheck(t, EV.ex_end, 820, 900, 5, [['УЛИКА 5/7', AC.otto, 34], ['ПУСТЫЕ ДОМА', AC.ink, 30]], { s: 0.42 }); });
  };
  DIR.exodus = {
    outfit: 'postal30', light: { side: 1, rim: '#e8ecf2' }, grade: ['#3a4250', 0.1],
    act: () => [[S0.exodus, 'sideeye'], [EV.ex_doc, 'suspicious'], [EV.ex_go, 'sad'], [EV.ex_num, 'shock'], [EV.ex_end, 'sad']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: 1720, s: 0.84, look: t < EV.ex_go ? [0.3, -0.5] : [0.6, -0.3], prop: t < EV.ex_go + 0.3 ? 'scroll' : undefined, hand: [120, -260], point: t > EV.ex_go + 0.3 && t < EV.ex_end }),
    cam: () => [[S0.exodus, 540, 960, 0], [EV.ex_go, 560, 940, 0.03], [S1.exodus, 600, 900, 0.08]]
  };
  TRANS_IN.exodus = { a: 0.08, b: 0.42, fx(k, t, A, B) {                    // доска складывается: правая половина колонии закрывается на левую (изнанка — клетки), сложенная доска уезжает влево
    scr(() => { ctx.drawImage(B, 0, 0); const f = clamp(k / 0.62), c = Math.cos(f * Math.PI), g = sm(clamp((k - 0.62) / 0.38));
      ctx.save(); ctx.translate(-g * 760, g * 120); ctx.rotate(-g * 0.12);
      ctx.drawImage(A, 0, 0, 540, 1920, 0, 0, 540, 1920);
      if (c > 0) { ctx.save(); ctx.translate(540, 0); ctx.scale(c, 1); ctx.drawImage(A, 540, 0, 540, 1920, 0, 0, 540, 1920); ctx.fillStyle = '#000'; ctx.globalAlpha = 0.55 * f; ctx.fillRect(0, 0, 540, 1920); ctx.restore(); }
      else { const w = -c * 540; for (let r = 0; r < 10; r++) for (let q = 0; q < 3; q++) { ctx.fillStyle = (r + q) % 2 ? AC.blk : AC.gold; ctx.fillRect(540 - w + q * w / 3, r * 192, w / 3 + 1, 193); } ctx.fillStyle = '#000'; ctx.globalAlpha = 0.35 * (1 + c); ctx.fillRect(540 - w, 0, w, 1920); }
      ctx.restore(); ctx.globalAlpha = 1; pencil([[540 - g * 760, 0], [540 - g * 760, 1920]], { w: 10, col: AC.goldD, a: 1 - g, pass2: false }); }); } };
})();
