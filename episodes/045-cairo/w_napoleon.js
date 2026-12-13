/* 045 — сцена `napoleon` (1798). Жаркий июльский день, солнце слева сверху, пыль от армии.
   «тысяча…» — плашка-карта похода: Тулон → Мальта → Александрия → Каир (пунктир флота).
   «Наполеон» — крупно на белом коне, треуголка поперёк, указывает на пирамиды; за ним строй пехоты с триколорами, лагерь палаток, учёные с теодолитом.
   На «Сорок веков» — лента-цитата. «смотрят» — камера к Сфинксу: красный пунктир из жерла пушки в нос и «?» — подозрение (опровергнет Норден).
   Сражения в кадре нет: армия стоит строем. */
(() => {
  const L = CAC.ink, BL = '#2a4a9a', WH = '#f4f0e6', RD = '#c8302a';
  EV.np_year = wtk('s5', 'тысяча'); EV.np_nap = wtk('s5', 'Наполеон'); EV.np_pyr = wtk('s5', 'пирамид:'); EV.np_40 = wtk('s5', '«Сорок');
  EV.np_look = wtk('s5', 'смотрят'); EV.np_you = wtk('s5', 'вас!»');
  const HX = 700, HY = 1150, HS = 0.7;                                          // голова Сфинкса (анфас, без носа)
  const CX = 470, CY = 1790, CS = 1.25, CA = -0.42;                              // пушка: колесо, ствол к Сфинксу

  function sky(t) { vgrad(-300, 1300, ['#4a84c4', '#9cc2e0', '#f0dcb8', '#f4cc90'], 1);
    glow(150, 360, 420, 'rgba(255,250,220,1)', 0.45); ell(150, 360, 60, 60, { wash: '#fffbe8', washA: 1, line: false });
    for (let q = 0; q < 4; q++) { const x = ((q * 400 + t * 8) % 1900) - 400, y = 380 + q * 90; blob([[x, y], [x + 160, y - 20], [x + 340, y - 4], [x + 380, y + 16], [x + 60, y + 18]], { wash: '#fff6e8', washA: 0.4, line: false }); }
    for (let q = 0; q < 3; q++) { const x = 900 - q * 70 + Math.sin(t + q) * 20, y = 560 + q * 26; pencil([[x - 14, y], [x, y - 8], [x + 14, y]], { w: 2.4, col: '#3a2a1a', pass2: false }); } }   // коршуны
  function far(t) {                                                              // пирамиды Хуфу и Хафра, деревня с пальмами и минаретом
    const d = blob([[-500, 1140], [300, 1110], [1000, 1130], [1600, 1110], [1600, 1320], [-500, 1320]], { wash: '#e8c48a', washA: 1, w: 1.8, col: L }); shadeG(d.path, 0, 1110, 0, 1320, '#a87a44', 0.35);
    pyramidCA(330, 1140, 640, 440, t, { side: 1, lit: '#f2d8a4', dk: '#a87a48', rows: 18 }); pyramidCA(960, 1150, 600, 410, t, { side: 1, lit: '#ecd09a', dk: '#a07044', rows: 16, cap: true });
    pyramidCA(1300, 1150, 260, 170, t, { side: 1, lit: '#e8c890', dk: '#9a6a40', rows: 8 });
    for (let q = 0; q < 9; q++) palmCA(-420 + q * 56, 1150, 0.28, t, { bend: 0.1 }); minaretCA(-180, 1150, 0.32, {}); domeCA(-100, 1150, 70, 60, {});
    for (let q = 0; q < 6; q++) rect(-360 + q * 44, 1110 - (q % 3) * 14, 38, 40 + (q % 3) * 14, { wash: '#d8b078', washA: 1, w: 1.2, col: L }); }
  function camp(t) {                                                             // лагерь: палатки с вымпелами, кони у коновязи, часовые
    for (let q = 0; q < 8; q++) { const x = -260 + q * 200 + (q % 2) * 40, y = 1430 + (q % 3) * 10, w = 120 + (q % 2) * 30;
      const tn = poly([[x - w / 2, y], [x, y - 90], [x + w / 2, y]], { wash: '#f4ecd8', washA: 1, w: 1.8, col: L }); shadeG(tn.path, x, 0, x + w / 2, 0, '#a89878', 0.4); poly([[x - 12, y], [x, y - 50], [x + 12, y]], { wash: '#5a4630', washA: 1, w: 1.2, col: L });
      pencil([[x, y - 90], [x, y - 130]], { w: 2, col: '#4a3018', pass2: false }); for (let i = 0; i < 3; i++) rect(x + i * 10, y - 130, 10, 16, { wash: [BL, WH, RD][i], washA: 1, line: false }); }
    for (let q = 0; q < 3; q++) horseCA(1080 + q * 70, 1450, 0.42, t, { col: ['#6a4a2a', '#2a1a10', '#a07040'][q], graze: q % 2 });
    for (let q = 0; q < 4; q++) human(-120 + q * 90, 1446, 0.34, t, { body: BL, legs: WH, skin: '#e8b890', hat: 'tricorn', seed: 260 + q, armL: q % 2 ? 'hold' : 'down', prop: q % 2 ? 'spear' : null, walk: q === 2 ? t * 3 : 0 }); }
  function sphinx(t) {                                                           // Сфинкс по шею в песке, без носа; у него учёный и проводник
    push(HX, HY, HS); sphinxHead(0, 0, 1, t, { nose: 0 }); pop();
    const sd = blob([[HX - 420, HY + 280], [HX - 300, HY + 130], [HX - 160, HY + 120], [HX + 160, HY + 122], [HX + 320, HY + 140], [HX + 440, HY + 280]], { wash: '#f0cf98', washA: 1, w: 2.2, col: L }); shadeG(sd.path, 0, HY + 120, 0, HY + 280, '#b08850', 0.4);
    for (let q = 0; q < 5; q++) pencil([[HX - 330 + q * 140, HY + 180 + (q % 2) * 24], [HX - 250 + q * 140, HY + 168 + (q % 2) * 24]], { w: 2, col: '#b08850', a: 0.6, pass2: false });
    human(HX - 300, HY + 160, 0.36, t, { body: '#f0ece0', legs: '#3a2a2a', skin: '#f0c8a8', hat: 'brim', hatCol: '#2a2a2a', armL: 'hold', armR: 'point', prop: 'scroll', seed: 271, face: 'shock', look: 0.5 });
    human(HX + 290, HY + 170, 0.34, t, { body: '#e8dcc0', legs: '#5a4a3a', skin: '#a8724a', hat: 'turban', hatCol: '#f2ece0', armL: 'hold', prop: 'stick', seed: 273, face: 'calm', flip: -1 });
    if (t > EV.np_look) { const k = popK(t, EV.np_look, 0.3); ctx.save(); ctx.setLineDash([14, 10]); ctx.lineDashOffset = -t * 40; ctx.strokeStyle = '#ff3a2a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(HX, HY + 14, 56 * k, 62 * k, 0, 0, 6.283); ctx.stroke(); ctx.restore();
      if (t > EV.np_look + 0.35) { const q = popK(t, EV.np_look + 0.35, 0.3); push(HX - 150, HY - 40, q, -0.1); txt('?', 0, 0, 130, { col: '#ff3a2a', font: 'Osw' }); pop(); } } }
  function soldier(x, y, s, t, i, o = {}) {                                      // пехотинец: синий мундир, белая перевязь, треуголка, ружьё
    human(x, y, s, t, { body: BL, bodyD: '#122a5a', legs: WH, boots: '#1a1a1a', skin: ['#e8b890', '#d8a070', '#f0c8a8'][i % 3], hat: o.hat || 'tricorn', hatCol: '#1a1a22', armL: 'hold', prop: 'spear', seed: 200 + i, face: o.face || 'calm', belt: WH, look: o.look || 0, armR: o.armR, flip: o.flip });
    pencil([[x - 26 * s, y - 190 * s], [x + 26 * s, y - 120 * s]], { w: 5 * s, col: WH, pass2: false }); }
  function flag(x, y, h, t, s = 1) { pencil([[x, y], [x, y - h]], { w: 6 * s, col: '#4a3018', pass2: false }); const wv = Math.sin(t * 4 + x) * 10 * s;
    [[BL, 0], [WH, 1], [RD, 2]].forEach(([c, i]) => blob([[x + i * 44 * s, y - h + wv * i / 3], [x + (i + 1) * 44 * s, y - h + wv * (i + 1) / 3], [x + (i + 1) * 44 * s, y - h + 96 * s + wv * (i + 1) / 3], [x + i * 44 * s, y - h + 96 * s + wv * i / 3]], { wash: c, washA: 1, w: 1.4, col: L }));
    ell(x, y - h - 8 * s, 10 * s, 10 * s, { wash: CAC.gold, washA: 1, w: 1, col: L }); }
  function army(t) {                                                             // два ряда пехоты, знамёна, барабанщик, учёный с теодолитом, верблюд обоза
    const cheer = t > EV.np_you;
    for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) { const x = -260 + i * 100 + r * 50; if (x > 300 && x < 420) continue;
      soldier(x, 1560 + r * 50, 0.6, t, i + r * 8, { armR: cheer && (i + r) % 2 ? 'up' : 'down', face: cheer ? 'grin' : 'calm', hat: (i + r) % 4 ? 'tricorn' : 'helmet' }); }
    flag(-120, 1540, 400, t, 1); flag(1000, 1560, 520, t, 1);
    human(300, 1620, 0.62, t, { body: BL, legs: WH, skin: '#f0c8a8', hat: 'tricorn', hatCol: '#1a1a22', armL: 'hold', armR: 'swing', seed: 233, face: cheer ? 'grin' : 'calm' });   // барабанщик
    ell(330, 1500, 34, 24, { wash: '#e8e0d0', washA: 1, w: 1.8, col: L }); rect(296, 1500, 68, 34, { wash: RD, washA: 1, w: 1.6, col: L }); for (let q = 0; q < 4; q++) pencil([[300 + q * 18, 1500], [308 + q * 18, 1534]], { w: 2, col: CAC.gold, pass2: false });
    const hit = Math.abs(Math.sin(t * 9)) > 0.7; pencil([[296, 1470], [320, hit ? 1494 : 1474]], { w: 3, col: '#4a3018', pass2: false });
    push(1120, 1620, 0.85); for (const a of [-0.3, 0, 0.3]) pencil([[0, 0], [Math.sin(a) * 60, -120]], { w: 3, col: '#4a3018', pass2: false }); rect(-30, -150, 60, 34, { wash: '#c8a040', washA: 1, w: 1.6, col: L }); ell(34, -134, 10, 10, { wash: '#8ad0e8', washA: 1, w: 1.4, col: L }); pop();
    human(1200, 1630, 0.6, t, { body: '#2a2a2a', legs: '#e8dcc0', skin: '#f0c8a8', armL: 'hold', prop: 'scroll', seed: 231, face: t > EV.np_look ? 'shock' : 'calm', hat: 'brim', hatCol: '#1a1a1a', look: -0.5, flip: -1 });
    camelCA(1290, 1640, 0.6, t, { flip: -1 }); }
  function haze(t) {                                                             // пыль от армии — мягкая полоса, без овалов
    ctx.save(); const g = ctx.createLinearGradient(0, 1360, 0, 1600); g.addColorStop(0, 'rgba(244,220,170,0)'); g.addColorStop(0.55, 'rgba(244,220,170,0.42)'); g.addColorStop(1, 'rgba(244,220,170,0)'); ctx.fillStyle = g; ctx.fillRect(-600, 1360, 2400, 240); ctx.restore(); }
  function cannon(t) {                                                           // пушка — «подозреваемая»: лафет, колесо, ствол на Сфинкса, ядра, банник
    push(CX, CY, CS); const tr = blob([[-150, -10], [-130, -40], [60, -96], [90, -80], [-110, 0]], { wash: '#6a4a2a', washA: 1, w: 2.2, col: L }); hatch(tr.path, tr.bb, { gap: 7, ang: 0.4, col: '#3a2410', a: 0.3, w: 1 });
    ctx.save(); ctx.translate(40, -96); ctx.rotate(CA); const br = rect(-70, -26, 260, 52, { wash: '#4a4a54', washA: 1, w: 2.4, col: L }); shadeG(br.path, 0, -26, 0, 26, '#1a1a22', 0.5); rect(180, -32, 26, 64, { wash: '#3a3a44', washA: 1, w: 2, col: L }); ell(206, 0, 10, 26, { wash: '#0a0a0e', washA: 1, w: 1.4, col: L }); for (const x of [-20, 60, 130]) rect(x, -28, 10, 56, { wash: '#6a6a74', washA: 1, w: 1, col: L }); ctx.restore();
    ell(-20, -60, 66, 66, { col: '#3a2410', w: 10 }); ell(-20, -60, 60, 60, { col: '#6a4a2a', w: 5 }); for (let q = 0; q < 10; q++) pencil([[-20, -60], [-20 + Math.cos(q * 0.628) * 60, -60 + Math.sin(q * 0.628) * 60]], { w: 5, col: '#4a3018', pass2: false }); ell(-20, -60, 12, 12, { wash: '#2a2a30', washA: 1, w: 1.4, col: L });
    for (let q = 0; q < 6; q++) ell(150 + (q % 3) * 28 + (q > 2 ? 14 : 0), -14 - (q > 2 ? 24 : 0), 14, 14, { wash: '#2a2a30', washA: 1, w: 1.2, col: L });
    pencil([[-200, 0], [-120, -160]], { w: 5, col: '#6a4a2a', pass2: false }); ell(-120, -164, 14, 10, { wash: '#2a1a10', washA: 1, w: 1.2, col: L }); pop(); }
  function napoleon(t) {                                                         // генерал Бонапарт на белом коне, треуголка поперёк, серый сюртук
    if (t < EV.np_nap - 0.25) return; const k = popK(t, EV.np_nap - 0.25, 0.35), bob = Math.sin(t * 3) * 3; push(880, 1880 + bob, k);
    human(16, -128, 1.02, t, { body: '#8a8a8a', bodyD: '#4a4a4a', legs: WH, boots: '#1a1a1a', skin: '#f0c8a8', hat: 'tricorn', hatCol: '#1a1a22', armR: t < EV.np_look ? 'point' : 'hips', armL: 'hold', seed: 241, face: t > EV.np_40 ? 'grin' : 'calm', hair: '#3a2a1a', look: -0.7, flip: -1, belt: '#e8e0d0' });
    horseCA(0, 0, 1.5, t, { col: '#f2eee6', blanket: RD, flip: -1 });                                     // конь поверх ног — всадник сидит в седле
    pencil([[24, -236], [30, -150], [26, -112]], { w: 18, col: WH, pass2: false }); blob([[8, -120], [44, -124], [52, -100], [6, -96]], { wash: '#1a1a1a', washA: 1, w: 1.6, col: L });   // нога в стремени
    pop(); if (t > EV.np_nap + 0.1 && t < EV.np_40) { const q = popK(t, EV.np_nap + 0.1, 0.3); push(880, 1170, q, 0.03); rect(-190, -30, 380, 60, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: CAC.gold }); txt('ГЕНЕРАЛ БОНАПАРТ · 28 ЛЕТ', 0, 4, 28, { col: '#ffe08a', font: 'Osw' }); pop(); } }
  function quote(t) {                                                            // лента-цитата (экранные координаты, ниже плашки-вопроса)
    if (t < EV.np_40 - 0.05) return; const k = popK(t, EV.np_40 - 0.05, 0.35), w = 560 * k;
    scr(() => { push(540, 790, 1, -0.02); blob([[-w / 2 - 40, -44], [w / 2 + 40, -44], [w / 2 + 10, 0], [w / 2 + 40, 44], [-w / 2 - 40, 44], [-w / 2 - 10, 0]], { wash: WH, washA: 1, w: 3, col: L }); rect(-w / 2, -58, w, 116, { wash: BL, washA: 1, w: 3, col: L });
      if (k > 0.6) { txt('«СОРОК ВЕКОВ', 0, -18, 42, { col: WH, font: 'Osw' }); txt('СМОТРЯТ НА ВАС!»', 0, 30, 38, { col: '#ffd870', font: 'Osw' }); } pop(); }); }
  function route(t) {                                                            // плашка-карта похода 1798 (экранные координаты, под карточкой главы)
    if (t < EV.np_year - 0.1 || t > EV.np_nap + 0.3) return; const k = popK(t, EV.np_year - 0.1, 0.35), a = 1 - clamp((t - EV.np_nap) / 0.3);
    scr(() => { ctx.save(); ctx.globalAlpha = a; push(640, 1090, k * 0.78, 0.02);
      const pl = rect(-260, -180, 520, 360, { wash: '#bfe0f0', washA: 1, w: 5, col: CAC.gold }); hatch(pl.path, pl.bb, { gap: 18, ang: 0.3, col: '#8ab8d0', a: 0.3, w: 1 });
      blob([[-260, -180], [-60, -180], [-40, -120], [-120, -90], [-180, -110], [-260, -60]], { wash: '#e8d8a8', washA: 1, w: 2, col: L }); blob([[60, 180], [80, 90], [180, 70], [260, 80], [260, 180]], { wash: '#e8d8a8', washA: 1, w: 2, col: L });
      blob([[-110, -10], [-80, -30], [-60, -6], [-90, 10]], { wash: '#e8d8a8', washA: 1, w: 1.6, col: L }); pencil([[190, 80], [200, 120], [210, 180]], { w: 8, col: '#2a7ab0', pass2: false });
      const P = [[-150, -120], [-110, -40], [-70, -10], [60, 30], [180, 86], [205, 140]], n = Math.max(2, Math.floor(P.length * clamp((t - EV.np_year) / 0.9) + 1)); ctx.setLineDash([16, 10]); pencil(P.slice(0, Math.min(n, P.length)), { w: 7, col: RD, pass2: false, gap: false }); ctx.setLineDash([]);
      const [sx, sy] = P[Math.min(n, P.length) - 1]; blob([[sx - 18, sy], [sx + 18, sy], [sx + 10, sy + 10], [sx - 10, sy + 10]], { wash: '#6a4a2a', washA: 1, w: 1.4, col: L }); pencil([[sx, sy], [sx, sy - 26]], { w: 2, col: L, pass2: false }); poly([[sx, sy - 26], [sx + 16, sy - 12], [sx, sy - 6]], { wash: WH, washA: 1, w: 1, col: L });
      for (const [x, y, n2] of [[-150, -120, 'ТУЛОН'], [-80, -20, 'МАЛЬТА'], [180, 86, 'АЛЕКСАНДРИЯ'], [205, 140, 'КАИР']]) { ell(x, y, 8, 8, { wash: RD, washA: 1, w: 1.4, col: L }); txt(n2, x + (x > 100 ? -80 : 64), y - 22, 24, { col: '#1a1008', font: 'Osw' }); }
      txt('ПОХОД 1798', -10, 150, 32, { col: '#1a1008', font: 'Osw' }); pop(); ctx.restore(); }); }
  function ground(t) {                                                           // песок с колеями, барабаны, ящики, бочки, стол с картой, фляга, треуголка
    const g = rect(-600, 1640, 2300, 600, { wash: '#ecc890', washA: 1, line: false }); shadeG(g.path, 0, 1640, 0, 2140, '#a87a44', 0.5); hatch(g.path, g.bb, { gap: 16, ang: 0.08, col: '#c89a5a', a: 0.18, w: 1 });
    for (let q = 0; q < 30; q++) { const r = rng(46100 + q); ell(-400 + r() * 1900, 1680 + r() * 380, 10, 4, { wash: '#c89a5a', washA: 0.6, line: false }); }
    for (const y of [1700, 1730]) pencil([[-300, y], [400, y + 60], [1400, y + 40]], { w: 3, col: '#b88a50', a: 0.5, pass2: false });
    for (const [x, y] of [[40, 1900], [120, 1920]]) { rect(x - 30, y - 50, 60, 50, { wash: RD, washA: 1, w: 1.6, col: L }); ell(x, y - 50, 30, 10, { wash: '#f0e8d0', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 3; q++) pencil([[x - 30 + q * 30, y - 50], [x - 15 + q * 30, y]], { w: 1.4, col: CAC.gold, pass2: false }); }
    rect(1060, 1850, 170, 84, { wash: '#8a6a42', washA: 1, w: 1.8, col: L }); txt('ARMÉE', 1145, 1892, 24, { col: '#1a1008', font: 'Osw' }); rect(1250, 1870, 70, 70, { wash: '#7a5a36', washA: 1, w: 1.6, col: L });
    for (const [x, y] of [[700, 1900], [760, 1920]]) { blob([[x - 28, y], [x - 32, y - 40], [x - 28, y - 80], [x + 28, y - 80], [x + 32, y - 40], [x + 28, y]], { wash: '#7a5230', washA: 1, w: 1.8, col: L }); for (const yy of [-20, -60]) pencil([[x - 31, y + yy], [x + 31, y + yy]], { w: 3, col: '#3a3a3a', pass2: false }); }
    rect(-180, 1780, 200, 16, { wash: '#6a4a2a', washA: 1, w: 1.6, col: L }); for (const x of [-170, 0]) pencil([[x, 1796], [x, 1870]], { w: 5, col: '#4a3018', pass2: false }); rect(-160, 1760, 120, 22, { wash: '#f4e8cc', washA: 1, w: 1.2, col: L }); ell(-10, 1764, 12, 6, { wash: CAC.gold, washA: 1, w: 1, col: L });
    ell(960, 1960, 22, 30, { wash: '#6a7a5a', washA: 1, w: 1.6, col: L }); pencil([[960, 1930], [960, 1916]], { w: 4, col: '#3a2a1a', pass2: false });
    poly([[590, 1960], [620, 1934], [650, 1960], [620, 1952]], { wash: '#1a1a22', washA: 1, w: 1.6, col: L }); }
  function front(t) {                                                             // передний план: колесо обоза справа, тёмная дюна слева, листья пальмы сверху
    push(1160, 2000, 1.3); ell(0, -60, 90, 90, { col: '#2a1a0c', w: 14 }); for (let q = 0; q < 8; q++) pencil([[0, -60], [Math.cos(q * 0.785) * 86, -60 + Math.sin(q * 0.785) * 86]], { w: 6, col: '#2a1a0c', pass2: false }); pop();
    const d = blob([[-260, 1990], [-60, 1930], [120, 1980], [160, 2060], [-260, 2060]], { wash: '#a87a44', washA: 1, w: 2.4, col: '#000' }); shadeG(d.path, 0, 1930, 0, 2060, '#4a2a10', 0.6);
    for (let q = 0; q < 5; q++) { const a = -0.4 + q * 0.32; pencil([[1120, -60], [1120 + Math.cos(a + 1.9) * 260, -60 + Math.sin(a + 1.9) * 260 + 60]], { w: 22 - q * 2, col: '#2a3a1a', pass2: false }); } }
  function loupe(t) { if (t < EV.np_look + 0.2) return; const k = popK(t, EV.np_look + 0.2, 0.3); push(470, 1330, k); ell(0, 0, 50, 50, { col: '#3a2410', w: 9 }); ell(0, 0, 44, 44, { wash: 'rgba(200,230,255,0.25)', washA: 1, line: false }); pencil([[32, 32], [80, 80]], { w: 14, col: '#3a2410', pass2: false }); pop(); }

  WORLD.napoleon = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(9, () => camp(t)); lay(7, () => sphinx(t)); lay(3.2, () => haze(t)); lay(2.4, () => army(t)); lay(1.6, () => ground(t)); lay(1.3, () => cannon(t));
    lay(1, () => { cat(); castShadow(300, 1720, 120, 220, 0.8, 0.32, '#5a3a14'); castShadow(880, 1880, 260, 260, 0.8, 0.3, '#5a3a14'); loupe(t); }); lay(1.25, () => napoleon(t)); lay(0.6, () => front(t));
    lay(2.6, () => motes(30, [-100, 1300, 1200, 1800], '#fff6d8', t, 46120, { sp: 8, vx: 14, sz: 3, a: 0.45, wob: 8 }));
    lay(30, () => rays(150, 360, 0.9, 1.0, 1700, 'rgba(255,250,220,1)', 0.07, 6, t));
    scr(() => moodDark(560, 1150, 620, 1400, '#3a2410', 0.26)); depthFog('#fff0d0', 0.04); route(t); quote(t);
  };
  DIR.napoleon = {
    outfit: 'hussar', light: { side: -1, rim: '#fff0c0' }, grade: ['#2a2010', 0.03], hud: () => {},
    act: () => [[S0.napoleon, 'smug'], [EV.np_nap, 'awe'], [EV.np_40, 'grin'], [EV.np_look, 'suspicious'], [EV.np_you, 'sideeye']],
    pose: (t, u, b) => { const w1 = clamp(u / 0.7); return Object.assign(b, { x: lerp(110, 260, sm(w1)), y: 1730, s: 0.95, walk: w1 < 1 ? t * 9 : 0, look: t > EV.np_look ? [0.6, -0.6] : [0.7, -0.3],
      hand: t > EV.np_look + 0.2 ? [200, -400] : [150, -300], point: t > EV.np_nap && t < EV.np_40, squash: 0 }); },
    cam: () => [[S0.napoleon, 560, 1100, -0.06], [EV.np_nap - 0.1, 560, 1090, -0.05], [EV.np_nap + 0.4, 700, 1240, 0.03], [EV.np_look - 0.1, 660, 1220, 0], [EV.np_look + 0.45, 600, 1180, 0.12], [S1.napoleon, 590, 1170, 0.16]]
  };
  TRANS_IN.napoleon = { a: 0.0, b: 0.4, fx(k, t, A, B) { const e = sm(k), cw = A.width, ch = A.height, sc = cw / 1080;   // вспышка пушки 1798: белая вспышка и кольцо дыма раскрывают новую эпоху
    scr(() => { ctx.drawImage(A, 0, 0); const r = (60 + e * 1500) * sc, cx = 540 * sc, cy = 980 * sc; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();   // новая эпоха — внутри растущего круга
      for (let q = 0; q < 22; q++) { const a = q / 22 * 6.283, rr = r + Math.sin(q * 3) * 30 * sc; ctx.save(); ctx.globalAlpha = 0.85 * (1 - e * 0.6); ctx.fillStyle = q % 2 ? '#e8e4dc' : '#c8c4bc'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, (70 + (q % 3) * 20) * sc, 0, 6.283); ctx.fill(); ctx.restore(); }
      if (e < 0.35) { ctx.save(); ctx.globalAlpha = 1 - e / 0.35; ctx.fillStyle = '#fffbe8'; ctx.fillRect(0, 0, cw, ch); ctx.restore(); } }); } };
})();
