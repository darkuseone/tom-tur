/* L01 — XVIII век на месте событий: гвардия, коты Елизаветы, штыки, Екатерина, потёмкинские деревни, Пугачёв.
   guards: ночной плац у дворца при факелах; корона летает по рукам 6 гвардейцев = 6 правителей (портреты-табло), на «гвардия» падает Тому на голову (звёзды, шишка).
   cats: А — зал рококо, Елизавета с указом; Б — дорога из Казани, телега с корзинами котов, мыши врассыпную, счётчик 30; В — Эрмитаж сегодня, коты в подвальных окнах, «ЛЕГЕНДА».
   bayonets: трон стоит на штыках толпы гвардейцев, книга «ЗАКОНЫ» выпадает из-под ножки трона; красный контровой.
   cath: рассвет, Екатерина в гвардейском мундире на белом коне, шляпы в воздух; табло «принцесса из Германии», портрет Петра III «СВЕРГНУТ».
   potemkin: берег Днепра, галера императрицы, хаты; «фальшивые» — хаты становятся фанерой на подпорках; «слух» — подпорки исчезают, Том толкает стену — она настоящая (звёзды); вопрос зрителю.
   pugachev: А — лагерь в степи у костров, Пугачёв «Пётр III»; Б — зимняя дорога, клетка на санях, 1773→1775; В — поле, календарь листается до 1861 (трещина 3). */
(() => {
  const L = L1.ink;
  const guardM = (x, y, s, t, o = {}) => human(x, y, s, t, Object.assign({ body: '#2a5a3a', bodyD: '#123a20', trim: '#b8302a', skin: '#e4bc98', hat: 'tricorn', hatCol: '#1a1a1a', legs: '#d8c8a0', boots: '#1a1a1a' }, o));
  function musket(x, y, s, ang = 0, gl = 0, sy = 1) { push(x, y, s, ang); ctx.scale(1, sy); pencil([[0, 0], [0, -310]], { w: 8, col: '#5a3a1a', pass2: false }); rect(-7, -60, 14, 60, { wash: '#6a4a24', washA: 1, w: 1.6, col: L });
    pencil([[0, -310], [0, -400]], { w: 4.4, col: '#e8e8f2', pass2: false }); if (gl > 0) glow(0, -400, 40, 'rgba(255,240,220,1)', gl); pop(); }
  function torch(x, y, s, t, k = 0) { push(x, y, s); pencil([[0, 0], [0, -230]], { w: 9, col: '#4a2a10', pass2: false }); rect(-14, -260, 28, 34, { wash: '#3a2a1a', washA: 1, w: 2, col: L });
    const f = flick(t, k); blob([[-22, -258], [0, -330 * f], [22, -258]], { wash: '#ff9a30', washA: 1, line: false }); blob([[-11, -262], [0, -300 * f], [11, -262]], { wash: '#fff0a0', washA: 1, line: false });
    glow(0, -280, 230 * f, 'rgba(255,150,60,1)', 0.55); pop(); }
  function kit(x, y, s, col, t, seed = 1, o = {}) { const tw = Math.sin(t * 3 + seed) * 0.3; push(x, y, s, 0, o.flip || 1);
    ell(0, -30, 40, 28, { wash: col, washA: 1, w: 2.2, col: L }); line([[34, -20], [62, -40 + tw * 30], [70, -80 + tw * 20]], { w: 9, col: col, pass2: false });
    ell(-26, -66, 26, 24, { wash: col, washA: 1, w: 2.2, col: L }); poly([[-48, -76], [-46, -104], [-30, -88]], { wash: col, washA: 1, w: 2, col: L }); poly([[-22, -88], [-8, -104], [-6, -76]], { wash: col, washA: 1, w: 2, col: L });
    if (o.stripes) for (let q = 0; q < 3; q++) pencil([[-10 + q * 14, -54], [-4 + q * 14, -10]], { w: 3, col: '#4a3a2a', a: 0.6, pass2: false });
    ell(-34, -68, 4, 5, { wash: '#2a3a1a', washA: 1, line: false }); ell(-17, -68, 4, 5, { wash: '#2a3a1a', washA: 1, line: false }); ell(-26, -58, 3, 2, { wash: '#e08a8a', washA: 1, line: false });
    for (const d of [-1, 1]) { pencil([[-40, -58], [-66, -58 + d * 6]], { w: 1.2, col: '#f6efe0', pass2: false }); pencil([[-12, -58], [12, -58 + d * 6]], { w: 1.2, col: '#f6efe0', pass2: false }); } pop(); }
  function mouse(x, y, s, t, fl = 1) { push(x, y, s, 0, fl); ell(0, -12, 22, 13, { wash: '#8a8a90', washA: 1, w: 1.6, col: L }); ell(-20, -16, 10, 9, { wash: '#8a8a90', washA: 1, w: 1.4, col: L });
    ell(-16, -26, 7, 7, { wash: '#d8a0a0', washA: 1, w: 1.2, col: L }); line([[20, -10], [40, -16 + Math.sin(t * 20) * 6], [56, -8]], { w: 2, col: '#b89090', pass2: false }); ell(-26, -17, 2, 2, { wash: L, washA: 1, line: false }); pop(); }
  const cut = (t, tc) => { const a = 1 - Math.abs(t - tc) / 0.14; if (a > 0) scr(() => { ctx.save(); ctx.globalAlpha = a * 0.75; ctx.fillStyle = '#fff6e4'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };

  // ================= guards
  EV.gd_era = wtk('b1', 'переворотов:'); EV.gd_37 = wtk('b1', 'тридцать'); EV.gd_six = wtk('b1', 'шесть'); EV.gd_law = wtk('b2', 'закон,'); EV.gd_guard = wtk('b2', 'гвардия.');
  const GX = [420, 560, 700, 840, 980, 1120], RUL = [['ЕКАТЕРИНА I', '1725', '#c8a0c0'], ['ПЁТР II', '1727', '#7a5a3a'], ['АННА', '1730', '#3a2a1a'], ['ИВАН VI', '1740', '#f2e0b0'], ['ЕЛИЗАВЕТА', '1741', '#d8a060'], ['ПЁТР III', '1761', '#e8e0d0']];
  const gdA = () => EV.gd_37 - 0.25, gdDT = () => (EV.gd_law - gdA()) / 5.4, gdHold = t => clamp(Math.floor((t - gdA()) / gdDT()), 0, 5);
  EV.gd_toss = [0, 1, 2, 3, 4, 5].map(i => gdA() + i * gdDT());
  function crownAt(t) { const i = gdHold(t), f = clamp(((t - gdA()) / gdDT()) - i); if (t < gdA()) return [GX[0], 560]; if (i >= 5 || f < 0.55) return [GX[i], 560 - (i % 2) * 14];
    const k = (f - 0.55) / 0.45, x = lerp(GX[i], GX[i + 1], k); return [x, 560 - Math.sin(k * Math.PI) * 170]; }
  function palace(t, night = 1) { const wl = night ? '#4a6a7a' : '#5a9a7a', cl = night ? '#b8c4c8' : '#f2f0e8';
    rect(-500, 360, 3000, 480, { wash: wl, washA: 1, w: 2.4, col: '#1a2a30' }); for (let x = -460; x < 2500; x += 120) { rect(x, 380, 26, 450, { wash: cl, washA: 1, w: 1.6, col: '#1a2a30' }); ell(x + 13, 380, 22, 10, { wash: cl, washA: 1, w: 1.4, col: '#1a2a30' }); }
    windows(-440, 430, 2900, 360, 24, 2, 7301, night ? 0.75 : 0.0, '#ffcf7a', '#ffe0a0', 0.9); rect(-500, 340, 3000, 30, { wash: cl, washA: 1, w: 2, col: '#1a2a30' });
    for (let x = -440; x < 2500; x += 240) { push(x, 340, 0.26); human(0, 0, 1, 0, { body: '#3a4a54', bodyD: '#2a3640', skin: '#3a4a54', legs: '#3a4a54', armR: 'up', seed: 7310 + x }); pop(); push(x + 120, 340, 1); rect(-14, -50, 28, 50, { wash: '#3a4a54', washA: 1, w: 1.4, col: '#1a2a30' }); ell(0, -60, 22, 16, { wash: '#3a4a54', washA: 1, w: 1.4, col: '#1a2a30' }); pop(); }
    push(960, 360, 1); poly([[-260, 0], [0, -150], [260, 0]], { wash: cl, washA: 1, w: 2.4, col: '#1a2a30' }); ell(0, -60, 40, 40, { wash: '#f2ead8', washA: 1, w: 2, col: '#5a4a1a' }); pencil([[0, -60], [0, -88]], { w: 3, col: L, pass2: false }); pencil([[0, -60], [18, -54]], { w: 3, col: L, pass2: false }); pop();
    rect(860, 620, 200, 220, { wash: '#1a1a20', washA: 1, w: 2.4, col: '#000' }); ell(960, 620, 100, 60, { wash: '#1a1a20', washA: 1, w: 2.4, col: '#000' }); }
  function portraits(t) { const k0 = 1 - clamp((t - EV.gd_law + 0.1) / 0.4); if (k0 <= 0 || t < gdA()) return;
    for (let i = 0; i < 6; i++) { const t0 = EV.gd_toss[i]; if (t < t0) continue; const k = popK(t, t0, 0.3) * k0, x = 330 + i * 180, y = 240 - (1 - k0) * 60;
      push(x, y, k); ell(0, 0, 66, 80, { wash: '#2a1a10', washA: 1, w: 7, col: L1.gold }); ell(0, 6, 36, 42, { wash: '#ecc8a0', washA: 1, w: 2, col: L }); blob([[-42, -8], [-30, -48], [30, -48], [42, -8], [30, -24], [-30, -24]], { wash: RUL[i][2], washA: 1, w: 1.6, col: L });
      if (i === gdHold(t)) { push(0, -52, 0.9); MAPFLY.ICON.crown(); pop(); } pop();
      if (k > 0.5) { txt(RUL[i][0], x, y + 104, 18, { font: 'Osw', col: '#f6ecd6' }); txt(RUL[i][1], x, y - 98, 18, { font: 'Osw', col: L1.gold }); } }
    if (t > EV.gd_six) { const k = popK(t, EV.gd_six, 0.35) * k0; pencil([[250, 390], [250 + 1000 * clamp((t - EV.gd_six) / 0.5), 390]], { w: 6, col: L1.gold, pass2: false }); bigT('37 ЛЕТ · 6 ПРАВИТЕЛЕЙ', 750, 445, 46, '#ffe08a', { k }); } }
  WORLD.guards = (t, u, cat) => {
    lay(8, () => { vgrad(-400, 1300, ['#060814', '#141a34', '#2a2a44']); ell(1600, 160, 56, 56, { wash: '#f2ecd8', washA: 0.95, line: false }); glow(1600, 160, 260, 'rgba(220,230,255,1)', 0.25); motes(40, [0, 0, W, 360], '#ffffff', 0, 7320, { sp: 0, sz: 2, a: 0.6 }); });
    lay(4.5, () => { palace(t, 1); vgrad(830, 900, ['#3a3a44', '#2a2a30']); });
    lay(2.6, () => { for (let r = 0; r < 2; r++) for (let q = 0; q < 13; q++) { const x = -150 + q * 175 + r * 80; guardM(x, 860 + r * 18, 0.55, t, { seed: 7330 + q + r * 20, armR: 'hold', prop: 'musket', face: 'calm' }); }
      push(1700, 880, 0.9); rect(-50, -230, 100, 230, { wash: '#f2ece0', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) rect(-50, -220 + q * 44, 100, 22, { wash: '#1a1a1a', washA: 1, line: false }); poly([[-60, -230], [0, -290], [60, -230]], { wash: '#1a1a1a', washA: 1, w: 2, col: L }); pop();
      push(240, 888, 0.75); guardM(10, -105, 0.85, t, { seed: 7360, armR: 'up', prop: 'sword', face: 'angry' }); horse(0, 0, 1, t, {}); pop(); });
    lay(1.9, () => { vgrad(880, 1300, ['#4a4448', '#2a2628']); for (let q = 0; q < 90; q++) ell((q * 97) % 2400 - 200, 900 + (q * 53) % 300, 30, 9, { wash: '#5a5458', washA: 0.6, w: 1, col: '#1a1618', a: 0.4 });
      lightPool(300, 990, 360, 60, 'rgba(255,150,60,1)', 0.45 * flick(t)); lightPool(1260, 990, 360, 60, 'rgba(255,150,60,1)', 0.45 * flick(t, 2)); lightPool(800, 980, 500, 70, 'rgba(255,170,80,1)', 0.25); });
    lay(1.45, () => { const h = gdHold(t), [cx, cy] = crownAt(t);
      GX.forEach((x, i) => { const up = t > gdA() - 0.3 && t < EV.gd_law + 0.2 && (i === h || i === Math.min(5, h + 1)); guardM(x, 962, 1.0, t, { seed: 7370 + i, armR: up ? 'up' : 'hold', prop: up ? undefined : 'musket', face: i === h ? 'grin' : 'calm', flip: i % 2 ? -1 : 1, look: (cx - x) / 400 }); });
      torch(300, 990, 1, t, 1); torch(1260, 990, 1, t, 2); human(180, 975, 0.95, t, { body: '#2a5a3a', trim: '#b8302a', skin: '#e4bc98', hat: 'cap', hatCol: '#b8302a', legs: '#d8c8a0', armR: 'hold', seed: 7380, face: 'calm' });
      push(160, 900, 1); ell(0, 0, 44, 30, { wash: '#b8302a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 5; q++) pencil([[-40 + q * 20, -24], [-40 + q * 20, 24]], { w: 2, col: '#f2ece0', pass2: false }); pop();
      if (t < EV.gd_law) { push(cx, cy, 1.25, Math.sin(t * 9) * 0.4); MAPFLY.ICON.crown(); pop(); glow(cx, cy, 70, 'rgba(255,220,120,1)', 0.4); } });
    lay(1.6, () => { motes(40, [0, 100, W, 1000], '#f6f2ff', t, 7390, { sp: 30, vx: -8, sz: 2.6, a: 0.6 }); glow(960, 640, 700, 'rgba(255,170,90,1)', 0.08); });
    lay(1, () => { castShadow(1460, 990, 110, 260, -0.9, 0.3, '#0a0808'); cat(); });
    lay(0.72, () => { push(-40, 1090, 1); ell(0, -110, 120, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 18, col: '#3a2a1a' }); for (let q = 0; q < 10; q++) { const a = q / 10 * 6.283; pencil([[0, -110], [Math.cos(a) * 110, -110 + Math.sin(a) * 110]], { w: 8, col: '#3a2a1a', pass2: false }); } pop();
      for (let q = 0; q < 3; q++) musket(1820 + q * 30, 1090, 1, (q - 1) * 0.28); });
    scr(() => { moodDark(W * 0.5, H * 0.6, 420, 1250, '#040410', 0.45); portraits(t);
      if (t > EV.gd_law) { const k = popK(t, EV.gd_law, 0.35); plaque(520, 270, 340, 110, 'ЗАКОН', '', { k, band: '#5a5a5a', size: 52 }); if (t > EV.gd_law + 0.3) pencil([[370, 300], [680, 240]], { w: 10, col: L1.red, pass2: false });
        if (t > EV.gd_guard) plaque(920, 270, 380, 110, 'ГВАРДИЯ ✓', '', { k: popK(t, EV.gd_guard, 0.35), band: '#2a5a3a', size: 52 }); } });
  };
  DIR.guards = { outfit: 'preobr', light: { side: -1, rim: '#ffb070' }, grade: ['#1a1a3a', 0.12],
    act: () => [[S0.guards, 'suspicious'], [EV.gd_37, 'awe'], [EV.gd_six, 'sideeye'], [EV.gd_law, 'smug'], [EV.gd_guard, 'shock'], [EV.gd_guard + 1.4, 'annoyed']],
    pose: (t, u, b) => { const hit = t > EV.gd_guard && t < EV.gd_guard + 0.35; return Object.assign(b, { x: 1460, y: 990, s: 0.95, flip: true, look: t < EV.gd_law ? [0.7, -0.5] : [0.1, -0.8], squash: hit ? 0.35 : b.squash,
      hand: t > EV.gd_guard + 0.6 && t < EV.gd_guard + 2.4 ? [70, -335] : undefined }); },
    afterCat: (t, u, P) => { const [hx, hy, hr] = headAt(P); if (t > EV.gd_law && t < EV.gd_guard) { const k = clamp((t - EV.gd_law) / (EV.gd_guard - EV.gd_law)), x = lerp(1120, hx, k), y = lerp(560, hy - hr * 0.9, k) - Math.sin(k * Math.PI) * 220; push(x, y, 1.25, k * 6); MAPFLY.ICON.crown(); pop(); }
      if (t >= EV.gd_guard) { push(hx + 10, hy - hr * 0.85, 1.4 * P.s, 0.25); MAPFLY.ICON.crown(); pop(); bump(hx - 30, hy - hr * 0.7, P.s, t, EV.gd_guard + 0.05); gagStars(hx, hy, P.s, t, EV.gd_guard + 0.05, 2.4); } },
    cam: () => [[S0.guards, 960, 540, 0.03], [EV.gd_37 - 0.3, 900, 520, 0.08], [EV.gd_six, 800, 500, 0.14], [EV.gd_law - 0.1, 960, 520, 0.1], [EV.gd_guard, 1240, 520, 0.22, 'x'], [S1.guards, 1260, 520, 0.24]] };
  TRANS_IN.guards = TR.whip(1);

  // ================= cats
  EV.ct_dau = wtk('b3', 'Елизаветы,'); EV.ct_ukaz = wtk('b3', 'указ,'); EV.ct_sup = wtk('b3', 'поддерживаю'); EV.ct_kazan = wtk('b4', 'Казани'); EV.ct_30 = wtk('b4', 'тридцать'); EV.ct_mice = wtk('b4', 'мышей»,');
  EV.ct_court = wtk('b4', 'двору.'); EV.ct_herm = wtk('b5', 'эрмитажные'); EV.ct_leg = wtk('b5', 'легенда.'); EV.ct_pretty = wtk('b5', 'красивая.');
  const ctShot = t => t < EV.ct_kazan - 0.05 ? 0 : t < EV.ct_herm - 0.05 ? 1 : 2;
  const cartX = t => lerp(380, 1240, sm(clamp((t - EV.ct_kazan) / (EV.ct_herm - EV.ct_kazan - 0.2))));
  const KCOL = ['#8a8a8a', '#d89a5a', '#3a3a3a', '#e8e0d0', '#a87a4a', '#6a6a70'];
  function hall(t) {
    lay(5, () => { vgrad(-400, 1300, ['#c8d4b0', '#b8c49c']); for (let x = -300; x < 2400; x += 300) { rect(x, 80, 60, 840, { wash: '#e8d8a0', washA: 1, w: 2, col: '#7a5a12' }); ell(x + 30, 80, 50, 26, { wash: L1.gold, washA: 1, w: 2, col: '#7a5a12' }); }
      for (let x = -150; x < 2400; x += 600) { rect(x, 200, 160, 460, { wash: '#a8c0d0', washA: 1, w: 8, col: L1.gold }); glow(x + 80, 400, 140, 'rgba(255,230,170,1)', 0.35); pencil([[x + 20, 600], [x + 140, 240]], { w: 3, col: '#ffffff', a: 0.4, pass2: false }); } });
    lay(3, () => { for (let q = 0; q < 4; q++) { const x = 260 + q * 330, sw = Math.sin(t * 2 + q) * 20; human(x + sw, 880, 0.72, t, { body: ['#e8b0c0', '#a8c8e8', '#f2e0a0', '#c8e0b0'][q], skin: '#f2d4b8', long: 1, hair: '#f2ece0', armR: 'up', seed: 7400 + q, face: 'smile' });
        human(x + 70 - sw, 880, 0.75, t, { body: ['#3a4a7a', '#7a2a3a', '#2a5a4a', '#5a3a6a'][q], trim: L1.gold, skin: '#f2d4b8', hair: '#f2ece0', legs: '#f2ece0', armR: 'up', seed: 7410 + q, face: 'smile', flip: -1 }); }
      push(1640, 880, 0.75); human(0, 0, 1, t, { body: '#3a2a1a', skin: '#f2d4b8', hair: '#f2ece0', armR: 'hold', seed: 7420, face: 'calm' }); pencil([[30, -200], [110, -260]], { w: 4, col: '#7a4a1a', pass2: false }); ell(40, -190, 30, 16, { wash: '#8a4a1a', washA: 1, w: 2, col: L }); pop(); });
    lay(2.2, () => { push(640, 900, 1); rect(-260, -40, 520, 40, { wash: '#7a1e22', washA: 1, w: 2, col: L }); rect(-200, -80, 400, 40, { wash: '#8a2a2a', washA: 1, w: 2, col: L });
      blob([[-230, -560], [230, -560], [200, -380], [-200, -380]], { wash: '#9a1e2a', washA: 1, w: 2.4, col: '#3a0a10' }); for (let q = 0; q < 12; q++) ell(-210 + q * 38, -555, 10, 14, { wash: L1.gold, washA: 1, w: 1, col: '#7a5a12' });
      rect(-80, -330, 160, 250, { wash: L1.gold, washA: 1, w: 2.4, col: '#7a5a12' }); rect(-56, -300, 112, 180, { wash: '#b8283a', washA: 1, w: 2, col: '#5a0a10' });
      human(0, -80, 1.05, t, { body: '#c8d8f0', bodyD: '#8aa0c8', trim: L1.gold, skin: '#f6dcc4', long: 1, hat: 'crown', hair: '#d8a060', armR: t > EV.ct_ukaz ? 'point' : 'hold', prop: t > EV.ct_ukaz ? undefined : 'scroll', seed: 7430, face: 'smile' });
      for (const d of [-1, 1]) human(d * 340, 0, 0.95, t, { body: d < 0 ? '#5a3a6a' : '#2a5a3a', trim: L1.gold, skin: '#f2d4b8', hair: '#f2ece0', legs: '#f2ece0', armR: 'hold', prop: d < 0 ? 'scroll' : undefined, seed: 7440 + d, face: 'calm', flip: -d }); pop(); });
    lay(1.9, () => { vgrad(890, 1300, ['#b88a50', '#7a5226']); for (let x = -400; x < 2400; x += 90) { pencil([[x, 900], [x + 260, 1300]], { w: 2, col: '#5a3a14', a: 0.5, pass2: false }); pencil([[x + 260, 900], [x, 1300]], { w: 2, col: '#5a3a14', a: 0.5, pass2: false }); } });
    lay(1.5, () => { push(1130, 990, 1); rect(-150, -150, 300, 150, { wash: '#f2ece0', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 4; q++) { const x = -110 + q * 72; rect(x - 4, -166, 8, 16, { wash: L1.gold, washA: 1, line: false }); ell(x, -186, 30, 20, { wash: ['#f2a0b0', '#e8c070', '#c8e0f0', '#d87a5a'][q], washA: 1, w: 2, col: L }); }
      if (t > EV.ct_sup - 0.4) mouse(80 + Math.min(0, (EV.ct_sup + 0.5 - t) * 200), -210, 0.9, t, -1); pop(); });
    lay(1.6, () => { push(900, 90, 1); for (let q = 0; q < 9; q++) { const a = q / 9 * 6.283; candle(Math.cos(a) * 150, 40 + Math.sin(a) * 30, 0.7, t, q, 1); } for (let q = 0; q < 14; q++) ell(Math.cos(q / 14 * 6.283) * 130, 70 + Math.sin(q / 14 * 6.283) * 30, 7, 12, { wash: '#e8f4ff', washA: 0.8, w: 1, col: '#7a8a9a' }); glow(0, 50, 520, 'rgba(255,220,150,1)', 0.45); pop();
      rays(900, 60, 1.57, 0.6, 1100, 'rgba(255,230,170,1)', 0.08, 7, t); motes(30, [0, 100, W, 900], '#fff2c8', t, 7450, { sp: 4, vx: 3, sz: 2.4, a: 0.5, add: true }); });
    lay(0.72, () => { blob([[-200, -100], [160, -100], [120, 400], [200, 1200], [-200, 1200]], { wash: '#8a1a24', washA: 1, w: 3, col: '#2a0408' }); for (let q = 0; q < 4; q++) pencil([[q * 40 - 60, -100], [q * 40 - 40, 1200]], { w: 4, col: '#5a0a14', a: 0.6, pass2: false });
      push(1900, 1080, 1); rect(-120, -300, 40, 300, { wash: L1.gold, washA: 1, w: 2, col: '#7a5a12' }); blob([[-140, -300], [60, -320], [70, -260], [-140, -240]], { wash: '#b8283a', washA: 1, w: 2, col: '#5a0a10' }); pop(); });
  }
  function road(t) { const cx = cartX(t);
    lay(8, () => { vgrad(-400, 1300, ['#9ab4c8', '#c8d4d8', '#e8e0c8']); for (let q = 0; q < 5; q++) ell(100 + q * 480 + t * 5 % 200, 150 + (q % 2) * 70, 230, 50, { wash: '#f6f2ea', washA: 0.7, line: false }); });
    lay(5, () => { sil([[-600, 700], [-600, 620], [-100, 560], [400, 590], [700, 640], [1200, 620], [2600, 640], [2600, 700]], '#8a9a7a', 1);
      push(80, 580, 0.9); rect(-260, -60, 520, 60, { wash: '#f2ece0', washA: 1, w: 2, col: '#5a5a4a' }); for (let x = -260; x < 260; x += 30) rect(x, -76, 18, 16, { wash: '#f2ece0', washA: 1, w: 1.4, col: '#5a5a4a' });
        for (let q = 0; q < 4; q++) rect(-36 + q * 6, -110 - q * 56, 72 - q * 12, 56, { wash: '#c8503a', washA: 1, w: 2, col: '#4a1a10' }); poly([[-10, -334], [0, -420], [10, -334]], { wash: '#2a7a4a', washA: 1, w: 2, col: '#0a2a1a' });
        push(170, -60, 1); rect(-50, -120, 100, 120, { wash: '#f2ece0', washA: 1, w: 2, col: '#5a5a4a' }); ell(0, -150, 44, 50, { wash: '#3a6ab8', washA: 1, w: 2, col: '#1a2a5a' }); for (const d of [-1, 1]) ell(d * 70, -100, 22, 28, { wash: '#3a6ab8', washA: 1, w: 2, col: '#1a2a5a' }); pop(); pop();
      if (t > EV.ct_kazan) txt('КАЗАНЬ', 80, 400, 30, { font: 'Osw', col: '#3a2a1a', a: clamp((t - EV.ct_kazan) / 0.3) });
      vgrad(640, 760, ['#a8b878', '#8a9a5a']); });
    lay(3, () => { for (let q = 0; q < 22; q++) { const x = -300 + q * 120, h = 160 + (q * 41 % 80); pencil([[x, 780], [x + 4, 780 - h]], { w: 6, col: '#f2f0ea', pass2: false }); for (let r = 0; r < 4; r++) pencil([[x, 780 - h * r / 4], [x + 4, 772 - h * r / 4]], { w: 6, col: '#2a2a2a', pass2: false });
        blob([[x - 50, 790 - h], [x + 50, 800 - h], [x + 40, 840 - h * 0.6], [x - 40, 840 - h * 0.6]], { wash: ['#c8a040', '#a8b848', '#d89a30'][q % 3], washA: 0.9, w: 1.4, col: '#4a4a1a' }); }
      for (let q = 0; q < 3; q++) { push(1500 + q * 260, 800, 0.7); rect(-90, -110, 180, 110, { wash: '#8a6a44', washA: 1, w: 2, col: L }); poly([[-110, -110], [0, -190], [110, -110]], { wash: '#7a6a4a', washA: 1, w: 2, col: L }); rect(-20, -80, 40, 40, { wash: '#f2c860', washA: 0.8, w: 1.6, col: L }); for (let r = 0; r < 3; r++) { const ph = (t * 0.3 + r / 3 + q * 0.2) % 1; ell(60, -220 - ph * 140, 16 + ph * 30, 12 + ph * 22, { wash: '#d8d8d8', washA: 0.4 * (1 - ph), line: false }); } pop(); } });
    lay(1.9, () => { vgrad(820, 1300, ['#9a8a5a', '#6a5a3a']); for (let q = 0; q < 2; q++) pencil([[-400, 900 + q * 60], [2400, 910 + q * 60]], { w: 5, col: '#4a3a20', a: 0.5, pass2: false });
      for (let q = 0; q < 10; q++) ell(-200 + q * 260, 960 + (q % 3) * 40, 70, 14, { wash: '#7a9ab0', washA: 0.5, w: 1, col: '#3a4a50', a: 0.4 }); for (let q = 0; q < 30; q++) pencil([[(q * 89) % 2400 - 200, 1020 + (q * 31) % 80], [(q * 89) % 2400 - 196, 1000 + (q * 31) % 80]], { w: 3, col: '#5a7a3a', pass2: false });
      for (let q = 0; q < 3; q++) { const x = 300 + q * 800; rect(x - 12, 760, 24, 140, { wash: '#f2f0ea', washA: 1, w: 2, col: L }); for (let r = 0; r < 4; r++) rect(x - 12, 770 + r * 34, 24, 16, { wash: '#1a1a1a', washA: 1, line: false }); } });
    lay(1.4, () => { push(cx, 960, 1); horse(-260, 0, 1, t, { walk: true }); cart(0, 0, 1, t, {});
        for (let q = 0; q < 3; q++) { const bx = -90 + q * 95; blob([[bx - 44, -120], [bx + 44, -120], [bx + 38, -40], [bx - 38, -40]], { wash: '#c8a060', washA: 1, w: 2, col: '#5a3a14' }); for (let r = 0; r < 4; r++) pencil([[bx - 40, -110 + r * 18], [bx + 40, -110 + r * 18]], { w: 1.4, col: '#7a5a24', a: 0.7, pass2: false });
          for (let r = 0; r < 2; r++) { push(bx - 18 + r * 36, -120 + Math.sin(t * 4 + q + r) * 4, 0.55); kit(0, 0, 1, KCOL[(q * 2 + r) % 6], t, q * 2 + r, { stripes: (q + r) % 2 }); pop(); } }
        human(-150, -80, 0.85, t, { body: '#6a5a3a', skin: '#d8a882', hat: 'fur', hatCol: '#4a3a2a', legs: '#3a3024', beard: 'long', armR: 'hold', prop: 'stick', seed: 7460, face: 'grin' }); pop();
      push(cx - 620, 965, 0.9); guardM(10, -105, 0.85, t, { seed: 7470, armR: 'hold', face: 'calm' }); horse(0, 0, 1, t, {}); pop();
      if (t > EV.ct_mice) for (let q = 0; q < 5; q++) { const f = (t - EV.ct_mice) * (300 + q * 60); mouse(cx + 200 + f, 990 + (q % 3) * 20, 0.9, t, -1); } });
    lay(1.6, () => { glow(1700, 120, 600, 'rgba(255,240,200,1)', 0.35); rays(1700, 120, 2.5, 0.5, 1600, 'rgba(255,246,210,1)', 0.07, 5, t); motes(20, [0, 200, W, 900], '#fff6d8', t, 7480, { sp: 5, vx: 8, sz: 2.2, a: 0.4, add: true }); });
    lay(0.72, () => { for (let q = 0; q < 26; q++) { const x = -150 + q * 18; pencil([[x, 1100], [x + Math.sin(t + q) * 12, 930 - (q * 37 % 90)]], { w: 5, col: '#5a7a2a', pass2: false }); }
      push(1820, 1100, 1); rect(-14, -300, 28, 300, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); poly([[-160, -290], [120, -290], [150, -250], [120, -210], [-160, -210]], { wash: '#c8a46a', washA: 1, w: 2.4, col: L }); txt('С.-ПЕТЕРБУРГЪ →', -10, -250, 24, { font: 'Osw', col: '#3a1a0a' }); pop(); });
  }
  function hermitage(t) {
    lay(7, () => { vgrad(-400, 1300, ['#7ab4e8', '#bcdcf2', '#eef2f0']); for (let q = 0; q < 4; q++) ell(200 + q * 560, 140 + (q % 2) * 60, 220, 50, { wash: '#ffffff', washA: 0.8, line: false }); });
    lay(3.2, () => { rect(-500, 240, 3000, 600, { wash: '#5a9a7a', washA: 1, w: 2.4, col: '#1a3a2a' }); for (let r = 0; r < 2; r++) for (let x = -470; x < 2500; x += 110) { rect(x, 260 + r * 290, 22, 270, { wash: '#f6f2ea', washA: 1, w: 1.4, col: '#3a4a3a' }); }
      for (let r = 0; r < 2; r++) for (let x = -440; x < 2500; x += 110) { rect(x, 320 + r * 290, 60, 150, { wash: '#2a4a5a', washA: 1, w: 3, col: '#f6f2ea' }); ell(x + 30, 320 + r * 290, 30, 18, { wash: '#f6f2ea', washA: 1, w: 1.4, col: '#3a4a3a' }); }
      rect(-500, 225, 3000, 30, { wash: '#f6f2ea', washA: 1, w: 2, col: '#3a4a3a' }); for (let x = -440; x < 2500; x += 220) { push(x, 225, 0.3); human(0, 0, 1, 0, { body: '#c8a050', bodyD: '#7a5a20', skin: '#c8a050', legs: '#c8a050', armR: 'up', seed: 7490 + x }); pop(); } });
    lay(1.9, () => { rect(-500, 820, 3000, 120, { wash: '#4a7a62', washA: 1, w: 2, col: '#1a3a2a' }); for (let q = 0; q < 8; q++) { const x = -120 + q * 300; rect(x, 840, 150, 80, { wash: '#1a1a20', washA: 1, w: 4, col: '#f6f2ea' }); if (q % 2 === 0) { push(x + 75, 918, 0.7); kit(0, 0, 1, KCOL[q % 6], t, 20 + q); pop(); } }
      vgrad(935, 1300, ['#9a9890', '#7a7870']); for (let x = -400; x < 2400; x += 120) pencil([[x, 940], [x - 80, 1300]], { w: 2, col: '#5a5850', a: 0.5, pass2: false }); for (let y = 960; y < 1300; y += 50) pencil([[-400, y], [2400, y]], { w: 2, col: '#5a5850', a: 0.4, pass2: false }); });
    lay(1.45, () => { [[300, '#2a4a8a', 'phone'], [470, '#c83a4a', 'phone'], [640, '#e8c030', undefined]].forEach(([x, c, p], i) => human(x, 990, 0.95, t, { body: c, skin: ['#f2d0b4', '#d8a882', '#e8c4a0'][i], hat: i === 1 ? 'cap' : null, legs: '#2a3a5a', armR: p ? 'hold' : 'point', prop: p, seed: 7500 + i, face: 'smile' }));
      human(1000, 990, 0.9, t, { body: '#7a5a8a', skin: '#f2d0b4', long: 1, hair: '#8a8a8a', armR: 'hold', prop: 'basket', seed: 7510, face: 'smile', flip: -1 });
      for (let q = 0; q < 4; q++) { push(820 + q * 70, 1000, 0.6); kit(0, 0, 1, KCOL[(q + 2) % 6], t, 30 + q, { flip: q % 2 ? -1 : 1, stripes: q % 2 }); pop(); } for (let q = 0; q < 3; q++) ell(830 + q * 80, 1004, 24, 8, { wash: '#b8b8c0', washA: 1, w: 1.6, col: L });
      push(1180, 1000, 1); rect(-10, -230, 20, 230, { wash: '#2a2a2a', washA: 1, line: false }); rect(-110, -300, 220, 80, { wash: '#f6f2ea', washA: 1, w: 2.4, col: L }); txt('ЭРМИТАЖ', 0, -260, 30, { font: 'Osw', col: '#1a3a2a' }); pop(); });
    lay(1.6, () => { glow(1750, 80, 600, 'rgba(255,246,220,1)', 0.35); rays(1750, 80, 2.4, 0.5, 1700, 'rgba(255,246,220,1)', 0.06, 5, t); motes(16, [0, 300, W, 900], '#ffffff', t, 7520, { sp: 3, vx: 4, sz: 2, a: 0.35, add: true }); });
    lay(0.72, () => { push(-60, 1100, 1); rect(0, -360, 60, 360, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); ell(30, -380, 50, 40, { wash: '#f2e8c8', washA: 0.9, w: 3, col: '#1a1a1a' }); pop(); push(1900, 1100, 1); rect(-160, -60, 320, 60, { wash: '#4a3a2a', washA: 1, w: 2, col: L }); rect(-150, -100, 300, 20, { wash: '#5a4a3a', washA: 1, w: 2, col: L }); pop(); });
  }
  WORLD.cats = (t, u, cat) => { const sh = ctShot(t); if (sh === 0) hall(t); else if (sh === 1) road(t); else hermitage(t);
    lay(1, () => { if (sh !== 1) castShadow(catPose('cats', t, u).x, 995, 110, 240, -0.8, 0.3, '#2a1a0a'); cat(); });
    scr(() => { moodDark(W * 0.5, H * 0.55, 520, 1300, '#140a04', 0.3);
      if (sh === 0 && t > EV.ct_ukaz) { const k = popK(t, EV.ct_ukaz, 0.4); push(560, 300, clamp(k, 0, 1.2), -0.03); rect(-280, -130, 560, 260, { wash: '#f2e6c4', washA: 1, w: 3, col: L }); ell(0, -130, 280, 14, { wash: '#d8c8a0', washA: 1, w: 2, col: L }); ell(0, 130, 280, 14, { wash: '#d8c8a0', washA: 1, w: 2, col: L });
        txt('УКАЗЪ · 1745', 0, -80, 34, { font: 'Osw', col: '#5a1a0a' }); txt('«сыскать в Казани котов…»', 0, 0, 30, { font: 'Hand', col: '#2a1a0a', reveal: clamp((t - EV.ct_ukaz - 0.3) / 1.2) }); ell(180, 80, 36, 36, { wash: '#b8281e', washA: 1, w: 2, col: '#5a0a0a' }); pop(); }
      if (sh === 1 && t > EV.ct_30 - 0.1) { const n = Math.round(counterV(t, EV.ct_30 - 0.1, 1.4, 0, 30)), k = popK(t, EV.ct_30 - 0.1, 0.35); plaque(560, 250, 520, 120, n + ' КОТОВ', 'ИЗ КАЗАНИ — КО ДВОРУ', { k, band: '#7a1e22', size: 56, subSize: 22 });
        for (let i = 0; i < n; i++) { const x = 330 + (i % 10) * 50, y = 350 + Math.floor(i / 10) * 46; push(x, y, 0.32 * k); kit(0, 40, 1, KCOL[i % 6], t, i); pop(); }
        if (t > EV.ct_mice) bigT('«УДОБНЫХ К ЛОВЛЕНИЮ МЫШЕЙ»', 600, 530, 34, '#fff2c0', { k: popK(t, EV.ct_mice, 0.3) }); }
      if (sh === 2 && t > EV.ct_leg) plaque(560, 280, 560, 120, 'ПОТОМКИ КАЗАНСКИХ?', t > EV.ct_pretty ? 'НЕ ДОКАЗАНО — НО КРАСИВО' : 'ЭРМИТАЖНЫЕ КОТЫ', { k: popK(t, EV.ct_leg, 0.35), band: '#6a3a8a', size: 56, subSize: 24 }); });
    cut(t, EV.ct_kazan - 0.05); cut(t, EV.ct_herm - 0.05);
  };
  DIR.cats = { outfit: 'kamzol', light: { side: -1, rim: '#ffe0a0' }, grade: ['#6a4a2a', 0.06],
    act: () => [[S0.cats, 'grin'], [EV.ct_sup, 'proud'], [EV.ct_kazan, 'laugh'], [EV.ct_mice, 'grin'], [EV.ct_herm, 'smug'], [EV.ct_leg, 'sideeye'], [EV.ct_pretty, 'wink']],
    pose: (t, u, b) => { const sh = ctShot(t);
      if (sh === 0) return Object.assign(b, { x: 1500, y: 995, s: 0.95, flip: true, look: t > EV.ct_sup ? [0.4, 0.3] : [0.7, -0.2], hand: t > EV.ct_sup - 0.1 ? [30, -265] : undefined, nod: t > EV.ct_sup ? (t - EV.ct_sup) * 6 : 0 });
      if (sh === 1) { const cx = cartX(t); return Object.assign(b, { x: cx + 130, y: 890, s: 0.72, flip: false, look: [0.6, 0], hand: [140, -300], point: true, tailUp: true }); }
      return Object.assign(b, { x: 1470, y: 1000, s: 0.95, flip: true, look: [0.5, 0.2], hand: t > EV.ct_pretty ? [60, -340] : undefined }); },
    cam: () => [[S0.cats, 960, 540, 0.04], [EV.ct_ukaz, 780, 520, 0.14], [EV.ct_sup, 1180, 540, 0.2], [EV.ct_kazan - 0.06, 1200, 540, 0.22], [EV.ct_kazan - 0.04, cartX(EV.ct_kazan) + 300, 540, 0.12], [EV.ct_herm - 0.06, cartX(EV.ct_herm) + 100, 540, 0.14],
      [EV.ct_herm - 0.04, 960, 540, 0.03], [EV.ct_leg, 1000, 560, 0.1], [S1.cats, 1180, 580, 0.2]] };
  TRANS_IN.cats = TR.unroll();

  // ================= bayonets
  EV.by_crack = wtk('b6', 'Трещина'); EV.by_rules = wtk('b6', 'правилах,'); EV.by_bayo = wtk('b6', 'штыках.');
  WORLD.bayonets = (t, u, cat) => { const fall = clamp((t - EV.by_rules) / 0.6), gl = t > EV.by_bayo ? 0.9 * clamp(1 - (t - EV.by_bayo) / 0.8) : 0;
    lay(7, () => { vgrad(-400, 1300, ['#1a0606', '#5a1410', '#a8301a']); glow(820, 640, 900, 'rgba(255,90,40,1)', 0.5); for (let q = 0; q < 6; q++) ell(200 + q * 330 + Math.sin(t * 0.3 + q) * 40, 260 + (q % 3) * 80, 260, 70, { wash: '#2a0a08', washA: 0.5, line: false }); });
    lay(3.6, () => { sil([[-500, 900], [-500, 520], [-200, 520], [-200, 460], [100, 460], [100, 520], [600, 520], [700, 400], [800, 520], [1400, 520], [1400, 440], [1600, 440], [1700, 300], [1800, 440], [2500, 440], [2500, 900]], '#140404', 1); windows(-480, 560, 2900, 200, 30, 2, 7530, 0.3, '#ff9a50', '#ffb070', 0.7); });
    lay(1.9, () => { vgrad(860, 1300, ['#2a0c0a', '#120404']); for (let q = 0; q < 40; q++) ell((q * 131) % 2200 - 100, 900 + (q * 47) % 300, 40, 8, { wash: '#4a1a14', washA: 0.5, line: false }); lightPool(820, 960, 700, 90, 'rgba(255,90,40,1)', 0.4); });
    lay(1.5, () => { const pts = []; for (let q = 0; q < 15; q++) { const x = 380 + q * 62 + (q % 2) * 10, y = 1000 + (q % 3) * 14; pts.push(x);
        human(x, y, 0.95, t, { body: '#1a0a08', bodyD: '#0a0404', trim: '#3a1008', skin: '#3a1a10', hat: 'tricorn', hatCol: '#0a0404', legs: '#1a0a08', armR: 'up', seed: 7540 + q, face: 'calm', flip: q % 2 ? -1 : 1 });
        const tipX = 820 + (q - 7) * 26, by = y - 200, dx = tipX - x, dy = by - 530, ang = Math.atan2(dx, dy); musket(x, by, 1, ang, 0.25 + gl * (q % 3 === 0 ? 1 : 0.4), Math.hypot(dx, dy) / 400); }
      push(820, 520, 1, fall * 0.05); rect(-210, -20, 420, 30, { wash: '#5a1a10', washA: 1, w: 2.4, col: L }); rect(-120, -300, 240, 290, { wash: L1.gold, washA: 1, w: 3, col: L1.goldD }); rect(-90, -270, 180, 190, { wash: '#9a1020', washA: 1, w: 2, col: '#3a0408' });
        rect(-150, -100, 300, 90, { wash: L1.gold, washA: 1, w: 3, col: L1.goldD }); push(0, -320, 1.4); MAPFLY.ICON.crown(); pop(); glow(0, -200, 260, 'rgba(255,200,90,1)', 0.25); pop();
      push(700 - fall * 120, 520 + fall * fall * 420, 1, fall * 1.5); rect(-70, -40, 140, 40, { wash: '#3a4a7a', washA: 1, w: 2.4, col: L }); rect(-66, -36, 132, 6, { wash: '#f2ece0', washA: 1, line: false }); txt('ЗАКОНЫ', 0, -16, 18, { font: 'Osw', col: '#f2ece0' }); pop(); });
    lay(1.6, () => { rays(820, 300, 1.57, 0.7, 1200, 'rgba(255,120,60,1)', 0.12, 7, t); motes(30, [0, 100, W, 1000], '#ff9a60', t, 7560, { sp: -20, vx: 6, sz: 2.6, a: 0.5, add: true });
      for (let q = 0; q < 4; q++) { const ph = (t * 0.2 + q / 4) % 1; ell(300 + q * 420, 900 - ph * 600, 200 + ph * 200, 60 + ph * 40, { wash: '#3a1410', washA: 0.25 * (1 - ph), line: false }); } });
    lay(1, () => { castShadow(300, 1000, 110, 260, 0.9, 0.35, '#000'); cat(); });
    lay(0.72, () => { for (let q = 0; q < 4; q++) musket(1700 + q * 70, 1120, 1.2, -0.1 + q * 0.06, gl * 0.5); blob([[-200, 1100], [-200, 900], [100, 960], [260, 1100]], { wash: '#0a0202', washA: 1, w: 2, col: '#000' }); });
    scr(() => { moodDark(W * 0.45, H * 0.5, 380, 1200, '#050000', 0.55); if (t > EV.by_bayo) bigT('ВЛАСТЬ = ШТЫКИ', 820, 150, 64, '#ffcf70', { k: popK(t, EV.by_bayo, 0.35) }); });
  };
  DIR.bayonets = { outfit: 'preobr', light: { side: 1, rim: '#ff6a3a' }, grade: ['#3a0a0a', 0.12],
    act: () => [[S0.bayonets, 'suspicious'], [EV.by_rules, 'annoyed'], [EV.by_bayo, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: 1000, s: 0.95, flip: false, look: [0.6, -0.4], hand: t > EV.by_rules ? [150, -300] : undefined, point: t > EV.by_rules }),
    cam: () => [[S0.bayonets, 820, 540, 0.0], [EV.by_rules, 820, 520, 0.08], [S1.bayonets, 800, 500, 0.16]] };
  TRANS_IN.bayonets = TR.flash('255,120,60');

  // ================= cath
  EV.ca_coup = wtk('c1', 'переворот'); EV.ca_cath = wtk('c1', 'Екатерина'); EV.ca_ger = wtk('c1', 'немецкая'); EV.ca_wife = wtk('c1', 'жена'); EV.ca_over = wtk('c1', 'свергнутого');
  SHAKES.push([EV.ca_coup + 0.1, 0.2, 6]);
  WORLD.cath = (t, u, cat) => { const cheer = t > EV.ca_cath;
    lay(8, () => { vgrad(-400, 1300, ['#f2b890', '#f8d8b0', '#fff2d8']); ell(1500, 520, 110, 110, { wash: '#fff6d0', washA: 1, line: false }); glow(1500, 520, 700, 'rgba(255,200,120,1)', 0.6); for (let q = 0; q < 4; q++) ell(200 + q * 500, 170 + (q % 2) * 60, 260, 40, { wash: '#f8c8b0', washA: 0.7, line: false }); });
    lay(4.5, () => { sil([[-500, 760], [-500, 620], [200, 620], [200, 560], [420, 560], [420, 400], [500, 400], [500, 560], [900, 560], [900, 600], [1320, 600], [1320, 430], [1400, 430], [1400, 600], [2500, 600], [2500, 760]], '#7a6070', 1);
      windows(-460, 640, 2900, 90, 30, 1, 7570, 0.4, '#ffd890', '#ffe8b0', 0.7); vgrad(720, 860, ['#8a7a7a', '#6a5a5a']); poly([[448, 400], [460, 110], [472, 400]], { wash: '#d8a838', washA: 1, w: 1.6, col: '#5a3a08' }); poly([[1348, 430], [1360, 200], [1372, 430]], { wash: '#d8a838', washA: 1, w: 1.6, col: '#5a3a08' }); glow(460, 200, 60, 'rgba(255,220,140,1)', 0.4); });
    lay(2.6, () => { for (let r = 0; r < 2; r++) for (let q = 0; q < 14; q++) { const x = -200 + q * 170 + r * 85, jump = cheer ? Math.abs(Math.sin(t * 6 + q)) * 14 : 0;
        guardM(x, 870 + r * 20 - jump, 0.58, t, { seed: 7580 + q + r * 20, armR: cheer ? 'up' : 'hold', prop: cheer ? undefined : 'musket', face: cheer ? 'grin' : 'calm', hat: cheer && q % 3 === 0 ? null : 'tricorn' }); }
      if (cheer) for (let q = 0; q < 8; q++) { const ph = ((t - EV.ca_cath) * 1.3 + q * 0.13) % 1; push(-100 + q * 290, 700 - Math.sin(ph * Math.PI) * 300, 0.7, ph * 8); poly([[-30, 0], [0, -20], [30, 0], [0, 12]], { wash: '#1a1a1a', washA: 1, w: 2, col: L }); pop(); }
      for (const x of [120, 1680]) { pencil([[x, 880], [x, 500]], { w: 6, col: '#5a3a1a', pass2: false }); blob([[x, 500], [x + 160 + Math.sin(t * 3) * 10, 510], [x + 150, 600], [x, 590]], { wash: '#f6f2ea', washA: 1, w: 2, col: L }); pencil([[x + 10, 505], [x + 150, 595]], { w: 12, col: '#2a5ab8', pass2: false }); pencil([[x + 150, 510], [x + 10, 590]], { w: 12, col: '#2a5ab8', pass2: false }); } });
    lay(1.9, () => { vgrad(880, 1300, ['#b8a080', '#8a7458']); for (let q = 0; q < 70; q++) ell((q * 113) % 2400 - 200, 900 + (q * 61) % 300, 28, 9, { wash: '#a08a68', washA: 0.6, w: 1, col: '#5a4a34', a: 0.4 }); lightPool(1300, 980, 700, 80, 'rgba(255,210,140,1)', 0.35); });
    lay(1.4, () => { push(760, 975, 1.25); human(10, -105, 0.78, t, { body: '#2a5a3a', bodyD: '#123a20', trim: '#d8a838', skin: '#f6dcc4', hat: 'tricorn', hatCol: '#1a1a1a', legs: '#f2ece0', boots: '#1a1a1a', hair: '#7a5a3a', armR: cheer ? 'up' : 'hold', prop: 'sword', seed: 7600, face: cheer ? 'smile' : 'calm' }); horse(0, 0, 1, t, { walk: 0, col: '#f2ece0' }); pop();
      guardM(470, 985, 1.0, t, { seed: 7601, armR: cheer ? 'up' : 'hold', prop: cheer ? undefined : 'musket', face: 'grin' }); guardM(1080, 985, 1.0, t, { seed: 7602, armR: 'wave', face: 'grin', flip: -1 });
      push(300, 990, 1); human(0, 0, 0.92, t, { body: '#2a5a3a', trim: '#b8302a', skin: '#e4bc98', hat: 'cap', hatCol: '#b8302a', legs: '#d8c8a0', armR: 'hold', seed: 7603, face: 'calm' }); ell(30, -110, 40, 28, { wash: '#b8302a', washA: 1, w: 2, col: L }); pop(); });
    lay(1.6, () => { rays(1500, 520, 3.0, 0.6, 1700, 'rgba(255,220,160,1)', 0.12, 7, t); motes(28, [0, 200, W, 900], '#fff0c8', t, 7610, { sp: 4, vx: -6, sz: 2.4, a: 0.45, add: true }); });
    lay(1, () => { castShadow(1480, 995, 110, 260, -2.4, 0.3, '#3a2410'); cat(); });
    lay(0.72, () => { push(1880, 1100, 1); rect(-20, -420, 40, 420, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); rect(-50, -480, 100, 70, { wash: '#f2e0a0', washA: 0.8, w: 3, col: '#1a1a1a' }); pop(); push(-40, 1100, 1); ell(0, -80, 160, 90, { wash: '#4a3a2a', washA: 1, w: 3, col: L }); pop(); });
    scr(() => { moodDark(W * 0.5, H * 0.6, 520, 1300, '#1a0a04', 0.3);
      if (t > EV.ca_ger) plaque(500, 270, 560, 130, 'ПРИНЦЕССА ИЗ ГЕРМАНИИ', 'СОФИЯ АВГУСТА ФРЕДЕРИКА АНГАЛЬТ-ЦЕРБСТСКАЯ', { k: popK(t, EV.ca_ger, 0.35), band: '#3a3a3a', size: 40, subSize: 18 });
      if (t > EV.ca_wife) { const k = popK(t, EV.ca_wife, 0.35), f = clamp((t - EV.ca_over - 0.3) / 0.7); push(1060, 300 + f * f * 40, k * 1.3, f * 0.5); ell(0, 0, 80, 100, { wash: '#2a1a10', washA: 1, w: 8, col: L1.gold }); ell(0, 6, 44, 52, { wash: '#ecc8a0', washA: 1, w: 2, col: L }); blob([[-50, -10], [-36, -60], [36, -60], [50, -10], [36, -30], [-36, -30]], { wash: '#e8e0d0', washA: 1, w: 1.6, col: L });
        txt('ПЁТР III', 0, 130, 22, { font: 'Osw', col: '#f6ecd6' }); if (t > EV.ca_over) { push(0, 10, popK(t, EV.ca_over, 0.3), -0.3); rect(-100, -26, 200, 52, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: L1.red }); txt('СВЕРГНУТ', 0, 2, 30, { font: 'Osw', col: L1.red }); pop(); } pop(); } });
  };
  DIR.cath = { outfit: 'kamzol', light: { side: 1, rim: '#ffd8a0' }, grade: ['#6a4a3a', 0.05],
    act: () => [[S0.cath, 'shock'], [EV.ca_cath, 'awe'], [EV.ca_ger, 'smug'], [EV.ca_wife, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 1480, y: 995, s: 0.95, flip: true, look: [0.7, -0.2], hand: t > EV.ca_cath && t < EV.ca_ger ? [90, -335] : undefined }),
    cam: () => [[S0.cath, 960, 540, 0.03], [EV.ca_cath - 0.1, 900, 520, 0.06], [EV.ca_cath + 0.3, 760, 470, 0.2, 'x'], [EV.ca_wife - 0.1, 820, 500, 0.16], [S1.cath, 1000, 520, 0.1]] };
  TRANS_IN.cath = TR.tear(7);

  // ================= potemkin
  EV.pt_q = LS('c4'); EV.pt_road = wtk('c4', 'дороги'); EV.pt_fake = wtk('c4', 'фальшивые'); EV.pt_rumor = wtk('c5', 'слух:'); EV.pt_eyes = wtk('c5', 'очевидцы'); EV.pt_auth = wtk('c5', 'автор'); EV.pt_never = wtk('c5', 'был.');
  EV.pt_you = wtk('c6', 'ты'); EV.pt_comm = wtk('c6', 'комментариях.'); EV.pt_bonk = EV.pt_rumor + 0.45;
  SHAKES.push([EV.pt_bonk, 0.25, 10]);
  function hata(x, y, s, t, fake, seed) { push(x, y, s); const r = rng(seed);
    if (fake > 0) { for (const d of [-1, 1]) pencil([[d * 80, -40], [d * 80 + 90 * fake, 0]], { w: 7, col: '#8a6a3a', a: fake, pass2: false }); pencil([[-160, -150], [-160 + 140 * fake, 0]], { w: 7, col: '#8a6a3a', a: fake, pass2: false }); }
    if (fake < 1) { poly([[150, 0], [150 + 70 * (1 - fake), -30], [150 + 70 * (1 - fake), -170], [150, -150]], { wash: '#d8d0c0', washA: 1, w: 2, col: L }); poly([[150, -150], [150 + 70 * (1 - fake), -170], [110 + 70 * (1 - fake), -260], [70, -250]], { wash: '#b89a5a', washA: 1, w: 2, col: L }); }
    rect(-150, -150, 300, 150, { wash: '#f6f2ea', washA: 1, w: 2.4, col: L }); poly([[-180, -150], [0, -270], [180, -150]], { wash: '#c8a860', washA: 1, w: 2.4, col: '#5a4a1a' }); for (let q = 0; q < 8; q++) pencil([[-170 + q * 44, -150], [-60 + q * 16, -250]], { w: 1.6, col: '#8a6a2a', a: 0.6, pass2: false });
    for (const d of [-1, 1]) { rect(d * 80 - 30, -110, 60, 54, { wash: '#7ab0d8', washA: 1, w: 2, col: L }); rect(d * 80 - 40, -114, 80, 8, { wash: '#3a6ab8', washA: 1, line: false }); } rect(-22, -100, 44, 100, { wash: '#7a5a3a', washA: 1, w: 2, col: L });
    for (let q = 0; q < 3; q++) ell(-130 + q * 18, -6, 10, 16, { wash: ['#e8c030', '#c83a2a', '#e8c030'][q], washA: 1, w: 1, col: L }); pop(); }
  WORLD.potemkin = (t, u, cat) => { const fake = t < EV.pt_fake ? 0 : t < EV.pt_rumor ? clamp((t - EV.pt_fake) / 0.4) : 1 - clamp((t - EV.pt_rumor) / 0.3);
    lay(8, () => { vgrad(-400, 1300, ['#78b0e0', '#b8d8f0', '#f6ecd0']); glow(320, 150, 500, 'rgba(255,240,200,1)', 0.5); ell(320, 150, 70, 70, { wash: '#fff8e0', washA: 1, line: false }); for (let q = 0; q < 4; q++) ell(700 + q * 420 + (t * 6) % 200, 130 + (q % 2) * 70, 220, 50, { wash: '#ffffff', washA: 0.7, line: false }); });
    lay(5, () => { sil([[-500, 640], [-500, 560], [300, 530], [900, 560], [1500, 520], [2500, 560], [2500, 640]], '#7a9a6a', 1); vgrad(600, 760, ['#5a90b0', '#4a7a9a']); for (let q = 0; q < 16; q++) pencil([[-300 + q * 170, 640 + (q % 4) * 26], [-210 + q * 170, 640 + (q % 4) * 26]], { w: 3, col: '#d8ecf6', a: 0.6, pass2: false });
      push(600 + (t - S0.potemkin) * 18, 690, 0.8); blob([[-260, -20], [260, -30], [210, 40], [-210, 40]], { wash: '#c8a040', washA: 1, w: 2.4, col: '#5a3a08' }); rect(-120, -150, 240, 130, { wash: '#b8283a', washA: 1, w: 2, col: '#4a0a10' }); poly([[-140, -150], [0, -220], [140, -150]], { wash: L1.gold, washA: 1, w: 2, col: '#7a5a12' });
        for (let q = 0; q < 9; q++) pencil([[-220 + q * 52, 20], [-250 + q * 52 + Math.sin(t * 3 + q) * 20, 80]], { w: 4, col: '#5a3a1a', pass2: false }); pencil([[200, -30], [200, -260]], { w: 5, col: '#3a2a1a', pass2: false }); blob([[200, -250], [300, -240], [290, -200], [200, -210]], { wash: '#f6f2ea', washA: 1, w: 2, col: L }); pop();
      txt('ДНЕПР · 1787', 1500, 730, 22, { font: 'Osw', col: '#e8f4ff', a: 0.8 }); });
    lay(2.6, () => { vgrad(760, 920, ['#9ab868', '#7a9a4a']); for (let q = 0; q < 5; q++) hata(-60 + q * 360, 880, 0.75, t, fake, 7620 + q);
      for (let q = 0; q < 12; q++) human(-100 + q * 170, 900, 0.55, t, { body: ['#f2ece0', '#c83a2a', '#3a5a8a', '#e8c030'][q % 4], skin: '#e0b494', hat: q % 3 === 0 ? 'scarf' : null, hatCol: '#c83a2a', long: q % 2, legs: '#4a3a2a', armR: 'wave', seed: 7630 + q, face: 'smile' });
      push(1880, 880, 0.7); pencil([[0, 0], [0, -160]], { w: 8, col: '#6a4a2a', pass2: false }); pencil([[-120, -220], [140, -100]], { w: 6, col: '#6a4a2a', pass2: false }); rect(-60, -40, 120, 40, { wash: '#8a8a8a', washA: 1, w: 2, col: L }); pop(); });
    lay(1.9, () => { vgrad(900, 1300, ['#c8b07a', '#9a8250']); for (let q = 0; q < 60; q++) pencil([[(q * 83) % 2400 - 200, 940 + (q * 29) % 300], [(q * 83) % 2400 - 194, 920 + (q * 29) % 300]], { w: 3, col: '#6a8a3a', pass2: false });
      for (let q = 0; q < 8; q++) { const x = 100 + q * 90; pencil([[x, 950], [x, 760]], { w: 5, col: '#5a7a2a', pass2: false }); for (let r = 0; r < 12; r++) { const a = r / 12 * 6.283; ell(x + Math.cos(a) * 30, 740 + Math.sin(a) * 30, 12, 6, { wash: '#f2c020', washA: 1, w: 1, col: '#7a5a08' }); } ell(x, 740, 20, 20, { wash: '#5a3a14', washA: 1, w: 1.4, col: L }); } });
    lay(1.45, () => { push(1240, 990, 1.05); hata(0, 0, 1, t, fake, 7640); pop(); push(330, 990, 1); human(0, 0, 1.0, t, { body: '#f2ece0', skin: '#e0b494', hat: 'scarf', hatCol: '#c83a2a', long: 1, legs: '#4a3a2a', armR: 'hold', prop: 'loaf', seed: 7641, face: 'smile' }); pop();
      push(560, 995, 0.9); blob([[-120, -110], [110, -120], [140, -60], [120, 0], [-120, 0]], { wash: '#8a5a3a', washA: 1, w: 2.4, col: L }); for (const d of [-1, 1]) pencil([[d * 80, -4], [d * 84, 60]], { w: 10, col: '#6a4a2a', pass2: false }); ell(150, -100, 50, 36, { wash: '#8a5a3a', washA: 1, w: 2.4, col: L }); ell(110, -96, 30, 30, { wash: '#f2ece0', washA: 0.8, line: false }); pop();
      if (fake > 0.05) { push(1240, 700, fake); txt('?', 0, 0, 110, { font: 'Osw', col: L1.red }); pop(); } });
    lay(1.6, () => { rays(320, 150, 0.6, 0.5, 1800, 'rgba(255,246,210,1)', 0.08, 6, t); motes(20, [0, 300, W, 900], '#fff6d8', t, 7650, { sp: 4, vx: 6, sz: 2.2, a: 0.4, add: true }); });
    lay(1, () => { castShadow(catPose('potemkin', t, u).x, 1000, 110, 260, 0.9, 0.3, '#3a2a10'); cat(); });
    lay(0.72, () => { for (let q = 0; q < 24; q++) { const x = 1760 + q * 16; pencil([[x, 1100], [x + Math.sin(t + q) * 10, 900 - (q * 41 % 100)]], { w: 5, col: '#7a9a3a', pass2: false }); } push(-40, 1100, 1); rect(0, -180, 220, 180, { wash: '#8a6a3a', washA: 1, w: 3, col: L }); for (let q = 0; q < 3; q++) pencil([[0, -150 + q * 50], [220, -150 + q * 50]], { w: 3, col: '#5a3a1a', pass2: false }); pop(); });
    scr(() => { moodDark(W * 0.5, H * 0.55, 520, 1300, '#140a04', 0.25);
      if (t > EV.pt_fake && t < EV.pt_rumor) bigT('ФАНЕРА?', 1240, 470, 70, '#ffe08a', { k: popK(t, EV.pt_fake, 0.3), rot: -0.06 });
      if (t > EV.pt_bonk && t < EV.pt_bonk + 1.2) bigT('БУМ!', 1180, 470, 80, '#fff2c0', { k: popK(t, EV.pt_bonk, 0.25), rot: 0.1 });
      if (t > EV.pt_eyes && t < EV.pt_you) plaque(540, 260, 560, 110, 'ОЧЕВИДЦЫ: ПОДДЕЛОК НЕТ', t > EV.pt_auth ? 'АВТОР СЛУХА В ПОЕЗДКЕ НЕ БЫЛ' : '', { k: popK(t, EV.pt_eyes, 0.35), band: '#2e5a3a', size: 38, subSize: 22 });
      if (t > EV.pt_you) { const k = popK(t, EV.pt_you, 0.4); push(560, 300, clamp(k, 0, 1.2)); blob([[-300, -110], [300, -120], [310, 90], [-60, 100], [-130, 170], [-120, 96], [-300, 90]], { wash: '#f6f2ea', washA: 1, w: 5, col: L });
        txt('А ТЫ ВЕРИЛ?', 0, -30, 54, { font: 'Osw', col: L1.red }); txt('пиши в комментариях ↓', 0, 40, 30, { font: 'Hand', col: L }); pop(); } });
  };
  DIR.potemkin = { outfit: 'kamzol', light: { side: -1, rim: '#fff0c0' }, grade: ['#6a5a3a', 0.05],
    act: () => [[S0.potemkin, 'suspicious'], [EV.pt_fake, 'sideeye'], [EV.pt_rumor, 'smug'], [EV.pt_bonk, 'shock'], [EV.pt_bonk + 1.3, 'annoyed'], [EV.pt_auth, 'talk'], [EV.pt_you, 'grin'], [EV.pt_comm, 'wink']],
    pose: (t, u, b) => { const push_ = clamp((t - EV.pt_rumor) / (EV.pt_bonk - EV.pt_rumor)), back = clamp((t - EV.pt_bonk) / 0.25), x = t < EV.pt_rumor ? 1560 : t < EV.pt_bonk ? lerp(1560, 1450, sm(push_)) : lerp(1450, 1530, sm(back));
      return Object.assign(b, { x, y: 1000, s: 0.95, flip: true, walk: t > EV.pt_rumor && t < EV.pt_bonk ? t * 10 : undefined, look: t > EV.pt_you ? [0, 0] : [0.8, -0.1], squash: t > EV.pt_bonk && t < EV.pt_bonk + 0.3 ? 0.4 : b.squash,
        hand: t > EV.pt_rumor && t < EV.pt_bonk + 0.1 ? [150, -270] : t > EV.pt_comm ? [130, -150] : undefined, point: t > EV.pt_comm }); },
    afterCat: (t, u, P) => { const [hx, hy] = headAt(P); bump(hx - 20, hy - 120 * P.s, P.s, t, EV.pt_bonk); gagStars(hx, hy, P.s, t, EV.pt_bonk, 2.0); },
    cam: () => [[S0.potemkin, 960, 540, 0.03], [EV.pt_road, 800, 560, 0.06], [EV.pt_fake, 1120, 560, 0.14], [EV.pt_bonk, 1260, 560, 0.2, 'x'], [EV.pt_eyes + 0.6, 1120, 540, 0.12], [EV.pt_you - 0.05, 1300, 560, 0.24, 'x'], [S1.potemkin, 1320, 560, 0.28]] };
  TRANS_IN.potemkin = TR.whip(-1);

  // ================= pugachev
  EV.pg_fact = wtk('c7', 'факт:'); EV.pg_name = wtk('c7', 'Пугачёв'); EV.pg_peter = wtk('c7', 'Петром'); EV.pg_free = wtk('c7', 'волю.'); EV.pg_war = wtk('c8', 'Два'); EV.pg_exec = wtk('c8', 'казнь');
  EV.pg_crack = wtk('c9', 'Трещина'); EV.pg_90 = wtk('c9', 'девяносто');
  const pgShot = t => t < EV.pg_war - 0.05 ? 0 : t < EV.pg_crack - 0.05 ? 1 : 2;
  function camp(t) {
    lay(8, () => { vgrad(-400, 1300, ['#1a1430', '#6a3a4a', '#e8884a']); glow(1500, 700, 700, 'rgba(255,120,50,1)', 0.45); motes(30, [0, 0, W, 400], '#ffffff', 0, 7660, { sp: 0, sz: 2, a: 0.5 }); });
    lay(5, () => { sil([[-500, 760], [-500, 640], [400, 610], [1100, 650], [2500, 620], [2500, 760]], '#3a2a2a', 1); push(1500, 640, 0.8); rect(-120, -120, 240, 120, { wash: '#2a1a14', washA: 1, w: 2, col: '#000' }); poly([[-140, -120], [0, -200], [140, -120]], { wash: '#2a1a14', washA: 1, w: 2, col: '#000' });
        for (let q = 0; q < 6; q++) { const f = flick(t, q); blob([[-140 + q * 50, -100], [-120 + q * 50, -260 * f - (q % 2) * 60], [-100 + q * 50, -100]], { wash: '#ff8a30', washA: 0.9, line: false }); } glow(0, -160, 360, 'rgba(255,130,50,1)', 0.6); for (let q = 0; q < 4; q++) { const ph = (t * 0.3 + q / 4) % 1; ell(-40 + q * 30, -300 - ph * 300, 60 + ph * 80, 40 + ph * 50, { wash: '#3a2a2a', washA: 0.5 * (1 - ph), line: false }); } pop(); });
    lay(2.6, () => { vgrad(720, 920, ['#5a4a30', '#3a3020']); for (let q = 0; q < 14; q++) { const x = -150 + q * 165; human(x, 880, 0.58, t, { body: ['#6a4a2a', '#2a4a7a', '#7a2a2a', '#5a5a3a'][q % 4], skin: '#d8a882', hat: q % 2 ? 'fur' : 'cap', hatCol: '#3a2a1a', legs: '#2a2a2a', beard: 'short', armR: q % 3 ? 'up' : 'hold', prop: ['spear', 'axe', undefined, 'stick'][q % 4], seed: 7670 + q, face: 'grin' }); }
      for (const x of [260, 1260]) { pencil([[x, 880], [x, 520]], { w: 6, col: '#4a2a10', pass2: false }); blob([[x, 520], [x + 150 + Math.sin(t * 3 + x) * 12, 530], [x + 140, 620], [x, 610]], { wash: '#c8a040', washA: 1, w: 2, col: L }); pencil([[x + 70, 535], [x + 70, 605]], { w: 6, col: '#7a1a1a', pass2: false }); pencil([[x + 40, 560], [x + 100, 560]], { w: 6, col: '#7a1a1a', pass2: false }); } });
    lay(1.9, () => { vgrad(880, 1300, ['#4a3a24', '#2a2014']); for (let q = 0; q < 40; q++) pencil([[(q * 97) % 2400 - 200, 920 + (q * 41) % 300], [(q * 97) % 2400 - 190, 896 + (q * 41) % 300]], { w: 3, col: '#7a6a3a', pass2: false }); lightPool(560, 990, 500, 80, 'rgba(255,140,60,1)', 0.5 * flick(t)); });
    lay(1.45, () => { push(760, 985, 1.2); human(10, -105, 0.78, t, { body: '#b8281e', bodyD: '#5a0a0a', trim: '#d8a838', skin: '#d8a882', hat: 'fur', hatCol: '#3a2a1a', legs: '#2a2a2a', beard: 'short', hair: '#2a1a10', armR: 'up', prop: t > EV.pg_free ? 'scroll' : 'sword', seed: 7690, face: 'grin' }); horse(0, 0, 1, t, { walk: 0, col: '#e8e0d0' }); pop();
      push(560, 990, 1); for (let q = 0; q < 5; q++) pencil([[-60 + q * 30, 0], [0, -60]], { w: 6, col: '#4a2a10', pass2: false }); for (let q = 0; q < 4; q++) blob([[-30 + q * 18, -20], [-10 + q * 18, -120 * flick(t, q)], [10 + q * 18, -20]], { wash: q % 2 ? '#ffd060' : '#ff8a30', washA: 1, line: false }); glow(0, -50, 260, 'rgba(255,140,50,1)', 0.6); pop();
      human(330, 995, 1.0, t, { body: '#8a6a4a', skin: '#d8a882', hat: 'fur', hatCol: '#4a3a2a', legs: '#3a3024', beard: 'long', armR: 'up', prop: 'axe', seed: 7691, face: 'grin' }); human(1120, 995, 1.0, t, { body: '#2a4a7a', trim: '#c8a040', skin: '#d8a882', hat: 'fur', legs: '#2a2a2a', beard: 'short', armR: 'hold', prop: 'spear', seed: 7692, face: 'calm', flip: -1 }); });
    lay(1.6, () => { motes(40, [0, 300, W, 1000], '#ffb060', t, 7700, { sp: -30, vx: 10, sz: 2.4, a: 0.6, add: true }); });
    lay(0.72, () => { push(1880, 1100, 1); cart(0, 0, 1.2, t, {}); pop(); for (let q = 0; q < 20; q++) pencil([[-100 + q * 20, 1100], [-100 + q * 20 + Math.sin(t + q) * 8, 940 - (q * 37 % 80)]], { w: 5, col: '#5a5a2a', pass2: false }); });
  }
  function convoy(t) { const sx = lerp(300, 1100, sm(clamp((t - EV.pg_war) / (EV.pg_crack - EV.pg_war))));
    lay(8, () => { vgrad(-400, 1300, ['#8a96a8', '#c8ccd4', '#e8e8ea']); });
    lay(5, () => { sil([[-500, 720], [-500, 640], [2500, 620], [2500, 720]], '#b8c0c8', 1); if (t > EV.pg_exec - 0.3) { const a = clamp((t - EV.pg_exec + 0.3) / 0.6); ctx.save(); ctx.globalAlpha = a; push(1500, 640, 0.7); rect(-400, -90, 800, 90, { wash: '#a8504a', washA: 1, w: 2, col: '#3a1010' });
        for (const [x, h] of [[-300, 220], [-80, 300], [160, 240], [320, 200]]) { rect(x - 30, -90 - h * 0.6, 60, h * 0.6, { wash: '#b8504a', washA: 1, w: 2, col: '#3a1010' }); poly([[x - 40, -90 - h * 0.6], [x, -90 - h], [x + 40, -90 - h * 0.6]], { wash: '#2a6a4a', washA: 1, w: 2, col: '#0a2a1a' }); }
        ell(40, -150, 50, 60, { wash: '#d8a838', washA: 1, w: 2, col: '#5a3a08' }); pop(); txt('МОСКВА', 1500, 470, 28, { font: 'Osw', col: '#3a2a3a', a }); ctx.restore(); }
      for (let q = 0; q < 14; q++) { const x = -300 + q * 190; poly([[x - 40, 660], [x, 560 - (q % 3) * 30], [x + 40, 660]], { wash: '#3a4a40', washA: 1, w: 1.4, col: '#1a2a20' }); } });
    lay(1.9, () => { vgrad(700, 1300, ['#f2f4f8', '#d8dee8']); for (let q = 0; q < 2; q++) pencil([[-400, 960 + q * 40], [2400, 950 + q * 40]], { w: 4, col: '#a8b4c4', pass2: false }); for (let q = 0; q < 30; q++) ell((q * 131) % 2400 - 200, 900 + (q * 43) % 300, 40, 8, { wash: '#c8d0dc', washA: 0.7, line: false }); });
    lay(1.45, () => { push(sx, 975, 1); horse(-280, 0, 1, t, { walk: true }); rect(-150, -20, 320, 30, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); pencil([[-160, 10], [190, 10]], { w: 6, col: '#3a2a1a', pass2: false });
        human(10, -30, 0.85, t, { body: '#5a3a2a', skin: '#d8a882', hat: null, legs: '#2a2a2a', beard: 'short', hair: '#2a1a10', armR: 'down', seed: 7710, face: 'calm', look: 0.4 });
        for (let q = 0; q < 7; q++) pencil([[-140 + q * 48, -20], [-140 + q * 48, -330]], { w: 7, col: '#2a2a30', pass2: false }); for (const y of [-330, -175]) pencil([[-150, y], [160, y]], { w: 7, col: '#2a2a30', pass2: false }); pop();
      for (let q = 0; q < 4; q++) guardM(sx - 600 + q * 200 + (q > 1 ? 700 : 0), 995, 0.95, t, { seed: 7720 + q, armR: 'hold', prop: 'musket', face: 'calm', walk: true, flip: 1 }); });
    lay(1.6, () => { motes(70, [0, 0, W, 1080], '#ffffff', t, 7730, { sp: 60, vx: -20, sz: 3, a: 0.8 }); });
    lay(0.72, () => { for (let q = 0; q < 3; q++) { push(-60 + q * 70, 1100, 1); pencil([[0, 0], [10, -340]], { w: 12, col: '#3a2a1a', pass2: false }); ell(10, -300, 60, 20, { wash: '#f6f8fc', washA: 1, w: 1.6, col: '#a8b4c4' }); pop(); } });
  }
  function field(t) {
    lay(8, () => { vgrad(-400, 1300, ['#a8c4e0', '#dce8f0', '#f6ecd0']); glow(1500, 200, 500, 'rgba(255,240,200,1)', 0.4); });
    lay(4.5, () => { sil([[-500, 700], [-500, 620], [800, 590], [2500, 630], [2500, 700]], '#8aa06a', 1); for (let q = 0; q < 6; q++) { push(200 + q * 330, 650, 0.6); rect(-80, -90, 160, 90, { wash: '#8a6a44', washA: 1, w: 2, col: L }); poly([[-100, -90], [0, -170], [100, -90]], { wash: '#8a7a4a', washA: 1, w: 2, col: L }); pop(); }
      push(1300, 600, 0.6); rect(-50, -160, 100, 160, { wash: '#f2ece0', washA: 1, w: 2, col: '#5a5a4a' }); ell(0, -190, 44, 50, { wash: '#2a6a4a', washA: 1, w: 2, col: '#0a2a1a' }); pop(); });
    lay(2.8, () => { for (let q = 0; q < 9; q++) { const x = -100 + q * 260; push(x, 760, 0.8); poly([[-60, 0], [-40, -120], [0, -160], [40, -120], [60, 0]], { wash: '#d8b860', washA: 1, w: 2, col: '#5a4a1a' }); for (let r = 0; r < 4; r++) pencil([[-40 + r * 26, -10], [-20 + r * 14, -140]], { w: 1.6, col: '#8a6a2a', a: 0.6, pass2: false }); pop(); }
      for (let q = 0; q < 7; q++) human(60 + q * 290, 790, 0.55, t, { body: q % 2 ? '#c83a2a' : '#f2ece0', skin: '#d8a882', hat: q % 2 ? 'scarf' : 'cap', hatCol: q % 2 ? '#e8c030' : '#5a4a3a', long: q % 2, legs: '#4a3a2a', armR: 'swing', prop: q % 3 === 0 ? 'axe' : undefined, seed: 7760 + q, face: 'calm', flip: q % 2 ? -1 : 1 }); });
    lay(1.9, () => { vgrad(690, 1300, ['#a8884a', '#6a5028']); for (let q = 0; q < 18; q++) pencil([[-400, 720 + q * 34], [2400, 700 + q * 38]], { w: 3, col: '#4a3418', a: 0.6, pass2: false }); });
    lay(1.45, () => { push(520, 960, 1); horse(-160, 0, 0.9, t, { walk: true }); pencil([[-60, -60], [120, -40]], { w: 4, col: '#5a3a1a', pass2: false }); human(160, 0, 1.0, t, { body: '#f2ece0', bodyD: '#a89878', skin: '#d8a882', hat: 'cap', hatCol: '#5a4a3a', legs: '#7a6a4a', beard: 'long', armR: 'hold', seed: 7740, face: 'calm', walk: true }); pop();
      push(1000, 985, 1); for (let q = 0; q < 8; q++) pencil([[-120 + q * 34, 0], [-120 + q * 34, -100]], { w: 6, col: '#7a5a3a', pass2: false }); pencil([[-130, -70], [130, -70]], { w: 6, col: '#7a5a3a', pass2: false }); pop();
      human(860, 990, 0.85, t, { body: '#c83a2a', skin: '#e0b494', hat: 'scarf', hatCol: '#e8c030', long: 1, legs: '#4a3a2a', armR: 'hold', prop: 'basket', seed: 7741, face: 'calm' }); });
    lay(1.6, () => { rays(1500, 200, 2.6, 0.5, 1600, 'rgba(255,240,200,1)', 0.08, 5, t); motes(14, [0, 300, W, 900], '#fff6d8', t, 7750, { sp: 3, vx: 4, sz: 2, a: 0.35, add: true }); });
    lay(0.72, () => { for (let q = 0; q < 30; q++) pencil([[-100 + q * 16, 1100], [-100 + q * 16 + Math.sin(t + q) * 10, 900 - (q * 37 % 120)]], { w: 5, col: '#c8a040', pass2: false }); });
  }
  WORLD.pugachev = (t, u, cat) => { const sh = pgShot(t); if (sh === 0) camp(t); else if (sh === 1) convoy(t); else field(t);
    lay(1, () => { castShadow(catPose('pugachev', t, u).x, 1000, 110, 260, sh === 0 ? 0.9 : -0.9, 0.3, '#1a1008'); cat(); });
    scr(() => { moodDark(W * 0.5, H * 0.55, 480, 1300, sh === 0 ? '#0a0404' : '#1a1a20', sh === 0 ? 0.45 : 0.25);
      if (sh === 0 && t > EV.pg_peter) { const k = popK(t, EV.pg_peter, 0.35); push(1080, 290, k); ell(-90, 0, 64, 80, { wash: '#2a1a10', washA: 1, w: 7, col: L1.gold }); ell(-90, 6, 36, 42, { wash: '#ecc8a0', washA: 1, w: 2, col: L }); txt('ПЁТР III', -90, 104, 18, { font: 'Osw', col: '#f6ecd6' });
        txt('≠', 10, 10, 80, { font: 'Osw', col: L1.red }); ell(110, 0, 64, 80, { wash: '#2a1a10', washA: 1, w: 7, col: '#8a8a8a' }); ell(110, 6, 36, 42, { wash: '#d8a882', washA: 1, w: 2, col: L }); blob([[80, 26], [110, 54], [140, 26], [110, 36]], { wash: '#2a1a10', washA: 1, line: false }); txt('ПУГАЧЁВ', 110, 104, 18, { font: 'Osw', col: '#f6ecd6' }); pop();
        plaque(500, 270, 420, 110, 'САМОЗВАНЕЦ', t > EV.pg_free ? 'ОБЕЩАЕТ ВОЛЮ КРЕСТЬЯНАМ' : '1773', { k: popK(t, EV.pg_peter + 0.2, 0.35), band: '#7a1a1a', size: 48, subSize: 22 }); }
      if (sh === 1) { MAPFLY.calendar(520, 300, t > EV.pg_war + 0.9 ? 1775 : 1773, popK(t, EV.pg_war, 0.35), 1773, clamp((t - EV.pg_war - 0.6) / 0.4), { sub: 'ВОЙНА ДВА ГОДА', s: 1 });
        if (t > EV.pg_exec) plaque(1080, 280, 420, 110, 'МОСКВА · 1775', 'КАЗНЬ', { k: popK(t, EV.pg_exec, 0.35), band: '#3a3a3a', size: 44, subSize: 26 }); }
      if (sh === 2) { const y = Math.round(counterV(t, EV.pg_crack + 0.4, Math.max(0.8, EV.pg_90 - EV.pg_crack - 0.4), 1775, 1861)); bigT(String(y), 560, 300, 120, y >= 1861 ? '#ffe08a' : '#f6ecd6', { k: popK(t, EV.pg_crack + 0.3, 0.35) });
        const f = clamp((y - 1775) / 86); rect(260, 390, 600, 24, { wash: '#3a2a1a', washA: 0.7, w: 2, col: L }); rect(260, 390, 600 * f, 24, { wash: L1.red, washA: 1, line: false }); txt('ЕЩЁ ПОЧТИ 90 ЛЕТ', 560, 460, 30, { font: 'Osw', col: '#f6ecd6', a: clamp((t - EV.pg_90) / 0.3) }); } });
    cut(t, EV.pg_war - 0.05); cut(t, EV.pg_crack - 0.05);
  };
  DIR.pugachev = { outfit: 'tulup', light: { side: 1, rim: '#ffa060' }, grade: ['#3a2a2a', 0.08],
    act: () => [[S0.pugachev, 'talk'], [EV.pg_name, 'suspicious'], [EV.pg_peter, 'sideeye'], [EV.pg_free, 'awe'], [EV.pg_war, 'cold'], [EV.pg_exec, 'annoyed'], [EV.pg_crack, 'suspicious'], [EV.pg_90, 'sideeye']],
    pose: (t, u, b) => { const sh = pgShot(t);
      if (sh === 0) return Object.assign(b, { x: 1480, y: 1000, s: 0.95, flip: true, look: [0.7, -0.2], hand: t > EV.pg_peter && t < EV.pg_free ? [150, -300] : undefined, point: t > EV.pg_peter && t < EV.pg_free });
      if (sh === 1) return Object.assign(b, { x: 1520, y: 1000, s: 0.95, flip: true, look: [0.7, 0], frost: true, hand: [60, -230] });
      return Object.assign(b, { x: 1460, y: 1000, s: 0.95, flip: true, look: [0.6, -0.3], hand: t > EV.pg_90 ? [130, -150] : undefined }); },
    cam: () => [[S0.pugachev, 960, 540, 0.03], [EV.pg_name, 800, 520, 0.14], [EV.pg_peter, 1000, 520, 0.1], [EV.pg_war - 0.06, 1100, 540, 0.12], [EV.pg_war - 0.04, 700, 540, 0.06], [EV.pg_exec, 1000, 520, 0.08],
      [EV.pg_crack - 0.06, 1100, 520, 0.1], [EV.pg_crack - 0.04, 800, 540, 0.04], [S1.pugachev, 860, 540, 0.1]] };
  TRANS_IN.pugachev = TR.tear(11);
})();
