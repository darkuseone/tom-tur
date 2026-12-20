/* L01 — эпоха Петра на месте событий.
   neva (1703): устье Невы на рассвете, болото, туман. Сваебойная копёр-баба, рабочие тянут канат, Пётр с чертежом на мостках,
     земляные бастионы будущей крепости, корабль на реке, лодки, костёр, бочки, брёвна. «закладывает» — баба падает (бум), флаг поднят;
     «Петербург» — столб-указатель. «на костях» — свет холодеет, туман густеет; «ста тысячах» — страница иностранного дневника «100 000»;
     «слух, завышены» — красный «?» и перечёркнуто; «сколько — не знает никто» — «МНОГО · ТОЧНО НЕИЗВЕСТНО».
   beard (1705): площадь у Кремля, солнечный день: глашатай с указом, цирюльник с огромными ножницами, очередь бояр, сбритые бороды,
     коза; «плати налог» — табло «НАЛОГ НА БОРОДУ»; «с котов за усы» — ножницы тянутся к Тому, Том прячет усы, один ус отстригает (гэг).
   deathbed (1725): спальня Петра ночью, свеча, полог, изразцовая печь, придворные шепчутся, в дверях — пустой трон;
     «умирает» — свеча гаснет; «Отдайте всё…» — лист с недописанной строкой, перо падает; «без правил» — к трону тянутся руки. */
(() => {
  const L = L1.ink;
  // ================= neva
  EV.nv_found = wtk('a3', 'закладывает'); EV.nv_spb = wtk('a3', 'Петербург.'); EV.nv_bones = wtk('a4', 'костях:'); EV.nv_100 = wtk('a4', 'ста'); EV.nv_rumor = LS('a5'); EV.nv_fact = wtk('a5', 'Факт:'); EV.nv_none = wtk('a5', 'никто.');
  SHAKES.push([EV.nv_found + 0.25, 0.25, 9]);
  function pileDriver(t) {                                                 // копёр: треногая рама, баба на канате, 4 рабочих тянут
    const cyc = (t - EV.nv_found) % 1.6, up = t < EV.nv_found ? 0.7 : cyc < 1.2 ? sm(cyc / 1.2) : 1 - sm((cyc - 1.2) / 0.12), by = -360 + 220 * (1 - up);
    pencil([[-120, 0], [0, -520]], { w: 14, col: '#6a4a2a', pass2: false }); pencil([[120, 0], [0, -520]], { w: 14, col: '#6a4a2a', pass2: false }); pencil([[0, -520], [40, 0]], { w: 12, col: '#5a3a1a', pass2: false });
    ell(0, -520, 22, 22, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); pencil([[0, -520], [0, by - 40]], { w: 3, col: '#c8b088', pass2: false }); pencil([[0, -520], [-260, -140]], { w: 3, col: '#c8b088', pass2: false });
    rect(-40, by - 40, 80, 70, { wash: '#4a3a2a', washA: 1, w: 2.4, col: L }); rect(-14, by + 30, 28, Math.max(10, -by - 30 - 60), { wash: '#8a6a3a', washA: 1, w: 2, col: L });
    if (t > EV.nv_found && cyc > 1.2 && cyc < 1.5) for (let q = 0; q < 6; q++) ell((q - 2.5) * 34, -20 - (cyc - 1.2) * 120, 20, 12, { wash: '#5a4a3a', washA: 0.7 * (1.5 - cyc) / 0.3, line: false });
    for (let q = 0; q < 4; q++) human(-200 - q * 70, 20 + q * 6, 0.95, t, { body: ['#8a6a4a', '#6a5a4a', '#9a7a5a', '#5a4a3a'][q], skin: '#d8a882', hat: q % 2 ? 'cap' : null, legs: '#3a3024', armR: 'up', armL: 'up', beard: q % 2 ? 'short' : null, seed: 5100 + q, face: up > 0.5 ? 'angry' : 'calm', flip: 1 });
  }
  function fortress(t) {                                                   // земляные бастионы, деревянная церковь в лесах, флаг
    poly([[-500, 0], [-420, -90], [-200, -100], [-120, -150], [60, -150], [140, -100], [380, -100], [460, 0]], { wash: '#6a7a5a', washA: 1, w: 2.4, col: '#2a3a2a' });
    hatch(pathOf([[-500, 0], [-420, -90], [460, -90], [460, 0]]), [-500, -150, 460, 0], { gap: 10, a: 0.3, col: '#2a3a1a', ang: 0.5, key: 5110 });
    rect(-40, -330, 80, 180, { wash: '#a8845a', washA: 1, w: 2, col: L }); poly([[-50, -330], [0, -460], [50, -330]], { wash: '#7a5a3a', washA: 1, w: 2, col: L }); pencil([[0, -460], [0, -560]], { w: 4, col: '#d8a838', pass2: false });
    for (let q = 0; q < 6; q++) { pencil([[-70 + q * 28, -150], [-70 + q * 28, -360]], { w: 3, col: '#5a3a1a', a: 0.8, pass2: false }); pencil([[-74, -180 - q * 32], [74, -180 - q * 32]], { w: 3, col: '#5a3a1a', a: 0.8, pass2: false }); }
    const fk = clamp((t - EV.nv_found) / 1.2); pencil([[300, -100], [300, -320]], { w: 5, col: '#4a2a10', pass2: false }); push(300, -320 + (1 - fk) * 180, 1); poly([[0, 0], [110, 6], [110, 70], [0, 64]], { wash: '#f6f2ea', washA: 1, w: 2, col: L }); pencil([[0, 0], [110, 70]], { w: 10, col: '#2a5ab8', pass2: false }); pencil([[110, 6], [0, 64]], { w: 10, col: '#2a5ab8', pass2: false }); pop();
  }
  function sailShip(x, y, s, t) { push(x, y + Math.sin(t * 1.3) * 4, s); blob([[-180, -20], [180, -30], [140, 40], [-140, 40]], { wash: '#5a3a1a', washA: 1, w: 2.6, col: L }); pencil([[-150, -6], [160, -16]], { w: 5, col: '#d8a838', pass2: false });
    [[-60, 260], [70, 300]].forEach(([mx, mh]) => { pencil([[mx, -20], [mx, -20 - mh]], { w: 6, col: '#3a2a1a', pass2: false }); for (let q = 0; q < 3; q++) blob([[mx - 80 + q * 8, -60 - q * 80], [mx + 80 - q * 8, -60 - q * 80], [mx + 70 - q * 8, -120 - q * 80], [mx - 70 + q * 8, -120 - q * 80]], { wash: '#efe6d2', washA: 1, w: 2, col: '#5a4a3a' }); });
    push(170, -340, 1); poly([[0, 0], [70, 6], [70, 46], [0, 40]], { wash: '#f6f2ea', washA: 1, w: 1.6, col: L }); pencil([[0, 0], [70, 46]], { w: 6, col: '#2a5ab8', pass2: false }); pencil([[70, 6], [0, 40]], { w: 6, col: '#2a5ab8', pass2: false }); pop(); pop(); }
  function diary(t) {                                                      // страница записок иностранца: «100 000» → «?» → «МНОГО · ТОЧНО НЕИЗВЕСТНО»
    const k = popK(t, EV.nv_100, 0.4); if (k <= 0) return; const rum = clamp((t - EV.nv_rumor) / 0.4), fact = t > EV.nv_fact;
    push(560, 400, clamp(k, 0, 1.2), -0.05); ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#0a0604'; ctx.fillRect(-250, -180, 520, 380); ctx.restore();
    rect(-260, -190, 520, 380, { wash: '#efe2c0', washA: 1, w: 3, col: L }); pencil([[0, -190], [0, 190]], { w: 3, col: '#a89070', pass2: false });
    for (let q = 0; q < 9; q++) { pencil([[-230, -140 + q * 30], [-30, -140 + q * 30]], { w: 1.6, col: '#7a6a4a', a: 0.6, pass2: false }); }
    txt('ЗАПИСКИ ИНОСТРАНЦА', 130, -150, 22, { font: 'Osw', col: '#5a3a1a' });
    if (!fact) { txt('100 000', 130, -20, 74, { font: 'Osw', col: '#3a1a0a' }); txt('погибших?', 130, 50, 30, { font: 'Hand', col: '#3a1a0a' });
      if (rum > 0) { pencil([[20, -10], [20 + 220 * rum, -40]], { w: 9, col: L1.red, pass2: false }); txt('?', 210, -80, 120, { font: 'Osw', col: L1.red, a: rum }); } }
    else { txt('МНОГО', 130, -40, 64, { font: 'Osw', col: '#1f7a3a' }); txt('точно —', 130, 30, 32, { font: 'Hand', col: '#3a1a0a' }); txt('НЕИЗВЕСТНО', 130, 80, 40, { font: 'Osw', col: '#1f7a3a' }); }
    pop();
  }
  WORLD.neva = (t, u, cat) => {
    const cold = clamp((t - EV.nv_bones) / 0.8) * (1 - 0.5 * clamp((t - EV.nv_fact) / 1.0));
    lay(9, () => { vgrad(-500, 1300, [lerpC('#e8c8b0', '#8a98b0', cold), lerpC('#c8c0c8', '#6a7890', cold), lerpC('#9aa8b0', '#4a5868', cold)]); glow(220, 420, 520, 'rgba(255,200,150,1)', 0.6 * (1 - cold * 0.7)); ell(220, 420, 70, 70, { wash: '#fff0d8', washA: 0.9 * (1 - cold * 0.6), line: false });
      for (let q = 0; q < 5; q++) ell(500 + q * 400 + (t * 6) % 400, 160 + (q % 2) * 70, 240, 40, { wash: '#f2e6e0', washA: 0.4, line: false }); });
    lay(5.5, () => { sil([[-600, 600], [-600, 540], [-300, 520], [0, 545], [400, 520], [900, 540], [1500, 515], [2000, 540], [2500, 525], [2500, 600]], '#6a7a7a', 1);
      for (let q = 0; q < 26; q++) { const x = -500 + q * 115, h = 50 + (q * 37 % 40); poly([[x - 20, 545], [x, 545 - h], [x + 20, 545]], { wash: '#4a5a5a', washA: 1, line: false }); }
      vgrad(560, 760, ['#8aa0a8', '#6a8088']); for (let q = 0; q < 14; q++) pencil([[-300 + q * 190, 600 + (q % 4) * 30], [-200 + q * 190, 600 + (q % 4) * 30]], { w: 3, col: '#c8d8e0', a: 0.5, pass2: false });
      push(1350, 580, 0.8); fortress(t); pop(); });
    lay(3.4, () => { sailShip(560, 640, 0.75, t); for (let q = 0; q < 2; q++) { push(1000 + q * 380 + Math.sin(t * 0.5 + q) * 30, 690, 0.7); blob([[-90, -10], [90, -10], [70, 20], [-70, 20]], { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (let r = 0; r < 3; r++) human(-50 + r * 50, -10, 0.45, t, { body: '#7a6a5a', skin: '#d8a882', armR: 'swing', seed: 5120 + q * 3 + r }); pencil([[-90, 0], [-150, 30]], { w: 4, col: '#5a3a1a', pass2: false }); pop(); }
      for (let q = 0; q < 3; q++) ell(400 + q * 600, 700, 400, 18, { wash: '#e8f0f2', washA: 0.25, line: false }); });
    lay(1.9, () => { vgrad(720, 1300, ['#6a5a3a', '#4a3a24']); for (let q = 0; q < 8; q++) ell(-200 + q * 320, 800 + (q % 3) * 30, 140, 22, { wash: '#8a9aa0', washA: 0.5, line: false });
      push(400, 880, 1); pileDriver(t); pop();
      push(1500, 860, 1); poly([[-140, 0], [0, -170], [140, 0]], { wash: '#c8b088', washA: 1, w: 2.4, col: L }); poly([[-30, 0], [0, -110], [30, 0]], { wash: '#3a2a1a', washA: 1, w: 2, col: L }); pop();
      push(1760, 880, 1); cart(0, 0, 1, t, {}); pop(); push(1180, 880, 1); for (let q = 0; q < 5; q++) rect(-150 + q * 8, -30 - q * 26, 300, 26, { wash: q % 2 ? '#a8845a' : '#8a6a3a', washA: 1, w: 2, col: L }); pop();
      push(900, 880, 0.9); for (let q = 0; q < 3; q++) ell((q - 1) * 30, -10, 16, 22, { wash: '#ff8a30', washA: 0.9, line: false }); glow(0, -30, 160, 'rgba(255,150,60,1)', 0.5 * flick(t, 3)); for (let q = 0; q < 3; q++) { const ph = (t * 0.4 + q / 3) % 1; ell(0, -60 - ph * 220, 20 + ph * 40, 16 + ph * 30, { wash: '#9a9a9a', washA: 0.4 * (1 - ph), line: false }); } pop(); });
    lay(1.4, () => { rect(-200, 930, 2400, 30, { wash: '#a8845a', washA: 1, w: 2, col: L }); for (let x = -180; x < 2200; x += 60) pencil([[x, 932], [x, 958]], { w: 2, col: '#5a3a1a', pass2: false });
      human(820, 940, 1.18, t, { body: '#2a5a3a', bodyD: '#123a20', trim: '#d8a838', skin: '#ecc8a0', hat: 'tricorn', hatCol: '#1a1a1a', legs: '#b8302a', armR: t > EV.nv_found ? 'point' : 'hold', prop: t > EV.nv_found ? undefined : 'scroll', hair: '#2a1a10', seed: 5130, face: t > EV.nv_bones ? 'calm' : 'grin', look: -0.4 });
      human(660, 945, 1.0, t, { body: '#7a1e22', skin: '#e8c4a0', hat: 'tricorn', legs: '#2a2a2a', armR: 'hold', prop: 'scroll', seed: 5131, face: 'calm' });
      human(1020, 945, 1.0, t, { body: '#6a5a4a', skin: '#d8a882', hat: 'cap', legs: '#3a3024', armR: 'hold', prop: 'axe', beard: 'short', seed: 5132, face: 'calm', flip: -1 });
      if (t > EV.nv_spb) { push(1180, 940, clamp(popK(t, EV.nv_spb, 0.4), 0, 1.2)); pencil([[0, 0], [0, -260]], { w: 10, col: '#5a3a1a', pass2: false }); poly([[-10, -250], [280, -250], [310, -215], [280, -180], [-10, -180]], { wash: '#c8a46a', washA: 1, w: 2.6, col: L }); txt('С.-ПЕТЕРБУРГЪ', 140, -215, 30, { font: 'Osw', col: '#3a1a0a' }); pop(); } });
    lay(1.6, () => { for (let q = 0; q < 4; q++) { const y = 560 + q * 70 + Math.sin(t * 0.3 + q) * 10; ell(960 + Math.sin(t * 0.1 + q) * 200, y, 1400, 40 + cold * 30, { wash: '#e8eef2', washA: 0.12 + cold * 0.15, line: false }); }
      rays(220, 420, 0.15, 0.4, 1800, 'rgba(255,214,170,1)', 0.08 * (1 - cold), 5, t); motes(30, [0, 300, W, 900], '#fff0e0', t, 5140, { sp: 6, vx: 10, sz: 2.4, a: 0.4, add: true }); });
    lay(1, () => { castShadow(1440, 990, 110, 260, -0.9, 0.3, '#1a1408'); cat(); });
    lay(0.72, () => { blob([[-200, 1100], [-200, 960], [200, 1000], [500, 1100]], { wash: '#3a2a14', washA: 1, w: 3, col: L });
      for (let q = 0; q < 16; q++) { const x = -120 + q * 26, h = 200 + (q * 53 % 120); pencil([[x, 1100], [x + Math.sin(t + q) * 10, 1100 - h]], { w: 4, col: '#6a7a3a', pass2: false }); }
      push(1800, 1080, 1); for (let q = 0; q < 3; q++) ell(q * 60 - 60, -30 - (q % 2) * 50, 40, 40, { wash: '#8a6a3a', washA: 1, w: 2.6, col: L }); pencil([[-120, -140], [-110, -280]], { w: 12, col: '#5a3a1a', pass2: false });
      push(-110, -290, 1); blob([[-26, 0], [24, -6], [30, 14], [-20, 16]], { wash: '#1a1a1e', washA: 1, w: 2, col: '#000' }); ell(24, -14, 14, 12, { wash: '#1a1a1e', washA: 1, w: 2, col: '#000' }); poly([[36, -14], [54, -10], [36, -8]], { wash: '#c8a040', washA: 1, w: 1, col: L }); pop(); pop(); });
    scr(() => { diary(t); moodDark(W * 0.5, H * 0.55, 500, 1300, '#0a0a14', 0.3 + cold * 0.25); });
  };
  DIR.neva = { outfit: 'preobr', light: { side: -1, rim: '#ffd8b0' }, grade: ['#4a5a6a', 0.08],
    act: () => [[S0.neva, 'awe'], [EV.nv_found, 'proud'], [EV.nv_bones, 'suspicious'], [EV.nv_100, 'shock'], [EV.nv_rumor, 'sideeye'], [EV.nv_fact, 'talk'], [EV.nv_none, 'annoyed']],
    pose: (t, u, b) => { const w = clamp((t - S0.neva - 0.2) / 1.4); return Object.assign(b, { x: lerp(1700, 1440, sm(w)), y: 990, s: 0.98, flip: true, walk: w > 0 && w < 1 ? t * 8 : undefined, look: [0.6, -0.2],
      prop: t > EV.nv_found && t < EV.nv_bones ? 'blueprint' : undefined, hand: t > EV.nv_found && t < EV.nv_bones ? [120, -250] : t > EV.nv_100 && t < EV.nv_rumor + 1 ? [150, -300] : undefined, point: t > EV.nv_100 && t < EV.nv_rumor + 1 }); },
    cam: () => [[S0.neva, 960, 540, 0.06], [EV.nv_found - 0.3, 700, 560, 0.16], [EV.nv_found + 0.2, 560, 520, 0.26, 'x'], [EV.nv_spb, 900, 560, 0.14], [EV.nv_bones, 960, 560, 0.1], [EV.nv_100, 900, 520, 0.2], [EV.nv_fact, 1000, 540, 0.16], [S1.neva, 1100, 560, 0.2]] };
  TRANS_IN.neva = TR.dive(1180, 380, '235,240,250');

  // ================= beard
  EV.bd_shave = wtk('a8', 'бреет'); EV.bd_want = wtk('a8', 'хочешь'); EV.bd_tax = wtk('a8', 'налог.'); EV.bd_cats = wtk('a9', 'котов'); EV.bd_snip = wtk('a9', 'усы') + 0.1; EV.bd_ok = wtk('a9', 'брали.');
  function kremlin(t) {                                                    // кремлёвская стена, шатровая башня, купола
    rect(-700, -260, 3400, 260, { wash: '#b8483a', washA: 1, w: 2.4, col: '#4a1a10' }); for (let x = -700; x < 2700; x += 60) poly([[x, -260], [x + 10, -300], [x + 25, -290], [x + 40, -300], [x + 50, -260]], { wash: '#b8483a', washA: 1, w: 1.8, col: '#4a1a10' });
    for (let x = -680; x < 2700; x += 44) for (let y = -240; y < 0; y += 30) pencil([[x + (y % 60 ? 22 : 0), y], [x + 40 + (y % 60 ? 22 : 0), y]], { w: 1.2, col: '#6a2418', a: 0.4, pass2: false });
    push(900, 0, 1); rect(-110, -560, 220, 560, { wash: '#c8503a', washA: 1, w: 2.4, col: '#4a1a10' }); rect(-80, -700, 160, 140, { wash: '#d8d0c0', washA: 1, w: 2, col: '#4a1a10' }); ell(0, -630, 50, 50, { wash: '#f2ead8', washA: 1, w: 2.4, col: '#2a1a10' });
    poly([[-90, -700], [0, -940], [90, -700]], { wash: '#2a6a4a', washA: 1, w: 2.4, col: '#0a2a1a' }); pencil([[0, -940], [0, -1000]], { w: 5, col: '#d8a838', pass2: false }); rect(-50, -240, 100, 240, { wash: '#3a1a10', washA: 1, w: 2, col: '#000' }); pop();
    [[1500, 0.8], [1720, 0.6]].forEach(([x, s]) => { push(x, -260, s); rect(-70, -200, 140, 200, { wash: '#f2ece0', washA: 1, w: 2, col: '#3a2a1a' }); ell(0, -240, 70, 80, { wash: '#d8a838', washA: 1, w: 2.4, col: '#5a3a08' }); poly([[-10, -310], [0, -340], [10, -310]], { wash: '#d8a838', washA: 1, w: 1.6, col: '#5a3a08' }); pop(); });
  }
  function barber(t) {                                                     // цирюльник с ножницами и боярин на табурете
    const sn = Math.abs(Math.sin(t * 9)) * 0.4; rect(-50, -110, 100, 110, { wash: '#7a5a3a', washA: 1, w: 2, col: L });
    human(0, -60, 1, t, { body: '#7a2a5a', bodyD: '#3a0a2a', trim: '#d8a838', skin: '#e8c4a0', hat: 'fur', hatCol: '#5a3a1a', legs: '#2a2a2a', long: 1, beard: t > EV.bd_shave + 0.4 ? null : 'long', hair: '#7a5a3a', seed: 5150, face: t > EV.bd_shave + 0.4 ? 'shock' : 'angry' });
    human(170, 0, 1.05, t, { body: '#f2ece0', skin: '#e8c4a0', hat: 'cap', hatCol: '#7a1e22', legs: '#3a3a3a', armR: 'point', seed: 5151, face: 'grin', flip: -1 });
    push(80, -230, 1, -0.4); for (const s of [-1, 1]) { push(0, 0, 1, s * sn); pencil([[0, 0], [-120, s * 10]], { w: 8, col: '#b8b8c0', pass2: false }); ell(20, s * 16, 14, 10, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#5a5a60' }); pop(); } pop();
    if (t > EV.bd_shave + 0.4) for (let q = 0; q < 4; q++) { const f = clamp((t - EV.bd_shave - 0.4 - q * 0.15) / 0.8); if (f > 0) { push(-40 + q * 24 + Math.sin(f * 9 + q) * 14, -190 + f * 190, 1, f * 2 + q); blob([[-8, -24], [8, -26], [12, 20], [-10, 24]], { wash: '#7a5a3a', washA: 1, w: 1.6, col: L }); pop(); } }
    rect(-30, -20, 60, 20, { wash: '#c8c0b0', washA: 1, w: 2, col: L }); ell(0, -24, 34, 10, { wash: '#e8e4dc', washA: 1, w: 1.6, col: L });
  }
  function goat(t, x) { push(x, 0, 1); blob([[-70, -60], [50, -70], [70, -30], [60, 0], [-60, 0]], { wash: '#f2ece0', washA: 1, w: 2.4, col: L }); ell(80, -96, 30, 24, { wash: '#f2ece0', washA: 1, w: 2.4, col: L });
    blob([[86, -76], [96, -40], [80, -56]], { wash: '#d8d0c0', washA: 1, w: 1.6, col: L }); line([[70, -116], [56, -150], [40, -140]], { w: 5, col: '#8a7a5a', pass2: false }); ell(92, -100, 4, 4, { wash: L, washA: 1, line: false });
    for (const lx of [-50, -20, 30, 50]) pencil([[lx, -4], [lx + Math.sin(t * 14 + lx) * 12, 50]], { w: 6, col: '#e8e0d0', pass2: false }); pop(); }
  WORLD.beard = (t, u, cat) => {
    const grab = t > EV.bd_cats - 0.1, snipK = clamp((t - EV.bd_cats + 0.3) / 0.5);
    lay(8, () => { vgrad(-500, 1300, ['#7ab0e0', '#b8d8f0', '#f2e8d0']); glow(1700, 120, 500, 'rgba(255,240,200,1)', 0.6); for (let q = 0; q < 4; q++) ell(200 + q * 520 + (t * 8) % 300, 140 + (q % 2) * 60, 200, 50, { wash: '#ffffff', washA: 0.7, line: false }); });
    lay(4, () => { push(0, 640, 1); kremlin(t); pop(); vgrad(630, 800, ['#c8b088', '#a88a60']); });
    lay(2.2, () => { for (let q = 0; q < 3; q++) { push(-100 + q * 520, 760, 1); rect(-150, -170, 300, 170, { wash: '#a8845a', washA: 1, w: 2.4, col: L }); poly([[-180, -170], [0, -260], [180, -170]], { wash: ['#c8503a', '#3a6a8a', '#d8a838'][q], washA: 1, w: 2.4, col: L });
        for (let r = 0; r < 5; r++) ell(-100 + r * 50, -60, 18, 18, { wash: ['#e8b060', '#c83a2a', '#6a9a3a'][q], washA: 1, w: 1.6, col: L }); human(0, 0, 0.9, t, { body: '#8a6a4a', skin: '#e0b494', hat: q === 1 ? 'merchant' : 'fur', legs: '#3a3024', armR: 'wave', beard: 'long', seed: 5160 + q, face: 'smile' }); pop(); }
      for (let q = 0; q < 4; q++) human(1300 + q * 120, 770, 0.92, t, { body: ['#5a3a6a', '#3a5a6a', '#6a3a2a', '#4a4a2a'][q], trim: '#d8a838', skin: '#e4bc98', hat: 'fur', hatCol: '#3a2a1a', legs: '#2a2a2a', long: 1, beard: 'long', hair: '#8a6a4a', seed: 5165 + q, face: q === 0 ? 'shock' : 'calm', flip: -1 }); });
    lay(1.4, () => { vgrad(870, 1300, ['#b89a6a', '#8a6a44']); for (let q = 0; q < 40; q++) ell((q * 151) % 2200 - 100, 900 + (q * 37) % 200, 26, 10, { wash: '#7a5a3a', washA: 0.4, line: false });
      push(820, 940, 1.05); barber(t); pop();
      push(430, 930, 1); human(0, 0, 1.05, t, { body: '#2a5a3a', trim: '#d8a838', skin: '#ecc8a0', hat: 'tricorn', legs: '#b8302a', armR: 'up', prop: 'scroll', seed: 5170, face: 'grin' }); push(70, -350, 1); rect(-40, -60, 80, 120, { wash: '#faf4e4', washA: 1, w: 2, col: L }); txt('УКАЗЪ', 0, -40, 18, { font: 'Osw', col: '#3a1a0a' }); pop();
        push(-120, 0, 1); ell(0, -80, 40, 30, { wash: '#b8302a', washA: 1, w: 2.4, col: L }); pencil([[-30, -110], [-60, -150]], { w: 4, col: '#c8a060', pass2: false }); pop(); pop();
      const gx = 1180 + clamp((t - EV.bd_shave) / 4) * 140; push(gx, 950, 0.75); goat(t, 0); pop(); push(1060, 950, 1); rect(-60, -90, 120, 90, { wash: '#8a6a3a', washA: 1, w: 2.2, col: L }); for (let q = 0; q < 3; q++) ell(-30 + q * 30, -96, 18, 12, { wash: '#e8c060', washA: 1, w: 1.4, col: L }); pop(); });
    lay(1.6, () => { rays(1700, 100, 2.4, 0.5, 1800, 'rgba(255,246,210,1)', 0.08, 6, t); motes(26, [0, 200, W, 900], '#fff8e0', t, 5180, { sp: 5, vx: 6, sz: 2.4, a: 0.4, add: true }); });
    lay(1, () => { castShadow(1440, 990, 110, 260, 0.9, 0.3, '#3a2410'); cat(); if (t > EV.bd_cats - 0.4 && t < EV.bd_ok + 0.6) { const P = catPose('beard', t, u), hx = P.x - 150 + (1 - snipK) * -260, hy = P.y - 340; push(hx, hy, 1.1, 0.1); for (const s of [-1, 1]) { push(0, 0, 1, s * (t > EV.bd_snip && t < EV.bd_snip + 0.2 ? 0.05 : 0.45)); pencil([[0, 0], [-140, s * 12]], { w: 9, col: '#c8c8d0', pass2: false }); ell(24, s * 18, 16, 11, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#5a5a60' }); pop(); } pop();
        if (t > EV.bd_snip) { const f = clamp((t - EV.bd_snip) / 1.2); pencil([[P.x - 60 - f * 30, P.y - 330 + f * 200], [P.x - 120 - f * 30, P.y - 320 + f * 200 + Math.sin(f * 12) * 10]], { w: 3, col: '#f6efe0', pass2: false }); } } });
    lay(0.72, () => { push(-60, 1080, 1); rect(0, -240, 340, 240, { wash: '#8a5a2a', washA: 1, w: 3, col: L }); for (let q = 0; q < 6; q++) ell(40 + (q % 3) * 100, -200 + Math.floor(q / 3) * 60, 34, 34, { wash: 'rgba(0,0,0,0)', washA: 0, w: 12, col: '#d8a050' }); pop();
      push(1900, 1080, 1); ell(0, -120, 120, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 16, col: '#5a3a1a' }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; pencil([[0, -120], [Math.cos(a) * 110, -120 + Math.sin(a) * 110]], { w: 7, col: '#5a3a1a', pass2: false }); } pop(); });
    scr(() => { if (t > EV.bd_tax) plaque(520, 300, 480, 130, 'НАЛОГ НА БОРОДУ', 'УКАЗ 1705 · ХОЧЕШЬ БОРОДУ — ПЛАТИ', { k: popK(t, EV.bd_tax, 0.35), band: '#2a5a3a', size: 52, subSize: 22 }); });
  };
  DIR.beard = { outfit: 'preobr', light: { side: 1, rim: '#fff0c0' }, grade: ['#6a5a3a', 0.06],
    act: () => [[S0.beard, 'grin'], [EV.bd_shave, 'laugh'], [EV.bd_tax, 'smug'], [EV.bd_cats - 0.2, 'scared'], [EV.bd_snip, 'shock'], [EV.bd_ok + 0.1, 'sideeye']],
    pose: (t, u, b) => { const hide = t > EV.bd_cats - 0.2 && t < EV.bd_ok + 0.5; return Object.assign(b, { x: 1460, y: 990, s: 1.0, flip: true, look: hide ? [0.8, 0] : [0.5, -0.2], hand: hide ? [40, -330] : undefined, handF: hide ? [-30, -330] : undefined, squash: t > EV.bd_snip && t < EV.bd_snip + 0.3 ? 0.3 : b.squash, tailUp: hide }); },
    cam: () => [[S0.beard, 900, 540, 0.08], [EV.bd_shave, 860, 560, 0.2], [EV.bd_tax, 760, 540, 0.12], [EV.bd_cats - 0.3, 1300, 480, 0.36, 'x'], [S1.beard, 1320, 480, 0.4]] };
  TRANS_IN.beard = TR.tear(5);

  // ================= deathbed
  EV.db_crack = LS('a10'); EV.db_die = wtk('a10', 'умирает,'); EV.db_heir = wtk('a10', 'наследника.'); EV.db_leg = LS('a11'); EV.db_write = wtk('a11', '«Отдайте'); EV.db_stop = wtk('a11', 'дописал.'); EV.db_throne = wtk('a11', 'трон');
  function stove() { rect(-120, -620, 240, 620, { wash: '#f2ece0', washA: 1, w: 2.4, col: L }); for (let y = -600; y < 0; y += 60) for (let x = -110; x < 110; x += 60) { rect(x, y, 56, 56, { wash: '#f6f2ea', washA: 1, w: 1.2, col: '#2a4a8a' }); ell(x + 28, y + 28, 12, 12, { wash: '#3a6ab8', washA: 0.8, line: false }); }
    rect(-140, -660, 280, 50, { wash: '#e8e0d0', washA: 1, w: 2, col: L }); }
  function bed(t, out) { rect(-420, -520, 840, 60, { wash: '#5a1a1a', washA: 1, w: 2.4, col: L }); for (const s of [-1, 1]) { pencil([[s * 400, -470], [s * 400, 0]], { w: 18, col: '#5a3a1a', pass2: false });
      blob([[s * 420, -470], [s * 300, -470], [s * 340, -200], [s * 420, -120]], { wash: '#7a1e22', washA: 1, w: 2.4, col: '#2a0608' }); }
    blob([[-360, -260], [-160, -280], [-150, -190], [-360, -180]], { wash: '#faf6ee', washA: 1, w: 2, col: '#6a5a4a' });
    if (!out) human(-250, -60, 0.8, t, { body: '#f2ece0', skin: '#e8c4a0', legs: '#f2ece0', armR: t < EV.db_stop ? 'point' : 'down', hair: '#3a2a1a', seed: 5190, face: 'calm', long: 1 });
    rect(-380, -200, 760, 200, { wash: '#6a3a1a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 4; q++) ell(-300 + q * 200, -100, 40, 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 3, col: '#c89a40' });
    blob([[-370, -190], [360, -210], [380, -130], [-380, -120]], { wash: '#e4d6be', washA: 1, w: 2.4, col: '#6a5a4a' }); for (let q = 0; q < 5; q++) pencil([[-300 + q * 140, -195], [-280 + q * 140, -130]], { w: 2, col: '#a89878', a: 0.6, pass2: false }); }
  WORLD.deathbed = (t, u, cat) => {
    const lit = t < EV.db_die ? 1 : 1 - clamp((t - EV.db_die) / 0.5) * 0.6, dark = 1 - lit;
    lay(4, () => { vgrad(-500, 1500, ['#1a1220', '#2a1a1a', '#1a1010']); push(1560, 760, 1); rect(-260, -520, 520, 520, { wash: '#3a2a20', washA: 1, w: 2, col: '#000' });
      push(0, -60, 0.9); poly([[-140, 0], [-120, -220], [120, -220], [140, 0]], { wash: '#7a1e22', washA: 1, w: 2.4, col: '#2a0608' }); rect(-120, -260, 240, 60, { wash: '#d8a838', washA: 1, w: 2, col: L1.goldD }); push(0, -310 + (t > EV.db_throne ? Math.sin((t - EV.db_throne) * 18) * 6 : 0), 1); MAPFLY.ICON.crown(); pop(); pop();
      glow(0, -260, 300, 'rgba(255,200,120,1)', 0.25); if (t > EV.db_throne) for (let q = 0; q < 4; q++) { const f = clamp((t - EV.db_throne - q * 0.12) / 0.6); pencil([[-280 + (q % 2) * 560, -200 + q * 40], [lerp(-280 + (q % 2) * 560, (q % 2 ? 60 : -60), f), -200 + q * 40 - f * 40]], { w: 16, col: ['#5a3a6a', '#2a5a3a', '#7a1e22', '#3a3a5a'][q], pass2: false }); } pop(); });
    lay(2.2, () => { ctx.save(); ctx.beginPath(); ctx.rect(-700, -400, 3300, 1400); ctx.rect(1300, 240, 520, 520); ctx.fillStyle = '#3a2418'; ctx.fill('evenodd'); ctx.restore(); for (let x = -650; x < 2600; x += 120) if (x < 1280 || x > 1840) pencil([[x, -400], [x, 1000]], { w: 3, col: '#2a180e', a: 0.6, pass2: false });
      rect(1290, 230, 540, 540, { wash: 'rgba(0,0,0,0)', washA: 0, w: 16, col: '#c89a40' }); for (const dx of [1270, 1830]) { rect(dx - 20, 220, 40, 800, { wash: '#5a3a20', washA: 1, w: 2, col: L }); }
      push(200, 980, 1); stove(); pop(); push(560, 300, 1); rect(-110, -150, 220, 260, { wash: '#16182a', washA: 1, w: 10, col: '#5a3a1a' }); motes(20, [-100, -140, 100, 100], '#ffffff', t, 5195, { sp: 40, vx: -10, sz: 2.6, a: 0.7 }); pencil([[0, -150], [0, 110]], { w: 6, col: '#5a3a1a', pass2: false }); pop();
      push(1000, 300, 1); ell(0, 0, 60, 60, { wash: '#c89a40', washA: 1, w: 3, col: L1.goldD }); ell(0, 0, 46, 46, { wash: '#f2e8d0', washA: 1, w: 2, col: L }); pencil([[0, 0], [0, -36]], { w: 3, col: L, pass2: false }); pencil([[0, 0], [26, 12]], { w: 3, col: L, pass2: false }); pop(); });
    lay(1.9, () => { vgrad(860, 1300, ['#4a2c18', '#2a180c']); for (let y = 880; y < 1300; y += 34) pencil([[-400, y], [2400, y + 6]], { w: 2, col: '#1a0e06', a: 0.5, pass2: false });
      blob([[300, 960], [1200, 950], [1300, 1100], [200, 1110]], { wash: '#7a1e22', washA: 0.9, w: 2, col: '#3a0a0a' }); for (let q = 0; q < 6; q++) pencil([[330 + q * 150, 970], [300 + q * 160, 1090]], { w: 3, col: '#d8a838', a: 0.5, pass2: false }); });
    lay(1.7, () => { human(1000, 960, 0.95, t, { body: '#3a2a5a', trim: '#d8a838', skin: '#ecc8a0', hat: 'tricorn', legs: '#2a2a2a', armR: 'hold', prop: 'scroll', seed: 5191, face: t > EV.db_die ? 'shock' : 'calm', look: -0.5, flip: -1 });
      human(1110, 960, 0.92, t, { body: '#7a2a4a', skin: '#f2d0b4', legs: '#7a2a4a', long: 1, armR: 'hold', prop: 'candle', hair: '#5a3a1a', seed: 5192, face: 'calm', flip: -1 });
      human(1210, 962, 0.9, t, { body: '#1a1a1a', skin: '#e4bc98', hat: 'tricorn', legs: '#1a1a1a', armR: 'down', seed: 5193, face: t > EV.db_heir ? 'angry' : 'calm', flip: -1, look: 0.8 });
      human(560, 958, 0.88, t, { body: '#2a2a2a', skin: '#e0b494', hat: 'hood', hatCol: '#1a1a1a', legs: '#1a1a1a', long: 1, beard: 'long', hair: '#8a8a8a', armR: 'hold', prop: 'icon', seed: 5194, face: 'calm' }); });
    lay(1.5, () => { push(800, 1000, 1.05); bed(t, false); pop();
      push(1330, 990, 1); rect(-80, -200, 160, 200, { wash: '#5a3a1a', washA: 1, w: 2.4, col: L }); candle(-30, -200, 1.2, t, 3, lit > 0.95 ? 1 : 0); if (t > EV.db_die && t < EV.db_die + 2) { const ph = (t - EV.db_die) / 2; ell(-30, -290 - ph * 120, 10 + ph * 20, 18 + ph * 30, { wash: '#bbbbbb', washA: 0.5 * (1 - ph), line: false }); }
        rect(20, -230, 50, 30, { wash: '#2a2a32', washA: 1, w: 2, col: L }); pop(); });
    lay(1.6, () => { glow(1300, 790, 520, 'rgba(255,190,110,1)', 0.35 * lit); motes(20, [400, 400, 1400, 900], '#ffd8a0', t, 5196, { sp: 5, vx: 5, sz: 2.4, a: 0.4 * lit, add: true }); });
    lay(1, () => { castShadow(250, 1000, 110, 260, 0.8, 0.35, '#0a0606'); cat(); });
    lay(0.72, () => { blob([[1700, 1100], [1720, 820], [1800, 760], [2100, 760], [2100, 1100]], { wash: '#3a1a12', washA: 1, w: 3, col: '#0a0402' }); push(-40, 1080, 1); rect(0, -150, 260, 150, { wash: '#4a2a14', washA: 1, w: 3, col: L }); candle(160, -150, 1.2, t, 5, lit); pop(); });
    scr(() => { moodDark(W * 0.5, H * 0.6, 350, 1200, '#050308', 0.5 + dark * 0.3);
      if (t > EV.db_write) { const k = popK(t, EV.db_write, 0.4), rv = clamp((t - EV.db_write) / 0.9); push(560, 320, clamp(k, 0, 1.2), -0.04); rect(-260, -110, 520, 220, { wash: '#f2e6c8', washA: 1, w: 3, col: L }); txt('Отдайте всё…', -20, 0, 62, { font: 'Hand', col: '#2a1a3a', reveal: rv });
        if (t > EV.db_stop) { const f = clamp((t - EV.db_stop) / 0.8); push(200 + f * 30, 10 + f * 120, 1, 0.6 + f * 2); rect(-4, -90, 8, 90, { wash: '#f6f2ea', washA: 1, w: 1.4, col: L }); pop(); } pop(); }
      if (t > EV.db_throne) bigT('ТРОН БЕЗ ПРАВИЛ', 1440, 150, 60, '#ffd070', { k: popK(t, EV.db_throne + 0.2, 0.35) }); });
  };
  DIR.deathbed = { outfit: 'preobr', light: { side: -1, rim: '#ffcf88' }, grade: ['#3a1a2a', 0.12],
    act: () => [[S0.deathbed, 'suspicious'], [EV.db_die, 'annoyed'], [EV.db_heir, 'sideeye'], [EV.db_leg, 'suspicious'], [EV.db_stop, 'shock'], [EV.db_throne, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 250, y: 1000, s: 0.9, flip: false, look: t > EV.db_throne ? [0.8, -0.3] : [0.7, 0], noHat: true, hand: t > EV.db_leg && t < EV.db_stop ? [150, -300] : undefined, point: t > EV.db_leg && t < EV.db_stop }),
    cam: () => [[S0.deathbed, 760, 560, 0.04], [EV.db_die, 700, 600, 0.1], [EV.db_write, 700, 520, 0.08], [EV.db_throne, 1000, 500, 0.1, 'x'], [S1.deathbed, 1040, 490, 0.13]] };
  TRANS_IN.deathbed = TR.ink(980, 600);
})();
