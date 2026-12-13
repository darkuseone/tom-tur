/* 045 — сцена `qahira` (969). Ночь закладки города на восточном берегу Нила: индиговое небо, луна, красный Марс (по-арабски «аль-Кахир»).
   Главный свет — факелы и костёр в лагере строителей. Землемеры тянут верёвки с колокольчиками между кольями (контур стен),
   астрологи на помосте с астролябией, полководец Джаухар на коне указывает рукой, кирпичники кладут первые ряды стены из сырцового кирпича,
   верблюды с кирпичом, солдаты с флагами (без надписей). За Нилом с лунной дорожкой и фелюгами — силуэты пирамид и крошечный Сфинкс.
   «Нилом» — плашка-карта: Нил, слева Сфинкс, справа квадрат стен «КАИР 969», стрелка «ЗА НИЛОМ»;
   «закладывают» — Том колотушкой вбивает первый кол, верёвки натягиваются, колокольчики звенят, ворон срывается с верёвки;
   «Победоносный» — Марс вспыхивает, табличка «АЛЬ-КАХИРА = «ПОБЕДОНОСНАЯ»». */
(() => {
  const L = CAC.ink;
  EV.qh_969 = wtk('s3', 'девятьсот'); EV.qh_nile = wtk('s3', 'Нилом'); EV.qh_lay = wtk('s3', 'закладывают'); EV.qh_cairo = wtk('s3', 'Каир');
  EV.qh_vic = wtk('s3', 'Победоносный');
  SHAKES.push([EV.qh_lay + 0.25, 0.15, 4]);
  const hitK = t => t > EV.qh_lay ? clamp((t - EV.qh_lay) / 0.25) : 0, taut = t => sm(clamp((t - EV.qh_lay - 0.2) / 0.3));
  const POSTS = [[-120, 1560], [180, 1600], [470, 1700], [760, 1620], [1060, 1580], [1300, 1540]];

  function sky(t) { vgrad(-300, 1300, ['#060818', '#121a3e', '#24305a', '#3a3a5a'], 1);
    const r = rng(45900); for (let i = 0; i < 160; i++) { const b = r(); ctx.fillStyle = `rgba(255,250,235,${0.3 + b * 0.6 + Math.sin(t * 3 + i) * 0.1})`; ctx.fillRect(-200 + r() * 1500, -300 + r() * 1300, 2 + b * 2, 2 + b * 2); }
    ell(180, 420, 56, 56, { wash: '#f4ecd0', washA: 1, line: false }); ell(200, 410, 50, 50, { wash: '#121a3e', washA: 1, line: false }); glow(180, 420, 160, 'rgba(230,230,255,1)', 0.15);
    const mk = 1 + popK(t, EV.qh_vic, 0.4) * (t > EV.qh_vic ? 0.8 : 0); ell(820, 520, 12 * mk, 12 * mk, { wash: '#ff5a3a', washA: 1, line: false }); glow(820, 520, 70 * mk, 'rgba(255,90,60,1)', 0.45 * mk);
    if (t > EV.qh_vic) rays(820, 520, 1.57, 6.28, 160, 'rgba(255,120,80,1)', 0.12 * (1 - clamp((t - EV.qh_vic - 0.6) / 0.8)), 10, t); }
  function far(t) {                                                          // западный берег: пирамиды и Сфинкс под луной; Нил с лунной дорожкой
    blob([[-500, 1110], [0, 1090], [600, 1100], [1600, 1090], [1600, 1170], [-500, 1170]], { wash: '#2a2a44', washA: 1, w: 1.6, col: L });
    for (const [x, w] of [[420, 120], [520, 104], [590, 60]]) poly([[x - w / 2, 1100], [x, 1100 - w * 0.68], [x + w / 2, 1100]], { wash: '#3a3a5a', washA: 1, w: 1.4, col: L });
    push(660, 1100, 0.07); sphinxSide(0, 0, 1, t, { col: '#3a3a5a', colD: '#22223a' }); pop();
    nileBand(-500, 1600, 1150, 1260, t, { col: '#1a2a5a', colD: '#0a1230', hl: '#6a7ab0', seed: 45910, flow: 14, reeds: false });
    for (let q = 0; q < 16; q++) { const y = 1160 + q * 6; pencil([[150 + Math.sin(t * 2 + q) * 20, y], [220 + Math.sin(t * 2 + q) * 20, y]], { w: 3, col: '#e8e4c0', a: 0.5, pass2: false }); }
    for (const [x, f] of [[-120, 1], [760, -1], [1150, 1]]) { felucca(x + Math.sin(t * 0.4 + x) * 16, 1220, 0.3, t, { flip: f, sail: '#c8c4b0', hull: '#3a2a1a', crew: false }); glow(x + 10, 1200, 30, 'rgba(255,200,120,1)', 0.5); }
    for (let q = 0; q < 30; q++) { const r = rng(45920 + q); ctx.fillStyle = 'rgba(255,200,120,0.8)'; ctx.fillRect(-400 + r() * 300, 1100 + r() * 40, 4, 4); } minaretCA(-260, 1110, 0.25, { col: '#5a4a5a', colD: '#3a2e3a', cap: '#4a3a4a', win: '#ffc870' }); }
  function camp(t) {                                                         // лагерь строителей: шатры, кирпич, начатая стена, верблюды, солдаты с флагами
    const g = blob([[-500, 1260], [600, 1250], [1600, 1260], [1600, 1460], [-500, 1460]], { wash: '#5a4430', washA: 1, w: 1.6, col: L }); shadeG(g.path, 0, 1260, 0, 1460, '#1a1008', 0.5);
    for (const [x, c] of [[-200, '#e8dcc0'], [40, '#c8b8a0'], [1180, '#e8dcc0']]) { blob([[x - 110, 1360], [x - 80, 1270], [x, 1230], [x + 80, 1270], [x + 110, 1360]], { wash: c, washA: 1, w: 2, col: L }); poly([[x - 20, 1360], [x, 1290], [x + 20, 1360]], { wash: '#2a1a10', washA: 1, w: 1.4, col: L }); glow(x, 1330, 60, 'rgba(255,180,90,1)', 0.35); }
    for (let x = 300; x < 900; x += 44) for (let r = 0; r < 3; r++) rect(x + (r % 2) * 22, 1340 - r * 22, 42, 22, { wash: r % 2 ? '#8a6a44' : '#9a7a50', washA: 1, w: 1.2, col: L });
    [[330, 1290, 0.55, 'swing', 'axe', 0], [470, 1310, 0.6, 'up', null, 1], [640, 1296, 0.52, 'hold', null, 0], [790, 1316, 0.58, 'up', null, 1]].forEach(([x, y, sc, ar, pr, bk], q) => { human(x, y, sc, t, { body: ['#c8b8a0', '#8a6a4a', '#6a8aa0', '#a85a3a'][q], skin: '#a8724a', armR: ar, armL: bk ? 'up' : 'down', prop: pr, seed: 101 + q, face: 'calm', hat: q === 2 ? 'scarf' : 'turban', hatCol: '#e8dcc0', walk: bk ? t * 5 : 0, flip: q % 2 ? -1 : 1 }); if (bk) blob([[x - 28, y - 205 * sc / 0.55], [x + 28, y - 205 * sc / 0.55], [x + 22, y - 180 * sc / 0.55], [x - 22, y - 180 * sc / 0.55]], { wash: '#c89a4a', washA: 1, w: 1.4, col: L }); }); donkeyCA(560, 1330, 0.5, t, { load: '#9a7a50', walk: 1 });
    camelCA(950, 1400, 0.55, t, { flip: -1, cloth: '#8a3a2a' }); for (let q = 0; q < 3; q++) rect(910 + q * 28, 1268, 26, 18, { wash: '#9a7a50', washA: 1, w: 1, col: L });
    for (const [x, c] of [[1300, '#f6f0e0'], [1380, '#2a6a4a']]) { human(x, 1420, 0.55, t, { body: '#3a3a4a', skin: '#a8724a', armL: 'hold', prop: 'spear', seed: 111 + x, face: 'calm', hat: 'helmet' }); const wv = Math.sin(t * 4 + x) * 8; blob([[x + 10, 1180], [x + 70, 1186 + wv], [x + 70, 1226 + wv], [x + 10, 1220]], { wash: c, washA: 1, w: 1.4, col: L }); } }
  function astro(t) {                                                        // помост астрологов с астролябией
    push(620, 0, 1); rect(-60, 1420, 300, 30, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (const x of [-50, 220]) pencil([[x, 1450], [x, 1580]], { w: 8, col: '#4a3018', pass2: false });
    human(20, 1420, 0.6, t, { body: '#2a2a5a', skin: '#c89a78', armR: 'up', seed: 121, face: 'shock', hat: 'turban', hatCol: '#f6f0e0', beard: 'long', hair: '#d8d0c0', long: 1, look: 0.4 });
    human(160, 1420, 0.6, t, { body: '#5a2a3a', skin: '#b8885a', armL: 'hold', seed: 123, face: 'calm', hat: 'turban', hatCol: '#e8c870', beard: 'short', long: 1, look: 0.5 });
    push(90, 1240, 1, Math.sin(t) * 0.05); ell(0, 0, 44, 44, { wash: '#c8902a', washA: 1, w: 2.4, col: L }); ell(0, 0, 34, 34, { col: '#6a4a10', w: 1.6 }); pencil([[-38, 0], [38, 0]], { w: 2.4, col: L, pass2: false }); pencil([[0, 0], [Math.cos(t) * 30, Math.sin(t) * 30]], { w: 3, col: '#3a2a10', pass2: false }); ell(0, -50, 8, 8, { col: '#c8902a', w: 3 }); pop(); pop(); }
  function general(t) {                                                      // полководец Джаухар на белом коне указывает рукой
    horseCA(980, 1760, 0.9, t, { col: '#e8e0d8', plume: '#2a6a4a', blanket: '#2a6a4a', flip: -1 });
    human(1000, 1610, 0.64, t, { body: '#2a6a4a', bodyD: '#0e3a22', skin: '#b8885a', armR: t > EV.qh_nile ? 'point' : 'down', seed: 131, face: 'smile', hat: 'turban', hatCol: '#f6f0e0', beard: 'short', flip: -1, look: -0.6 }); }
  function crew(t) {                                                         // ближний план: кирпичники у костра, лежащий верблюд с кирпичом, водонос
    const fx = 470, fy = 1930; for (let q = 0; q < 6; q++) pencil([[fx - 60 + q * 24, fy], [fx - 30 + q * 12, fy - 26]], { w: 8, col: '#3a2010', pass2: false });
    flameCN(fx, fy - 16, -1.57, 130 + Math.sin(t * 11) * 14, 60, t, 1); glow(fx, fy - 60, 320, 'rgba(255,160,70,1)', 0.5); lightPool(fx, fy + 10, 420, 110, 'rgba(255,170,80,1)', 0.4);
    human(fx - 150, 1960, 0.66, t, { body: '#8a6a4a', skin: '#a8724a', armL: 'hold', armR: 'hold', seed: 141, face: 'smile', hat: 'turban', hatCol: '#e8dcc0', look: 0.4 });
    human(fx + 160, 1960, 0.66, t, { body: '#5a4a6a', skin: '#a8724a', armR: 'hold', seed: 143, face: 'calm', hat: 'scarf', hatCol: '#c8b8a0', flip: -1, look: -0.4 });
    rect(fx + 230, 1930, 90, 26, { wash: CAC.wood, washA: 1, w: 1.6, col: L }); rect(fx + 240, 1934, 30, 18, { wash: '#7a5a3a', washA: 1, w: 1, col: L }); for (let q = 0; q < 4; q++) rect(fx + 230 + q * 40, 1966, 36, 20, { wash: '#8a6a44', washA: 1, w: 1, col: L });
    push(1180, 1980, 0.85, 0, -1); blob([[-120, 0], [-110, -70], [-40, -110], [60, -100], [120, -60], [130, 0]], { wash: '#b8844a', washA: 1, w: 2.2, col: L }); pencil([[110, -70], [170, -150], [200, -150]], { w: 22, col: '#b8844a', pass2: false }); ell(212, -152, 24, 14, { wash: '#b8844a', washA: 1, w: 1.8, col: L });
    for (let q = 0; q < 3; q++) rect(-80 + q * 50, -150, 46, 40, { wash: '#9a7a50', washA: 1, w: 1.4, col: L }); pop();
    human(-60, 1960, 0.66, t, { body: '#e8dcc0', skin: '#9a6a44', armL: 'up', seed: 145, face: 'calm', hat: 'scarf', hatCol: '#2a6a9a', walk: t * 4 }); blob([[-84, 1700], [-36, 1700], [-40, 1660], [-60, 1640], [-80, 1660]], { wash: '#9a5a32', washA: 1, w: 1.6, col: L }); }
  function ropes(t) {                                                        // колья с верёвками и колокольчиками, ворон
    const tk = taut(t); for (let i = 0; i < POSTS.length; i++) { const [x, y] = POSTS[i]; const drop = i === 2 ? (1 - hitK(t)) * 40 : 0; rect(x - 7, y - 120 + drop, 14, 120, { wash: '#8a6a3a', washA: 1, w: 1.6, col: L }); }
    for (let i = 0; i < POSTS.length - 1; i++) { const [x1, y1] = POSTS[i], [x2, y2] = POSTS[i + 1], sag = lerp(40, 6, tk) + Math.sin(t * 9 + i) * (tk > 0 && tk < 1 ? 10 : 0); const P = [];
      for (let q = 0; q <= 10; q++) { const u = q / 10; P.push([lerp(x1, x2, u), lerp(y1 - 110, y2 - 110, u) + Math.sin(u * Math.PI) * sag]); } pencil(P, { w: 3, col: '#d8c89a', pass2: false });
      for (const u of [0.3, 0.7]) { const bx = lerp(x1, x2, u), by = lerp(y1 - 110, y2 - 110, u) + Math.sin(u * Math.PI) * sag, sw = t > EV.qh_lay + 0.2 ? Math.sin(t * 18 + i) * 0.5 * (1 - clamp((t - EV.qh_lay - 0.2) / 1.2)) : 0;
        push(bx, by, 1, sw); pencil([[0, 0], [0, 12]], { w: 2, col: L, pass2: false }); blob([[-10, 30], [-8, 12], [8, 12], [10, 30]], { wash: CAC.gold, washA: 1, w: 1.4, col: L }); pop(); } }
    const ck = clamp((t - EV.qh_lay - 0.15) / 0.8), cx = lerp(620, 900, ck), cy = lerp(1555, 1200, ck) - Math.sin(ck * Math.PI) * 60, fl = ck > 0 ? Math.sin(t * 22) * 14 : 0;
    blob([[cx - 22, cy], [cx, cy - 14], [cx + 24, cy - 4], [cx + 30, cy + 4], [cx, cy + 8]], { wash: '#141018', washA: 1, w: 1.4, col: '#000' }); pencil([[cx - 4, cy - 6], [cx - 30, cy - 20 - fl], [cx - 46, cy - 8 - fl]], { w: 6, col: '#141018', pass2: false }); }
  function stake(t) {                                                        // кол, который вбивает Том
    const [x, y] = POSTS[2]; if (t > EV.qh_lay && t < EV.qh_lay + 0.35) for (let q = 0; q < 10; q++) { const r = rng(45930 + q), a = -3.1 + r() * 3.1, d = (t - EV.qh_lay) * 500 * r(); ell(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.4, 5, 4, { wash: '#8a6a44', washA: 1, line: false }); }
    if (t > EV.qh_lay - 0.5) { const sw = t < EV.qh_lay ? -1.4 * sm(clamp((t - EV.qh_lay + 0.5) / 0.4)) : -1.4 + 1.6 * sm(clamp((t - EV.qh_lay) / 0.12)); push(x - 70, y - 170, 1, sw);
      pencil([[0, 0], [70, 0]], { w: 7, col: CAC.wood, pass2: false }); rect(60, -26, 44, 52, { wash: '#7a5230', washA: 1, w: 2, col: L }); pop(); } }
  function ground(t) {                                                        // земля: кирпичные формы, мотки верёвки, фонари, кувшины, корзины, кирки
    const g = rect(-400, 1440, 1900, 700, { wash: '#6a5034', washA: 1, line: false }); shadeG(g.path, 0, 1440, 0, 2100, '#140c06', 0.55);
    for (let q = 0; q < 40; q++) { const r = rng(45940 + q); ell(-300 + r() * 1700, 1500 + r() * 500, 6 + r() * 16, 3 + r() * 5, { wash: r() > 0.5 ? '#6a5236' : '#3a2a1a', washA: 1, line: false }); }
    for (let q = 0; q < 6; q++) rect(80 + q * 46, 1880, 40, 22, { wash: '#8a6a44', washA: 1, w: 1.2, col: L }); rect(60, 1910, 120, 30, { wash: CAC.wood, washA: 1, w: 1.6, col: L }); for (let q = 0; q < 3; q++) rect(70 + q * 36, 1914, 30, 22, { wash: '#2a1a10', washA: 1, w: 1, col: L });
    for (const [x, y] of [[640, 1880], [980, 1900]]) for (let q = 0; q < 4; q++) ell(x, y - q * 6, 40 - q * 5, 12, { col: '#c8b888', w: 4 });
    for (const [x, y] of [[860, 1840], [300, 1820]]) { rect(x - 16, y - 50, 32, 50, { wash: '#2a2a2a', washA: 1, w: 1.6, col: L }); rect(x - 10, y - 44, 20, 36, { wash: '#ffc870', washA: 1, line: false }); glow(x, y - 26, 90, 'rgba(255,190,90,1)', 0.5); lightPool(x, y, 140, 40, 'rgba(255,190,90,1)', 0.25); }
    for (const [x, y] of [[1120, 1860], [1170, 1870]]) blob([[x - 20, y], [x - 28, y - 40], [x - 12, y - 64], [x + 12, y - 64], [x + 28, y - 40], [x + 20, y]], { wash: '#9a5a32', washA: 1, w: 1.6, col: L });
    blob([[520, 1900], [512, 1860], [580, 1860], [572, 1900]], { wash: '#a8844a', washA: 1, w: 1.6, col: L }); push(760, 1900, 1, -0.3); pencil([[0, 0], [0, -110]], { w: 6, col: CAC.woodD, pass2: false }); pencil([[-30, -110], [30, -104]], { w: 7, col: '#5a5a5a', pass2: false }); pop();
     }
  function mapPlate(t) {                                                      // плашка-карта «за Нилом»
    if (t < EV.qh_nile - 0.1 || t > EV.qh_vic + 0.2) return; const k = popK(t, EV.qh_nile - 0.1, 0.35); push(760, 960, k * 0.95, 0.02);
    const pl = rect(-190, -150, 380, 300, { wash: '#f4e8cc', washA: 1, w: 4, col: CAC.gold }); hatch(pl.path, pl.bb, { gap: 16, ang: 0.4, col: '#c8b088', a: 0.25, w: 1 });
    const P = [[-10, -150], [10, -80], [-20, 0], [6, 80], [-6, 150]]; pencil(P, { w: 30, col: '#2a7ab0', pass2: false, gap: false }); pencil(P, { w: 8, col: '#8ad0e8', a: 0.6, pass2: false, gap: false });
    push(-110, 10, 0.12); sphinxSide(0, 0, 1, t, { nose: 1 }); pop(); for (const [dx, h] of [[-160, 40], [-120, 52]]) poly([[dx - h * 0.7, -50], [dx, -50 - h], [dx + h * 0.7, -50]], { wash: '#e8c888', washA: 1, w: 1.6, col: L });
    txt('ГИЗА', -110, 64, 26, { col: '#3a2410', font: 'Osw' });
    const wk = clamp((t - EV.qh_lay) / 0.5); if (wk > 0) { ctx.save(); ctx.globalAlpha = wk; rect(60, -70, 110, 110, { wash: 'rgba(184,48,42,0.25)', washA: 1, w: 5, col: '#b8302a' }); for (const [dx, dy] of [[60, -70], [170, -70], [60, 40], [170, 40]]) rect(dx - 8, dy - 8, 16, 16, { wash: '#b8302a', washA: 1, w: 1, col: L }); ctx.restore(); txt('КАИР 969', 115, 70, 26, { col: '#8a1a10', font: 'Osw' }); }
    const ak = clamp((t - EV.qh_nile) / 0.4); if (ak > 0) { pencil([[-80, -110], [lerp(-80, 100, ak), -110 + Math.sin(ak * Math.PI) * -30]], { w: 6, col: '#e8302a', pass2: false }); if (ak >= 1) txt('ЗА НИЛОМ →', 10, -126, 26, { col: '#b8302a', font: 'Osw' }); } pop(); }
  function hud(t) {
    if (t > EV.qh_vic) { const k = popK(t, EV.qh_vic, 0.3); push(560, 1180, k * 0.94, -0.03); rect(-250, -62, 500, 124, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: '#ff6a4a' });
      txt('АЛЬ-КАХИРА', 0, -18, 50, { col: CAC.paper, font: 'Osw' }); txt('= «ПОБЕДОНОСНАЯ»', 0, 32, 32, { col: '#ffb09a', font: 'Osw' }); pop(); } }
  function front(t) {                                                         // передний план: два факела на шестах, край шатра
    for (const x of [-40, 1120]) { pencil([[x, 2000], [x + 10, 1500]], { w: 16, col: '#2a1a0c', pass2: false }); flameCN(x + 10, 1490, -1.57, 120 + Math.sin(t * 13 + x) * 12, 50, t, 1); glow(x + 10, 1440, 240, 'rgba(255,160,70,1)', 0.4); }
    const P = []; for (let q = 0; q <= 14; q++) { const u = q / 14; P.push([lerp(-60, 1160, u), lerp(660, 560, u) + Math.sin(u * Math.PI) * 90]); } pencil(P, { w: 3, col: '#1a1008', pass2: false });
    for (let q = 1; q < 14; q += 2) { const [x, y] = P[q], sw = Math.sin(t * 2 + q) * 0.08; push(x, y, 1, sw); pencil([[0, 0], [0, 16]], { w: 2, col: '#1a1008', pass2: false }); blob([[-14, 16], [14, 16], [18, 50], [0, 62], [-18, 50]], { wash: ['#ffb84a', '#ff7a3a', '#ffd870'][q % 3], washA: 1, w: 1.6, col: '#3a1a08' }); glow(0, 36, 70, 'rgba(255,180,90,1)', 0.45); pop(); }
    for (let q = 0; q < 7; q++) { const a = 0.2 + q * 0.26 + Math.sin(t * 1.2 + q) * 0.03, x0 = -90, y0 = 160, ln = 300 + (q % 3) * 50; blob([[x0, y0], [x0 + Math.cos(a) * ln * 0.5, y0 + Math.sin(a) * ln * 0.5 - 30], [x0 + Math.cos(a) * ln, y0 + Math.sin(a) * ln], [x0 + Math.cos(a) * ln * 0.5, y0 + Math.sin(a) * ln * 0.5 + 10]], { wash: '#0e0a14', washA: 1, w: 1.4, col: '#000' }); }
    blob([[1000, 300], [1200, 240], [1200, 700], [1120, 560], [1060, 420]], { wash: '#2a1a14', washA: 1, w: 2, col: '#000' }); for (let q = 0; q < 4; q++) pencil([[1040 + q * 40, 320 - q * 14], [1080 + q * 30, 600 - q * 20]], { w: 3, col: '#5a2a1a', pass2: false }); }

  WORLD.qahira = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(7, () => camp(t)); lay(3.4, () => astro(t)); lay(1.6, () => ground(t)); lay(1.5, () => general(t)); lay(1.35, () => crew(t)); lay(1.3, () => ropes(t));
    lay(1, () => { cat(); castShadow(330, 1720, 120, 220, 0.6, 0.35, '#0a0604'); stake(t); }); lay(1.2, () => mapPlate(t)); lay(0.6, () => front(t));
    lay(2.6, () => motes(30, [-100, 1000, 1200, 1800], '#ffc070', t, 45950, { sp: -26, vx: 6, sz: 3, a: 0.6, wob: 14, add: 1 }));
    scr(() => moodDark(480, 1450, 600, 1400, '#04040e', 0.35)); depthFog('#1a1a3a', 0.04);
  };
  DIR.qahira = {
    outfit: 'moro', light: { side: 1, rim: '#ffa050' }, grade: ['#0a0a2a', 0.06], hud,
    act: () => [[S0.qahira, 'smug'], [EV.qh_nile, 'sideeye'], [EV.qh_lay, 'grin'], [EV.qh_cairo, 'awe'], [EV.qh_vic, 'proud']],
    pose: (t, u, b) => { const w1 = clamp(u / 0.7); return Object.assign(b, { x: lerp(120, 330, sm(w1)), y: 1720, s: 0.95, walk: w1 < 1 ? t * 9 : 0, look: t > EV.qh_vic ? [0.6, -0.9] : [0.7, -0.2],
      hand: t > EV.qh_lay - 0.5 && t < EV.qh_lay + 0.5 ? [150, -230 - (1 - hitK(t)) * 80] : t > EV.qh_vic ? [170, -480] : [150, -300], point: t > EV.qh_nile && t < EV.qh_lay - 0.5, squash: Math.abs(t - EV.qh_lay - 0.1) < 0.1 ? 0.06 : 0 }); },
    cam: () => [[S0.qahira, 560, 1180, -0.06], [EV.qh_nile, 620, 1100, -0.02], [EV.qh_lay, 480, 1300, 0.1], [EV.qh_vic, 600, 1000, 0], [S1.qahira, 620, 960, 0.06]]
  };
  TRANS_IN.qahira = { a: 0.0, b: 0.45, fx(k, t, A, B) { const e = sm(k);            // волна Нила смывает стелу: синий вал проходит слева направо, за ним — ночь 969
    scr(() => { const x = -200 + e * (W + 500); ctx.drawImage(B, 0, 0); ctx.save(); ctx.beginPath(); ctx.moveTo(x, 0); for (let y = 0; y <= H; y += 40) ctx.lineTo(x + Math.sin(y * 0.01 + t * 7) * 60, y); ctx.lineTo(W, H); ctx.lineTo(W, 0); ctx.closePath(); ctx.clip(); ctx.drawImage(A, 0, 0); ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = '#2a7ab0'; ctx.beginPath(); ctx.moveTo(x - 140, 0); for (let y = 0; y <= H; y += 40) ctx.lineTo(x + Math.sin(y * 0.01 + t * 7) * 60, y); for (let y = H; y >= 0; y -= 40) ctx.lineTo(x - 140 + Math.sin(y * 0.013 + t * 6) * 40, y); ctx.fill();
      ctx.fillStyle = '#e8f6ff'; for (let y = 0; y < H; y += 26) ctx.fillRect(x + Math.sin(y * 0.01 + t * 7) * 60 - 6, y, 12, 14); ctx.restore(); }); } };
})();
