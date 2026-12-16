/* 048 — s8 «Так при чём шахматы? Клетки на гербе — песчинки: «анинэ» значит песок.»
        s9 «А «Новые» — потому что рядом было село постарше. Его назвали Старые Анены.»
   Переход: рольставня магазина падает и поднимается. Кабинет Тома, тёплая настольная лампа слева сверху (главный свет). Большой щит на
   мольберте, вокруг стена с фото и картой. «шахматы?» — Том щелчком сбивает короля с щита. «Клетки» — лупа: внутри клетки видны песчинки.
   «песчинки» — клетки осыпаются песком в кучку на столе, карточка ANINĂ = ПЕСОК. «песок.» — плашка «ГЕРБ 2005: КЛЕТКИ = ПЕСЧИНКИ».
   s9 — сплит рваной бумагой: слева немецкая колония, справа русское село постарше, и у ОБОИХ на табличке «НОВО-НИКОЛАЕВКА».
   «Его назвали» — календарь 1 января 1926, «Старые Анены.» — таблички перечёркиваются: НОВЫЕ АНЕНЫ | СТАРЫЕ АНЕНЫ. */
(() => {
  const L = AC.ink, s8 = LS('s8'), s9 = LS('s9');
  EV.an_q = WT('s8', 'шахматы?'); EV.an_lens = WT('s8', 'Клетки'); EV.an_sand = WT('s8', 'песчинки:'); EV.an_word = EV.an_sand + 0.45; EV.an_sandE = WT('s8', 'песок.');
  EV.an_split = s9; EV.an_near = WT('s9', 'рядом'); EV.an_old = WT('s9', 'постарше.'); EV.an_1926 = WT('s9', 'назвали'); EV.an_rename = WT('s9', 'Старые');
  const sk = t => clamp((t - EV.an_split) / 0.45);

  function wall(t) { vgrad(300, 1900, ['#6a4a30', '#3a2414'], 1); for (let q = 0; q < 14; q++) pencil([[-100, 420 + q * 110], [1200, 410 + q * 110]], { w: 1.4, col: '#2a1608', a: 0.35, pass2: false });
    [[150, 980, -0.06, '#c8b08a'], [930, 920, 0.05, '#a8c0b0'], [880, 1320, -0.04, '#d8c8a8'], [170, 1380, 0.07, '#b8a890']].forEach(([x, y, r, c], i) => { push(x, y, 1, r); rect(-110, -80, 220, 160, { wash: AC.paper, washA: 1, w: 2.4, col: L }); rect(-96, -66, 192, 112, { wash: c, washA: 1, w: 1.4, col: L });
      if (i === 0) { germanHouse(-20, 40, 0.22, t, { seed: 5201 }); } if (i === 1) { for (let q = 0; q < 3; q++) pencil([[-80 + q * 50, 30], [-60 + q * 50, -30], [-40 + q * 50, 30]], { w: 3, col: '#2a5a8a', pass2: false }); txt('р. Бык', 0, 30, 20, { font: 'Osw', col: '#1a3a5a' }); }
      if (i === 2) piece('king', 0, 40, 0.4, AC.gold); if (i === 3) { ell(0, -10, 30, 34, { wash: '#e2b48e', washA: 1, w: 1.6, col: L }); rect(-40, 20, 80, 30, { wash: '#4a3a2a', washA: 1, line: false }); } ell(0, -74, 7, 7, { wash: '#c8282a', washA: 1, w: 1.2, col: L }); pop(); });
    pencil([[150, 980], [540, 760], [930, 920]], { w: 2, col: '#c8282a', a: 0.7, pass2: false }); }
  function easel(t) { const q = 1 - sk(t); if (q <= 0) return;
    pencil([[400, 1700], [520, 760]], { w: 16, col: '#7a4a22', pass2: false }); pencil([[680, 1700], [560, 760]], { w: 16, col: '#7a4a22', pass2: false }); pencil([[540, 1720], [540, 900]], { w: 12, col: '#5a3418', pass2: false }); rect(380, 1340, 320, 22, { wash: '#8a5a2a', washA: 1, w: 2, col: L });
    const sd = 0.55 * clamp((t - EV.an_sand) / 1.4), kf = clamp((t - EV.an_q) / 0.5);
    chessShield(540, 1040, 1.45, t, { sand: sd, shine: 1 - sd });
    if (kf < 1) { push(lerp(520, 700, kf), lerp(790, 1700, kf * kf), 1, kf * 6); piece('king', 0, 0, 0.55, AC.gold); pop(); } else { push(760, 1790, 1, 1.5); piece('king', 0, 0, 0.5, AC.gold); pop(); }
    piece('knight', 440, 800, 0.45, AC.blk); }
  function lens(t) { const k = popK(t, EV.an_lens, 0.3) * clamp((EV.an_sand + 0.3 - t) / 0.3); if (k <= 0) return; push(640, 980, clamp(k, 0, 1.15));
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 150, 0, 6.2832); ctx.clip(); ctx.fillStyle = AC.gold; ctx.fillRect(-150, -150, 150, 150); ctx.fillRect(0, 0, 150, 150); ctx.fillStyle = AC.blk; ctx.fillRect(0, -150, 150, 150); ctx.fillRect(-150, 0, 150, 150);
    const r = rng(5210); for (let q = 0; q < 160; q++) { const x = r() * 300 - 150, y = r() * 300 - 150, g = (x < 0) === (y < 0); ctx.fillStyle = g ? (q % 3 ? '#f2c860' : '#b88a2a') : (q % 3 ? '#4a4038' : '#2a221c'); ctx.beginPath(); ctx.ellipse(x, y, 5 + r() * 6, 4 + r() * 5, r() * 3, 0, 6.2832); ctx.fill(); }
    ctx.restore(); ell(0, 0, 150, 150, { wash: 'rgba(0,0,0,0)', washA: 0, w: 14, col: '#3a2a1a' }); pencil([[106, 106], [230, 230]], { w: 30, col: '#5a3a1a', pass2: false }); ell(-50, -60, 40, 20, { wash: '#ffffff', washA: 0.3, line: false }); pop(); }
  function heap(t) { const k = clamp((t - EV.an_sand - 0.3) / 1.6); if (k <= 0 || sk(t) >= 1) return; push(540, 1800, 1); blob([[-220 * k - 20, 0], [-90 * k, -60 * k], [0, -110 * k - 6], [90 * k, -60 * k], [220 * k + 20, 0]], { wash: AC.gold, washA: 1, w: 2, col: '#8a6a2a' });
    const r = rng(5215); for (let q = 0; q < 30; q++) ell((r() - 0.5) * 300 * k, -r() * 70 * k, 3, 3, { wash: q % 4 ? AC.goldL : AC.blkL, washA: 1, line: false });
    for (let q = 0; q < 14; q++) { const ph = (t * 1.6 + q / 14) % 1; ell(500 - 540 + (q % 7) * 14 - 40, lerp(-500, -40, ph), 3, 4, { wash: q % 2 ? AC.gold : AC.blkL, washA: clamp((EV.an_sandE + 0.6 - t) / 0.4), line: false }); } pop(); }
  function card(t) { const k = popK(t, EV.an_word, 0.35) * clamp((EV.an_sandE + 0.15 - t) / 0.25); if (k <= 0) return; push(790, 1240, clamp(k, 0, 1.2), 0.05);
    ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#140a04'; ctx.fillRect(-196, -104, 400, 220); ctx.restore(); rect(-200, -110, 400, 220, { wash: AC.paper, washA: 1, w: 3, col: L }); rect(-200, -110, 400, 44, { wash: '#2a5a8a', washA: 1, w: 3, col: L });
    txt('СЛОВАРЬ', 0, -88, 26, { font: 'Osw', col: '#f6ecd6' }); txt('ANINĂ', 0, -20, 74, { font: 'Osw', col: AC.ink }); txt('«анинэ» = ПЕСОК', 0, 62, 40, { font: 'Osw', col: '#b8281e' }); pop(); }

  const ROWX = [[-170, 0.5], [40, 0.42], [200, 0.34]];
  function sideNew(t) {                                                       // слева: немецкая колония — черепица, кирха, колонисты
    vgrad(0, 1900, ['#b8d0dc', '#f2dcb0'], 1); rect(0, 1300, 1080, 700, { wash: '#9a9a5a', washA: 1, line: false });
    kirche(150, 1310, 0.42, t, {}); ROWX.forEach(([x, s], i) => germanHouse(270 + x, 1330 + i * 6, s, t, { seed: 5220 + i, roof: '#a84a2a', trim: '#3a6a9a' }));
    poly([[160, 1910], [300, 1320], [360, 1320], [420, 1910]], { wash: '#a8946a', washA: 1, line: false }); fence(-20, 200, 1440, 0.7, { seed: 5224 });
    for (let q = 0; q < 4; q++) colonist(90 + q * 110, 1560 + (q % 2) * 50, 0.62, t, 5225 + q, { flip: q % 2 ? -1 : 1 });
    treeA(470, 1420, 0.7, t, 5229, {}); }
  function sideOld(t) {                                                       // справа: русское село постарше — камыш на крышах, деревянная церковь, колодец
    vgrad(0, 1900, ['#c8d0d8', '#e8d4b0'], 1); rect(0, 1300, 1080, 700, { wash: '#8a9a5a', washA: 1, line: false });
    push(940, 1310, 0.55); poly([[-70, 0], [-70, -260], [70, -260], [70, 0]], { wash: '#b89060', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 8; q++) pencil([[-70, -30 - q * 30], [70, -30 - q * 30]], { w: 1.4, col: '#6a4a22', pass2: false });
    blob([[-50, -260], [-56, -330], [0, -400], [56, -330], [50, -260]], { wash: '#3a6a4a', washA: 1, w: 2.4, col: L }); pencil([[0, -400], [0, -450]], { w: 5, col: AC.goldD, pass2: false }); pop();
    for (let q = 0; q < 3; q++) germanHouse(660 + q * 150, 1330 + q * 4, 0.36 - q * 0.04, t, { seed: 5230 + q, roof: AC.reed, wall: '#ece4d4', trim: '#6a4a22', flip: -1 });
    push(640, 1480, 0.8); rect(-50, -70, 100, 70, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); pencil([[-50, -70], [-60, -200]], { w: 6, col: '#5a3a1a', pass2: false }); pencil([[-60, -200], [120, -150]], { w: 5, col: '#5a3a1a', pass2: false }); pop();
    const P = [[720, '#7a3a2a', 'scarf', 1, 0], [800, '#3a4a6a', 'cap', 0, 1], [880, '#6a6a3a', undefined, 0, 1], [960, '#8a3a5a', 'scarf', 1, 0], [1030, '#4a5a3a', 'cap', 0, 0]];
    for (let q = 0; q < 5; q++) { const [x, b, h, lg, bd] = P[q]; human(x, 1570 + (q % 2) * 50, 0.6, t, { body: b, skin: '#e8c09a', hat: h, legs: '#3a3024', long: lg, beard: bd && q === 1, armR: q === 2 ? 'hold' : 'down', prop: q === 2 ? 'stick' : undefined, seed: 5235 + q, face: 'calm', flip: -1 }); }
    for (let q = 0; q < 3; q++) { push(680 + q * 40, 1760, 0.45); blob([[-30, 0], [-34, -30], [0, -40], [30, -26], [26, 0]], { wash: '#f6f2ea', washA: 1, w: 1.6, col: L }); pencil([[20, -30], [34, -70]], { w: 7, col: '#f6f2ea', pass2: false }); pop(); } }
  function plate(t, x, y, oldName, newName, t0, sub) { const k = popK(t, EV.an_split + 0.2, 0.3); if (k <= 0) return; const ch = clamp((t - t0) / 0.35);
    push(x, y, clamp(k, 0, 1.15) * 0.9, x < 540 ? -0.03 : 0.03); pencil([[0, 50], [0, 260]], { w: 10, col: '#5a3a1a', pass2: false }); rect(-210, -54, 420, 108, { wash: '#f2ecd8', washA: 1, w: 3, col: L }); txt(oldName, 0, -12, 40, { font: 'Osw', col: AC.ink, a: 1 - ch * 0.6 }); txt(sub, 0, 30, 24, { font: 'Osw', col: '#5a3a1a', a: 1 - ch * 0.6 });
    if (ch > 0) { pencil([[-190, 10], [lerp(-190, 190, ch), -16]], { w: 8, col: '#c8282a', pass2: false }); push(0, -96, clamp(popK(t, t0 + 0.2, 0.3), 0, 1.2), -0.04); rect(-200, -44, 400, 88, { wash: x < 540 ? AC.gold : '#3a5a8a', washA: 1, w: 3, col: L }); txt(newName, 0, 2, 50, { font: 'Osw', col: x < 540 ? AC.ink : '#f6ecd6' }); pop(); }
    pop(); }

  WORLD.answer = (t, u, cat) => {
    lay(6, () => wall(t));
    lay(2, () => easel(t));
    lay(1.6, () => motes(26, [0, 300, 1080, 1700], '#ffe6b8', t, 5240, { sp: 8, vx: 6, sz: 3, a: 0.45, wob: 20, add: true }));
    lay(1.2, () => scr(() => { const k = sk(t); if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k * 2); MAPFLY.split(k, () => sideNew(t), () => sideOld(t), { seed: 48 }); ctx.restore(); }
      if (k > 0) { plate(t, 270, 1020, 'НОВО-НИКОЛАЕВКА', 'НОВЫЕ АНЕНЫ', EV.an_1926 + 0.2, 'НЕМЕЦКАЯ КОЛОНИЯ'); plate(t, 810, 1020, 'НОВО-НИКОЛАЕВКА', 'СТАРЫЕ АНЕНЫ', EV.an_rename, 'СЕЛО ПОСТАРШЕ');
        MAPFLY.badge(810, 1290, { icon: 'house', num: 'СТАРШЕ', sub: 'ТО ЖЕ ИМЯ — ДРУГОЕ СЕЛО', k: popK(t, EV.an_old, 0.3) * clamp((EV.an_1926 + 0.2 - t) / 0.3), s: 0.7 });
        if (t > EV.an_near) { const nk = popK(t, EV.an_near, 0.3); push(540, 1210, clamp(nk, 0, 1.1)); rect(-110, -34, 220, 68, { wash: AC.paper, washA: 1, w: 2.4, col: L }); txt('← РЯДОМ →', 0, 2, 34, { font: 'Osw', col: AC.ink }); pop(); }
        MAPFLY.calendar(540, 1400, '1926', popK(t, EV.an_1926, 0.35), undefined, 1, { sub: '1 ЯНВАРЯ', s: 0.85 });
        chessShield(540, 790, 0.45, t, { shine: 0.6 }); } }));
    lay(1, () => { castShadow(TP(t), 1740, 110, 260, 0.8, 0.3, '#2a140a'); cat(); });
    lay(0.72, () => { if (sk(t) < 1) { aneniDesk(t); heap(t); } else { rect(-200, 1830, 1480, 200, { wash: '#4a3a24', washA: 1, w: 3, col: L }); for (let q = 0; q < 5; q++) { push(120 + q * 210, 1880, 0.5); piece(['pawn', 'rook', 'knight', 'queen', 'king'][q], 0, 0, 1, q % 2 ? AC.blk : AC.gold); pop(); } } });
    scr(() => { if (sk(t) < 1) { glow(80, 260, 420, 'rgba(255,214,150,0.9)', 0.4); rays(60, 220, 0.95, 0.45, 1500, '#ffe0a8', 0.08, 5, t); lightPool(540, 1100, 600, 520, 'rgba(255,214,150,0.3)', 0.8); moodDark(540, 1100, 600, 1300, '#140a04', 0.4); lens(t); card(t);
        MAPFLY.badge(800, 1240, { icon: 'stone', num: 'ГЕРБ 2005', sub: 'ЗОЛОТЫЕ КЛЕТКИ — ПЕСЧИНКИ', k: popK(t, EV.an_sandE, 0.3) * clamp((EV.an_split - t) / 0.2), s: 0.8 }); } });
  };
  const TP = t => lerp(230, 600, sm(clamp((t - EV.an_split) / 0.8)));
  DIR.answer = {
    outfit: 'hoodieANN', light: { side: -1, rim: '#ffc890' }, grade: ['#5a3a1a', 0.05],
    act: () => [[S0.answer, 'suspicious'], [EV.an_q, 'smug'], [EV.an_lens, 'talk'], [EV.an_sand, 'awe'], [EV.an_split, 'talk'], [EV.an_old, 'sideeye'], [EV.an_rename, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: TP(t), y: 1740, s: 0.86, flip: t > EV.an_rename ? -1 : 1, walk: t > EV.an_split && t < EV.an_split + 0.8 ? t * 8 : 0, look: t < EV.an_split ? [0.7, -0.6] : [0.4, -0.5], point: (t > EV.an_q - 0.2 && t < EV.an_q + 0.4) || (t > EV.an_lens && t < EV.an_sand) || (t > EV.an_rename && t < S1.answer), hand: [200, -330] }),
    cam: () => [[S0.answer, 540, 980, 0.03], [EV.an_lens, 600, 1000, 0.1], [EV.an_sandE, 540, 1040, 0.06], [EV.an_split, 540, 960, 0], [S1.answer, 540, 960, 0.03]]
  };
  TRANS_IN.answer = { a: 0.15, b: 0.35, fx(k, t, A, B) {                    // рольставня магазина падает на кадр и тут же поднимается
    scr(() => { const down = k < 0.5, h = down ? sm(k * 2) * 1920 : (1 - sm((k - 0.5) * 2)) * 1920; ctx.drawImage(down ? A : B, 0, 0);
      rect(-10, -10, 1100, h + 10, { wash: '#a2a2aa', washA: 1, w: 3, col: AC.ink }); for (let y = 30; y < h; y += 46) { pencil([[0, y], [1080, y]], { w: 3, col: '#6a6a72', pass2: false }); pencil([[0, y + 6], [1080, y + 6]], { w: 1.4, col: '#d2d2da', pass2: false }); }
      rect(460, h - 40, 160, 26, { wash: '#4a4a52', washA: 1, w: 2, col: AC.ink }); }); } };
})();
