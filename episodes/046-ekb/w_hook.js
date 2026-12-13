/* 046 — сцена `hook`. 0–1,25 с: глобус — золотой пунктир «ПЕТЕРБУРГ · ЕКАТЕРИНА II?» через пол-России на Урал, хребет-граница «ЕВРОПА | АЗИЯ»,
   наезд на Исеть: пруд, плотина, огни города. 1,25 с: Плотинка зимним вечером — над прудом сияет Сити с башней «Исеть», слева водонапорная
   башня, справа памятник основателям; из трёх водосбросов плотины льётся вода и парит над незамёрзшей Исетью. Главный свет — чугунный
   фонарь слева над Томом. Справа прохожий в пуховике с кофе спрашивает (guest1). На «Мимо!» — «II» в хук-тексте зачёркнуто красным.
   На «родилась» — таймлайн «1723 ГОРОД → +6 ЛЕТ → 1729 РОДИЛАСЬ ЕКАТЕРИНА II». На «кого?» — пустая золотая рама с силуэтом в короне и «?».
   На «Отматываем» Том открывает малахитовую шкатулку — из неё бьёт зелёный свет (отмотка). Внизу — жизнь набережной: уличный музыкант
   с баяном, пара с селфи, мама с ребёнком на санках, мужчина с собакой, конькобежцы на льду пруда, голуби. */
const EKH = {};
(() => {
  const G1 = 1.25, L = EKC.ink;
  EV.hk_land = G1; EV.hk_miss = wtk('h1', 'Мимо!'); EV.hk_check = wtk('h1', 'проверил:'); EV.hk_born = wtk('h1', 'родилась'); EV.hk_six = wtk('h1', 'шесть');
  EV.hk_city = wtk('h1', 'города.'); EV.hk_who = wtk('h1', 'кого?'); EV.hk_go = wtk('h2', 'Отматываем');
  SHAKES.push([EV.hk_miss + 0.05, 0.16, 4]);

  function sky(t) { vgrad(-300, 1060, ['#0a1230', '#1a2a5a', '#3a3a7a', '#8a4a6a', '#e8805a', '#ffc080'], 1);
    for (let q = 0; q < 26; q++) { const r = rng(46600 + q); ctx.fillStyle = `rgba(255,250,230,${0.4 + 0.4 * Math.sin(t * 2 + q)})`; ctx.fillRect(r() * 1080, r() * 420, 3, 3); }
    ell(880, 220, 40, 40, { wash: '#f4f0e0', washA: 1, w: 1.6, col: '#c8c0b0' }); glow(880, 220, 120, '#d8e0ff', 0.25);
    for (let q = 0; q < 4; q++) { const r = rng(46620 + q), x = ((r() * 1400 + t * 8) % 1500) - 200; blob([[x, 300 + q * 80], [x + 120, 280 + q * 80], [x + 320, 296 + q * 80], [x + 260, 320 + q * 80], [x + 40, 324 + q * 80]], { wash: '#4a4a7a', washA: 0.5, line: false }); } }
  EKH.sky = sky;
  function city(t) {                                                       // Сити за прудом: башни с окнами, «Исеть», телевышка, краны, огни реклам
    hills(1010, 30, '#1a2040', 46, 1); ekSkyline(1010, t, { col: '#222a4e', colL: '#38426e' });
    for (let q = 0; q < 3; q++) { const x = 90 + q * 360; pencil([[x, 1010], [x, 640]], { w: 4, col: '#2a2a3a', pass2: false }); pencil([[x - 20, 650], [x + 200, 650]], { w: 4, col: '#2a2a3a', pass2: false }); glow(x, 640, 14, '#ff4030', 0.6 * (Math.sin(t * 3 + q) > 0)); }
    neon(780, 560, 170, 44, 'ИСЕТЬ', '#7affc8', t, 1, { size: 0.7, font: 'Osw' }); haze('#3a3a6a', 0.12); }
  EKH.city = city;
  function pond(t) {                                                       // замёрзший Городской пруд: лёд с колеёй, конькобежцы, рыбаки, дальняя набережная с фонарями
    rect(-200, 1000, 1480, 110, { wash: '#8a9ac8', washA: 1, w: 2, col: L }); vgrad(1000, 1110, ['rgba(255,200,150,0.35)', 'rgba(120,140,200,0)'], 1);
    for (let q = 0; q < 10; q++) { const r = rng(46640 + q); pencil([[r() * 1080 - 100, 1010 + r() * 90], [r() * 1080 + 100, 1012 + r() * 90]], { w: 1.6, col: '#d8e0f8', a: 0.6, pass2: false }); }
    for (let q = 0; q < 7; q++) { const r = rng(46660 + q), x = ((r() * 1200 + t * (20 + r() * 30) * (q % 2 ? 1 : -1)) % 1300 + 1300) % 1300 - 100, y = 1040 + r() * 50;
      human(x, y, 0.32, t, { body: ['#c8302a', '#2a6aa8', '#e8b030', '#3a8a5a'][q % 4], skin: '#f0c8a8', hat: q % 2 ? 'fur' : 'hood', legs: '#2a2e3a', armL: 'swing', armR: 'swing', seed: 4660 + q, flip: q % 2 ? 1 : -1 }); }
    for (const x of [-60, 140, 360, 620, 860, 1060]) { pencil([[x, 1004], [x, 950]], { w: 3, col: '#1a1a24', pass2: false }); glow(x, 948, 26, '#ffd890', 0.5); }
    crowd(-100, 1180, 1004, 30, t, 46680, { s: 0.3 }); }
  EKH.pond = pond;
  function mid(t) {                                                        // водонапорная башня, дом-усадьба, памятник основателям, липы в снегу, сугробы
    blob([[-200, 1110], [200, 1090], [600, 1100], [1000, 1086], [1300, 1100], [1300, 1180], [-200, 1180]], { wash: EKC.snow, washA: 1, w: 2, col: EKC.snowD });
    waterTower(150, 1110, 0.62, t, { lit: true, snow: true });
    rect(300, 980, 220, 130, { wash: '#e8c87a', washA: 1, w: 2, col: L }); shape([[290, 980], [410, 930], [530, 980]], { wash: '#4a6a5a', washA: 1, w: 2, col: L }); for (let i = 0; i < 4; i++) rect(316 + i * 52, 1010, 30, 44, { wash: '#ffd890', washA: 1, w: 1.4, col: L }); blob([[290, 980], [410, 926], [530, 980], [500, 984], [410, 944], [320, 984]], { wash: EKC.snow, washA: 1, w: 1.2, col: EKC.snowD });
    founders(880, 1120, 0.6, t, { snow: true });
    for (const [x, sd, h] of [[40, 46701, 150], [250, 46702, 130], [560, 46703, 170], [700, 46704, 140], [1040, 46705, 160]]) snowTree(x, 1112, 0.8, sd, { h });
    for (const x of [470, 640, 760]) lampEK(x, 1112, 0.36, t, { snow: true }); }
  EKH.mid = mid;
  function dam(t) { plotinka(540, 1340, 1.02, t, { lamps: true, snow: true });
    for (let q = 0; q < 5; q++) { const x = (q * 230 + t * (q % 2 ? 22 : -18) + 2000) % 1240 - 80; human(x, 1112 - 6, 0.42, t, { body: ['#2a3a5a', '#8a3a3a', '#3a6a4a', '#6a4a8a', '#a86a2a'][q], skin: '#f0c8a8', hat: ['fur', 'hood', 'scarf', 'cap', 'fur'][q], legs: '#20222a', armL: 'swing', armR: q === 2 ? 'hold' : 'swing', prop: q === 2 ? 'phone' : undefined, seed: 4670 + q, flip: q % 2 ? 1 : -1 }); } }
  EKH.dam = dam;
  function river(t) { iset(-200, 1280, 1340, 1480, t, { refl: [[100, '#ffcf70'], [380, '#ffcf70'], [700, '#ffcf70'], [980, '#ffcf70']], flow: 50 });
    for (let q = 0; q < 9; q++) { const r = rng(46740 + q), ph = (t * 0.25 + r()) % 1; blob([[r() * 1080 - 60, 1400 - ph * 120], [r() * 1080 + 60, 1380 - ph * 140], [r() * 1080 + 160, 1400 - ph * 120]], { wash: '#e8ecf8', washA: 0.22 * (1 - ph), line: false }); } }
  EKH.river = river;
  function quay(t) {                                                      // нижняя набережная: гранитный парапет со снегом, люди
    rect(-200, 1470, 1480, 40, { wash: EKC.stoneD, washA: 1, w: 2, col: L }); blob([[-200, 1472], [300, 1460], [800, 1466], [1280, 1458], [1280, 1478], [-200, 1478]], { wash: EKC.snow, washA: 1, w: 1.4, col: EKC.snowD });
    human(520, 1560, 0.62, t, { body: '#5a3a2a', skin: '#f0c8a8', hat: 'fur', hatCol: '#3a2a1a', legs: '#2a2a2a', armL: 'hold', armR: 'hold', seed: 4681, beard: true, face: 'smile' });   // баянист
    push(520, 1560 - 170, 0.62); rect(-60, -40, 120, 80, { wash: '#8a1a1a', washA: 1, w: 2, col: L }); for (let b = 0; b < 6; b++) pencil([[-60 + b * 24 + Math.sin(t * 6) * 6, -40], [-60 + b * 24 + Math.sin(t * 6) * 6, 40]], { w: 2, col: '#f0e0c0', pass2: false }); pop();
    push(470, 1560, 0.62); ell(0, -10, 40, 14, { wash: '#3a2a1a', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 4; q++) ell(-14 + q * 9, -16, 5, 5, { wash: EKC.gold, washA: 1, line: false }); pop();
    human(640, 1580, 0.66, t, { body: '#e8d8c8', skin: '#f0c8a8', hat: 'bun', hatCol: '#a86a3a', long: 1, legs: '#3a3a4a', armR: 'up', prop: 'phone', seed: 4682, face: 'smile' });
    human(690, 1585, 0.68, t, { body: '#2a4a6a', skin: '#e8c0a0', hat: 'cap', hatCol: '#1a1a2a', legs: '#2a2a3a', armL: 'hips', seed: 4683, face: 'grin', flip: -1 });
    dogEK(1000 - ((t * 30) % 200), 1600, 0.5, t, '#c8a070', 4684, { flip: -1 }); human(1080 - ((t * 30) % 200), 1595, 0.7, t, { body: '#3a3a3a', skin: '#f0c8a8', hat: 'fur', legs: '#1a1a1a', armL: 'hold', seed: 4685, flip: -1 });
    human(150, 1590, 0.6, t, { body: '#a83a5a', skin: '#f0c8a8', hat: 'scarf', hatCol: '#e8e0d0', long: 1, legs: '#2a2a3a', armR: 'hold', seed: 4686, flip: 1 }); sledEK(230 + Math.sin(t) * 6, 1598, 0.6, '#2a6aa8');
    human(236, 1566, 0.36, t, { body: '#e8b030', skin: '#f0c8a8', hat: 'hood', hatCol: '#c8302a', legs: '#2a6aa8', armL: 'up', armR: 'up', seed: 4687, face: 'grin' }); }
  EKH.quay = quay;
  function ground(t) {                                                    // снег с фактурой, следы, скамья, урна, табличка, голуби, стаканчики; фонарь — главный свет
    rect(-300, 1600, 1680, 600, { wash: '#c8d0e8', washA: 1, line: false }); vgrad(1600, 1920, ['rgba(255,255,255,0)', 'rgba(60,70,120,0.35)'], 1);
    for (let q = 0; q < 26; q++) { const r = rng(46760 + q); ell(r() * 1200 - 60, 1630 + r() * 280, 14 + r() * 10, 5, { wash: '#9aa8c8', washA: 0.6, line: false }); }
    for (let q = 0; q < 12; q++) { const r = rng(46790 + q); pencil([[r() * 1080, 1620 + r() * 300], [r() * 1080 + 80, 1626 + r() * 300]], { w: 2, col: '#ffffff', a: 0.6, pass2: false }); }
    lightPool(130, 1720, 520, 160, 'rgba(255,200,120,0.55)', 0.7); lampEK(110, 1740, 1.25, t, { snow: true });
    benchEK(900, 1700, 0.9, { snow: true }); binEK(1030, 1710, 0.9);
    push(470, 1660, 0.8); rect(-90, -170, 180, 90, { wash: '#1e3a2e', washA: 1, w: 2.4, col: L }); txt('ПЛОТИНКА', 0, -138, 30, { col: EKC.paper, font: 'Osw' }); txt('1723', 0, -102, 24, { col: EKC.goldL, font: 'Osw' }); pencil([[0, -80], [0, 0]], { w: 6, col: EKC.iron, pass2: false }); pop();
    for (let q = 0; q < 5; q++) { const r = rng(46810 + q), x = 560 + q * 40 + Math.sin(t * 4 + q) * 6, y = 1760 + r() * 30; blob([[x - 14, y], [x - 4, y - 16], [x + 14, y - 12], [x + 18, y], [x, y + 4]], { wash: '#7a7a8a', washA: 1, w: 1.4, col: L }); ell(x + 12, y - 16, 6, 6, { wash: '#5a5a6a', washA: 1, w: 1.2, col: L }); }
    for (const [x, y] of [[620, 1840], [760, 1800], [380, 1870]]) { rect(x - 8, y - 20, 16, 20, { wash: '#f2ece0', washA: 1, w: 1.2, col: L }); rect(x - 9, y - 24, 18, 5, { wash: '#3a2818', washA: 1, line: false }); }
    blob([[980, 1900], [1000, 1840], [1040, 1830], [1070, 1850], [1080, 1900]], { wash: EKC.snow, washA: 1, w: 1.6, col: EKC.snowD }); ell(1030, 1810, 26, 24, { wash: EKC.snow, washA: 1, w: 1.6, col: EKC.snowD }); poly([[1030, 1810], [1060, 1814], [1030, 1820]], { wash: '#e87a2a', washA: 1, line: false }); }
  EKH.ground = ground;
  function front(t) {                                                     // передний план: чугунная решётка со снегом, ветка липы в углу
    for (let x = -60; x < 1200; x += 46) pencil([[x, 2000], [x, 1820]], { w: 6, col: '#14141c', pass2: false });
    pencil([[-60, 1830], [1200, 1830]], { w: 10, col: '#14141c', pass2: false }); for (let x = -60; x < 1200; x += 92) { pencil([[x, 1900], [x + 46, 1850], [x + 92, 1900]], { w: 4, col: '#14141c', pass2: false }); ell(x + 46, 1900, 8, 8, { wash: '#14141c', washA: 1, line: false }); } pencil([[-60, 1910], [1200, 1910]], { w: 8, col: '#14141c', pass2: false });
    blob([[-60, 1826], [200, 1812], [500, 1818], [800, 1810], [1200, 1820], [1200, 1834], [-60, 1834]], { wash: EKC.snow, washA: 1, w: 1.6, col: EKC.snowD });
    snowTree(1180, -40, 1.6, 46830, { h: 260, col: '#14101a' }); }
  EKH.front = front;
  function passer(t) { const talk = t < LE('guest1') && t > G1 - 0.2, sh = t > EV.hk_miss && t < EV.hk_miss + 1.6;
    passer2(800, 1690, 1.22, t, { talk, face: sh ? 'shock' : undefined, flip: -1 }); }
  EKH.passer = passer;
  function passer2(x, y, s, t, o) { human(x, y, s, t, { body: '#c8502a', bodyD: '#6a2210', skin: '#f0c8a8', hat: 'fur', hatCol: '#2a3a6a', legs: '#2a2e3a', armR: 'hold', armL: o.talk ? 'wave' : 'swing', prop: 'phone', flip: o.flip, seed: 4610, face: o.face || (o.talk && Math.sin(t * 22) > 0 ? 'grin' : 'smile') });
    push(x + 62 * s, y - 250 * s, s); rect(-14, -30, 28, 36, { wash: '#f2ece0', washA: 1, w: 1.6, col: L }); rect(-16, -36, 32, 8, { wash: '#3a2818', washA: 1, w: 1.4, col: L });
    for (let q = 0; q < 3; q++) { const ph = (t * 0.8 + q * 0.33) % 1; pencil([[-4 + q * 4, -40 - ph * 50], [4 + q * 4 + Math.sin(t * 3 + q) * 6, -60 - ph * 60]], { w: 3, col: '#ffffff', a: 0.4 * (1 - ph), pass2: false }); } pop(); }
  EKH.passer2 = passer2;

  function strikeII(t) {                                                   // в хук-тексте «ЕКАТЕРИНЫ II?» зачёркиваем «II»
    if (t < EV.hk_miss || t > EV.hookEnd) return; const k = clamp((t - EV.hk_miss) / 0.22);
    push(540, 470, 1, -0.02); ctx.save(); ctx.font = '600 150px Osw'; const fit = Math.min(1, 900 / Math.max(...HOOK_LINES.map(s => ctx.measureText(s).width + 22))); ctx.scale(fit, fit);
    const full = ctx.measureText(HOOK_LINES[1]).width, pre = ctx.measureText('ЕКАТЕРИНЫ ').width, ii = ctx.measureText('II').width; ctx.restore();
    const x0 = (-full / 2 + pre - 10) * fit, x1 = (-full / 2 + pre + ii + 10) * fit, y0 = 80 * fit - 60 * fit, y1 = 80 * fit + 60 * fit;
    pencil([[x0, y0], [lerp(x0, x1, k), lerp(y0, y1, k)]], { w: 16, col: '#ff2a2a', pass2: false }); if (k > 0.5) { const k2 = clamp((k - 0.5) * 2); pencil([[x1, y0], [lerp(x1, x0, k2), lerp(y0, y1, k2)]], { w: 16, col: '#ff2a2a', pass2: false }); }
    if (t > EV.hk_miss + 0.25) { const q = popK(t, EV.hk_miss + 0.25, 0.3); push((x0 + x1) / 2, y0 - 70 * fit, q, 0.1); rect(-110, -36, 220, 72, { wash: '#ff2a2a', washA: 1, w: 3, col: L }); txt('МИМО!', 0, 4, 48, { col: '#fff6e0', font: 'Osw' }); pop(); }
    pop(); }
  function timeline(t) {                                                   // «1723 ГОРОД → +6 ЛЕТ → 1729 ЕКАТЕРИНА II»
    if (t < EV.hk_born - 0.15 || t > EV.hk_who - 0.05) return; const k = popK(t, EV.hk_born - 0.15, 0.35), a = clamp((EV.hk_who - 0.05 - t) / 0.2);
    ctx.save(); ctx.globalAlpha = a; push(540, 820, k, -0.02); rect(-430, -110, 860, 220, { wash: 'rgba(10,14,30,0.92)', washA: 0.94, w: 3, col: EKC.malL });
    const p = clamp((t - EV.hk_born) / 0.9); pencil([[-300, 0], [lerp(-300, 300, p), 0]], { w: 10, col: EKC.goldL, pass2: false }); if (p > 0.95) poly([[300, -22], [340, 0], [300, 22]], { wash: EKC.goldL, washA: 1, line: false });
    ell(-330, 0, 34, 34, { wash: EKC.mal, washA: 1, w: 3, col: EKC.paper }); txt('1723', -330, -64, 44, { col: EKC.paper, font: 'Osw' }); txt('ГОРОД', -330, 64, 30, { col: EKC.malXL, font: 'Osw' });
    push(-330, 6, 0.24); plotinka(0, 60, 1, t, { era: 1723, wheel: false }); pop();
    if (p > 0.95) { const q = popK(t, EV.hk_born + 0.9, 0.3); ell(370, 0, 34 * q, 34 * q, { wash: '#a83a5a', washA: 1, w: 3, col: EKC.paper }); txt('1729', 370, -64, 44, { col: EKC.paper, font: 'Osw' }); txt('РОДИЛАСЬ II', 370, 64, 30, { col: '#ff9ab0', font: 'Osw' });
      push(370, 4, 0.5 * q); shape([[-30, 6], [-36, -26], [-18, -10], [0, -34], [18, -10], [36, -26], [30, 6]], { wash: EKC.gold, washA: 1, w: 2, col: L }); pop(); }
    if (t > EV.hk_six - 0.05) { const q = popK(t, EV.hk_six - 0.05, 0.3); push(20, -58, q * 1.1, -0.06); rect(-110, -36, 220, 72, { wash: '#ff2a2a', washA: 1, w: 3, col: L }); txt('+6 ЛЕТ', 0, 4, 50, { col: '#fff6e0', font: 'Osw' }); pop(); }
    pop(); ctx.restore(); }
  function portrait(t) {                                                   // «Так в честь кого?» — пустая рама, силуэт в короне, «?»
    if (t < EV.hk_who - 0.1 || t > EV.hk_go + 0.1) return; const k = popK(t, EV.hk_who - 0.1, 0.35), a = clamp((EV.hk_go + 0.1 - t) / 0.2);
    ctx.save(); ctx.globalAlpha = a; push(720, 860, k * 0.95, 0.04); rect(-150, -190, 300, 380, { wash: EKC.goldD, washA: 1, w: 3, col: L }); rect(-130, -170, 260, 340, { wash: EKC.gold, washA: 1, w: 2, col: L });
    rect(-110, -150, 220, 300, { wash: '#2a1a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) { const r = rng(46850 + q); ell(-130 + r() * 260, (r() > 0.5 ? -170 : 170), 8, 8, { wash: EKC.goldL, washA: 1, line: false }); }
    blob([[-90, 150], [-80, 40], [-40, 0], [-44, -50], [-30, -90], [0, -104], [30, -90], [44, -50], [40, 0], [80, 40], [90, 150]], { wash: '#120c1a', washA: 1, w: 2, col: '#5a4a7a' });
    shape([[-34, -96], [-40, -132], [-18, -112], [0, -140], [18, -112], [40, -132], [34, -96]], { wash: EKC.gold, washA: 1, w: 2, col: L });
    txt('?', 0, 10, 160 + Math.sin(t * 6) * 6, { col: '#ff4a4a', font: 'Osw' }); pop(); ctx.restore(); }
  function box(t) {                                                         // малахитовая шкатулка в лапе на «Отматываем»
    if (t < EV.hk_go - 0.25) return; const k = popK(t, EV.hk_go - 0.25, 0.3), op = clamp((t - EV.hk_go - 0.1) / 0.5);
    malBox(448, 1290, 0.9 * k, t, { open: op, rot: -0.08 }); if (op > 0) { rays(448, 1230, -1.57, 1.2, 600 * op, '#9affc8', 0.25 * op, 9, t); motes(20, [300, 900, 600, 1260], '#c8ffe0', t, 46870, { sp: -60, sz: 4, a: 0.7 * op, add: true }); } }

  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, EK_GLOBE))); return; }
    lay(40, () => sky(t)); lay(18, () => city(t)); lay(10, () => pond(t)); lay(6, () => mid(t)); lay(3.2, () => dam(t)); lay(2.4, () => river(t)); lay(1.9, () => quay(t)); lay(1.5, () => ground(t));
    lay(1, () => { castShadow(300, 1700, 120, 260, 0.7, 0.34, '#1a1430'); passer(t); cat(); box(t); }); lay(0.6, () => front(t));
    lay(1.3, () => motes(60, [-100, 0, 1200, 1900], '#ffffff', t, 46880, { sp: 70, vx: -12, sz: 4, a: 0.85, wob: 18 }));
    scr(() => moodDark(300, 1300, 520, 1300, '#06081a', 0.45)); depthFog('#6a7ab0', 0.03); GLOBE.burst(t, G1);
    if (t > EV.hk_go + 0.1) scr(() => screenFill('#5affb0', 0.12 * clamp((t - EV.hk_go - 0.1) / 0.6), 'lighter'));
  };
  DIR.hook = {
    outfit: 'hoodieEKB', light: { side: -1, rim: '#ffc880' }, grade: ['#1a2050', 0.05], hud: t => { strikeII(t); timeline(t); portrait(t); },
    act: () => [[0, 'awe'], [EV.hk_land, 'suspicious'], [EV.hk_miss, 'laugh'], [EV.hk_check, 'smug'], [EV.hk_born, 'talk'], [EV.hk_six, 'proud'], [EV.hk_who, 'sideeye'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - G1) / 0.55);
      return Object.assign(b, { x: lerp(-40, 300, sm(w1)), y: 1700, s: 0.95, walk: w1 < 1 ? t * 9 : 0, look: t < EV.hk_miss ? [0.9, -0.3] : t > EV.hk_who && t < EV.hk_go ? [0.7, -0.8] : t > EV.hk_go ? [0.4, 0.2] : [0.2, -0.5],
        point: t > EV.hk_who && t < EV.hk_go - 0.2, hand: t > EV.hk_go - 0.25 ? [160, -430] : t > EV.hk_born && t < EV.hk_who ? [220, -620] : [150, -300],
        squash: Math.abs(t - EV.hk_miss - 0.05) < 0.12 ? 0.06 : 0, tailUp: t > EV.hk_miss && t < EV.hk_miss + 1, glow: t > EV.hk_go ? 0.25 : 0 }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 640, 980, -0.1], [EV.hk_miss, 560, 990, 0.0], [EV.hk_born, 540, 960, 0.03], [EV.hk_who, 600, 960, 0.06],
      [EV.hk_go, 480, 1040, 0.1], [S1.hook, 450, 1100, 0.22]]
  };
  TRANS_IN.tunnel = { a: 0.1, b: 0.32, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.3, 450, 1150, 1);
    inCircle(450, 1150, 20 + e * 1500, () => { ctx.drawImage(B, 0, 0); }); scr(() => { ctx.save(); ctx.strokeStyle = EKC.gold; ctx.lineWidth = 18 * (1 - e) + 4; ctx.beginPath(); ctx.arc(450, 1150, 20 + e * 1500, 0, 6.283); ctx.stroke(); ctx.restore(); glow(450, 1150, 200 + e * 600, '#b0ffd8', 0.4 * (1 - e)); }); } };
})();
