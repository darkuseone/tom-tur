/* 048 — s1 «Тысяча семьсот девятый: шведов разбили под Полтавой, а король Карл сбежал — сюда.» Карта-полёт MAPFLY №2.
   Вспышка после коня → бумажная карта над Полтавой, закат слева. Календарь «1709». «шведов разбили» — поп-ап боя без крови: русская линия
   в зелёных кафтанах, пушки в дыму, шведские шатры складываются, сине-жёлтое знамя падает. «король Карл» — Карла несут на носилках
   (раненая нога), рядом его драбанты. «сбежал» — пунктир Полтава → Бендеры, по нему катит карета, камера летит на юго-запад над степью.
   «сюда.» — булавки БЕНДЕРЫ и НОВЫЕ АНЕНЫ, османы встречают, щит-улика 1/7 «КАРЛ XII» зажигает первый ряд клеток. */
(() => {
  const L = AC.ink, s1 = LS('s1');
  EV.pl_cal = s1 + 0.15; EV.pl_battle = WT('s1', 'шведов'); EV.pl_flag = WT('s1', 'Полтавой,') + 0.2; EV.pl_king = WT('s1', 'король'); EV.pl_run = WT('s1', 'сбежал'); EV.pl_here = WT('s1', 'сюда.');
  const ROUTE = [POLT_LL, [34.2, 49.05], [32.6, 48.2], [31.0, 47.5], BEND_LL];
  const KEYS = [[S0.poltava, 34.5, 49.45, 300, 0.44, 0.03], [EV.pl_king + 0.2, 34.0, 49.2, 330, 0.46, 0.03], [EV.pl_run + 0.1, 33.6, 48.9, 210, 0.42, 0.02],
    [EV.pl_here, 30.0, 47.1, 220, 0.42, -0.02], [S1.poltava, 29.6, 46.95, 280, 0.44, -0.03]];

  function cannon(t, t0, flip) { push(0, 0, 1, 0, flip ? -1 : 1); const f = t - t0, kick = f > 0 && f < 0.3 ? Math.sin(f / 0.3 * Math.PI) * 14 : 0;
    [[-40, -26], [40, -26]].forEach(([wx, wy]) => { ell(wx - kick, wy, 26, 26, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#4a2a10' }); ell(wx - kick, wy, 6, 6, { wash: '#2a1a0a', washA: 1, line: false }); });
    poly([[-70 - kick, -30], [80 - kick, -58], [86 - kick, -40], [-60 - kick, -14]], { wash: '#3a3a3a', washA: 1, w: 2, col: L }); pop();
    if (f > 0 && f < 2.2) for (let q = 0; q < 5; q++) { const ph = clamp(f / 2.2 + q * 0.05), dx = (flip ? -1 : 1) * (100 + ph * 160 + q * 20); ell(dx, -60 - ph * 90 - q * 10, 30 + ph * 60, 24 + ph * 46, { wash: '#efe8dc', washA: 0.7 * (1 - ph), line: false }); } }
  function battle(t) {
    const fl = clamp((t - EV.pl_flag) / 0.5);
    for (let q = 0; q < 3; q++) human(-200 + q * 80, 0, 1, t, { body: '#2a5a3a', skin: '#ecc8a0', hat: 'tricorn', legs: '#b8302a', armR: 'hold', prop: 'stick', seed: 4820 + q, face: 'calm' });
    push(-330, 10, 0.9); cannon(t, EV.pl_battle + 0.1, false); pop(); push(-60, 20, 0.8); cannon(t, EV.pl_battle + 0.5, false); pop();
    tentS(260, -20, 0.55, t, { col: '#e8dcc0' }); push(370, -30, 0.45); ctx.transform(1, 0, 0, 1 - fl * 0.7, 0, 0); tentS(0, 0, 1, t, {}); pop();
    for (let q = 0; q < 3; q++) swede(160 + q * 90, 0, 1, t, 4823 + q, { armR: 'down', prop: undefined, face: 'shock', flip: 1, walk: undefined });
    push(470, 0, 1, fl * 1.3); pencil([[0, 0], [0, -200]], { w: 5, col: '#4a2a10', pass2: false }); poly([[0, -200], [90, -190], [90, -130], [0, -140]], { wash: AC.swe, washA: 1, w: 2, col: L }); pencil([[0, -168], [90, -162]], { w: 12, col: AC.sweY, pass2: false }); pencil([[36, -200], [36, -134]], { w: 12, col: AC.sweY, pass2: false }); pop();
    for (let q = 0; q < 4; q++) { const ph = (t * 0.3 + q / 4) % 1; ell(-120 + q * 140, -120 - ph * 120, 60 + ph * 50, 40 + ph * 30, { wash: '#ece4d6', washA: 0.35 * (1 - ph) * clamp((t - EV.pl_battle) / 0.3), line: false }); }
  }
  function litter(t) {                                                    // Карла несут на носилках: двое драбантов, король в синем мундире полулёжа
    const b = Math.sin(t * 6) * 4; pencil([[-170, -110 + b], [170, -110 - b]], { w: 7, col: '#5a3a1a', pass2: false }); rect(-110, -134 + b * 0.5, 220, 26, { wash: '#7a2a20', washA: 1, w: 2, col: L });
    swede(-190, 0, 1, t, 4827, { armR: 'up', armL: 'up', prop: undefined }); swede(190, 0, 1, t, 4828, { armR: 'up', prop: undefined, flip: -1 });
    push(0, -132 + b * 0.5, 0.85, -0.5); human(0, 0, 1, t, { body: AC.swe, skin: '#ecc8a0', legs: '#d8b830', armR: 'point', seed: 4829, face: 'calm', long: 0 }); pop();
    rect(-20, -150 + b, 120, 16, { wash: '#f2ece0', washA: 1, w: 1.4, col: L });
  }
  function coach(x, y, ang) { push(x, y, 0.95, 0); horse(70, 30, 0.45, FRAME / 30, { walk: FRAME / 30 * 9 }); rect(-90, -80, 120, 80, { wash: AC.swe, washA: 1, w: 2.4, col: L }); rect(-74, -66, 36, 30, { wash: '#ffe0a0', washA: 1, w: 1.4, col: L });
    poly([[-100, -80], [-30, -110], [40, -80]], { wash: '#1a2a5a', washA: 1, w: 2, col: L }); [[-70, 0], [10, 0]].forEach(([wx, wy]) => ell(wx, wy, 22, 22, { wash: '#4a2a10', washA: 1, w: 2, col: L })); pop(); }
  function welcome(t) { turk(-60, 0, 1, t, 4830, { armR: 'wave', prop: undefined, face: 'smile' }); turk(60, 0, 1, t, 4831, { flip: -1 }); tentS(200, 0, 0.6, t, { col: '#d84a3a', flag: AC.otto, flag2: '#f6e6c8' }); }

  WORLD.poltava = (t, u, cat) => {
    lay(1, () => scr(() => {
      const V = aneniMap(t, MAPFLY.fly(t, KEYS), { cy: 1240, fills: { MDA: [AC.gold, 0.6, ANN_LL] } }), zs = Math.min(1.2, Math.pow(V.z / 300, 0.8));
      const town = 1 - clamp((t - EV.pl_battle) / 0.3);
      if (town > 0) MAPFLY.stand(V, 34.3, 49.66, popK(t, S0.poltava + 0.2, 0.4) * town, 0.7 * zs, () => { treeA(-330, 0, 0.6, t, 4832); poplar(320, 0, 0.7, t, 4834); for (let q = 0; q < 3; q++) germanHouse(-220 + q * 150, 0, 0.32, t, { roof: AC.reed, wall: '#e8dcc4', seed: 4836 + q, trim: '#6a4a2a' });
        push(150, 0, 1); poly([[-60, 0], [-60, -160], [60, -160], [60, 0]], { wash: '#f2ece0', washA: 1, w: 2, col: L }); ell(0, -190, 46, 46, { wash: '#3a7a5a', washA: 1, w: 2, col: L }); pencil([[0, -236], [0, -280]], { w: 4, col: AC.goldD, pass2: false }); pop();
        for (let q = 0; q < 3; q++) swede(-120 + q * 120, 30, 0.9, t, 4840 + q, { flip: q === 2 ? -1 : 1 }); }, { sw: 380 });
      if (town > 0) MAPFLY.stand(V, 34.75, 49.48, popK(t, S0.poltava + 0.35, 0.4) * town, 0.6 * zs, () => { tentS(-150, 0, 0.8, t, {}); tentS(130, 0, 0.7, t, {}); human(0, 0, 1, t, { body: '#c8a040', skin: '#ecc8a0', hat: 'cap', legs: '#3a3024', armR: 'hold', prop: 'axe', seed: 4843, face: 'calm' }); }, { sw: 300 });
      MAPFLY.stand(V, 34.55, 49.52, popK(t, EV.pl_battle, 0.45), 0.72 * zs, () => battle(t), { sw: 420 });
      MAPFLY.stand(V, 33.55, 49.02, popK(t, EV.pl_king, 0.45), 0.75 * zs, () => litter(t), { sw: 240 });
      MAPFLY.pin(V, ...POLT_LL, 'ПОЛТАВА', popK(t, EV.pl_battle + 0.2), { col: AC.swe, left: true });
      const tip = MAPFLY.route(V, ROUTE, (t - EV.pl_run) / 1.0, { bend: 0.1, col: '#fff2d0', icon: (x, y, a) => coach(x, y, a) });
      MAPFLY.stand(V, 29.66, 46.72, popK(t, EV.pl_here, 0.45), 0.6 * zs, () => welcome(t), { sw: 200 });
      MAPFLY.pin(V, ...BEND_LL, 'БЕНДЕРЫ', popK(t, EV.pl_here), { col: AC.otto });
      MAPFLY.pin(V, ...ANN_LL, 'НОВЫЕ АНЕНЫ', popK(t, EV.pl_here + 0.25), { col: AC.gold, left: true, size: 34 });
      MAPFLY.weather(t, 'dust', 0.5 * clamp((t - EV.pl_run) / 0.3) * clamp((EV.pl_here + 0.3 - t) / 0.3), 8);
      MAPFLY.calendar(820, 760, '1709', popK(t, EV.pl_cal), undefined, 1, { sub: 'ПОЛТАВА', s: 0.9 });
      lightPool(260, 900, 700, 600, 'rgba(255,180,110,0.3)', 0.8); moodDark(900, 1500, 500, 1100, '#1a0c06', 0.35); MAPFLY.paper(0.8);
      shieldCheck(t, EV.pl_here + 0.1, 210, 1130, 1, [['УЛИКА 1/7', AC.otto, 34], ['КАРЛ XII', AC.ink, 30]], { s: 0.45 });
    }));
    lay(2.2, () => scr(() => { glow(60, 300, 520, 'rgba(255,170,90,0.9)', 0.4); rays(0, 260, 0.35, 0.5, 1400, 'rgba(255,200,140,1)', 0.08, 6, t); }));
    lay(1.5, () => motes(30, [0, 300, 1080, 1700], '#ffd8a8', t, 4835, { sp: 10, vx: 14, sz: 3, a: 0.4, wob: 20, add: true }));
    lay(1, () => { castShadow(840, 1730, 110, 280, 0.9, 0.28, '#2a140a'); cat(); });
    lay(0.7, () => { rect(-200, 1830, 1480, 200, { wash: '#4a2a14', washA: 1, w: 3, col: L }); push(150, 1850, 1, -0.05); for (let q = 0; q < 3; q++) rect(q * 70 - 100, -30 - q * 8, 60, 46, { wash: ['#e8dcc0', '#c8b088', '#a8743a'][q], washA: 1, w: 2, col: L }); pop();
      piece('knight', 420, 1880, 0.5, AC.blk); piece('pawn', 520, 1886, 0.4, AC.gold); push(1000, 1860, 1, 0.2); ell(0, 0, 60, 14, { wash: AC.goldD, washA: 1, w: 2, col: L }); pencil([[0, -4], [70, -40]], { w: 5, col: '#3a2410', pass2: false }); pop(); });
  };
  DIR.poltava = {
    outfit: 'karolin', light: { side: -1, rim: '#ffb880' }, grade: ['#6a3a18', 0.08],
    act: () => [[S0.poltava, 'awe'], [EV.pl_battle, 'shock'], [EV.pl_king, 'sideeye'], [EV.pl_run, 'smug'], [EV.pl_here, 'grin']],
    pose: (t, u, b) => { const w = clamp((t - EV.pl_run) / 0.9); return Object.assign(b, { x: lerp(900, 840, sm(w)), y: 1730, s: 0.85, flip: true, walk: w > 0 && w < 1 ? t * 9 : undefined, look: [0.5, -0.5], point: t > EV.pl_battle && t < EV.pl_here + 0.4, hand: [200, -400] }); },
    cam: () => [[S0.poltava, 540, 960, 0], [S1.poltava, 540, 960, 0]]
  };
  TRANS_IN.poltava = { a: 0, b: 0.32, fx(k, t, A, B) { scr(() => { ctx.drawImage(B, 0, 0); whiteOut(1 - sm(k), '255,244,216'); }); } };
})();
