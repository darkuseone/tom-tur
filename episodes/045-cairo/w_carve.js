/* 045 — сцена `carve` (≈ 2500 г. до н. э.). Утро, солнце встаёт слева (Сфинкс смотрит на восток). Каменотёсы вырубают Сфинкса прямо
   из скального выступа: голова уже готова и свежо расписана (красное лицо, синие и золотые полосы немеса), задняя часть — ещё грубая
   скала с уступами. Леса из жердей и верёвок, рабочие с медными долотами и колотушками, художники с горшками краски, волокуша с блоком,
   водонос поливает песок перед полозьями, писец с папирусом, надсмотрщик с планом. Вдали — белая облицованная пирамида Хуфу
   и пирамида Хафра в лесах с пандусом, за ними зелёная долина Нила с пальмами и лодками.
   «скалы» — откол глыбы, облако крошки; «двадцать метров» — линейка-шкала 20 М по высоте; «нос» — наезд на голову,
   Том поднимает локтевую мерку к носу; «метр» — табличка «НОС ≈ 1 М = 2 ЛОКТЯ». */
(() => {
  const L = CAC.ink, SX = 1256, SY = 1674, SS = 3.0;                                // Сфинкс в профиль, голова слева
  EV.cv_cut = wtk('s1', 'вырубают'); EV.cv_rock = wtk('s1', 'скалы:'); EV.cv_20 = wtk('s1', 'двадцать'); EV.cv_up = wtk('s1', 'ввысь.');
  EV.cv_nose = wtk('s1', 'нос'); EV.cv_m = wtk('s1', 'метр.');
  SHAKES.push([EV.cv_rock + 0.1, 0.22, 6]);
  const NX = SX - 306 * SS, NY = SY - 254 * SS;                         // нос на экране мира (≈ x 338, y 1235)

  function sky(t) { vgrad(-300, 1300, ['#5a8ac8', '#9ac0e0', '#f0d8a8', '#ffcf8a'], 1);
    glow(60, 1020, 560, 'rgba(255,214,140,1)', 0.4); ell(60, 1030, 80, 80, { wash: '#fff4d0', washA: 1, line: false }); glow(60, 1030, 170, 'rgba(255,246,210,1)', 0.45);
    for (let q = 0; q < 5; q++) { const x = ((q * 340 + t * 12) % 1800) - 400, y = 300 + q * 80; blob([[x, y], [x + 140, y - 20], [x + 300, y - 4], [x + 330, y + 16], [x + 50, y + 18]], { wash: '#fff2dc', washA: 0.5, line: false }); }
    for (let q = 0; q < 4; q++) { const bx = ((q * 260 + t * 50) % 1500) - 200, by = 620 + q * 40 + Math.sin(t * 2 + q) * 16, f = Math.sin(t * 10 + q) * 7; pencil([[bx - 14, by - f], [bx, by], [bx + 14, by - f]], { w: 3, col: '#3a2a20', pass2: false }); } }
  function far(t) {                                                          // долина Нила, пальмы, лодки; Хуфу облицованная, Хафра в лесах с пандусом
    const v = blob([[-500, 1100], [200, 1080], [800, 1090], [1600, 1080], [1600, 1180], [-500, 1180]], { wash: '#6a9a4a', washA: 1, w: 1.6, col: L }); shadeG(v.path, 0, 1080, 0, 1180, '#2a5a2a', 0.4);
    nileBand(-500, 1600, 1116, 1146, t, { seed: 45700, flow: 20, reeds: false });
    for (let q = 0; q < 14; q++) palmCA(-420 + q * 140, 1104, 0.22 + (q % 3) * 0.03, t, { bend: 0.08 + (q % 2) * 0.06 });
    for (const [x, f] of [[-200, 1], [380, -1], [900, 1]]) felucca(x + Math.sin(t * 0.3 + x) * 20, 1130, 0.32, t, { flip: f, crew: false });
    pyramidCA(560, 1110, 560, 380, t, { side: 1, lit: '#fbf4e2', dk: '#c8b898', rows: 0, blocks: false });
    glow(560, 730, 90, 'rgba(255,250,230,1)', 0.25);
    pyramidCA(1000, 1110, 520, 250, t, { side: 1, lit: '#f0d8a8', dk: '#b8905a', rows: 12, part: 0 });
    poly([[1000 - 120, 860], [1000 + 120, 860], [1000, 760]], { wash: '#cfe0ee', washA: 0.85, line: false });
    poly([[700, 1110], [880, 880], [910, 880], [760, 1110]], { wash: '#c8a070', washA: 1, w: 1.6, col: L });
    for (let q = 0; q < 6; q++) { const u = (q / 6 + t * 0.05) % 1; human(lerp(720, 890, u), lerp(1100, 890, u), 0.14, t, { body: '#a8683e', legs: '#f2ece0', seed: 70 + q, armL: 'up', armR: 'up' }); }
    for (let x = 820; x < 1180; x += 26) pencil([[x, 1110], [x + 6, 860]], { w: 2.4, col: '#6a4a2a', a: 0.8, pass2: false });
    for (let y = 900; y < 1110; y += 40) pencil([[820, y], [1180, y - 10]], { w: 2, col: '#6a4a2a', a: 0.7, pass2: false }); }
  function quarry(t) {                                                       // уступы котлована, рабочие на кромке (средний план, с лицами)
    const q1 = blob([[-400, 1150], [300, 1140], [1500, 1150], [1500, 1330], [-400, 1330]], { wash: '#d8a868', washA: 1, w: 2.2, col: L }); shadeG(q1.path, 0, 1150, 0, 1330, '#8a5a2a', 0.45);
    for (let q = 0; q < 4; q++) pencil([[-400, 1180 + q * 36], [1500, 1170 + q * 36]], { w: 2, col: '#8a5a2a', a: 0.6, pass2: false });
    for (let x = -360; x < 1500; x += 120) rect(x, 1146 - (x % 240 ? 30 : 50), 90, x % 240 ? 30 : 50, { wash: '#e8c088', washA: 1, w: 1.6, col: L });
    human(-180, 1150, 0.55, t, { body: '#a8683e', legs: '#f2ece0', skin: '#a8683e', armR: 'swing', prop: 'axe', seed: 21, face: 'angry', hat: 'scarf', hatCol: '#f2ece0' });
    human(-60, 1150, 0.55, t, { body: '#9a5a34', legs: '#f2ece0', skin: '#9a5a34', armL: 'hold', armR: 'hold', seed: 23, face: 'calm' });
    human(1180, 1150, 0.55, t, { body: '#a8683e', legs: '#f2ece0', skin: '#a8683e', armR: 'point', seed: 25, face: 'grin', hat: 'scarf', hatCol: '#e8dcc0' });
    for (let q = 0; q < 5; q++) { const r = rng(45710 + q); ell(-300 + r() * 1700, 1290 + r() * 30, 40, 16, { wash: '#c09050', washA: 1, w: 1.4, col: L }); } }
  function rockMass(t) {                                                    // задняя часть ещё скала: грубые уступы, следы долот
    const R = blob([[620, 1674], [640, 1180], [760, 1060], [900, 990], [1200, 960], [1500, 950], [1500, 1674]], { wash: '#c89860', washA: 1, w: 2.6, col: L });
    shadeG(R.path, 1500, 0, 620, 0, '#6a4020', 0.45); hatch(R.path, R.bb, { gap: 14, ang: 0.6, col: '#5a3a18', a: 0.28, w: 1.3 });
    for (let q = 0; q < 6; q++) { const y = 1010 + q * 60; pencil([[660 + q * 4, y + 40], [760, y + 10], [1500, y]], { w: 2.4, col: '#5a3a18', a: 0.6, pass2: false }); }
    for (let q = 0; q < 18; q++) { const r = rng(45720 + q), x = 680 + r() * 800, y = 1000 + r() * 300; pencil([[x, y], [x + 12, y + 18]], { w: 2, col: '#3a2410', a: 0.7, pass2: false }); } }
  function sphinx(t) {
    const fl = blob([[-300, SY + 10], [-200, SY - 40], [1500, SY - 50], [1600, SY + 30]], { wash: '#a87a48', washA: 1, w: 2, col: L }); shadeG(fl.path, 0, SY - 50, 0, SY + 30, '#5a3a18', 0.4);
    rockMass(t); sphinxSide(SX, SY, SS, t, { fresh: true, nose: 1 });
    if (t > EV.cv_rock) { const k = clamp((t - EV.cv_rock) / 0.9); push(960, 1030, 1, 0);           // откол глыбы и крошка
      blob([[0, 0], [90, -10], [110, 60], [10, 80]].map(([x, y]) => [x + k * 140, y + k * k * 340]), { wash: '#d8a868', washA: 1 - k * 0.3, w: 2, col: L });
      for (let q = 0; q < 16; q++) { const r = rng(45730 + q), a = -2.6 + r() * 2.2, d = k * (60 + r() * 220); ell(Math.cos(a) * d, Math.sin(a) * d + k * k * 260, 6 + r() * 8, 5 + r() * 6, { wash: '#e8c088', washA: 1 - k, w: 1, col: L, a: 1 - k }); }
      if (k < 1) { ctx.save(); ctx.globalAlpha = 0.5 * (1 - k); ell(40, 40, 120 + k * 220, 80 + k * 140, { wash: '#f0d8b0', washA: 1, line: false }); ctx.restore(); } pop(); } }
  function scaffold(t) {                                                    // леса у головы, рабочие с долотами, художники с краской
    const x0 = 770, top = 640;
    for (const x of [x0, x0 + 150, x0 + 300, x0 + 450]) pencil([[x, 1640], [x + 6, 600]], { w: 9, col: CAC.wood, pass2: false });
    for (const y of [1260, 1000, 760]) { rect(x0 - 20, y, 490, 18, { wash: '#a87a48', washA: 1, w: 1.8, col: L }); for (let q = 0; q < 5; q++) pencil([[x0 - 20 + q * 100, y], [x0 + 60 + q * 100, y + 18]], { w: 1.2, col: L, a: 0.5, pass2: false }); }
    pencil([[x0, 1260], [x0 + 150, 1000]], { w: 5, col: CAC.woodD, pass2: false }); pencil([[x0 + 300, 1000], [x0 + 450, 760]], { w: 5, col: CAC.woodD, pass2: false });
    for (const [x, y] of [[x0 + 2, 1260], [x0 + 152, 1000], [x0 + 448, 760]]) for (let q = 0; q < 4; q++) pencil([[x - 8, y + q * 6], [x + 8, y + q * 6 + 4]], { w: 2, col: '#e8d8a8', pass2: false });
    const hit = (Math.sin(t * 9) > 0.6);
    human(x0 + 330, 760, 0.5, t, { body: '#9a5a34', legs: '#f2ece0', skin: '#9a5a34', armR: 'swing', prop: 'axe', seed: 31, face: 'angry', hat: 'scarf', hatCol: '#f6f0e0', flip: -1 });
    if (hit) for (let q = 0; q < 5; q++) { const r = rng(hsh(FRAME, 45740 + q)); ell(x0 + 280 - r() * 40, top - 70 + r() * 40, 4, 4, { wash: '#f0d8a8', washA: 1, w: 1, col: L }); }
    human(x0 + 200, 1000, 0.5, t, { body: '#a8683e', legs: '#f2ece0', skin: '#a8683e', armR: 'up', prop: 'stick', seed: 33, face: 'calm', flip: -1, hat: 'scarf', hatCol: '#e8dcc0' });
    for (const [x, c] of [[x0 + 120, '#b8302a'], [x0 + 150, '#1f4aa8'], [x0 + 180, '#e6b23a']]) { blob([[x - 14, 1000], [x - 16, 970], [x + 16, 970], [x + 14, 1000]], { wash: '#b06a3a', washA: 1, w: 1.6, col: L }); ell(x, 970, 14, 5, { wash: c, washA: 1, w: 1, col: L }); }
    human(x0 + 400, 1260, 0.5, t, { body: '#9a5a34', legs: '#f2ece0', skin: '#9a5a34', armR: 'up', prop: 'stick', seed: 35, face: 'grin', flip: -1 });
    pencil([[x0 + 430, SY - 290], [x0 + 470, SY - 240]], { w: 8, col: CAC.lapis, pass2: false }); }
  function workers(t) {                                                     // волокуша с блоком, водонос, писец, надсмотрщик с планом
    const sl = (t * 14) % 40; rect(760 + sl, 1640, 200, 110, { wash: '#e0b070', washA: 1, w: 2.2, col: L }); pencil([[740 + sl, 1756], [980 + sl, 1756]], { w: 8, col: CAC.woodD, pass2: false });
    for (let q = 0; q < 3; q++) { const x = 560 + q * 70 + sl; human(x, 1760, 0.6, t, { body: '#a8683e', legs: '#f2ece0', skin: '#a8683e', armL: 'hold', armR: 'hold', seed: 41 + q, face: 'angry', walk: t * 5 + q, flip: -1 }); pencil([[x - 10, 1580], [760 + sl, 1690]], { w: 3, col: '#a8844a', pass2: false }); }
    human(700, 1770, 0.6, t, { body: '#9a5a34', legs: '#f2ece0', skin: '#9a5a34', armR: 'hold', seed: 47, face: 'calm', flip: -1 }); for (let q = 0; q < 6; q++) { const y = 1640 + ((t * 300 + q * 20) % 120); ell(680 - q * 4, y, 3, 6, { wash: '#8ad0e8', washA: 0.8, line: false }); }
    blob([[664, 1610], [690, 1590], [716, 1610], [704, 1650], [676, 1650]], { wash: '#b0603a', washA: 1, w: 1.6, col: L });
    human(1010, 1780, 0.62, t, { body: '#f2ece0', bodyD: '#b8aa90', skin: '#a8683e', armL: 'hold', prop: 'scroll', seed: 49, face: 'smile', long: 1, hat: 'scarf', hatCol: '#f6f0e0', flip: -1 });
    human(560, 1800, 0.5, t, { body: '#f2ece0', skin: '#9a5a34', armR: 'hold', prop: 'scroll', seed: 51, face: 'calm', flip: 1 });
    donkeyCA(1150, 1720, 0.7, t, { load: '#c8a050', flip: -1 }); }
  function ground(t) {                                                       // пол котлована: крошка, корзины, кувшины, инструменты, мотки верёвки
    const g = rect(-400, 1560, 1900, 600, { wash: '#e0b878', washA: 1, line: false }); shadeG(g.path, 0, 1560, 0, 2100, '#9a6a34', 0.5);
    for (let q = 0; q < 60; q++) { const r = rng(45750 + q); ell(-300 + r() * 1700, 1600 + r() * 450, 4 + r() * 10, 3 + r() * 6, { wash: r() > 0.5 ? '#f0d0a0' : '#b88a50', washA: 1, w: 1, col: L, a: 0.6 }); }
    for (const [x, y] of [[80, 1820], [140, 1840], [930, 1860]]) blob([[x - 30, y], [x - 36, y - 50], [x + 36, y - 50], [x + 30, y]], { wash: '#c89a4a', washA: 1, w: 1.8, col: L });
    for (const [x, y] of [[300, 1800], [340, 1810]]) { blob([[x - 20, y], [x - 28, y - 40], [x - 12, y - 66], [x + 12, y - 66], [x + 28, y - 40], [x + 20, y]], { wash: '#b06a3a', washA: 1, w: 1.8, col: L }); }
    for (const [x, y, a] of [[420, 1860, 0.3], [470, 1850, -0.4], [860, 1900, 0.2]]) { push(x, y, 1, a); rect(-6, -40, 12, 50, { wash: '#c8783a', washA: 1, w: 1.4, col: L }); rect(-14, 10, 28, 30, { wash: CAC.wood, washA: 1, w: 1.4, col: L }); pop(); }
    for (const [x, y] of [[1040, 1880], [200, 1900]]) { for (let q = 0; q < 4; q++) ell(x, y - q * 6, 46 - q * 6, 14, { col: '#a8844a', w: 4 }); }
    push(1180, 1830, 1); pencil([[-40, 0], [0, -80], [40, 0]], { w: 5, col: CAC.woodD, pass2: false }); pencil([[-20, -40], [20, -40]], { w: 4, col: CAC.woodD, pass2: false }); pencil([[0, -80], [0, -20]], { w: 1.4, col: L, pass2: false }); ell(0, -16, 5, 7, { wash: '#6a4a2a', washA: 1, w: 1, col: L }); pop(); }
  function ruler(t) {                                                       // шкала 20 М по высоте Сфинкса
    if (t < EV.cv_20) return; const k = clamp((t - EV.cv_20) / 0.5), x = 1040, y0 = SY, y1 = 660, yy = lerp(y0, y1, sm(k));
    pencil([[x, y0], [x, yy]], { w: 10, col: '#ffcf4a', pass2: false }); for (let m = 0; m <= 20; m += 2) { const y = lerp(y0, y1, m / 20); if (y < yy) continue; pencil([[x - (m % 10 ? 14 : 28), y], [x, y]], { w: 4, col: '#ffcf4a', pass2: false }); }
    if (k >= 1) { const q = popK(t, EV.cv_20 + 0.5, 0.3); push(x - 110, y1 - 10, q, -0.03); rect(-110, -40, 220, 80, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: CAC.gold }); txt('20 М', 0, -6, 46, { col: CAC.goldL, font: 'Osw' }); txt('ВЫСОТА', 0, 28, 20, { col: CAC.paper, font: 'Osw' }); pop(); } }
  function hud(t) {
    if (t > EV.cv_m) { const k = popK(t, EV.cv_m, 0.3); push(760, 1360, k * 0.95, 0.03); rect(-190, -64, 380, 128, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: CAC.gold });
      txt('НОС ≈ 1 М', 0, -18, 46, { col: CAC.paper, font: 'Osw' }); txt('= 2 ЕГИПЕТСКИХ ЛОКТЯ', 0, 32, 26, { col: CAC.goldL, font: 'Osw' }); pop(); } }
  const liftK = t => sm(clamp((t - EV.cv_nose + 0.35) / 0.5)), tomY = t => lerp(1720, 1250, liftK(t));
  function lift(t) {                                                         // деревянный подъёмник: платформа, канаты к балке лесов, противовес-корзина
    const y = tomY(t), x = 140, dy = (1720 - y) * 0.9; pencil([[x - 130, 600], [x + 130, 600]], { w: 14, col: CAC.woodD, pass2: false }); ell(x, 600, 22, 22, { wash: CAC.wood, washA: 1, w: 2, col: L });
    for (const dx of [-110, 110]) pencil([[x + dx, y - 4], [x + dx * 0.2, 600]], { w: 3, col: '#c8a868', pass2: false });
    pencil([[x + 22, 600], [x + 22, 800 + dy]], { w: 3, col: '#c8a868', pass2: false }); blob([[x + 4, 800 + dy], [x + 40, 800 + dy], [x + 46, 860 + dy], [x - 2, 860 + dy]], { wash: '#b89048', washA: 1, w: 1.8, col: L });
    rect(x - 140, y - 6, 280, 26, { wash: '#a87a48', washA: 1, w: 2.2, col: L }); for (let q = 0; q < 6; q++) pencil([[x - 140 + q * 50, y - 6], [x - 140 + q * 50, y + 20]], { w: 1.4, col: L, a: 0.6, pass2: false }); }
  function cubit(t) {                                                        // локтевая мерка: Том прикладывает её поперёк носа
    if (t < EV.cv_nose + 0.1) return; const k = sm(clamp((t - EV.cv_nose - 0.1) / 0.3)); push(lerp(330, NX + 30, k), lerp(980, NY + 40, k), 1, lerp(-0.6, -0.04, k));
    rect(-120, -10, 240, 20, { wash: '#d8b070', washA: 1, w: 2, col: L }); for (let q = 0; q <= 14; q++) pencil([[-120 + q * 17, -10], [-120 + q * 17, q % 7 ? -2 : 6]], { w: 1.6, col: L, pass2: false });
    if (t > EV.cv_m) { ctx.save(); ctx.setLineDash([10, 8]); pencil([[-60, -30], [60, -30]], { w: 5, col: '#ff4a3a', pass2: false, gap: false }); for (const dx of [-60, 60]) pencil([[dx, -40], [dx, -20]], { w: 5, col: '#ff4a3a', pass2: false }); ctx.restore(); } pop(); }
  function front(t) {                                                        // передний план: угол блока, корзина с долотами
    const b = blob([[-200, 1760], [130, 1740], [170, 2000], [-200, 2000]], { wash: '#8a5a2a', washA: 1, w: 2.4, col: '#000' }); shadeG(b.path, 0, 1740, 0, 2000, '#2a1408', 0.6);
    blob([[980, 1880], [1200, 1860], [1260, 2000], [960, 2000]], { wash: '#6a4220', washA: 1, w: 2.4, col: '#000' });
    for (let q = 0; q < 4; q++) pencil([[1020 + q * 30, 1870], [1040 + q * 30, 1800]], { w: 6, col: '#c8783a', pass2: false }); }

  WORLD.carve = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(8, () => quarry(t)); lay(3.2, () => sphinx(t)); lay(3.0, () => scaffold(t)); lay(3.2, () => ruler(t));
    lay(1.8, () => workers(t)); lay(1.6, () => ground(t)); lay(1, () => { lift(t); cat(); castShadow(140, 1720, 120, 260, 0.9, 0.32 * (1 - liftK(t)), '#4a2a10'); }); lay(1, () => cubit(t)); lay(0.6, () => front(t));
    lay(2.6, () => motes(34, [-100, 900, 1200, 1700], '#fff0c8', t, 45760, { sp: 12, vx: 10, sz: 3, a: 0.55, wob: 10 }));
    lay(30, () => rays(60, 1030, 0.05, 1.3, 1500, 'rgba(255,220,150,1)', 0.08, 7, t));
    scr(() => moodDark(500, 1200, 620, 1400, '#2a1408', 0.35)); depthFog('#f0d0a0', 0.03);
  };
  DIR.carve = {
    outfit: 'kemet', light: { side: -1, rim: '#ffd890' }, grade: ['#3a2008', 0.04], hud,
    act: () => [[S0.carve, 'awe'], [EV.cv_rock, 'shock'], [EV.cv_20, 'awe'], [EV.cv_nose, 'grin'], [EV.cv_m, 'smug']],
    pose: (t, u, b) => { const w1 = clamp(u / 0.8);
      return Object.assign(b, { x: lerp(40, 140, sm(w1)), y: tomY(t), s: 0.95, walk: w1 < 1 ? t * 9 : 0, look: t > EV.cv_20 ? [0.5, -0.9] : [0.7, -0.3],
        hand: t > EV.cv_nose + 0.1 ? [190, -360] : [150, -300], point: t > EV.cv_20 && t < EV.cv_nose - 0.1, squash: Math.abs(t - EV.cv_rock - 0.1) < 0.1 ? 0.05 : 0 }); },
    cam: () => [[S0.carve, 560, 1060, -0.1], [EV.cv_rock, 600, 1040, -0.04], [EV.cv_20, 620, 980, -0.1], [EV.cv_nose - 0.2, 560, 1000, -0.08],
      [EV.cv_nose + 0.4, 340, 980, 0.16], [S1.carve, 330, 970, 0.2]]
  };
  TRANS_IN.carve = { a: 0.0, b: 0.4, fx(k, t, A, B) { const e = sm(k);            // песчаная завеса оседает вниз — открывает утро 2500 г. до н. э.
    scr(() => { ctx.drawImage(B, 0, 0); const lvl = H * e; ctx.save(); ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, lvl + Math.sin(x * 0.02 + t * 6) * 26); ctx.lineTo(W, H); ctx.closePath(); ctx.clip();
      ctx.drawImage(A, 0, 0); ctx.fillStyle = 'rgba(200,140,70,0.5)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      for (let q = 0; q < 160; q++) { const r = rng(45770 + q), x = r() * W, y = lvl - 20 + r() * 80 + ((t * 600 + r() * 300) % 200); ctx.fillStyle = r() > 0.5 ? '#f0d0a0' : '#a8743a'; ctx.fillRect(x, y, 4, 4); } }); } };
})();
