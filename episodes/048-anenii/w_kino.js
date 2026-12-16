/* 048 — s7 «Зато кирха выжила: стала кинотеатром, а сейчас в ней магазин.» Одно место — три жизни здания.
   Переход: ирис старого кино раскрывается из точки. Состояние A (кирха, 1929): утро, солнце справа, прихожане идут к службе, каменная ограда,
   липы, колокол. «выжила:» — луч солнца на башню, штамп «ВЫЖИЛА». «кинотеатром,» — через здание проезжает кинолента-кадр, вечер, гирлянда
   «КИНО» (главный свет), афиши, очередь, «москвич», мороженщица. «магазин.» — сверху падает рольставня и поднимается: день, вывеска
   МАГАЗИН, люди с пакетами, тележка, машина. Сверху лента-инфографика КИРХА 1929 → КИНОТЕАТР → МАГАЗИН. Щит-улика 7/7. */
(() => {
  const L = AC.ink, s7 = LS('s7');
  EV.kn_kirche = WT('s7', 'кирха'); EV.kn_survive = WT('s7', 'выжила:'); EV.kn_kino = WT('s7', 'кинотеатром,'); EV.kn_now = WT('s7', 'сейчас'); EV.kn_shop = WT('s7', 'магазин.'); EV.kn_end = EV.kn_shop + 0.45;
  const ST = t => t < EV.kn_kino ? 0 : t < EV.kn_shop ? 1 : 2;
  const SKY = [['#9ec4dc', '#f2dcb0'], ['#2a2450', '#c8607a'], ['#7ab4e0', '#dceef6']];

  function car(x, y, s, col, modern, flip) { push(x, y, s, 0, flip || 1);
    if (modern) blob([[-170, -20], [-160, -80], [-90, -90], [-40, -140], [70, -140], [130, -86], [175, -70], [178, -20]], { wash: col, washA: 1, w: 2.4, col: L });
    else blob([[-160, -20], [-150, -90], [-80, -100], [-50, -150], [60, -150], [100, -100], [160, -90], [165, -20]], { wash: col, washA: 1, w: 2.4, col: L });
    poly(modern ? [[-30, -130], [60, -130], [110, -90], [-80, -90]] : [[-40, -140], [50, -140], [86, -100], [-70, -100]], { wash: '#bcd8ea', washA: 1, w: 1.8, col: L });
    [-100, 100].forEach(wx => { ell(wx, -16, 30, 30, { wash: '#1a1a1a', washA: 1, w: 2, col: L }); ell(wx, -16, 12, 12, { wash: '#9a9a9a', washA: 1, line: false }); });
    ell(162, -60, 10, 8, { wash: '#fff0b0', washA: 1, w: 1.2, col: L }); pop(); }
  function sky(t) { const st = ST(t), c = SKY[st]; vgrad(-400, 1300, [c[0], c[1]], 1);
    if (st === 0) { glow(900, 520, 240, 'rgba(255,236,180,1)', 0.7); ell(900, 520, 70, 70, { wash: '#fff4d0', washA: 1, line: false }); }
    if (st === 1) { const r = rng(5101); for (let q = 0; q < 40; q++) ell(r() * 1080, 300 + r() * 600, 2, 2, { wash: '#fff8e0', washA: 0.5 + 0.5 * Math.sin(t * 3 + q), line: false }); ell(860, 460, 46, 46, { wash: '#f6eed8', washA: 1, line: false }); }
    if (st === 2) for (let q = 0; q < 3; q++) blob([[q * 400 - 100, 520], [q * 400, 470], [q * 400 + 140, 480], [q * 400 + 200, 530]], { wash: '#ffffff', washA: 0.8, line: false }); }
  function town(t) { const st = ST(t);
    for (let q = 0; q < 6; q++) { const x = -60 + q * 230; if (Math.abs(x - 560) < 230) continue; germanHouse(x, 1340, 0.4, t, { seed: 5110 + q, roof: st === 2 && q % 2 ? '#7a2a2a' : AC.roof, lit: st === 1, flip: q < 3 ? 1 : -1 }); }
    for (let q = 0; q < 5; q++) poplar(-40 + q * 290, 1345, 0.62, t, 5120 + q);
    if (st === 2) { push(1010, 1340, 0.6); pencil([[0, 0], [-40, -600]], { w: 4, col: '#5a5a62', pass2: false }); pencil([[0, 0], [40, -600]], { w: 4, col: '#5a5a62', pass2: false }); for (let q = 1; q < 8; q++) pencil([[-40 + q * 5, -q * 75], [40 - q * 5, -q * 75]], { w: 2, col: '#5a5a62', pass2: false }); rect(-20, -620, 40, 50, { wash: '#e8e8ea', washA: 1, w: 1.6, col: L }); pop(); } }
  function square(t) { const st = ST(t);
    rect(-300, 1470, 1700, 700, { wash: st === 2 ? '#7a7a80' : st === 1 ? '#6a5a5a' : '#b8a888', washA: 1, line: false });
    const r = rng(5130); if (st < 2) for (let q = 0; q < 90; q++) { const x = r() * 1300 - 100, y = 1480 + Math.pow(r(), 1.3) * 480; ell(x, y, 22 + (y - 1470) * 0.07, 9 + (y - 1470) * 0.025, { wash: st ? '#82706e' : '#c8b898', washA: 1, w: 1.6, col: st ? '#2a1a1a' : '#5a4a32', a: 0.8 }); }
    else { for (let q = 0; q < 6; q++) rect(80 + q * 170, 1660, 90, 16, { wash: '#f2f2f2', washA: 0.9, line: false }); for (let q = 0; q < 40; q++) ell(r() * 1200, 1490 + r() * 450, 3, 2, { wash: '#4a4a50', washA: 0.6, line: false }); }
    kirche(600, 1480, 1.1, t, { mode: ['kirche', 'kino', 'shop'][st], lit: st === 1, wall: st === 2 ? '#e8e0cc' : undefined });
    if (st === 0) { fence(-60, 290, 1490, 1, { stone: true, seed: 5131 }); fence(910, 1200, 1490, 1, { stone: true, seed: 5132 }); treeA(130, 1490, 1.05, t, 5133, { leaf: '#5a8a3a' }); treeA(1010, 1490, 1.05, t, 5134, { leaf: '#5a8a3a' }); }
    if (st === 1) { treeA(120, 1490, 1.0, t, 5133, { leaf: '#2a4a3a', leafD: '#1a2a24', leafL: '#4a6a4a' }); for (let q = 0; q < 14; q++) { const x = 110 + q * 70, y = 1150 + Math.sin(q * 0.45) * 30; ell(x, y, 7, 9, { wash: '#ffe08a', washA: 1, w: 1, col: L }); glow(x, y, 24, 'rgba(255,220,130,1)', 0.45); }
      pencil(Array.from({ length: 14 }, (_, q) => [110 + q * 70, 1142 + Math.sin(q * 0.45) * 30]), { w: 2, col: '#1a1a1a', pass2: false }); }
    if (st === 2) { treeA(120, 1490, 1.0, t, 5133, { leaf: '#6a9a3a' }); push(980, 1490, 1.1); rect(-70, -170, 140, 170, { wash: '#f2f2ee', washA: 1, w: 2, col: L }); txt('КАССА', 0, -140, 28, { font: 'Osw', col: '#1a5aa8' }); rect(-56, -120, 112, 80, { wash: '#bcd8ea', washA: 1, w: 1.6, col: L }); pop(); } }
  function people(t) { const st = ST(t);
    if (st === 0) { const SET = [[260, '#2a2a3a', 'boater', 0], [330, '#4a2a2a', 'bun', 1], [770, '#2a3a2a', 'gat', 0], [840, '#5a4a6a', 'scarf', 1], [430, '#1a1a2a', 'boater', 0], [700, '#6a3a2a', 'bun', 1]];
      for (let q = 0; q < 6; q++) { const [x, b, h, lg] = SET[q], w = (t - S0.kino) * 22 * (x < 560 ? 1 : -1); human(x + w, 1660 + (q % 2) * 50, 0.76, t, { body: b, skin: '#ecc8a0', hat: h, legs: '#2a2a2a', long: lg, armR: q === 4 ? 'hold' : 'swing', prop: q === 4 ? 'scroll' : undefined, seed: 5140 + q, face: 'calm', walk: t * 7 + q, flip: x < 560 ? 1 : -1 }); }
      push(980, 1700, 0.6); rect(-50, -90, 100, 90, { wash: '#8a6a3a', washA: 1, w: 2, col: L }); pop(); }
    if (st === 1) { for (let q = 0; q < 7; q++) human(330 + q * 86, 1660 + (q % 2) * 30, 0.74, t, { body: ['#3a4a6a', '#8a3a3a', '#4a6a4a', '#6a4a7a', '#2a2a3a', '#a86a2a', '#3a5a7a'][q], skin: '#ecc8a0', hat: ['cap', 'bun', undefined, 'scarf', 'cap', undefined, 'bun'][q], legs: '#2a2a32', long: q % 3 === 1 ? 1 : 0, armR: q === 0 ? 'point' : 'hold', seed: 5150 + q, face: q === 3 ? 'smile' : 'calm', flip: 1 });
      car(1000, 1800, 0.75, '#c8d8c0', false, -1); push(990, 1610, 0.75); rect(-70, -120, 140, 90, { wash: '#e8e8f0', washA: 1, w: 2, col: L }); txt('МОРОЖЕНОЕ', 0, -76, 20, { font: 'Osw', col: '#2a5aa8' }); [-40, 40].forEach(wx => ell(wx, -20, 20, 20, { wash: '#2a2a2a', washA: 1, w: 1.6, col: L })); pop();
      human(890, 1640, 0.72, t, { body: '#f2f2f2', skin: '#ecc8a0', hat: 'cap', legs: '#3a3a3a', long: 1, armR: 'wave', seed: 5158, face: 'smile' }); }
    if (st === 2) { for (let q = 0; q < 5; q++) { const dir = q % 2 ? 1 : -1, x = 340 + q * 130 + (t - EV.kn_shop) * 40 * dir; human(x, 1660 + (q % 3) * 40, 0.74, t, { body: ['#3a6aa8', '#c8382a', '#2a2a2a', '#6aa83a', '#e8a03a'][q], skin: '#ecc8a0', hat: q === 2 ? 'cap' : undefined, legs: '#2a3a5a', long: q % 2, armR: 'hold', prop: q === 1 ? 'phone' : undefined, seed: 5160 + q, face: 'calm', walk: t * 7 + q, flip: dir });
        if (q !== 1) { push(x + 36 * dir, 1660 + (q % 3) * 40 - 110, 0.74); rect(-30, 0, 60, 70, { wash: q % 2 ? '#f2f2ee' : '#f2c020', washA: 1, w: 1.6, col: L }); pop(); } }
      car(1010, 1810, 0.78, '#c8302a', true, -1); push(860, 1800, 0.8); rect(-70, -110, 140, 80, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#5a5a62' }); for (let q = 0; q < 4; q++) pencil([[-70 + q * 46, -110], [-70 + q * 46, -30]], { w: 2, col: '#5a5a62', pass2: false }); [-40, 40].forEach(wx => ell(wx, -10, 14, 14, { wash: '#2a2a2a', washA: 1, line: false })); pop(); } }
  function strip(t) {                                                       // лента-инфографика: три жизни здания
    const st = ST(t), k = popK(t, EV.kn_kirche, 0.35); if (k <= 0) return; push(150, 800, clamp(k, 0, 1.15) * 0.78);
    [['1929', 'КИРХА'], ['ПОТОМ', 'КИНОТЕАТР'], ['СЕЙЧАС', 'МАГАЗИН']].forEach(([a, b], i) => { const x = 0, y = i * 150, on = i <= st, cur = i === st, s = cur ? 1.08 : 0.92;
      push(x, y, s); rect(-120, -50, 240, 100, { wash: on ? (cur ? '#a8281e' : '#6a5040') : '#3a3634', washA: 0.95, w: 2.6, col: cur ? AC.goldL : L }); txt(a, 0, -18, 26, { font: 'Osw', col: on ? AC.goldL : '#8a8480' }); txt(b, 0, 20, 34, { font: 'Osw', col: on ? '#fff2d6' : '#8a8480' }); pop();
      if (i < 2) txt('↓', 0, y + 76, 40, { font: 'Osw', col: i < st ? AC.goldL : '#8a8480' }); });
    pop(); }
  function swap(t) {                                                         // смена эпох: кинолента проезжает поперёк, рольставня падает и поднимается
    const f1 = (t - EV.kn_kino + 0.15) / 0.4; if (f1 > 0 && f1 < 1) { const x = lerp(-700, 1300, f1); push(x, 1150, 1); rect(-360, -330, 720, 660, { wash: '#1a1a1a', washA: 0.95, w: 3, col: L }); for (let q = 0; q < 9; q++) { rect(-340, -310 + q * 72, 30, 40, { wash: '#e8e0cc', washA: 1, line: false }); rect(310, -310 + q * 72, 30, 40, { wash: '#e8e0cc', washA: 1, line: false }); } rect(-280, -280, 560, 560, { wash: '#f2dca0', washA: 0.25, line: false }); pop(); }
    const f2 = (t - EV.kn_shop + 0.25) / 0.6; if (f2 > 0 && f2 < 1) { const h = Math.sin(f2 * Math.PI) * 760; const h2 = h * 0.42; rect(300, 1190, 600, h2, { wash: '#9a9aa2', washA: 1, w: 3, col: L }); for (let y = 1206; y < 1190 + h2; y += 28) pencil([[300, y], [900, y]], { w: 2, col: '#5a5a62', pass2: false }); } }

  WORLD.kino = (t, u, cat) => {
    lay(40, () => sky(t));
    lay(5, () => town(t));
    lay(1.8, () => square(t));
    lay(1.35, () => people(t));
    lay(1, () => { castShadow(190, 1740, 110, 260, ST(t) === 0 ? -0.8 : 0.4, 0.28, '#1a1424'); cat(); });
    lay(0.75, () => { const st = ST(t); if (st === 0) { push(1000, 1950, 1.2); rect(-140, -70, 280, 20, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); rect(-130, -50, 16, 50, { wash: '#5a3a1a', washA: 1, line: false }); rect(114, -50, 16, 50, { wash: '#5a3a1a', washA: 1, line: false }); pop(); for (let q = 0; q < 3; q++) { push(1060 + q * 60, 1880, 0.8); rect(-24, -40, 48, 40, { wash: '#b8583a', washA: 1, w: 1.6, col: L }); blob([[-26, -40], [0, -90], [26, -40]], { wash: ['#e83a5a', '#f2c020', '#ffffff'][q], washA: 1, line: false }); pop(); } }
      if (st === 1) { push(1010, 1930, 1, -0.2); ell(0, 0, 110, 110, { wash: '#2a2a2a', washA: 1, w: 3, col: L }); for (let q = 0; q < 6; q++) { const a = q * 1.047 + t; ell(Math.cos(a) * 56, Math.sin(a) * 56, 22, 22, { wash: '#6a6a6a', washA: 1, line: false }); } pop(); rays(600, 1150, 1.57, 0.25, 900, 'rgba(255,230,180,1)', 0.07, 4, t); }
      if (st === 2) { for (let q = 0; q < 3; q++) { push(960 + q * 90, 1930 - q * 10, 1); rect(-40, -60, 80, 60, { wash: ['#3a8a4a', '#2a5aa8', '#c8382a'][q], washA: 1, w: 2, col: L }); pop(); } } });
    scr(() => { const st = ST(t); if (st === 1) moodDark(600, 1250, 400, 1100, '#0a0618', 0.45); else haze(st ? '#ffffff' : '#ffe8c0', 0.05);
      if (st === 0) rays(980, 480, 2.4, 0.3, 1100, 'rgba(255,240,200,1)', 0.12 + 0.12 * popK(t, EV.kn_survive, 0.4) * clamp((EV.kn_kino - t) / 0.3), 5, t);
      swap(t); strip(t);
      const sk = popK(t, EV.kn_survive + 0.1, 0.3) * clamp((EV.kn_kino - 0.1 - t) / 0.2); if (sk > 0) { push(860, 1010, 2.2 - clamp(sk, 0, 1.2) * 1.3, -0.12); ctx.save(); ctx.strokeStyle = '#2a7a3a'; ctx.lineWidth = 7; ctx.globalAlpha = 0.9; ctx.strokeRect(-130, -46, 260, 92); ctx.restore(); txt('ВЫЖИЛА', 0, 2, 50, { font: 'Osw', col: '#2a7a3a' }); pop(); }
      shieldCheck(t, EV.kn_end, 900, 900, 7, [['УЛИКА 7/7', AC.otto, 34], ['КИРХА 1929', AC.ink, 30]], { s: 0.42 }); });
  };
  DIR.kino = {
    outfit: 'kurtka77', light: { side: 1, rim: '#ffe0b0' }, grade: ['#3a3040', 0.06],
    act: () => [[S0.kino, 'smile'], [EV.kn_survive, 'awe'], [EV.kn_kino, 'grin'], [EV.kn_shop, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: lerp(150, 210, clamp((t - S0.kino) / 4)), y: 1740, s: 0.86, look: [0.6, -0.6], point: (t > EV.kn_kirche && t < EV.kn_survive + 0.5) || (t > EV.kn_shop && t < EV.kn_end + 0.3), hand: [190, -330], walk: t < S0.kino + 1 ? t * 7 : 0 }),
    cam: () => [[S0.kino, 540, 980, 0.02], [EV.kn_kino, 540, 960, 0.05], [EV.kn_shop, 540, 960, 0.02], [S1.kino, 540, 950, 0.06]]
  };
  TRANS_IN.kino = { a: 0.08, b: 0.38, fx(k, t, A, B) {                      // ирис старого кино: чёрная шторка с круглым окном раскрывается из центра
    scr(() => { const e = sm(k), R = e * 1300; ctx.drawImage(A, 0, 0); ctx.save(); ctx.fillStyle = '#0a0806'; ctx.globalAlpha = clamp(k * 3); ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(540, 1050, Math.max(1, R), 0, 6.2832); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.strokeStyle = '#e8d8b0'; ctx.globalAlpha = 1 - e; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(540, 1050, Math.max(1, R), 0, 6.2832); ctx.stroke(); ctx.restore(); }); } };
})();
