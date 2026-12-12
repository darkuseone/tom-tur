/* 042 — сцена `beer` (1881). Золотой предвечерний свет справа сверху (солнце над Волгой).
   Хлебная площадь: амбары с арками, мельница, телеги с мешками, грузчики с мешками на спинах, купцы у весов, голуби клюют зерно;
   за ней — Волга с пароходами. Камера идёт вправо — краснокирпичный пивоваренный завод А. фон Вакано (1881) с трубой и вывеской, бочки, ломовая телега.
   «хлебе» — грузчик сбрасывает мешок, зерно сыплется (плашка-штамп «ПШЕНИЦА»); «Вакано» — Том идёт к пивной стойке, Вакано в фартуке машет;
   «Венское» — Вакано ставит кружку, пена через край; «пиво» — Том отпивает, пенные усы. Вход — пивная пена заливает кадр снизу и оседает. */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.br_bread = wtk('s3', 'хлебе'); EV.br_vak = wtk('s3', 'Вакано'); EV.br_vien = wtk('s3', 'Венское'); EV.br_beer = wtk('s3', 'пиво.');
  KEYW.push('хлебе,', 'Вакано', '«Венское»', 'пиво.');
  const BR = '#a8442a', BRD = '#6a2414';

  function sky(t) { vgrad(-500, 1100, ['#5a8ab8', '#a8c4d8', '#f0dcb0', '#f4c070'], 1); glow(980, 420, 300, 'rgba(255,220,150,1)', 0.45); ell(980, 420, 60, 60, { wash: '#fff4d0', washA: 1, line: false });
    rays(980, 420, 2.2, 1.0, 1500, 'rgba(255,230,170,1)', 0.12, 7, t);
    for (let q = 0; q < 4; q++) { const x = ((q * 360 + t * 12) % 1800) - 300, y = 230 + q * 80; blob([[x - 130, y], [x - 70, y - 40], [x + 40, y - 54], [x + 130, y - 20], [x + 110, y + 14], [x - 100, y + 14]], { wash: '#fff6e8', washA: 0.8, w: 1.2, col: '#c8a888' }); } }
  function volga(t) { shape([[-500, 900], [400, 860], [1000, 880], [1700, 860], [1700, 960], [-500, 960]], { wash: '#7a9a8a', washA: 1, w: 1.4, col: '#4a6a5a' });
    rect(-500, 950, 2300, 140, { wash: SMC.volga, washA: 1, w: 1.4, col: SMC.volgaD }); for (let q = 0; q < 16; q++) { const r = rng(42310 + q), x = -300 + r() * 1700, y = 960 + r() * 110; pencil([[x, y], [x + 50, y]], { w: 2, col: '#f4ead0', a: 0.5, pass2: false }); }
    steamer(200 + t * 12, 1010, 0.42, t, { name: 'ВОЛГА' }); steamer(1100 - t * 8, 990, 0.3, t, { flip: -1, name: 'САМАРА' }); depthFog('#f0dcb0', 0.12); }
  function farTown(t) {                                              // амбары, мельница, колокольня, кирпичный завод Вакано
    const B = 1120; rect(-600, B - 10, 2400, 40, { wash: '#a08a60', washA: 1, line: false });
    for (let q = 0; q < 4; q++) { const x = -420 + q * 230; rect(x, B - 200, 210, 200, { wash: '#d8c8a0', washA: 1, w: 2, col: L }); poly([[x - 10, B - 200], [x + 105, B - 270], [x + 220, B - 200]], { wash: '#6a7a6a', washA: 1, w: 1.8, col: L });
      for (let k = 0; k < 2; k++) { const ax = x + 30 + k * 90; rect(ax, B - 120, 60, 120, { wash: '#5a3a1e', washA: 1, w: 1.4, col: L }); pencil([[ax, B - 120], [ax + 30, B - 146], [ax + 60, B - 120]], { w: 2, col: L, pass2: false }); } }
    push(-500, B, 1); rect(-50, -340, 100, 340, { wash: '#c8b890', washA: 1, w: 2, col: L }); poly([[-60, -340], [0, -400], [60, -340]], { wash: '#6a5a4a', washA: 1, w: 1.6, col: L });
    const ra = t * 0.8; for (let q = 0; q < 4; q++) { const a = ra + q * 1.571; pencil([[0, -300], [Math.cos(a) * 170, -300 + Math.sin(a) * 170]], { w: 6, col: '#5a4a3a', pass2: false }); rect(Math.cos(a) * 110 - 20, -300 + Math.sin(a) * 110 - 20, 40, 40, { wash: '#e8dcc0', washA: 0.9, w: 1, col: L, rot: a }); } pop();
    push(420, B, 1); rect(-44, -380, 88, 380, { wash: '#efe6d4', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) rect(-20, -340 + q * 110, 40, 60, { wash: '#4a5a6a', washA: 1, w: 1.2, col: L });
    blob([[-34, -380], [-40, -430], [0, -490], [40, -430], [34, -380]], { wash: '#d8b040', washA: 1, w: 1.8, col: L }); pencil([[0, -490], [0, -540]], { w: 4, col: L, pass2: false }); pencil([[-14, -524], [14, -524]], { w: 3, col: L, pass2: false }); pop();
    push(900, B, 1);                                                // завод Вакано: корпуса, щипцы, труба, вывеска
    rect(-260, -420, 520, 420, { wash: BR, washA: 1, w: 2.4, col: L }); poly([[-280, -420], [0, -520], [280, -420]], { wash: BRD, washA: 1, w: 2, col: L });
    for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) { const x = -220 + q * 76, y = -380 + r * 120; rect(x, y, 44, 70, { wash: '#f4d080', washA: 0.9, w: 1.4, col: L }); pencil([[x - 4, y], [x + 22, y - 14], [x + 48, y]], { w: 3, col: '#e8d0b0', pass2: false }); }
    for (let q = 0; q < 12; q++) pencil([[-260, -400 + q * 34], [260, -400 + q * 34]], { w: 1, col: BRD, a: 0.4, pass2: false });
    rect(280, -560, 70, 560, { wash: BRD, washA: 1, w: 2, col: L }); rect(270, -580, 90, 30, { wash: '#4a1a0e', washA: 1, w: 1.6, col: L }); smoke(315, -600, t, 6, '#e8e0d8', 0.45, 42320, { sp: 0.2, s0: 20, grow: 90, rise: 380, dx: -80 });
    rect(-200, -500, 400, 60, { wash: SMC.paper, washA: 1, w: 2, col: L }); txt('ПИВОВАРЕННЫЙ ЗАВОДЪ', 0, -474, 28, { col: BRD, font: 'Osw' }); txt('А. фонъ-ВАКАНО · 1881', 0, -448, 18, { col: L, font: 'Osw' });
    pop(); lightPool(900, B + 20, 360, 30, 'rgba(255,220,150,1)', 0.2); }
  function market(t) {                                               // средний план: Хлебная площадь и двор завода
    shape([[-800, 1180], [1900, 1170], [1900, 1700], [-800, 1700]], { wash: '#b8a070', washA: 1, w: 2, col: L });
    const r = rng(42330); for (let q = 0; q < 60; q++) { const x = -700 + r() * 2500, y = 1190 + r() * 400; ell(x, y, 14 + r() * 8, 6 + r() * 3, { wash: '#9a8458', washA: 0.8, w: 0.8, col: '#6a5a3a' }); }
    signBoard(-60, 1210, 300, 56, 'ХЛЕБНАЯ ПЛОЩАДЬ', { bg: '#efe4c4', size: 30 });
    for (let q = 0; q < 2; q++) { const x = -360 + q * 420 + Math.sin(t * 0.5 + q) * 20; push(x, 1420, 0.7); smHorse(0, 0, 1, t, { col: q ? '#5a3a20' : '#8a5a30', walk: t * 6 + q, cart: true });
      rect(-480, -160, 280, 70, { wash: '#7a5a34', washA: 1, w: 2, col: L }); for (const d of [-450, -230]) ell(d, -60, 50, 50, { wash: '#5a3a1a', washA: 1, w: 2, col: L });
      for (let k = 0; k < 5; k++) blob([[-470 + k * 52, -160], [-480 + k * 52, -210], [-450 + k * 52, -236], [-420 + k * 52, -210], [-424 + k * 52, -160]], { wash: '#e8dcb8', washA: 1, w: 1.6, col: L }); pop(); }
    const dropK = clamp((t - EV.br_bread) / 0.4);                  // грузчик сбрасывает мешок
    push(220, 1440, 0.78); human(0, 0, 1, t, { body: '#e0d4b8', bodyD: '#9a8a6a', hat: 'cap', hatCol: '#6a4a2a', legs: '#4a3a2a', armL: 'up', armR: 'up', seed: 42331, face: dropK > 0 ? 'grin' : 'calm', beard: 'long' });
    const sy = lerp(-470, -60, sm(dropK)); blob([[-90, sy + 40], [-100, sy - 40], [-40, sy - 80], [60, sy - 70], [100, sy - 20], [90, sy + 40]], { wash: '#efe4c8', washA: 1, w: 2, col: L, rot: dropK * 0.4 });
    if (dropK > 0.9) for (let q = 0; q < 20; q++) { const a = -3.0 + q * 0.16, d = 30 + (t - EV.br_bread - 0.36) * 260; ell(Math.cos(a) * d, -20 + Math.sin(a) * d * 0.4, 4, 3, { wash: '#e8c060', washA: 1, line: false }); } pop();
    push(500, 1450, 0.74); rect(-60, -260, 120, 20, { wash: '#6a4a2a', washA: 1, w: 1.6, col: L }); pencil([[0, -240], [0, 0]], { w: 8, col: '#4a3a2a', pass2: false });   // весы с купцами
    pencil([[-120, -260], [120, -260]], { w: 6, col: '#3a3a3a', pass2: false }); for (const d of [-120, 120]) { pencil([[d, -260], [d - 30, -180], [d + 30, -180], [d, -260]], { w: 2, col: L, pass2: false }); ell(d, -176, 40, 10, { wash: '#b8a060', washA: 1, w: 1.4, col: L }); } pop();
    human(400, 1460, 0.74, t, { body: '#2a2a3a', bodyD: '#121220', hat: 'merchant', hatCol: '#1a1a1a', legs: '#2a2a2a', armR: 'point', beard: 'long', seed: 42332, face: 'angry' });
    human(610, 1460, 0.74, t, { body: '#5a2a1a', hat: 'merchant', hatCol: '#2a1a10', legs: '#2a2a2a', armR: 'hips', beard: 'long', seed: 42333, face: 'smile', flip: -1 });
    human(-200, 1500, 0.68, t, { body: '#a8443a', hat: 'scarf', hatCol: '#e8d040', legs: '#5a3a2a', armR: 'hold', seed: 42334, face: 'smile', long: 1 });
    for (let q = 0; q < 3; q++) { const ph = ((t * 0.5 + q * 0.33) % 1); push(lerp(760, 1180, ph), 1470, 0.7); human(0, 0, 1, t, { body: '#d8ccb0', hat: 'cap', hatCol: '#4a3a2a', legs: '#4a3a2a', armL: 'hold', armR: 'hold', seed: 42335 + q, face: 'calm' });
      ell(70, -40, 50, 50, { wash: '#8a5a30', washA: 1, w: 2, col: L, rot: ph * 12 }); for (const d of [-22, 22]) pencil([[70 + d, -88], [70 + d, 8]], { w: 3, col: '#3a3a3a', pass2: false }); pop(); }
    push(1350, 1450, 0.72); smHorse(0, 0, 1, t, { col: '#3a2a1e', walk: 0, cart: true }); rect(-500, -180, 300, 80, { wash: '#6a4a2a', washA: 1, w: 2, col: L });
    for (let q = 0; q < 3; q++) { ell(-460 + q * 100, -220, 48, 56, { wash: '#9a6a38', washA: 1, w: 2, col: L }); pencil([[-500 + q * 100, -220], [-420 + q * 100, -220]], { w: 3, col: '#3a3a3a', pass2: false }); } pop();
    for (let q = 0; q < 6; q++) { const x = 80 + q * 30 + Math.sin(t * 3 + q) * 6, y = 1560 + (q % 2) * 10; push(x, y, 0.5, 0, q % 2 ? 1 : -1); blob([[-20, 0], [-24, -24], [0, -36], [22, -20], [30, -30], [36, -24], [24, 0]], { wash: '#8a8a96', washA: 1, w: 1.4, col: L }); pop(); }
    castShadow(400, 1460, 60, 140, -0.5, 0.22); castShadow(610, 1460, 60, 140, -0.5, 0.22); }
  function near(t) {                                                 // мостовая, мешки, бочки, пивная стойка Вакано
    shape([[-900, GR - 90], [2200, GR - 90], [2200, 2400], [-900, 2400]], { wash: '#9a8a6e', washA: 1, w: 2, col: L });
    for (let r = 0; r < 9; r++) for (let q = 0; q < 26; q++) { const x = -900 + q * 120 + (r % 2) * 60, y = GR - 70 + r * 46; ell(x, y, 52, 18, { wash: (q + r) % 3 ? '#a89676' : '#8a7a5e', washA: 1, w: 1.2, col: '#5a4a36' }); }
    for (let q = 0; q < 5; q++) { const x = -260 + (q % 3) * 120, y = GR + 40 - Math.floor(q / 3) * 70; blob([[x - 70, y], [x - 80, y - 60], [x - 40, y - 90], [x + 50, y - 86], [x + 80, y - 50], [x + 70, y]], { wash: '#efe4c4', washA: 1, w: 2, col: L }); txt('ПШЕНИЦА', x, y - 36, 18, { col: SMC.bordo, font: 'Osw' }); }
    push(1230, GR + 40, 1); rect(-200, -230, 400, 40, { wash: '#6a4022', washA: 1, w: 2, col: L }); rect(-180, -190, 360, 190, { wash: '#8a5a32', washA: 1, w: 2, col: L });
    for (let q = 0; q < 3; q++) pencil([[-180, -150 + q * 50], [180, -150 + q * 50]], { w: 1.6, col: '#5a3418', pass2: false }); signBoard(0, -300, 300, 60, '«ВЕНСКОЕ» ПИВО', { bg: '#f4e4b8', frame: BRD, size: 32 });
    for (let q = 0; q < 3; q++) { const x = -130 + q * 60; rect(x - 18, -290 + 40, 36, 50, { wash: '#e8b040', washA: 0.9, w: 1.6, col: L }); ell(x, -244, 20, 8, { wash: '#fff8e8', washA: 1, w: 1, col: L }); }
    human(80, -40, 0.86, t, { body: '#3a2a20', bodyD: '#1a120c', hat: 'boater', hatCol: '#2a1e14', legs: '#2a2a2a', armR: t > EV.br_vak && t < EV.br_vien ? 'wave' : t > EV.br_vien ? 'hold' : 'hips', seed: 42340, face: 'grin', flip: -1 });
    rect(30, -330, 110, 170, { wash: '#efe6d0', washA: 0.95, w: 1.6, col: L }); pop();
    if (t > EV.br_vien - 0.1) { const k = popK(t, EV.br_vien - 0.1, 0.3); push(1110, GR - 200, k); rect(-34, -60, 68, 90, { wash: '#e8a830', washA: 0.92, w: 2, col: L }); pencil([[34, -40], [56, -30], [56, 10], [34, 16]], { w: 6, col: '#d8d0c0', pass2: false });
      const f = clamp((t - EV.br_vien) / 0.8); blob([[-40, -60], [-44, -80], [-10, -96], [30, -90], [44, -70], [40, -60]], { wash: '#fff8ec', washA: 1, w: 1.6, col: L }); if (f > 0) blob([[30, -64], [44, -40], [40, 0 + f * 30], [30, f * 30], [28, -50]], { wash: '#fff8ec', washA: 1, w: 1.2, col: L }); pop(); }
    for (let q = 0; q < 3; q++) { push(1640 + q * 130, GR + 40 - (q === 2 ? 140 : 0), 1); ell(0, -80, 70, 90, { wash: '#9a6a38', washA: 1, w: 2, col: L }); for (const d of [-50, 50]) pencil([[-62, -80 + d], [62, -80 + d]], { w: 5, col: '#3a3a3a', pass2: false }); ell(0, -80, 30, 40, { wash: '#b88a50', washA: 0.6, line: false }); pop(); }
    lightPool(1100, GR + 60, 420, 60, 'rgba(255,220,150,1)', 0.3); castShadow(1310, GR + 40, 160, 200, -0.5, 0.25); }
  function front(t) { push(-80, 2010, 0.95); blob([[-200, 0], [-210, -160], [-120, -260], [60, -250], [150, -170], [160, 0]], { wash: '#e8dcbc', washA: 1, w: 2.4, col: L }); txt('САМАРА', -20, -120, 34, { col: SMC.bordo, font: 'Osw' }); pop();
    push(1880, 1940, 1.3); ell(0, -170, 150, 190, { wash: '#8a5a30', washA: 1, w: 2.4, col: L }); for (const d of [-100, 0, 100]) pencil([[-140, -170 + d], [140, -170 + d]], { w: 8, col: '#2a2a2a', pass2: false }); pop();
    push(2000, 700, 1); pencil([[0, 0], [-260, 0]], { w: 12, col: '#2a2a2a', pass2: false }); rect(-240, 10, 160, 120, { wash: '#e8b040', washA: 1, w: 2, col: L }); txt('ПИВО', -160, 76, 34, { col: BRD, font: 'Osw' }); pop();
    motes(22, [-200, 600, 2200, 1700], '#fff0c8', t, 42350, { sp: 8, vx: -6, sz: 3, a: 0.5, wob: 12 }); }

  WORLD.beer = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => volga(t)); lay(10, () => farTown(t)); lay(5, () => market(t)); lay(1, () => { near(t); cat(); }); lay(0.62, () => front(t)); depthFog('#f4d8a0', 0.04);
  };
  DIR.beer = {
    outfit: 'victorian', light: { side: 1, rim: '#ffd48a' }, grade: ['#f0b050', 0.06],
    hud: t => { if (t > EV.br_bread + 0.1 && t < EV.br_vak) { const k = popK(t, EV.br_bread + 0.1, 0.3); push(330, 860, k, -0.05); rect(-200, -46, 400, 92, { wash: SMC.paper, washA: 0.95, w: 2.4, col: L }); txt('ХЛЕБ — ПО ВОЛГЕ', 0, 12, 40, { col: SMC.bordo, font: 'Osw' }); pop(); } },
    act: () => [[S0.beer, 'proud'], [EV.br_bread, 'grin'], [EV.br_vak, 'talk'], [EV.br_vien, 'awe'], [EV.br_beer, 'smug']],
    pose: (t, u, b) => { const w = clamp((t - EV.br_vak + 0.2) / 1.1);
      return Object.assign(b, { x: lerp(250, 1000, sm(w)), y: GR + 130, s: 0.86, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.br_vak ? [0.8, -0.2] : [-0.4, -0.2],
        point: t > EV.br_bread && t < EV.br_vak - 0.2, prop: t > EV.br_beer - 0.15 ? 'goblet' : undefined, propAng: -0.6, hand: t > EV.br_beer - 0.15 ? [90, -420] : undefined }); },
    cam: () => [[S0.beer, 340, 960, -0.04], [EV.br_bread, 300, 1000, 0.08], [EV.br_vak - 0.2, 380, 980, 0.0], [EV.br_vak + 0.9, 1000, 960, -0.02], [EV.br_vien, 1060, 1000, 0.1], [S1.beer, 1080, 1020, 0.18]]
  };
  TRANS_IN.beer = { a: 0.25, b: 0.35, fx(k, t, A, B) { const e = sm(k), lvl = e < 0.5 ? lerp(2000, -80, e * 2) : lerp(-80, 2000, (e - 0.5) * 2);   // пивная пена
    scr(() => { ctx.drawImage(e < 0.5 ? A : B, 0, 0); const top = e < 0.5 ? lvl : -200, bot = e < 0.5 ? 2000 : lvl;
      ctx.save(); ctx.fillStyle = 'rgba(232,168,48,0.96)'; ctx.fillRect(0, top + 90, 1080, Math.max(0, bot - top - 90)); ctx.fillStyle = 'rgba(255,248,232,0.98)'; ctx.fillRect(0, (e < 0.5 ? top : bot - 140), 1080, 140);
      const r = rng(42360); for (let q = 0; q < 50; q++) { const x = r() * 1080, y = (e < 0.5 ? top : bot - 140) + (r() - 0.3) * 120; ctx.beginPath(); ctx.arc(x, y, 14 + r() * 26, 0, 6.283); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,240,200,0.7)'; for (let q = 0; q < 40; q++) { const x = r() * 1080, y = top + 160 + ((r() * 1800 - t * 400) % Math.max(1, bot - top - 160) + 2000) % Math.max(1, bot - top - 160); ctx.beginPath(); ctx.arc(x, y, 4 + r() * 6, 0, 6.283); ctx.fill(); } ctx.restore(); }); } };
})();
