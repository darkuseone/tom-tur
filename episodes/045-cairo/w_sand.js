/* 045 — сцена `sand` (≈ 1400 г. до н. э., Стела сна). Знойный полдень, солнце почти в зените справа, марево.
   Сфинкс засыпан песком: на «песок» ветер несёт струи песка и уровень растёт, на «шею» — песок по шею (красная пунктирная отметка),
   Тома засыпает по колено. Принц Тутмос спит в тени головы на циновке (рядом колесница, кони, борзые-тесем, носитель опахала).
   «Принц» — он просыпается и встаёт; «откапывает» — рабочие с корзинами и мотыгами, Том тоже машет мотыгой, песок уходит, видны грудь и лапы.
   «пишет» — между лапами поднимается гранитная стела сна (крылатый диск, два сфинкса, столбцы иероглифов), резчик с долотом.
   «фараоном» — Том опускает принцу на голову двойную корону, табличка «ТУТМОС IV · ≈1401 до н. э.». */
(() => {
  const L = CAC.ink, SX = 1030, SY = 1568, SS = 2.2;
  EV.sd_sand = wtk('s2', 'песок'); EV.sd_neck = wtk('s2', 'шею.'); EV.sd_prince = wtk('s2', 'Принц'); EV.sd_dig = wtk('s2', 'откапывает');
  EV.sd_write = wtk('s2', 'пишет,'); EV.sd_phar = wtk('s2', 'фараоном.');
  const lvl = t => t < EV.sd_dig ? lerp(0.3, 0.68, sm(clamp((t - EV.sd_sand + 0.2) / (EV.sd_neck - EV.sd_sand + 0.4)))) : lerp(0.68, 0.1, sm(clamp((t - EV.sd_dig) / (EV.sd_write - EV.sd_dig + 0.2))));
  const wind = t => clamp((t - EV.sd_sand + 0.3) / 0.3) * (1 - clamp((t - EV.sd_neck - 0.2) / 0.4));
  const up = t => sm(clamp((t - EV.sd_prince - 0.1) / 0.35)), PX = 800, PY = 1770;

  function sky(t) { vgrad(-300, 1300, ['#1f5aa8', '#5a9ad0', '#b8d8e8', '#f0e4c0'], 1);
    glow(1000, 600, 380, 'rgba(255,250,230,1)', 0.35); ell(1000, 600, 54, 54, { wash: '#fffdf0', washA: 1, line: false }); glow(1000, 600, 120, 'rgba(255,255,245,1)', 0.45);
    for (let q = 0; q < 3; q++) { const bx = ((q * 420 + t * 30) % 1500) - 200, by = 500 + q * 90; pencil([[bx - 22, by - 8], [bx, by], [bx + 22, by - 8]], { w: 4, col: '#3a2a20', pass2: false }); }
    for (let q = 0; q < 8; q++) { const y = 1050 + q * 14; ctx.save(); ctx.globalAlpha = 0.12; pencil([[-300, y + Math.sin(t * 4 + q) * 4], [1400, y + Math.sin(t * 4 + q + 2) * 4]], { w: 6, col: '#fff6dc', pass2: false, gap: false }); ctx.restore(); } }
  function far(t) {                                                          // пирамиды в облицовке, дюны, караван на горизонте
    const d = blob([[-500, 1170], [-200, 1120], [200, 1150], [600, 1110], [1000, 1140], [1600, 1110], [1600, 1300], [-500, 1300]], { wash: '#e8c48a', washA: 1, w: 1.8, col: L }); shadeG(d.path, 0, 1110, 0, 1300, '#b08850', 0.35);
    pyramidCA(160, 1150, 460, 310, t, { side: -1, lit: '#f8eed4', dk: '#c8b08a', rows: 0, blocks: false }); pyramidCA(-160, 1160, 520, 350, t, { side: -1, lit: '#f6ecd0', dk: '#c0a880', rows: 0, blocks: false });
    for (let q = 0; q < 5; q++) { const x = ((1300 - t * 14 + q * 46) % 1700) - 300; camelCA(x, 1146, 0.16, t, { walk: 1, flip: -1, saddle: q % 2 === 0, cloth: '#8a3a2a' }); }
    for (let q = 0; q < 4; q++) palmCA(1060 + q * 90, 1150, 0.3, t, { bend: 0.1 }); }
  function sphinx(t) {                                                        // Сфинкс + песок (уровень меняется), отметка «по шею»
    sphinxSide(SX, SY, SS, t, { sand: lvl(t), nose: 1, col: '#c09060', colD: '#6a4428', sandCol: '#f6d898' });
    if (t > EV.sd_neck - 0.1 && t < EV.sd_dig + 0.3) { const k = popK(t, EV.sd_neck - 0.1, 0.3), y = SY - 0.68 * 270 * SS + 20; ctx.save(); ctx.setLineDash([18, 12]); pencil([[160, y], [900, y]], { w: 6, col: '#e8302a', pass2: false, gap: false }); ctx.restore();
      push(860, y - 50, k * 0.9, 0.03); rect(-100, -32, 200, 64, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: '#e8302a' }); txt('ПО ШЕЮ', 0, 4, 38, { col: '#ff9a8a', font: 'Osw' }); pop(); }
    if (t > EV.sd_dig) for (let q = 0; q < 6; q++) { const r = rng(45800 + q), u = ((t - EV.sd_dig) * 0.8 + r()) % 1, x = 700 + q * 70, y = SY - 300 + Math.sin(u * Math.PI) * -80; human(x + u * 120, y + 120 * u, 0.45, t, { body: '#9a5a34', legs: '#f2ece0', skin: '#9a5a34', armL: 'up', armR: 'up', seed: 80 + q, face: 'angry', walk: t * 6 + q });
      blob([[x + u * 120 - 26, y + 120 * u - 150], [x + u * 120 + 26, y + 120 * u - 150], [x + u * 120 + 20, y + 120 * u - 128], [x + u * 120 - 20, y + 120 * u - 128]], { wash: '#c89a4a', washA: 1, w: 1.4, col: L }); } }
  function stele(t) {                                                         // гранитная стела сна между лапами
    if (t < EV.sd_write - 0.1) return; const k = sm(clamp((t - EV.sd_write + 0.1) / 0.45)), x = 470, y = 1620, h = 300 * k;
    ctx.save(); ctx.beginPath(); ctx.rect(x - 200, y - 400, 400, 400); ctx.clip();
    const s = blob([[x - 90, y], [x - 92, y - h + 40], [x - 60, y - h], [x + 60, y - h], [x + 92, y - h + 40], [x + 90, y]], { wash: '#7a6266', washA: 1, w: 2.4, col: L }); shadeG(s.path, x - 90, 0, x + 90, 0, '#2a1a1e', 0.4);
    const yt = y - h; blob([[x - 50, yt + 36], [x, yt + 20], [x + 50, yt + 36], [x, yt + 44]], { wash: CAC.gold, washA: 1, w: 1.4, col: L }); ell(x, yt + 34, 10, 10, { wash: '#e8402a', washA: 1, w: 1.2, col: L });
    for (const sx of [-1, 1]) { push(x + sx * 40, yt + 96, 0.12, 0, -sx); sphinxSide(0, 0, 1, t, { nose: 1 }); pop(); }
    for (let c = 0; c < 7; c++) for (let r = 0; r < 5; r++) { const hx = x - 70 + c * 23, hy = yt + 120 + r * 30; if (hy > y - 10) continue; const kind = (c * 5 + r) % 4;
      if (kind === 0) ell(hx, hy, 6, 6, { col: '#e8d8d0', w: 2 }); else if (kind === 1) pencil([[hx - 7, hy], [hx + 7, hy]], { w: 2.4, col: '#e8d8d0', pass2: false }); else if (kind === 2) pencil([[hx - 6, hy + 6], [hx, hy - 6], [hx + 6, hy + 6]], { w: 2, col: '#e8d8d0', pass2: false }); else pencil([[hx - 6, hy - 4], [hx + 4, hy - 4], [hx + 6, hy + 6]], { w: 2, col: '#e8d8d0', pass2: false }); }
    ctx.restore(); if (k > 0.3) for (let q = 0; q < 8; q++) { const r = rng(45810 + q), a = -3 + r() * 2.8, d = (k - 0.3) * 200 * r(); ell(x + Math.cos(a) * d, y - 6 + Math.sin(a) * d * 0.4, 5, 4, { wash: CAC.sandL, washA: 1 - k, line: false }); }
    human(x + 120, 1600, 0.46, t, { body: '#f2ece0', skin: '#9a5a34', armR: 'swing', prop: 'axe', seed: 91, face: 'calm', flip: -1, hat: 'scarf', hatCol: '#f6f0e0' }); }
  function chariots(t) {                                                      // колесница, кони, возница — дальше, в тени пальм
    chariotCA(1010, 1600, 0.62, t, { flip: -1 }); horseCA(1150, 1590, 0.62, t, { col: '#f0e8e0', graze: true, plume: '#e8402a', blanket: '#1f4aa8' }); horseCA(1210, 1610, 0.62, t, { col: '#7a4a24', plume: '#e6b23a', blanket: '#b8302a' });
    human(900, 1620, 0.56, t, { body: '#f2ece0', skin: '#9a5a34', armL: 'hold', seed: 93, face: 'calm', hat: 'scarf', hatCol: '#e8dcc0', flip: -1 }); }
  function camp(t) {                                                          // принц на циновке, борзые, носитель опахала
    tesem(600, 1800, 0.9, t, { flip: 1 }); tesem(1000, 1800, 0.85, t, { col: '#a8723a', flip: -1, run: t > EV.sd_prince });
    rect(PX - 170, PY - 10, 340, 28, { wash: '#c8a050', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 9; q++) pencil([[PX - 126 + q * 30, PY - 10], [PX - 126 + q * 30, PY + 14]], { w: 1.4, col: '#8a6a2a', pass2: false });
    const u = up(t); if (u < 0.5) { push(PX - 30, PY - 36, 1, -1.5 + u * 0.6); human(0, 0, 0.8, t, { body: '#f6f0e0', bodyD: '#c8b898', legs: '#f6f0e0', skin: '#a8683e', hair: '#1a1410', face: 'calm', seed: 95, armL: 'down', armR: 'down', hat: 'scarf', hatCol: '#1f4aa8' }); pop();
      if (t < EV.sd_prince) txt('z z z', PX + 130 + Math.sin(t * 2) * 6, PY - 110 - (t * 30) % 30, 30, { col: '#3a2a20', font: 'Osw', a: 0.7 }); }
    else human(PX, PY, 0.8, t, { body: '#f6f0e0', bodyD: '#c8b898', legs: '#f6f0e0', skin: '#a8683e', hair: '#1a1410', face: t > EV.sd_phar ? 'grin' : 'shock', seed: 95, armL: t > EV.sd_write ? 'up' : 'down', armR: 'point', look: 0.6, hat: t > EV.sd_phar + 0.3 ? null : 'scarf', hatCol: '#1f4aa8', long: 1, belt: CAC.gold });
    human(PX + 190, PY - 20, 0.78, t, { body: '#f2ece0', skin: '#9a5a34', armL: 'up', armR: 'up', seed: 97, face: 'calm', flip: -1 }); const fs = Math.sin(t * 3) * 0.15; push(PX + 160, PY - 300, 1.2, 0.4 + fs);
    pencil([[0, 60], [0, -100]], { w: 4, col: CAC.woodD, pass2: false }); for (let q = 0; q < 7; q++) blob([[0, -100], [-50 + q * 16, -170], [-40 + q * 16, -176]], { wash: q % 2 ? '#f6f0e0' : '#e8dcc8', washA: 1, w: 1.2, col: L }); pop(); }
  function crown(t) {                                                         // двойная корона: Том опускает её на голову принца
    if (t < EV.sd_phar - 0.4) return; const k = sm(clamp((t - EV.sd_phar + 0.4) / 0.6)), x = lerp(360, PX + 4, k), y = lerp(1320, PY - 248, k) - Math.sin(k * Math.PI) * 260;
    if (k >= 1) glow(x, y - 70, 120, 'rgba(255,220,120,1)', 0.25 * (1 - clamp((t - EV.sd_phar - 0.2) / 0.6)));
    pschent(x, y, 1.1, { rot: (1 - k) * 0.4 }); }
  function ground(t) {                                                        // песок с рябью, следы колёс, корзины, мотыги, кувшины, лук и колчан
    const g = rect(-400, 1600, 1900, 600, { wash: '#ecc890', washA: 1, line: false }); shadeG(g.path, 0, 1600, 0, 2100, '#b08850', 0.5);
    for (let q = 0; q < 16; q++) { const y = 1660 + q * 26; pencil(Array.from({ length: 12 }, (_, i) => [-300 + i * 150, y + Math.sin(i * 1.3 + q) * 8]), { w: 2, col: '#c89a5a', a: 0.45, pass2: false }); }
    for (const [x0, x1] of [[860, 1300]]) for (const dy of [0, 26]) pencil([[x0, 1700 + dy], [x1, 1680 + dy]], { w: 4, col: '#b8905a', a: 0.6, pass2: false });
    for (const [x, y] of [[200, 1880], [260, 1900], [960, 1860]]) blob([[x - 34, y], [x - 40, y - 46], [x + 40, y - 46], [x + 34, y]], { wash: '#c89a4a', washA: 1, w: 1.8, col: L });
    for (const [x, y] of [[100, 1840], [1060, 1900]]) blob([[x - 22, y], [x - 30, y - 44], [x - 14, y - 70], [x + 14, y - 70], [x + 30, y - 44], [x + 22, y]], { wash: '#b0603a', washA: 1, w: 1.8, col: L });
    rect(560, 1840, 300, 70, { wash: '#d84a2a', washA: 1, w: 1.8, col: L }); for (let q = 0; q < 6; q++) pencil([[560 + q * 50, 1840], [560 + q * 50, 1910]], { w: 3, col: CAC.gold, pass2: false });
    for (const [x, c] of [[600, '#c88a3a'], [650, '#7a3a5a'], [700, '#7a3a5a']]) ell(x, 1860, 18, 12, { wash: c, washA: 1, w: 1.4, col: L });
    blob([[760, 1880], [752, 1840], [770, 1810], [790, 1840], [782, 1880]], { wash: '#b0603a', washA: 1, w: 1.6, col: L }); ell(820, 1870, 30, 12, { wash: '#e8c070', washA: 1, w: 1.4, col: L });
    push(880, 1870, 1, 0.3); pencil([[0, 0], [0, -120]], { w: 6, col: CAC.woodD, pass2: false }); blob([[-4, -120], [40, -110], [40, -90], [0, -100]], { wash: '#8a5a2a', washA: 1, w: 1.6, col: L }); pop();
    push(1180, 1880, 1, -0.2); pencil(spline([[0, 0], [-20, -60], [0, -130]], false, 6), { w: 5, col: '#5a3a1a', pass2: false }); pencil([[0, 0], [0, -130]], { w: 1.2, col: L, pass2: false }); rect(20, -110, 26, 90, { wash: '#8a3a2a', washA: 1, w: 1.6, col: L }); pop(); }
  function tomDune(t) {                                                       // песок наметает Тому по колено
    const k = wind(t) > 0 ? clamp((t - EV.sd_sand) / 0.8) * (1 - clamp((t - EV.sd_dig) / 0.5)) : 0; if (k <= 0) return;
    blob([[40, 1730], [110, 1720 - 90 * k], [200, 1712 - 110 * k], [290, 1720 - 80 * k], [360, 1730]], { wash: '#f0cf98', washA: 1, w: 2, col: L }); }
  function hoe(t) {                                                           // мотыга у Тома: копает на «откапывает», песок летит
    if (t < EV.sd_dig - 0.1 || t > EV.sd_phar - 0.4) return; const sw = Math.sin((t - EV.sd_dig) * 12);
    push(345, 1480, 1, -0.5 + sw * 0.4); pencil([[0, 0], [0, 230]], { w: 8, col: CAC.wood, pass2: false }); blob([[-6, 230], [60, 220], [60, 240], [-6, 250]], { wash: '#8a5a2a', washA: 1, w: 1.6, col: L }); pop();
    if (sw > 0.6) for (let q = 0; q < 8; q++) { const r = rng(hsh(FRAME, 45820 + q)); ell(420 + r() * 140, 1690 - r() * 180, 5, 4, { wash: CAC.sandL, washA: 1, line: false }); } }
  function hud(t) {
    if (t > EV.sd_write + 0.2) { const k = popK(t, EV.sd_write + 0.2, 0.3); push(470, 1220, k * 0.9, -0.03); rect(-150, -34, 300, 68, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: CAC.gold }); txt('СТЕЛА СНА', 0, 4, 40, { col: CAC.goldL, font: 'Osw' }); pop(); }
    if (t > EV.sd_phar + 0.15) { const k = popK(t, EV.sd_phar + 0.15, 0.3); push(760, 1180, k * 0.92, 0.03); rect(-210, -60, 420, 120, { wash: 'rgba(16,10,8,0.92)', washA: 0.94, w: 3, col: CAC.gold });
      txt('ТУТМОС IV', 0, -16, 48, { col: CAC.paper, font: 'Osw' }); txt('ПРИНЦ → ФАРАОН', 0, 32, 28, { col: CAC.goldL, font: 'Osw' }); pop(); } }
  function front(t) {                                                         // передний план: гребень дюны с сухой травой
    const d = blob([[-300, 1900], [-100, 1820], [200, 1860], [300, 2000], [-300, 2000]], { wash: '#c89a5a', washA: 1, w: 2.4, col: '#000' }); shadeG(d.path, 0, 1820, 0, 2000, '#6a4220', 0.6);
    for (let q = 0; q < 9; q++) { const x = -200 + q * 40, sw = Math.sin(t * 3 + q) * 8; pencil([[x, 1860], [x + sw - 10, 1760 - (q % 3) * 20]], { w: 3, col: '#7a6a30', pass2: false }); }
    const e = blob([[900, 1960], [1100, 1880], [1400, 1900], [1400, 2000], [900, 2000]], { wash: '#b0844a', washA: 1, w: 2.4, col: '#000' }); shadeG(e.path, 0, 1880, 0, 2000, '#5a3418', 0.6); }

  WORLD.sand = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(3.4, () => sphinx(t)); lay(3.2, () => stele(t)); lay(2.2, () => chariots(t)); lay(1.6, () => ground(t)); lay(1.25, () => camp(t));
    lay(1, () => { cat(); castShadow(200, 1720, 110, 120, -0.3, 0.3, '#5a3a14'); tomDune(t); hoe(t); }); lay(1.25, () => crown(t)); lay(0.6, () => front(t));
    const w = wind(t); if (w > 0) lay(2.2, () => { for (let q = 0; q < 60; q++) { const r = rng(45830 + q), y = 900 + r() * 900, x = ((r() * 1600 + t * (900 + r() * 500)) % 1700) - 300; pencil([[x, y], [x + 80 + r() * 80, y + 6]], { w: 2 + r() * 3, col: '#f6dca0', a: 0.6 * w, pass2: false, gap: false }); } });
    lay(2.6, () => motes(26, [-100, 800, 1200, 1700], '#fff6d8', t, 45840, { sp: 8, vx: 20, sz: 3, a: 0.45, wob: 8 }));
    lay(30, () => rays(1000, 600, 2.0, 0.9, 1500, 'rgba(255,250,220,1)', 0.06, 6, t));
    scr(() => moodDark(560, 1150, 620, 1400, '#3a2410', 0.3)); depthFog('#fff0d0', 0.04);
  };
  DIR.sand = {
    outfit: 'kemet', light: { side: 1, rim: '#fff0c0' }, grade: ['#3a2a08', 0.03], hud,
    act: () => [[S0.sand, 'smug'], [EV.sd_sand, 'shock'], [EV.sd_neck, 'sideeye'], [EV.sd_dig, 'grin'], [EV.sd_write, 'awe'], [EV.sd_phar, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 200, y: 1720, s: 0.95, look: t > EV.sd_prince ? [0.7, -0.2] : [0.5, -0.6],
      hand: t > EV.sd_dig - 0.1 && t < EV.sd_phar - 0.4 ? [150, -260 + Math.sin((t - EV.sd_dig) * 12) * 40] : t > EV.sd_phar - 0.4 ? [190, -420] : [150, -300],
      squash: wind(t) > 0.5 ? 0.04 : 0, point: t > EV.sd_neck && t < EV.sd_dig - 0.1 }),
    cam: () => [[S0.sand, 520, 1080, -0.06], [EV.sd_neck, 480, 1040, 0.06], [EV.sd_dig, 560, 1200, -0.04], [EV.sd_write, 520, 1250, 0.04], [EV.sd_phar, 640, 1270, 0.06], [S1.sand, 650, 1280, 0.1]]
  };
  TRANS_IN.sand = { a: 0.0, b: 0.42, fx(k, t, A, B) { const e = sm(k);              // прошлая эпоха тонет в песке — сверху открывается 1400 г. до н. э.
    scr(() => { ctx.drawImage(B, 0, 0); const off = e * H; ctx.save(); ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, off + Math.sin(x * 0.015 + t * 5) * 30); ctx.lineTo(W, H); ctx.closePath(); ctx.clip();
      ctx.drawImage(A, 0, off * 0.6); ctx.fillStyle = 'rgba(230,190,120,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
      ctx.fillStyle = '#f0cf98'; ctx.beginPath(); ctx.moveTo(0, off + 50); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, off + Math.sin(x * 0.015 + t * 5) * 30); ctx.lineTo(W, off + 50); ctx.closePath(); ctx.fill();
      for (let q = 0; q < 120; q++) { const r = rng(45850 + q); ctx.fillStyle = r() > 0.5 ? '#fff0c8' : '#b8864a'; ctx.fillRect(r() * W, off - 40 + r() * 60, 4, 4); } }); } };
})();
