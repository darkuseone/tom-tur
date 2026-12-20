/* L01 — 1905–1917 на месте событий + финал.
   bloody: 0 — 9 января 1905: шествие с иконами, хоругвями, портретом царя и петицией к красно-коричневому Зимнему; 1 — «огонь»: вдали дым залпа, толпа разбегается;
     2 — пустая площадь в сумерках: брошенные икона, хоругвь, петиция в снегу (без тел и крови); ≈130 официально / по другим оценкам больше.
   duma: 0 — октябрь 1905: всеобщая забастовка (стоит завод, стоит паровоз); 1 — Таврический дворец + свиток манифеста 17 октября;
     2 — весы «ДУМА / ЦАРЬ» (последнее слово за царём); 3 — изба, красный угол: портрет царя трескается (трещина 7).
   stavka: 0 — штабная карта 1915: фронт отползает на восток; 1 — перрон, царский поезд уходит в Ставку; 2 — Царское Село: императрица за письмами, шёпот, силуэт Распутина в дверях.
   bread: 0 — Невский в снегу, февраль 1917; 1 — рваный сплит «хлеб есть / довезти не могут»; 2 — ночная очередь у булочной, слух «по карточкам» (трещина 8).
   days8: лента восьми дней сверху; 0 — работницы «ХЛЕБА!», заводы выходят следом; 1 — 27-е: солдаты ставят винтовки к ноге и переходят к толпе; 2 — телеграммы командующих «ОТРЕЧЬСЯ».
   finale: тот же вагон в полумраке, большая тарелка: заговор ✗ враг ✗ → война, хлеб, реформы, штыки → все трещины → тарелка разлетается; 9 жизней кота vs 1 у империи. */
(() => {
  const L = L1.ink;
  const cut = (t, tc) => { const a = 1 - Math.abs(t - tc) / 0.14; if (a > 0) scr(() => { ctx.save(); ctx.globalAlpha = a * 0.75; ctx.fillStyle = '#fff6e4'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
  const wk = (x, y, s, t, i, o = {}) => { const f = i % 3 === 1; return human(x, y, s, t, Object.assign({
    body: f ? ['#5a3a4a', '#3a4a5a', '#6a4a2a', '#4a2a2a'][i % 4] : ['#3a3a44', '#4a3a30', '#2a3038', '#5a4a3a', '#3a2e2a'][i % 5], bodyD: '#18161c',
    skin: ['#e0b494', '#d8a882', '#e8c4a0', '#dcae8c'][i % 4], legs: '#2a2420', boots: '#1a1410', hat: f ? 'scarf' : (i % 5 === 3 ? 'fur' : 'cap'),
    hatCol: f ? ['#c83a2a', '#e8dcc0', '#5a6a8a', '#8a2a4a'][i % 4] : (i % 5 === 3 ? '#4a3a2a' : '#2a2a2a'), beard: !f && i % 4 === 0 ? 'short' : undefined, long: f, seed: 9000 + i * 7, face: 'calm' }, o)); };
  const sold = (x, y, s, t, i, o = {}) => human(x, y, s, t, Object.assign({ body: '#6e6c60', bodyD: '#3e3c34', trim: '#8a3a2a', skin: ['#e0b494', '#d8a882', '#e8c4a0'][i % 3], legs: '#4a4a44', boots: '#1a1410',
    hat: 'cap', hatCol: '#56544a', armR: 'hold', prop: 'musket', long: true, seed: 9300 + i * 5, face: 'calm' }, o));
  function snowGround(y0, seed, tint = '#eef0f4', tint2 = '#c4c8d6') { vgrad(y0, 1500, [tint, tint2]); const r = rng(seed);
    for (let q = 0; q < 3; q++) pencil([[-500, y0 + 60 + q * 70], [2500, y0 + 80 + q * 74]], { w: 7, col: '#a8aec0', a: 0.45, pass2: false });
    for (let q = 0; q < 30; q++) { const x = r() * 2700 - 400, y = y0 + 20 + r() * 320; pencil([[x, y], [x + 50 + r() * 90, y + (r() - 0.5) * 6]], { w: 2, col: '#8a90a8', a: 0.5, pass2: false }); }
    for (let q = 0; q < 40; q++) { const x = r() * 2600 - 300, y = y0 + 40 + r() * 260; ell(x, y, 7, 3, { wash: '#9aa0b8', washA: 0.5, line: false }); } }
  function winterPal(x, y, s, t, lit = 0.2) { push(x, y, s);                    // Зимний дворец в цвете 1905 года: красно-коричневый, белые колонны, статуи на крыше
    rect(-900, -430, 1800, 430, { wash: '#a8503a', washA: 1, w: 3, col: '#3a140a' });
    for (const rx of [-900, -340, 200, 760]) rect(rx, -470, 140, 470, { wash: '#b45a42', washA: 1, w: 2.4, col: '#3a140a' });
    rect(-910, -450, 1820, 22, { wash: '#efe4d0', washA: 1, w: 2, col: '#3a140a' }); rect(-900, -232, 1800, 14, { wash: '#efe4d0', washA: 1, w: 1.6, col: '#3a140a' });
    windows(-880, -410, 1760, 380, 23, 2, 9501, lit, '#ffd98a', '#ffcf80', 0.95);
    for (let q = 0; q < 46; q++) { const cx = -886 + q * 39.3; pencil([[cx, -428], [cx, -16]], { w: 4.4, col: '#f2e8d6', pass2: false }); }
    for (let q = 0; q < 24; q++) { const sx = -880 + q * 76.5; if (q % 2) { ell(sx, -478, 7, 9, { wash: '#4a3a30', washA: 1, w: 1.2, col: '#1a0a04' }); rect(-4 + sx, -470, 8, 22, { wash: '#4a3a30', washA: 1, w: 1, col: '#1a0a04' }); }
      else blob([[sx - 8, -450], [sx - 10, -466], [sx, -474], [sx + 10, -466], [sx + 8, -450]], { wash: '#5a4a3a', washA: 1, w: 1, col: '#1a0a04' }); }
    rect(-140, -140, 280, 140, { wash: '#7a2a1a', washA: 1, w: 2.4, col: '#2a0a04' }); for (let q = 0; q < 3; q++) ell(-80 + q * 80, -140, 34, 30, { wash: '#2a1a14', washA: 1, w: 1.6, col: '#1a0a04' });
    pop(); }
  function column(x, y, s) { push(x, y, s); rect(-70, -40, 140, 40, { wash: '#8a8478', washA: 1, w: 2, col: L }); rect(-46, -100, 92, 60, { wash: '#9a9488', washA: 1, w: 2, col: L });
    poly([[-28, -100], [28, -100], [19, -640], [-19, -640]], { wash: '#a86a5a', washA: 1, w: 2.2, col: '#3a1a10' }); pencil([[-6, -120], [-4, -620]], { w: 3, col: '#c88a7a', a: 0.6, pass2: false });
    rect(-32, -662, 64, 24, { wash: '#8a8478', washA: 1, w: 1.6, col: L }); ell(0, -694, 14, 28, { wash: '#4a4a40', washA: 1, w: 1.6, col: L }); blob([[-4, -700], [-30, -720], [-26, -690]], { wash: '#4a4a40', washA: 1, w: 1.2, col: L });
    pencil([[0, -720], [0, -780]], { w: 4, col: '#4a4a40', pass2: false }); pencil([[-14, -760], [14, -760]], { w: 4, col: '#4a4a40', pass2: false }); pop(); }
  function portrait(x, y, s, o = {}) { push(x, y, s, o.rot || 0); rect(-60, -80, 120, 160, { wash: '#c8962e', washA: 1, w: 2.4, col: L }); rect(-48, -68, 96, 136, { wash: '#3a3440', washA: 1, w: 1.6, col: L });
    blob([[-40, 68], [-38, 26], [0, 34], [38, 26], [40, 68]], { wash: '#2a3a5a', washA: 1, w: 1.4, col: L }); ell(0, -18, 22, 26, { wash: '#e8c4a0', washA: 1, w: 1.4, col: L });
    blob([[-20, 0], [20, 0], [14, 30], [0, 38], [-14, 30]], { wash: '#7a5a3a', washA: 1, w: 1.2, col: L }); blob([[-22, -30], [-18, -46], [18, -46], [22, -30]], { wash: '#6a4a2a', washA: 1, w: 1.2, col: L });
    if (o.crack) { const k = o.crack; ctx.save(); ctx.lineCap = 'round'; for (const [lw, c] of [[6, '#1a1a1a'], [2.6, '#ffffff']]) { ctx.strokeStyle = c; ctx.lineWidth = lw; for (const [a, b] of [[[-44, -60], [6, -6]], [[6, -6], [40, 60]], [[6, -6], [-30, 40]], [[6, -6], [44, -20]], [[-20, -30], [-46, -10]]]) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); ctx.stroke(); } } ctx.restore(); }
    pop(); }
  function lampPost(x, y, s, t, lit = 1) { push(x, y, s); pencil([[0, 0], [0, -420]], { w: 10, col: '#24242a', pass2: false }); rect(-8, -30, 16, 30, { wash: '#24242a', washA: 1, line: false });
    poly([[-26, -420], [26, -420], [18, -480], [-18, -480]], { wash: lit ? '#ffe2a0' : '#6a6a70', washA: 1, w: 2, col: '#1a1a1a' }); poly([[-30, -480], [30, -480], [0, -506]], { wash: '#24242a', washA: 1, w: 2, col: '#1a1a1a' });
    pop(); if (lit) glow(x, y - 450 * s, 120 * s, 'rgba(255,214,150,1)', 0.55 + flick(t, x) * 0.1); }
  function tornSplit(t, fa, fb, x0) { const r = rng(9811), P = [[x0, -20]]; for (let y = 0; y < H + 40; y += 40) P.push([x0 + (r() - 0.5) * 50, y]);
    const clipL = () => { ctx.beginPath(); ctx.moveTo(-10, -20); P.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(-10, H + 40); ctx.closePath(); };
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); fb(); ctx.restore(); ctx.save(); clipL(); ctx.clip(); fa(); ctx.restore();
      ctx.save(); ctx.strokeStyle = '#f6ecd6'; ctx.lineWidth = 14; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }); }
  const snowfall = (t, seed, n = 70, a = 0.8) => motes(n, [-100, -100, W + 100, H + 100], '#ffffff', t, seed, { sp: 50, vx: -14, sz: 3, a });
  function tenement(x, y, w, h, col, seed, lit = 0.2) { rect(x, y - h, w, h, { wash: col, washA: 1, w: 2.4, col: '#3a2a1a' }); rect(x - 8, y - h - 14, w + 16, 18, { wash: '#efe4d0', washA: 1, w: 1.6, col: '#3a2a1a' });
    windows(x + 20, y - h + 30, w - 40, h - 150, Math.max(2, Math.round(w / 80)), Math.max(2, Math.round((h - 150) / 110)), seed, lit, '#ffd98a', '#ffcf80', 0.9);
    rect(x + 10, y - 110, w - 20, 100, { wash: '#4a3a2a', washA: 1, w: 2, col: '#1a1008' }); }
  function sign(x, y, w, s, col = '#2a3a2a', tc = '#f2d27a') { rect(x - w / 2, y - 24, w, 48, { wash: col, washA: 1, w: 2, col: '#1a1008' }); txt(s, x, y + 2, 24, { font: 'Osw', col: tc }); }
  function steamPuff(x, y, t, seed, n = 4, col = '#ffffff', a = 0.5) { for (let q = 0; q < n; q++) { const ph = (t * 0.7 + q / n + seed * 0.13) % 1; ell(x + ph * 30, y - ph * 50, 10 + ph * 22, 8 + ph * 14, { wash: col, washA: a * (1 - ph), line: false }); } }

  // ================= bloody — 9 января 1905
  EV.bl_icon = wtk('g6', 'иконами'); EV.bl_pet = wtk('g6', 'петицией'); EV.bl_zim = wtk('g6', 'Зимнему'); EV.bl_ask = wtk('g6', 'защите');
  EV.bl_fire = wtk('g7', 'огонь'); EV.bl_130 = wtk('g7', 'ста'); EV.bl_more = wtk('g7', 'оценкам'); EV.bl_red = wtk('g7', 'Кровавое');
  EV.bl_volley = [EV.bl_fire + 0.08, EV.bl_fire + 0.95];
  SHAKES.push([EV.bl_fire + 0.08, 0.3, 6], [EV.bl_fire + 0.95, 0.25, 4]);
  const blShot = t => t < EV.bl_fire - 0.05 ? 0 : t < EV.bl_130 - 0.15 ? 1 : 2;
  WORLD.bloody = (t, u, cat) => { const sh = blShot(t), s0 = S0.bloody;
    if (sh === 0) { const m = (t - s0) * 22;
      lay(8, () => { vgrad(-400, 1200, ['#9aa4bc', '#d8d4dc', '#f2e4d8']); glow(1560, 250, 420, 'rgba(255,226,190,1)', 0.42); ell(1560, 250, 44, 44, { wash: '#fff0d8', washA: 0.9, line: false });
        for (let q = 0; q < 5; q++) ell(200 + q * 420, 120 + (q % 2) * 50, 240, 36, { wash: '#eef0f6', washA: 0.6, line: false }); });
      lay(5, () => { sil([[-600, 780], [-600, 620], [2600, 620], [2600, 780]], '#a8aec0', 1);
        push(300, 620, 1); rect(-34, -130, 68, 130, { wash: '#b8bccb', washA: 1, w: 1.6, col: '#5a6070' }); poly([[-9, -130], [9, -130], [0, -360]], { wash: '#d8b04a', washA: 1, w: 1.6, col: '#7a5a1a' }); pop();
        push(800, 620, 1); rect(-140, -70, 280, 70, { wash: '#b8bccb', washA: 1, w: 1.6, col: '#5a6070' }); ell(0, -70, 100, 84, { wash: '#c8a650', washA: 1, w: 1.6, col: '#6a5020' }); pencil([[0, -154], [0, -210]], { w: 4, col: '#d8b04a', pass2: false }); pop();
        for (let q = 0; q < 6; q++) { const x = -200 + q * 430, ph = (t * 0.2 + q * 0.3) % 1; rect(x, 580, 14, 40, { wash: '#7a7a8a', washA: 1, line: false }); ell(x + 7 - ph * 60, 550 - ph * 140, 20 + ph * 50, 14 + ph * 30, { wash: '#d8d8e0', washA: 0.5 * (1 - ph), line: false }); } });
      lay(3.4, () => { winterPal(1580, 800, 0.42, t, 0.12); column(1150, 812, 0.5); for (let q = 0; q < 18; q++) sold(1260 + q * 34, 820, 0.22, t, q);
        for (let q = 0; q < 3; q++) { human(1880 + q * 70, 726, 0.2, t, { body: '#3a3a44', hat: 'fur', hatCol: '#2a2a2a', seed: 9520 + q }); horse(1880 + q * 70, 820, 0.26, t, { col: '#3a2418', walk: 0 }); }
        if (t > EV.bl_zim) { const k = popK(t, EV.bl_zim, 0.35); plaque(1580, 520, 340, 64, 'ЗИМНИЙ ДВОРЕЦ', '', { k, size: 34, col: L1.ink }); pencil([[1580, 556], [1580, 600]], { w: 4, col: L1.ink, a: k, pass2: false }); } });
      lay(2.3, () => { tenement(-320, 900, 330, 700, '#c8a888', 9531, 0.1); tenement(10, 900, 300, 640, '#b8987a', 9532, 0.12); tenement(310, 900, 340, 720, '#d0b494', 9533, 0.08);
        sign(150, 830, 240, 'БУЛОЧНАЯ'); sign(480, 830, 240, 'ТРАКТИРЪ', '#3a1a1a'); for (let q = 0; q < 5; q++) ell(40 + q * 120, 420 + (q % 2) * 110, 12, 14, { wash: '#e0b494', washA: 1, w: 1.4, col: L });
        lampPost(780, 900, 0.9, t, 0); horse(1000, 900, 0.5, t, { col: '#4a3020', walk: 0 }); push(860, 900, 0.5); blob([[-80, 0], [-90, -60], [60, -70], [80, -20], [60, 0]], { wash: '#5a2a1a', washA: 1, w: 2, col: L }); pencil([[-100, 10], [100, 10]], { w: 5, col: '#3a2a1a', pass2: false }); pop(); });
      lay(1.9, () => { snowGround(880, 9401); for (let q = 0; q < 2; q++) pencil([[-400, 960 + q * 40], [2400, 940 + q * 44]], { w: 3, col: '#7a7a8a', a: 0.4, pass2: false }); });
      lay(1.45, () => { crowd(-400 + m, 760 + m, 905, 30, t, 9410, { s: 1.15, dy: 34 });
        for (let q = 0; q < 4; q++) { const x = -160 + q * 200 + m, wv = Math.sin(t * 2 + q) * 6; pencil([[x, 900], [x, 540]], { w: 7, col: '#6a4424', pass2: false }); pencil([[x - 62, 552], [x + 62, 552]], { w: 5, col: '#6a4424', pass2: false });
          blob([[x - 58, 554], [x + 58, 554], [x + 52, 690 + wv], [x, 720 + wv], [x - 52, 690 + wv]], { wash: q % 2 ? '#d8a838' : '#b8281e', washA: 1, w: 2, col: L }); ell(x, 624, 22, 26, { wash: '#f2d27a', washA: 1, w: 1.4, col: '#5a3a0a' }); ell(x, 618, 30, 30, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#f6e0a0' }); }
        { const x = 590 + m; pencil([[x, 900], [x, 610]], { w: 7, col: '#6a4424', pass2: false }); portrait(x, 560, 0.72); }
        const F = [[180, 'icon'], [330, 'paper'], [480, 'icon'], [640, 'banner'], [790, null], [930, 'icon']];
        F.forEach(([x, p], i) => wk(x + m, 1000 - (i % 2) * 8, 0.95, t, i, { armR: p ? 'hold' : 'swing', prop: p || undefined, bannerCol: '#d8a838', bannerTxt: p === 'banner' ? '✝' : undefined }));
        F.forEach(([x], i) => steamPuff(x + m + 24, 668, t, i)); });
      lay(1.6, () => { rays(1560, 250, 2.4, 0.5, 1500, 'rgba(255,236,210,1)', 0.07, 5, t); lightPool(900, 1000, 900, 90, 'rgba(255,230,200,1)', 0.12); });
      lay(1, () => { castShadow(1300 + m, 1000, 110, 240, -0.8, 0.28, '#4a4a5a'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 1000], [120, 980], [360, 1010], [420, 1100]], { wash: '#f2f4f8', washA: 1, w: 2.4, col: '#8a90a8' }); lampPost(1840, 1100, 1.3, t, 0);
        for (let q = 0; q < 4; q++) pencil([[1560 + q * 60, 1100], [1556 + q * 60, 960]], { w: 9, col: '#3a3a40', pass2: false }); pencil([[1540, 990], [1800, 986]], { w: 6, col: '#3a3a40', pass2: false }); });
      lay(0.8, () => snowfall(t, 9440, 60, 0.75));
      scr(() => { moodDark(W * 0.5, H * 0.55, 600, 1300, '#0a0a18', 0.2);
        if (t > EV.bl_icon && t < EV.bl_pet + 0.1) plaque(560, 300, 520, 110, 'ИКОНЫ · ХОРУГВИ', 'И ПОРТРЕТЫ ЦАРЯ', { k: popK(t, EV.bl_icon, 0.35), size: 44, col: L1.ink });
        if (t > EV.bl_pet) { const k = popK(t, EV.bl_pet, 0.4); push(560, 330, k, -0.03); rect(-250, -120, 500, 240, { wash: '#f4ead2', washA: 1, w: 3, col: L }); txt('ПЕТИЦИЯ ЦАРЮ', 0, -82, 28, { font: 'Osw', col: L1.red });
          txt('«ГОСУДАРЬ! МЫ … ПРИШЛИ К ТЕБЕ', 0, -30, 26, { font: 'Hand', col: L }); txt('ИСКАТЬ ПРАВДЫ И ЗАЩИТЫ»', 0, 10, 26, { font: 'Hand', col: L }); for (let q = 0; q < 3; q++) pencil([[-200, 52 + q * 20], [200, 52 + q * 20]], { w: 1.4, col: '#8a7a6a', pass2: false }); pop(); } });
    } else if (sh === 1) { const f = t - EV.bl_fire;
      lay(8, () => { vgrad(-400, 1200, ['#8a92a8', '#c4c4cc', '#e2d8d0']); });
      lay(4.2, () => { winterPal(960, 760, 0.78, t, 0.08); column(330, 780, 0.75); });
      lay(2.8, () => { snowGround(800, 9421, '#e8eaf0', '#d0d4de'); for (let q = 0; q < 22; q++) sold(360 + q * 58, 840, 0.44, t, q);
        for (const v of EV.bl_volley) { const d = t - v; if (d > 0 && d < 3) for (let q = 0; q < 12; q++) { const x = 380 + q * 104, k = sm(clamp(d / 0.6)); ell(x + d * 30, 730 - d * 24, 30 + 64 * k, 20 + 40 * k, { wash: '#f6f6f6', washA: 0.78 * (1 - d / 3), line: false }); } }
        for (const [x, fl] of [[200, -1], [1700, 1]]) { human(x, 676, 0.36, t, { body: '#2a2a34', hat: 'fur', hatCol: '#1a1a1a', seed: 9540 + x }); horse(x, 860, 0.46, t, { col: '#3a2418', walk: 0, flip: fl }); } });
      lay(1.9, () => snowGround(880, 9422));
      lay(1.45, () => { crowd(-300, 2200, 930, 26, t, 9430, { s: 1.2, dy: 40 });
        for (let q = 0; q < 8; q++) { const dir = q % 2 ? -1 : 1; wk(120 + q * 240 + dir * f * 160, 1012, 1.0, t, q + 10, { flip: dir, armR: q % 3 ? 'up' : 'swing', face: 'shock' }); }
        push(900 + f * 40, 1000, 1, clamp(f * 2) * 1.2); pencil([[0, 0], [0, -320]], { w: 7, col: '#6a4424', pass2: false }); blob([[-50, -300], [50, -300], [46, -200], [0, -180], [-46, -200]], { wash: '#d8a838', washA: 1, w: 2, col: L }); pop(); });
      lay(1, () => { castShadow(1480, 1000, 110, 240, 0.9, 0.3, '#3a3a4a'); cat(); });
      lay(0.72, () => { blob([[1500, 1100], [1560, 1000], [1900, 990], [2100, 1100]], { wash: '#f2f4f8', washA: 1, w: 2.4, col: '#8a90a8' }); for (let q = 0; q < 6; q++) ell(200 + q * 300, 1080, 120, 30, { wash: '#e8eaf2', washA: 1, w: 2, col: '#9aa0b8' }); });
      lay(0.8, () => snowfall(t, 9441, 50, 0.7));
      scr(() => moodDark(W * 0.5, H * 0.5, 500, 1200, '#0a0a14', 0.3));
    } else {
      lay(8, () => { vgrad(-400, 1200, ['#4a5270', '#8a90aa', '#b8b4c0']); glow(1300, 300, 500, 'rgba(255,190,150,1)', 0.18); });
      lay(4.2, () => { winterPal(1150, 780, 0.6, t, 0.3); column(480, 800, 0.72);
        for (let q = 0; q < 12; q++) sold(1100 + q * 40, 820, 0.28, t, q, { flip: -1 });
        for (const x of [900, 1700]) { for (let q = 0; q < 4; q++) { const ph = (t * 0.5 + q / 4) % 1; ell(x + ph * 20, 780 - ph * 120, 14 + ph * 30, 10 + ph * 20, { wash: '#8a8a90', washA: 0.5 * (1 - ph), line: false }); }
          poly([[x - 20, 820], [x, 772 - flick(t, x) * 10], [x + 20, 820]], { wash: '#ff9a40', washA: 0.9, line: false }); glow(x, 800, 60, 'rgba(255,150,60,1)', 0.4); } });
      lay(2.6, () => { for (let q = 0; q < 4; q++) wk(260 + q * 360 - (t - EV.bl_130) * 30, 880, 0.5, t, q + 20, { flip: -1, armR: 'down', face: 'calm' });
        for (let q = 0; q < 9; q++) pencil([[-100 + q * 60, 880], [-100 + q * 60, 760]], { w: 5, col: '#2a2a30', pass2: false }); pencil([[-120, 790], [430, 790]], { w: 4, col: '#2a2a30', pass2: false }); lampPost(1880, 880, 0.75, t, 1); });
      lay(1.9, () => { snowGround(870, 9443, '#e2e4ee', '#b8bccc'); const r = rng(9444); for (let q = 0; q < 90; q++) { const x = r() * 2400 - 200, y = 900 + r() * 220; ell(x, y, 9, 4, { wash: '#8a8ea8', washA: 0.6, line: false }); } });
      lay(1.45, () => { push(560, 1015, 1, -1.38); pencil([[0, 0], [0, -330]], { w: 8, col: '#6a4424', pass2: false }); pencil([[-60, -320], [60, -320]], { w: 5, col: '#6a4424', pass2: false }); blob([[-56, -318], [56, -318], [50, -200], [0, -176], [-50, -200]], { wash: '#b8281e', washA: 1, w: 2, col: L }); ell(0, -250, 20, 24, { wash: '#f2d27a', washA: 1, w: 1.4, col: '#5a3a0a' }); pop();
        push(930, 1005, 1, 0.22); rect(-40, -100, 80, 104, { wash: '#c8962e', washA: 1, w: 2.4, col: L }); rect(-31, -91, 62, 86, { wash: '#7a2a1a', washA: 1, w: 1.4, col: '#3a1a0a' }); ell(0, -62, 14, 14, { wash: '#f2d27a', washA: 1, w: 1.2, col: '#3a1a0a' }); blob([[-20, -6], [-14, -44], [14, -44], [20, -6]], { wash: '#2a3a6a', washA: 1, w: 1.2, col: '#1a1a3a' }); pop();
        ell(930, 1012, 60, 10, { wash: '#f6f8fc', washA: 0.9, line: false });
        for (let q = 0; q < 3; q++) { const d = (t - EV.bl_130) * (0.5 + q * 0.2), x = 1150 + q * 120 + d * 40, y = 1010 - Math.abs(Math.sin(d * 3 + q)) * 30; push(x, y, 0.9, Math.sin(d * 2 + q) * 0.4); rect(-34, -22, 68, 44, { wash: '#f4ead2', washA: 1, w: 1.6, col: L }); for (let k = 0; k < 3; k++) pencil([[-24, -10 + k * 10], [24, -10 + k * 10]], { w: 1.2, col: '#6a5a4a', pass2: false }); pop(); }
        push(720, 1020, 0.8, -0.1); rect(-60, -40, 120, 30, { wash: '#c8962e', washA: 1, w: 2.4, col: L }); rect(-50, -36, 100, 22, { wash: '#4a3a2a', washA: 1, w: 1.4, col: L }); pop(); });
      lay(1.6, () => { lightPool(930, 1010, 300, 50, 'rgba(255,220,180,1)', 0.16); motes(14, [300, 500, 1500, 1000], '#ffe0c0', t, 9450, { sp: 3, vx: 2, sz: 2, a: 0.3, add: true }); });
      lay(1, () => { castShadow(1450, 1000, 110, 240, 0.9, 0.26, '#2a2a3a'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 990], [260, 1000], [420, 1100]], { wash: '#e8ecf4', washA: 1, w: 2.4, col: '#8a90a8' }); blob([[1700, 1100], [1780, 1010], [2100, 1000], [2200, 1100]], { wash: '#e8ecf4', washA: 1, w: 2.4, col: '#8a90a8' }); });
      lay(0.8, () => snowfall(t, 9442, 80, 0.85));
      scr(() => { moodDark(W * 0.45, H * 0.6, 480, 1250, '#06060e', 0.42);
        plaque(560, 300, 500, 150, '≈ ' + Math.round(counterV(t, EV.bl_130, 0.9, 0, 130)), 'ПОГИБШИХ · ОФИЦИАЛЬНО', { k: popK(t, EV.bl_130, 0.35), size: 70, subSize: 28 });
        if (t > EV.bl_more) plaque(560, 470, 500, 100, 'БОЛЬШЕ', 'ПО ДРУГИМ ОЦЕНКАМ', { k: popK(t, EV.bl_more, 0.35), size: 46, subSize: 24, band: '#d8c8a8', col: L1.ink });
        if (t > EV.bl_red) { bigT('КРОВАВОЕ ВОСКРЕСЕНЬЕ', 760, 650, 74, '#ff8a6a', { k: popK(t, EV.bl_red, 0.35) }); txt('9 ЯНВАРЯ 1905', 760, 712, 30, { font: 'Osw', col: '#f6ecd6', a: clamp((t - EV.bl_red) / 0.3) }); } });
    }
    cut(t, EV.bl_fire); cut(t, EV.bl_130 - 0.15);
  };
  DIR.bloody = { outfit: 'tulup', light: { side: 1, rim: '#ffe6c8' }, grade: ['#6a7090', 0.06],
    act: () => [[S0.bloody, 'talk'], [EV.bl_icon, 'neutral'], [EV.bl_zim, 'talk'], [EV.bl_fire, 'scared'], [EV.bl_130 - 0.1, 'neutral'], [EV.bl_red, 'annoyed']],
    pose: (t, u, b) => { const sh = blShot(t), m = (t - S0.bloody) * 22;
      if (sh === 0) return Object.assign(b, { x: 1300 + m, y: 1000, s: 0.98, flip: false, walk: t < EV.bl_zim ? t * 7 : undefined, look: [0.6, -0.2], point: t > EV.bl_zim && t < EV.bl_fire, hand: t > EV.bl_zim && t < EV.bl_fire ? [150, -290] : undefined });
      if (sh === 1) return Object.assign(b, { x: 1480, y: 1000, s: 0.95, flip: true, look: [-0.4, -0.3], hand: [40, -330], handF: [-30, -330], squash: 0.06 * Math.sin(t * 40) });
      return Object.assign(b, { x: 1450, y: 1000, s: 0.95, flip: true, noHat: true, look: [-0.6, 0.4] }); },
    cam: () => [[S0.bloody, 700, 560, 0.04], [EV.bl_pet - 0.1, 620, 540, 0.1], [EV.bl_zim, 1100, 520, 0.12, 'x'], [EV.bl_fire - 0.06, 1140, 520, 0.14],
      [EV.bl_fire - 0.04, 960, 560, 0.02], [EV.bl_130 - 0.17, 960, 540, 0.1], [EV.bl_130 - 0.15, 900, 560, 0.04], [S1.bloody, 960, 540, 0.12]] };
  TRANS_IN.bloody = TR.flash('235,240,250');

  // ================= duma — первая революция, манифест, Дума, трещина 7
  EV.dm_rev = wtk('g8', 'революция'); EV.dm_prom = wtk('g8', 'обещает'); EV.dm_free = wtk('g8', 'свободы'); EV.dm_duma = wtk('g8', 'Думу'); EV.dm_last = wtk('g8', 'последнее'); EV.dm_self = wtk('g8', 'собой');
  EV.dm_crack = wtk('g9', 'Трещина'); EV.dm_faith = wtk('g9', 'вера'); EV.dm_tsar = wtk('g9', 'царя');
  const dmShot = t => t < EV.dm_prom - 0.1 ? 0 : t < EV.dm_last - 0.1 ? 1 : t < EV.dm_crack - 0.3 ? 2 : 3;
  function tauride(t, raise) {                                           // зал Таврического дворца: колонны, амфитеатр депутатов, трибуна
    lay(5, () => { vgrad(-400, 1300, ['#e8e0d0', '#d8ccb8']); for (let q = 0; q < 7; q++) { const x = -200 + q * 380; rect(x, 80, 260, 520, { wash: '#c8d8e8', washA: 1, w: 2, col: '#6a6a6a' }); for (let k = 0; k < 3; k++) pencil([[x + 20 + k * 110, 90], [x + 20 + k * 110, 590]], { w: 2, col: '#8a9aaa', pass2: false }); glow(x + 130, 300, 200, 'rgba(255,250,235,1)', 0.25); } });
    lay(3.2, () => { for (let q = 0; q < 9; q++) { const x = -150 + q * 280; rect(x - 34, -100, 68, 900, { wash: '#f4f0e8', washA: 1, w: 2.4, col: '#6a6050' }); rect(x - 46, -110, 92, 30, { wash: '#e8e0d0', washA: 1, w: 2, col: '#6a6050' }); rect(x - 46, 780, 92, 30, { wash: '#e8e0d0', washA: 1, w: 2, col: '#6a6050' }); for (let k = -1; k <= 1; k++) pencil([[x + k * 16, -80], [x + k * 16, 770]], { w: 1.6, col: '#c8c0b0', pass2: false }); }
      for (const cx of [500, 1400]) { pencil([[cx, -100], [cx, 60]], { w: 3, col: '#8a7a4a', pass2: false }); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; ell(cx + Math.cos(a) * 90, 90 + Math.sin(a) * 26, 8, 12, { wash: '#ffe8b0', washA: 0.9, w: 1, col: '#8a6a2a' }); } ell(cx, 80, 100, 30, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#c8a040' }); glow(cx, 90, 160, 'rgba(255,230,170,1)', 0.35); } });
    lay(2.3, () => { for (let row = 0; row < 3; row++) { const y = 700 + row * 70, n = 12 - row; for (let q = 0; q < n; q++) { const x = 160 + q * 140 + row * 70; human(x, y, 0.42 + row * 0.04, t, { body: ['#2a2a30', '#5a4a3a', '#f2ece0', '#3a3040', '#2a2a2a'][(q + row) % 5], bodyD: '#1a1a1a', skin: '#e0b494', beard: (q + row) % 3 ? 'short' : 'long', hair: '#5a4a3a', armR: raise && (q + row) % 2 ? 'up' : 'down', seed: 9600 + row * 20 + q, face: raise ? 'smile' : 'calm' }); }
        rect(-100, y + 4, 2200, 26, { wash: '#7a4a2a', washA: 1, w: 2, col: '#3a1a0a' }); } });
    lay(1.9, () => { vgrad(880, 1400, ['#8a5a3a', '#6a4028']); for (let q = 0; q < 12; q++) pencil([[-200 + q * 200, 900], [-500 + q * 260, 1300]], { w: 2, col: '#4a2a14', a: 0.5, pass2: false }); blob([[300, 930], [1600, 930], [1750, 1200], [150, 1200]], { wash: '#8a2a2a', washA: 0.6, w: 2, col: '#4a0a0a' }); });
    lay(1.5, () => { push(900, 1000, 1); rect(-150, -170, 300, 170, { wash: '#6a3a1a', washA: 1, w: 2.4, col: L }); rect(-170, -190, 340, 24, { wash: '#8a5a2a', washA: 1, w: 2, col: L }); rect(-60, -230, 120, 40, { wash: '#f4ead2', washA: 1, w: 1.6, col: L }); txt('ДУМА', 0, -88, 30, { font: 'Osw', col: '#f2d27a' }); pop();
      human(900, 820, 0.62, t, { body: '#2a2a30', bodyD: '#121216', skin: '#e8c4a0', beard: 'short', hair: '#8a8a8a', armR: raise ? 'up' : 'point', seed: 9640, face: 'grin' });
      for (let q = 0; q < 3; q++) { push(300 + q * 70, 1000, 0.8); rect(-30, -60, 60, 60, { wash: '#4a2a14', washA: 1, w: 1.6, col: L }); rect(-20, -76, 40, 16, { wash: '#f4ead2', washA: 1, w: 1, col: L }); pop(); } });
  }
  function scales(cx, cy, k, tip) { push(cx, cy, k); pencil([[0, 0], [0, -300]], { w: 10, col: '#a8822a', pass2: false }); rect(-60, -8, 120, 16, { wash: '#a8822a', washA: 1, w: 2, col: '#4a3a0a' });
    const a = 0.32 * tip; push(0, -300, 1, a); pencil([[-260, 0], [260, 0]], { w: 9, col: '#c89a30', pass2: false }); ell(0, 0, 16, 16, { wash: '#d8b04a', washA: 1, w: 2, col: '#4a3a0a' });
    for (const d of [-1, 1]) { push(d * 250, 0, 1, -a); pencil([[-70, 120], [0, 0], [70, 120]], { w: 2.4, col: '#6a5a2a', pass2: false }); blob([[-100, 120], [100, 120], [70, 150], [-70, 150]], { wash: '#c89a30', washA: 1, w: 2.4, col: '#4a3a0a' });
      if (d < 0) { for (let q = 0; q < 3; q++) human(-50 + q * 50, 120, 0.2, 0, { body: ['#2a2a30', '#5a4a3a', '#f2ece0'][q], skin: '#e0b494', beard: 'short', seed: 9660 + q }); txt('ДУМА', 0, 190, 34, { font: 'Osw', col: '#ffffff' }); }
      else { push(0, 100, 1.6); MAPFLY.ICON.crown(); pop(); txt('ЦАРЬ', 0, 190, 34, { font: 'Osw', col: '#ffe08a' }); }
      pop(); } pop(); pop(); }
  function izbaRoom(t, crk, cat) {
    lay(4, () => { vgrad(-400, 1300, ['#4a3420', '#5a4028']); for (let q = 0; q < 14; q++) { const y = -60 + q * 70; rect(-300, y, 2600, 64, { wash: q % 2 ? '#7a5434' : '#6a4a2c', washA: 1, w: 1.6, col: '#3a2410' }); ell(-260, y + 32, 40, 30, { wash: '#5a3a20', washA: 1, w: 1.4, col: '#3a2410' }); }
      push(1250, 420, 1); rect(-170, -150, 340, 300, { wash: '#3a4a6a', washA: 1, w: 8, col: '#5a3a1a' }); pencil([[0, -150], [0, 150]], { w: 6, col: '#5a3a1a', pass2: false }); pencil([[-170, 0], [170, 0]], { w: 6, col: '#5a3a1a', pass2: false }); glow(0, 0, 220, 'rgba(180,200,240,1)', 0.25); motes(10, [-160, -140, 160, 140], '#ffffff', t, 9701, { sp: 20, vx: -4, sz: 2, a: 0.6 }); pop(); });
    lay(2.6, () => { push(520, 250, 1.25); pencil([[-126, -112], [126, -112]], { w: 8, col: '#7a5a3a', pass2: false }); blob([[-124, -112], [124, -112], [116, -94], [-116, -94]], { wash: '#f4ece0', washA: 1, w: 2, col: '#6a5a4a' });
        for (const d of [-1, 1]) { blob([[d * 124, -112], [d * 86, -100], [d * 84, 150], [d * 122, 160]], { wash: '#f4ece0', washA: 1, w: 2, col: '#6a5a4a' }); for (let q = 0; q < 3; q++) pencil([[d * 86, 104 + q * 16], [d * 120, 110 + q * 16]], { w: 4, col: '#c8281e', pass2: false }); } pop();
      for (const [x, y] of [[290, 300], [750, 300]]) { push(x, y, 0.9); rect(-50, -70, 100, 130, { wash: '#c8962e', washA: 1, w: 2.4, col: L }); rect(-40, -60, 80, 110, { wash: '#7a2a1a', washA: 1, w: 1.4, col: '#3a1a0a' }); ell(0, -24, 16, 16, { wash: '#f2d27a', washA: 1, w: 1.2, col: '#3a1a0a' }); blob([[-26, 46], [-20, -4], [20, -4], [26, 46]], { wash: '#2a3a6a', washA: 1, w: 1.2, col: '#1a1a3a' }); pop(); }
      push(520, 470, 1); pencil([[-20, -40], [0, -70], [20, -40]], { w: 2, col: '#8a6a2a', pass2: false }); ell(0, -30, 16, 12, { wash: '#c8281e', washA: 1, w: 1.4, col: '#3a0a0a' }); pop(); glow(520, 440, 90, 'rgba(255,170,90,1)', 0.5 + flick(t, 3) * 0.15);
      portrait(520, 250 + (crk > 0 ? sm(clamp(crk * 2 - 0.6)) * 14 : 0), 1.25, { crack: clamp(crk * 2), rot: crk > 0.4 ? -0.12 * sm(clamp((crk - 0.4) * 3)) : 0 });
      push(1700, 700, 1); rect(-200, -420, 400, 420, { wash: '#e8dcc8', washA: 1, w: 3, col: '#6a5a4a' }); for (let q = 0; q < 6; q++) pencil([[-200, -380 + q * 70], [200, -380 + q * 70]], { w: 1.6, col: '#c8b898', pass2: false }); rect(-90, -140, 180, 120, { wash: '#2a1a10', washA: 1, w: 2, col: L }); glow(0, -80, 90, 'rgba(255,140,60,1)', 0.45); pop();
      push(1700, 300, 0.9); ell(0, 0, 44, 28, { wash: '#8a8a8a', washA: 1, w: 2, col: L }); for (const d of [-1, 1]) poly([[d * 30, -20], [d * 40, -46], [d * 14, -24]], { wash: '#8a8a8a', washA: 1, w: 1.6, col: L }); pencil([[40, 10], [80, -10 + Math.sin(t * 2) * 10]], { w: 6, col: '#8a8a8a', pass2: false }); ell(-12, -4, 4, 3, { wash: '#2a2a2a', washA: 1, line: false }); ell(12, -4, 4, 3, { wash: '#2a2a2a', washA: 1, line: false }); pop(); });
    lay(1.9, () => { vgrad(900, 1400, ['#6a4a2c', '#4a3018']); for (let q = 0; q < 10; q++) pencil([[-300, 920 + q * 34], [2300, 914 + q * 36]], { w: 2, col: '#3a2410', a: 0.6, pass2: false }); blob([[500, 960], [1300, 960], [1400, 1100], [400, 1100]], { wash: '#a83a2a', washA: 0.5, w: 2, col: '#5a1a0a' }); });
    lay(1.45, () => { push(1000, 980, 1); rect(-260, -170, 520, 26, { wash: '#8a6a44', washA: 1, w: 2.4, col: L }); for (const d of [-1, 1]) rect(d * 230 - 12, -144, 24, 144, { wash: '#6a4a2c', washA: 1, w: 2, col: L });
        push(-120, -170, 1); blob([[-40, 0], [-46, -80], [-20, -110], [20, -110], [46, -80], [40, 0]], { wash: '#c89a40', washA: 1, w: 2.4, col: '#4a3010' }); ell(0, -120, 20, 10, { wash: '#a87a2a', washA: 1, w: 1.6, col: '#4a3010' }); rect(-6, -150, 12, 30, { wash: '#4a3a2a', washA: 1, line: false }); pop();
        ell(60, -184, 50, 16, { wash: '#c8863a', washA: 1, w: 2, col: '#4a2a0a' }); ell(160, -180, 22, 10, { wash: '#f2ece0', washA: 1, w: 1.4, col: L }); ell(-10, -176, 18, 8, { wash: '#e8e0d0', washA: 1, w: 1.2, col: L }); pop();
      wk(760, 990, 0.88, t, 0, { hat: undefined, beard: 'long', hair: '#c8c8c8', armR: 'hold', face: 'calm', flip: 1 }); wk(1240, 990, 0.86, t, 1, { armR: 'hips', face: 'calm', flip: -1 }); wk(1100, 1000, 0.55, t, 5, { hat: undefined, hair: '#d8b070', face: 'smile', flip: -1 }); });
    lay(1.6, () => { rays(1250, 420, 2.6, 0.5, 900, 'rgba(200,215,240,1)', 0.08, 4, t); lightPool(1000, 990, 500, 60, 'rgba(255,190,120,1)', 0.14); motes(14, [400, 300, 1500, 900], '#ffd8a0', t, 9702, { sp: 3, vx: 2, sz: 2, a: 0.35, add: true }); });
    lay(1, () => { castShadow(420, 1000, 110, 230, -0.9, 0.3, '#1a0e06'); cat(); });
    lay(0.72, () => { blob([[-200, 1100], [-200, 300], [-60, 260], [40, 1100]], { wash: '#4a2c14', washA: 1, w: 3, col: '#1a0a04' }); for (let q = 0; q < 6; q++) pencil([[-150, 340 + q * 120], [20, 330 + q * 120]], { w: 2, col: '#2a1608', pass2: false });
      push(1820, 1100, 1); blob([[-140, 0], [-120, -110], [120, -120], [140, 0]], { wash: '#a87a3a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 6; q++) pencil([[-120 + q * 46, -110], [-126 + q * 50, 0]], { w: 2, col: '#6a4a1a', pass2: false }); pop(); });
    scr(() => moodDark(W * 0.5, H * 0.5, 520, 1250, '#0a0604', 0.4));
  }
  WORLD.duma = (t, u, cat) => { const sh = dmShot(t);
    if (sh === 0) {
      lay(8, () => { vgrad(-400, 1200, ['#7a7a88', '#a8a4a4', '#c8bca8']); for (let q = 0; q < 4; q++) ell(300 + q * 520, 160 + (q % 2) * 60, 280, 50, { wash: '#9a9aa4', washA: 0.6, line: false }); });
      lay(4.6, () => { sil([[-600, 760], [-600, 560], [2600, 560], [2600, 760]], '#6a5a52', 1); for (let q = 0; q < 6; q++) { const x = -300 + q * 440; poly([[x, 560], [x, 470], [x + 110, 420], [x + 110, 470], [x + 220, 420], [x + 220, 560]], { wash: '#7a5a4a', washA: 1, w: 1.6, col: '#3a2a20' });
          rect(x + 300, 240, 40, 320, { wash: '#8a4a3a', washA: 1, w: 1.6, col: '#3a1a10' }); ell(x + 320, 236, 26, 8, { wash: '#5a2a1a', washA: 1, w: 1.4, col: '#3a1a10' }); } });
      lay(2.9, () => { push(1350, 830, 0.85); rect(-480, -200, 520, 170, { wash: '#2a2a2a', washA: 1, w: 2.4, col: '#000' }); rect(40, -270, 140, 240, { wash: '#3a2a2a', washA: 1, w: 2, col: '#000' }); rect(-420, -300, 60, 100, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' });
          for (const wx of [-380, -250, -120]) ell(wx, -20, 46, 46, { wash: '#8a2a1e', washA: 1, w: 3, col: '#000' }); for (let q = 0; q < 2; q++) rect(220 + q * 320, -230, 300, 200, { wash: '#4a5a3a', washA: 1, w: 2.4, col: '#1a1a1a' }); for (let q = 0; q < 2; q++) for (const wx of [60, 240]) ell(220 + q * 320 + wx, -20, 30, 30, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); pop();
        pencil([[-300, 836], [2400, 836]], { w: 5, col: '#3a3a3a', pass2: false }); for (let q = 0; q < 40; q++) rect(-300 + q * 70, 830, 40, 12, { wash: '#4a3a2a', washA: 1, line: false });
        for (let q = 0; q < 4; q++) wk(1060 + q * 90, 836, 0.42, t, q + 30, { armR: 'hips', face: 'calm', hatCol: '#2a2a2a' }); });
      lay(2.1, () => { for (const d of [-1, 1]) { rect(560 + d * 260 - 50, 420, 100, 520, { wash: '#9a4a32', washA: 1, w: 2.4, col: '#3a1a0a' }); for (let q = 0; q < 10; q++) pencil([[560 + d * 260 - 50, 440 + q * 50], [560 + d * 260 + 50, 440 + q * 50]], { w: 1.4, col: '#5a2a1a', pass2: false }); ell(560 + d * 260, 410, 60, 20, { wash: '#7a3a22', washA: 1, w: 2, col: '#3a1a0a' }); }
        for (let q = 0; q < 12; q++) pencil([[330 + q * 40, 930], [330 + q * 40, 520]], { w: 5, col: '#1e1e22', pass2: false }); pencil([[320, 540], [800, 540]], { w: 6, col: '#1e1e22', pass2: false }); pencil([[320, 900], [800, 900]], { w: 6, col: '#1e1e22', pass2: false });
        push(560, 690, 1, 0.03); rect(-130, -50, 260, 100, { wash: '#f4ead2', washA: 1, w: 2, col: L }); txt('ЗАБАСТОВКА', 0, -8, 34, { font: 'Osw', col: L1.red }); txt('ЗАВОД СТОИТ', 0, 28, 20, { font: 'Hand', col: L }); pop(); });
      lay(1.9, () => { vgrad(900, 1400, ['#6a5a4a', '#4a3e34']); const r = rng(9720); for (let q = 0; q < 60; q++) { const x = r() * 2600 - 300, y = 920 + r() * 240; ell(x, y, 24, 10, { wash: '#5a4a3c', washA: 0.8, w: 1, col: '#2a2018' }); } for (let q = 0; q < 4; q++) ell(200 + q * 500, 1000 + (q % 2) * 50, 120, 18, { wash: '#8a96a8', washA: 0.6, line: false }); });
      lay(1.45, () => { push(1000, 1000, 1); blob([[-40, 0], [-44, -110], [44, -110], [40, 0]], { wash: '#4a4a4a', washA: 1, w: 2.4, col: '#000' }); for (let q = 0; q < 3; q++) pencil([[-44, -30 - q * 30], [44, -30 - q * 30]], { w: 2, col: '#2a2a2a', pass2: false });
          poly([[-30, -110], [-8, -170 - flick(t, 2) * 20], [6, -120], [20, -180 - flick(t, 5) * 20], [34, -110]], { wash: '#ff9a40', washA: 0.95, line: false }); pop(); glow(1000, 870, 140, 'rgba(255,150,60,1)', 0.45); steamPuff(1000, 820, t, 3, 4, '#8a8a8a', 0.5);
        const P = [[640, 1], [760, -1], [880, 1], [1130, -1], [1250, 1], [1380, -1]]; P.forEach(([x, fl], i) => wk(x, 1000 + (i % 2) * 6, 0.92, t, i + 40, { flip: fl, armR: i % 2 ? 'hips' : 'hold', face: 'calm' }));
        for (let q = 0; q < 6; q++) { const ph = (t * 0.2 + q * 0.17) % 1; push(200 + q * 330 - ph * 200, 960 + ph * 100, 0.6, ph * 6); blob([[-10, 0], [0, -14], [10, 0], [0, 8]], { wash: ['#c8782a', '#a8502a', '#d8a838'][q % 3], washA: 1, w: 1, col: L }); pop(); } });
      lay(1.6, () => { lightPool(1000, 1000, 500, 60, 'rgba(255,160,80,1)', 0.18); motes(20, [600, 600, 1400, 1000], '#ffb070', t, 9721, { sp: -20, vx: 6, sz: 2.4, a: 0.6, add: true }); });
      lay(1, () => { castShadow(1530, 1000, 110, 230, 0.9, 0.3, '#1a1410'); cat(); });
      lay(0.72, () => { push(160, 1100, 1); rect(-150, -190, 300, 190, { wash: '#8a6a44', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 3; q++) pencil([[-150, -150 + q * 60], [150, -150 + q * 60]], { w: 2, col: '#4a3010', pass2: false }); pop(); lampPost(1840, 1100, 1.3, t, 0); });
      scr(() => { moodDark(W * 0.5, H * 0.55, 560, 1300, '#0a0806', 0.25);
        plaque(560, 270, 560, 120, 'ВСЕОБЩАЯ ЗАБАСТОВКА', 'ОКТЯБРЬ 1905 · СТОЯТ ЗАВОДЫ И ЖЕЛЕЗНЫЕ ДОРОГИ', { k: popK(t, S0.duma + 0.3, 0.35), size: 44, subSize: 22 });
        if (t > EV.dm_rev - 0.3) bigT('ПЕРВАЯ РЕВОЛЮЦИЯ · 1905–1907', 960, 450, 60, '#ffd8a0', { k: popK(t, EV.dm_rev - 0.3, 0.35) }); });
    } else if (sh === 1 || sh === 2) { const raise = t > EV.dm_duma;
      tauride(t, raise && sh === 1);
      lay(1, () => { castShadow(1530, 1000, 110, 230, 0.9, 0.26, '#2a1a0a'); cat(); });
      lay(0.72, () => { for (const x of [-60, 1980]) { rect(x - 70, -200, 140, 1400, { wash: '#f4f0e8', washA: 1, w: 3, col: '#6a6050' }); for (let k = -1; k <= 1; k++) pencil([[x + k * 30, -200], [x + k * 30, 1200]], { w: 2, col: '#c8c0b0', pass2: false }); }
        blob([[-200, 1100], [-200, 1020], [500, 1010], [700, 1100]], { wash: '#6a2a1a', washA: 1, w: 2.4, col: '#2a0a04' }); });
      lay(1.6, () => { rays(960, -50, 1.57, 0.8, 1200, 'rgba(255,246,220,1)', 0.08, 5, t); motes(18, [200, 100, 1700, 900], '#fff2d0', t, 9730, { sp: 3, vx: 3, sz: 2, a: 0.35, add: true }); });
      scr(() => { moodDark(W * 0.5, H * 0.5, 600, 1300, '#0a0806', 0.18);
        if (sh === 1) { const k = clamp((t - EV.dm_prom + 0.05) / 0.45); push(560, 400, 1); const hh = 380 * sm(k); rect(-260, -200, 520, hh + 20, { wash: '#f6ecd2', washA: 1, w: 3, col: L }); ell(-260, -200, 22, 22, { wash: '#d8c8a0', washA: 1, w: 2, col: L }); ell(260, -200, 22, 22, { wash: '#d8c8a0', washA: 1, w: 2, col: L });
          if (k > 0.4) { txt('МАНИФЕСТ', 0, -150, 40, { font: 'Osw', col: L1.red }); txt('17 ОКТЯБРЯ 1905', 0, -106, 26, { font: 'Osw', col: L }); }
          if (t > EV.dm_free) { const a = clamp((t - EV.dm_free) / 0.25); txt('✓ СВОБОДА СЛОВА', -10, -46, 28, { font: 'Hand', col: '#1a5a2a', a }); txt('✓ СОБРАНИЙ И СОЮЗОВ', -10, -6, 28, { font: 'Hand', col: '#1a5a2a', a }); }
          if (t > EV.dm_duma) { const a = clamp((t - EV.dm_duma) / 0.25); txt('✓ ГОСУДАРСТВЕННАЯ ДУМА', -10, 44, 30, { font: 'Hand', col: '#1a5a2a', a }); txt('ВЫБОРЫ · 1906', -10, 90, 24, { font: 'Osw', col: L, a }); } pop(); }
        else { const tip = sm(clamp((t - EV.dm_last) / 0.8)); push(0, 0, 1); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#0a0806'; ctx.fillRect(0, 0, W, H); ctx.restore(); pop();
          scales(760, 900, popK(t, EV.dm_last - 0.1, 0.35) * 1.3, tip); bigT('ПОСЛЕДНЕЕ СЛОВО — ЗА ЦАРЁМ', 760, 230, 62, '#ffe08a', { k: popK(t, EV.dm_last + 0.3, 0.35) });
          if (t > EV.dm_self - 0.2) txt('ЦАРЬ МОЖЕТ РАСПУСТИТЬ ДУМУ', 760, 300, 30, { font: 'Osw', col: '#f6ecd6', a: clamp((t - EV.dm_self + 0.2) / 0.3) }); } });
    } else { izbaRoom(t, clamp((t - EV.dm_crack) / 0.8), cat); }
    cut(t, EV.dm_prom - 0.1); cut(t, EV.dm_crack - 0.3);
  };
  DIR.duma = { outfit: 'director', light: { side: -1, rim: '#ffe0b0' }, grade: ['#5a4a3a', 0.06],
    act: () => [[S0.duma, 'talk'], [EV.dm_rev, 'shock'], [EV.dm_prom, 'awe'], [EV.dm_duma, 'grin'], [EV.dm_last, 'sideeye'], [EV.dm_self, 'suspicious'], [EV.dm_crack - 0.3, 'neutral'], [EV.dm_crack + 0.2, 'shock'], [EV.dm_tsar, 'annoyed']],
    pose: (t, u, b) => { const sh = dmShot(t);
      if (sh === 3) return Object.assign(b, { x: 420, y: 1000, s: 0.92, flip: false, look: [0.4, -0.5] });
      return Object.assign(b, { x: 1530, y: 1000, s: 0.95, flip: true, look: [-0.6, -0.2], point: sh === 1 && t > EV.dm_free, hand: sh === 1 && t > EV.dm_free ? [140, -290] : undefined }); },
    cam: () => [[S0.duma, 900, 540, 0.04], [EV.dm_rev, 960, 520, 0.1], [EV.dm_prom - 0.12, 1000, 520, 0.12], [EV.dm_prom - 0.1, 960, 560, 0.02], [EV.dm_last - 0.12, 960, 540, 0.08], [EV.dm_last - 0.1, 960, 540, 0.08],
      [EV.dm_crack - 0.32, 960, 540, 0.12], [EV.dm_crack - 0.3, 760, 520, 0.04], [EV.dm_crack + 0.2, 620, 480, 0.14, 'x'], [S1.duma, 640, 490, 0.16]] };
  TRANS_IN.duma = TR.tear(19);

  // ================= stavka — 1915: царь уезжает в Ставку, в столице императрица и слухи
  EV.sk_def = wtk('k3', 'поражений'); EV.sk_nik = wtk('k3', 'Николай'); EV.sk_cmd = wtk('k3', 'главнокомандующим'); EV.sk_go = wtk('k3', 'уезжает'); EV.sk_st = wtk('k3', 'Ставку');
  EV.sk_cap = wtk('k4', 'столице'); EV.sk_emp = wtk('k4', 'императрица'); EV.sk_rum = wtk('k4', 'слухи'); EV.sk_ras = wtk('k4', 'Распутина');
  const skShot = t => t < EV.sk_nik - 0.1 ? 0 : t < EV.sk_cap - 0.15 ? 1 : 2;
  WORLD.stavka = (t, u, cat) => { const sh = skShot(t);
    if (sh === 0) { const fr = sm(clamp((t - EV.sk_def + 0.4) / 1.4));
      lay(5, () => { vgrad(-400, 1300, ['#3a3428', '#4a4030']); for (let q = 0; q < 8; q++) rect(-300 + q * 320, -100, 300, 1300, { wash: q % 2 ? '#4a4030' : '#443a2c', washA: 1, w: 1.4, col: '#2a2418' }); });
      lay(3, () => { push(960, 420, 1); rect(-560, -300, 1120, 600, { wash: '#eadfc4', washA: 1, w: 10, col: '#5a3a1a' }); const fx = lerp(-160, 60, fr), FP = [[-40, -290], [-80, -150], [-20, -40], [-70, 80], [-10, 200], [-50, 290]].map(([x, y]) => [x + fx, y]);
          poly([[-550, -290], ...FP, [-550, 290]], { wash: '#9a9a94', washA: 0.5, line: false }); poly([[550, -290], ...FP, [550, 290]], { wash: '#d8a08a', washA: 0.4, line: false });
          for (let q = 0; q < 8; q++) pencil([[-540 + q * 140, -290], [-520 + q * 140, 290]], { w: 1, col: '#b8a888', a: 0.6, pass2: false }); for (let q = 0; q < 5; q++) pencil([[-550, -240 + q * 120], [550, -240 + q * 120]], { w: 1, col: '#b8a888', a: 0.6, pass2: false });
          txt('ГЕРМАНИЯ', -400, -258, 32, { font: 'Osw', col: '#3a3a3a' }); txt('АВСТРО-ВЕНГРИЯ', -370, 262, 26, { font: 'Osw', col: '#3a3a3a' }); txt('РОССИЯ', 300, 120, 52, { font: 'Osw', col: '#7a1e14' });
          ell(-140, -30, 10, 10, { wash: fr > 0.55 ? '#3a3a3a' : '#c8281e', washA: 1, w: 2, col: L }); txt('ВАРШАВА', -140, 6, 22, { font: 'Osw', col: L }); if (fr > 0.55) txt('ОСТАВЛЕНА', -140, 34, 18, { font: 'Hand', col: '#c8281e' });
          pencil(FP, { w: 8, col: '#c8281e', pass2: false }); txt('ФРОНТ', FP[0][0] + 60, -250, 26, { font: 'Osw', col: '#c8281e' });
          for (let q = 0; q < 4; q++) { const y = -170 + q * 110, x0 = -500, x1 = FP[1 + q][0] - 30; pencil([[x0, y], [x1, y + 10]], { w: 12, col: '#3a3a4a', a: 0.85, pass2: false }); poly([[x1, y - 18], [x1 + 36, y + 10], [x1, y + 38]], { wash: '#3a3a4a', washA: 1, w: 1, col: '#000' }); }
          txt('1915', 430, 230, 40, { font: 'Osw', col: '#5a3a1a' }); pop(); glow(960, 420, 500, 'rgba(255,220,160,1)', 0.12); });
      lay(1.9, () => { vgrad(880, 1400, ['#5a3a24', '#3a2414']); for (let q = 0; q < 10; q++) pencil([[-300, 910 + q * 30], [2300, 904 + q * 32]], { w: 2, col: '#2a1608', a: 0.5, pass2: false }); });
      lay(1.45, () => { for (let q = 0; q < 4; q++) human(620 + q * 200, 990, 0.82, t, { body: '#7a7458', bodyD: '#4a4630', trim: '#d8a838', skin: '#e8c4a0', hat: 'cap', hatCol: '#5a5640', legs: '#3a3a2a', beard: q % 2 ? 'short' : undefined, armR: q === 1 ? 'point' : 'hold', prop: q === 2 ? 'paper' : undefined, seed: 9800 + q, face: 'calm', flip: q > 1 ? -1 : 1 });
        push(960, 980, 1); rect(-420, -150, 840, 24, { wash: '#6a4a2a', washA: 1, w: 2.4, col: L }); for (const d of [-1, 1]) rect(d * 390 - 12, -126, 24, 126, { wash: '#4a2a14', washA: 1, w: 2, col: L }); rect(-300, -170, 600, 22, { wash: '#d8ccaa', washA: 1, w: 1.6, col: L }); candle(300, -150, 1.0, t, 4, 1); pop();
        push(1500, 980, 1); rect(-60, -120, 120, 110, { wash: '#4a3a2a', washA: 1, w: 2, col: L }); ell(-20, -140, 20, 12, { wash: '#1a1a1a', washA: 1, w: 1.4, col: L }); pencil([[-20, -140], [40, -160]], { w: 3, col: '#1a1a1a', pass2: false }); pop(); });
      lay(1.6, () => lightPool(960, 980, 600, 70, 'rgba(255,210,150,1)', 0.18));
      lay(1, () => { castShadow(1540, 1000, 110, 230, 0.9, 0.3, '#1a1008'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 200], [100, 160], [160, 1100]], { wash: '#3a2a3a', washA: 1, w: 3, col: '#0a0408' }); push(1820, 1100, 1); rect(-120, -240, 240, 240, { wash: '#4a3a24', washA: 1, w: 2.4, col: L }); pop(); });
      scr(() => { moodDark(W * 0.5, H * 0.45, 520, 1250, '#060404', 0.35); bigT('1915 · ТЯЖЁЛЫЕ ПОРАЖЕНИЯ', 960, 860, 54, '#ffd0a0', { k: popK(t, EV.sk_def, 0.35) }); });
    } else if (sh === 1) { const go = clamp((t - EV.sk_go) / 2.2), tx = 1180 + sm(go) * go * 900;
      lay(8, () => { vgrad(-400, 1200, ['#a8b4c8', '#d8dce4', '#ece4d8']); });
      lay(4.4, () => { sil([[-600, 720], [-600, 560], [200, 540], [700, 560], [1400, 530], [2600, 560], [2600, 720]], '#7a8a7a', 1); for (let q = 0; q < 10; q++) { push(-200 + q * 260, 600, 0.8); poly([[-40, 0], [0, -180], [40, 0]], { wash: '#4a6a4a', washA: 1, w: 1.4, col: '#2a3a2a' }); pop(); } });
      lay(2.8, () => { push(520, 760, 1); rect(-360, -300, 720, 300, { wash: '#e8d8b0', washA: 1, w: 2.4, col: '#4a3a24' }); poly([[-390, -300], [0, -420], [390, -300]], { wash: '#6a8a6a', washA: 1, w: 2.4, col: '#2a3a2a' }); windows(-320, -260, 640, 200, 6, 2, 9810, 0.2, '#ffd98a', '#ffcf80', 0.9);
          ell(0, -350, 40, 40, { wash: '#f6f2ea', washA: 1, w: 2.4, col: L }); pencil([[0, -350], [0, -380]], { w: 3, col: L, pass2: false }); pencil([[0, -350], [20, -350]], { w: 3, col: L, pass2: false }); rect(-150, -60, 300, 40, { wash: '#2a3a5a', washA: 1, w: 2, col: L }); txt('ЦАРСКОЕ СЕЛО', 0, -38, 24, { font: 'Osw', col: '#f2d27a' }); pop(); });
      lay(2.1, () => { for (let q = 0; q < 8; q++) { const x = -100 + q * 300; pencil([[x, 900], [x, 420]], { w: 9, col: '#3a4a3a', pass2: false }); } rect(-300, 400, 2600, 26, { wash: '#4a5a4a', washA: 1, w: 2, col: '#1a2a1a' }); poly([[-300, 400], [2300, 400], [2300, 360], [-300, 360]], { wash: '#6a7a6a', washA: 1, w: 2, col: '#1a2a1a' });
        for (let q = 0; q < 5; q++) sold(200 + q * 90, 900, 0.5, t, q, { armR: 'wave', prop: undefined, flip: 1 }); push(1780, 900, 0.55); rect(-70, -80, 140, 80, { wash: '#8a6a3a', washA: 1, w: 2, col: L }); rect(-50, -130, 100, 50, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); pop(); human(1700, 900, 0.5, t, { body: '#2a2a34', hat: 'cap', hatCol: '#2a2a34', armR: 'hold', prop: 'basket', seed: 9820 }); });
      lay(1.9, () => { vgrad(880, 1400, ['#a8a090', '#8a8270']); rect(-300, 880, 2600, 40, { wash: '#d8d0c0', washA: 1, w: 2, col: '#5a5040' }); for (let q = 0; q < 30; q++) rect(-300 + q * 90, 940, 50, 12, { wash: '#5a4a3a', washA: 1, line: false }); pencil([[-300, 935], [2400, 935]], { w: 4, col: '#4a4a4a', pass2: false }); pencil([[-300, 955], [2400, 955]], { w: 4, col: '#4a4a4a', pass2: false }); });
      lay(1.5, () => { push(tx, 930, 1); for (let q = 0; q < 3; q++) { const cx = -760 + q * 520; rect(cx - 240, -330, 480, 300, { wash: '#1e2e5a', washA: 1, w: 3, col: '#0a1020' }); rect(cx - 250, -346, 500, 22, { wash: '#2a3a6a', washA: 1, w: 2, col: '#0a1020' }); pencil([[cx - 240, -120], [cx + 240, -120]], { w: 4, col: '#d8a838', pass2: false });
          for (let w = 0; w < 5; w++) rect(cx - 200 + w * 84, -290, 56, 80, { wash: '#f2e0a8', washA: 0.85, w: 1.6, col: '#d8a838' }); for (const wx of [-160, 160]) ell(cx + wx, -20, 34, 34, { wash: '#2a2a2a', washA: 1, w: 2.4, col: '#000' }); }
        rect(820, -300, 260, 230, { wash: '#2a2a2a', washA: 1, w: 3, col: '#000' }); rect(940, -380, 120, 90, { wash: '#3a2a2a', washA: 1, w: 2, col: '#000' }); for (const wx of [860, 990]) ell(wx, -20, 46, 46, { wash: '#8a2a1e', washA: 1, w: 3, col: '#000' });
        for (let q = 0; q < 5; q++) { const ph = (t * 0.6 + q / 5) % 1; ell(1000 - ph * (200 + go * 300), -400 - ph * 160, 30 + ph * 70, 22 + ph * 50, { wash: '#f2f2f2', washA: 0.75 * (1 - ph), line: false }); }
        human(-240, -40, 0.85, t, { body: '#7a7458', bodyD: '#4a4630', trim: '#d8a838', skin: '#e8c4a0', hat: 'cap', hatCol: '#5a5640', legs: '#3a3a2a', beard: 'short', hair: '#7a5a3a', armR: 'wave', seed: 9830, face: 'calm' }); pop();
        for (let q = 0; q < 3; q++) human(300 + q * 150, 1000, 0.95, t, { body: q === 1 ? '#1e2e5a' : '#7a7458', bodyD: '#2a2a2a', trim: '#d8a838', skin: '#e8c4a0', hat: 'cap', hatCol: q === 1 ? '#1e2e5a' : '#5a5640', legs: '#2a2a2a', beard: q === 0 ? 'short' : undefined, armR: 'wave', seed: 9840 + q, face: 'calm', flip: 1 });
        push(860, 1000, 0.7); ell(0, -50, 50, 34, { wash: '#c8a070', washA: 1, w: 2, col: L }); ell(46, -80, 24, 20, { wash: '#c8a070', washA: 1, w: 2, col: L }); pencil([[-46, -60], [-80, -80 + Math.sin(t * 8) * 10]], { w: 6, col: '#c8a070', pass2: false }); for (const d of [-30, 30]) pencil([[d, -20], [d, 0]], { w: 8, col: '#c8a070', pass2: false }); pop(); });
      lay(1.6, () => { rays(300, -100, 1.0, 0.6, 1600, 'rgba(255,246,220,1)', 0.07, 5, t); motes(14, [0, 400, W, 1000], '#ffffff', t, 9850, { sp: -10, vx: 20, sz: 3, a: 0.4 }); });
      lay(1, () => { castShadow(1600, 1000, 110, 230, 0.9, 0.3, '#3a3020'); cat(); });
      lay(0.72, () => { pencil([[1880, 1100], [1880, 200]], { w: 24, col: '#3a4a3a', pass2: false }); push(1720, 330, 1); rect(-150, -40, 300, 80, { wash: '#f4ead2', washA: 1, w: 3, col: L }); txt('→ МОГИЛЁВ · СТАВКА', 0, 4, 28, { font: 'Osw', col: L }); pop(); pencil([[1720, 290], [1880, 260]], { w: 3, col: '#2a2a2a', pass2: false }); });
      scr(() => { moodDark(W * 0.5, H * 0.5, 600, 1300, '#0a0806', 0.15);
        if (t > EV.sk_cmd) plaque(600, 280, 560, 130, 'АВГУСТ 1915', 'ЦАРЬ — ВЕРХОВНЫЙ ГЛАВНОКОМАНДУЮЩИЙ', { k: popK(t, EV.sk_cmd, 0.35), size: 58, subSize: 24, band: '#d8c8a8' }); });
    } else { const rum = clamp((t - EV.sk_rum) / 0.3);
      lay(5, () => { vgrad(-400, 1300, ['#8a7a9a', '#a090b0']); for (let q = 0; q < 9; q++) { const x = -200 + q * 280; rect(x, 60, 240, 860, { wash: '#b8a4c8', washA: 1, w: 1.4, col: '#6a5a7a' }); for (let k = 0; k < 4; k++) ell(x + 120, 200 + k * 200, 50, 60, { wash: '#c8b8d8', washA: 0.8, w: 1, col: '#8a7a9a' }); } });
      lay(3, () => { push(560, 900, 1); rect(-170, -640, 340, 640, { wash: '#4a3a5a', washA: 1, w: 3, col: '#1a1020' }); rect(-150, -620, 300, 600, { wash: '#2a1e30', washA: 1, w: 2, col: '#1a1020' }); glow(0, -300, 220, 'rgba(255,220,170,1)', 0.25); pop();
        push(1180, 900, 1); rect(-150, -620, 300, 620, { wash: '#6a4a3a', washA: 1, w: 3, col: '#2a1a10' }); rect(-130, -600, 260, 600, { wash: '#0e0a10', washA: 1, w: 2, col: '#000' }); const op = 0.35 * sm(clamp((t - EV.sk_cap) / 0.8)); push(-130, -300, 1); poly([[0, -300], [260 * (1 - op), -280], [260 * (1 - op), 280], [0, 300]], { wash: '#7a5a46', washA: 1, w: 2.4, col: '#2a1a10' }); pop();
          if (op > 0.05) { blob([[-30, 0], [-60, -300], [-40, -440], [0, -470], [40, -440], [60, -300], [30, 0]], { wash: '#08060a', washA: 1, w: 1.6, col: '#000' }); ell(0, -480, 30, 38, { wash: '#08060a', washA: 1, w: 1.4, col: '#000' }); blob([[-24, -460], [24, -460], [16, -370], [0, -350], [-16, -370]], { wash: '#08060a', washA: 1, line: false });
            ell(-10, -486, 4, 3, { wash: '#d8d0b0', washA: 0.8 * op / 0.35, line: false }); ell(10, -486, 4, 3, { wash: '#d8d0b0', washA: 0.8 * op / 0.35, line: false }); } pop();
        push(1180, 210, 1); rect(-30, -30, 60, 30, { wash: '#c8a040', washA: 1, w: 1.6, col: L }); pop(); });
      lay(1.9, () => { vgrad(880, 1400, ['#6a4a5a', '#4a3040']); blob([[200, 940], [1700, 940], [1900, 1200], [0, 1200]], { wash: '#7a4a6a', washA: 0.8, w: 2, col: '#3a1a2a' }); for (let q = 0; q < 8; q++) ell(300 + q * 200, 1040, 60, 14, { wash: '#a86a8a', washA: 0.4, line: false }); });
      lay(1.45, () => { push(500, 990, 1); rect(-230, -170, 460, 26, { wash: '#6a3a2a', washA: 1, w: 2.4, col: L }); for (const d of [-1, 1]) rect(d * 200 - 14, -144, 28, 144, { wash: '#4a2a1a', washA: 1, w: 2, col: L });
          for (let q = 0; q < 5; q++) { push(-150 + q * 50, -178, 1, (q - 2) * 0.1); rect(-22, -6, 44, 14, { wash: '#f4ead2', washA: 1, w: 1.2, col: L }); pop(); } candle(160, -170, 1.0, t, 7, 1); ell(-110, -186, 22, 8, { wash: '#2a2a3a', washA: 1, w: 1.2, col: L }); pop();
        human(420, 990, 0.95, t, { body: '#5a4a6a', bodyD: '#2a1e3a', trim: '#d8c8e8', skin: '#ecd0b8', hair: '#8a5a3a', long: true, armR: 'hold', prop: 'paper', seed: 9860, face: 'calm', flip: 1 });
        for (let q = 0; q < 3; q++) human(820 + q * 110, 990, 0.82, t, { body: ['#1a1a2a', '#3a2a3a', '#f2ece0'][q], bodyD: '#0a0a10', skin: '#e8c4a0', hair: ['#5a3a2a', '#2a2a2a', '#d8b070'][q], long: q === 2, beard: q === 0 ? 'short' : undefined, armR: q === 1 ? 'point' : 'hold', seed: 9870 + q, face: q === 1 ? 'grin' : 'calm', flip: q === 1 ? 1 : -1 });
        if (rum > 0) for (let q = 0; q < 3; q++) { const x = 820 + q * 110, y = 680 - Math.sin(t * 3 + q) * 6, k = popK(t, EV.sk_rum + q * 0.15, 0.3); push(x, y, k); blob([[-56, -30], [56, -30], [60, 26], [10, 26], [-6, 50], [-4, 26], [-60, 26]], { wash: '#f6f2ea', washA: 1, w: 2, col: L }); txt(['шу-шу', '?!', 'говорят…'][q], 0, 0, 22, { font: 'Hand', col: L }); pop(); } });
      lay(1.6, () => { lightPool(500, 990, 360, 50, 'rgba(255,210,150,1)', 0.22); glow(660, 820, 120, 'rgba(255,200,120,1)', 0.35); motes(12, [300, 400, 1400, 900], '#ffd8a0', t, 9880, { sp: 3, vx: 2, sz: 2, a: 0.3, add: true }); });
      lay(1, () => { castShadow(1520, 1000, 110, 230, -0.9, 0.3, '#1a0e1a'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 100], [80, 60], [140, 1100]], { wash: '#5a2a4a', washA: 1, w: 3, col: '#1a0410' }); for (let q = 0; q < 5; q++) pencil([[-160 + q * 50, 120], [-140 + q * 56, 1100]], { w: 2, col: '#3a1028', pass2: false });
        push(1840, 1100, 1); rect(-80, -360, 160, 360, { wash: '#6a4a2a', washA: 1, w: 2.4, col: L }); ell(0, -380, 110, 70, { wash: '#4a6a3a', washA: 1, w: 2, col: '#1a2a10' }); pop(); });
      scr(() => { moodDark(W * 0.45, H * 0.55, 460, 1200, '#0a040c', 0.4);
        if (t > EV.sk_emp) plaque(500, 280, 480, 100, 'ИМПЕРАТРИЦА', 'АЛЕКСАНДРА ФЁДОРОВНА · ЦАРСКОЕ СЕЛО', { k: popK(t, EV.sk_emp, 0.35), size: 44, subSize: 20, col: L1.ink });
        if (t > EV.sk_ras) { const k = popK(t, EV.sk_ras, 0.35); push(1180, 170, k); rect(-160, -34, 320, 68, { wash: 'rgba(16,10,8,0.88)', washA: 1, w: 2, col: '#c8a040' }); txt('ГРИГОРИЙ РАСПУТИН', 0, 2, 28, { font: 'Osw', col: '#fff2d6' }); pop(); } });
    }
    cut(t, EV.sk_nik - 0.1); cut(t, EV.sk_cap - 0.15);
  };
  DIR.stavka = { outfit: 'voen', light: { side: -1, rim: '#ffe0b0' }, grade: ['#4a4a3a', 0.06],
    act: () => [[S0.stavka, 'annoyed'], [EV.sk_nik, 'talk'], [EV.sk_go, 'neutral'], [EV.sk_cap, 'suspicious'], [EV.sk_rum, 'sideeye']],
    pose: (t, u, b) => { const sh = skShot(t);
      if (sh === 0) return Object.assign(b, { x: 1540, y: 1000, s: 0.95, flip: true, noHat: true, look: [-0.6, -0.4] });
      if (sh === 1) return Object.assign(b, { x: 1600, y: 1000, s: 0.95, flip: true, noHat: true, look: [-0.5, -0.2], hand: t > EV.sk_go ? [120, -330 + Math.sin(t * 10) * 12] : undefined });
      return Object.assign(b, { x: 1520, y: 1000, s: 0.95, flip: true, noHat: true, look: [-0.8, -0.2] }); },
    cam: () => [[S0.stavka, 960, 500, 0.06], [EV.sk_nik - 0.12, 960, 470, 0.14], [EV.sk_nik - 0.1, 900, 560, 0.04], [EV.sk_go, 1000, 540, 0.08, 'x'], [EV.sk_cap - 0.17, 1100, 540, 0.1], [EV.sk_cap - 0.15, 900, 540, 0.04], [EV.sk_ras, 1060, 500, 0.12, 'x'], [S1.stavka, 1080, 500, 0.14]] };
  TRANS_IN.stavka = TR.whip(-1);

  // ================= bread — февраль 1917, Петроград
  EV.br_feb = wtk('k5', 'Февраль'); EV.br_bread = wtk('k5', 'Хлеб'); EV.br_have = wtk('k5', 'есть'); EV.br_cant = wtk('k5', 'довезти'); EV.br_cap = wtk('k5', 'столицы');
  EV.br_rum = wtk('k6', 'ползёт'); EV.br_card = wtk('k6', 'карточкам'); EV.br_q = wtk('k6', 'очереди'); EV.br_8 = wtk('k6', 'восьмая');
  const brShot = t => t < EV.br_bread - 0.1 ? 0 : t < LS('k6') - 0.05 ? 1 : 2;
  function granary(t) { vgrad(0, H, ['#e8c878', '#f2dca0', '#c8a058']); glow(300, 160, 360, 'rgba(255,240,190,1)', 0.6);
    for (let q = 0; q < 14; q++) pencil([[-50 + q * 70, 740], [-30 + q * 70, 640 + Math.sin(t * 2 + q) * 8]], { w: 4, col: '#b8862a', pass2: false });
    push(380, 760, 1); rect(-300, -300, 600, 300, { wash: '#9a6a3a', washA: 1, w: 3, col: '#3a2410' }); poly([[-340, -300], [0, -470], [340, -300]], { wash: '#7a4a2a', washA: 1, w: 3, col: '#3a2410' }); for (let q = 0; q < 10; q++) pencil([[-300 + q * 60, -300], [-300 + q * 60, 0]], { w: 2, col: '#5a3a1a', pass2: false }); rect(-110, -220, 220, 220, { wash: '#2a1a0a', washA: 1, w: 2, col: '#000' }); pop();
    blob([[160, 1000], [380, 820], [620, 1000]], { wash: '#d8a848', washA: 1, w: 2.4, col: '#6a4a10' }); for (let q = 0; q < 30; q++) ell(220 + (q * 37) % 360, 880 + (q * 53) % 110, 4, 3, { wash: '#a87a20', washA: 1, line: false });
    for (let q = 0; q < 6; q++) { push(80 + (q % 3) * 90, 1000 - Math.floor(q / 3) * 70, 1); blob([[-40, 0], [-44, -70], [-24, -86], [24, -86], [44, -70], [40, 0]], { wash: '#e8d8b0', washA: 1, w: 2, col: '#5a4a2a' }); pencil([[-20, -86], [20, -86]], { w: 3, col: '#5a4a2a', pass2: false }); pop(); }
    for (let q = 0; q < 2; q++) human(640 + q * 120, 1000, 0.8, t, { body: '#f2ece0', bodyD: '#8a6a4a', skin: '#d8a882', legs: '#6a5a4a', hat: q ? 'scarf' : 'cap', hatCol: q ? '#c83a2a' : '#4a3a2a', beard: q ? undefined : 'long', long: !!q, armR: 'hold', prop: q ? 'basket' : 'loaf', seed: 9900 + q, face: 'smile' }); }
  function railJam(t) { vgrad(0, H, ['#8a96aa', '#c8d0dc', '#e8ecf2']);
    for (let q = 0; q < 6; q++) pencil([[900 + q * 200, 0], [900 + q * 200, 700]], { w: 3, col: '#5a6070', a: 0.4, pass2: false }); pencil([[800, 120], [2000, 160]], { w: 2, col: '#3a3a3a', pass2: false });
    push(1360, 780, 0.9); rect(-300, -200, 380, 170, { wash: '#2a2a2a', washA: 1, w: 2.4, col: '#000' }); rect(80, -280, 160, 250, { wash: '#3a2a2a', washA: 1, w: 2, col: '#000' }); rect(-260, -310, 60, 110, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); for (const wx of [-220, -80, 40]) ell(wx, -20, 46, 46, { wash: '#6a2a1e', washA: 1, w: 3, col: '#000' });
      blob([[-320, -200], [-200, -236], [0, -220], [260, -290], [270, -270], [-320, -180]], { wash: '#f6f8fc', washA: 1, w: 1.6, col: '#8a90a8' }); pop();
    for (let q = 0; q < 2; q++) { push(1640 + q * 300, 780, 0.9); rect(-130, -230, 260, 200, { wash: '#6a3a2a', washA: 1, w: 2.4, col: '#1a0a04' }); blob([[-140, -230], [0, -270], [140, -230], [140, -210], [-140, -210]], { wash: '#f6f8fc', washA: 1, w: 1.6, col: '#8a90a8' }); pop(); }
    blob([[880, 1100], [880, 820], [1200, 760], [1600, 820], [2000, 760], [2000, 1100]], { wash: '#f2f4f8', washA: 1, w: 2.4, col: '#9aa0b8' }); for (let q = 0; q < 8; q++) pencil([[920 + q * 140, 860 + (q % 2) * 20], [1000 + q * 140, 850 + (q % 2) * 20]], { w: 2, col: '#9aa0b8', pass2: false });
    for (let q = 0; q < 2; q++) { const sw = Math.sin(t * 4 + q) * 0.4; human(1300 + q * 420, 900, 0.72, t, { body: '#3a3a44', bodyD: '#1a1a22', skin: '#e0b494', hat: 'fur', hatCol: '#3a2a1a', legs: '#2a2420', beard: 'short', armR: 'hold', seed: 9910 + q, face: 'calm', flip: -1 }); push(1300 + q * 420 + 40, 760, 0.72, sw); pencil([[0, 0], [60, 140]], { w: 5, col: '#6a4a2a', pass2: false }); rect(40, 130, 50, 30, { wash: '#8a8a8a', washA: 1, w: 1.6, col: L }); pop(); }
    motes(110, [800, 0, W, H], '#ffffff', t, 9915, { sp: 60, vx: -50, sz: 3.4, a: 0.85 }); }
  WORLD.bread = (t, u, cat) => { const sh = brShot(t);
    if (sh === 0) {
      lay(8, () => { vgrad(-400, 1200, ['#5a6482', '#9aa0b8', '#d8c8c0']); glow(960, 560, 600, 'rgba(255,200,160,1)', 0.18); });
      lay(4.6, () => { push(960, 640, 1); rect(-160, -120, 320, 120, { wash: '#d8d0b8', washA: 1, w: 1.6, col: '#5a5040' }); rect(-40, -260, 80, 140, { wash: '#d8d0b8', washA: 1, w: 1.6, col: '#5a5040' }); poly([[-10, -260], [10, -260], [0, -480]], { wash: '#d8b04a', washA: 1, w: 1.6, col: '#7a5a1a' }); pop(); sil([[-600, 700], [-600, 640], [2600, 640], [2600, 700]], '#8a8aa0', 1); });
      lay(2.6, () => { for (const [x, w, h, c, sd] of [[-300, 360, 760, '#c8a888', 9931], [60, 300, 700, '#b8a088', 9932], [360, 320, 740, '#c8b098', 9933], [1240, 320, 740, '#b8987a', 9934], [1560, 330, 760, '#d0b494', 9935], [1890, 300, 700, '#c0a080', 9936]]) tenement(x, 900, w, h, c, sd, 0.45);
        sign(220, 830, 260, 'КОНДИТЕРСКАЯ', '#3a1a2a'); sign(520, 830, 230, 'ГАЛАНТЕРЕЯ'); sign(1400, 830, 230, 'АПТЕКА', '#1a2a3a'); sign(1720, 830, 260, 'ПАССАЖЪ', '#3a2a1a'); for (const x of [700, 1220]) lampPost(x, 900, 0.95, t, 1); });
      lay(1.9, () => { snowGround(890, 9940, '#e2e4ee', '#b8bccc'); for (const y of [940, 980]) pencil([[-300, y], [2300, y]], { w: 4, col: '#5a5a62', pass2: false }); });
      lay(1.5, () => { const tx = 1500 - (t - S0.bread) * 160; push(tx, 960, 1); rect(-230, -230, 460, 200, { wash: '#c8402a', washA: 1, w: 3, col: '#2a0a04' }); rect(-230, -110, 460, 80, { wash: '#e8d090', washA: 1, w: 2, col: '#2a0a04' }); for (let w = 0; w < 5; w++) rect(-200 + w * 84, -210, 60, 80, { wash: '#ffe6a8', washA: 0.9, w: 1.6, col: '#2a0a04' });
          rect(-200, -270, 120, 40, { wash: '#1a1a1a', washA: 1, w: 1.6, col: '#000' }); txt('12', -140, -248, 26, { font: 'Osw', col: '#ffe6a8' }); pencil([[0, -230], [40, -330]], { w: 3, col: '#2a2a2a', pass2: false }); for (const wx of [-150, 150]) ell(wx, -20, 26, 26, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); pop(); glow(tx, 860, 200, 'rgba(255,220,160,1)', 0.3);
        push(420 + (t - S0.bread) * 90, 1000, 1); cart(0, 0, 0.6, t, { hcol: '#3a2418' }); pop();
        for (let q = 0; q < 5; q++) wk(160 + q * 330 + Math.sin(q) * 40, 1012, 0.9, t, q + 60, { flip: q % 2 ? -1 : 1, armR: 'swing' }); });
      lay(1, () => { castShadow(1460, 1000, 110, 230, 0.9, 0.28, '#2a2a3a'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 990], [300, 1000], [400, 1100]], { wash: '#e8ecf4', washA: 1, w: 2.4, col: '#8a90a8' }); lampPost(1860, 1100, 1.3, t, 1); });
      lay(0.8, () => snowfall(t, 9941, 70, 0.8));
      scr(() => { moodDark(W * 0.5, H * 0.55, 600, 1300, '#0a0a18', 0.2); MAPFLY.calendar(360, 300, 1917, popK(t, S0.bread + 0.2, 0.35), 1916, clamp((t - EV.br_feb) / 0.6), { sub: 'ФЕВРАЛЬ', s: 0.9 }); });
    } else if (sh === 1) {
      tornSplit(t, () => granary(t), () => railJam(t), 820);
      lay(1, () => { castShadow(860, 1000, 110, 230, 0.9, 0.26, '#2a2a3a'); cat(); });
      scr(() => { bigT('ХЛЕБ ЕСТЬ ✓', 400, 230, 60, '#fff2c0', { k: popK(t, EV.br_bread, 0.35) });
        if (t > EV.br_cant) { bigT('ДОВЕЗТИ НЕ МОГУТ ✗', 1380, 230, 60, '#ffd0c0', { k: popK(t, EV.br_cant, 0.35) }); plaque(1380, 330, 560, 64, 'ЗАНОСЫ · МОРОЗЫ · НЕ ХВАТАЕТ ВАГОНОВ', '', { k: popK(t, EV.br_cant + 0.4, 0.35), size: 26, col: L1.ink }); } });
    } else { const q8 = t > EV.br_q;
      lay(8, () => { vgrad(-400, 1200, ['#0e1428', '#1e2640', '#2e3050']); for (let q = 0; q < 30; q++) ell((q * 211) % 2200 - 100, (q * 97) % 400, 1.6, 1.6, { wash: '#ffffff', washA: 0.5, line: false }); });
      lay(4.6, () => { sil([[-600, 760], [-600, 520], [300, 520], [300, 440], [700, 440], [700, 520], [2600, 520], [2600, 760]], '#1a1e30', 1); windows(-500, 540, 2900, 200, 30, 2, 9950, 0.12, '#ffd98a', '#ffcf80', 0.7); push(1500, 520, 1); ell(0, -80, 90, 80, { wash: '#2a2e44', washA: 1, w: 1.4, col: '#0a0a14' }); pencil([[0, -160], [0, -220]], { w: 4, col: '#4a4e64', pass2: false }); pop(); });
      lay(2.6, () => { push(360, 900, 1); rect(-300, -620, 600, 620, { wash: '#6a4a3a', washA: 1, w: 3, col: '#1a0a04' }); windows(-270, -590, 540, 260, 4, 2, 9951, 0.3, '#ffd98a', '#ffcf80', 0.85);
          rect(-260, -280, 360, 210, { wash: '#ffd890', washA: 1, w: 3, col: '#2a1a0a' }); for (let q = 0; q < 6; q++) ell(-210 + q * 56, -140, 22, 14, { wash: '#c8863a', washA: 1, w: 1.4, col: '#4a2a0a' }); rect(130, -260, 110, 260, { wash: '#3a2214', washA: 1, w: 2.4, col: '#000' });
          rect(-240, -350, 480, 60, { wash: '#2a1a10', washA: 1, w: 2, col: '#000' }); txt('БУЛОЧНАЯ · ХЛѢБЪ', 0, -318, 32, { font: 'Osw', col: '#f2d27a' });
          push(270, -420, 1); ell(0, 0, 60, 44, { wash: 'rgba(0,0,0,0)', washA: 0, w: 12, col: '#d8a838' }); pencil([[-40, 10], [40, -20]], { w: 10, col: '#d8a838', pass2: false }); pencil([[40, 10], [-40, -20]], { w: 10, col: '#d8a838', pass2: false }); pop(); pop();
        glow(260, 720, 300, 'rgba(255,200,120,1)', 0.45); for (let q = 0; q < 12; q++) human(900 + q * 95, 880, 0.48, t, { body: ['#3a3040', '#2a2a34', '#4a3a30'][q % 3], skin: '#d8a882', hat: q % 2 ? 'scarf' : 'cap', hatCol: q % 2 ? ['#7a3a4a', '#4a5a7a'][q % 4 > 1 ? 1 : 0] : '#1a1a1a', long: !!(q % 2), seed: 9960 + q, face: 'calm', flip: -1 }); });
      lay(1.9, () => { snowGround(900, 9952, '#9aa0b8', '#5a6078'); lightPool(300, 940, 500, 80, 'rgba(255,200,120,1)', 0.25); lightPool(760, 960, 300, 60, 'rgba(255,220,160,1)', 0.2); });
      lay(1.45, () => { lampPost(760, 1000, 1.0, t, 1);
        const Q = [560, 660, 1180, 1290, 1400, 1510]; Q.forEach((x, i) => wk(x, 1000 + (i % 2) * 6, 0.9, t, i * 2 + 1, { flip: -1, armR: i === 2 ? 'hold' : 'down', prop: i === 2 ? 'basket' : undefined, face: t > EV.br_card && i < 4 ? 'shock' : 'calm' }));
        human(1610, 1000, 0.6, t, { body: '#5a3a2a', skin: '#e8c4a0', hat: 'cap', hatCol: '#2a2a2a', seed: 9970, face: 'calm', flip: -1 }); sold(1700, 1004, 0.9, t, 4, { flip: -1, prop: undefined, armR: 'down' });
        for (const [x, i] of Q.map((x, i) => [x, i])) steamPuff(x - 30, 680, t, i + 7, 3);
        if (t > EV.br_rum) for (let q = 0; q < 4; q++) { const k = popK(t, EV.br_rum + q * 0.28, 0.3), x = Q[q] + 10, y = 600 - (q % 2) * 30; if (k <= 0) continue; push(x, y, k); blob([[-70, -34], [70, -34], [74, 26], [14, 26], [-4, 52], [-2, 26], [-74, 26]], { wash: '#f6f2ea', washA: 1, w: 2, col: L }); txt(q < 2 ? 'ГОВОРЯТ…' : 'ПО КАРТОЧКАМ?!', 0, -2, q < 2 ? 22 : 20, { font: 'Hand', col: q < 2 ? L : L1.red }); pop(); } });
      lay(1.6, () => { rays(300, 640, 0.3, 0.6, 900, 'rgba(255,210,140,1)', 0.06, 4, t); });
      lay(1, () => { castShadow(1000, 1000, 110, 230, 0.9, 0.3, '#0a0a14'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 980], [200, 990], [360, 1100]], { wash: '#aab0c4', washA: 1, w: 2.4, col: '#5a6078' }); push(1860, 1100, 1); pencil([[0, 0], [0, -700]], { w: 22, col: '#2a2a30', pass2: false }); for (let q = 0; q < 3; q++) { push(0, -560 + q * 130, 1, (q - 1) * 0.06); rect(-70, -50, 140, 100, { wash: '#e8dcc0', washA: 1, w: 2, col: L }); txt('ОБЪЯВЛЕНIЕ', 0, -26, 14, { font: 'Osw', col: L }); for (let k = 0; k < 3; k++) pencil([[-50, -4 + k * 14], [50, -4 + k * 14]], { w: 1.2, col: '#6a5a4a', pass2: false }); pop(); } pop(); });
      lay(0.8, () => snowfall(t, 9953, 90, 0.85));
      scr(() => { moodDark(W * 0.5, H * 0.6, 560, 1300, '#04040c', 0.35);
        if (t > EV.br_card) bigT('ХЛЕБ — ПО КАРТОЧКАМ?', 760, 300, 60, '#ffe0a0', { k: popK(t, EV.br_card, 0.35) });
        if (q8) txt('ОЧЕРЕДИ — С НОЧИ, НА МОРОЗЕ', 760, 370, 30, { font: 'Osw', col: '#f6ecd6', a: clamp((t - EV.br_q) / 0.3) }); });
    }
    cut(t, EV.br_bread - 0.1); cut(t, LS('k6') - 0.05);
  };
  DIR.bread = { outfit: 'tulup', light: { side: -1, rim: '#ffd8a0' }, grade: ['#3a4060', 0.08],
    act: () => [[S0.bread, 'talk'], [EV.br_bread, 'proud'], [EV.br_cant, 'annoyed'], [LS('k6'), 'cold'], [EV.br_card, 'shock'], [EV.br_q + 0.4, 'cold'], [EV.br_8, 'neutral']],
    pose: (t, u, b) => { const sh = brShot(t);
      if (sh === 0) return Object.assign(b, { x: 1460, y: 1000, s: 0.95, flip: true, look: [-0.5, -0.3], walk: t * 6 });
      if (sh === 1) return Object.assign(b, { x: 860, y: 1000, s: 0.95, flip: t > EV.br_cant, look: [t > EV.br_cant ? -0.7 : 0.7, -0.2], point: true, hand: [140, -290] });
      return Object.assign(b, { x: 1000, y: 1000, s: 0.92, flip: true, frost: true, look: [-0.6, -0.1], squash: 0.03 * Math.sin(t * 30) }); },
    cam: () => [[S0.bread, 960, 520, 0.04], [EV.br_bread - 0.12, 960, 540, 0.1], [EV.br_bread - 0.1, 960, 540, 0.02], [LS('k6') - 0.07, 960, 540, 0.02], [LS('k6') - 0.05, 620, 560, 0.2], [EV.br_q, 960, 540, 0.03, 'x'], [EV.br_8, 900, 540, 0.08], [S1.bread, 900, 540, 0.1]] };
  TRANS_IN.bread = TR.dive(700, 520, '232,236,246');

  // ================= days8 — 23 февраля — 2 марта 1917
  EV.d8_23 = LS('k7'); EV.d8_w = wtk('k7', 'работницы'); EV.d8_fac = wtk('k7', 'заводы');
  EV.d8_27 = LS('k8'); EV.d8_sol = wtk('k8', 'солдаты'); EV.d8_ref = wtk('k8', 'отказываются'); EV.d8_join = wtk('k8', 'переходят');
  EV.d8_gen = LS('k9'); EV.d8_adv = wtk('k9', 'советуют'); EV.d8_abd = wtk('k9', 'отречься');
  EV.d8_flip = [0, 1, 2].map(i => lerp(EV.d8_fac + 0.4, EV.d8_27 - 0.15, i / 3));
  EV.d8_tg = [0, 1, 2, 3, 4].map(i => EV.d8_gen + 0.15 + i * 0.42);
  const d8Shot = t => t < EV.d8_27 - 0.1 ? 0 : t < EV.d8_gen - 0.1 ? 1 : 2;
  const D8 = [['23', 'ФЕВ'], ['24', 'ФЕВ'], ['25', 'ФЕВ'], ['26', 'ФЕВ'], ['27', 'ФЕВ'], ['28', 'ФЕВ'], ['1', 'МАР'], ['2', 'МАР']];
  const dayIdx = t => t < EV.d8_flip[0] ? 0 : t < EV.d8_flip[1] ? 1 : t < EV.d8_flip[2] ? 2 : t < EV.d8_27 - 0.1 ? 3 : t < EV.d8_gen ? 4 : t < EV.d8_abd ? 5 : 6;
  function dayStrip(t) { const di = dayIdx(t), k = popK(t, S0.days8 + 0.15, 0.35); if (k <= 0) return;
    push(960, 190, k); ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = 'rgba(16,10,8,0.85)'; ctx.fillRect(-380, -62, 760, 124); ctx.restore(); txt('ВОСЕМЬ ДНЕЙ', 0, -44, 20, { font: 'Osw', col: '#d8b04a' });
    D8.forEach(([d, m], i) => { const x = -315 + i * 90, on = i === di, past = i < di, red = i === 4 && di >= 4; rect(x - 38, -28, 76, 80, { wash: on ? (red ? '#c8281e' : '#f2d27a') : past ? '#8a7a6a' : '#f4ead2', washA: 1, w: 2, col: L });
      txt(d, x, 6, 34, { font: 'Osw', col: on ? (red ? '#ffffff' : L) : past ? '#3a2a1a' : L }); txt(m, x, 36, 16, { font: 'Osw', col: on && red ? '#ffffff' : '#4a3a2a' }); if (past) pencil([[x - 30, -20], [x + 30, 44]], { w: 3, col: '#3a2a1a', a: 0.6, pass2: false }); });
    pop(); }
  WORLD.days8 = (t, u, cat) => { const sh = d8Shot(t);
    if (sh === 0) { const m = (t - S0.days8) * 30, gate = sm(clamp((t - EV.d8_fac) / 0.8));
      lay(8, () => { vgrad(-400, 1200, ['#8a92a8', '#c8c8d0', '#e8dcd0']); });
      lay(4.6, () => { sil([[-600, 760], [-600, 540], [2600, 540], [2600, 760]], '#7a6a62', 1); for (let q = 0; q < 7; q++) { const x = -200 + q * 380; rect(x, 220, 44, 340, { wash: '#8a4a3a', washA: 1, w: 1.6, col: '#3a1a10' }); const sm_ = t < EV.d8_fac ? 1 : 0.3; for (let k = 0; k < 3; k++) { const ph = (t * 0.25 + k / 3 + q * 0.2) % 1; ell(x + 22 + ph * 80, 200 - ph * 160, 24 + ph * 50, 16 + ph * 30, { wash: '#7a7a80', washA: 0.5 * sm_ * (1 - ph), line: false }); } } });
      lay(2.4, () => { rect(-300, 420, 1400, 480, { wash: '#9a4a32', washA: 1, w: 2.4, col: '#3a1a0a' }); for (let q = 0; q < 14; q++) pencil([[-300, 440 + q * 34], [1100, 440 + q * 34]], { w: 1.2, col: '#6a2a1a', pass2: false }); windows(-260, 460, 1300, 200, 10, 2, 9980, 0.25, '#ffd98a', '#ffcf80', 0.85);
        push(1300, 900, 1); for (const d of [-1, 1]) rect(d * 220 - 40, -440, 80, 440, { wash: '#8a3a2a', washA: 1, w: 2.4, col: '#2a0a04' }); rect(-200, -470, 400, 50, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); txt('ЗАВОДЪ', 0, -444, 30, { font: 'Osw', col: '#f2d27a' });
          for (const d of [-1, 1]) { push(d * 180, -380, 1, 0, d < 0 ? 1 : -1); const w = 180 * (1 - gate * 0.85); for (let q = 0; q < 8; q++) pencil([[q * w / 8, 0], [q * w / 8, 370]], { w: 5, col: '#1e1e22', pass2: false }); pencil([[0, 10], [w, 10]], { w: 6, col: '#1e1e22', pass2: false }); pop(); }
          for (let q = 0; q < 6; q++) { const k = clamp(gate * 1.4 - q * 0.12); if (k > 0) wk(-120 + q * 50 + k * (260 + q * 40), 0, 0.62, t, q + 70, { hat: 'cap', long: false, armR: q % 2 ? 'up' : 'swing', face: 'smile', flip: 1 }); } pop(); });
      lay(1.9, () => snowGround(900, 9990, '#e6e8f0', '#bcc0d0'));
      lay(1.45, () => { crowd(-400 + m, 700 + m, 905, 24, t, 9991, { s: 1.1, dy: 30, cols: ['#4a2a3a', '#3a3a4a', '#5a3a2a', '#2a3040', '#6a2a3a'] });
        push(240 + m, 1000, 1); for (const d of [-1, 1]) pencil([[d * 170, 0], [d * 170, -420]], { w: 7, col: '#6a4424', pass2: false }); const wv = Math.sin(t * 2.4) * 8; blob([[-170, -410], [170, -410 + wv], [170, -300 + wv], [-170, -300]], { wash: '#f4ece0', washA: 1, w: 2.4, col: L }); txt('ХЛЕБА!', 0, -356 + wv / 2, 48, { font: 'Osw', col: L1.red }); pop();
        for (let q = 0; q < 6; q++) wk(60 + q * 130 + m, 1000 + (q % 2) * 6, 0.92, t, q * 3 + 1, { armR: q === 2 ? 'up' : q === 4 ? 'wave' : 'swing', face: 'angry' });
        for (let q = 0; q < 6; q++) steamPuff(90 + q * 130 + m, 680, t, q + 30, 3); });
      lay(1.6, () => { rays(1500, -100, 2.2, 0.6, 1400, 'rgba(255,240,220,1)', 0.06, 4, t); });
      lay(1, () => { castShadow(1000 + m, 1000, 110, 230, -0.9, 0.28, '#3a3a4a'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 1000], [300, 990], [420, 1100]], { wash: '#eef0f6', washA: 1, w: 2.4, col: '#8a90a8' }); lampPost(1860, 1100, 1.3, t, 0); for (let q = 0; q < 3; q++) pencil([[1500 + q * 80, 1100], [1496 + q * 80, 980]], { w: 9, col: '#3a3a40', pass2: false }); });
      lay(0.8, () => snowfall(t, 9992, 50, 0.7));
      scr(() => { moodDark(W * 0.5, H * 0.55, 600, 1300, '#0a0a18', 0.18); dayStrip(t);
        if (t > EV.d8_w) plaque(560, 340, 520, 110, '23 ФЕВРАЛЯ', 'ЖЕНСКИЙ ДЕНЬ · НА УЛИЦЫ ВЫХОДЯТ РАБОТНИЦЫ', { k: popK(t, EV.d8_w, 0.35), size: 52, subSize: 20, band: '#d8c8a8' });
        if (t > EV.d8_fac) bigT('ЗА НИМИ — ЗАВОДЫ', 1300, 360, 54, '#ffe0a0', { k: popK(t, EV.d8_fac, 0.35) }); });
    } else if (sh === 1) { const down = sm(clamp((t - EV.d8_ref) / 0.5)), go = sm(clamp((t - EV.d8_join) / 1.4));
      lay(8, () => { vgrad(-400, 1200, ['#7a8298', '#b8b8c4', '#d8ccc4']); });
      lay(4.4, () => { sil([[-600, 760], [-600, 560], [2600, 560], [2600, 760]], '#8a8a98', 1); for (let q = 0; q < 5; q++) { push(-100 + q * 520, 560, 0.9); rect(-200, -320, 400, 320, { wash: '#a8a094', washA: 1, w: 2, col: '#4a4a40' }); windows(-180, -300, 360, 260, 4, 3, 9993 + q, 0.15, '#ffd98a', '#ffcf80', 0.85); pop(); } });
      lay(2.4, () => { push(500, 900, 1); rect(-500, -420, 1000, 420, { wash: '#d8c8a0', washA: 1, w: 2.4, col: '#4a3a24' }); windows(-470, -390, 940, 260, 8, 2, 9995, 0.15, '#ffd98a', '#ffcf80', 0.85); rect(-110, -130, 220, 130, { wash: '#3a2a1a', washA: 1, w: 2.4, col: '#000' }); rect(-260, -470, 520, 50, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); txt('КАЗАРМЫ ГАРНИЗОНА', 0, -444, 28, { font: 'Osw', col: '#f2d27a' }); pop(); });
      lay(1.9, () => snowGround(900, 9996, '#e2e4ec', '#b4b8c8'));
      lay(1.45, () => { crowd(1150, 2300, 905, 22, t, 9997, { s: 1.1, dy: 30, cols: ['#4a2a3a', '#3a3a4a', '#5a3a2a', '#2a3040', '#6a2a3a'] });
        for (let q = 0; q < 4; q++) wk(1300 + q * 150, 1000 + (q % 2) * 6, 0.92, t, q * 2 + 3, { flip: -1, armR: go > 0.2 ? 'up' : 'hold', face: go > 0.2 ? 'smile' : 'calm' });
        for (let q = 0; q < 6; q++) { const x = 200 + q * 130 + go * (300 + q * 20); sold(x, 1000 + (q % 2) * 6, 0.92, t, q, { prop: undefined, armR: 'hold', flip: 1, face: go > 0.3 ? 'smile' : 'calm', hat: go > 0.4 && q % 2 ? undefined : 'cap' });
          push(x + 28, 930, 0.92, lerp(-0.08, 0.5, down)); pencil([[0, 80], [0, -190]], { w: 9, col: '#5a3a1e', pass2: false }); pencil([[0, -40], [0, -195]], { w: 4, col: '#7a7e84', pass2: false }); pencil([[3, -195], [3, -270]], { w: 3, col: '#c8ccd0', pass2: false }); pop(); }
        if (go > 0.2) for (let q = 0; q < 3; q++) { const ph = clamp((t - EV.d8_join - q * 0.3) / 1.2); if (ph <= 0 || ph >= 1) continue; push(300 + q * 260 + go * 300, 620 - Math.sin(ph * Math.PI) * 220, 1, ph * 8); blob([[-30, 0], [-26, -24], [26, -24], [30, 0]], { wash: '#56544a', washA: 1, w: 2, col: L }); pop(); } });
      lay(1.6, () => { motes(16, [0, 400, W, 1000], '#ffffff', t, 9998, { sp: 20, vx: -6, sz: 2.4, a: 0.5 }); });
      lay(1, () => { castShadow(1000, 1000, 110, 230, 0.9, 0.28, '#3a3a4a'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 990], [260, 1000], [380, 1100]], { wash: '#eef0f6', washA: 1, w: 2.4, col: '#8a90a8' }); push(1880, 1100, 1); rect(-100, -240, 200, 240, { wash: '#6a5a4a', washA: 1, w: 2.4, col: L }); poly([[-110, -240], [0, -320], [110, -240]], { wash: '#4a3a2a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 4; q++) pencil([[-100, -200 + q * 50], [100, -200 + q * 50]], { w: 3, col: '#c8b898', pass2: false }); pop(); });
      lay(0.8, () => snowfall(t, 9999, 40, 0.6));
      scr(() => { moodDark(W * 0.5, H * 0.55, 600, 1300, '#0a0a18', 0.2); dayStrip(t);
        if (t > EV.d8_ref) bigT('СОЛДАТЫ НЕ СТРЕЛЯЮТ', 760, 360, 62, '#ffe0a0', { k: popK(t, EV.d8_ref, 0.35) });
        if (t > EV.d8_join) plaque(760, 470, 640, 90, 'ГАРНИЗОН — С ВОССТАВШИМИ', '', { k: popK(t, EV.d8_join, 0.35), size: 40, col: L1.ink }); });
    } else {
      lay(5, () => { vgrad(-400, 1300, ['#2a2420', '#3a3028']); for (let q = 0; q < 7; q++) rect(-200 + q * 340, -100, 320, 1300, { wash: q % 2 ? '#3a3028' : '#342a22', washA: 1, w: 1.4, col: '#1a1410' });
        push(1400, 380, 1); rect(-160, -200, 320, 360, { wash: '#101828', washA: 1, w: 10, col: '#4a3a24' }); motes(16, [-150, -190, 150, 150], '#ffffff', t, 10001, { sp: 30, vx: -8, sz: 2.2, a: 0.7 }); pop(); });
      lay(1.9, () => { vgrad(880, 1400, ['#4a3020', '#2a1a10']); });
      lay(1.45, () => { push(760, 990, 1); rect(-420, -170, 840, 26, { wash: '#5a3a24', washA: 1, w: 2.4, col: L }); for (const d of [-1, 1]) rect(d * 390 - 12, -144, 24, 144, { wash: '#3a2414', washA: 1, w: 2, col: L });
          push(-240, -170, 1); rect(-90, -90, 180, 90, { wash: '#2a2a2a', washA: 1, w: 2.4, col: '#000' }); for (let q = 0; q < 10; q++) rect(-80 + q * 16, -30, 12, 18, { wash: '#e8e0d0', washA: 1, w: 1, col: '#000' }); ell(0, -110, 40, 26, { wash: '#a8822a', washA: 1, w: 2, col: '#4a3a0a' }); pop();
          const tape = clamp((t - EV.d8_gen) / 2.4); pencil([[-160, -250], [-60, -240 - tape * 40], [60, -200 + tape * 60], [200, -120 + tape * 120]], { w: 10, col: '#f4ead2', pass2: false });
          EV.d8_tg.forEach((tg, i) => { const f = clamp((t - tg) / 0.35); if (f <= 0) return; push(120 + (i % 3) * 30 - (1 - f) * 0, -180 - i * 10 - (1 - sm(f)) * 500, 1, (i - 2) * 0.12 + (1 - f) * 1.2); rect(-120, -70, 240, 140, { wash: '#f4ead2', washA: 1, w: 2, col: L }); txt('ТЕЛЕГРАММА', 0, -46, 20, { font: 'Osw', col: L });
            txt(['ФРОНТ 1', 'ФРОНТ 2', 'ФРОНТ 3', 'ФРОНТ 4', 'ФРОНТ 5'][i], 0, -16, 18, { font: 'Hand', col: '#4a3a2a' }); push(0, 30, 1, -0.15); rect(-90, -22, 180, 44, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: L1.red }); txt('ОТРЕЧЬСЯ', 0, 2, 26, { font: 'Osw', col: L1.red }); pop(); pop(); });
          ell(-360, -186, 60, 16, { wash: '#3a4a3a', washA: 1, w: 2, col: L }); rect(-380, -206, 40, 20, { wash: '#2a2a2a', washA: 1, line: false }); candle(320, -170, 1.1, t, 9, 1); pop();
        for (let q = 0; q < 2; q++) human(240 + q * 1180, 990, 0.88, t, { body: '#7a7458', bodyD: '#4a4630', trim: '#d8a838', skin: '#e8c4a0', hat: 'cap', hatCol: '#5a5640', legs: '#3a3a2a', beard: 'short', hair: '#c8c8c8', armR: 'hold', prop: 'paper', seed: 10010 + q, face: 'calm', flip: q ? -1 : 1 }); });
      lay(1.6, () => { lightPool(1080, 990, 400, 60, 'rgba(255,200,130,1)', 0.25); glow(1080, 820, 160, 'rgba(255,200,120,1)', 0.35); motes(10, [500, 500, 1400, 900], '#ffd8a0', t, 10020, { sp: 3, vx: 2, sz: 2, a: 0.3, add: true }); });
      lay(1, () => { castShadow(1560, 1000, 110, 230, 0.9, 0.3, '#0a0604'); cat(); });
      lay(0.72, () => { blob([[-200, 1100], [-200, 120], [90, 80], [150, 1100]], { wash: '#3a1a14', washA: 1, w: 3, col: '#0a0404' }); push(1860, 1100, 1); rect(-120, -260, 240, 260, { wash: '#4a3a24', washA: 1, w: 2.4, col: L }); pop(); });
      scr(() => { moodDark(W * 0.5, H * 0.55, 480, 1200, '#060404', 0.45); dayStrip(t);
        if (t > EV.d8_adv) bigT('КОМАНДУЮЩИЕ ФРОНТАМИ: «ОТРЕЧЬСЯ»', 960, 360, 52, '#ffe0a0', { k: popK(t, EV.d8_adv, 0.35) }); });
    }
    cut(t, EV.d8_27 - 0.1); cut(t, EV.d8_gen - 0.1);
  };
  DIR.days8 = { outfit: 'tulup', light: { side: 1, rim: '#ffe6c8' }, grade: ['#5a5a70', 0.06],
    act: () => [[S0.days8, 'talk'], [EV.d8_fac, 'awe'], [EV.d8_27, 'neutral'], [EV.d8_ref, 'shock'], [EV.d8_join, 'grin'], [EV.d8_gen, 'suspicious'], [EV.d8_abd, 'shock']],
    pose: (t, u, b) => { const sh = d8Shot(t), m = (t - S0.days8) * 30;
      if (sh === 0) return Object.assign(b, { x: 1000 + m, y: 1000, s: 0.95, flip: false, walk: t * 7, look: [0.5, -0.2] });
      if (sh === 1) return Object.assign(b, { x: 1000, y: 1000, s: 0.95, flip: false, look: [0.6, -0.3], hand: t > EV.d8_join ? [100, -350] : undefined });
      return Object.assign(b, { x: 1560, y: 1000, s: 0.95, flip: true, look: [-0.6, 0.1], hand: [130, -280] }); },
    cam: () => [[S0.days8, 820, 560, 0.04], [EV.d8_w, 760, 540, 0.1, 'x'], [EV.d8_fac, 1100, 520, 0.08, 'x'], [EV.d8_27 - 0.12, 1140, 520, 0.1], [EV.d8_27 - 0.1, 960, 560, 0.02], [EV.d8_ref, 900, 540, 0.1, 'x'], [EV.d8_gen - 0.12, 920, 540, 0.12], [EV.d8_gen - 0.1, 1000, 540, 0.06], [S1.days8, 1060, 520, 0.14]] };
  TRANS_IN.days8 = TR.ink(960, 540);

  // ================= finale — что её раскололо
  EV.fn_q = wtk('z1', 'раскололо'); EV.fn_plot = wtk('z1', 'заговор'); EV.fn_enemy = wtk('z1', 'враг');
  EV.fn_war = wtk('z2', 'Война'); EV.fn_bread = wtk('z2', 'Хлеб'); EV.fn_ref = wtk('z2', 'Реформы');
  EV.fn_bay = wtk('z3', 'штыки'); EV.fn_refuse = wtk('z3', 'отказались'); EV.fn_all = wtk('z3', 'Все'); EV.fn_8 = wtk('z3', 'восемь');
  EV.fn_cat = wtk('z4', 'кота'); EV.fn_9 = wtk('z4', 'девять'); EV.fn_emp = wtk('z4', 'империи'); EV.fn_one = wtk('z4', 'одна');
  SHAKES.push([EV.fn_8, 0.45, 12]);
  const PC = [700, 520], PR = 290;
  function catHead(x, y, s, col, on) { push(x, y, s); for (const d of [-1, 1]) poly([[d * 30, -16], [d * 36, -50], [d * 8, -28]], { wash: col, washA: 1, w: 2, col: L }); ell(0, 0, 36, 30, { wash: col, washA: 1, w: 2, col: L });
    for (const d of [-1, 1]) ell(d * 13, -4, 5, on ? 6 : 2, { wash: '#1a1a1a', washA: 1, line: false }); poly([[-5, 6], [5, 6], [0, 11]], { wash: '#e88a8a', washA: 1, line: false }); for (const d of [-1, 1]) pencil([[d * 14, 12], [d * 44, 8]], { w: 1.2, col: L, pass2: false }); pop(); }
  function callout(i, lab, x, y, t0, t, o = {}) { if (t < t0) return; const k = popK(t, t0, 0.35), c = plateCracks()[i], tip = c.P[c.P.length - 1], px = PC[0] + tip[0] * PR, py = PC[1] + tip[1] * PR, dim = o.dim ? 0.55 : 1;
    ctx.save(); ctx.globalAlpha = clamp(k) * dim; ctx.setLineDash([10, 8]); ctx.strokeStyle = '#e8a020'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
    push(x, y, k); ctx.save(); ctx.globalAlpha = dim; ctx.font = '700 40px Osw'; const w = ctx.measureText(lab).width + 50; ctx.fillStyle = 'rgba(16,10,8,0.9)'; ctx.fillRect(-w / 2, -34, w, 68); ctx.strokeStyle = '#e8a020'; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -34, w, 68); ctx.restore();
    txt(lab, 0, 2, 40, { font: 'Osw', col: '#fff2d6', a: dim }); pop(); }
  function crossed(lab, x, y, t0, t, t1) { if (t < t0 || t > t1 + 0.4) return; const k = popK(t, t0, 0.3), a = clamp((t1 + 0.4 - t) / 0.4), x2 = clamp((t - t0 - 0.35) / 0.3);
    push(x, y, k); plaque(0, 0, 300, 74, lab, '', { size: 38, col: L1.ink, s: 1 }); if (x2 > 0) { pencil([[-140, -30], [-140 + 280 * x2, 30]], { w: 8, col: L1.red, a, pass2: false }); pencil([[140, -30], [140 - 280 * x2, 30]], { w: 8, col: L1.red, a, pass2: false }); } pop(); }
  WORLD.finale = (t, u, cat) => {
    L1wagon(t, cat, { people: false, tab: { plate: false }, tx: 1500 });
    scr(() => { const k0 = popK(t, Math.max(S0.finale + 1.8, EV.fn_q - 0.2), 0.45), sh = clamp((t - EV.fn_8) / 1.3), dk = clamp((t - S0.finale - 0.2) / 0.6);
      ctx.save(); const gd = ctx.createLinearGradient(0, 0, W, 0); gd.addColorStop(0, 'rgba(6,4,10,0.72)'); gd.addColorStop(0.56, 'rgba(6,4,10,0.6)'); gd.addColorStop(0.7, 'rgba(6,4,10,0.12)'); gd.addColorStop(1, 'rgba(6,4,10,0.3)'); ctx.globalAlpha = dk; ctx.fillStyle = gd; ctx.fillRect(0, 0, W, H); ctx.restore(); glow(PC[0], PC[1], PR * 1.4, 'rgba(255,210,150,1)', 0.25 * clamp(k0) * (1 - sh));
      if (sh < 1) { const hi = t > EV.fn_all ? 0 : t > EV.fn_bay ? 2 : t > EV.fn_ref ? 6 : t > EV.fn_bread ? 8 : t > EV.fn_war ? 5 : 0, wob = t > EV.fn_q && t < EV.fn_q + 0.4 ? Math.sin((t - EV.fn_q) * 60) * 5 : 0;
        ctx.save(); ctx.globalAlpha = 0.45 * (1 - sh); ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(PC[0] + 12, PC[1] + PR + 26, PR * 0.85, 24, 0, 0, 6.3); ctx.fill(); ctx.restore();
        push(PC[0], PC[1], k0); push(-PC[0], -PC[1], 1); plateArt(PC[0] + wob, PC[1], PR, 8, { grow: 1, hi, hiAll: t > EV.fn_all, shatter: sh, rot: -0.04 }); pop(); pop(); }
      crossed('ЗАГОВОР', 250, 330, EV.fn_plot, t, EV.fn_war - 0.2); crossed('ОДИН ВРАГ', 250, 560, EV.fn_enemy, t, EV.fn_war - 0.2);
      if (t > Math.max(EV.fn_q, S0.finale + 1.9) && t < EV.fn_war) bigT('?', PC[0], PC[1] - PR - 40, 90, '#ffe08a', { k: popK(t, EV.fn_q, 0.3) });
      if (sh < 0.3) { const dimOf = t0 => t > EV.fn_all ? false : t > t0 + 1.8; const fa = 1 - clamp(sh / 0.3);
        ctx.save(); ctx.globalAlpha = fa; callout(4, 'ВОЙНА', 700, 880, EV.fn_war, t, { dim: dimOf(EV.fn_war) }); callout(7, 'ХЛЕБ', 1190, 430, EV.fn_bread, t, { dim: dimOf(EV.fn_bread) }); callout(5, 'РЕФОРМЫ', 230, 420, EV.fn_ref, t, { dim: dimOf(EV.fn_ref) }); callout(1, 'ШТЫКИ', 1190, 660, EV.fn_bay, t, { dim: dimOf(EV.fn_bay) }); ctx.restore(); }
      if (t > EV.fn_8 && t < EV.fn_cat - 0.1) { bigT('8 ДНЕЙ', PC[0], PC[1], 120, '#ffe08a', { k: popK(t, EV.fn_8 + 0.15, 0.35) }); txt('23 ФЕВРАЛЯ — 2 МАРТА 1917', PC[0], PC[1] + 90, 32, { font: 'Osw', col: '#f6ecd6', a: clamp((t - EV.fn_8 - 0.3) / 0.3) }); }
      if (t > EV.fn_cat) { const ka = popK(t, EV.fn_cat, 0.35); bigT('У КОТА', 420, 300, 48, '#fff2d6', { k: ka }); for (let i = 0; i < 9; i++) { const kk = popK(t, EV.fn_cat + 0.1 + i * 0.07, 0.3); if (kk > 0) catHead(170 + (i % 5) * 120, 400 + Math.floor(i / 5) * 110, kk * 0.95, ['#c89060', '#8a8a8a', '#d8a870'][i % 3], true); }
        bigT('9', 830, 450, 110, '#ffe08a', { k: popK(t, EV.fn_9, 0.35) }); }
      if (t > EV.fn_emp) { const ke = popK(t, EV.fn_emp, 0.35), fall = clamp((t - EV.fn_one) / 0.7); bigT('У ИМПЕРИИ', 420, 650, 48, '#fff2d6', { k: ke });
        push(320, 760 + sm(fall) * fall * 160, ke * 1.8, fall * 0.9); ctx.save(); ctx.globalAlpha = 1 - fall * 0.6; MAPFLY.ICON.crown(); ctx.restore(); if (t > EV.fn_one) pencil([[-14, -40], [4, -12], [-6, 6], [10, 30]], { w: 3, col: '#1a1a1a', pass2: false }); pop();
        bigT('1', 560, 770, 110, '#ff8a6a', { k: popK(t, EV.fn_one - 0.2, 0.35) }); } });
  };
  DIR.finale = { outfit: 'architect', light: { side: -1, rim: '#ffcf88' }, grade: ['#3a1a10', 0.12],
    act: () => [[S0.finale, 'suspicious'], [EV.fn_plot, 'sideeye'], [EV.fn_war, 'talk'], [EV.fn_bay, 'annoyed'], [EV.fn_8, 'shock'], [EV.fn_cat, 'smug'], [EV.fn_one, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 1500, y: 990, s: 1.0, flip: true, look: [-0.7, -0.1], point: t > EV.fn_war && t < EV.fn_8, hand: t > EV.fn_war && t < EV.fn_8 ? [140, -290] : t > EV.fn_cat ? [90, -330] : undefined, squash: t > EV.fn_8 && t < EV.fn_8 + 0.4 ? 0.1 * Math.sin((t - EV.fn_8) * 50) : b.squash }),
    cam: () => [[S0.finale, 960, 540, 0.04], [EV.fn_war, 940, 540, 0.08], [EV.fn_8, 900, 540, 0.12, 'x'], [EV.fn_cat, 960, 540, 0.06], [S1.finale, 960, 540, 0.08]] };
  TRANS_IN.finale = TR.flash('255,220,160');

  // ================= переходы карт (были жёсткие склейки)
  Object.assign(TRANS_IN, { sweden: TR.flash('255,240,210'), poltava: TR.whip(1), partition: TR.unroll(), march1812: TR.tear(21), retreat: TR.dive(960, 540, '240,244,250'), caucasus: TR.whip(-1),
    peak: TR.unroll(), crimea: TR.tear(23), transsib: TR.whip(1), tsushima: TR.dive(1200, 500, '200,220,240'), ww1: TR.flash('255,200,150') });
})();
