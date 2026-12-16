/* 048 — x1 «А что на гербе твоего города? Пиши город — отмотаем!»
   Переход: кадр ответа осыпается песком сверху вниз (клетки падают и рассыпаются). Сегодняшние Новые Анены, тёплый вечер, низкое солнце
   справа (главный свет). Въездная стела с большим щитом в клетку и надписью ANENII NOI, за ней пятиэтажки, водонапорная башня, купол,
   тополя; дорога с машинами, горожане. «твоего города?» — вокруг Тома выскакивают пустые щиты с «?», Том показывает на зрителя.
   «Пиши» — ПОДПИШИСЬ (EV.endcard) и до конца, после голоса тот же кадр 0,8 с. Петля смыслом: щит в конце ↔ щит в хуке. */
(() => {
  const L = AC.ink, x1 = LS('x1');
  EV.bt_q = WT('x1', 'гербе'); EV.bt_you = WT('x1', 'твоего'); EV.endcard = WT('x1', 'Пиши');
  const SUN = [930, 560];

  function sky(t) { vgrad(-300, 1400, ['#5a6a9a', '#e8a070', '#f6d8a0'], 1); glow(SUN[0], SUN[1], 300, 'rgba(255,220,150,1)', 0.75); ell(SUN[0], SUN[1], 70, 70, { wash: '#fff2c8', washA: 1, line: false });
    for (let q = 0; q < 4; q++) { const cx = (q * 360 + t * 12) % 1500 - 200; blob([[cx - 140, 700 + q * 30], [cx - 40, 660 + q * 30], [cx + 120, 670 + q * 30], [cx + 170, 710 + q * 30]], { wash: '#f2b888', washA: 0.7, line: false }); } }
  function town(t) {
    for (let q = 0; q < 5; q++) { const x = -60 + q * 260, h = 300 + (q % 2) * 60; push(x, 1290, 0.8); rect(-110, -h, 220, h, { wash: q % 2 ? '#d8ccb8' : '#c8bca8', washA: 1, w: 2, col: L });
      for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const on = hsh(q, r, c) % 5 === 0; rect(-90 + c * 50, -h + 24 + r * (h - 40) / 5, 30, 34, { wash: on ? '#ffd88a' : '#6a7a8a', washA: 1, w: 1, col: L }); }
      rect(-120, -h - 12, 240, 14, { wash: '#8a7a6a', washA: 1, w: 1.4, col: L }); pop(); }
    push(180, 1290, 0.7); rect(-18, -420, 36, 420, { wash: '#b8aca0', washA: 1, w: 2, col: L }); ell(0, -440, 80, 50, { wash: '#9aa8b0', washA: 1, w: 2, col: L }); pop();
    push(560, 1290, 0.6); rect(-60, -200, 120, 200, { wash: '#f2ece0', washA: 1, w: 2, col: L }); blob([[-46, -200], [-50, -270], [0, -330], [50, -270], [46, -200]], { wash: AC.gold, washA: 1, w: 2, col: L }); pencil([[0, -330], [0, -380]], { w: 5, col: AC.goldD, pass2: false }); pop();
    for (let q = 0; q < 6; q++) poplar(-20 + q * 220, 1300, 0.7, t, 5310 + q); }
  function road(t) { rect(-300, 1290, 1700, 800, { wash: '#8a8a5a', washA: 1, line: false });
    poly([[-300, 1420], [1400, 1380], [1400, 1500], [-300, 1540]], { wash: '#5a5a60', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) rect(-100 + q * 200, 1452 - q * 2.4, 90, 8, { wash: '#f2f2ea', washA: 0.9, line: false });
    const cx = ((t - S0.button) * 160) % 1700 - 300; push(cx, 1490, 0.5); blob([[-170, -20], [-160, -80], [-90, -90], [-40, -140], [70, -140], [130, -86], [175, -70], [178, -20]], { wash: '#2a6aa8', washA: 1, w: 2.4, col: L }); [-100, 100].forEach(wx => ell(wx, -16, 30, 30, { wash: '#1a1a1a', washA: 1, w: 2, col: L })); pop();
    const cx2 = 1300 - ((t - S0.button) * 120) % 1700; push(cx2, 1430, 0.42, 0, -1); blob([[-160, -20], [-150, -90], [-80, -100], [-50, -150], [60, -150], [100, -100], [160, -90], [165, -20]], { wash: '#e8e0d0', washA: 1, w: 2.4, col: L }); [-100, 100].forEach(wx => ell(wx, -16, 30, 30, { wash: '#1a1a1a', washA: 1, w: 2, col: L })); pop();
    const r = rng(5320); for (let q = 0; q < 50; q++) { const x = r() * 1300 - 100, y = 1560 + r() * 380; pencil([[x, y], [x + 4, y - 10 - (y - 1500) * 0.02]], { w: 1.6, col: q % 3 ? '#5a6a2a' : '#a89a4a', pass2: false }); } }
  function stele(t) { push(730, 1560, 1); rect(-170, -300, 340, 300, { wash: '#d8d0c0', washA: 1, w: 3, col: L }); rect(-190, -320, 380, 26, { wash: '#b8ac98', washA: 1, w: 2.4, col: L }); rect(-190, -8, 380, 20, { wash: '#a89a84', washA: 1, w: 2, col: L });
    for (let q = 0; q < 5; q++) pencil([[-170, -250 + q * 50], [170, -252 + q * 50]], { w: 1.2, col: '#8a8070', a: 0.5, pass2: false }); txt('ANENII NOI', 0, -150, 58, { font: 'Osw', col: '#2a2a2a' }); txt('НОВЫЕ АНЕНЫ', 0, -86, 34, { font: 'Osw', col: '#5a3a1a' });
    for (let q = 0; q < 7; q++) { const fx = -170 + q * 56; pencil([[fx, 20], [fx, -6]], { w: 3, col: '#3a6a2a', pass2: false }); ell(fx, -12, 12, 10, { wash: ['#e83a5a', '#f2c020', '#ffffff', '#c83a8a'][q % 4], washA: 1, w: 1, col: L }); } pop();
    chessShield(730, 1030, 1.05, t, { shine: 0.8 }); glow(730, 1030, 260, 'rgba(255,220,150,1)', 0.12); }
  function folk(t) { const F = [[80, 1610, 0.62, '#3a6aa8', 'cap', 0, 1], [960, 1600, 0.6, '#c8382a', undefined, 1, -1], [1040, 1640, 0.66, '#4a4a3a', 'cap', 0, -1], [480, 1590, 0.56, '#6a8a3a', 'scarf', 1, 1],
      [570, 1600, 0.44, '#e8a03a', undefined, 0, 1], [1130, 1700, 0.72, '#2a2a3a', undefined, 0, -1], [420, 1700, 0.7, '#8a3a6a', 'bun', 1, 1], [880, 1740, 0.74, '#3a5a4a', 'cap', 0, -1]];
    for (let q = 0; q < 8; q++) { const [x, y, s, b, h, lg, fl] = F[q], wk = q % 3 === 0; human(x + (wk ? (t - S0.button) * 30 * fl : 0), y, s, t, { body: b, skin: '#ecc8a0', hat: h, legs: '#2a3040', long: lg, armR: q === 4 ? 'wave' : q === 6 ? 'hold' : 'swing', prop: q === 6 ? 'phone' : undefined, seed: 5330 + q, face: t > EV.bt_you && q % 2 ? 'smile' : 'calm', walk: wk ? t * 7 + q : undefined, flip: fl }); }
    push(1010, 1700, 0.5); blob([[-50, -20], [-40, -60], [30, -64], [50, -20], [30, 0], [-40, 0]], { wash: '#e8e0d0', washA: 1, w: 1.8, col: L }); ell(50, -86, 24, 22, { wash: '#e8e0d0', washA: 1, w: 1.6, col: L }); pencil([[-50, -40], [-80, -70 + Math.sin(t * 9) * 10]], { w: 5, col: '#e8e0d0', pass2: false }); pop(); }
  function quest(t) { const k0 = EV.bt_you; [[170, 860, -0.1], [330, 800, 0.06], [480, 880, -0.04]].forEach(([x, y, r], i) => { const k = popK(t, k0 + i * 0.12, 0.3); if (k <= 0) return; push(x, y, clamp(k, 0, 1.2) * 0.42, r);
    const P = shieldPts(300, 360); poly(P, { wash: '#efe6d0', washA: 1, w: 7, col: '#8a7a5a' }); txt('?', 0, 10, 150, { font: 'Osw', col: ['#c8382a', '#2a5a8a', '#3a7a3a'][i] }); pop(); }); }

  WORLD.button = (t, u, cat) => {
    lay(40, () => sky(t));
    lay(20, () => rays(SUN[0], SUN[1], 3.3, 0.7, 1500, '#ffd8a0', 0.12, 7, t));
    lay(8, () => town(t));
    lay(2.2, () => road(t));
    lay(1.7, () => stele(t));
    lay(1.35, () => folk(t));
    lay(1, () => { castShadow(290, 1755, 120, 320, -0.9, 0.3, '#2a1424'); cat(); });
    lay(0.7, () => { rect(-200, 1880, 1480, 60, { wash: '#9a9a90', washA: 1, w: 3, col: L }); for (let q = 0; q < 9; q++) pencil([[-200 + q * 170, 1880], [-200 + q * 170, 1940]], { w: 2, col: '#6a6a62', pass2: false });
      for (let q = 0; q < 6; q++) { push(560 + q * 90, 1870, 0.9); pencil([[0, 0], [0, -60]], { w: 4, col: '#3a6a2a', pass2: false }); blob([[-26, -60], [0, -100], [26, -60], [0, -44]], { wash: q % 2 ? '#f2c020' : '#e83a5a', washA: 1, w: 1.4, col: L }); pop(); }
      push(1040, 1820, 1); rect(-110, -60, 220, 18, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); rect(-110, -110, 220, 14, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); rect(-100, -42, 14, 42, { wash: '#3a3a3a', washA: 1, line: false }); rect(86, -42, 14, 42, { wash: '#3a3a3a', washA: 1, line: false }); pop(); });
    scr(() => { haze('#ffd8a8', 0.05); moodDark(800, 900, 600, 1400, '#2a1424', 0.25); quest(t); });
  };
  DIR.button = {
    outfit: 'hoodieANN', light: { side: 1, rim: '#ffc890' }, grade: ['#4a2a3a', 0.05],
    act: () => [[S0.button, 'smug'], [EV.bt_you, 'wink'], [EV.endcard, 'grin']],
    pose: (t, u, b) => { const w = clamp((t - S0.button - 0.1) / 0.9);
      return Object.assign(b, { x: lerp(200, 290, sm(w)), y: 1755, s: 0.9, walk: w > 0 && w < 1 ? t * 8 : 0, look: t > EV.bt_you ? [0, 0] : [0.7, -0.5], point: (t > EV.bt_q - 0.1 && t < EV.bt_you) || (t > EV.bt_you && t < EV.endcard), hand: t > EV.bt_you ? [120, -300] : [210, -380] }); },
    cam: () => [[S0.button, 560, 960, -0.03], [EV.bt_you, 540, 990, 0.03], [S1.button, 540, 1000, 0.05]]
  };
  TRANS_IN.button = { a: 0.1, b: 0.4, fx(k, t, A, B) {                     // кадр ответа осыпается песком: клетки падают сверху вниз и рассыпаются
    scr(() => { ctx.drawImage(B, 0, 0); const C = 9, R = 16, cw = 1080 / C, ch = 1920 / R;
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const d = clamp((k * 1.9 - (R - 1 - r) / R * 0.9 - ((c * 7 + r * 3) % 5) * 0.03)); if (d >= 1) continue; const dy = d * d * 900;
        ctx.save(); ctx.globalAlpha = 1 - d * 0.8; ctx.drawImage(A, c * cw, r * ch, cw, ch, c * cw, r * ch + dy, cw, ch); ctx.restore();
        if (d > 0.05) { ctx.fillStyle = (r + c) % 2 ? AC.gold : AC.blkL; ctx.globalAlpha = 0.6 * (1 - d); for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.arc(c * cw + ((q * 37 + r * 11) % cw), r * ch + ch + dy + q * 14, 4, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; } } }); } };
})();
