/* 048 — s4 «Но герб — не про него. Почти через два века пришли немцы и построили колонию.» (1889, Ново-Николаевка)
   Весна в долине Быка: солнце слева сверху, цветущие акации, аисты. «Но герб —» — портрет Карла влетает в кадр, «не про него.» — красный
   крест, Том отбрасывает портрет. «Почти через два века» — календарь 1713 → 1889, плашка «+176 ЛЕТ». «пришли немцы» — справа въезжает
   телега с семьёй колонистов. «построили колонию.» — белёные дома с фронтонами встают из земли один за другим вдоль прямой улицы,
   указатель «НОВО-НИКОЛАЕВКА», плашка «≈1715 ДЕСЯТИН КУПИЛИ», щит-улика 4/7. Переход — ладья проезжает по прямой и сдвигает эпоху. */
(() => {
  const L = AC.ink, s4 = LS('s4');
  EV.cl_card = s4; EV.cl_cross = WT('s4', 'него.'); EV.cl_cal = WT('s4', 'через'); EV.cl_come = WT('s4', 'немцы'); EV.cl_build = WT('s4', 'построили'); EV.cl_land = WT('s4', 'колонию.') + 0.3;
  const HB = i => EV.cl_build + i * 0.14;
  const LEFT = [[520, 0.36, 0], [420, 0.52, 1], [250, 0.74, 2], [-20, 1.05, 3]], RIGHT = [[760, 0.36, 4], [860, 0.52, 5], [1030, 0.74, 6], [1300, 1.05, 7]];

  function sky(t) { vgrad(-600, 1300, ['#5a9ad8', '#a8d0ec', '#f2ecd8'], 1); glow(140, 260, 320, 'rgba(255,248,210,1)', 0.8);
    for (let q = 0; q < 4; q++) { const cx = (q * 380 + t * 10) % 1700 - 300; blob([[cx - 140, 420 + q * 30], [cx - 60, 360 + q * 30], [cx + 70, 372 + q * 30], [cx + 160, 420 + q * 30], [cx + 30, 446 + q * 30]], { wash: '#ffffff', washA: 0.8, line: false }); }
    for (let q = 0; q < 3; q++) { const x = (t * 60 + q * 260) % 1400 - 200, y = 560 + q * 40 + Math.sin(t * 2 + q) * 10, wv = Math.sin(t * 6 + q) * 14; pencil([[x - 40, y + wv], [x, y], [x + 40, y + wv]], { w: 4, col: '#2a2a2a', pass2: false }); ell(x + 6, y, 10, 4, { wash: '#f6f6f2', washA: 1, line: false }); } }
  function hills(t) { blob([[-300, 900], [100, 800], [400, 830], [700, 780], [1000, 810], [1400, 790], [1400, 1000], [-300, 1000]], { wash: '#8ab05a', washA: 1, w: 1.6, col: '#4a6a2a' });
    vines(-100, 400, 880, 0.5, 4890); vines(720, 1250, 870, 0.5, 4891); for (let q = 0; q < 8; q++) poplar(-150 + q * 200, 930, 0.42, t, 4892 + q);
    rect(-300, 960, 1700, 40, { wash: '#6aa0b8', washA: 1, line: false }); for (let q = 0; q < 10; q++) pencil([[-200 + q * 160 + (t * 20) % 160, 975], [-150 + q * 160 + (t * 20) % 160, 975]], { w: 2, col: '#f2f6f8', a: 0.7, pass2: false }); txt('р. Бык', 960, 990, 24, { col: '#2a5a7a' }); }
  function street(t) {
    rect(-400, 1000, 1900, 1000, { wash: '#a8b860', washA: 1, line: false }); const rg = rng(4899); for (let q = 0; q < 90; q++) { const gx = rg() * 1500 - 200, gy = 1010 + Math.pow(rg(), 1.6) * 900, h = 6 + (gy - 1000) * 0.03; pencil([[gx, gy], [gx + 2, gy - h]], { w: 1 + (gy - 1000) * 0.003, col: q % 3 ? '#6a8a2a' : '#8aa83a', pass2: false }); }
    sunflowers(-200, 380, 1100, 0.5, t, 4898); sunflowers(800, 1400, 1100, 0.5, t, 4897);
    poly([[240, 1950], [600, 1010], [680, 1010], [900, 1950]], { wash: '#c8a874', washA: 1, line: false }); pencil([[380, 1950], [625, 1012]], { w: 5, col: '#9a7a4a', a: 0.6, pass2: false }); pencil([[760, 1950], [655, 1012]], { w: 5, col: '#9a7a4a', a: 0.6, pass2: false });
    for (let q = 0; q < 12; q++) { const f = q / 12, y = 1020 + f * f * 900; ell(lerp(630, 560, f) + (q % 2 ? 1 : -1) * lerp(10, 160, f), y, 4 + f * 14, 2 + f * 5, { wash: '#8a6a3a', washA: 0.6, line: false }); }
    const draw = ([x, s, i], fl) => { const k = popK(t, HB(i), 0.4); if (k <= 0) { for (let p = 0; p < 4; p++) pencil([[x + (p - 1.5) * 90 * s, 1000 + s * 600], [x + (p - 1.5) * 90 * s, 1000 + s * 600 - 50 * s]], { w: 4 * s, col: '#6a4a2a', pass2: false }); pencil([[x - 150 * s, 1000 + s * 600], [x + 150 * s, 1000 + s * 600]], { w: 2, col: '#e8e0c8', a: 0.8, pass2: false }); return; }
      const y = 1000 + s * 600; push(x, y, 1); ctx.transform(1, 0, 0, clamp(k, 0, 1.2), 0, 0); germanHouse(0, 0, s, t, { flip: fl, seed: 4900 + i, smoke: i % 3 === 0, trim: ['#3a6a9a', '#4a8a5a', '#8a3a3a'][i % 3], wall: i % 2 ? AC.wall : AC.wallB }); pop();
      if (k > 0.9) { treeA(x + 170 * s * fl, y + 10, s * 0.75, t, 4910 + i, { bloom: 1 }); fence(x - 140 * s * fl - (fl < 0 ? 0 : 0), x + 140 * s, y + 4, s * 0.9, { seed: 4920 + i }); } };
    LEFT.forEach(h => draw(h, 1)); RIGHT.forEach(h => draw(h, -1));
    push(300, 1290, 0.6); pencil([[0, 0], [0, -200]], { w: 10, col: '#5a3a1a', pass2: false }); pencil([[-160, -230], [140, -120]], { w: 6, col: '#5a3a1a', pass2: false }); pencil([[-160, -230], [-160, -110]], { w: 2, col: '#3a2410', pass2: false }); rect(-60, -40, 120, 40, { wash: '#8a8070', washA: 1, w: 2, col: L }); pop();
    push(810, 1040, 0.5); ell(0, -10, 40, 20, { wash: '#f6f6f2', washA: 1, w: 1.6, col: L }); pencil([[-10, -10], [-60, -30]], { w: 3, col: '#d8382a', pass2: false }); pencil([[0, 10], [-4, 40]], { w: 2, col: '#d8382a', pass2: false }); pop();
  }
  function folk(t) {
    const cm = clamp((t - EV.cl_come + 0.6) / 1.4); cart(lerp(1400, 760, sm(cm)), 1600, 0.62, t, { load: ['trunk', 'bundle', 'clock'], hcol: '#7a5a3a', walk: cm < 1 ? t * 7 : 0, roll: -cm * 12, flip: -1 });
    if (cm > 0.2) { human(lerp(1300, 700, sm(cm)), 1640, 0.7, t, { body: '#4a5a3a', skin: '#ecc8a0', hat: 'cap', legs: '#3a3024', armR: 'wave', seed: 4930, face: 'smile', flip: -1, walk: cm < 1 ? t * 8 : undefined }); human(lerp(1420, 830, sm(cm)), 1650, 0.66, t, { body: '#2a3a5a', skin: '#ecc8a0', hat: 'bun', legs: '#7a2a2a', long: 1, armR: 'hold', seed: 4931, face: 'smile', flip: -1, walk: cm < 1 ? t * 8 : undefined }); human(lerp(1360, 760, sm(cm)), 1660, 0.42, t, { body: '#c8583a', skin: '#ecc8a0', legs: '#3a3024', armR: 'up', seed: 4932, face: 'smile', flip: -1 }); }
    const bk = clamp((t - EV.cl_build) / 0.6);
    if (bk > 0) { human(200, 1420, 0.55, t, { body: '#f2ece0', skin: '#ecc8a0', hat: 'cap', legs: '#3a3024', armR: 'up', prop: 'axe', seed: 4933, face: 'calm' }); human(980, 1420, 0.55, t, { body: '#5a6a3a', skin: '#ecc8a0', hat: 'straw', legs: '#3a3024', armR: 'hold', prop: 'stick', seed: 4934, face: 'smile', flip: -1 });
      human(560, 1230, 0.36, t, { body: '#8a3a3a', skin: '#ecc8a0', hat: 'bun', legs: '#3a3024', long: 1, armR: 'wave', seed: 4935, face: 'smile' }); human(700, 1220, 0.34, t, { body: '#3a5a8a', skin: '#ecc8a0', hat: 'cap', legs: '#3a3024', armR: 'hold', seed: 4936, face: 'calm', flip: -1 }); }
    push(470, 1580, 0.5); for (let q = 0; q < 3; q++) { const gx = q * 60 + Math.sin(t * 2 + q) * 6; ell(gx, -24, 26, 18, { wash: '#fbf7ee', washA: 1, w: 1.4, col: L }); pencil([[gx + 20, -34], [gx + 34, -64]], { w: 8, col: '#fbf7ee', pass2: false }); ell(gx + 36, -66, 9, 7, { wash: '#fbf7ee', washA: 1, w: 1, col: L }); pencil([[gx + 44, -66], [gx + 54, -64]], { w: 3, col: '#f0a020', pass2: false }); } pop();
    push(1010, 1340, 0.45); blob([[-90, -60], [-70, -120], [70, -120], [90, -60], [70, -30], [-70, -30]], { wash: '#8a5a3a', washA: 1, w: 1.8, col: L }); ell(100, -110, 30, 24, { wash: '#8a5a3a', washA: 1, w: 1.6, col: L }); for (let l = 0; l < 4; l++) pencil([[-60 + l * 40, -34], [-60 + l * 40, 0]], { w: 5, col: L, pass2: false }); blob([[-40, -100], [0, -110], [20, -80], [-20, -70]], { wash: '#f6f0e2', washA: 1, line: false }); pop();
  }
  function portrait(t) { const k = popK(t, EV.cl_card, 0.35); if (k <= 0) return; const off = clamp((t - EV.cl_cross - 0.45) / 0.6), x = 280 - off * off * 900, rot = -0.08 - off * 3;
    push(x, 1080 - off * 300, clamp(k, 0, 1.2), rot); rect(-110, -140, 220, 260, { wash: '#c8a040', washA: 1, w: 3, col: L }); rect(-90, -120, 180, 220, { wash: '#2a3a5a', washA: 1, w: 2, col: L });
    ell(0, -40, 46, 56, { wash: '#ecc8a0', washA: 1, w: 2, col: L }); poly([[-80, 100], [-60, 20], [60, 20], [80, 100]], { wash: AC.swe, washA: 1, w: 2, col: L }); ell(-16, -46, 5, 5, { wash: L, washA: 1, line: false }); ell(16, -46, 5, 5, { wash: L, washA: 1, line: false });
    txt('КАРЛ XII', 0, 124, 30, { font: 'Osw', col: AC.ink }); const c = clamp((t - EV.cl_cross) / 0.25); if (c > 0) { pencil([[-100, -130], [-100 + 200 * c, -130 + 240 * c]], { w: 14, col: '#d2281e', pass2: false }); if (c > 0.5) pencil([[100, -130], [100 - 200 * (c - 0.5) * 2, -130 + 240 * (c - 0.5) * 2]], { w: 14, col: '#d2281e', pass2: false }); } pop(); }

  WORLD.colony = (t, u, cat) => {
    lay(40, () => sky(t));
    lay(12, () => hills(t));
    lay(1.6, () => street(t));
    lay(1.3, () => folk(t));
    lay(2.4, () => rays(140, 260, 1.0, 0.5, 1700, 'rgba(255,250,220,1)', 0.08, 6, t));
    lay(1, () => { castShadow(400, 1730, 110, 300, 0.9, 0.28, '#3a2a14'); cat(); });
    lay(1.2, () => motes(30, [0, 500, 1080, 1700], '#fffaf0', t, 4937, { sp: 6, vx: 10, sz: 5, a: 0.6, wob: 30 }));
    lay(0.75, () => { fence(-100, 260, 1940, 1.3, { seed: 4938 }); fence(900, 1200, 1940, 1.3, { seed: 4939 }); push(1000, 1960, 1); for (let q = 0; q < 5; q++) ell(-60 + q * 40, -30, 22, 22, { wash: ['#e8382a', '#f0c040', '#e8382a', '#f6f0e0', '#f0c040'][q], washA: 1, w: 1.4, col: L }); pop();
      push(-40, 600, 1); for (let q = 0; q < 6; q++) blob([[q * 50, q * 40], [q * 50 + 80, q * 40 - 30], [q * 50 + 120, q * 40 + 10], [q * 50 + 40, q * 40 + 40]], { wash: q % 2 ? '#6a9a3a' : AC.green, washA: 1, w: 1.4, col: AC.greenD }); for (let q = 0; q < 10; q++) ell(30 + q * 28, 40 + (q % 3) * 50, 8, 11, { wash: '#fbf7ee', washA: 1, w: 1, col: '#a8a090' }); pop(); });
    scr(() => { portrait(t);
      const ck = popK(t, EV.cl_cal - 0.15, 0.35) * clamp((EV.cl_build + 0.3 - t) / 0.3); if (ck > 0) { MAPFLY.calendar(760, 840, '1889', ck, '1713', clamp((t - EV.cl_cal) / 0.5), { sub: 'КОЛОНИЯ', s: 0.95 }); MAPFLY.badge(730, 1030, { icon: 'swap', num: '+176 ЛЕТ', k: popK(t, EV.cl_cal + 0.4, 0.35), s: 0.8 }); }
      MAPFLY.badge(330, 820, { icon: 'house', num: '≈1715', sub: 'ДЕСЯТИН КУПИЛИ КОЛОНИСТЫ', k: popK(t, EV.cl_land, 0.4), s: 0.85 });
      const sk = popK(t, EV.cl_build + 0.2, 0.4); if (sk > 0) { push(540, 1150, clamp(sk, 0, 1.2)); pencil([[0, 0], [0, -70]], { w: 6, col: '#4a2a10', pass2: false }); rect(-140, -120, 280, 56, { wash: '#f6f0e0', washA: 1, w: 2.4, col: L }); txt('НОВО-НИКОЛАЕВКА', 0, -92, 28, { font: 'Osw', col: AC.ink }); pop(); }
      shieldCheck(t, EV.cl_land + 0.25, 820, 880, 4, [['УЛИКА 4/7', AC.otto, 34], ['НЕМЦЫ, 1889', AC.ink, 30]], { s: 0.42 }); });
  };
  DIR.colony = {
    outfit: 'kolonist', light: { side: -1, rim: '#fff2c8' }, grade: ['#3a5a2a', 0.05],
    act: () => [[S0.colony, 'smug'], [EV.cl_cross, 'annoyed'], [EV.cl_cal, 'talk'], [EV.cl_come, 'grin'], [EV.cl_build, 'awe']],
    pose: (t, u, b) => Object.assign(b, { x: 400, y: 1730, s: 0.86, look: t < EV.cl_come ? [-0.5, -0.4] : [0.6, -0.2], point: t > EV.cl_come, hand: t < EV.cl_cross + 0.5 && t > EV.cl_card ? [-160, -420] : [240, -330] }),
    cam: () => [[S0.colony, 540, 940, 0], [EV.cl_build, 540, 960, 0.03], [S1.colony, 540, 980, 0.06]]
  };
  TRANS_IN.colony = { a: 0.08, b: 0.38, fx(k, t, A, B) {                    // ладья едет по прямой и «сдвигает» старую эпоху
    scr(() => { const e = sm(k), x = lerp(-260, 1340, e); ctx.drawImage(B, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, 1200, 1920); ctx.clip(); ctx.drawImage(A, (x + 260) * 0.15, 0); ctx.restore();
      for (let q = 0; q < 8; q++) { ctx.fillStyle = q % 2 ? AC.blk : AC.gold; ctx.globalAlpha = 0.7; ctx.fillRect(x - 40, q * 240, 40, 240); } ctx.globalAlpha = 1; piece('rook', x - 60, 1500, 4.2, AC.gold); }); } };
})();
