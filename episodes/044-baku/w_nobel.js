/* 044 — сцена `nobel` (s3, 1870-е): «Потом Роберт Нобель едет сюда за орехом для прикладов — и покупает нефтезавод.»
   Чёрный город, предвечерье. Главный свет — низкое солнце слева сквозь дым: золотые лучи, длинные тени вправо, чёрные шлейфы из труб.
   Роберт Нобель с саквояжем и пачкой денег приехал за ореховым деревом для ружейных прикладов (заготовки на арбе, мешки орехов на ослике,
   ореховое дерево), а рядом — маленький нефтезавод с вывеской «ПРОДАЁТСЯ». На «орехом» Том колет орех, на «прикладов» — показывает
   заготовку приклада, на «покупает» Нобель отдаёт деньги продавцу, Том бьёт штамп «КУПЛЕНО» по вывеске. Табло «25 000 РУБ.»:
   «НА ОРЕХ» зачёркивается → «НА НЕФТЕЗАВОД». Переход — ковёр-рулон прокатывается по кадру и открывает новую эпоху. */
(() => {
  const L = BKC.ink;
  EV.nb_rob = wtk('s3', 'Роберт'); EV.nb_go = wtk('s3', 'едет'); EV.nb_nut = wtk('s3', 'орехом'); EV.nb_stock = wtk('s3', 'прикладов');
  EV.nb_buy = wtk('s3', 'покупает'); EV.nb_plant = wtk('s3', 'нефтезавод.');
  KEYW.push('орехом', 'прикладов', 'нефтезавод.'); SHAKES.push([EV.nb_plant + 0.05, 0.18, 7]);
  const paid = t => t > EV.nb_buy ? sm(clamp((t - EV.nb_buy) / 0.5)) : 0, stamp = t => t > EV.nb_plant ? popK(t, EV.nb_plant, 0.25) : 0;

  function chimney(x, y, h, t, seed, o = {}) { const c = rect(x - 18, y - h, 36, h, { wash: o.col || '#6a3a2a', washA: 1, w: 2, col: L }); hatch(c.path, c.bb, { gap: 12, ang: 0, col: '#2a1008', a: 0.35, w: 1.2 }); rect(x - 24, y - h - 12, 48, 14, { wash: '#3a2018', washA: 1, w: 1.6, col: L });
    for (let q = 0; q < 6; q++) { const f = ((t * 0.25 + q / 6 + seed * 0.13) % 1), px = x + f * 260 + Math.sin(t + q) * 20, py = y - h - 20 - f * 300, r = 30 + f * 90; ell(px, py, r, r * 0.7, { wash: '#1a1410', washA: 0.75 * (1 - f * 0.7), line: false }); } }
  function still(x, y, s, t, seed) {                                       // перегонный куб: котёл на кирпичной топке, змеевик, огонь в топке
    push(x, y, s); rect(-90, -80, 180, 80, { wash: '#8a4a32', washA: 1, w: 2, col: L }); shape([[-30, 0], [-30, -40], [30, -40], [30, 0]], { wash: '#ff8a2a', washA: 1, w: 1.4, col: L }); gasFlame(0, -2, 0.16, t, seed);
    blob([[-80, -80], [-90, -150], [-40, -190], [40, -190], [90, -150], [80, -80]], { wash: '#3a3a40', washA: 1, w: 2, col: L }); pencil([[40, -180], [140, -200], [150, -60]], { w: 8, col: '#4a4a50', pass2: false }); rect(130, -60, 40, 60, { wash: '#4a3020', washA: 1, w: 1.6, col: L }); pop(); }
  function sky(t) { vgrad(-300, 1300, ['#3a3a52', '#8a6a6a', '#e0a060', '#f4c880'], 1); glow(80, 820, 260, 'rgba(255,220,140,1)', 0.45); ell(80, 820, 80, 80, { wash: '#ffe8b0', washA: 1, line: false });
    rays(80, 820, 0.25, 0.7, 1500, '#ffd890', 0.14, 8, t);
    for (let q = 0; q < 4; q++) { const x = ((q * 420 + t * 12) % 1900) - 400, y = 240 + q * 90; blob([[x, y], [x + 200, y - 50], [x + 420, y - 20], [x + 460, y + 30], [x + 60, y + 34]], { wash: '#2a2226', washA: 0.55, line: false }); } }
  function far(t) {                                                         // силуэт Чёрного города: трубы, кубы, вышки, полоска моря
    caspian(1120, 1200, t, { col: '#4a7a7a', colD: '#2a4a4a', hl: '#c8a070' });
    const g = blob([[-400, 1200], [200, 1170], [800, 1185], [1500, 1170], [1500, 1400], [-400, 1400]], { wash: '#5a4438', washA: 1, w: 2, col: L });
    for (let q = 0; q < 10; q++) { const x = -200 + q * 160; rect(x, 1080 + (q % 3) * 20, 120, 110 - (q % 3) * 20, { wash: q % 2 ? '#5a3a30' : '#6a4a3a', washA: 1, w: 1.6, col: L }); for (let w = 0; w < 3; w++) rect(x + 14 + w * 36, 1110 + (q % 3) * 20, 18, 22, { wash: q % 3 ? '#ffb060' : '#2a1a14', washA: 1, w: 1, col: L }); }
    for (let q = 0; q < 7; q++) chimney(-120 + q * 230, 1100, 200 + (q % 3) * 60, t, q, { col: q % 2 ? '#5a3026' : '#6a3a2a' });
    for (let q = 0; q < 4; q++) derrickBK(700 + q * 150, 1180, 0.28, t, { boards: q % 2 === 0, boardCol: '#3a2418' }); }
  function plant(t) {                                                       // маленький завод на продажу: кирпичный корпус, кубы, бочки, вывеска, рабочие
    const g = blob([[-400, 1330], [300, 1310], [900, 1320], [1500, 1300], [1500, 1600], [-400, 1600]], { wash: '#7a6250', washA: 1, w: 2, col: L }); hatch(g.path, g.bb, { gap: 16, ang: 0.1, col: '#3a2a1a', a: 0.25, w: 1.2 });
    const b = rect(520, 1060, 560, 280, { wash: '#a0583a', washA: 1, w: 2.4, col: L }); hatch(b.path, b.bb, { gap: 14, ang: 0, col: '#4a2010', a: 0.3, w: 1.2 }); shadeG(b.path, 520, 0, 1080, 0, '#2a0e04', 0.4);
    poly([[500, 1060], [800, 960], [1100, 1060]], { wash: '#4a3a34', washA: 1, w: 2.2, col: L }); for (let q = 0; q < 4; q++) { rect(560 + q * 130, 1110, 70, 90, { wash: q === 1 ? '#ffb060' : '#2a1a14', washA: 1, w: 1.6, col: L }); pencil([[595 + q * 130, 1110], [595 + q * 130, 1200]], { w: 2, col: L, pass2: false }); }
    rect(860, 1240, 100, 100, { wash: '#3a2418', washA: 1, w: 2, col: L }); chimney(1040, 1060, 260, t, 9, { col: '#7a3a2a' });
    const k = stamp(t); push(800, 1010, 1, -0.02); rect(-170, -40, 340, 80, { wash: '#efe2c0', washA: 1, w: 2.4, col: L }); txt('ПРОДАЁТСЯ', 0, 2, 46, { col: '#3a2010', font: 'Osw' });
    if (k > 0) { push(30, 0, 1.4 - 0.4 * k, -0.18); rect(-170, -42, 340, 84, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: BKC.red, a: k }); txt('КУПЛЕНО', 0, 2, 56, { col: BKC.red, font: 'Osw', a: 0.95 * k }); pop(); } pop();
    still(420, 1330, 0.7, t, 44601); still(1180, 1340, 0.6, t, 44602);
    [[300, 1430, '#4a4a5a', 'cap'], [980, 1420, '#6a4a2a', 'fur'], [1120, 1440, '#3a3a3a', 'cap']].forEach(([x, y, c, h], i) => human(x, y, 0.5, t, { body: c, legs: '#2a2a2a', skin: '#c08a5e', hair: '#1a1410', beard: i % 2, hat: h, hatCol: '#2a2420', armR: i === 1 ? 'swing' : 'hold', seed: 44610 + i, face: 'calm', flip: i ? -1 : 1 }));
    for (const [x, y] of [[700, 1440], [760, 1450], [730, 1410]]) { ell(x, y - 30, 24, 32, { wash: '#5a3a1e', washA: 1, w: 1.6, col: L }); pencil([[x - 24, y - 40], [x + 24, y - 40]], { w: 3, col: '#2a1808', pass2: false }); }
    castShadow(420, 1330, 160, 160, 0.7, 0.3); castShadow(800, 1340, 400, 200, 0.7, 0.25); }
  function market(t) {                                                      // ореховый ряд: дерево грецкого ореха, ослик с мешками, арба с заготовками прикладов, продавец
    push(80, 1580, 0.9); pencil([[0, 0], [10, -260], [-30, -380]], { w: 30, col: '#4a3020', pass2: false }); pencil([[10, -260], [90, -360]], { w: 18, col: '#4a3020', pass2: false });
    for (let q = 0; q < 9; q++) { const r = rng(44620 + q); blob(ellPts(-60 + r() * 220, -360 - r() * 160, 70 + r() * 40, 50 + r() * 30, 0, 0, 10), { wash: q % 2 ? '#4a6a2a' : '#5a7a34', washA: 1, w: 1.6, col: L }); }
    for (let q = 0; q < 10; q++) { const r = rng(44630 + q); ell(-40 + r() * 200, -340 - r() * 140, 9, 9, { wash: '#7a9a3a', washA: 1, w: 1.2, col: L }); } pop();
    push(300, 1600, 0.52); horseBK(0, 0, 1, t, { col: '#8a8a8a' }); pop(); for (const dx of [-30, 30]) ell(300 + dx, 1500, 28, 34, { wash: '#c8b088', washA: 1, w: 1.6, col: L });
    push(940, 1610, 0.62, 0, -1); rect(-150, -150, 300, 30, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (const dx of [-100, 100]) { ell(dx, -60, 60, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 7, col: '#4a2e14' }); }
    for (let q = 0; q < 6; q++) { const y = -160 - q * 22, x0 = -130 + (q % 2) * 20; poly([[x0, y], [x0 + 170, y - 6], [x0 + 250, y + 10], [x0 + 250, y + 20], [x0, y + 18]], { wash: q % 2 ? '#8a5a32' : '#a06a3a', washA: 1, w: 1.4, col: L }); } pop();
    human(1100, 1620, 0.58, t, { body: '#3a5a4a', legs: '#3a3026', skin: '#b07a4e', hair: '#1a1410', beard: 1, hat: 'fur', hatCol: '#2a1a10', armR: 'point', seed: 44640, face: 'happy', flip: -1 });
    for (let q = 0; q < 3; q++) { ell(560 + q * 50, 1610, 34, 40, { wash: '#c8b088', washA: 1, w: 1.6, col: L }); for (let k = 0; k < 5; k++) ell(546 + q * 50 + k * 7, 1576, 7, 6, { wash: '#8a6a3a', washA: 1, w: 1, col: L }); }
    push(700, 1640, 0.4); blob([[-60, 0], [-50, -40], [20, -46], [60, -30], [70, 0]], { wash: '#3a3a3a', washA: 1, w: 2, col: L }); ell(70, -46, 18, 14, { wash: '#3a3a3a', washA: 1, w: 1.6, col: L }); pop();
    castShadow(940, 1610, 200, 180, 0.7, 0.3); }
  function deal(t) {                                                        // Роберт Нобель и продавец завода: саквояж, пачка денег, бумага-купчая
    const p = paid(t), rx = 760, sx = 1010, y = 1720;
    human(rx, y, 0.78, t, { body: '#24242c', bodyD: '#0e0e14', legs: '#1a1a20', skin: '#ecc8a8', hair: '#8a6a4a', beard: 1, hat: 'brim', hatCol: '#14141a', boots: 1, long: 1, armR: t > EV.nb_buy - 0.1 ? 'point' : 'hold', seed: 44650, face: t > EV.nb_buy ? 'happy' : 'calm', trim: '#c8c0b0' });
    push(rx - 70, y - 40, 1); rect(-40, -50, 80, 50, { wash: '#5a3a24', washA: 1, w: 2, col: L }); pencil([[-20, -50], [-14, -66], [14, -66], [20, -50]], { w: 4, col: '#2a1808', pass2: false }); pop();
    human(sx, y + 10, 0.74, t, { body: '#6a2a2a', legs: '#2a2a2a', skin: '#b88a5e', hair: '#1a1410', beard: 1, hat: 'fez', hatCol: BKC.red, armR: t > EV.nb_buy ? 'hold' : 'hips', seed: 44651, face: t > EV.nb_buy ? 'happy' : 'calm', flip: -1, prop: 'scroll' });
    const mx = lerp(rx + 90, sx - 90, p), my = y - 250 - Math.sin(p * Math.PI) * 80; if (t > EV.nb_buy - 0.2) { push(mx, my, 1, -0.2 + p * 0.3); for (let q = 0; q < 3; q++) rect(-44, -16 - q * 8, 88, 34, { wash: '#c8d8b0', washA: 1, w: 1.4, col: L }); rect(-8, -30, 16, 40, { wash: '#c84a2a', washA: 1, line: false }); txt('25 000', 0, -10, 18, { col: '#2a3a1a', font: 'Osw' }); pop(); }
    if (t > EV.nb_rob) { const k = popK(t, EV.nb_rob, 0.3); push(rx, y - 360, k, -0.04); rect(-130, -24, 260, 48, { wash: '#efe2c0', washA: 1, w: 2.2, col: L }); txt('РОБЕРТ НОБЕЛЬ', 0, 2, 30, { col: '#2a1608', font: 'Osw' }); pencil([[0, 24], [0, 70]], { w: 3, col: L, pass2: false }); pop(); }
    castShadow(rx, y, 120, 260, 0.7, 0.35); castShadow(sx, y + 10, 120, 260, 0.7, 0.35); lightPool(860, y, 500, 60, '#ffd890', 0.2); }
  function ground(t) { const g = blob([[-400, 1640], [300, 1630], [900, 1640], [1500, 1630], [1500, 2400], [-400, 2400]], { wash: '#7a5e48', washA: 1, w: 2.2, col: L });
    hatch(g.path, g.bb, { gap: 16, ang: -0.2, col: '#2a1a10', a: 0.3, w: 1.3 }); for (let q = 0; q < 8; q++) { const r = rng(44660 + q); ell(r() * 1600 - 300, 1720 + r() * 380, 60 + r() * 80, 12 + r() * 8, { wash: BKC.oil, washA: 0.85, w: 1.2, col: L }); }
    for (let q = 0; q < 6; q++) pencil([[-300 + q * 300, 1700], [-200 + q * 320, 2200]], { w: 5, col: '#4a3424', a: 0.5, pass2: false }); }
  function front(t) { push(0, 260, 1);
    push(160, 1940, 1.5); for (let q = 0; q < 5; q++) { const y = -q * 24; poly([[-200, y], [-20, y - 8], [70, y + 8], [70, y + 20], [-200, y + 18]], { wash: q % 2 ? '#8a5a32' : '#a86e3e', washA: 1, w: 1.6, col: L }); pencil([[-180, y + 6], [-40, y + 2]], { w: 2, col: '#5a3a1a', a: 0.6, pass2: false }); }
    pencil([[-210, 30], [90, 30]], { w: 10, col: '#4a2e14', pass2: false }); pop();
    for (const [x, s] of [[1000, 1.3]]) { push(x, 1900, s); blob([[-52, 0], [-62, -70], [-52, -150], [52, -150], [62, -70], [52, 0]], { wash: '#5a3a1e', washA: 1, w: 2.4, col: L }); for (const y of [-26, -70, -122]) pencil([[-58, y], [58, y]], { w: 6, col: '#2a1808', pass2: false }); txt('НОБЕЛЬ', 0, -96, 22, { col: '#e8d8b0', font: 'Osw' }); pop(); }
    push(780, 1960, 1.4); ell(0, -50, 70, 80, { wash: '#c8b088', washA: 1, w: 2, col: L }); pencil([[-40, -120], [40, -120]], { w: 4, col: '#6a5030', pass2: false }); for (let q = 0; q < 8; q++) ell((q % 4) * 26 - 30, -(q > 3 ? 40 : 14), 14, 12, { wash: '#9a7a4a', washA: 1, w: 1.4, col: L }); pop(); pop(); }

  PROPS.walnutBK = t => { ell(0, -18, 22, 20, { wash: '#a07a4a', washA: 1, w: 2, col: L }); pencil([[0, -38], [2, 2]], { w: 2, col: '#4a2e14', pass2: false }); for (let q = 0; q < 3; q++) pencil([[-14, -30 + q * 10], [-4, -26 + q * 10]], { w: 1.4, col: '#5a3a1a', pass2: false }); };
  PROPS.stockBK = t => { push(0, 0, 1, -0.5); poly([[-20, 10], [-30, -60], [-10, -150], [10, -150], [24, -70], [60, -20], [60, 20]], { wash: '#9a6234', washA: 1, w: 2, col: L }); pencil([[-4, -140], [4, -70]], { w: 2, col: '#5a3418', a: 0.6, pass2: false }); pop(); };
  WORLD.nobel = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(8, () => plant(t)); lay(4, () => market(t)); lay(1.8, () => ground(t)); lay(1.3, () => deal(t)); lay(1, () => { cat(); castShadow(300, 1760, 110, 280, 0.7, 0.35); }); lay(0.6, () => front(t));
    lay(2.5, () => motes(30, [0, 1080, 900, 1700], '#ffd890', t, 44670, { sp: -6, vx: 18, sz: 3, a: 0.55, wob: 8 }));
    scr(() => moodDark(200, 900, 600, 1500, '#1a1018', 0.35)); depthFog('#b07a5a', 0.05);
  };
  DIR.nobel = {
    outfit: 'architect', light: { side: -1, rim: '#ffd890' }, grade: ['#e0a060', 0.05],
    hud: t => { if (t < EV.nb_nut) return; const k = popK(t, EV.nb_nut, 0.3), x2 = t > EV.nb_buy ? sm(clamp((t - EV.nb_buy) / 0.3)) : 0; push(560, 770, 0.9 * k, -0.03);
      rect(-250, -80, 500, 180, { wash: 'rgba(16,10,8,0.92)', washA: 1, w: 3, col: BKC.gold }); txt('25 000 РУБ.', 0, -22, 64, { col: '#ffcf6a', font: 'Osw' });
      if (t < EV.nb_plant) { txt('НА ОРЕХ ДЛЯ ПРИКЛАДОВ', 0, 44, 32, { col: BKC.paper, font: 'Osw', a: 1 - 0.4 * x2 }); if (x2 > 0) pencil([[-190, 44], [-190 + 380 * x2, 44]], { w: 6, col: BKC.red, pass2: false }); }
      else { const k2 = popK(t, EV.nb_plant, 0.25); push(0, 44, k2); rect(-190, -26, 380, 52, { wash: BKC.fire, washA: 1, w: 2.4, col: L }); txt('→ НА НЕФТЕЗАВОД', 0, 2, 34, { col: '#1a0e06', font: 'Osw' }); pop(); } pop(); },
    act: () => [[S0.nobel, 'curious'], [EV.nb_rob, 'talk'], [EV.nb_nut, 'grin'], [EV.nb_stock, 'laugh'], [EV.nb_buy, 'shock'], [EV.nb_plant, 'laugh']],
    pose: (t, u, b) => { const w = sm(clamp((u - 0.05) / 0.35)), crack = t > EV.nb_nut - 0.1 && t < EV.nb_nut + 0.4;
      return Object.assign(b, { x: lerp(80, 300, w), y: 1760, s: 0.9, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.nb_buy ? [0.9, -0.2] : [0.7, 0.1],
        hand: crack ? [120, -360] : t > EV.nb_stock && t < EV.nb_buy ? [170, -400] : t > EV.nb_plant ? [180, -460] : [150, -300], handF: crack ? [90, -350] : undefined,
        squash: crack ? 0.04 : 0, tailUp: t > EV.nb_plant, prop: crack ? 'walnutBK' : t > EV.nb_stock - 0.1 && t < EV.nb_buy ? 'stockBK' : undefined }); },
    cam: () => [[S0.nobel, 520, 1170, -0.04], [EV.nb_rob, 600, 1200, 0.04], [EV.nb_nut, 440, 1290, 0.14], [EV.nb_stock, 560, 1250, 0.08], [EV.nb_buy, 660, 1210, 0.1], [EV.nb_plant, 620, 1110, 0.02], [S1.nobel, 600, 1130, 0.06]]
  };
  TRANS_IN.nobel = { a: 0.0, b: 0.42, fx(k, t, A, B) { const e = sm(k), x = W * (1 - e) - 60;   // ковёр-рулон катится справа налево: за ним — 1870-е
    scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(x + 90, 0, 40, H); ctx.restore();
    push(x + 60, 0, 1); const r = 70 + 40 * (1 - e); rect(-r, -40, r * 2, H + 80, { wash: '#a8282a', washA: 1, w: 3, col: BKC.ink });
    for (let q = 0; q < 14; q++) { const y = ((q * 150 + t * 900) % (H + 150)) - 75; poly([[0, y - 40], [r * 0.6, y], [0, y + 40], [-r * 0.6, y]], { wash: q % 2 ? BKC.gold : BKC.seaD, washA: 1, w: 1.6, col: BKC.ink }); }
    pencil([[-r + 10, -40], [-r + 10, H + 40]], { w: 10, col: '#1f4a6a', pass2: false }); pencil([[r - 10, -40], [r - 10, H + 40]], { w: 10, col: '#1f4a6a', pass2: false }); pop(); }); } };
})();
