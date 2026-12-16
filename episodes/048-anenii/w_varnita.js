/* 048 — s2 «Почти четыре года он прожил в Варнице, в двадцати километрах отсюда.»
   Шведский лагерь у Днестра на закате (солнце справа низко, длинные тени влево, лучи сквозь пыль): ряды шатров, бараки, каменный дом короля
   с синей дверью, сине-жёлтые флаги, османские торговцы с телегой, повар у котла, бельё на верёвке, рыбаки на плоту, козы.
   «Почти четыре года» — Том отрывает листы календаря на столбе: 1709 → 1710 → 1711 → 1712 → 1713, листы летят по ветру.
   «Варнице,» — табличка ВАРНИЦА выскакивает на столбе. «двадцати километрах отсюда» — указатель «НОВЫЕ АНЕНЫ ≈ 20 КМ» разворачивается, Том
   показывает за кадр; щит-улика 2/7 «ЛАГЕРЬ ШВЕДОВ». Переход — шахматный конь прыгает буквой «Г» через кадр и открывает клетки новой эпохи. */
(() => {
  const L = AC.ink, s2 = LS('s2');
  EV.vr_cal = s2 + 0.1; EV.vr_name = WT('s2', 'Варнице,'); EV.vr_km = WT('s2', 'двадцати'); EV.vr_here = WT('s2', 'отсюда.');
  const YRS = ['1709', '1710', '1711', '1712', '1713'];

  function sky(t) { vgrad(-600, 1500, ['#6a7ab0', '#e8a070', '#ffd890'], 1); glow(980, 640, 260, 'rgba(255,230,150,1)', 0.9); ell(980, 640, 90, 90, { wash: '#fff0c0', washA: 1, line: false });
    for (let q = 0; q < 4; q++) { const cx = (q * 330 + t * 8) % 1500 - 200; blob([[cx - 120, 300 + q * 40], [cx - 40, 250 + q * 40], [cx + 60, 262 + q * 40], [cx + 140, 300 + q * 40], [cx + 30, 320 + q * 40]], { wash: '#f6c8a0', washA: 0.7, line: false }); } }
  function farBank(t) { blob([[-300, 900], [0, 820], [300, 850], [600, 800], [900, 840], [1300, 810], [1400, 960], [-300, 960]], { wash: '#8a8a6a', washA: 1, w: 1.6, col: '#4a4a3a' });
    for (let q = 0; q < 9; q++) poplar(-200 + q * 170, 900, 0.45 + (q % 3) * 0.08, t, 4850 + q);
    for (let q = 0; q < 6; q++) { const hx = -100 + q * 260; poly([[hx, 900], [hx, 872], [hx + 30, 852], [hx + 60, 872], [hx + 60, 900]], { wash: '#d8ccb4', washA: 1, w: 1.2, col: '#4a4a3a' }); } }
  function river(t) { rect(-400, 900, 1900, 120, { wash: '#6a90a8', washA: 1, line: false }); for (let q = 0; q < 14; q++) { const wx = (q * 140 + t * 30) % 1700 - 300; pencil([[wx, 930 + (q % 4) * 20], [wx + 60, 930 + (q % 4) * 20]], { w: 3, col: '#f6d8a0', a: 0.6, pass2: false }); }
    glow(960, 960, 200, 'rgba(255,220,150,1)', 0.35);
    push(260, 975, 0.5); poly([[-160, 0], [160, 0], [150, 24], [-150, 24]], { wash: '#8a5a2a', washA: 1, w: 2, col: L }); swede(-60, 0, 1, t, 4860, { armR: 'hold', prop: 'oar' }); swede(70, 0, 1, t, 4861, { armR: 'point', prop: undefined, flip: -1, face: 'smile' }); pencil([[110, -150], [200, -60]], { w: 3, col: '#4a2a10', pass2: false }); pop(); }
  function camp(t) {
    for (let x = -300; x < 1500; x += 26) poly([[x, 1010], [x, 930 + (x % 52 ? 6 : 0)], [x + 11, 918], [x + 22, 930], [x + 22, 1010]], { wash: '#8a6a3a', washA: 1, w: 1.2, col: '#3a2410' });
    for (let q = 0; q < 7; q++) tentS(-260 + q * 230, 1030, 0.42, t, { col: '#d8ccb0' });
    for (let q = 0; q < 6; q++) tentS(-150 + q * 230, 1080 + (q % 2) * 16, 0.55 + (q % 2) * 0.05, t, { col: q % 3 === 2 ? '#d8ccb0' : '#e8dcc0' });
    push(640, 1100, 0.9); rect(-200, -200, 400, 200, { wash: '#c8b8a0', washA: 1, w: 2.4, col: L }); poly([[-220, -200], [0, -300], [220, -200]], { wash: AC.roof, washA: 1, w: 2.4, col: L });
    for (let q = 0; q < 4; q++) { const sx = -180 + q * 110; rect(sx, -200 + (q % 2) * 40, 80, 40, { wash: '#b8a890', washA: 0.6, w: 1, col: '#6a5a4a' }); }
    rect(-30, -110, 60, 110, { wash: AC.swe, washA: 1, w: 2, col: L }); rect(140, -330, 34, 80, { wash: '#a89880', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 4; q++) { const ph = (t * 0.4 + q / 4) % 1; ell(157 + ph * 50, -340 - ph * 140, 16 + ph * 30, 12 + ph * 22, { wash: '#ece6dc', washA: 0.5 * (1 - ph), line: false }); }
    pencil([[-200, -20], [200, -20]], { w: 3, col: '#8a7a64', a: 0.7, pass2: false }); swede(-70, 0, 0.5, t, 4869, { armR: 'hold', prop: 'spear' }); swede(70, 0, 0.5, t, 4872, { armR: 'hold', prop: 'spear', flip: -1 }); [-130, 120].forEach(wx => { rect(wx - 22, -150, 44, 50, { wash: '#ffd88a', washA: 1, w: 1.6, col: L }); glow(wx, -125, 40, 'rgba(255,210,130,1)', 0.3); });
    pencil([[0, -300], [0, -400]], { w: 4, col: '#4a2a10', pass2: false }); const wv = Math.sin(t * 4) * 8; poly([[0, -400], [90, -388 + wv], [90, -344 + wv], [0, -356]], { wash: AC.swe, washA: 1, w: 1.6, col: L }); pencil([[0, -376], [90, -368 + wv]], { w: 10, col: AC.sweY, pass2: false }); pencil([[34, -400], [34, -356]], { w: 10, col: AC.sweY, pass2: false }); pop();
    rect(-200, 1000, 260, 110, { wash: '#9a7a4a', washA: 1, w: 2, col: L }); poly([[-214, 1000], [-70, 940], [74, 1000]], { wash: '#7a5a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) pencil([[-196 + q * 52, 1004], [-196 + q * 52, 1108]], { w: 1.4, col: '#5a3a14', a: 0.6, pass2: false });
  }
  function mid(t) {
    for (let q = 0; q < 3; q++) swede(60 + q * 90, 1260, 0.62, t, 4862 + q, { armR: 'hold', prop: 'stick', flip: -1, walk: t * 4 + q });
    cart(940, 1290, 0.42, t, { load: ['sack', 'hay', 'sack'], horse: true, hcol: '#5a3a2a', walk: 0, roll: 0, flip: -1 });
    turk(760, 1300, 0.62, t, 4865, { armR: 'point', prop: undefined, face: 'smile' }); turk(1090, 1300, 0.6, t, 4866, { armR: 'hold', prop: 'stick', flip: -1 });
    pencil([[350, 1150], [560, 1170]], { w: 2, col: '#4a3a2a', pass2: false }); [['#f2ece0', 380], [AC.swe, 430], ['#f2ece0', 480], [AC.sweY, 525]].forEach(([c, x]) => rect(x - 18, 1154 + (x - 350) * 0.1, 36, 50, { wash: c, washA: 1, w: 1.2, col: L }));
    human(330, 1300, 0.62, t, { body: '#e8dcc0', skin: '#ecc8a0', hat: 'bun', legs: '#6a4a3a', long: 1, armR: 'up', seed: 4867, face: 'calm' });
    push(-20, 1320, 0.7); pencil([[-60, 0], [0, -110], [60, 0]], { w: 5, col: '#3a2410', pass2: false }); ell(0, -50, 50, 40, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) { const ph = (t * 0.5 + q / 3) % 1; ell(Math.sin(t + q) * 10, -110 - ph * 140, 18 + ph * 30, 14 + ph * 24, { wash: '#e8e4dc', washA: 0.5 * (1 - ph), line: false }); }
    blob([[-40, 0], [-20, -30], [0, -10], [20, -36], [40, 0]], { wash: '#f08a2a', washA: 1, line: false }); glow(0, -10, 70, 'rgba(255,170,80,1)', 0.5); pop();
    swede(-130, 1320, 0.64, t, 4868, { armR: 'hold', prop: 'stick', face: 'smile', hat: 'cap' });
    push(560, 1330, 0.45); for (let q = 0; q < 2; q++) { const gx = q * 130; blob([[gx - 60, -40], [gx - 40, -80], [gx + 50, -80], [gx + 60, -40], [gx + 40, -20], [gx - 50, -20]], { wash: q ? '#f2ece0' : '#6a5a4a', washA: 1, w: 1.6, col: L }); ell(gx + 60, -90, 18, 14, { wash: q ? '#f2ece0' : '#6a5a4a', washA: 1, w: 1.4, col: L }); for (let l = 0; l < 4; l++) pencil([[gx - 40 + l * 26, -24], [gx - 40 + l * 26, 0]], { w: 3, col: L, pass2: false }); } pop();
  }
  function calPost(t) {                                                      // столб-календарь: Том отрывает листы
    pencil([[640, 1660], [640, 1050]], { w: 12, col: '#5a3a1a', pass2: false });
    const f = (t - EV.vr_cal) / 0.24, i = clamp(Math.floor(f), 0, YRS.length - 1), ph = clamp(f - Math.floor(f)), done = f >= YRS.length - 1;
    MAPFLY.calendar(640, 1120, YRS[i], popK(t, EV.vr_cal - 0.25), i > 0 && !done ? YRS[i - 1] : undefined, done ? 1 : ph, { sub: 'ВАРНИЦА', s: 0.95 });
    for (let q = 1; q < Math.min(i + 1, YRS.length); q++) { const tt = t - EV.vr_cal - q * 0.24, x = 640 - tt * 420 - q * 30, y = 1060 - tt * 260 + tt * tt * 180; if (tt > 0 && tt < 2.5) { push(x, y, 0.6, tt * 3 + q); rect(-60, -50, 120, 100, { wash: AC.paper, washA: 1, w: 2, col: L }); txt(YRS[q - 1], 0, 10, 40, { font: 'Osw', col: '#2a1810' }); pop(); } }
    const kn = popK(t, EV.vr_name, 0.35); if (kn > 0) { push(640, 1250, kn); rect(-130, -34, 260, 68, { wash: AC.swe, washA: 1, w: 2.4, col: L }); txt('ВАРНИЦА', 0, 2, 44, { font: 'Osw', col: AC.sweY }); pop(); }
    const ka = popK(t, EV.vr_km, 0.45); if (ka > 0) { push(640, 1350, 1, (1 - clamp(ka)) * -1.2); poly([[-40, -40], [200, -40], [250, 0], [200, 40], [-40, 40]], { wash: AC.paper, washA: 1, w: 2.6, col: L }); txt('НОВЫЕ АНЕНЫ', 90, -12, 30, { font: 'Osw', col: AC.ink }); txt('≈ 20 КМ', 90, 22, 30, { font: 'Osw', col: AC.otto }); pop(); }
  }
  function ground(t) { rect(-400, 1380, 1900, 700, { wash: '#a88a5a', washA: 1, line: false }); const r = rng(4870);
    for (let q = 0; q < 60; q++) { const gx = r() * 1400 - 150, gy = 1400 + r() * 500; pencil([[gx, gy], [gx + 4, gy - 16 - r() * 14]], { w: 2, col: q % 3 ? '#5a6a2a' : '#7a8a3a', pass2: false }); }
    for (let q = 0; q < 10; q++) ell(r() * 1200, 1450 + r() * 400, 14 + r() * 18, 5 + r() * 4, { wash: '#7a6a4a', washA: 0.6, line: false });
    pencil([[-100, 1700], [300, 1560], [700, 1520], [1200, 1480]], { w: 30, col: '#bea070', a: 0.6, pass2: false }); }
  function chessCamp(t) { push(890, 1720, 0.78); ell(0, -50, 80, 22, { wash: '#c8a040', washA: 1, w: 2, col: L }); rect(-80, -50, 160, 50, { wash: AC.swe, washA: 1, w: 2.2, col: L }); chessBoard(0, -62, 4, 30, { sk: 0.35 });
    piece('king', -16, -66, 0.18, AC.gold); piece('knight', 20, -66, 0.18, AC.blk); swede(-170, 0, 1, t, 4873, { armR: 'point', prop: undefined, face: 'smile' }); swede(170, 0, 1, t, 4874, { armR: 'hips', prop: undefined, flip: -1, face: 'sideeye', hat: 'cap' }); pop();
    push(980, 1580, 0.5); human(0, 0, 1, t, { body: '#7a3a2a', skin: '#ecc8a0', hat: 'cap', legs: '#3a3024', armR: 'hold', prop: 'stick', seed: 4875, face: 'calm', flip: -1 }); pop();
    push(180, 1640, 0.7); blob([[-60, 0], [-50, -40], [40, -50], [60, 0]], { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) ell(-40 + q * 20, -20 - (q % 2) * 16, 14, 8, { wash: '#8a5a2a', washA: 1, w: 1.2, col: L }); pop();
    push(470, 1780, 0.6); blob([[-60, 0], [-70, -60], [-20, -90], [50, -70], [70, 0]], { wash: '#8a5a2a', washA: 1, w: 2, col: L }); pencil([[-50, -50], [60, -40]], { w: 3, col: '#3a2410', pass2: false }); pop();
    push(760, 1880, 0.7); rect(-40, -60, 80, 60, { wash: '#7a7a7a', washA: 1, w: 2, col: L }); pencil([[-40, -60], [0, -100], [40, -60]], { w: 3, col: L, pass2: false }); pop(); }
  function front(t) { push(80, 1860, 1); rect(-70, -150, 140, 150, { wash: '#7a4a1a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 3; q++) pencil([[-70, -120 + q * 45], [70, -120 + q * 45]], { w: 5, col: '#3a2410', pass2: false }); pop();
    push(1000, 1880, 1); ell(0, -60, 90, 60, { wash: AC.swe, washA: 1, w: 2.6, col: L }); rect(-90, -120, 180, 30, { wash: AC.sweY, washA: 1, w: 2, col: L }); pencil([[-60, -150], [20, -210]], { w: 5, col: '#5a3a1a', pass2: false }); pencil([[60, -150], [-10, -210]], { w: 5, col: '#5a3a1a', pass2: false }); pop();
    for (let q = 0; q < 14; q++) { const gx = q * 90 - 60, sw = Math.sin(t * 2 + q) * 10; pencil([[gx, 1940], [gx + sw, 1780 + (q % 3) * 30]], { w: 6, col: '#4a5a2a', pass2: false }); } }

  WORLD.varnita = (t, u, cat) => {
    lay(40, () => sky(t));
    lay(14, () => farBank(t));
    lay(8, () => river(t));
    lay(4, () => camp(t));
    lay(2.2, () => mid(t));
    lay(1.6, () => rays(1100, 700, 3.4, 0.35, 1600, 'rgba(255,220,150,1)', 0.1, 6, t));
    lay(1, () => { ground(t); castShadow(330, 1720, 110, 330, -1.0, 0.32, '#2a1406'); calPost(t); chessCamp(t); cat(); });
    lay(1.3, () => motes(40, [0, 600, 1080, 1800], '#ffe0a8', t, 4871, { sp: 12, vx: -20, sz: 3, a: 0.5, wob: 20, add: true }));
    lay(0.75, () => front(t));
    scr(() => { moodDark(150, 1300, 300, 1200, '#2a1006', 0.35); shieldCheck(t, EV.vr_here - 0.3, 820, 830, 2, [['УЛИКА 2/7', AC.otto, 34], ['ЛАГЕРЬ ШВЕДОВ', AC.ink, 28]], { s: 0.45 }); });
  };
  DIR.varnita = {
    outfit: 'karolin', light: { side: 1, rim: '#ffd890' }, grade: ['#7a4a1a', 0.08],
    act: () => [[S0.varnita, 'sideeye'], [EV.vr_cal + 0.3, 'annoyed'], [EV.vr_name, 'smug'], [EV.vr_km, 'talk'], [EV.vr_here, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 330, y: 1720, s: 0.86, look: t < EV.vr_km ? [0.6, -0.3] : [0.7, 0], point: t > EV.vr_km, hand: t < EV.vr_km && t > EV.vr_cal - 0.2 ? [300, -500 + Math.sin(t * 25) * 10] : [250, -300] }),
    cam: () => [[S0.varnita, 540, 960, 0], [EV.vr_km, 560, 970, 0.03], [S1.varnita, 580, 975, 0.05]]
  };
  TRANS_IN.varnita = { a: 0.08, b: 0.4, fx(k, t, A, B) {                     // конь прыгает буквой «Г»: за ним клетки открывают новую эпоху
    scr(() => { ctx.drawImage(A, 0, 0); const C = 6, R = 10, cw = W / C, ch = H / R, e = sm(k);
      const px = e < 0.55 ? lerp(-150, 700, e / 0.55) : 700, py = e < 0.55 ? 1500 : lerp(1500, -300, (e - 0.55) / 0.45);
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const x0 = c * cw, y0 = r * ch, hit = (y0 + ch > 1300 && x0 < px) || (x0 + cw > 560 && y0 + ch > py) || e > 0.98; if (!hit) continue; const d = 0.12;
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, cw + 1, ch + 1); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore(); }
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const x0 = c * cw, y0 = r * ch; if ((y0 + ch > 1300 && x0 < px && x0 > px - cw * 1.2) || (x0 + cw > 560 && x0 < 900 && Math.abs(y0 - py) < ch)) { ctx.fillStyle = (r + c) % 2 ? AC.blk : AC.gold; ctx.globalAlpha = 0.5; ctx.fillRect(x0, y0, cw, ch); ctx.globalAlpha = 1; } }
      if (e < 1) piece('knight', px, py + 140, 3.2, AC.blk, { rot: e < 0.55 ? 0.1 : -0.3 }); }); } };
})();
