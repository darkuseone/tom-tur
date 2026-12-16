/* 048 — s3 «Потом турки пошли на штурм, а король, по легенде, доигрывал шахматы под пулями.» (1713, «калабалик»)
   Ночь, дом короля в Варнице изнутри. Главный свет — зарево и факелы за большим окном слева (оранжевый контровой), внутри — свечи на столе.
   «штурм,» — за окном поднимаются факелы и красные знамёна, стекло трескается, шведы у окна заряжают мушкеты, один тащит бочку к двери.
   «король,» — камера наезжает на стол: Карл в простом синем мундире за доской против офицера. «по легенде,» — свиток «ЛЕГЕНДА» разворачивается,
   края кадра уходят в сепию. «шахматы» — Карл двигает ферзя. «под пулями.» — пуля-штрих через окно сбивает коня с доски, конь кувыркается,
   Карл не моргнул, Том пригибается. Без крови и тел. Плашка «КАЛАБАЛИК — „НЕРАЗБЕРИХА“ ПО-ШВЕДСКИ», щит-улика 3/7. Переход — доску наклоняют. */
(() => {
  const L = AC.ink, s3 = LS('s3');
  EV.kb_storm = WT('s3', 'штурм,'); EV.kb_word = WT('s3', 'турки') + 0.2; EV.kb_king = WT('s3', 'король,'); EV.kb_legend = WT('s3', 'легенде,'); EV.kb_chess = WT('s3', 'шахматы'); EV.kb_bullet = WT('s3', 'пулями.') - 0.1;
  SHAKES.push([EV.kb_bullet + 0.08, 0.25, 10]);
  const sep = t => sm(clamp((t - EV.kb_legend) / 0.5));

  function outside(t) {                                                    // за окном: зарево, дым, силуэты с факелами
    vgrad(-400, 1600, ['#140a14', '#5a1a10', '#d8602a'], 1); const st = clamp((t - EV.kb_storm + 0.4) / 0.6);
    glow(300, 1150, 500, 'rgba(255,140,60,1)', 0.5 + st * 0.3);
    for (let q = 0; q < 5; q++) { const ph = (t * 0.25 + q / 5) % 1; ell(100 + q * 130 + ph * 40, 900 - ph * 400, 120 + ph * 100, 80 + ph * 60, { wash: '#3a2a2a', washA: 0.45 * (1 - ph), line: false }); }
    for (let q = 0; q < 9; q++) { const x = -40 + q * 75, y = 1260 + (q % 3) * 20 - st * 30, b = Math.sin(t * 5 + q) * 4;
      sil([[x - 26, y], [x - 22, y - 70], [x - 30, y - 110], [x - 12, y - 124], [x + 12, y - 124], [x + 30, y - 110], [x + 22, y - 70], [x + 26, y]], '#1a0a08', 1); ell(x, y - 140 + b, 16, 18, { wash: '#1a0a08', washA: 1, line: false }); ell(x, y - 156 + b, 22, 14, { wash: '#2a1410', washA: 1, line: false });
      if (q % 2) { pencil([[x + 20, y - 100], [x + 40, y - 190 + b]], { w: 4, col: '#2a1408', pass2: false }); glow(x + 40, y - 200 + b, 40, 'rgba(255,170,70,1)', 0.8 * (0.4 + st * 0.6)); blob([[x + 30, y - 200 + b], [x + 40, y - 236 + b], [x + 50, y - 200 + b]], { wash: '#ffb040', washA: 1, line: false }); } }
    for (let q = 0; q < 3; q++) { const x = 60 + q * 220; pencil([[x, 1250], [x, 980]], { w: 4, col: '#1a0a08', pass2: false }); poly([[x, 980], [x + 70, 990 + Math.sin(t * 4 + q) * 6], [x + 70, 1030], [x, 1030]], { wash: '#8a1a14', washA: st, w: 1.4, col: '#1a0a08' }); }
  }
  function room(t) {                                                        // стены, окно, полки, карта, флаг, часы, оружие на стене
    rect(-300, 300, 1700, 1500, { wash: '#4a3020', washA: 1, line: false }); for (let q = 0; q < 12; q++) pencil([[-300 + q * 150, 300], [-300 + q * 150, 1500]], { w: 3, col: '#2a1a0e', a: 0.6, pass2: false });
    rect(-300, 640, 1700, 22, { wash: '#6a4428', washA: 1, w: 2, col: L });
    ctx.save(); ctx.beginPath(); ctx.rect(20, 700, 520, 600); ctx.clip(); outside(t); ctx.restore();
    rect(20, 700, 520, 600, { wash: 'rgba(0,0,0,0)', washA: 0, w: 18, col: '#3a2414' }); pencil([[280, 700], [280, 1300]], { w: 12, col: '#3a2414', pass2: false }); pencil([[20, 1000], [540, 1000]], { w: 12, col: '#3a2414', pass2: false });
    if (t > EV.kb_storm) { const r = rng(4880); for (let q = 0; q < 7; q++) { const a = r() * 6.28, l = 60 + r() * 120; pencil([[150, 860], [150 + Math.cos(a) * l * 0.5 + (r() - 0.5) * 20, 860 + Math.sin(a) * l * 0.5], [150 + Math.cos(a) * l, 860 + Math.sin(a) * l]], { w: 2, col: '#f6e6d0', a: 0.8, pass2: false }); } }
    if (t > EV.kb_bullet) { const r = rng(4881); for (let q = 0; q < 6; q++) { const a = r() * 6.28, l = 50 + r() * 90; pencil([[420, 1120], [420 + Math.cos(a) * l, 1120 + Math.sin(a) * l]], { w: 2, col: '#f6e6d0', a: 0.8, pass2: false }); } }
    for (let q = 0; q < 3; q++) { rect(640, 760 + q * 90, 300, 12, { wash: '#6a4428', washA: 1, w: 1.6, col: L }); for (let b = 0; b < 9; b++) rect(650 + b * 31, 700 + q * 90, 24, 58 - (b % 3) * 8, { wash: ['#7a2a1a', '#2a4a6a', '#5a5a2a', '#8a6a3a'][(b + q) % 4], washA: 1, w: 1, col: L }); }
    push(1000, 860, 1, 0.04); rect(-80, -110, 160, 120, { wash: '#e8d8b0', washA: 1, w: 2, col: L }); pencil([[-60, -60], [-20, -90], [30, -40], [60, -70]], { w: 2, col: '#3a6a9a', pass2: false }); ell(10, -40, 8, 8, { wash: AC.otto, washA: 1, line: false }); pop();
    push(1060, 1060, 1); pencil([[0, -80], [0, 120]], { w: 4, col: '#4a2a10', pass2: false }); poly([[0, -80], [110, -70], [110, 40], [0, 30]], { wash: AC.swe, washA: 1, w: 2, col: L }); pencil([[0, -20], [110, -14]], { w: 14, col: AC.sweY, pass2: false }); pencil([[40, -78], [40, 34]], { w: 14, col: AC.sweY, pass2: false }); pop();
    push(800, 1110, 1); rect(-40, -100, 80, 180, { wash: '#5a2a10', washA: 1, w: 2, col: L }); ell(0, -50, 30, 30, { wash: AC.paper, washA: 1, w: 1.6, col: L }); pencil([[0, -50], [0, -72]], { w: 3, col: L, pass2: false }); pencil([[0, -50], [Math.sin(t * 3) * 18, -50 + Math.cos(t * 3) * 18]], { w: 2, col: L, pass2: false }); pop();
    pencil([[620, 1250], [760, 1180]], { w: 6, col: '#8a8a9a', pass2: false }); pencil([[760, 1250], [620, 1180]], { w: 6, col: '#8a8a9a', pass2: false }); ell(690, 1215, 26, 26, { wash: AC.goldD, washA: 1, w: 2, col: L });
  }
  function people(t) {
    const st = clamp((t - EV.kb_storm) / 0.4);
    swede(110, 1500, 0.95, t, 4882, { armR: 'hold', prop: 'stick', face: 'calm', flip: 1 }); swede(340, 1500, 0.92, t, 4883, { armR: 'up', prop: 'stick', face: 'shock' });
    push(900, 1500, 0.95); human(0, 0, 1, t, { body: AC.swe, skin: '#ecc8a0', hat: 'cap', legs: '#d8b830', armR: 'hold', seed: 4884, face: 'shock', flip: -1, walk: t * 6 }); push(-90, -120, 1); ell(0, 0, 50, 64, { wash: '#7a4a1a', washA: 1, w: 2, col: L }); pencil([[-46, -30], [46, -30]], { w: 3, col: '#3a2410', pass2: false }); pencil([[-46, 30], [46, 30]], { w: 3, col: '#3a2410', pass2: false }); pop(); pop();
    human(1040, 1500, 0.9, t, { body: '#e8dcc0', skin: '#ecc8a0', hat: 'bun', legs: '#4a3a2a', long: 1, armR: 'hold', prop: 'candle', seed: 4885, face: 'shock', flip: -1 });
    if (t > EV.kb_bullet - 0.05 && t < EV.kb_bullet + 0.25) { const f = clamp((t - EV.kb_bullet + 0.05) / 0.12); pencil([[420, 1120], [lerp(420, 690, f), lerp(1120, 1320, f)]], { w: 5, col: '#fff2c0', pass2: false }); glow(lerp(420, 690, f), lerp(1120, 1320, f), 40, 'rgba(255,240,180,1)', 0.8); }
  }
  function tableScene(t) {
    push(640, 1580, 1.38); rect(-210, -150, 420, 26, { wash: '#6a3a1a', washA: 1, w: 2.4, col: L }); pencil([[-180, -124], [-180, 0]], { w: 10, col: '#3a2410', pass2: false }); pencil([[180, -124], [180, 0]], { w: 10, col: '#3a2410', pass2: false });
    human(-150, -10, 0.92, t, { body: AC.swe, skin: '#ecc8a0', legs: '#d8b830', armR: t > EV.kb_chess && t < EV.kb_chess + 0.7 ? 'point' : 'down', seed: 4886, face: 'calm' });
    human(160, -10, 0.88, t, { body: '#5a6a8a', skin: '#ecc8a0', hat: 'tricorn', legs: '#3a3a4a', armR: 'hips', seed: 4887, face: t > EV.kb_bullet ? 'shock' : 'calm', flip: -1, beard: 1 });
    chessBoard(0, -170, 6, 34, { sk: 0.38 }); const qx = t < EV.kb_chess ? -40 : lerp(-40, 30, sm(clamp((t - EV.kb_chess) / 0.5)));
    piece('queen', qx, -178, 0.2, AC.gold); piece('king', -70, -190, 0.2, AC.gold); piece('pawn', 60, -170, 0.16, AC.blk); piece('rook', 90, -190, 0.18, AC.blk);
    const fb = clamp((t - EV.kb_bullet - 0.08) / 1.2); if (fb <= 0) piece('knight', 40, -186, 0.2, AC.blk); else piece('knight', 40 + fb * 260, -186 - Math.sin(fb * Math.PI) * 220 + fb * 180, 0.2 + fb * 0.1, AC.blk, { rot: fb * 9 });
    [-190, 190].forEach(cx => { rect(cx - 8, -210, 16, 50, { wash: '#f6f0e0', washA: 1, w: 1.4, col: L }); const fl = Math.sin(t * 13 + cx) * 3; blob([[cx - 7, -210], [cx + fl, -240], [cx + 7, -210]], { wash: '#ffd060', washA: 1, line: false }); glow(cx, -224, 90, 'rgba(255,200,110,1)', 0.6); });
    pop();
  }
  function floor(t) { rect(-300, 1480, 1700, 600, { wash: '#5a3a20', washA: 1, line: false }); for (let q = 0; q < 9; q++) pencil([[-300, 1500 + q * 50], [1400, 1500 + q * 50]], { w: 2, col: '#2a1a0e', a: 0.6, pass2: false });
    push(560, 1640, 1); ell(0, 0, 420, 90, { wash: '#7a2a2a', washA: 1, w: 2.4, col: L }); ell(0, 0, 340, 66, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: AC.sweY }); for (let q = 0; q < 6; q++) ell(-250 + q * 100, 0, 20, 12, { wash: AC.sweY, washA: 0.8, line: false }); pop(); }
  function front(t) { push(100, 1860, 1, 0.3); rect(-90, -100, 180, 80, { wash: '#7a4a1a', washA: 1, w: 2.4, col: L }); pencil([[-70, -20], [-80, 60]], { w: 10, col: '#4a2a10', pass2: false }); pencil([[70, -20], [80, 60]], { w: 10, col: '#4a2a10', pass2: false }); pop();
    const r = rng(4888); for (let q = 0; q < 7; q++) { push(300 + q * 110, 1880 + r() * 40, 1, (r() - 0.5) * 1.2); rect(-40, -26, 80, 52, { wash: AC.paper, washA: 1, w: 1.4, col: L }); for (let l = 0; l < 3; l++) pencil([[-30, -12 + l * 12], [30, -12 + l * 12]], { w: 1, col: L, a: 0.5, pass2: false }); pop(); }
    push(980, 1900, 1); ell(0, -60, 70, 90, { wash: '#6a3a1a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 3; q++) pencil([[-68, -110 + q * 50], [68, -110 + q * 50]], { w: 5, col: '#3a2410', pass2: false }); pop(); }
  function legend(t) { const k = popK(t, EV.kb_legend, 0.4); if (k <= 0) return; const s = sep(t);
    ctx.save(); const g = ctx.createRadialGradient(540, 1000, 500, 540, 1000, 1150); g.addColorStop(0, 'rgba(120,80,30,0)'); g.addColorStop(1, 'rgba(120,80,30,0.65)'); ctx.globalAlpha = s; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    push(300, 780, clamp(k, 0, 1.2), -0.05); rect(-170, -44, 340, 88, { wash: '#efdcae', washA: 1, w: 2.6, col: L }); ell(-170, 0, 18, 44, { wash: '#d8c08a', washA: 1, w: 2, col: L }); ell(170, 0, 18, 44, { wash: '#d8c08a', washA: 1, w: 2, col: L }); txt('ЛЕГЕНДА', 0, 4, 56, { font: 'Osw', col: '#6a3a10' }); pop(); }

  WORLD.kalabalik = (t, u, cat) => {
    lay(6, () => room(t));
    lay(4, () => rays(280, 900, 0.5, 0.4, 1400, 'rgba(255,150,70,1)', 0.12, 6, t));
    lay(3, () => people(t));
    lay(2, () => motes(36, [0, 600, 1080, 1700], '#ffb060', t, 4889, { sp: -30, vx: 40, sz: 4, a: 0.7, wob: 30, add: true }));
    lay(1.8, () => floor(t));
    lay(1.5, () => tableScene(t));
    lay(1, () => { castShadow(170, 1680, 90, 240, 0.8, 0.35, '#0a0404'); cat(); });
    lay(0.75, () => front(t));
    scr(() => { moodDark(540, 1000, 600, 1300, '#0a0404', 0.4); haze('#3a2a2a', 0.08); legend(t);
      MAPFLY.badge(600, 800, { icon: 'people', num: 'КАЛАБАЛИК', sub: '«НЕРАЗБЕРИХА» ПО-ШВЕДСКИ', k: popK(t, EV.kb_word, 0.4) * clamp((EV.kb_legend - t) / 0.3 + 1), s: 0.95 });
      shieldCheck(t, EV.kb_bullet + 0.35, 830, 880, 3, [['УЛИКА 3/7', AC.otto, 34], ['ШАХМАТЫ? ЛЕГЕНДА', AC.ink, 26]], { s: 0.42 }); });
  };
  DIR.kalabalik = {
    outfit: 'karolin', light: { side: -1, rim: '#ff9a50' }, grade: ['#5a2010', 0.1],
    act: () => [[S0.kalabalik, 'scared'], [EV.kb_storm, 'shock'], [EV.kb_king, 'awe'], [EV.kb_legend, 'sideeye'], [EV.kb_bullet, 'scared'], [EV.kb_bullet + 0.5, 'smug']],
    pose: (t, u, b) => { const duck = clamp((t - EV.kb_bullet) / 0.15) * clamp((EV.kb_bullet + 0.6 - t) / 0.2); return Object.assign(b, { x: 190, y: 1680 + duck * 30, s: 0.7 - duck * 0.03, look: [0.7, -0.3], point: t > EV.kb_king && t < EV.kb_bullet, hand: [230, -330] }); },
    cam: () => [[S0.kalabalik, 540, 960, 0], [EV.kb_king, 540, 960, 0.02], [EV.kb_chess, 600, 1200, 0.05], [S1.kalabalik, 610, 1210, 0.07]]
  };
  TRANS_IN.kalabalik = { a: 0.08, b: 0.36, fx(k, t, A, B) {                // доску наклоняют: старая эпоха съезжает вниз-вправо, фигуры сыплются
    scr(() => { const e = sm(k); ctx.drawImage(B, 0, 0); ctx.save(); ctx.translate(0, 1920); ctx.rotate(e * 0.55); ctx.translate(e * 500, e * 900); ctx.globalAlpha = 1 - clamp((e - 0.7) / 0.3); ctx.drawImage(A, 0, -1920); ctx.restore();
      ['pawn', 'knight', 'rook', 'king', 'pawn'].forEach((kd, i) => { const f = clamp(e * 1.3 - i * 0.06); if (f > 0 && f < 1) piece(kd, 200 + i * 170 + f * 300, 600 + i * 120 + f * f * 1400, 0.9, i % 2 ? AC.gold : AC.blk, { rot: f * 4 + i }); }); }); } };
})();
