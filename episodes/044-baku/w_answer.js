/* 044 — сцена `answer` (s7, 27.11.1895, ОТВЕТ): «А Нобелевка? Альфред Нобель — акционер фирмы братьев. Двенадцать процентов фонда премии — отсюда.»
   Шведско-норвежский клуб в Париже, вечер подписания завещания. Главный свет — камин слева: тёплый оранжевый, длинные тени вправо, остальной
   зал тонет в темноте; в окне — синие крыши Парижа и Эйфелева башня. Альфред Нобель за столом с пером и завещанием, за ним четыре свидетеля,
   официант с подносом, члены клуба в креслах с газетами, собака у камина. На «Альфред» — табличка-имя, на «акционер» Том шлёпает на стол
   акцию «Бранобеля» (с вышкой на виньетке), на «Двенадцать» (ОТВЕТ) — диаграмма фонда ≈ 31 млн крон, ломтик 12 % = 3,84 млн, на «отсюда.»
   — штамп «НЕФТЬ БАКУ» прямо на ломтик (как в хуке). Переход — капля чернил с пера падает и расплывается кляксой, открывая 1895. */
(() => {
  const L = BKC.ink;
  EV.an_q = wtk('s7', 'Нобелевка?'); EV.an_alf = wtk('s7', 'Альфред'); EV.an_share = wtk('s7', 'акционер'); EV.an_bro = wtk('s7', 'братьев.');
  EV.answer = wtk('s7', 'Двенадцать'); EV.an_fund = wtk('s7', 'фонда'); EV.an_here = wtk('s7', 'отсюда.');
  KEYW.push('Нобелевка?', 'акционер', 'Двенадцать', 'отсюда.'); SHAKES.push([EV.an_share + 0.12, 0.14, 6], [EV.an_here + 0.1, 0.18, 7]);
  const slap = t => t > EV.an_share ? sm(clamp((t - EV.an_share) / 0.25)) : 0, FX = 40, FY = 1420;            // камин

  function window_(t) { vgrad(-300, 1400, ['#0e1430', '#1e2a50', '#3a4a70'], 1); const r = rng(45000); for (let q = 0; q < 30; q++) { ctx.fillStyle = 'rgba(240,240,255,0.6)'; ctx.fillRect(r() * 1500 - 200, r() * 700, 3, 3); }
    for (let q = 0; q < 9; q++) { const x = 300 + q * 120, h = 120 + (q % 3) * 40; rect(x, 1180 - h, 110, h, { wash: '#1a2238', washA: 1, w: 1.2, col: '#0a0e1a' }); poly([[x - 6, 1180 - h], [x + 55, 1180 - h - 40], [x + 116, 1180 - h]], { wash: '#2a3450', washA: 1, w: 1.2, col: '#0a0e1a' }); for (let k = 0; k < 3; k++) rect(x + 12 + k * 32, 1200 - h, 16, 22, { wash: (q + k) % 3 ? '#ffd890' : '#141a2a', washA: 1, w: 1, col: '#0a0e1a' }); }
    push(980, 1180, 0.9); pencil([[-90, 0], [0, -520], [90, 0]], { w: 8, col: '#5a4a3a', pass2: false }); for (let q = 1; q < 6; q++) pencil([[-90 + q * 15, -q * 86], [90 - q * 15, -q * 86]], { w: 4, col: '#5a4a3a', pass2: false }); pencil([[-46, -200], [0, -150], [46, -200]], { w: 5, col: '#5a4a3a', pass2: false }); ell(0, -530, 6, 6, { wash: '#ffcf6a', washA: 1, line: false }); pop(); }
  function room(t) {                                                         // стена клуба: панели, окно, шкафы с книгами, картины, часы, камин
    const w = rect(-600, -600, 2300, 2300, { wash: '#3a2420', washA: 1, w: 2, col: L }); rect(-600, 380, 2300, 40, { wash: '#5a3a28', washA: 1, w: 2, col: L }); hatch(w.path, w.bb, { gap: 18, ang: 0, col: '#1a0e0a', a: 0.3, w: 1.2 });
    for (let q = 0; q < 8; q++) rect(-380 + q * 240, 1240, 200, 330, { wash: '#4a2c22', washA: 1, w: 1.6, col: L });
    ctx.save(); ctx.beginPath(); ctx.rect(560, 640, 420, 560); ctx.clip(); window_(t); ctx.restore(); rect(560, 640, 420, 560, { wash: 'rgba(0,0,0,0)', washA: 0, w: 10, col: '#5a3a28' }); pencil([[770, 640], [770, 1200]], { w: 8, col: '#5a3a28', pass2: false }); pencil([[560, 920], [980, 920]], { w: 8, col: '#5a3a28', pass2: false });
    for (const sd of [520, 1010]) blob([[sd - 40, 600], [sd + 40, 600], [sd + 60, 1260], [sd - 50, 1260]], { wash: '#6a1a22', washA: 1, w: 2, col: L });
    for (let s = 0; s < 2; s++) { const x0 = s ? 1110 : -380; rect(x0, 620, 330, 620, { wash: '#2a1810', washA: 1, w: 2, col: L }); for (let r = 0; r < 5; r++) { pencil([[x0, 740 + r * 110], [x0 + 330, 740 + r * 110]], { w: 6, col: '#4a2e1e', pass2: false });
      for (let k = 0; k < 11; k++) { const rr = rng(45010 + s * 50 + r * 11 + k); rect(x0 + 10 + k * 29, 740 + r * 110 - 70 - rr() * 20, 24, 70 + rr() * 20, { wash: ['#6a2a1a', '#2a3a5a', '#3a4a2a', '#7a5a2a'][k % 4], washA: 1, w: 1, col: L }); } } }
    push(300, 860, 1); rect(-110, -80, 220, 80, { wash: '#6a8aa8', washA: 1, w: 2, col: L }); rect(-110, 0, 220, 80, { wash: '#4a6a3a', washA: 1, w: 2, col: L }); blob([[-110, 0], [-40, -50], [20, -20], [110, -60], [110, 0]], { wash: '#5a6a7a', washA: 1, w: 1.4, col: L }); pop(); rect(186, 776, 228, 168, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#c8a04a' });
    const fp = rect(FX - 200, FY - 330, 400, 330, { wash: '#7a6a5a', washA: 1, w: 2.4, col: L }); rect(FX - 230, FY - 360, 460, 40, { wash: '#8a7a6a', washA: 1, w: 2, col: L }); rect(FX - 130, FY - 240, 260, 240, { wash: '#1a0a04', washA: 1, w: 2, col: L });
    gasFlame(FX - 50, FY - 10, 0.5, t, 45020); gasFlame(FX + 50, FY - 10, 0.42, t, 45021); for (let q = 0; q < 3; q++) pencil([[FX - 90 + q * 60, FY - 6], [FX - 40 + q * 60, FY - 20]], { w: 12, col: '#3a1a0a', pass2: false });
    push(FX + 120, FY - 400, 1); rect(-40, -60, 80, 60, { wash: '#c8a04a', washA: 1, w: 2, col: L }); ell(0, -34, 20, 20, { wash: '#f4ece0', washA: 1, w: 1.4, col: L }); pencil([[0, -34], [0, -48]], { w: 2, col: L, pass2: false }); pencil([[0, -34], [10, -30]], { w: 2, col: L, pass2: false }); pop();
    glow(FX, FY - 120, 360, 'rgba(255,150,60,1)', 0.35); lightPool(FX + 300, FY + 40, 700, 90, '#ff9a4a', 0.35); }
  function members(t) {                                                      // кресла с газетами, официант, собака, глобус, напольная лампа (не горит)
    for (const [x, fl, c] of [[280, 1, '#6a1a1a'], [1200, -1, '#1a3a2a']]) { push(x, 1600, 0.7, 0, fl); blob([[-110, 0], [-120, -180], [-60, -240], [60, -240], [110, -180], [110, 0]], { wash: c, washA: 1, w: 2, col: L }); rect(-130, -120, 260, 60, { wash: c, washA: 1, w: 2, col: L }); pop(); }
    human(290, 1580, 0.55, t, { body: '#24242c', legs: '#1a1a20', skin: '#e0b898', hair: '#8a8a8a', beard: 1, armR: 'hold', seed: 45030, face: 'calm' }); push(320, 1450, 0.8, 0.1); rect(-60, -50, 120, 90, { wash: '#efe6d2', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 5; q++) pencil([[-48, -30 + q * 14], [48, -30 + q * 14]], { w: 2, col: '#6a6050', pass2: false }); pop();
    human(1190, 1580, 0.55, t, { body: '#2a2a34', legs: '#1a1a20', skin: '#e0b898', hair: '#3a2a1a', beard: 0, armR: 'hold', seed: 45031, face: t > EV.an_here ? 'happy' : 'calm', flip: -1 });
    human(980, 1600, 0.6, t, { body: '#f0ece2', legs: '#1a1a1e', skin: '#e0b898', hair: '#2a1a10', armR: 'hold', seed: 45032, face: 'calm', flip: -1 }); push(940, 1380, 0.8); ell(0, 0, 60, 12, { wash: '#c8c8d0', washA: 1, w: 1.6, col: L }); for (const dx of [-24, 0, 24]) rect(dx - 8, -40, 16, 40, { wash: '#c8e0e8', washA: 0.8, w: 1.2, col: L }); pop();
    push(FX + 240, 1600, 0.45); blob([[-80, 0], [-70, -50], [30, -60], [80, -40], [90, 0]], { wash: '#8a5a2a', washA: 1, w: 2, col: L }); ell(90, -56, 24, 20, { wash: '#8a5a2a', washA: 1, w: 1.8, col: L }); pop();
    push(1100, 1300, 0.8); ell(0, -60, 60, 60, { wash: '#c8a86a', washA: 1, w: 2, col: L }); pencil([[-60, -60], [60, -60]], { w: 2, col: L, pass2: false }); pencil([[0, 0], [0, 40]], { w: 6, col: '#4a2e1a', pass2: false }); pop();
    const rug = shape([[-400, 1640], [1500, 1640], [1500, 1760], [-400, 1760]], { wash: '#6a1a22', washA: 1, w: 2, col: L }); for (let q = 0; q < 10; q++) poly([[-300 + q * 190, 1700], [-260 + q * 190, 1670], [-220 + q * 190, 1700], [-260 + q * 190, 1730]], { wash: BKC.gold, washA: 0.8, w: 1.2, col: L }); }
  function table(t) {                                                        // стол подписания: Нобель с пером, завещание, чернильница, свидетели, акция «Бранобеля»
    const s = slap(t);
    for (const [x, c, bd] of [[540, '#2a2a34', 1], [650, '#1e1e26', 0], [930, '#2a2430', 1], [1050, '#24242c', 0]]) human(x, 1690, 0.9, t, { body: c, legs: '#16161c', skin: '#e8c4a4', hair: ['#5a4a3a', '#2a1a10', '#8a8a8a', '#3a2a1a'][x % 4], beard: bd, armR: t > EV.answer ? 'point' : 'hold', seed: 45040 + x, face: t > EV.answer ? 'shock' : 'calm', flip: x > 800 ? -1 : 1 });
    human(790, 1770, 1.0, t, { body: '#1a1a22', bodyD: '#0a0a10', legs: '#14141a', skin: '#ecccb0', hair: '#c8c8c8', beard: 1, armR: 'hold', prop: 'scroll', seed: 45050, face: t > EV.an_here ? 'happy' : 'calm' });
    if (t > EV.an_alf) { const k = popK(t, EV.an_alf, 0.3); push(790, 1240, k, -0.03); rect(-170, -26, 340, 52, { wash: '#efe2c0', washA: 1, w: 2.2, col: L }); txt('АЛЬФРЕД НОБЕЛЬ', 0, 2, 32, { col: '#2a1608', font: 'Osw' }); pencil([[0, 26], [0, 70]], { w: 3, col: L, pass2: false }); pop(); }
    const fl = rect(-600, 1760, 2300, 900, { wash: '#4a2e1e', washA: 1, w: 2, col: L }); for (let q = 0; q < 14; q++) pencil([[-600 + q * 170, 1760], [-900 + q * 210, 2660]], { w: 2, col: '#1e120a', a: 0.6, pass2: false }); shadeG(fl.path, 0, 1760, 0, 2500, '#0a0604', 0.5);
    const tb = shape([[400, 1720], [1200, 1720], [1260, 1820], [340, 1820]], { wash: '#5a3a24', washA: 1, w: 2.4, col: L }); shadeG(tb.path, 340, 0, 1260, 0, '#1a0a04', 0.35); rect(340, 1820, 920, 36, { wash: '#3a2414', washA: 1, w: 2, col: L }); for (const x of [380, 1220]) rect(x - 16, 1856, 32, 300, { wash: '#3a2414', washA: 1, w: 1.8, col: L });
    push(800, 1770, 1.2, -0.05); rect(-110, -24, 220, 48, { wash: '#f2ead6', washA: 1, w: 1.6, col: L }); txt('ЗАВЕЩАНИЕ', 0, -4, 20, { col: '#3a2410', font: 'Osw' }); for (let q = 0; q < 2; q++) pencil([[-90, 10 + q * 8], [90, 10 + q * 8]], { w: 1.4, col: '#7a6a50', pass2: false }); pop();
    rect(960, 1730, 40, 34, { wash: '#1a1a2a', washA: 1, w: 1.6, col: L }); pencil([[980, 1730], [1016, 1660]], { w: 3, col: '#e8e0d0', pass2: false });
    for (const x of [470, 1150]) { pencil([[x, 1730], [x, 1630]], { w: 6, col: '#c8a04a', pass2: false }); ell(x, 1630, 14, 6, { wash: '#c8a04a', washA: 1, w: 1.2, col: L }); }
    if (s > 0) { push(lerp(380, 580, s), lerp(1500, 1770, s), lerp(1.6, 1.1, s), lerp(-0.6, 0.06, s)); rect(-140, -46, 280, 92, { wash: '#e8dcb8', washA: 1, w: 3, col: '#6a4a1a' }); rect(-130, -38, 260, 76, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#a07a3a' });
      txt('АКЦИЯ «БРАНОБЕЛЬ»', 30, -14, 22, { col: '#3a2410', font: 'Osw' }); txt('БАКУ', 30, 16, 20, { col: '#a02a1a', font: 'Osw' }); derrickBK(-96, 34, 0.12, t, { wood: '#5a3a1a' }); pop(); }
    castShadow(790, 1770, 160, 260, 1.0, 0.35); castShadow(540, 1690, 100, 200, 1.0, 0.3); }
  function front(t) { push(0, 260, 1); push(1140, 1960, 1.5, 0, -1); blob([[-110, 0], [-120, -180], [-60, -240], [60, -240], [110, -180], [110, 0]], { wash: '#2a0a0e', washA: 1, w: 2, col: L }); pop();
    push(-40, 1940, 1.4); rect(-60, -40, 120, 40, { wash: '#3a2414', washA: 1, w: 1.6, col: L }); for (const dx of [-30, 20]) { blob([[dx - 14, -40], [dx - 18, -110], [dx - 6, -140], [dx + 6, -140], [dx + 18, -110], [dx + 14, -40]], { wash: '#2a4a3a', washA: 0.9, w: 1.4, col: L }); } pop(); pop(); }
  function pie(t) { if (t < EV.answer - 0.05) return; const k = popK(t, EV.answer - 0.05, 0.35), f = sm(clamp((t - EV.answer) / 0.5)); push(620, 850, 0.78 * k, -0.02); const R = 130;
    rect(-270, -230, 540, 470, { wash: 'rgba(16,10,8,0.92)', washA: 1, w: 3, col: BKC.gold }); txt('ФОНД ПРЕМИИ ≈ 31 МЛН КРОН', 0, -190, 32, { col: BKC.paper, font: 'Osw' });
    ell(0, -20, R, R, { wash: '#c8a04a', washA: 1, w: 3, col: L }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.283; pencil([[0, -20], [Math.cos(a) * R, -20 + Math.sin(a) * R]], { w: 1.4, col: '#8a6a2a', a: 0.6, pass2: false }); }
    const a0 = -Math.PI / 2, a1 = a0 + 0.12 * 6.283 * f, off = 22 * f, mx = Math.cos((a0 + a1) / 2) * off, my = Math.sin((a0 + a1) / 2) * off;
    ctx.save(); ctx.beginPath(); ctx.moveTo(mx, -20 + my); ctx.arc(mx, -20 + my, R + 6, a0, a1); ctx.closePath(); ctx.fillStyle = '#120a06'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = BKC.fire; ctx.stroke(); ctx.restore();
    txt('12 %', 70, -110, 46, { col: BKC.fireL, font: 'Osw', a: f }); txt('3,84 МЛН КРОН — АКЦИИ «БРАНОБЕЛЯ»', 0, 150, 28, { col: '#ffcf6a', font: 'Osw', a: f });
    if (t > EV.an_here) { const kk = popK(t, EV.an_here, 0.25); push(70, -80, 1.6 - 0.6 * kk, -0.2); rect(-130, -34, 260, 68, { wash: 'rgba(16,10,8,0.85)', washA: 1, w: 5, col: BKC.red }); txt('НЕФТЬ БАКУ', 0, 2, 40, { col: BKC.fireL, font: 'Osw' }); pop(); }
    pop(); }

  WORLD.answer = (t, u, cat) => {
    lay(12, () => room(t)); lay(4, () => members(t)); lay(1.3, () => table(t)); lay(1, () => { cat(); castShadow(300, 1760, 110, 260, 1.0, 0.35); }); lay(0.6, () => front(t));
    lay(2.5, () => motes(26, [-200, 700, 1000, 1700], '#ffb070', t, 45060, { sp: -20, vx: 8, sz: 3, a: 0.6, wob: 10 }));
    scr(() => moodDark(150, 1200, 500, 1400, '#06030a', 0.5)); depthFog('#2a1a1a', 0.04);
  };
  DIR.answer = {
    outfit: 'victorian', light: { side: -1, rim: '#ffa050' }, grade: ['#5a2a1a', 0.05],
    hud: t => { pie(t); },
    act: () => [[S0.answer, 'curious'], [EV.an_alf, 'talk'], [EV.an_share, 'grin'], [EV.answer, 'proud'], [EV.an_here, 'laugh']],
    pose: (t, u, b) => { const w = sm(clamp((u - 0.05) / 0.3)), sl = t > EV.an_share - 0.25 && t < EV.an_share + 0.15;
      return Object.assign(b, { x: lerp(120, 300, w), y: 1760, s: 0.88, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.answer ? [0.7, -0.6] : [0.9, 0.1],
        hand: sl ? [220, -260] : t > EV.answer ? [220, -470] : t < EV.an_share - 0.25 && t > EV.an_alf - 0.3 ? [170, -420] : [150, -300], point: t > EV.answer,
        squash: sl ? 0.05 : 0, tailUp: t > EV.an_here }); },
    cam: () => [[S0.answer, 640, 1180, 0.0], [EV.an_alf, 720, 1170, 0.08], [EV.an_share, 580, 1200, 0.1], [EV.answer - 0.1, 600, 1130, -0.02], [EV.an_here, 600, 1120, 0.0], [S1.answer, 590, 1120, 0.04]]
  };
  TRANS_IN.answer = { a: 0.0, b: 0.45, fx(k, t, A, B) { const e = sm(k), cx = W * 0.55, cy = H * 0.45;   // капля чернил падает и расплывается кляксой
    scr(() => { ctx.drawImage(A, 0, 0); const dropY = lerp(-120, cy, clamp(e / 0.3)); if (e < 0.3) { ctx.fillStyle = '#0a0a18'; ctx.beginPath(); ctx.ellipse(cx, dropY, 34, 50, 0, 0, 6.3); ctx.fill(); }
      else { const r = (e - 0.3) / 0.7 * 1500, rr = rng(45070); ctx.save(); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, rad = r * (0.85 + 0.3 * rr()); i ? ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad) : ctx.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); } ctx.closePath();
        ctx.fillStyle = '#0a0a18'; ctx.fill(); ctx.clip(); ctx.globalAlpha = clamp((e - 0.45) / 0.4); ctx.drawImage(B, 0, 0); ctx.restore();
        for (let i = 0; i < 14; i++) { const a = rr() * 6.283, d = r * (1 + rr() * 0.3); ctx.fillStyle = '#0a0a18'; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 10 + rr() * 26, 0, 6.3); ctx.fill(); } } }); } };
})();
