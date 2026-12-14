/* 047 — 1968, «Эребуни — Ереван 2750». Тёплый вечер, низкое солнце справа (главный свет, золотые блики на воде),
   на горизонте Арарат (якорь), за парком — розовые туфовые дома с арками, тополя и каштаны. Через площадь натянут
   транспарант, на «две тысячи семьсот пятьдесят» он разворачивается «2750». В середине — длинный бассейн:
   на «И ровно столько» струи включаются волной слева направо, счётчик бежит до 2750, на «фонтанов!» все бьют высоко
   и окатывают Тома (советский костюм) — он хохочет. Праздник: дети с шарами, мороженщица, музыкант с дудуком,
   старики играют в нарды, пары, фотограф. Каменный «ЧЕК № 6: 2750 ЛЕТ = 2750 ФОНТАНЧИКОВ». */
(() => {
  const L = YC.ink, SUN = [930, 720], NJ = 110;
  EV.fn_68 = WT('s9', 'шестьдесят'); EV.fn_2750 = WT('s9', 'две'); EV.fn_same = WT('s9', 'ровно'); EV.fn_all = WT('s9', 'фонтанов');
  const on = (t, i) => clamp((t - EV.fn_same - 0.05 - i / NJ * (EV.fn_all - EV.fn_same - 0.2)) / 0.15), big = t => sm(clamp((t - EV.fn_all) / 0.35));

  function sky(t) { vgrad(-300, 1100, ['#4a6aa8', '#a88aa8', '#f0a888', '#f8d098'], 1); glow(SUN[0], SUN[1], 300, '#ffe0a0', 0.55); ell(SUN[0], SUN[1], 60, 60, { wash: '#fff2c8', washA: 1, line: false });
    for (let i = 0; i < 4; i++) { const r = rng(5700 + i), x = ((r() * 1300 + t * 9) % 1500) - 200, y = 330 + i * 80; blob([[x, y], [x + 200, y - 24], [x + 440, y], [x + 340, y + 30], [x + 60, y + 30]], { wash: i % 2 ? '#f8b8a0' : '#d898b0', washA: 0.55, line: false }); } }
  function town(t) {                                                         // туфовые дома с арками, окна загораются
    for (let i = 0; i < 6; i++) { const x = -120 + i * 230, h = 260 + (i % 3) * 50; rect(x, 1180 - h, 210, h, { wash: [YC.tuff, YC.tuffO, '#c87a72'][i % 3], washA: 1, w: 1.8, col: L });
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const wx = x + 18 + c * 48, wy = 1180 - h + 30 + r * 70; poly([[wx, wy + 44], [wx, wy + 12], [wx + 15, wy], [wx + 30, wy + 12], [wx + 30, wy + 44]], { wash: hsh(i, r, c) % 3 ? '#ffd890' : '#5a2a22', washA: 1, w: 1, col: L }); }
      for (let c = 0; c < 4; c++) poly([[x + 12 + c * 50, 1180], [x + 12 + c * 50, 1130], [x + 34 + c * 50, 1108], [x + 56 + c * 50, 1130], [x + 56 + c * 50, 1180]], { wash: lerpC(YC.tuffD, '#000000', 0.2), washA: 1, w: 1.2, col: L });
      rect(x - 6, 1180 - h - 14, 222, 16, { wash: YC.tuffD, washA: 1, w: 1.4, col: L }); } }
  function trees(t) { for (let i = 0; i < 9; i++) { const x = -40 + i * 145, h = 160 + (i % 3) * 40; pencil([[x, 1240], [x, 1240 - h * 0.5]], { w: 6, col: '#4a2a14', pass2: false });
      if (i % 2) ell(x, 1240 - h, 30, h * 0.55, { wash: '#4a7a3a', washA: 1, w: 1.4, col: YC.greenD }); else blob([[x - 70, 1240 - h * 0.6], [x - 30, 1240 - h * 1.1], [x + 40, 1240 - h * 1.05], [x + 70, 1240 - h * 0.6], [x, 1240 - h * 0.4]], { wash: '#5a8a3a', washA: 1, w: 1.4, col: YC.greenD }); } }
  function banner(t) { const k = sm(clamp((t - EV.fn_2750) / 0.5));
    for (const x of [120, 960]) { pencil([[x, 1300], [x, 1010]], { w: 7, col: '#5a3a1e', pass2: false }); ell(x, 1006, 10, 10, { wash: YC.bronzeL, washA: 1, w: 1.4, col: L }); }
    const w = 840 * k; if (w > 4) { rect(540 - w / 2, 1040, w, 120, { wash: '#c8281e', washA: 1, w: 3, col: L }); if (k > 0.6) { txt('ЭРЕБУНИ — ЕРЕВАН', 540, 1072, 34, { col: '#ffe8b0', font: 'Osw', a: clamp((k - 0.6) * 3) }); txt('2750', 540, 1126, 64, { col: '#fff6e0', font: 'Osw', a: clamp((k - 0.6) * 3) }); } }
    for (let i = 0; i < 12; i++) { const r = rng(5710 + i), x = 80 + r() * 920, y = 820 - ((t - S0.fountains) * (40 + r() * 40) + r() * 300) % 500; pencil([[x, y + 30], [x + Math.sin(t * 2 + i) * 8, y + 90]], { w: 1.4, col: L, pass2: false }); ell(x, y, 22, 28, { wash: ['#e83a3a', '#ffd040', '#3a8ae0', '#f2f2f2'][i % 4], washA: 1, w: 1.4, col: L }); } }
  function crowd2(t) {                                                       // праздник за бассейном
    const C = ['#e85a4a', '#3a8ae0', '#f2ece0', '#2aa870', '#e8b030', '#8a5ac0', '#2a2a3a', '#d86a9a'];
    for (let i = 0; i < 8; i++) { const r = rng(5720 + i), x = 40 + i * 135 + r() * 20; human(x, 1330, 0.42, t, { body: C[i], skin: i % 3 ? '#e2b48e' : '#c89878', hat: ['cap', 'scarf', 'none', 'cap', 'scarf', 'none', 'cap', 'scarf'][i], legs: '#3a3a4a', armL: big(t) > 0.2 ? 'up' : 'down', armR: i % 2 ? 'wave' : 'hold', seed: 5730 + i, face: big(t) > 0.2 ? 'grin' : 'smile', long: i % 3 === 1, flip: i % 2 ? -1 : 1 }); }
    push(820, 1330, 0.7); rect(-60, -120, 120, 90, { wash: '#f2ece0', washA: 1, w: 2, col: L }); txt('МОРОЖЕНОЕ', 0, -76, 18, { col: '#c8281e', font: 'Osw' }); for (const wx of [-40, 40]) ell(wx, -20, 18, 18, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); pop(); }
  function pool(t) { const b = big(t);
    poly([[-200, 1400], [1300, 1400], [1300, 1520], [-200, 1520]], { wash: '#c8a080', washA: 1, w: 2.4, col: L }); poly([[-180, 1412], [1280, 1412], [1280, 1500], [-180, 1500]], { wash: '#4a8ab0', washA: 1, w: 2, col: L });
    for (let i = 0; i < 10; i++) { const x = ((i * 140 + t * 30) % 1500) - 150; pencil([[x, 1440 + (i % 3) * 18], [x + 60, 1440 + (i % 3) * 18]], { w: 2, col: '#e8f4ff', a: 0.6, pass2: false }); }
    lightPool(SUN[0] - 120, 1460, 300, 40, 'rgba(255,230,160,0.7)', 0.8);
    for (let i = 0; i < NJ; i++) { const o = on(t, i); if (o <= 0) continue; const x = -150 + i * (1400 / NJ), h = (60 + 40 * Math.sin(t * 9 + i)) * o * (1 + b * 2.6), sp = 10 + b * 20;
      pencil([[x, 1440], [x + sp * 0.3, 1440 - h], [x + sp, 1440 - h * 0.6]], { w: 2.4, col: '#e8f6ff', a: 0.85, pass2: false, gap: false }); if (i % 4 === 0) ell(x + sp, 1440 - h * 0.6, 4, 4, { wash: '#ffffff', washA: 0.9, line: false }); }
    if (b > 0) for (let i = 0; i < 30; i++) { const r = rng(hsh(FRAME, 5740 + i)); ell(r() * 1080, 1100 + r() * 400, 4, 6, { wash: '#e8f6ff', washA: 0.8 * b, line: false }); } }
  function plaza(t) { rect(-300, 1520, 1680, 600, { wash: '#c0a898', washA: 1, line: false }); for (let i = 0; i < 9; i++) pencil([[-200, 1540 + i * 44], [1300, 1540 + i * 44]], { w: 1.4, col: '#9a8478', a: 0.6, pass2: false }); for (let i = 0; i < 28; i++) pencil([[-200 + i * 56, 1520], [-300 + i * 66, 1920]], { w: 1.2, col: '#9a8478', a: 0.5, pass2: false });
    push(860, 1640, 0.9); rect(-110, -70, 220, 70, { wash: '#7a4a28', washA: 1, w: 2, col: L }); rect(-90, -100, 180, 30, { wash: '#a86a3a', washA: 1, w: 1.6, col: L }); for (let i = 0; i < 6; i++) poly([[-80 + i * 30, -100], [-66 + i * 30, -70], [-52 + i * 30, -100]], { wash: i % 2 ? '#3a2a1a' : '#e8d8b0', washA: 1, line: false });
    for (let i = 0; i < 4; i++) ell(-40 + i * 24, -86, 6, 6, { wash: i % 2 ? '#f2f2f2' : '#2a2a2a', washA: 1, w: 1, col: L }); pop();
    human(730, 1650, 0.5, t, { body: '#4a4a5a', skin: '#d8a070', hat: 'cap', legs: '#2a2a2a', armR: 'point', seed: 5750, face: 'grin', beard: 1 }); human(990, 1650, 0.5, t, { body: '#6a4a3a', skin: '#d8a070', hat: 'cap', legs: '#2a2a2a', armR: 'hold', seed: 5751, face: 'calm', flip: -1, beard: 1 });
    human(560, 1600, 0.46, t, { body: '#2a2a2a', skin: '#d8a070', hat: 'none', legs: '#2a2a2a', armL: 'hold', armR: 'hold', prop: 'stick', propAng: -1.2, seed: 5752, face: 'calm' });
    lightPool(500, 1700, 660, 170, 'rgba(255,214,150,0.45)', 0.6); }
  function front(t) { const b = big(t); for (let i = 0; i < 10; i++) { const r = rng(5760 + i), x = i < 5 ? -40 + r() * 180 : 900 + r() * 220; ell(x, 1860 + r() * 60, 50 + r() * 30, 40, { wash: i % 2 ? '#3a6a2a' : '#4a7a3a', washA: 1, w: 1.4, col: YC.greenD }); if (i % 2) ell(x + 10, 1840, 10, 10, { wash: ['#e83a5a', '#ffd040'][i % 2], washA: 1, w: 1, col: L }); }
    push(1010, 1900, 1.1); rect(-70, -120, 140, 12, { wash: '#7a4a28', washA: 1, w: 1.6, col: L }); rect(-70, -60, 140, 12, { wash: '#7a4a28', washA: 1, w: 1.6, col: L }); pencil([[-60, -50], [-60, 0]], { w: 6, col: '#2a2a2a', pass2: false }); pencil([[60, -50], [60, 0]], { w: 6, col: '#2a2a2a', pass2: false }); pop();
    if (b > 0) for (let i = 0; i < 18; i++) { const r = rng(hsh(FRAME, 5770 + i)); ell(140 + r() * 360, 1200 + r() * 500, 6, 9, { wash: '#e8f6ff', washA: 0.9 * b, w: 1, col: '#6a9ac0' }); } }

  WORLD.fountains = (t, u, cat) => {
    lay(40, () => sky(t)); lay(22, () => ararat(380, 1040, 0.7, t, { side: -1, glowSnow: 0.8, glowCol: '#ffb090', cloud: 0.3 })); lay(12, () => town(t)); lay(8, () => trees(t));
    lay(18, () => rays(SUN[0], SUN[1], 3.3, 0.8, 1500, '#ffe0a0', 0.12, 7, t)); lay(5, () => banner(t)); lay(3.2, () => crowd2(t)); lay(2.2, () => pool(t)); lay(1.6, () => plaza(t));
    lay(1, () => { castShadow(300, 1700, 120, 320, -0.9, 0.3, '#2a1020'); cat(); }); lay(0.6, () => front(t));
    lay(2.4, () => motes(30, [0, 800, 1080, 1700], '#ffe8b8', t, 5780, { sp: 6, vx: 8, sz: 3, a: 0.5, wob: 20, add: true }));
    scr(() => moodDark(540, 1250, 600, 1300, '#1a0a1a', 0.3)); depthFog('#f0b0a0', 0.03);
  };
  DIR.fountains = {
    outfit: 'soviet', light: { side: 1, rim: '#ffd090' }, grade: ['#5a2a3a', 0.05],
    hud: t => { if (t > EV.fn_same) { const n = Math.round(2750 * sm(clamp((t - EV.fn_same) / (EV.fn_all - EV.fn_same)))); stoneCheck(t, EV.fn_same, 820, 780, [['2750 ЛЕТ =', '#3a2416', 36], [String(n), YC.pom, 64], ['ФОНТАНЧИКОВ', '#3a2416', 28]], { head: 'ЧЕК № 6', seed: 5790 }); } },
    act: () => [[S0.fountains, 'grin'], [EV.fn_2750, 'proud'], [EV.fn_same, 'awe'], [EV.fn_all, 'laugh']],
    pose: (t, u, b) => { const w = clamp((t - S0.fountains - 0.2) / 1.4), b2 = big(t);
      return Object.assign(b, { x: lerp(120, 290, sm(w)), y: 1700, s: 0.92, walk: w > 0 && w < 1 ? t * 8 : 0, look: t > EV.fn_2750 && t < EV.fn_same ? [0.3, -0.8] : [0.6, -0.3], point: t > EV.fn_2750 && t < EV.fn_same, hand: b2 > 0 ? [-150, -430] : [200, -420], handF: b2 > 0 ? [150, -440] : undefined, squash: b2 > 0 ? 0.03 * Math.sin(t * 20) : 0 }); },
    cam: () => [[S0.fountains, 540, 900, -0.06], [EV.fn_2750, 540, 940, -0.02], [EV.fn_same, 560, 1060, 0.04], [S1.fountains, 560, 1080, 0.08]]
  };
  TRANS_IN.fountains = { a: 0.1, b: 0.3, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(A, 0, 0); inCircle(540, 1420, e * 1300, () => ctx.drawImage(B, 0, 0));   // капля падает на макет — круг-рябь открывает 1968
      for (let i = 0; i < 3; i++) pencil(ellPts(540, 1420, e * 1300 - i * 40, e * 1300 - i * 40, 0, 0.02, 60), { w: 8 - i * 2, col: '#e8f6ff', a: 0.8 * (1 - e), pass2: false, gap: false }); }); } };
})();
