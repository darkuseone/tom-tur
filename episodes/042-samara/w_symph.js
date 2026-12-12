/* 042 — сцена `symph` (1942). Зал Дворца культуры в Куйбышеве, 5 марта 1942: оркестр Большого театра играет Седьмую симфонию Шостаковича.
   Главный свет — прожектор сверху на сцену (тёплый белый), зал в полумраке. Задник: ярусы балконов с публикой, люстры; сцена: золотой портал, бархат,
   оркестр на станках (скрипки, виолончели, медь, литавры), дирижёр на подиуме. Партер: спины зрителей (красноармейцы в пилотках, женщины).
   Ближний план: проход, кресла, Том в костюме; передний план — край ложи и радиомикрофон (трансляция по радио).
   «Большой» — занавес раскрыт, Том показывает на сцену; «Седьмую» — дирижёр вскидывает палочку, Том «дирижирует»;
   «Шостаковича» — афиша «7-я СИМФОНИЯ · Д. ШОСТАКОВИЧ»; «Куйбышев» — зал встаёт, ноты летят, плашка «5 МАРТА 1942 · ПРЕМЬЕРА». Вход — звуковая волна из рупора. */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.sy_bolsh = wtk('s6', 'Большой'); EV.sy_7 = wtk('s6', 'Седьмую'); EV.sy_shost = wtk('s6', 'Шостаковича'); EV.sy_kuy = wtk('s6', 'Куйбышев!');
  KEYW.push('Большой', 'Седьмую', 'Шостаковича', 'Куйбышев!');
  const beat = t => t > EV.sy_7 ? Math.sin((t - EV.sy_7) * 9.4) : 0, stand = t => sm(clamp((t - EV.sy_kuy) / 0.5));

  function hall(t) {                                                 // задняя стена: ярусы, публика, люстры
    rect(-700, -300, 2500, 1700, { wash: '#3a0e12', washA: 1, w: 2, col: L });
    for (let tier = 0; tier < 3; tier++) { const y = 260 + tier * 210; rect(-700, y, 2500, 40, { wash: '#b8902a', washA: 1, w: 2, col: L }); for (let q = 0; q < 30; q++) ell(-650 + q * 84, y + 20, 20, 12, { wash: '#e0b850', washA: 0.8, w: 1, col: L });
      for (let q = 0; q < 26; q++) { const x = -640 + q * 96, r = rng(42610 + tier * 40 + q); ell(x, y - 30, 18, 22, { wash: r() > 0.5 ? '#c89a78' : '#a87a5a', washA: 0.9, w: 1, col: '#1a0a0a' }); blob([[x - 30, y], [x - 26, y - 14], [x + 26, y - 14], [x + 30, y]], { wash: ['#3a3a2a', '#5a2a2a', '#2a2a3a'][q % 3], washA: 1, line: false }); } }
    for (const x of [100, 980]) { push(x, 120, 1); for (let q = 0; q < 3; q++) ell(0, q * 40, 120 - q * 30, 24, { wash: '#f8e4a0', washA: 0.9, w: 1.4, col: '#8a6a2a' }); glow(0, 50, 200, 'rgba(255,220,150,1)', 0.35); pop(); }
    moodDark(540, 900, 300, 1300, '#0a0204', 0.5); }
  function stage(t) {                                                // портал, занавес, оркестр, дирижёр, прожектор
    const B = 1200, op = sm(clamp((t - S0.symph - 0.1) / 0.9));
    rect(-120, 560, 1320, 660, { wash: '#6a4a3a', washA: 1, w: 2, col: L }); vgrad(560, 1220, ['rgba(255,236,200,0.35)', 'rgba(60,30,20,0)'], 1);
    for (let row = 0; row < 3; row++) { const y = B - 60 - row * 120, n = 9 - row; rect(-80, y, 1240, 26, { wash: '#4a3020', washA: 1, w: 1.6, col: L });
      for (let q = 0; q < n; q++) { const x = -20 + q * (1140 / n) + row * 30, sw = beat(t + q * 0.07) * 8, r = rng(42630 + row * 10 + q);
        human(x, y, 0.42, t, { body: '#1a1a1e', bodyD: '#0a0a0e', hair: r() > 0.5 ? '#2a1a10' : '#9a9a9a', legs: '#121216', armR: 'hold', armL: 'hold', seed: 42630 + row * 10 + q, face: 'calm' });
        if (row === 0) { push(x + 24, y - 150, 0.42, -0.6); blob([[-14, 0], [-20, -40], [-8, -70], [8, -70], [20, -40], [14, 0]], { wash: '#a0582a', washA: 1, w: 1.2, col: L }); pop(); pencil([[x - 20, y - 200 + sw], [x + 60, y - 150 - sw]], { w: 2, col: '#e8dcc0', pass2: false }); }
        else if (row === 1) { push(x + 10, y - 60, 0.42); blob([[-24, 0], [-30, -60], [-14, -120], [14, -120], [30, -60], [24, 0]], { wash: '#8a4a20', washA: 1, w: 1.2, col: L }); pop(); }
        else { push(x + 20, y - 150, 0.42, 0.3); blob([[0, 0], [120, -10], [150, -40], [150, 30], [120, 10]], { wash: '#e0b840', washA: 1, w: 1.2, col: L }); pop(); glow(x + 70, y - 160, 30, 'rgba(255,220,120,1)', 0.25); } } }
    for (const d of [-60, 1140]) { ell(d, B - 380, 60, 26, { wash: '#a07040', washA: 1, w: 1.6, col: L }); rect(d - 60, B - 380, 120, 70, { wash: '#8a5a30', washA: 1, w: 1.6, col: L }); }
    push(540, B + 10, 1); rect(-70, -40, 140, 40, { wash: '#2a1a12', washA: 1, w: 1.6, col: L });
    human(0, -40, 0.62, t, { body: '#121216', hair: '#5a4a3a', legs: '#121216', armR: t > EV.sy_7 - 0.1 ? 'up' : 'hold', armL: t > EV.sy_7 ? 'up' : 'hold', seed: 42650, face: t > EV.sy_7 ? 'angry' : 'calm', flip: -1 });
    if (t > EV.sy_7 - 0.1) { const bt = beat(t); pencil([[-30, -400], [-70 - bt * 30, -480 - bt * 40]], { w: 3, col: '#f4f0e0', pass2: false }); } pop();
    shaft(540, -200, 520, 1500, 0, 'rgba(255,244,214,1)', 0.16); lightPool(540, B + 20, 560, 60, 'rgba(255,240,210,1)', 0.35);
    const cw = lerp(640, 120, op);                                  // занавес
    for (const s of [-1, 1]) { const x0 = s < 0 ? -140 : 1220, x1 = s < 0 ? -140 + cw : 1220 - cw; shape([[x0, 500], [x1, 500], [x1 + s * 30, 1220], [x0, 1220]], { wash: '#9a1820', washA: 1, w: 2, col: L });
      for (let q = 0; q < 6; q++) { const x = lerp(x0, x1, q / 6); pencil([[x, 500], [x + s * 10, 1220]], { w: 3, col: '#5a0a10', a: 0.6, pass2: false }); } }
    shape([[-200, 440], [1280, 440], [1280, 560], [1180, 520], [540, 500], [-100, 520], [-200, 560]], { wash: '#c89a30', washA: 1, w: 2.4, col: L });
    for (let q = 0; q < 8; q++) ell(-100 + q * 170, 470, 20, 14, { wash: '#f0d070', washA: 1, w: 1.2, col: L });
    rect(-200, 440, 60, 800, { wash: '#b8882a', washA: 1, w: 2, col: L }); rect(1220, 440, 60, 800, { wash: '#b8882a', washA: 1, w: 2, col: L }); }
  function stalls(t) {                                               // партер: спины зрителей, при «Куйбышев» встают
    rect(-700, 1210, 2500, 600, { wash: '#2a0a0c', washA: 1, w: 2, col: L }); const up = stand(t) * 50;
    for (let row = 0; row < 3; row++) for (let q = 0; q < 12; q++) { const x = -500 + q * 170 + (row % 2) * 80, y = 1330 + row * 90 - (q % 3 === 0 ? up : up * 0.6), r = rng(42660 + row * 20 + q), sol = r() > 0.6;
      blob([[x - 60, y + 80], [x - 56, y - 10], [x - 30, y - 34], [x + 30, y - 34], [x + 56, y - 10], [x + 60, y + 80]], { wash: sol ? '#5a5a3a' : ['#3a2a3a', '#2a2a3a', '#4a2a2a'][q % 3], washA: 1, w: 1.6, col: L });
      ell(x, y - 70, 32, 38, { wash: r() > 0.5 ? '#3a2414' : '#8a7a6a', washA: 1, w: 1.6, col: L });
      if (sol) blob([[x - 34, y - 86], [x - 20, y - 110], [x + 26, y - 108], [x + 36, y - 86]], { wash: '#6a6a42', washA: 1, w: 1.4, col: L });
      if (stand(t) > 0.5 && q % 2 === row % 2) { const cl = Math.abs(Math.sin(t * 14 + q)) * 20; for (const d of [-1, 1]) ell(x + d * (14 + cl), y - 130, 12, 10, { wash: '#c8987a', washA: 1, w: 1, col: L }); } }
    rect(-700, 1220, 2500, 26, { wash: '#b8902a', washA: 1, w: 1.6, col: L }); }
  function aisle(t) {                                                // проход и кресла ближнего ряда
    shape([[-900, GR - 100], [2100, GR - 100], [2100, 2400], [-900, 2400]], { wash: '#5a1418', washA: 1, w: 2, col: L });
    shape([[260, GR - 100], [620, GR - 100], [760, 2400], [120, 2400]], { wash: '#8a2028', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 6; q++) pencil([[260 - q * 30, GR - 80 + q * 120], [620 + q * 30, GR - 80 + q * 120]], { w: 2, col: '#c8a040', a: 0.5, pass2: false });
    for (const [x0, n] of [[-560, 4], [700, 5]]) for (let q = 0; q < n; q++) { const x = x0 + q * 160; push(x, GR + 20, 1); rect(-66, -200, 132, 140, { wash: '#a01c24', washA: 1, w: 2, col: L }); rect(-70, -70, 140, 50, { wash: '#8a1820', washA: 1, w: 2, col: L });
      for (const d of [-74, 64]) rect(d, -110, 12, 110, { wash: '#b8902a', washA: 1, w: 1.4, col: L }); pop(); }
    human(860, GR - 20, 0.82, t, { body: '#5a5a38', hat: 'cap', hatCol: '#4a4a2e', legs: '#3a3a2a', armR: stand(t) > 0.5 ? 'up' : 'hold', seed: 42680, face: t > EV.sy_7 ? 'shock' : 'calm', flip: -1 });
    human(1020, GR - 20, 0.8, t, { body: '#6a3a4a', hair: '#3a2010', legs: '#3a2a2a', armR: 'hold', seed: 42681, face: t > EV.sy_shost ? 'smile' : 'calm', flip: -1, long: 1 });
    push(1040, GR - 290, 0.8); rect(-20, -10, 40, 26, { wash: '#f4f0e8', washA: 1, w: 1, col: L }); pop();
    push(-360, GR + 20, 1); rect(-50, -230, 100, 60, { wash: SMC.paper, washA: 1, w: 1.6, col: L, rot: -0.2 }); txt('ПРОГРАММА', 0, -196, 14, { col: SMC.bordo, font: 'Osw' }); pop();
    lightPool(420, GR + 40, 300, 50, 'rgba(255,230,190,1)', 0.25); }
  function front(t) {                                                // край ложи и радиомикрофон
    push(-40, 1880, 1); shape([[-200, -80], [420, -60], [440, 200], [-200, 200]], { wash: '#b8902a', washA: 1, w: 2.6, col: L }); for (let q = 0; q < 6; q++) ell(q * 70 - 140, -20, 24, 18, { wash: '#f0c860', washA: 1, w: 1.4, col: L });
    push(260, -150, 1, 0.2); for (const d of [-26, 26]) ell(d, 0, 22, 30, { wash: '#2a2a2a', washA: 1, w: 1.6, col: L }); rect(-26, -10, 52, 20, { wash: '#b8902a', washA: 1, w: 1.2, col: L }); pop(); pop();
    push(920, 1980, 1); pencil([[0, 0], [0, -760]], { w: 14, col: '#3a3a3a', pass2: false }); for (const d of [-60, 60]) pencil([[0, -40], [d, 0]], { w: 8, col: '#3a3a3a', pass2: false });
    rect(-50, -940, 100, 180, { wash: '#8a8a8e', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 7; q++) pencil([[-40, -920 + q * 22], [40, -920 + q * 22]], { w: 2, col: '#4a4a4e', pass2: false });
    rect(-80, -760, 160, 46, { wash: '#c8281e', washA: 1, w: 2, col: L }); txt('РАДИО', 0, -728, 26, { col: '#fff', font: 'Osw' }); pop();
    if (t > EV.sy_7) for (let q = 0; q < 10; q++) { const ph = ((t - EV.sy_7) * 0.6 + q / 10) % 1, x = 540 + Math.sin(q * 2.3 + ph * 4) * 380, y = 1100 - ph * 900; txt(['♪', '♫', '♩'][q % 3], x, y, 50 + (q % 3) * 14, { col: '#f8e4a0', font: 'Osw', a: (1 - ph) * (t > EV.sy_kuy ? 1 : 0.6) }); }
    motes(24, [100, 300, 1000, 1300], '#fff2d0', t, 42690, { sp: 6, vx: 2, sz: 3, a: 0.45, wob: 10 }); }

  WORLD.symph = (t, u, cat) => {
    lay(30, () => hall(t)); lay(12, () => stage(t)); lay(5, () => stalls(t)); lay(1, () => { aisle(t); cat(); }); lay(0.62, () => front(t)); depthFog('#2a0a0c', 0.03);
  };
  DIR.symph = {
    outfit: 'soviet', light: { side: 1, rim: '#ffe8c0' }, grade: ['#5a1a1a', 0.06],
    hud: t => { if (t > EV.sy_shost && t < EV.sy_kuy) { const k = popK(t, EV.sy_shost, 0.3); push(500, 905, k, 0.03); rect(-280, -70, 560, 140, { wash: '#f2e8d0', washA: 0.97, w: 3, col: L }); txt('7-я СИМФОНИЯ', 0, -10, 48, { col: SMC.bordo, font: 'Osw' }); txt('Д. ШОСТАКОВИЧ', 0, 44, 32, { col: L, font: 'Osw' }); pop(); }
      if (t > EV.sy_kuy) { const k = popK(t, EV.sy_kuy, 0.3); push(500, 905, k, -0.03); rect(-300, -56, 600, 112, { wash: SMC.gold, washA: 0.97, w: 3, col: L }); txt('5 МАРТА 1942 · ПРЕМЬЕРА', 0, 14, 44, { col: L, font: 'Osw' }); pop(); } },
    act: () => [[S0.symph, 'awe'], [EV.sy_bolsh, 'talk'], [EV.sy_7, 'proud'], [EV.sy_shost, 'awe'], [EV.sy_kuy, 'laugh']],
    pose: (t, u, b) => { const bt = beat(t);
      return Object.assign(b, { x: 430, y: GR + 120, s: 0.86, look: t > EV.sy_kuy ? [0, -0.2] : [0.2, -0.8], point: t > EV.sy_bolsh && t < EV.sy_7,
        hand: t > EV.sy_kuy ? [60, -380 + Math.abs(Math.sin(t * 14)) * 30] : t > EV.sy_7 ? [170, -440 - bt * 60] : undefined, handF: t > EV.sy_kuy ? [-60, -380 + Math.abs(Math.sin(t * 14)) * 30] : t > EV.sy_7 ? [-150, -420 + bt * 50] : undefined,
        nod: t > EV.sy_7 && t < EV.sy_kuy ? bt * 0.3 : 0 }); },
    cam: () => [[S0.symph, 540, 920, -0.1], [EV.sy_bolsh, 540, 900, -0.04], [EV.sy_7, 540, 860, 0.1], [EV.sy_shost, 520, 900, 0.06], [EV.sy_kuy, 540, 960, -0.06], [S1.symph, 540, 980, 0.02]]
  };
  TRANS_IN.symph = { a: 0.2, b: 0.4, fx(k, t, A, B) { const e = sm(k), cx = 160, cy = 420, R = e * 2300;   // звуковая волна из рупора
    scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.283); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); for (let q = 0; q < 4; q++) { const rr = R - q * 70; if (rr <= 0) continue; ctx.strokeStyle = `rgba(248,228,160,${0.8 - q * 0.18})`; ctx.lineWidth = 16 - q * 3; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 6.283); ctx.stroke(); }
      ctx.translate(cx, cy); ctx.rotate(0.5); ctx.fillStyle = '#4a4a4e'; ctx.strokeStyle = '#160f0a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-90, -24); ctx.lineTo(60, -90); ctx.lineTo(60, 90); ctx.lineTo(-90, 24); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }); } };
})();
