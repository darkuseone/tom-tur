/* 045 — сцена `today` (2026). Сумерки: закат за Сфинксом слева, справа через дорогу горят неоновые вывески фастфуда — второй источник света.
   «сегодня Каир» — смог, небоскрёбы и Каирская башня на горизонте. «двадцать пять миллионов» — табло-счётчик ≈ 25 600 000 (ООН, 2025).
   «Сфинкс смотрит» — жёлтый пунктир взгляда из глаза Сфинкса на вывески. «фастфуд» — вывески вспыхивают, Том откусывает картошку фри.
   Дорога: маршрутка, тук-тук, такси, автобус туристов; толпа с телефонами, верблюд для фото, полицейский. Бренды не показываем — только общие слова. */
(() => {
  const L = CAC.ink, NEON = '#ff4a3a', NEON2 = '#ffd040';
  EV.td_today = wtk('t1', 'сегодня'); EV.td_25 = wtk('t1', 'двадцать'); EV.td_sph = wtk('t1', 'Сфинкс'); EV.td_ff = wtk('t1', 'фастфуд.');
  const SX = -130, SY = 1517, SS = 1.8, EYE = [SX + 262 * SS, SY - 286 * SS];      // Сфинкс в профиль, смотрит вправо

  function sky(t) { vgrad(-300, 1300, ['#2a2a5a', '#7a4a7a', '#e07a5a', '#f2a860'], 1);
    glow(-40, 980, 420, 'rgba(255,170,110,1)', 0.5);
    ctx.save(); ctx.globalAlpha = 0.35; const g = ctx.createLinearGradient(0, 880, 0, 1100); g.addColorStop(0, 'rgba(200,150,140,0)'); g.addColorStop(1, 'rgba(200,150,140,1)'); ctx.fillStyle = g; ctx.fillRect(-600, 880, 2400, 220); ctx.restore();   // смог
    for (let q = 0; q < 3; q++) { const x = ((q * 600 + t * 40) % 2000) - 400, y = 520 + q * 60; ell(x, y, 4, 4, { wash: '#ff6a5a', washA: Math.sin(t * 6 + q) > 0 ? 1 : 0.3, line: false }); } }   // огни самолётов
  function skyline(t) {                                                         // Каир на горизонте: башни, Каирская башня-лотос, минареты, окна загораются
    for (let q = 0; q < 22; q++) { const r = rng(46500 + q), x = -300 + q * 80, w = 50 + r() * 40, h = 90 + r() * 220; const b = rect(x, 1100 - h, w, h, { wash: q % 3 ? '#5a4a6a' : '#6a5a72', washA: 1, w: 1.2, col: '#2a2030' });
      for (let i = 0; i < 6; i++) { const wy = 1100 - h + 14 + i * 26; if (wy > 1090) break; for (let j = 0; j < 3; j++) if (hsh(q * 9 + i * 3 + j, 46510) % 100 > 45) rect(x + 8 + j * (w - 16) / 3, wy, 8, 10, { wash: '#ffd890', washA: 0.85, line: false }); } }
    push(980, 1100, 0.9); rect(-12, -380, 24, 380, { wash: '#8a7a8a', washA: 1, w: 1.6, col: '#2a2030' }); for (let q = 0; q < 8; q++) pencil([[-12, -60 - q * 40], [12, -40 - q * 40]], { w: 1.4, col: '#4a3a4a', pass2: false }); blob([[-34, -380], [-24, -430], [0, -446], [24, -430], [34, -380]], { wash: '#9a8a9a', washA: 1, w: 1.6, col: '#2a2030' }); ell(0, -450, 5, 5, { wash: '#ff4a3a', washA: 1, line: false }); pop();
    for (const x of [140, 300]) minaretCA(x, 1100, 0.3, { col: '#8a7a8a', colD: '#5a4a5a' }); }
  function sphinx(t) {                                                           // Сфинкс в профиль на подсвеченной площадке; ограда раскопа, прожекторы
    const p = rect(-600, SY - 10, 1300, 70, { wash: '#c8a070', washA: 1, w: 2, col: L }); hatch(p.path, p.bb, { gap: 12, ang: 0.05, col: '#8a6a40', a: 0.3, w: 1 });
    sphinxSide(SX, SY, SS, t, { nose: 0, flip: -1 });
    for (const x of [-200, 300]) { rect(x, SY - 30, 40, 30, { wash: '#3a3a42', washA: 1, w: 1.4, col: L }); glow(x + 20, SY - 30, 60, 'rgba(255,230,180,1)', 0.25); }
    const w = rect(-600, SY + 40, 1300, 60, { wash: '#b88a58', washA: 1, w: 2, col: L }); for (let q = 0; q < 16; q++) pencil([[-600 + q * 82, SY + 40], [-600 + q * 82, SY + 100]], { w: 1.4, col: '#7a5a34', pass2: false });
    if (t > EV.td_sph) { const k = clamp((t - EV.td_sph) / 0.5), tx = 780, ty = 1000; ctx.save(); ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 50; pencil([EYE, [lerp(EYE[0], tx, k), lerp(EYE[1], ty, k)]], { w: 6, col: NEON2, pass2: false, gap: false }); ctx.restore();
      ell(EYE[0], EYE[1], 22, 16, { col: NEON2, w: 4 }); } }
  function street(t) {                                                           // дом напротив: вывески фастфуда, балконы, кондиционеры, тарелки, бельё; первый этаж — кафе
    const fl = t > EV.td_ff ? 1 : 0.55 + 0.1 * Math.sin(t * 20), x0 = 640, top = 640;
    const b = rect(x0, top, 720, 800, { wash: '#c89a78', washA: 1, w: 2.2, col: L }); shadeG(b.path, x0, 0, x0 + 720, 0, '#7a5a4a', 0.35); hatch(b.path, b.bb, { gap: 14, ang: 1.3, col: '#8a6a52', a: 0.15, w: 1 });
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const wx = x0 + 40 + c * 170, wy = top + 40 + r * 130; const lit = hsh(r * 4 + c, 46520) % 100 > 35; rect(wx, wy, 90, 80, { wash: lit ? '#ffd890' : '#3a3040', washA: 1, w: 1.6, col: L }); pencil([[wx + 45, wy], [wx + 45, wy + 80]], { w: 1.4, col: L, pass2: false });
      if (r % 2) { rect(wx - 10, wy + 80, 110, 10, { wash: '#6a5a5a', washA: 1, w: 1.2, col: L }); for (let i = 0; i < 6; i++) pencil([[wx - 6 + i * 20, wy + 80], [wx - 6 + i * 20, wy + 60]], { w: 1.2, col: L, pass2: false }); }
      if ((r + c) % 3 === 0) rect(wx + 96, wy + 20, 36, 26, { wash: '#e8e4dc', washA: 1, w: 1.2, col: L });
      if (r === 0 && c % 2) { ell(wx + 60, wy - 20, 20, 12, { wash: '#e0dcd4', washA: 1, w: 1.2, col: L }); } }
    pencil([[x0 + 40, top + 300], [x0 + 300, top + 320]], { w: 1.4, col: L, pass2: false }); for (let q = 0; q < 5; q++) rect(x0 + 60 + q * 48, top + 304 + q * 3, 30, 36, { wash: ['#e84a3a', '#3a8ac8', '#f0e0a0', '#5aa85a', '#e8e4dc'][q], washA: 1, w: 1, col: L });
    const sg = [[x0 + 20, 1060, 'PIZZA', NEON], [x0 + 250, 920, 'CHICKEN', NEON2], [x0 + 20, 920, 'BURGER', '#ff8a3a']];
    for (const [x, y, s, c] of sg) { glow(x + 110, y + 40, 180, c, 0.25 * fl); rect(x, y, 220, 80, { wash: '#1a1020', washA: 1, w: 3, col: c }); ctx.save(); ctx.globalAlpha = fl; txt(s, x + 110, y + 46, 46, { col: c, font: 'Osw' }); ctx.restore(); }
    rect(x0, 1160, 720, 280, { wash: '#2a1a20', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) { rect(x0 + 30 + q * 230, 1200, 200, 200, { wash: '#ffe0a8', washA: 1, w: 1.8, col: L }); human(x0 + 90 + q * 230, 1400, 0.42, t, { body: ['#c8302a', '#e8e4dc', '#3a6ab0'][q], legs: '#2a2a2a', skin: ['#a8724a', '#f0c8a8', '#8a5a3a'][q], seed: 400 + q, face: 'smile', armL: 'hold', prop: q === 1 ? 'phone' : null }); }
    for (let q = 0; q < 6; q++) { const x = x0 + 20 + q * 120; poly([[x, 1160], [x + 120, 1160], [x + 110, 1200], [x + 10, 1200]], { wash: q % 2 ? '#c8302a' : '#f4efe4', washA: 1, w: 1.2, col: L }); } }
  function road(t) {                                                             // дорога: маршрутка, тук-тук, такси, автобус туристов, верблюд для фото
    const r = rect(-600, 1480, 2300, 120, { wash: '#4a4048', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 14; q++) rect(-560 + q * 170 - ((t * 120) % 170), 1536, 80, 8, { wash: '#e8e0c0', washA: 1, line: false });
    const veh = (x, y, w, h, c, lab) => { const v = rect(x, y - h, w, h, { wash: c, washA: 1, w: 2, col: L }); shadeG(v.path, 0, y - h, 0, y, '#000', 0.25); for (let q = 0; q < Math.floor(w / 60); q++) rect(x + 10 + q * 60, y - h + 10, 46, 30, { wash: '#a8c8e0', washA: 1, w: 1.2, col: L }); for (const wx of [x + 30, x + w - 30]) ell(wx, y, 18, 18, { wash: '#1a1a1a', washA: 1, w: 1.4, col: L }); ell(x + w - 4, y - 20, 8, 6, { wash: '#ffe8a0', washA: 1, line: false }); if (lab) txt(lab, x + w / 2, y - h - 14, 20, { col: '#f4efe4', font: 'Osw' }); };
    veh(((t * 160) % 2200) - 500, 1520, 260, 120, '#f4efe4', null); veh(((t * 90 + 900) % 2200) - 500, 1570, 200, 90, '#1a1a1a', 'TAXI'); rect(((t * 90 + 900) % 2200) - 460, 1500, 120, 10, { wash: '#f4efe4', washA: 1, line: false });
    veh(1500 - ((t * 120) % 2300), 1560, 140, 80, '#e8b030', null); veh(1800 - ((t * 70) % 2600), 1530, 420, 150, '#3a6ab0', 'TOURS');
    camelCA(300, 1610, 0.55, t, { flip: -1, cloth: '#c8302a' }); human(300, 1470, 0.42, t, { body: '#f0ece0', hat: 'brim', hatCol: '#e8d8a8', skin: '#f0c8a8', seed: 411, face: 'grin', armR: 'up', prop: 'phone' }); }
  function people(t) {                                                           // туристы с телефонами и палками для селфи, продавец, полицейский, дети
    crowd(-100, 1200, 1660, 16, t, 46530, { s: 0.85, phones: 1, cols: ['#c8302a', '#3a6ab0', '#e8e4dc', '#5aa85a', '#e8b030'] });
    human(900, 1720, 0.62, t, { body: '#f0f0f0', legs: '#1a1a2a', skin: '#a8724a', hat: 'police', hatCol: '#1a1a2a', armL: 'hips', seed: 421, face: 'calm', look: -0.5, flip: -1 });
    human(1040, 1730, 0.6, t, { body: '#e8dcc8', legs: '#5a4a3a', skin: '#8a5a3a', hat: 'scarf', hatCol: '#e8e0d0', armL: 'hold', armR: 'wave', seed: 423, face: 'grin', long: 1, flip: -1 }); for (let q = 0; q < 3; q++) poly([[1090 + q * 22, 1660], [1100 + q * 22, 1636], [1110 + q * 22, 1660]], { wash: '#e8c070', washA: 1, w: 1, col: L });
    human(420, 1730, 0.6, t, { body: '#3a6ab0', legs: '#e8dcc0', skin: '#f0c8a8', hat: 'cap', hatCol: '#e84a3a', armR: 'up', prop: 'phone', seed: 425, face: 'grin', look: -0.6 }); pencil([[446, 1560], [470, 1440]], { w: 3, col: '#2a2a2a', pass2: false }); rect(462, 1420, 22, 34, { wash: '#1a1a1a', washA: 1, w: 1, col: L });
    human(1180, 1740, 0.44, t, { body: '#e84a8a', legs: '#2a2a3a', skin: '#a8724a', seed: 427, face: 'smile', armL: 'hold' }); }
  function ground(t) {                                                           // тротуар-плитка, бордюр, урна, стакан, пакет, туристическая карта, бутылки
    const g = rect(-600, 1700, 2300, 500, { wash: '#a8907a', washA: 1, line: false }); shadeG(g.path, 0, 1700, 0, 2100, '#4a3a3a', 0.4);
    for (let q = 0; q < 12; q++) pencil([[-600, 1730 + q * 30], [1700, 1730 + q * 30]], { w: 1.2, col: '#6a5a50', a: 0.4, pass2: false }); for (let q = 0; q < 26; q++) pencil([[-560 + q * 90, 1700], [-600 + q * 100, 2100]], { w: 1.2, col: '#6a5a50', a: 0.35, pass2: false });
    rect(-600, 1690, 2300, 18, { wash: '#d8d0c4', washA: 1, w: 1.4, col: L });
    rect(860, 1820, 60, 80, { wash: '#3a6a4a', washA: 1, w: 1.8, col: L }); rect(854, 1810, 72, 14, { wash: '#2a4a3a', washA: 1, w: 1.4, col: L });
    poly([[1000, 1900], [1010, 1850], [1040, 1850], [1046, 1900]], { wash: '#e84a3a', washA: 1, w: 1.4, col: L }); pencil([[1028, 1850], [1036, 1824]], { w: 3, col: '#f4efe4', pass2: false });
    poly([[180, 1900], [200, 1840], [260, 1840], [270, 1900]], { wash: '#c89a5a', washA: 1, w: 1.6, col: L }); for (const x of [560, 584]) { rect(x, 1880, 16, 40, { wash: '#8ad0e8', washA: 0.8, w: 1.2, col: L }); rect(x + 4, 1872, 8, 10, { wash: '#3a6ab0', washA: 1, line: false }); }
    const m = poly([[700, 1960], [780, 1930], [860, 1960], [780, 1990]], { wash: '#f0e8d0', washA: 1, w: 1.4, col: L }); pencil([[740, 1960], [820, 1950]], { w: 2, col: '#3a8ac8', pass2: false }); }
  function counter(t) {                                                          // табло: население агломерации
    if (t < EV.td_25 - 0.05) return; const k = popK(t, EV.td_25 - 0.05, 0.35), g = clamp((t - EV.td_25) / 1.1), n = Math.round(25600000 * (1 - Math.pow(1 - g, 3)) / 1000) * 1000;
    scr(() => { push(540, 790, k); rect(-330, -74, 660, 148, { wash: 'rgba(16,10,20,0.92)', washA: 0.94, w: 4, col: NEON2 });
      txt('КАИР ≈ ' + n.toLocaleString('ru-RU').replace(/,/g, ' '), 0, -6, 58, { col: '#fff2c8', font: 'Osw' }); txt('ЖИТЕЛЕЙ · ОЦЕНКА ООН, 2025', 0, 46, 24, { col: NEON2, font: 'Osw' }); pop(); }); }
  function front(t) {                                                             // передний план: столбики с цепью, край зонта уличного кафе
    for (const x of [-60, 1160]) { rect(x - 10, 1820, 20, 200, { wash: '#2a2a2a', washA: 1, w: 1.4, col: '#000' }); ell(x, 1820, 16, 12, { wash: '#3a3a3a', washA: 1, w: 1.2, col: '#000' }); }
    const P = []; for (let i = 0; i <= 20; i++) { const u = i / 20; P.push([lerp(-60, 1160, u), 1850 + Math.sin(u * Math.PI) * 60]); } pencil(P, { w: 6, col: '#1a1a1a', pass2: false });
    blob([[880, -40], [1300, -40], [1300, 120], [1120, 80], [960, 60]], { wash: '#c8302a', washA: 1, w: 2.4, col: '#000' }); for (let q = 0; q < 5; q++) pencil([[960 + q * 70, 60 + q * 4], [980 + q * 70, -40]], { w: 2, col: '#7a1a14', pass2: false }); }
  function fries(t) {                                                             // картошка фри у Тома
    const k = t > EV.td_ff - 0.4 ? popK(t, EV.td_ff - 0.4, 0.3) : 0; if (!k) return; push(810, 1350, k, -0.15);
    poly([[-36, 0], [-44, -70], [44, -70], [36, 0]], { wash: '#e83a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 7; q++) rect(-38 + q * 11, -110 + (q % 3) * 10, 8, 50, { wash: '#f4c84a', washA: 1, w: 1, col: '#8a6a1a' }); ell(0, -36, 14, 14, { wash: '#f4efe4', washA: 1, line: false }); pop(); }

  WORLD.today = (t, u, cat) => {
    lay(40, () => sky(t)); lay(14, () => skyline(t)); lay(3, () => street(t)); lay(3.4, () => sphinx(t)); lay(2.2, () => road(t)); lay(1.6, () => people(t)); lay(1.4, () => ground(t));
    lay(1, () => { castShadow(640, 1780, 140, 260, 0.9, 0.3, '#2a1a2a'); cat(); fries(t); }); lay(0.6, () => front(t));
    lay(2, () => motes(20, [-100, 1300, 900, 1700], '#ffd8a0', t, 46540, { sp: 4, vx: 6, sz: 2.4, a: 0.35, wob: 5 }));
    scr(() => moodDark(700, 1100, 600, 1400, '#1a0a1a', 0.3)); depthFog('#e0a0a0', 0.03); counter(t);
  };
  DIR.today = {
    outfit: 'hoodieCAI', light: { side: 1, rim: '#ff8a6a' }, grade: ['#1a0a1a', 0.04], hud: () => {},
    act: () => [[S0.today, 'smug'], [EV.td_25, 'awe'], [EV.td_sph, 'sideeye'], [EV.td_ff, 'grin']],
    pose: (t, u, b) => { const w1 = clamp(u / 0.8); return Object.assign(b, { x: lerp(560, 660, sm(w1)), y: 1780, s: 0.95, walk: w1 < 1 ? t * 9 : 0, look: t > EV.td_sph ? [-0.8, -0.3] : [0.5, -0.4],
      hand: t > EV.td_ff - 0.4 ? [150, -430] : [140, -300], point: t > EV.td_sph && t < EV.td_ff - 0.4, squash: 0 }); },
    cam: () => [[S0.today, 560, 1080, -0.06], [EV.td_25, 580, 1060, -0.02], [EV.td_sph - 0.1, 520, 1100, 0.02], [EV.td_sph + 0.5, 600, 1080, 0.08], [EV.td_ff + 0.2, 700, 1120, 0.12], [S1.today, 700, 1130, 0.14]]
  };
  TRANS_IN.today = { a: 0.0, b: 0.42, fx(k, t, A, B) { const e = clamp(k), cw = A.width, ch = A.height, sc = cw / 1080;   // диафрагма камеры туриста: щёлк — и 1378 сменяется 2026
    scr(() => { const open = e < 0.5 ? 1 - e * 2 : (e - 0.5) * 2, R = (20 + open * 1300) * sc, cx = 540 * sc, cy = 1000 * sc, rot = e * 2.2;
      ctx.drawImage(e < 0.5 ? A : B, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, cw, ch);
      for (let i = 7; i >= 0; i--) { const a = rot + i / 8 * 2 * Math.PI; const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; i === 7 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.closePath();
      ctx.fillStyle = '#141014'; ctx.fill('evenodd');
      ctx.strokeStyle = '#3a3438'; ctx.lineWidth = 3 * sc; for (let i = 0; i < 8; i++) { const a = rot + i / 8 * 2 * Math.PI; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.lineTo(cx + Math.cos(a + 0.9) * (R + 1400 * sc), cy + Math.sin(a + 0.9) * (R + 1400 * sc)); ctx.stroke(); } ctx.restore();
      if (Math.abs(e - 0.5) < 0.08) { ctx.save(); ctx.globalAlpha = 1 - Math.abs(e - 0.5) / 0.08; ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, cw, ch); ctx.restore(); } }); } };
})();
