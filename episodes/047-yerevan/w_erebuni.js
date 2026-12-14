/* 047 — Эребуни, 782 до н. э. Рассвет, солнце слева (главный свет): длинные тени вправо, розовый туф горит.
   Общий план: на холме строится крепость Эребуни (контрфорсы, зубцы-ступени, храм Халди), на горизонте — Арарат (якорь выпуска),
   долина с полями и тополями, по дороге волы тянут повозку с туфом, рабочие носят блоки, рычаг-журавль поднимает камень,
   царь Аргишти под зонтом показывает рукой, стража с копьями. На «строит» журавль опускает последний блок — облако пыли.
   «И велел высечь» — СКЛЕЙКА на крупный план: Том-урарт с зубилом выбивает клинопись в камне (искры на каждом ударе),
   «Я построил» — строки клинописи вспыхивают золотом, сверху бумажный «перевод»; «Как чек.» — из щели камня выползает
   бумажный кассовый чек, всплывает каменный «ЧЕК № 1» (сквозная нить). */
(() => {
  const L = YC.ink, SUN = [150, 560];
  EV.eb_year = WT('s1', 'Семьсот'); EV.eb_king = WT('s1', 'царь'); EV.eb_build = WT('s1', 'строит') + 0.25;
  EV.eb_carve = LS('s2') - 0.05; EV.eb_ya = WT('s2', 'камне'); EV.eb_built = WT('s2', 'построил'); EV.eb_check = WT('s2', 'Как');
  const close = t => t >= EV.eb_carve;
  const hits = t => { const p = (t - EV.eb_carve - 0.2) / 0.26; return t > EV.eb_carve + 0.2 && t < EV.eb_check ? p : -1; };

  function ox(x, y, s, t, sd) { push(x, y, s); const b = Math.sin(t * 6 + sd) * 3;
    for (const lx of [-60, -30, 40, 70]) pencil([[lx, -40], [lx + Math.sin(t * 6 + lx) * 6, 0]], { w: 9, col: '#3a2414', pass2: false });
    blob([[-90, -50], [-40, -86], [60, -84], [96, -56], [80, -30], [-80, -30]], { wash: '#8a6a4a', washA: 1, w: 2, col: L });
    blob([[86, -80 + b], [130, -84 + b], [140, -60 + b], [110, -50 + b], [84, -56]], { wash: '#6a4a32', washA: 1, w: 2, col: L }); pencil([[110, -82 + b], [96, -104 + b]], { w: 4, col: '#f2e8d0', pass2: false }); pencil([[126, -84 + b], [140, -104 + b]], { w: 4, col: '#f2e8d0', pass2: false });
    pencil([[-90, -50], [-104, -10]], { w: 3, col: L, pass2: false }); pop(); }
  function cart(x, y, s, t) { push(x, y, s); rect(-120, -80, 240, 40, { wash: '#8a5a2a', washA: 1, w: 2, col: L }); for (const wx of [-80, 80]) { ell(wx, -20, 34, 34, { wash: '#6a4220', washA: 1, w: 2.4, col: L }); const a = t * 3; pencil([[wx + Math.cos(a) * 30, -20 + Math.sin(a) * 30], [wx - Math.cos(a) * 30, -20 - Math.sin(a) * 30]], { w: 2, col: L, pass2: false }); }
    for (let q = 0; q < 3; q++) rect(-100 + q * 66, -140, 60, 60, { wash: [YC.tuff, YC.tuffO, '#c87a72'][q], washA: 1, w: 1.8, col: L }); pencil([[120, -60], [230, -50]], { w: 4, col: '#4a2a10', pass2: false }); pop(); }
  function crane(x, y, s, t) { const k = clamp((t - EV.eb_build + 0.9) / 0.9), ang = lerp(-0.5, 0.12, sm(k));       // журавль-рычаг: блок поднимается и ложится в стену
    push(x, y, s); pencil([[-30, 0], [0, -260], [30, 0]], { w: 8, col: '#5a3a1a', pass2: false }); pencil([[-40, -130], [40, -130]], { w: 6, col: '#5a3a1a', pass2: false });
    push(0, -260, 1, ang); pencil([[-180, 0], [260, 0]], { w: 9, col: '#6a4a22', pass2: false }); rect(-200, -10, 50, 50, { wash: '#8a7a6a', washA: 1, w: 1.6, col: L });
    const hx = 250, drop = 60 + (1 - k) * 40; pencil([[hx, 0], [hx, drop]], { w: 2, col: L, pass2: false }); push(hx, drop, 1, -ang); rect(-34, 0, 68, 48, { wash: YC.tuffO, washA: 1, w: 2, col: L }); pop(); pop(); pop(); }

  function sky(t) { vgrad(-300, 1150, ['#3a4a7a', '#8a7aa0', '#e8a088', '#f8c890', '#ffe8b8'], 1); glow(SUN[0], SUN[1], 360, '#ffe0a0', 0.6); ell(SUN[0], SUN[1], 64, 64, { wash: '#fff4cc', washA: 1, line: false });
    for (let q = 0; q < 5; q++) { const r = rng(4900 + q), x = ((r() * 1300 + t * 8) % 1500) - 200, y = 330 + q * 70; blob([[x, y], [x + 180, y - 20], [x + 420, y], [x + 330, y + 30], [x + 60, y + 34]], { wash: q % 2 ? '#f8c0a0' : '#c890a8', washA: 0.55, line: false }); }
    for (let q = 0; q < 4; q++) { const x = 300 + ((q * 240 + t * 40) % 900), y = 560 + Math.sin(t * 3 + q) * 8 + q * 20; pencil([[x - 12, y], [x, y + 7], [x + 12, y]], { w: 3, col: '#3a2030', pass2: false }); } }
  function valley(t) { blob([[-300, 1000], [400, 980], [1400, 1000], [1400, 1200], [-300, 1200]], { wash: '#b8a070', washA: 1, w: 1.6, col: L, a: 0.5 });
    for (let q = 0; q < 9; q++) rect(-100 + q * 150, 1010 + (q % 3) * 14, 130, 16, { wash: q % 2 ? '#c8b060' : '#8aa050', washA: 0.9, w: 1, col: L, a: 0.3 });
    for (let q = 0; q < 12; q++) { const x = -60 + q * 105 + (q % 2) * 30; pencil([[x, 1030], [x, 960]], { w: 3, col: '#3a2a14', pass2: false }); ell(x, 950, 12, 40, { wash: q % 2 ? '#4a7a3a' : '#5a8a3a', washA: 1, w: 1.2, col: YC.greenD }); }
    for (let q = 0; q < 4; q++) { push(80 + q * 290, 1020, 0.5); rect(-50, -50, 100, 50, { wash: YC.tuff, washA: 1, w: 1.4, col: L }); poly([[-60, -50], [0, -80], [60, -50]], { wash: YC.tuffD, washA: 1, w: 1.4, col: L }); pop(); }
    pencil([[-200, 1080], [300, 1060], [700, 1090], [1300, 1070]], { w: 6, col: '#6a9ac0', a: 0.7, pass2: false }); }
  function hill(t) { urartuFort(560, 1140, 0.62, t, { half: 600, gate: 0 });
    push(560, 1140, 0.62); for (let q = 0; q < 5; q++) { pencil([[380 + q * 30, -520], [380 + q * 30, -660]], { w: 3, col: '#6a4a22', pass2: false }); } for (let q = 0; q < 4; q++) pencil([[370, -540 - q * 36], [520, -540 - q * 36]], { w: 3, col: '#6a4a22', pass2: false }); pop();   // леса у храма
    for (let q = 0; q < 6; q++) { const x = 220 + q * 120 + Math.sin(t * 2 + q) * 6; human(x, 1095, 0.17, t, { body: ['#8e3a24', '#c8a050', '#6a4a3a'][q % 3], skin: '#d8a070', hat: q % 2 ? 'helmet' : 'cap', legs: '#5a3a24', armR: 'hold', prop: q % 2 ? 'spear' : undefined, seed: 4910 + q, face: 'calm' }); } }
  function road(t) {                                                       // дорога: волы с повозкой туфа, носильщики, царь с зонтом, стража
    blob([[-300, 1250], [1400, 1210], [1400, 1420], [-300, 1440]], { wash: '#c8a070', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) { const r = rng(4920 + q); ell(-100 + r() * 1300, 1260 + r() * 150, 14 + r() * 20, 5, { wash: '#a8804a', washA: 0.7, line: false }); }
    const cx = 330 + ((t - S0.erebuni) * 22); push(cx, 0, 1, 0, -1); ox(-260, 1330, 0.55, t, 1); ox(-190, 1336, 0.55, t, 2); pop(); cart(cx, 1336, 0.6, t);
    for (let q = 0; q < 3; q++) human(cx - 150 - q * 80, 1340, 0.36, t, { body: '#c8a070', skin: '#c89060', hat: 'cap', legs: '#6a4a2a', armL: 'up', armR: 'up', seed: 4930 + q, face: 'calm' });
    for (let q = 0; q < 3; q++) { const bx = 860 + q * 70; human(bx, 1360, 0.4, t, { body: '#8e3a24', skin: '#d8a070', hat: 'helmet', legs: '#3a1a0a', armR: 'hold', prop: 'spear', seed: 4940 + q, face: 'calm' }); }
    const kup = t > EV.eb_king; human(760, 1390, 0.48, t, { body: YC.bronzeL, skin: '#d8a070', hat: 'crown', legs: '#8e3a24', long: 1, armR: kup ? 'point' : 'down', seed: 4950, face: kup ? 'grin' : 'calm', beard: 1 });
    pencil([[700, 1390], [690, 1170]], { w: 4, col: '#4a2a10', pass2: false }); blob([[590, 1180], [690, 1130], [790, 1180], [690, 1196]], { wash: YC.pom, washA: 1, w: 2, col: L });
    human(690, 1394, 0.42, t, { body: '#e8d8b0', flip: -1, skin: '#c89060', hat: 'cap', legs: '#6a4a2a', armR: 'hold', prop: 'stick', seed: 4951, face: 'calm' }); }
  function yard(t) {                                                        // стройплощадка: штабели блоков, журавль, кувшины, корзины, верёвки
    crane(720, 1500, 0.85, t);
    for (let r = 0; r < 3; r++) for (let q = 0; q < 4 - r; q++) rect(860 + q * 64 + r * 32, 1540 - r * 46, 60, 46, { wash: [YC.tuff, YC.tuffO, '#c87a72', '#b8707a'][(q + r) % 4], washA: 1, w: 1.6, col: L });
    karas(1000, 1600, 0.6); karas(1060, 1610, 0.5, '#a8543a'); fruitBasket(560, 1600, 0.6, 'apr');
    if (t > EV.eb_build && t < EV.eb_build + 0.8) { const k = (t - EV.eb_build) / 0.8; for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; ell(940 + Math.cos(a) * k * 120, 1060 + Math.sin(a) * k * 40 - k * 30, 30 + k * 40, 20 + k * 20, { wash: '#e8c8a8', washA: 0.6 * (1 - k), line: false }); } }
    for (let q = 0; q < 2; q++) human(560 + q * 90, 1520, 0.5, t, { body: q ? '#c8a070' : '#8a6a4a', skin: '#c89060', hat: 'cap', legs: '#5a3a24', armL: 'up', armR: 'up', seed: 4960 + q, face: 'calm' }); }
  function groundW(t) { rect(-300, 1600, 1680, 500, { wash: '#b88a5a', washA: 1, line: false }); for (let q = 0; q < 26; q++) { const r = rng(4970 + q); ell(-100 + r() * 1300, 1620 + r() * 280, 8 + r() * 26, 4 + r() * 8, { wash: r() < 0.5 ? '#8a5a3a' : YC.tuffD, washA: 0.6, w: 1, col: L, a: 0.4 }); }
    for (let q = 0; q < 14; q++) { const r = rng(4990 + q); rect(-60 + r() * 1200, 1640 + r() * 240, 14 + r() * 20, 10 + r() * 12, { wash: YC.tuffL, washA: 0.8, w: 1, col: L, a: 0.5 }); }
    lightPool(420, 1720, 620, 150, 'rgba(255,214,150,0.5)', 0.6);
    for (const yy of [1660, 1700]) pencil([[-200, yy], [500, yy + 30], [1300, yy + 10]], { w: 5, col: '#8a5a32', a: 0.5, pass2: false });
    push(560, 1760, 0.9); pencil([[-40, 0], [40, -50]], { w: 6, col: '#6a4220', pass2: false }); rect(30, -70, 40, 26, { wash: '#7a7a80', washA: 1, w: 1.6, col: L }); pop();
    push(820, 1700, 0.8); ell(0, 0, 50, 16, { wash: '#3a2a1a', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 5; q++) blob([[-30 + q * 14, 0], [-24 + q * 14, -40 - Math.sin(t * 9 + q) * 12], [-16 + q * 14, 0]], { wash: q % 2 ? '#ffb040' : '#ff7a20', washA: 1, line: false }); karas(0, -20, 0.35, '#3a3a3a'); pop(); glow(820, 1680, 90, 'rgba(255,170,80,1)', 0.35); }
  function front(t) { push(980, 1920, 1.3, -0.06); rect(-160, -150, 320, 150, { wash: YC.tuffO, washA: 1, w: 3, col: L }); cuneiform(-140, -130, 280, 2, 1, { sz: 10, seed: 4995, rule: false }); pop();
    for (let q = 0; q < 10; q++) { const r = rng(5000 + q), x = q < 5 ? -40 + r() * 200 : 860 + r() * 240; pencil([[x, 1920], [x + (r() - 0.5) * 30, 1820 - r() * 60]], { w: 4, col: q % 2 ? '#6a7a2a' : '#8a8a3a', pass2: false }); }
    push(140, 1900, 1.1); ell(0, 0, 90, 26, { wash: '#7a4a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) ell(0, -4 - q * 6, 80 - q * 10, 18, { wash: 'none', washA: 0, w: 3, col: '#a87a4a' }); pop(); }

  // крупный план: камень с клинописью, Том с зубилом, чек из щели
  function closeBack(t) { vgrad(-300, 1000, ['#6a7ab0', '#c8a0a8', '#f8d0a0'], 1); glow(SUN[0], 640, 300, '#ffe0a0', 0.5); ararat(820, 900, 0.55, t, { side: -1, glowSnow: 0.5 }); }
  function closeWall(t) { tuffWall(-200, 760, 1480, 760, { bh: 70, seed: 5010 }); for (let bx = -160; bx < 1300; bx += 260) rect(bx, 740, 70, 780, { wash: lerpC(YC.tuff, '#ffe0b0', 0.2), washA: 0.9, w: 2, col: L });
    for (let q = 0; q < 3; q++) human(120 + q * 330, 1380, 0.44, t, { body: ['#c8a070', '#8e3a24', '#e8d8b0'][q], skin: '#c89060', hat: ['cap', 'helmet', 'cap'][q], legs: '#5a3a24', armL: q === 1 ? 'down' : 'up', armR: q === 1 ? 'hold' : 'up', prop: q === 1 ? 'spear' : undefined, seed: 5020 + q, face: 'calm', flip: q === 2 ? -1 : 1 });
    human(930, 1400, 0.5, t, { body: YC.bronzeL, skin: '#d8a070', hat: 'crown', legs: '#8e3a24', long: 1, armR: t > EV.eb_built ? 'point' : 'hips', seed: 5024, face: t > EV.eb_check ? 'grin' : 'calm', beard: 1, flip: -1 });
    human(1030, 1410, 0.44, t, { body: '#e8d8b0', skin: '#c89060', hat: 'cap', legs: '#6a4a2a', armR: 'hold', prop: 'scroll', seed: 5025, face: 'smile', flip: -1 });
    moodDark(540, 1100, 500, 1100, '#2a1008', 0.3); }
  function slab(t) { const k = clamp((t - EV.eb_carve - 0.15) / (EV.eb_check - EV.eb_carve - 0.3)), gl = clamp((t - EV.eb_ya) / 0.3);
    push(640, 1640, 1); poly([[-250, 0], [-262, -520], [-220, -560], [240, -566], [262, -520], [250, 0]], { wash: '#6a5a5c', washA: 1, w: 3.4, col: L });
    poly([[150, 0], [170, -540], [240, -566], [262, -520], [250, 0]], { wash: '#3a3034', washA: 0.6, line: false });
    for (let q = 0; q < 18; q++) { const r = rng(5030 + q); ell(-220 + r() * 440, -520 + r() * 500, 4 + r() * 8, 3 + r() * 4, { wash: '#4a3e40', washA: 0.6, line: false }); }
    const tip = cuneiform(-210, -500, 400, 7, k, { sz: 16, lh: 60, col: gl > 0 ? lerpC('#2a1a1a', '#ffc860', gl) : '#2a1a1a', seed: 5040, a: 0.95 });
    if (gl > 0) glow(0, -300, 300, 'rgba(255,200,110,0.9)', 0.22 * gl);
    const rc = clamp((t - EV.eb_check) / 0.5); if (rc > 0) { rect(30, -440, 240, 14, { wash: '#1a1012', washA: 1, w: 1.6, col: L });
      push(150, -430, 1, Math.sin(t * 4) * 0.03); const hh = rc * 280; rect(-100, 0, 200, hh, { wash: '#fbf6ea', washA: 1, w: 2, col: L }); for (let q = 0; q < Math.floor(hh / 34); q++) cuneiform(-84, 20 + q * 34, 120, 1, 1, { sz: 7, lh: 20, seed: 5050 + q, rule: false, col: '#3a2a2a' }); txt('ИТОГО: 1 КРЕПОСТЬ', 0, hh - 22, 20, { col: YC.pom, font: 'Osw', a: clamp((rc - 0.7) * 4) }); pop(); }
    pop(); return tip ? [640 + tip[0], 1640 + tip[1]] : null; }
  function sparks(t) { const p = hits(t); if (p < 0) return; const ph = p % 1; if (ph > 0.45) return; const r = rng(hsh(Math.floor(p), 5060)), x = 520 + r() * 220, y = 1240 + r() * 220;
    for (let q = 0; q < 9; q++) { const a = -1.2 - r() * 1.6, d = 20 + ph * 220 * (0.5 + r()); pencil([[x + Math.cos(a) * d * 0.5, y + Math.sin(a) * d * 0.5], [x + Math.cos(a) * d, y + Math.sin(a) * d]], { w: 3, col: q % 2 ? '#ffe08a' : '#ffb040', a: 1 - ph * 2, pass2: false, gap: false }); }
    glow(x, y, 80, 'rgba(255,220,140,1)', 0.5 * (1 - ph * 2)); }
  function closeFront(t) { for (let q = 0; q < 8; q++) { const r = rng(5070 + q); rect(-80 + r() * 1240, 1800 + r() * 80, 30 + r() * 50, 20 + r() * 30, { wash: [YC.tuff, YC.tuffO, '#8a8080'][q % 3], washA: 1, w: 1.4, col: L }); }
    push(980, 1880, 1); rect(-60, -60, 120, 60, { wash: '#6a4220', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) pencil([[-50 + q * 10, -60], [-80 + q * 40, -150]], { w: 4, col: '#8a8a90', pass2: false }); pop(); }

  WORLD.erebuni = (t, u, cat) => {
    if (!close(t)) {
      lay(40, () => sky(t)); lay(22, () => ararat(640, 990, 0.95, t, { side: 1, glowSnow: 0.7, cloud: 0.6 })); lay(14, () => valley(t)); lay(7, () => hill(t));
      lay(14, () => rays(SUN[0], SUN[1], 0.5, 0.9, 1500, '#ffe0a0', 0.12, 7, t)); lay(3.2, () => road(t)); lay(2, () => yard(t)); lay(1.6, () => groundW(t));
      lay(1, () => { castShadow(320, 1700, 120, 320, -1.0, 0.32, '#3a1a0a'); cat(); }); lay(0.62, () => front(t));
      lay(2.4, () => motes(34, [0, 700, 1080, 1800], '#ffe0b8', t, 5080, { sp: 10, vx: 12, sz: 3, a: 0.5, wob: 30, add: true }));
      scr(() => moodDark(560, 1200, 600, 1300, '#2a0a08', 0.32)); depthFog('#f0b090', 0.03);
    } else {
      lay(30, () => closeBack(t)); lay(5, () => closeWall(t)); lay(1.3, () => { rect(-300, 1620, 1680, 500, { wash: '#a87a52', washA: 1, line: false }); lightPool(560, 1700, 560, 160, 'rgba(255,214,150,0.5)', 0.7); });
      lay(1, () => { castShadow(300, 1700, 110, 300, -0.9, 0.3, '#2a1008'); slab(t); cat(); sparks(t); }); lay(0.6, () => closeFront(t));
      lay(2, () => motes(30, [200, 900, 1000, 1700], '#ffe0b0', t, 5090, { sp: -6, vx: 10, sz: 3, a: 0.5, wob: 24, add: true }));
      scr(() => moodDark(560, 1250, 560, 1250, '#1a0806', 0.35)); depthFog('#f0b090', 0.02);
    }
  };
  DIR.erebuni = {
    outfit: 'urartu', light: { side: -1, rim: '#ffd08a' }, grade: ['#6a3a20', 0.06],
    hud: t => { stoneCheck(t, EV.eb_check + 0.1, 810, 800, [['ЭРЕБУНИ', YC.ink, 44], ['782 ДО Н. Э.', YC.pomD, 38]], { head: 'ЧЕК № 1', seed: 5100 });
      if (t > EV.eb_ya && t < EV.eb_check + 0.2) { const k = popK(t, EV.eb_ya, 0.3), rv = clamp((t - EV.eb_ya) / (EV.eb_built + 0.3 - EV.eb_ya)); push(560, 760, k, -0.03); rect(-330, -62, 660, 124, { wash: '#f6ecd6', washA: 0.96, w: 3, col: L });
        txt('«Я, АРГИШТИ, СЫН МЕНУА,', 0, -22, 40, { col: '#2a1810', font: 'Osw', reveal: rv * 1.6 }); txt('ПОСТРОИЛ ЭРЕБУНИ»', 0, 30, 46, { col: YC.pom, font: 'Osw', reveal: rv * 1.6 - 0.6 }); pop(); } },
    act: () => [[S0.erebuni, 'awe'], [EV.eb_king, 'talk'], [EV.eb_build, 'proud'], [EV.eb_carve, 'suspicious'], [EV.eb_ya, 'awe'], [EV.eb_built, 'proud'], [EV.eb_check, 'grin']],
    pose: (t, u, b) => { if (!close(t)) { const w = clamp((t - S0.erebuni - 0.3) / 1.6);
        return Object.assign(b, { x: lerp(160, 330, sm(w)), y: 1700, s: 0.92, walk: w > 0 && w < 1 ? t * 8 : 0, look: [0.4, -0.4], point: t > EV.eb_king && t < EV.eb_build + 0.4, hand: [220, -420], prop: 'chisel', propAng: -0.4 }); }
      const p = hits(t), ph = p < 0 ? 0.6 : p % 1, hit = ph < 0.18;
      return Object.assign(b, { x: 300, y: 1700, s: 0.95, look: t > EV.eb_check ? [-0.2, -0.1] : [0.7, -0.1], prop: 'chisel', propAng: hit ? 0.2 : -0.5, hand: hit ? [250, -260] : [210, -300 - Math.sin(ph * 3) * 40], handF: [200, -230], squash: hit ? 0.04 : 0 }); },
    cam: () => [[S0.erebuni, 540, 880, -0.1], [S0.erebuni + 1.0, 540, 960, 0], [EV.eb_carve - 0.02, 580, 1020, 0.07], [EV.eb_carve, 560, 1060, 0.02], [EV.eb_check, 580, 1040, 0.08], [S1.erebuni, 580, 1040, 0.1]]
  };
  TRANS_IN.erebuni = { a: 0.02, b: 0.34, fx(k, t, A, B) { scr(() => { ctx.drawImage(B, 0, 0); whiteOut(1 - sm(k), '255,232,200'); }); } };
  KEYW.push('высечь');
})();
