/* L01 — XIX век на месте событий (часть 1): Москва 1812, декабристы, Аляска, Севастополь.
   moscow: холм над горящей Москвой, Наполеон со штабом, французские палатки и пушки; «горит» — пламя по всему городу; «пепелище» — пепел + первый снег.
   decemb: 0 — Париж 1814, салют, «на вершине славы»; 1 — Сенатская площадь 1825: каре, офицеры рвут «ПРИСЯГУ», Медный всадник, Исаакий в лесах;
     2 — пушки, дым, часы «один день»; 3 — пустая площадь в сумерках, трещина 4; 4 — сепия-спойлер: очередь за хлебом 1917.
   alaska: Ситка 1867: замок Баранова на скале, собор, корабли, смена флагов; чек $7 200 000, «≈2 ¢ за акр»; Том у дивана «НЕ ПРОДАЁТСЯ», вопрос зрителю.
   sevast: бастион с турами и пушками, затопленные корабли в бухте (мачты из воды), 349 дней осады; Парижский мир — «флот ✗». */
(() => {
  const L = L1.ink;
  const cut = (t, tc) => { const a = 1 - Math.abs(t - tc) / 0.14; if (a > 0) scr(() => { ctx.save(); ctx.globalAlpha = a * 0.75; ctx.fillStyle = '#fff6e4'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
  const fra = (x, y, s, t, o = {}) => human(x, y, s, t, Object.assign({ body: '#2a3a8a', bodyD: '#121a4a', trim: '#e8e0d0', skin: '#e4bc98', hat: 'cap', hatCol: '#1a1a1a', legs: '#f2ece0', boots: '#1a1a1a' }, o));
  const rus = (x, y, s, t, o = {}) => human(x, y, s, t, Object.assign({ body: '#2a4a32', bodyD: '#12261a', trim: '#d8a838', skin: '#e4bc98', hat: 'cap', hatCol: '#1a1a1a', legs: '#f2ece0', boots: '#1a1a1a' }, o));
  function flames(x, y, w, h, t, k = 0, a = 1) { for (let q = 0; q < 5; q++) { const f = flick(t, k + q), xx = x + (q - 2) * w / 5; blob([[xx - w / 6, y], [xx, y - h * f * (0.7 + (q % 2) * 0.4)], [xx + w / 6, y]], { wash: q % 2 ? '#ffd060' : '#ff7a20', washA: a, line: false }); } }
  function cannon(x, y, s, t, fire = -1, fl = 1) { push(x, y, s, 0, fl); for (const d of [-1, 1]) { ell(d * 10, -40, 40, 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 9, col: '#4a3018' }); } rect(-70, -70, 120, 20, { wash: '#6a4a24', washA: 1, w: 2, col: L });
    push(-10, -80, 1, -0.18); rect(0, -16, 170, 32, { wash: '#3a3a40', washA: 1, w: 2.4, col: '#0a0a0a' }); ell(170, 0, 8, 16, { wash: '#0a0a0a', washA: 1, line: false }); pop();
    if (fire >= 0 && t > fire && t < fire + 1.6) { const f = (t - fire) / 1.6; if (f < 0.12) glow(190, -110, 160, 'rgba(255,220,140,1)', 1 - f / 0.12); for (let q = 0; q < 4; q++) ell(200 + f * (160 + q * 40), -110 - f * 60 * q, 50 + f * 120, 34 + f * 70, { wash: '#d8d4cc', washA: 0.7 * (1 - f), line: false }); } pop(); }

  // ================= moscow
  EV.ms_nap = wtk('d3', 'Наполеон'); EV.ms_mos = wtk('d3', 'Москве'); EV.ms_fire = wtk('d3', 'горит.'); EV.ms_ash = wtk('d3', 'пепелище');
  WORLD.moscow = (t, u, cat) => { const fire = clamp((t - EV.ms_fire + 0.4) / 0.8), snow = clamp((t - EV.ms_ash) / 0.6);
    lay(8, () => { vgrad(-400, 1300, [lerpC('#7a8aa8', '#3a1a1a', fire), lerpC('#c8b8a8', '#a8401a', fire), lerpC('#e8d8b8', '#ff9a40', fire)]); for (let q = 0; q < 6; q++) { const ph = (t * 0.05 + q / 6) % 1; ell(200 + q * 330, 300 - ph * 200, 300, 90, { wash: '#2a1a14', washA: 0.5 * fire, line: false }); } });
    lay(4.5, () => { push(1000, 700, 1); rect(-700, -70, 1400, 70, { wash: '#a8403a', washA: 1, w: 2, col: '#3a1010' }); for (let x = -700; x < 700; x += 40) rect(x, -86, 24, 16, { wash: '#a8403a', washA: 1, w: 1.2, col: '#3a1010' });
        rect(-40, -380, 80, 310, { wash: '#f2ece0', washA: 1, w: 2, col: '#4a3a2a' }); rect(-30, -460, 60, 80, { wash: '#f2ece0', washA: 1, w: 2, col: '#4a3a2a' }); ell(0, -490, 34, 40, { wash: '#d8a838', washA: 1, w: 2, col: '#5a3a08' }); pencil([[0, -530], [0, -580]], { w: 4, col: '#d8a838', pass2: false });
        for (const [x, s] of [[-240, 1], [200, 0.9], [360, 0.8], [-420, 0.8]]) { push(x, -70, s); rect(-70, -140, 140, 140, { wash: '#f2ece0', washA: 1, w: 2, col: '#4a3a2a' }); ell(0, -170, 46, 54, { wash: '#d8a838', washA: 1, w: 2, col: '#5a3a08' }); for (const d of [-1, 1]) ell(d * 50, -140, 20, 26, { wash: '#d8a838', washA: 1, w: 1.6, col: '#5a3a08' }); pop(); } pop();
      for (let q = 0; q < 16; q++) { const x = -300 + q * 170; rect(x - 60, 640, 120, 70, { wash: '#7a5a3a', washA: 1, w: 1.6, col: L }); poly([[x - 70, 640], [x, 590], [x + 70, 640]], { wash: '#5a4a3a', washA: 1, w: 1.6, col: L }); if (fire > 0) flames(x, 640, 150, 140, t, q, fire); }
      glow(1000, 600, 900, 'rgba(255,110,40,1)', 0.6 * fire); vgrad(700, 840, ['#5a4a3a', '#3a2a20']); });
    lay(2.6, () => { for (let q = 0; q < 6; q++) { push(-100 + q * 220, 830, 0.8); poly([[-90, 0], [0, -120], [90, 0]], { wash: '#e8e0d0', washA: 1, w: 2, col: L }); pencil([[0, -120], [0, -150]], { w: 3, col: L, pass2: false }); pop(); }
      for (let q = 0; q < 10; q++) fra(900 + q * 130, 850, 0.6, t, { seed: 7800 + q, armR: q % 3 ? 'hold' : 'point', prop: q % 3 ? 'musket' : undefined, face: fire > 0.5 ? 'shock' : 'calm', flip: -1 }); cannon(400, 850, 0.7, t); });
    lay(1.9, () => { vgrad(860, 1300, [lerpC('#6a7a4a', '#4a3a24', fire), '#2a2014']); for (let q = 0; q < 50; q++) pencil([[(q * 97) % 2400 - 200, 900 + (q * 37) % 300], [(q * 97) % 2400 - 194, 880 + (q * 37) % 300]], { w: 3, col: '#5a5a2a', pass2: false }); lightPool(900, 980, 800, 90, 'rgba(255,120,50,1)', 0.35 * fire); });
    lay(1.45, () => { human(780, 985, 1.0, t, { body: '#6a6a70', bodyD: '#3a3a40', trim: '#e8e0d0', skin: '#ecc8a0', hat: 'tricorn', hatCol: '#1a1a1a', legs: '#f2ece0', boots: '#1a1a1a', armR: t > EV.ms_mos ? 'point' : 'hold', seed: 7820, face: fire > 0.3 ? 'shock' : 'smile', look: -0.3, flip: -1 });
      fra(600, 990, 1.0, t, { body: '#2a3a8a', trim: '#d8a838', hat: 'tricorn', seed: 7821, armR: 'hold', prop: 'scroll', face: 'calm', flip: -1 }); fra(960, 990, 1.0, t, { body: '#3a2a6a', trim: '#d8a838', hat: 'tricorn', seed: 7822, armR: 'hold', face: fire > 0.5 ? 'shock' : 'calm', flip: -1 });
      push(340, 990, 1); human(10, -105, 0.8, t, { body: '#2a3a8a', trim: '#e8e0d0', skin: '#e4bc98', hat: 'cap', hatCol: '#1a1a1a', legs: '#f2ece0', armR: 'hold', seed: 7823, face: 'calm' }); horse(0, 0, 1, t, { walk: 0, col: '#3a2a1a' }); pop(); });
    lay(1.6, () => { motes(50, [0, 0, W, 1080], fire > 0.3 && snow < 0.5 ? '#ff9a50' : '#f2f2f2', t, 7830, { sp: snow > 0 ? 40 : -30, vx: 12, sz: 2.6, a: 0.6 * Math.max(fire, snow), add: snow < 0.5 }); for (let q = 0; q < 4; q++) { const ph = (t * 0.15 + q / 4) % 1; ell(400 + q * 400, 700 - ph * 500, 300 + ph * 200, 80 + ph * 60, { wash: '#3a2a24', washA: 0.25 * fire * (1 - ph), line: false }); } });
    lay(1, () => { castShadow(1500, 1000, 110, 260, -2.5, 0.3, '#1a0a04'); cat(); });
    lay(0.72, () => { push(1880, 1100, 1); cannon(0, 0, 1.3, t, -1, -1); pop(); for (let q = 0; q < 5; q++) ell(1700 + q * 40, 1090, 22, 22, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); push(-60, 1100, 1); rect(0, -150, 200, 150, { wash: '#6a4a2a', washA: 1, w: 3, col: L }); pop(); });
    scr(() => { moodDark(W * 0.5, H * 0.6, 500, 1300, '#100404', 0.35); if (t > EV.ms_mos) plaque(520, 270, 520, 120, 'МОСКВА · СЕНТЯБРЬ 1812', t > EV.ms_ash ? 'ЗИМОВАТЬ НЕГДЕ' : 'ГОРОД ПУСТ', { k: popK(t, EV.ms_mos, 0.35), band: '#7a1a1a', size: 42, subSize: 24 });
      if (t > EV.ms_fire) bigT('ПОЖАР', 1000, 460, 90, '#ffcf60', { k: popK(t, EV.ms_fire, 0.3), rot: -0.05 }); });
  };
  DIR.moscow = { outfit: 'hussar', light: { side: -1, rim: '#ff9a50' }, grade: ['#5a2a1a', 0.1],
    act: () => [[S0.moscow, 'suspicious'], [EV.ms_fire, 'shock'], [EV.ms_ash, 'cold']],
    pose: (t, u, b) => Object.assign(b, { x: 1500, y: 1000, s: 0.95, flip: true, look: [0.7, -0.2], hand: t > EV.ms_fire + 0.3 ? [100, -300] : undefined, squash: t > EV.ms_fire + 0.4 && t < EV.ms_fire + 0.7 ? 0.25 : b.squash }),
    cam: () => [[S0.moscow, 860, 540, 0.04], [EV.ms_fire - 0.2, 980, 500, 0.1], [EV.ms_fire + 0.2, 1000, 470, 0.18, 'x'], [S1.moscow, 1180, 520, 0.16]] };
  TRANS_IN.moscow = TR.dive(1000, 600, '255,190,120');

  // ================= decemb
  EV.dc_glory = wtk('d5', 'славы.'); EV.dc_13 = wtk('d5', 'тринадцать'); EV.dc_sq = wtk('d5', 'Сенатскую'); EV.dc_refuse = wtk('d5', 'отказываются'); EV.dc_tsar = wtk('d5', 'царю.');
  EV.dc_crush = wtk('d6', 'подавлено'); EV.dc_day = wtk('d6', 'день.'); EV.dc_crack = wtk('d7', 'Трещина'); EV.dc_war = wtk('d7', 'воевал'); EV.dc_spoil = wtk('d8', 'спойлер:'); EV.dc_bread = wtk('d8', 'хлебом.'); EV.dc_100 = wtk('d8', 'сто');
  EV.dc_fire = [0, 0.7, 1.5].map(d => EV.dc_crush + 0.1 + d);
  const dcShot = t => t < EV.dc_13 - 0.05 ? 0 : t < EV.dc_crush - 0.05 ? 1 : t < EV.dc_crack - 0.05 ? 2 : t < EV.dc_spoil - 0.05 ? 3 : 4;
  function paris(t) {
    lay(8, () => { vgrad(-400, 1300, ['#2a3a6a', '#7a6aa8', '#e8b890']); for (let q = 0; q < 6; q++) { const ph = ((t - S0.decemb) * 0.7 + q / 6) % 1, x = 300 + q * 270, y = 320 - ph * 120; for (let r = 0; r < 14; r++) { const a = r / 14 * 6.283; ell(x + Math.cos(a) * ph * 160, y + Math.sin(a) * ph * 160 + ph * ph * 60, 6, 6, { wash: ['#ffd060', '#ff6a5a', '#9ae0ff'][q % 3], washA: 1 - ph, line: false }); } glow(x, y, 180 * ph, 'rgba(255,220,150,1)', 0.4 * (1 - ph)); } });
    lay(4.5, () => { sil([[-500, 760], [-500, 600], [600, 600], [600, 380], [700, 380], [700, 600], [760, 600], [760, 380], [860, 380], [860, 600], [2500, 600], [2500, 760]], '#3a3050', 1); windows(-480, 620, 2900, 100, 30, 1, 7850, 0.5, '#ffd890', '#ffe8b0', 0.7); vgrad(700, 840, ['#4a5a8a', '#3a4a6a']); });
    lay(2.4, () => { for (let r = 0; r < 2; r++) for (let q = 0; q < 14; q++) rus(-150 + q * 175 + r * 80, 860 + r * 20, 0.6, t, { seed: 7860 + q + r * 20, armR: q % 2 ? 'up' : 'hold', prop: q % 2 ? undefined : 'musket', face: 'grin' }); });
    lay(1.9, () => { vgrad(880, 1300, ['#8a8070', '#5a5040']); });
    lay(1.45, () => { push(760, 985, 1.2); human(10, -105, 0.78, t, { body: '#1a3a2a', trim: '#d8a838', skin: '#ecc8a0', hat: 'brim', hatCol: '#1a1a1a', legs: '#f2ece0', armR: 'wave', seed: 7870, face: 'smile' }); horse(0, 0, 1, t, { walk: 0, col: '#f2ece0' }); pop();
      for (let q = 0; q < 3; q++) rus(300 + q * 180, 990, 1.0, t, { body: '#3a2a6a', trim: '#d8a838', hat: 'fur', hatCol: '#1a1a1a', seed: 7871 + q, armR: 'up', prop: 'spear', face: 'grin' }); });
    lay(1.6, () => { motes(30, [0, 100, W, 800], '#ffe8a0', t, 7880, { sp: -10, vx: 5, sz: 2.6, a: 0.6, add: true }); });
    lay(0.72, () => { push(1880, 1100, 1); rect(-30, -420, 60, 420, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); ell(0, -440, 60, 40, { wash: '#ffe8a0', washA: 0.9, w: 3, col: '#1a1a1a' }); pop(); });
  }
  function senate(t, sh) { const night = sh >= 2 ? clamp((t - EV.dc_crush) / 2.5) : 0, gone = sh >= 2 ? clamp((t - EV.dc_crush - 0.6) / 1.6) : 0;
    lay(8, () => { vgrad(-400, 1300, [lerpC('#a8b4c8', '#2a2a44', night), lerpC('#d8d0d0', '#5a4a6a', night), lerpC('#f2e8e0', '#a86a6a', night)]); });
    lay(4.5, () => { rect(-500, 420, 1200, 400, { wash: '#e8c870', washA: 1, w: 2.4, col: '#4a3a1a' }); for (let x = -480; x < 700; x += 90) { rect(x, 440, 20, 380, { wash: '#f6f2ea', washA: 1, w: 1.4, col: '#4a3a1a' }); rect(x + 34, 480, 36, 80, { wash: '#4a5a6a', washA: 1, w: 1.6, col: '#f6f2ea' }); rect(x + 34, 620, 36, 80, { wash: '#4a5a6a', washA: 1, w: 1.6, col: '#f6f2ea' }); }
      rect(-200, 330, 300, 90, { wash: '#f6f2ea', washA: 1, w: 2, col: '#4a3a1a' }); poly([[-60, 330], [-50, 150], [-40, 330]], { wash: '#d8a838', washA: 1, w: 1.6, col: '#5a3a08' }); pencil([[-50, 150], [-50, 60]], { w: 4, col: '#d8a838', pass2: false });
      push(1500, 820, 1); rect(-260, -340, 520, 340, { wash: '#b8a888', washA: 1, w: 2.4, col: '#3a3a2a' }); ell(0, -380, 160, 80, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#5a4a2a' });
        for (let x = -280; x <= 280; x += 56) pencil([[x, 0], [x, -480]], { w: 4, col: '#6a4a24', pass2: false }); for (let y = -60; y > -480; y -= 70) pencil([[-290, y], [290, y]], { w: 4, col: '#6a4a24', pass2: false }); for (let q = 0; q < 3; q++) pencil([[-280 + q * 180, -60], [-180 + q * 180, -400]], { w: 3, col: '#6a4a24', a: 0.7, pass2: false }); pop();
      txt('ИСААКИЙ — СТРОЙКА', 1500, 300, 20, { font: 'Osw', col: '#3a2a1a', a: 0.7 }); vgrad(800, 900, ['#d8dce4', '#c0c8d4']); });
    lay(2.8, () => { push(240, 860, 1); blob([[-220, 0], [-200, -120], [-60, -170], [120, -150], [240, -60], [230, 0]], { wash: '#6a6a60', washA: 1, w: 2.4, col: '#2a2a24' });
      blob([[-120, -160], [-60, -260], [40, -300], [110, -250], [60, -190], [-40, -170]], { wash: '#3a5a4a', washA: 1, w: 2.4, col: '#0a1a14' }); pencil([[60, -280], [110, -380]], { w: 14, col: '#3a5a4a', pass2: false }); pencil([[20, -280], [50, -360]], { w: 12, col: '#3a5a4a', pass2: false });
      ell(-10, -330, 30, 34, { wash: '#3a5a4a', washA: 1, w: 2, col: '#0a1a14' }); ell(-6, -380, 16, 18, { wash: '#3a5a4a', washA: 1, w: 2, col: '#0a1a14' }); pencil([[0, -350], [90, -400]], { w: 8, col: '#3a5a4a', pass2: false }); line([[-110, -200], [-170, -150], [-160, -90]], { w: 10, col: '#3a5a4a', pass2: false }); pop(); });
    lay(2.2, () => { ctx.save(); if (gone < 1) for (let r = 0; r < 4; r++) for (let q = 0; q < 9; q++) { const x = 560 + q * 70 + r * 26 - gone * gone * 1400 * (1 + r * 0.3), y = 820 + r * 22; rus(x, y, 0.55, t, { seed: 7900 + q + r * 10, hat: 'cap', hatCol: '#0a0a0a', armR: 'hold', prop: 'musket', face: sh >= 2 ? 'shock' : 'calm', flip: sh >= 2 ? -1 : 1 }); }
      if (gone < 1) { const fx = 620 - gone * gone * 1400; pencil([[fx, 820], [fx, 560]], { w: 5, col: '#4a2a10', pass2: false }); blob([[fx, 560], [fx + 140 + Math.sin(t * 3) * 10, 570], [fx + 130, 650], [fx, 640]], { wash: '#f6f2ea', washA: 1, w: 2, col: L }); } ctx.restore();
      for (let q = 0; q < 3; q++) { cannon(1700 + q * 150, 860, 0.7, t, sh === 2 ? EV.dc_fire[q] : -1, -1); } for (let q = 0; q < 8; q++) rus(1600 + q * 90, 840, 0.55, t, { body: '#1a2a3a', seed: 7930 + q, armR: 'hold', prop: 'musket', face: 'calm', flip: -1 }); });
    lay(1.9, () => { vgrad(880, 1300, [lerpC('#e8ecf2', '#8a8aa0', night), lerpC('#c8d0dc', '#5a5a70', night)]); for (let q = 0; q < 40; q++) ell((q * 113) % 2400 - 200, 910 + (q * 47) % 300, 14, 6, { wash: '#a8b0c0', washA: 0.6, line: false });
      for (const x of [140, 1720]) { pencil([[x, 990], [x, 700]], { w: 8, col: '#2a2a2a', pass2: false }); rect(x - 24, 680, 48, 40, { wash: '#ffe8a0', washA: 0.4 + night * 0.6, w: 2, col: '#1a1a1a' }); if (night > 0.2) glow(x, 700, 160, 'rgba(255,220,150,1)', night * 0.6); } });
    lay(1.45, () => { if (sh === 1) { const rip = clamp((t - EV.dc_refuse) / 0.5); rus(480, 990, 1.05, t, { body: '#1a3a2a', trim: '#d8a838', hat: 'cap', seed: 7950, armR: 'up', prop: 'sword', face: 'angry' }); rus(660, 995, 1.0, t, { body: '#1a3a2a', trim: '#d8a838', hat: 'cap', seed: 7951, armR: 'hold', face: 'angry', flip: -1 });
        push(820, 760, 1, -0.1); for (const d of [-1, 1]) { push(d * rip * 60, rip * 30, 1, d * rip * 0.6); rect(d < 0 ? -90 : 0, -60, 90, 120, { wash: '#f2e6c8', washA: 1, w: 2, col: L }); pop(); } txt('ПРИСЯГА', 0, -10, 22, { font: 'Osw', col: '#3a1a0a', a: 1 - rip }); pop();
        rus(900, 995, 1.0, t, { body: '#1a3a2a', trim: '#d8a838', hat: 'cap', seed: 7952, armR: 'hold', prop: 'musket', face: 'calm' }); }
      if (sh === 3) { push(760, 985, 1); for (let q = 0; q < 3; q++) pencil([[-120 + q * 60, 0], [-40 + q * 40, -150]], { w: 6, col: '#5a3a1a', pass2: false }); pop(); } });
    lay(1.6, () => { motes(sh >= 3 ? 60 : 30, [0, 0, W, 1080], '#ffffff', t, 7960, { sp: 40, vx: -10, sz: 2.6, a: 0.7 }); if (sh === 2) for (let q = 0; q < 5; q++) { const ph = clamp((t - EV.dc_crush) / 3) ; ell(1500 - q * 200 * ph, 760 - q * 30, 200 + ph * 200, 80 + ph * 60, { wash: '#d8d4cc', washA: 0.5 * ph, line: false }); } });
    lay(0.72, () => { push(-40, 1100, 1); rect(0, -300, 50, 300, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); for (let q = 0; q < 5; q++) pencil([[50, -280 + q * 60], [360, -280 + q * 60]], { w: 5, col: '#2a2a2a', pass2: false }); pop(); });
  }
  function queue(t, cat) {
    lay(6, () => { vgrad(-400, 1300, ['#6a5a48', '#a8967a', '#d8c4a0']); });
    lay(3, () => { rect(-500, 300, 3000, 560, { wash: '#8a7a64', washA: 1, w: 2.4, col: '#2a2014' }); windows(-460, 340, 2900, 300, 26, 2, 7970, 0.2, '#e8d0a0', '#e8d0a0', 0.6); rect(700, 560, 560, 300, { wash: '#4a3a2a', washA: 1, w: 2, col: '#1a1008' });
      rect(680, 480, 600, 80, { wash: '#e8d8b0', washA: 1, w: 3, col: '#2a1a0a' }); txt('ХЛѢБЪ', 980, 520, 44, { font: 'Osw', col: '#3a1a0a' }); vgrad(850, 1300, ['#c8bca4', '#a89c84']); });
    lay(1.6, () => { for (let q = 0; q < 10; q++) human(1100 - q * 95, 1000 + (q % 2) * 6, 0.9, t, { body: ['#4a3a3a', '#3a3a4a', '#5a4a3a'][q % 3], skin: '#d8c0a0', hat: q % 3 === 1 ? 'fur' : 'scarf', hatCol: ['#5a4a3a', '#2a2a2a', '#6a5a4a'][q % 3], long: q % 4 ? 1 : 0, legs: '#2a2a2a', armR: q % 3 ? 'hold' : 'down', prop: q % 3 === 2 ? 'basket' : undefined, seed: 7980 + q, face: 'calm', flip: -1 }); });
    lay(1.3, () => { motes(40, [0, 0, W, 1080], '#f6f0e4', t, 7990, { sp: 30, vx: -6, sz: 2.4, a: 0.5 }); });
    lay(1, () => { cat(); });
    lay(0.72, () => { push(1900, 1100, 1); rect(-40, -500, 80, 500, { wash: '#3a3024', washA: 1, w: 2, col: '#000' }); pop(); });
    scr(() => { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = '#a8865a'; ctx.globalAlpha = 0.65; ctx.fillRect(0, 0, W, H); ctx.restore(); ctx.save(); ctx.strokeStyle = '#1a1008'; ctx.lineWidth = 40; ctx.strokeRect(20, 20, W - 40, H - 40); ctx.restore();
      bigT('СПОЙЛЕР · 1917', 560, 200, 60, '#ffe08a', { k: popK(t, EV.dc_spoil, 0.35), rot: -0.04 }); if (t > EV.dc_100) plaque(560, 330, 420, 100, 'ЕЩЁ ≈ 100 ЛЕТ', '', { k: popK(t, EV.dc_100, 0.3), band: '#5a3a1a', size: 46 }); });
  }
  WORLD.decemb = (t, u, cat) => { const sh = dcShot(t);
    if (sh === 0) { paris(t); lay(1, () => { cat(); }); scr(() => { moodDark(W * 0.5, H * 0.6, 520, 1300, '#0a0814', 0.3); bigT('1814 · РУССКИЕ В ПАРИЖЕ', 700, 220, 54, '#ffe08a', { k: popK(t, S0.decemb + 0.4, 0.35) }); }); }
    else if (sh === 4) queue(t, cat);
    else { senate(t, sh); lay(1, () => { castShadow(catPose('decemb', t, u).x, 1000, 110, 260, -0.8, 0.3, '#2a2a3a'); cat(); });
      scr(() => { moodDark(W * 0.5, H * 0.6, 500, 1300, '#0a0814', 0.3 + (sh >= 2 ? 0.2 : 0));
        if (sh === 1) { MAPFLY.calendar(420, 300, t > EV.dc_13 + 0.7 ? 1825 : 1812, popK(t, EV.dc_13, 0.35), 1812, clamp((t - EV.dc_13 - 0.4) / 0.4), { sub: '14 ДЕКАБРЯ', s: 0.9 });
          if (t > EV.dc_refuse) plaque(1000, 270, 520, 110, 'ПРИСЯГА НОВОМУ ЦАРЮ?', 'НЕТ', { k: popK(t, EV.dc_refuse, 0.35), band: '#7a1a1a', size: 38, subSize: 34 }); }
        if (sh === 2) { const k = popK(t, EV.dc_crush, 0.35), a = clamp((t - EV.dc_crush) / (EV.dc_crack - EV.dc_crush)); push(520, 300, k); ell(0, 0, 90, 90, { wash: '#f2ead8', washA: 1, w: 6, col: L1.gold }); pencil([[0, 0], [Math.sin(a * 6.283 * 2) * 60, -Math.cos(a * 6.283 * 2) * 60]], { w: 6, col: L, pass2: false }); pencil([[0, 0], [Math.sin(a * 6.283 * 0.5 + 1) * 40, -Math.cos(a * 6.283 * 0.5 + 1) * 40]], { w: 8, col: L, pass2: false }); pop();
          bigT('ПОДАВЛЕНО ЗА ОДИН ДЕНЬ', 1000, 300, 46, '#ffe08a', { k: popK(t, EV.dc_day, 0.3) }); }
        if (sh === 3 && t > EV.dc_war) plaque(560, 280, 560, 110, 'ДЕКАБРИСТЫ', 'ОФИЦЕРЫ · МНОГИЕ ВОЕВАЛИ В 1812', { k: popK(t, EV.dc_war, 0.35), band: '#2a3a5a', size: 46, subSize: 22 }); }); }
    cut(t, EV.dc_13 - 0.05); cut(t, EV.dc_crush - 0.05); cut(t, EV.dc_spoil - 0.05);
  };
  DIR.decemb = { outfit: 'hussar', light: { side: -1, rim: '#ffd8b0' }, grade: ['#3a3a5a', 0.08],
    act: () => [[S0.decemb, 'proud'], [EV.dc_13, 'suspicious'], [EV.dc_refuse, 'shock'], [EV.dc_crush, 'scared'], [EV.dc_crack, 'annoyed'], [EV.dc_war, 'sideeye'], [EV.dc_spoil, 'wink'], [EV.dc_bread, 'smug']],
    pose: (t, u, b) => { const sh = dcShot(t);
      if (sh === 0) return Object.assign(b, { x: 1480, y: 1000, s: 0.95, flip: true, look: [0.5, -0.4], hand: [90, -335], prop: 'medal' });
      if (sh === 4) return Object.assign(b, { x: 1500, y: 1000, s: 0.95, flip: true, look: [0, 0], hand: [40, -335] });
      return Object.assign(b, { x: sh === 3 ? 1180 : 1480, y: 1000, s: 0.95, flip: true, look: sh === 2 ? [-0.5, 0] : [0.7, -0.2], squash: sh === 2 && EV.dc_fire.some(f => t > f && t < f + 0.2) ? 0.2 : b.squash }); },
    cam: () => [[S0.decemb, 900, 540, 0.06], [EV.dc_13 - 0.06, 960, 520, 0.12], [EV.dc_13 - 0.04, 960, 540, 0.02], [EV.dc_sq, 700, 520, 0.1], [EV.dc_refuse, 760, 540, 0.2, 'x'], [EV.dc_crush - 0.06, 760, 540, 0.22],
      [EV.dc_crush - 0.04, 1100, 540, 0.06], [EV.dc_crack - 0.06, 1000, 540, 0.1], [EV.dc_crack - 0.04, 900, 560, 0.04], [EV.dc_spoil - 0.06, 1000, 560, 0.14], [EV.dc_spoil - 0.04, 960, 540, 0.02], [S1.decemb, 1000, 540, 0.1]] };
  SHAKES.push(...EV.dc_fire.map(f => [f, 0.2, 7]));
  TRANS_IN.decemb = TR.flash('255,230,180');

  // ================= alaska
  EV.al_sell = wtk('e5', 'продают:'); EV.al_ak = wtk('e5', 'Аляска'); EV.al_7 = wtk('e5', 'семь'); EV.al_cent = wtk('e5', 'центов'); EV.al_sofa = wtk('e6', 'дивана'); EV.al_you = wtk('e6', 'ты'); EV.al_comm = wtk('e6', 'комментариях.');
  function usFlag(k) { rect(0, 0, 150, 90, { wash: '#f6f2ea', washA: 1, w: 2, col: L }); for (let q = 0; q < 7; q++) rect(0, q * 13, 150, 6.5, { wash: '#b8281e', washA: 1, line: false }); rect(0, 0, 64, 48, { wash: '#1a2a6a', washA: 1, line: false }); for (let q = 0; q < 12; q++) ell(8 + (q % 4) * 16, 8 + Math.floor(q / 4) * 15, 2.5, 2.5, { wash: '#ffffff', washA: 1, line: false }); }
  function ruFlag() { rect(0, 0, 150, 90, { wash: '#f6f2ea', washA: 1, w: 2, col: L }); pencil([[0, 0], [150, 90]], { w: 14, col: '#2a5ab8', pass2: false }); pencil([[150, 0], [0, 90]], { w: 14, col: '#2a5ab8', pass2: false }); }
  WORLD.alaska = (t, u, cat) => { const sw = clamp((t - EV.al_sell) / (EV.al_7 - EV.al_sell));
    lay(9, () => { vgrad(-400, 1300, ['#7aa0c8', '#b8cce0', '#e8eef2']); push(1450, 560, 1); poly([[-500, 0], [-120, -330], [-60, -350], [0, -330], [400, 0]], { wash: '#8a98a8', washA: 1, w: 2, col: '#3a4a5a' }); poly([[-200, -260], [-120, -330], [-60, -350], [0, -330], [80, -260], [20, -280], [-60, -250], [-130, -280]], { wash: '#f6f8fc', washA: 1, w: 1.6, col: '#5a6a7a' }); pop(); });
    lay(5, () => { vgrad(560, 760, ['#4a6a8a', '#3a5a78']); for (let q = 0; q < 6; q++) blob([[-200 + q * 420, 600], [-120 + q * 420, 560], [0 + q * 420, 570], [60 + q * 420, 600]], { wash: '#2a4a3a', washA: 1, w: 1.6, col: '#0a1a14' });
      push(900, 650, 0.75); blob([[-200, 0], [200, -10], [170, 40], [-170, 40]], { wash: '#2a2a30', washA: 1, w: 2, col: '#000' }); for (const mx of [-80, 60]) { pencil([[mx, 0], [mx, -240]], { w: 5, col: '#2a1a10', pass2: false }); for (let q = 0; q < 2; q++) blob([[mx - 60, -60 - q * 90], [mx + 60, -60 - q * 90], [mx + 50, -130 - q * 90], [mx - 50, -130 - q * 90]], { wash: '#efe6d2', washA: 1, w: 1.6, col: '#5a4a3a' }); }
        rect(-10, -100, 30, 90, { wash: '#2a2a2a', washA: 1, w: 1.6, col: '#000' }); for (let q = 0; q < 3; q++) { const ph = (t * 0.3 + q / 3) % 1; ell(5, -120 - ph * 120, 20 + ph * 30, 14 + ph * 20, { wash: '#6a6a6a', washA: 0.5 * (1 - ph), line: false }); } push(160, -250, 0.6); usFlag(); pop(); pop(); });
    lay(3, () => { push(380, 820, 1); blob([[-360, 0], [-300, -160], [-100, -230], [160, -200], [300, -100], [340, 0]], { wash: '#5a5a50', washA: 1, w: 2.4, col: '#2a2a24' }); rect(-180, -420, 360, 200, { wash: '#c8a060', washA: 1, w: 2.4, col: L }); poly([[-200, -420], [0, -510], [200, -420]], { wash: '#6a7a6a', washA: 1, w: 2.4, col: L });
        windows(-160, -400, 320, 160, 6, 2, 8010, 0.3, '#ffd890', '#ffd890', 0.8); for (let q = 0; q < 8; q++) pencil([[-180, -390 + q * 22], [180, -390 + q * 22]], { w: 1.4, col: '#8a6a3a', a: 0.6, pass2: false }); pop();
      push(1150, 830, 1); rect(-90, -260, 180, 260, { wash: '#e8d8b8', washA: 1, w: 2, col: L }); rect(-40, -380, 80, 120, { wash: '#e8d8b8', washA: 1, w: 2, col: L }); ell(0, -410, 40, 46, { wash: '#4a7a5a', washA: 1, w: 2, col: '#1a2a1a' }); pencil([[0, -456], [0, -520]], { w: 4, col: '#d8a838', pass2: false }); pencil([[-14, -500], [14, -500]], { w: 4, col: '#d8a838', pass2: false }); pop();
      for (let q = 0; q < 5; q++) { push(1400 + q * 170, 830, 0.7); rect(-70, -110, 140, 110, { wash: '#8a6a44', washA: 1, w: 2, col: L }); poly([[-80, -110], [0, -170], [80, -110]], { wash: '#5a5a4a', washA: 1, w: 2, col: L }); rect(-20, -80, 40, 40, { wash: '#f2c860', washA: 0.8, w: 1.6, col: L }); pop(); } });
    lay(2.2, () => { pencil([[960, 900], [960, 330]], { w: 8, col: '#e8e0d0', pass2: false }); ell(960, 326, 12, 12, { wash: L1.gold, washA: 1, w: 2, col: L });
      if (sw < 1) { push(965, 340 + sw * 400, 1); ruFlag(); pop(); } if (sw > 0) { push(965, 760 - sw * 420, 1); usFlag(); pop(); }
      for (let q = 0; q < 6; q++) rus(560 + q * 60, 900, 0.6, t, { body: '#2a4a32', seed: 8020 + q, armR: 'hold', prop: 'musket', face: 'calm' }); for (let q = 0; q < 6; q++) human(1080 + q * 60, 900, 0.6, t, { body: '#1a2a5a', bodyD: '#0a1430', trim: '#d8a838', skin: '#e4bc98', hat: 'cap', hatCol: '#1a2a5a', legs: '#3a4a7a', armR: 'hold', prop: 'musket', seed: 8030 + q, face: 'calm', flip: -1 }); });
    lay(1.9, () => { vgrad(880, 1300, ['#d8dce0', '#9a948a']); for (let q = 0; q < 20; q++) rect(-200 + q * 130, 940, 120, 22, { wash: '#8a6a44', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 30; q++) ell((q * 131) % 2400 - 200, 990 + (q * 43) % 300, 30, 8, { wash: '#6a6a60', washA: 0.5, line: false }); });
    lay(1.45, () => { push(400, 990, 1); rect(-120, -60, 240, 60, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); pencil([[-140, 0], [140, 0]], { w: 5, col: '#3a2a1a', pass2: false }); for (let q = 0; q < 3; q++) blob([[-100 + q * 70, -60], [-60 + q * 70, -110], [-20 + q * 70, -60]], { wash: ['#7a5a3a', '#4a3a2a', '#a8845a'][q], washA: 1, w: 2, col: L });
        for (let q = 0; q < 3; q++) { push(-250 - q * 90, 0, 0.6); blob([[-60, -40], [40, -50], [60, -20], [-60, -10]], { wash: '#c8c0b0', washA: 1, w: 2, col: L }); ell(60, -60, 24, 20, { wash: '#c8c0b0', washA: 1, w: 2, col: L }); poly([[56, -76], [64, -100], [74, -74]], { wash: '#c8c0b0', washA: 1, w: 1.4, col: L }); for (const lx of [-40, -10, 20, 40]) pencil([[lx, -14], [lx + Math.sin(t * 9 + q + lx) * 8, 20]], { w: 6, col: '#a8a090', pass2: false }); pop(); } pop();
      push(760, 995, 1); for (let q = 0; q < 3; q++) ell(q * 70 - 70, -40, 34, 40, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); pop();
      push(1250, 990, 1.05); rect(-240, -150, 480, 100, { wash: '#a81e2a', washA: 1, w: 3, col: '#3a0408' }); rect(-240, -60, 480, 60, { wash: '#8a1420', washA: 1, w: 3, col: '#3a0408' }); for (const d of [-1, 1]) ell(d * 240, -80, 40, 70, { wash: '#a81e2a', washA: 1, w: 3, col: '#3a0408' }); for (let q = 0; q < 6; q++) ell(-180 + q * 72, -110, 6, 6, { wash: L1.gold, washA: 1, line: false });
        for (const d of [-1, 1]) pencil([[d * 200, 0], [d * 200, 20]], { w: 10, col: '#3a2a1a', pass2: false }); if (t > EV.al_sofa) { push(-200, -160, popK(t, EV.al_sofa, 0.3), -0.2); pencil([[0, 0], [30, 40]], { w: 2, col: L, pass2: false }); rect(10, 40, 170, 60, { wash: '#f6f2ea', washA: 1, w: 2, col: L }); txt('НЕ ПРОДАЁТСЯ', 95, 70, 18, { font: 'Osw', col: L1.red }); pop(); } pop(); });
    lay(1.6, () => { glow(1700, 160, 500, 'rgba(255,250,235,1)', 0.3); motes(30, [0, 0, W, 1080], '#ffffff', t, 8040, { sp: 20, vx: -6, sz: 2.2, a: 0.5 }); });
    lay(1, () => { castShadow(catPose('alaska', t, u).x, 1000, 110, 260, -0.8, 0.3, '#2a2a3a'); cat(); });
    lay(0.72, () => { push(-60, 1100, 1); rect(0, -200, 260, 200, { wash: '#6a4a2a', washA: 1, w: 3, col: L }); for (let q = 0; q < 3; q++) pencil([[0, -160 + q * 50], [260, -160 + q * 50]], { w: 3, col: '#3a2a14', pass2: false }); txt('Р.-А. К°', 130, -100, 26, { font: 'Osw', col: '#f2e6c8' }); pop(); });
    scr(() => { moodDark(W * 0.5, H * 0.6, 520, 1300, '#0a1018', 0.25);
      if (t > EV.al_ak && t < EV.al_you) bigT('1867 · СИТКА', 960, 170, 44, '#ffffff', { k: popK(t, EV.al_ak, 0.3) });
      if (t > EV.al_7 && t < EV.al_you) { const k = popK(t, EV.al_7, 0.4); push(540, 300, clamp(k, 0, 1.2), -0.04); rect(-300, -110, 600, 220, { wash: '#e8f0e0', washA: 1, w: 4, col: '#2a4a2a' }); rect(-290, -100, 580, 200, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#5a7a5a' });
        txt('ЧЕК · ВАШИНГТОН, 1868', -110, -66, 18, { font: 'Osw', col: '#2a4a2a' }); txt('$ ' + fmtN(Math.round(counterV(t, EV.al_7, 1.0, 0, 7200000))), 0, 4, 60, { font: 'Osw', col: '#1a2a1a' }); pencil([[-260, 70], [-20, 70]], { w: 2, col: '#2a4a2a', pass2: false }); pop();
        if (t > EV.al_cent) plaque(540, 470, 380, 100, '≈ 2 ¢ ЗА АКР', '', { k: popK(t, EV.al_cent, 0.3), band: '#7a5a12', size: 48 }); }
      if (t > EV.al_you) { const k = popK(t, EV.al_you, 0.4); push(560, 300, clamp(k, 0, 1.2)); blob([[-300, -110], [300, -120], [310, 90], [-60, 100], [-130, 170], [-120, 96], [-300, 90]], { wash: '#f6f2ea', washA: 1, w: 5, col: L });
        txt('А ТЫ БЫ ПРОДАЛ?', 0, -30, 50, { font: 'Osw', col: L1.red }); txt('пиши в комментариях ↓', 0, 40, 30, { font: 'Hand', col: L }); pop(); } });
  };
  DIR.alaska = { outfit: 'tulup', light: { side: 1, rim: '#e8f0ff' }, grade: ['#3a4a5a', 0.06],
    act: () => [[S0.alaska, 'talk'], [EV.al_7, 'shock'], [EV.al_cent, 'annoyed'], [EV.al_sofa, 'smug'], [EV.al_you, 'grin'], [EV.al_comm, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: t > EV.al_sofa - 0.6 ? 1500 : 1580, y: 1000, s: 0.95, flip: true, walk: t > EV.al_sofa - 0.6 && t < EV.al_sofa ? t * 9 : undefined, look: t > EV.al_you ? [0, 0] : [0.7, -0.3],
      hand: t > EV.al_sofa && t < EV.al_you ? [130, -150] : t > EV.al_comm ? [130, -150] : undefined, point: t > EV.al_comm }),
    cam: () => [[S0.alaska, 960, 540, 0.03], [EV.al_ak, 960, 470, 0.12], [EV.al_7, 900, 520, 0.08], [EV.al_sofa - 0.1, 1300, 600, 0.16, 'x'], [EV.al_you, 1360, 560, 0.24, 'x'], [S1.alaska, 1380, 560, 0.27]] };
  TRANS_IN.alaska = TR.tear(13);

  // ================= sevast
  EV.sv_siege = wtk('f2', 'осаде'); EV.sv_fall = wtk('f2', 'сдан.'); EV.sv_treaty = wtk('f2', 'договору'); EV.sv_fleet = wtk('f2', 'флот');
  const gabion = (x, y, s) => { push(x, y, s); rect(-40, -90, 80, 90, { wash: '#8a6a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) pencil([[-40 + q * 16, -90], [-40 + q * 16, 0]], { w: 2, col: '#5a3a14', pass2: false }); for (let q = 0; q < 4; q++) pencil([[-40, -80 + q * 22], [40, -80 + q * 22]], { w: 2, col: '#a8844a', a: 0.7, pass2: false }); ell(0, -92, 40, 10, { wash: '#5a4a30', washA: 1, w: 1.4, col: L }); pop(); };
  WORLD.sevast = (t, u, cat) => {
    lay(8, () => { vgrad(-400, 1300, ['#7a7a88', '#b8a898', '#e8c8a0']); glow(1500, 300, 500, 'rgba(255,220,170,1)', 0.4); for (let q = 0; q < 6; q++) { const ph = (t * 0.06 + q / 6) % 1; ell(200 + q * 330, 400 - ph * 260, 300, 80, { wash: '#4a4450', washA: 0.35, line: false }); } });
    lay(5, () => { vgrad(580, 780, ['#6a8aa0', '#4a6a80']); for (let q = 0; q < 8; q++) { const x = 200 + q * 230; pencil([[x, 690], [x + 6, 520 - (q % 3) * 40]], { w: 6, col: '#3a2a1a', pass2: false }); pencil([[x - 40, 580], [x + 46, 574]], { w: 4, col: '#3a2a1a', pass2: false }); pencil([[x - 26, 620], [x + 30, 616]], { w: 3, col: '#3a2a1a', pass2: false }); ell(x, 690, 60, 8, { wash: '#a8c0d0', washA: 0.5, line: false }); }
      push(1600, 560, 0.8); rect(-400, -60, 800, 60, { wash: '#e8e0d0', washA: 1, w: 2, col: '#5a4a3a' }); for (let q = 0; q < 8; q++) { rect(-380 + q * 100, -140, 80, 80, { wash: '#f2ece0', washA: 1, w: 1.6, col: '#5a4a3a' }); } ell(0, -170, 50, 40, { wash: '#7a9a8a', washA: 1, w: 2, col: '#2a3a2a' }); pop();
      for (let q = 0; q < 5; q++) { push(-200 + q * 200, 590, 0.35); blob([[-120, 0], [120, -6], [100, 30], [-100, 30]], { wash: '#3a3a44', washA: 1, line: false }); pencil([[0, 0], [0, -140]], { w: 5, col: '#3a3a44', pass2: false }); pop(); } txt('СЕВАСТОПОЛЬСКАЯ БУХТА', 900, 760, 20, { font: 'Osw', col: '#e8f0f6', a: 0.7 }); });
    lay(2.6, () => { vgrad(780, 900, ['#8a7a5a', '#6a5a3a']); for (let q = 0; q < 16; q++) gabion(-200 + q * 75, 860, 0.8); for (let q = 0; q < 3; q++) cannon(200 + q * 500, 840, 0.75, t, S0.sevast + 0.4 + q * 1.3, 1);
      for (let q = 0; q < 8; q++) human(80 + q * 220, 850, 0.6, t, { body: '#f2ece0', bodyD: '#b8b0a0', trim: '#1a2a5a', skin: '#e0b494', hat: 'sailor', hatCol: '#1a1a1a', legs: '#1a1a2a', armR: q % 2 ? 'hold' : 'up', seed: 8050 + q, face: 'angry' }); });
    lay(1.9, () => { vgrad(880, 1300, ['#7a6a4a', '#4a3a24']); for (let q = 0; q < 50; q++) ell((q * 97) % 2400 - 200, 910 + (q * 41) % 300, 26, 8, { wash: '#5a4a30', washA: 0.6, line: false }); for (let q = 0; q < 6; q++) for (let r = 0; r <= q % 3; r++) ell(300 + q * 260 + r * 14, 990 - r * 22, 12, 12, { wash: '#2a2a2a', washA: 1, w: 1.4, col: '#000' }); });
    lay(1.45, () => { for (let q = 0; q < 5; q++) gabion(60 + q * 110, 990, 1.1); cannon(900, 990, 1.1, t, S0.sevast + 1.8, 1); human(760, 995, 1.0, t, { body: '#f2ece0', bodyD: '#b8b0a0', trim: '#1a2a5a', skin: '#e0b494', hat: 'sailor', hatCol: '#1a1a1a', legs: '#1a1a2a', armR: 'hold', prop: 'stick', seed: 8060, face: 'angry' });
      human(1120, 995, 0.95, t, { body: '#2a2a2a', skin: '#ecc8a0', hat: 'scarf', hatCol: '#f2ece0', long: 1, legs: '#2a2a2a', armR: 'hold', prop: 'basket', seed: 8061, face: 'calm', flip: -1 }); push(1240, 990, 1); rect(-60, -70, 120, 70, { wash: '#6a5a3a', washA: 1, w: 2, col: L }); pop(); });
    lay(1.6, () => { motes(40, [0, 200, W, 1000], '#c8c0b0', t, 8070, { sp: -8, vx: 6, sz: 2.6, a: 0.45 }); rays(1500, 300, 2.6, 0.5, 1500, 'rgba(255,220,170,1)', 0.07, 5, t); });
    lay(1, () => { castShadow(1500, 1000, 110, 260, -0.8, 0.3, '#1a1410'); cat(); });
    lay(0.72, () => { for (let q = 0; q < 3; q++) gabion(1760 + q * 90, 1110, 1.5); push(-60, 1100, 1); rect(0, -120, 280, 120, { wash: '#a89878', washA: 1, w: 3, col: L }); for (let q = 0; q < 4; q++) ell(30 + q * 70, -120, 34, 14, { wash: '#8a7a5a', washA: 1, w: 2, col: L }); pop(); });
    scr(() => { moodDark(W * 0.5, H * 0.6, 500, 1300, '#0a0808', 0.35);
      if (t < EV.sv_treaty) { const d = Math.round(counterV(t, EV.sv_siege - 0.2, 1.2, 0, 349)); plaque(500, 270, 440, 120, d + ' ДНЕЙ ОСАДЫ', t > EV.sv_fall ? 'СДАН · СЕНТЯБРЬ 1855' : '1854 → 1855', { k: popK(t, EV.sv_siege - 0.2, 0.35), band: '#3a3a3a', size: 48, subSize: 22 }); }
      if (t > EV.sv_treaty) { const k = popK(t, EV.sv_treaty, 0.4); push(560, 320, clamp(k, 0, 1.2), -0.03); rect(-280, -150, 560, 300, { wash: '#f2e6c8', washA: 1, w: 3, col: L }); txt('ПАРИЖСКИЙ МИР · 1856', 0, -100, 32, { font: 'Osw', col: '#3a1a0a' });
        push(-60, 30, 1); blob([[-120, 0], [120, -6], [100, 40], [-100, 40]], { wash: '#2a3a5a', washA: 1, w: 2, col: L }); pencil([[0, 0], [0, -110]], { w: 5, col: L, pass2: false }); blob([[0, -100], [70, -60], [0, -20]], { wash: '#f6f2ea', washA: 1, w: 2, col: L }); pop();
        if (t > EV.sv_fleet) { pencil([[-200, -40], [80, 90]], { w: 12, col: L1.red, pass2: false }); pencil([[80, -40], [-200, 90]], { w: 12, col: L1.red, pass2: false }); txt('ЧЁРНОЕ МОРЕ', 160, 40, 24, { font: 'Osw', col: L1.red }); } pop(); } });
  };
  DIR.sevast = { outfit: 'sailor', light: { side: 1, rim: '#ffd8a0' }, grade: ['#4a3a3a', 0.08],
    act: () => [[S0.sevast, 'annoyed'], [EV.sv_fall, 'cold'], [EV.sv_treaty, 'suspicious'], [EV.sv_fleet, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 1500, y: 1000, s: 0.95, flip: true, look: [0.7, -0.2], noHat: t > EV.sv_fall && t < EV.sv_treaty + 0.3, hand: t > EV.sv_fall && t < EV.sv_treaty + 0.3 ? [100, -260] : undefined }),
    cam: () => [[S0.sevast, 900, 540, 0.04], [EV.sv_fall, 820, 560, 0.12], [EV.sv_treaty, 960, 540, 0.08], [S1.sevast, 1060, 540, 0.14]] };
  TRANS_IN.sevast = TR.dive(900, 620, '230,230,235');
  SHAKES.push([S0.sevast + 1.8, 0.2, 6]);
})();
