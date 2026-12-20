/* L01 — XIX век на месте событий (часть 2): отмена крепостного права, бомба 1881, перепись 1897.
   manifest: 0 — рваный сплит «у них пароход и паровоз / у нас парус и лошадь»; 1 — Александр II подписывает манифест (≈90 лет откладывали);
     2 — сельская церковь: священник читает манифест, шапки долой, счётчик 23 000 000+; 3 — «с подвохом»: квитанция выкупа на 49 лет разматывается и засыпает Тома.
   bomb: 0 — набережная канала, зима 1881, карета с казачьим конвоем; «бомба» — вспышка и дым (без жертв в кадре); 1 — Александр III скатывает ковёр «РЕФОРМЫ»;
     2 — крестьянин: цепи разбиты, но к ноге прикована гиря «ДОЛГ · 49 ЛЕТ» (трещина 6).
   census: улица села, переписчик с книгой, очередь; Том опирается на телеграфный столб — разряд (шерсть дыбом, копоть); инфографика 125 млн · 1 из 5 · 9 из 10. */
(() => {
  const L = L1.ink;
  const cut = (t, tc) => { const a = 1 - Math.abs(t - tc) / 0.14; if (a > 0) scr(() => { ctx.save(); ctx.globalAlpha = a * 0.75; ctx.fillStyle = '#fff6e4'; ctx.fillRect(0, 0, W, H); ctx.restore(); }); };
  const peas = (x, y, s, t, i, o = {}) => human(x, y, s, t, Object.assign({ body: ['#f2ece0', '#8a6a4a', '#6a5a4a', '#c83a2a', '#3a5a8a'][i % 5], bodyD: '#5a4a3a', skin: ['#e0b494', '#d8a882', '#e8c4a0'][i % 3], hat: i % 4 === 3 ? 'scarf' : i % 2 ? 'cap' : 'fur', hatCol: ['#5a4a3a', '#3a2a1a', '#e8c030', '#c83a2a'][i % 4], long: i % 4 === 3 ? 1 : 0, legs: '#4a3a2a', beard: i % 4 === 3 ? null : i % 3 ? 'long' : 'short', seed: 8100 + i, face: 'calm' }, o));
  function izba(x, y, s, t, seed = 1, smoke = true) { push(x, y, s); rect(-130, -160, 260, 160, { wash: '#8a6a44', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 7; q++) pencil([[-130, -150 + q * 22], [130, -150 + q * 22]], { w: 2, col: '#5a3a1a', a: 0.7, pass2: false });
    poly([[-160, -160], [0, -270], [160, -160]], { wash: '#a89058', washA: 1, w: 2.4, col: '#4a3a14' }); for (let q = 0; q < 8; q++) pencil([[-150 + q * 40, -160], [-50 + q * 14, -260]], { w: 1.6, col: '#6a5a24', a: 0.6, pass2: false });
    for (const d of [-1, 1]) { rect(d * 70 - 26, -120, 52, 50, { wash: '#f2c860', washA: 0.85, w: 2, col: L }); rect(d * 70 - 34, -128, 68, 10, { wash: '#f2ece0', washA: 1, w: 1.4, col: L }); }
    if (smoke) for (let q = 0; q < 3; q++) { const ph = (t * 0.3 + q / 3 + seed * 0.17) % 1; ell(70, -300 - ph * 160, 18 + ph * 36, 14 + ph * 24, { wash: '#d8d8d8', washA: 0.45 * (1 - ph), line: false }); } rect(50, -300, 30, 60, { wash: '#6a4a2a', washA: 1, w: 1.6, col: L }); pop(); }
  function church(x, y, s) { push(x, y, s); rect(-150, -260, 300, 260, { wash: '#f2ece0', washA: 1, w: 2.4, col: '#4a3a2a' }); rect(-60, -420, 120, 160, { wash: '#f2ece0', washA: 1, w: 2, col: '#4a3a2a' }); ell(0, -450, 56, 64, { wash: '#3a7a5a', washA: 1, w: 2.4, col: '#0a2a1a' });
    pencil([[0, -514], [0, -580]], { w: 5, col: '#d8a838', pass2: false }); pencil([[-16, -560], [16, -560]], { w: 5, col: '#d8a838', pass2: false }); rect(-30, -360, 60, 60, { wash: '#2a2a30', washA: 1, w: 2, col: L }); rect(-50, -140, 100, 140, { wash: '#5a3a1a', washA: 1, w: 2, col: L });
    for (const d of [-1, 1]) rect(d * 100 - 20, -220, 40, 70, { wash: '#7ab0d8', washA: 1, w: 2, col: L }); pop(); }

  // ================= manifest
  EV.mf_lag = wtk('f3', 'отстала.'); EV.mf_alex = wtk('f3', 'Александр'); EV.mf_90 = wtk('f3', 'девяносто'); EV.mf_61 = wtk('f4', 'шестьдесят'); EV.mf_abol = wtk('f4', 'отменено.'); EV.mf_23 = wtk('f4', 'двадцати');
  EV.mf_catch = wtk('f5', 'подвохом:'); EV.mf_buy = wtk('f5', 'выкуп,'); EV.mf_49 = wtk('f5', 'сорок');
  const mfShot = t => t < EV.mf_alex - 0.05 ? 0 : t < EV.mf_61 - 0.05 ? 1 : t < EV.mf_catch - 0.05 ? 2 : 3;
  function tornSplit(t, fa, fb, x0) { const r = rng(8111), P = [[x0, -20]]; for (let y = 0; y < H + 40; y += 40) P.push([x0 + (r() - 0.5) * 50, y]); const clipL = () => { ctx.beginPath(); ctx.moveTo(-10, -20); P.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(-10, H + 40); ctx.closePath(); };
    scr(() => { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); fb(); ctx.restore(); ctx.save(); clipL(); ctx.clip(); fa(); ctx.restore(); ctx.save(); ctx.strokeStyle = '#f6ecd6'; ctx.lineWidth = 14; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }); }
  function steamer(x, y, s, t) { push(x, y + Math.sin(t * 1.4) * 4, s); blob([[-220, -20], [220, -30], [180, 40], [-180, 40]], { wash: '#2a2a30', washA: 1, w: 2.4, col: '#000' }); rect(-40, -150, 50, 130, { wash: '#1a1a1a', washA: 1, w: 2, col: '#000' }); ell(80, -10, 60, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#5a3a1a' });
    for (let q = 0; q < 5; q++) { const ph = (t * 0.5 + q / 5) % 1; ell(-15 - ph * 200, -170 - ph * 120, 30 + ph * 60, 22 + ph * 40, { wash: '#4a4a4a', washA: 0.6 * (1 - ph), line: false }); } pop(); }
  function sailer(x, y, s, t) { push(x, y + Math.sin(t * 1.1) * 5, s); blob([[-200, -20], [200, -30], [160, 40], [-160, 40]], { wash: '#6a4a24', washA: 1, w: 2.4, col: L }); for (const mx of [-60, 60]) { pencil([[mx, -20], [mx, -300]], { w: 6, col: '#3a2a1a', pass2: false }); for (let q = 0; q < 3; q++) blob([[mx - 70, -60 - q * 80], [mx + 70, -60 - q * 80], [mx + 60, -120 - q * 80], [mx - 60, -120 - q * 80]], { wash: '#efe6d2', washA: 1, w: 1.6, col: '#5a4a3a' }); } pop(); }
  function loco(x, y, s, t) { push(x, y, s); rect(-160, -110, 220, 90, { wash: '#2a2a2a', washA: 1, w: 2, col: '#000' }); rect(40, -170, 100, 150, { wash: '#3a2a2a', washA: 1, w: 2, col: '#000' }); rect(-150, -190, 40, 80, { wash: '#1a1a1a', washA: 1, w: 2, col: '#000' });
    for (const wx of [-120, -40, 80]) ell(wx, -10, 34, 34, { wash: '#b8281e', washA: 1, w: 3, col: '#000' }); for (let q = 0; q < 4; q++) { const ph = (t * 0.6 + q / 4) % 1; ell(-130 + ph * 120, -210 - ph * 120, 26 + ph * 50, 20 + ph * 36, { wash: '#e8e8e8', washA: 0.6 * (1 - ph), line: false }); } pop(); }
  function study(t) {
    lay(4, () => { vgrad(-400, 1400, ['#3a2a24', '#4a3428']); for (let x = -400; x < 2400; x += 160) rect(x, -100, 150, 1100, { wash: '#5a3a2a', washA: 1, w: 2, col: '#2a1a10' });
      push(560, 380, 1); rect(-300, -200, 600, 400, { wash: '#e8dcc0', washA: 1, w: 10, col: L1.gold }); miniBase(-280, -180, 560, 360, {}); histMini('R1895', -280, -180, 560, 360, L1.emp, 0.7, {}); pop();
      push(1300, 330, 1); rect(-110, -150, 220, 300, { wash: '#2a2420', washA: 1, w: 10, col: L1.gold }); ell(0, -40, 50, 60, { wash: '#e8c4a0', washA: 1, w: 2, col: L }); rect(-70, 20, 140, 110, { wash: '#2a3a5a', washA: 1, w: 2, col: L }); pop();
      push(1700, 520, 1); rect(-120, -360, 240, 460, { wash: '#1a2030', washA: 1, w: 8, col: '#5a3a2a' }); motes(20, [-110, -350, 110, 90], '#ffffff', t, 8120, { sp: 30, vx: -6, sz: 2.4, a: 0.7 }); pencil([[0, -360], [0, 100]], { w: 6, col: '#5a3a2a', pass2: false }); pop(); });
    lay(1.9, () => { vgrad(860, 1300, ['#5a3420', '#3a2014']); blob([[200, 900], [1500, 890], [1650, 1100], [100, 1110]], { wash: '#7a1e22', washA: 0.9, w: 2, col: '#3a0a0a' }); });
    lay(1.45, () => { push(760, 990, 1); rect(-260, -200, 520, 30, { wash: '#4a2a14', washA: 1, w: 2.4, col: L }); for (const d of [-1, 1]) rect(d * 230 - 20, -170, 40, 170, { wash: '#4a2a14', washA: 1, w: 2, col: L }); rect(-200, -230, 180, 30, { wash: '#f2e6c8', washA: 1, w: 2, col: L });
        push(60, -232, 1); rect(-80, -10, 160, 14, { wash: '#f2e6c8', washA: 1, w: 2, col: L }); pop(); candle(200, -200, 1.1, t, 2, 1); ell(-120, -236, 26, 10, { wash: '#2a2a2a', washA: 1, w: 1.6, col: L }); pop();
      human(860, 900, 1.05, t, { body: '#2a3a5a', bodyD: '#121a30', trim: '#d8a838', skin: '#ecc8a0', legs: '#2a2a2a', hair: '#7a5a3a', beard: 'short', armR: 'hold', prop: 'paper', seed: 8130, face: 'calm' }); human(1160, 990, 0.95, t, { body: '#1a1a1a', trim: '#d8a838', skin: '#ecc8a0', legs: '#1a1a1a', armR: 'hold', prop: 'scroll', seed: 8131, face: 'calm', flip: -1 }); });
    lay(1.6, () => { glow(960, 770, 460, 'rgba(255,200,130,1)', 0.4); motes(16, [300, 300, 1500, 900], '#ffd8a0', t, 8132, { sp: 4, vx: 3, sz: 2.2, a: 0.4, add: true }); });
    lay(0.72, () => { blob([[-200, -100], [160, -100], [120, 400], [200, 1200], [-200, 1200]], { wash: '#5a1a14', washA: 1, w: 3, col: '#1a0404' }); push(1880, 1100, 1); rect(-100, -200, 200, 200, { wash: '#4a2a14', washA: 1, w: 3, col: L }); rect(-60, -260, 50, 60, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); pop(); });
  }
  function village(t, sh) {
    lay(8, () => { vgrad(-400, 1300, ['#9ab8d8', '#cfdcea', '#f2e8d4']); glow(1600, 160, 500, 'rgba(255,240,210,1)', 0.4); for (let q = 0; q < 4; q++) ell(200 + q * 560, 160 + (q % 2) * 60, 230, 50, { wash: '#ffffff', washA: 0.7, line: false }); });
    lay(4.5, () => { sil([[-500, 760], [-500, 640], [600, 610], [1400, 640], [2500, 620], [2500, 760]], '#8aa07a', 1); for (let q = 0; q < 6; q++) izba(-200 + q * 420, 700, 0.5, t, q); vgrad(700, 860, ['#d8e0e4', '#c8d0d8']); });
    lay(2.6, () => { church(560, 860, 0.95); for (let q = 0; q < 3; q++) { const sw = Math.sin(t * 5 + q) * (t > EV.mf_abol ? 0.3 : 0); push(510 + q * 50, 440, 1, sw); ell(0, 0, 14, 18, { wash: '#c8a040', washA: 1, w: 1.6, col: L }); pop(); }
      human(560, 860, 0.75, t, { body: '#1a1a1a', skin: '#e8c4a0', hat: 'hood', hatCol: '#1a1a1a', long: 1, legs: '#1a1a1a', beard: 'long', hair: '#8a8a8a', armR: 'hold', prop: 'scroll', seed: 8140, face: 'calm' });
      izba(1300, 860, 0.8, t, 3); izba(1720, 860, 0.8, t, 4); });
    lay(1.9, () => { vgrad(860, 1300, ['#e8ecf0', '#b8c0c8']); for (let q = 0; q < 30; q++) ell((q * 113) % 2400 - 200, 900 + (q * 47) % 300, 26, 7, { wash: '#9aa4b0', washA: 0.6, line: false }); pencil([[-400, 1000], [2400, 960]], { w: 5, col: '#8a7a64', a: 0.6, pass2: false }); });
    lay(1.55, () => { const off = t > EV.mf_abol; for (let q = 0; q < 12; q++) { const x = 200 + q * 105 + (q % 2) * 20, y = 960 + (q % 3) * 14; peas(x, y, 0.82, t, q, { hat: off && q % 4 !== 3 ? null : undefined, armR: off ? (q % 3 ? 'up' : 'hold') : 'hold', prop: off && q % 4 !== 3 && q % 3 === 0 ? undefined : undefined, face: off ? 'smile' : 'calm', flip: q % 2 ? -1 : 1 }); } });
    lay(1.6, () => { motes(24, [0, 0, W, 1080], '#ffffff', t, 8150, { sp: 20, vx: -5, sz: 2.2, a: 0.45 }); rays(1600, 160, 2.6, 0.5, 1700, 'rgba(255,240,210,1)', 0.07, 5, t); });
    lay(0.72, () => { for (let q = 0; q < 6; q++) pencil([[-100 + q * 60, 1100], [-60 + q * 60, 860]], { w: 10, col: '#6a4a2a', pass2: false }); pencil([[-120, 900], [300, 880]], { w: 8, col: '#6a4a2a', pass2: false }); pencil([[-120, 980], [300, 960]], { w: 8, col: '#6a4a2a', pass2: false }); });
  }
  WORLD.manifest = (t, u, cat) => { const sh = mfShot(t);
    if (sh === 0) { const k = sm(clamp((t - S0.manifest - 0.2) / 0.6)), xs = lerp(W + 40, 960, k);
      tornSplit(t, () => { vgrad(0, H, ['#9ab0c8', '#c8d4dc', '#7a8aa0']); steamer(520, 640, 1.2, t); rect(0, 820, W, 260, { wash: '#6a7a5a', washA: 1, line: false }); pencil([[0, 880], [W, 880]], { w: 6, col: '#3a3a3a', pass2: false }); loco(500 + ((t - S0.manifest) * 160) % 600, 880, 0.9, t); bigT('У НИХ: ПАР', 520, 230, 70, '#ffffff', { k: popK(t, S0.manifest + 0.4, 0.35) }); },
        () => { vgrad(0, H, ['#c8b898', '#e8dcc0', '#a89878']); sailer(1420, 640, 1.2, t); rect(0, 820, W, 260, { wash: '#8a7a5a', washA: 1, line: false }); push(1300 + ((t - S0.manifest) * 50) % 300, 900, 0.9); horse(-200, 0, 1, t, { walk: t * 4 }); cart(0, 0, 1, t, {}); pop(); bigT('У НАС: ПАРУС', 1440, 230, 70, '#ffffff', { k: popK(t, EV.mf_lag - 0.2, 0.35) }); }, xs);
      lay(0.9, () => { cat(); }); }
    else if (sh === 1) { study(t); lay(1, () => { cat(); }); scr(() => { moodDark(W * 0.5, H * 0.6, 460, 1300, '#0a0604', 0.4); if (t > EV.mf_90) plaque(560, 250, 520, 100, 'ОТКЛАДЫВАЛИ ≈ 90 ЛЕТ', 'С ПУГАЧЁВА', { k: popK(t, EV.mf_90, 0.35), band: '#7a1a1a', size: 40, subSize: 20 }); }); }
    else { village(t, sh); lay(1, () => { castShadow(catPose('manifest', t, u).x, 1000, 110, 260, -0.8, 0.3, '#2a2a3a'); cat(); });
      scr(() => { moodDark(W * 0.5, H * 0.6, 520, 1300, '#0a0a14', 0.25);
        if (sh === 2) { bigT('1861', 400, 250, 120, '#ffe08a', { k: popK(t, EV.mf_61, 0.35) }); if (t > EV.mf_abol) plaque(920, 230, 560, 100, 'КРЕПОСТНОЕ ПРАВО ОТМЕНЕНО', '', { k: popK(t, EV.mf_abol, 0.35), band: '#2e5a3a', size: 36 });
          if (t > EV.mf_23) { const n = counterV(t, EV.mf_23, 1.2, 0, 23000000), k = popK(t, EV.mf_23, 0.35); bigT(fmtN(Math.round(n / 1e5) * 1e5) + '+', 760, 360, 74, '#ffffff', { k }); bigT('ЧЕЛОВЕК ПОЛУЧАЮТ СВОБОДУ', 760, 430, 30, '#ffe08a', { k }); } }
        if (sh === 3) { const k = popK(t, EV.mf_catch, 0.35); plaque(540, 200, 480, 110, 'С ПОДВОХОМ', t > EV.mf_buy ? 'ЗЕМЛЯ — ЗА ВЫКУП' : '', { k, band: '#7a1a1a', size: 50, subSize: 26 }); if (t > EV.mf_49) bigT('49 ЛЕТ', 1000, 210, 90, '#ffe08a', { k: popK(t, EV.mf_49, 0.3), rot: -0.05 }); } }); }
    cut(t, EV.mf_alex - 0.05); cut(t, EV.mf_61 - 0.05); cut(t, EV.mf_catch - 0.05);
  };
  DIR.manifest = { outfit: 'victorian', light: { side: 1, rim: '#ffe8c0' }, grade: ['#4a4a5a', 0.05],
    act: () => [[S0.manifest, 'annoyed'], [EV.mf_alex, 'suspicious'], [EV.mf_61, 'awe'], [EV.mf_abol, 'proud'], [EV.mf_catch, 'sideeye'], [EV.mf_49, 'shock'], [EV.mf_49 + 1.2, 'annoyed']],
    pose: (t, u, b) => { const sh = mfShot(t);
      if (sh === 0) return Object.assign(b, { x: 960, y: 1010, s: 0.9, flip: false, look: [t > EV.mf_lag - 0.2 ? 0.7 : -0.7, -0.2], hand: [130, -150], point: true });
      if (sh === 1) return Object.assign(b, { x: 1500, y: 1000, s: 0.95, flip: true, look: [0.7, -0.1] });
      if (sh === 2) return Object.assign(b, { x: 1520, y: 1000, s: 0.95, flip: true, look: [0.6, -0.3], noHat: t > EV.mf_abol, hand: t > EV.mf_abol ? [90, -300] : undefined, prop: t > EV.mf_abol ? undefined : undefined });
      return Object.assign(b, { x: 1500, y: 1000, s: 0.95, flip: true, look: [0.3, -0.7] }); },
    afterCat: (t, u, P) => { if (mfShot(t) !== 3) return; const k = clamp((t - EV.mf_buy) / 1.6); if (k <= 0) return; const [hx, hy] = headAt(P), top = lerp(-40, P.y - 60 - 300 * k, sm(clamp(k * 3)));
      push(hx + 160, 0, 1); pencil([[0, -40], [0, top]], { w: 1, col: L, pass2: false }); rect(-70, -40, 140, top + 40, { wash: '#f6f2ea', washA: 1, w: 2, col: L }); for (let y = 0; y < top; y += 26) { pencil([[-56, y], [40, y]], { w: 1.4, col: '#8a8a8a', pass2: false }); } pop();
      for (let q = 0; q < 9; q++) { const pk = clamp(k * 1.4 - q * 0.08); if (pk <= 0) continue; const x = P.x - 160 + q * 40, y = P.y - pk * (60 + (q % 4) * 70); ell(x, y, 90, 30 + (q % 3) * 10, { wash: '#f6f2ea', washA: 1, w: 2, col: L }); pencil([[x - 60, y], [x + 50, y - 4]], { w: 1.2, col: '#8a8a8a', pass2: false }); }
      if (k > 0.5) txt('ИТОГО: 49 ЛЕТ', P.x, P.y - 200, 26, { font: 'Osw', col: L1.red, a: clamp((k - 0.5) * 3) }); },
    cam: () => [[S0.manifest, 960, 540, 0], [EV.mf_alex - 0.06, 960, 540, 0.04], [EV.mf_alex - 0.04, 900, 540, 0.04], [EV.mf_61 - 0.06, 1000, 520, 0.14], [EV.mf_61 - 0.04, 900, 540, 0.03], [EV.mf_catch - 0.06, 1000, 540, 0.1],
      [EV.mf_catch - 0.04, 1200, 540, 0.12], [EV.mf_49, 1340, 540, 0.22, 'x'], [S1.manifest, 1360, 540, 0.24]] };
  TRANS_IN.manifest = TR.tear(17);

  // ================= bomb
  EV.bm_81 = wtk('f6', 'восемьдесят'); EV.bm_kill = wtk('f6', 'убивает'); EV.bm_bomb = wtk('f6', 'бомба'); EV.bm_son = wtk('f6', 'сын'); EV.bm_roll = wtk('f6', 'сворачивает.');
  EV.bm_crack = wtk('f7', 'Трещина'); EV.bm_late = wtk('f7', 'запоздали.'); EV.bm_free = wtk('f7', 'свободен'); EV.bm_debt = wtk('f7', 'долгах');
  SHAKES.push([EV.bm_bomb, 0.35, 14]);
  const bmShot = t => t < EV.bm_son - 0.05 ? 0 : t < EV.bm_crack - 0.05 ? 1 : 2;
  function canal(t) { const bang = t > EV.bm_bomb, sk = clamp((t - EV.bm_bomb) / 2.5);
    lay(8, () => { vgrad(-400, 1300, ['#a8b0c0', '#d0d4dc', '#eceae4']); });
    lay(4.5, () => { rect(-500, 360, 3000, 440, { wash: '#c8b8a0', washA: 1, w: 2.4, col: '#3a3024' }); windows(-460, 400, 2900, 340, 28, 3, 8160, 0.15, '#e8d8b0', '#e8d8b0', 0.7); for (let x = -460; x < 2500; x += 300) rect(x, 340, 200, 20, { wash: '#e8dcc8', washA: 1, w: 1.6, col: '#3a3024' }); vgrad(780, 860, ['#6a7a8a', '#5a6a7a']); for (let q = 0; q < 12; q++) pencil([[-300 + q * 220, 810 + (q % 3) * 14], [-220 + q * 220, 810 + (q % 3) * 14]], { w: 3, col: '#d8e4ec', a: 0.5, pass2: false }); });
    lay(2.4, () => { for (let x = -400; x < 2400; x += 40) pencil([[x, 880], [x, 820]], { w: 3, col: '#1a1a1a', pass2: false }); pencil([[-400, 822], [2400, 822]], { w: 5, col: '#1a1a1a', pass2: false }); for (let x = -400; x < 2400; x += 280) { pencil([[x, 880], [x, 660]], { w: 6, col: '#1a1a1a', pass2: false }); rect(x - 16, 640, 32, 30, { wash: '#f2e8c8', washA: 0.7, w: 2, col: '#1a1a1a' }); }
      for (let q = 0; q < 10; q++) human(-100 + q * 230, 900, 0.58, t, { body: ['#2a2a2a', '#5a4a3a', '#3a3a4a'][q % 3], skin: '#e4bc98', hat: q % 2 ? 'fur' : 'brim', hatCol: '#1a1a1a', long: q % 3 === 2 ? 1 : 0, legs: '#2a2a2a', armR: bang ? 'up' : 'hold', seed: 8170 + q, face: bang ? 'shock' : 'calm', flip: bang ? -1 : 1 }); });
    lay(1.9, () => { vgrad(880, 1300, ['#e8ecf0', '#b8c0c8']); for (let q = 0; q < 40; q++) ell((q * 113) % 2400 - 200, 920 + (q * 47) % 300, 28, 7, { wash: '#9aa4b0', washA: 0.6, line: false }); });
    lay(1.45, () => { const cx = bang ? 760 : lerp(200, 760, clamp((t - S0.bomb) / (EV.bm_bomb - S0.bomb)));
      if (sk < 0.4) { push(cx, 980, 1); horse(-330, 0, 1, t, { walk: bang ? 0 : t * 7, col: '#1a1a1a' }); horse(-230, 10, 1, t, { walk: bang ? 0 : t * 7 + 1, col: '#2a2020' }); rect(-150, -260, 300, 200, { wash: '#1a1a24', washA: 1, w: 2.4, col: '#000' }); rect(-110, -230, 90, 80, { wash: '#5a6a7a', washA: 1, w: 2, col: L1.gold });
        for (const d of [-1, 1]) { ell(d * 110, -40, 60, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#3a2a1a' }); } push(0, -290, 0.6); MAPFLY.ICON.crown(); pop(); pop();
        for (let q = 0; q < 3; q++) { push(cx - 700 + q * 160 + (q > 1 ? 1050 : 0), 990, 0.85); human(10, -105, 0.8, t, { body: '#8a1a1a', bodyD: '#4a0a0a', trim: '#d8a838', skin: '#d8a882', hat: 'fur', hatCol: '#1a1a1a', legs: '#1a1a2a', armR: 'hold', prop: 'spear', seed: 8180 + q, face: bang ? 'shock' : 'calm' }); horse(0, 0, 1, t, { walk: bang ? 0 : t * 7 + q }); pop(); } }
      if (bang) { const f = sk; if (t - EV.bm_bomb < 0.2) glow(cx, 860, 900, 'rgba(255,250,235,1)', 1 - (t - EV.bm_bomb) / 0.2); for (let q = 0; q < 9; q++) { const a = q / 9 * 6.283; ell(cx + Math.cos(a) * (120 + f * 220), 820 - Math.abs(Math.sin(a)) * (100 + f * 260) - f * 80, 160 + f * 160, 110 + f * 120, { wash: q % 2 ? '#e8e4dc' : '#c8c4bc', washA: 0.95 - f * 0.25, w: 2, col: '#8a8680' }); } } });
    lay(1.6, () => { motes(40, [0, 0, W, 1080], '#ffffff', t, 8190, { sp: 30, vx: -8, sz: 2.4, a: 0.6 }); });
    lay(0.72, () => { push(1880, 1100, 1); pencil([[0, 0], [0, -500]], { w: 16, col: '#1a1a1a', pass2: false }); rect(-40, -560, 80, 70, { wash: '#f2e8c8', washA: 0.7, w: 3, col: '#1a1a1a' }); pop(); for (let x = -100; x < 300; x += 40) pencil([[x, 1100], [x, 990]], { w: 6, col: '#1a1a1a', pass2: false }); pencil([[-100, 992], [300, 992]], { w: 8, col: '#1a1a1a', pass2: false }); });
  }
  function carpet(t) { const rl = clamp((t - EV.bm_son - 0.2) / Math.max(1, EV.bm_roll + 0.8 - EV.bm_son));
    lay(4, () => { vgrad(-400, 1400, ['#5a2a24', '#3a1a14']); for (let x = -400; x < 2400; x += 220) { rect(x, -100, 20, 1000, { wash: L1.gold, washA: 0.6, line: false }); } push(1300, 300, 1); rect(-130, -170, 260, 340, { wash: '#2a2420', washA: 1, w: 10, col: L1.gold }); ell(0, -50, 56, 66, { wash: '#e8c4a0', washA: 1, w: 2, col: L }); blob([[-46, -10], [0, 60], [46, -10], [0, 20]], { wash: '#5a3a1a', washA: 1, line: false }); rect(-80, 30, 160, 120, { wash: '#2a3a2a', washA: 1, w: 2, col: L }); txt('АЛЕКСАНДР III', 0, 200, 22, { font: 'Osw', col: '#f6ecd6' }); pop();
      glow(960, 100, 500, 'rgba(255,220,150,1)', 0.35); });
    lay(1.9, () => { vgrad(820, 1300, ['#6a3a24', '#3a2014']); const x1 = lerp(1500, 560, sm(rl)); rect(-300, 900, x1 + 300, 80, { wash: '#b8283a', washA: 1, w: 2.4, col: '#4a0a10' }); for (let x = -260; x < x1 - 30; x += 120) { ell(x, 940, 30, 18, { wash: L1.gold, washA: 0.8, line: false }); } if (x1 > 700) txt('РЕФОРМЫ', Math.min(x1 - 160, 900), 942, 30, { font: 'Osw', col: '#ffe08a' });
      push(x1, 940, 1); ell(0, -10, 50 + rl * 50, 50 + rl * 50, { wash: '#a81e2a', washA: 1, w: 3, col: '#4a0a10' }); for (let q = 0; q < 3; q++) ell(0, -10, (50 + rl * 50) * (0.3 + q * 0.25), (50 + rl * 50) * (0.3 + q * 0.25), { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#4a0a10' }); pop(); });
    lay(1.45, () => { const x1 = lerp(1500, 560, sm(rl)); human(x1 + 150, 990, 1.25, t, { body: '#2a3a2a', bodyD: '#121a12', trim: '#d8a838', skin: '#ecc8a0', legs: '#1a1a2a', boots: '#1a1a1a', hair: '#5a3a1a', beard: 'long', armR: 'hold', seed: 8200, face: 'calm', flip: -1, armL: 'hold' }); });
    lay(1.6, () => { motes(14, [300, 200, 1600, 900], '#ffd8a0', t, 8210, { sp: 4, vx: 3, sz: 2.2, a: 0.35, add: true }); });
    lay(0.72, () => { blob([[1700, -100], [2120, -100], [2120, 1200], [1760, 1200], [1820, 400]], { wash: '#5a1a14', washA: 1, w: 3, col: '#1a0404' }); });
  }
  function debt(t) {
    lay(8, () => { vgrad(-400, 1300, ['#a8b8c8', '#d8dcd8', '#f2e8d0']); });
    lay(4.5, () => { sil([[-500, 760], [-500, 640], [2500, 620], [2500, 760]], '#9aa880', 1); for (let q = 0; q < 6; q++) izba(-200 + q * 430, 700, 0.5, t, q + 7); vgrad(700, 860, ['#b8a070', '#9a8050']); });
    lay(1.9, () => { vgrad(860, 1300, ['#9a8050', '#6a5430']); for (let q = 0; q < 14; q++) pencil([[-400, 880 + q * 32], [2400, 870 + q * 34]], { w: 3, col: '#4a3418', a: 0.5, pass2: false }); });
    lay(1.45, () => { peas(620, 990, 1.15, t, 1, { armR: t > EV.bm_free ? 'up' : 'hold', face: t > EV.bm_debt ? 'shock' : t > EV.bm_free ? 'smile' : 'calm' });
      if (t > EV.bm_free) for (let q = 0; q < 2; q++) { const f = clamp((t - EV.bm_free) / 0.8); push(560 + q * 160 + f * (q ? 80 : -80), 640 + f * f * 340, 1, f * 4); for (let r = 0; r < 3; r++) ell(r * 22, 0, 14, 9, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#5a5a60' }); pop(); }
      pencil([[650, 980], [760, 1000], [880, 990]], { w: 4, col: '#5a5a60', pass2: false }); for (let q = 0; q < 6; q++) ell(660 + q * 36, 986 + Math.sin(q) * 6, 12, 8, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#5a5a60' });
      push(960, 990, (t > EV.bm_debt ? 1 + 0.08 * Math.sin((t - EV.bm_debt) * 20) * clamp(1 - (t - EV.bm_debt)) : 1) * 1.35); ell(0, -80, 100, 90, { wash: '#2a2a30', washA: 1, w: 3, col: '#000' }); txt('ДОЛГ', 0, -96, 30, { font: 'Osw', col: '#f6ecd6' }); txt('49 ЛЕТ', 0, -56, 24, { font: 'Osw', col: L1.red }); pop();
      for (let q = 0; q < 3; q++) peas(200 + q * 120, 960, 0.8, t, q + 5, { armR: 'hold', prop: q === 1 ? 'axe' : undefined }); push(1300, 990, 1); horse(0, 0, 0.9, t, { walk: 0 }); pop(); });
    lay(1.6, () => { motes(14, [0, 300, W, 900], '#fff6d8', t, 8220, { sp: 3, vx: 4, sz: 2, a: 0.35, add: true }); });
    lay(0.72, () => { for (let q = 0; q < 30; q++) pencil([[1700 + q * 16, 1100], [1700 + q * 16 + Math.sin(t + q) * 10, 900 - (q * 37 % 120)]], { w: 5, col: '#c8a040', pass2: false }); });
  }
  WORLD.bomb = (t, u, cat) => { const sh = bmShot(t); if (sh === 0) canal(t); else if (sh === 1) carpet(t); else debt(t);
    lay(1, () => { castShadow(catPose('bomb', t, u).x, 1000, 110, 260, -0.8, 0.3, '#1a1a24'); cat(); });
    scr(() => { moodDark(W * 0.5, H * 0.6, 500, 1300, '#0a0a10', sh === 1 ? 0.45 : 0.3);
      if (sh === 0 && t > EV.bm_81) plaque(520, 260, 520, 110, '1 МАРТА 1881', t > EV.bm_bomb ? '«НАРОДНАЯ ВОЛЯ»' : 'ЕКАТЕРИНИНСКИЙ КАНАЛ', { k: popK(t, EV.bm_81, 0.35), band: '#3a3a3a', size: 46, subSize: 24 });
      if (sh === 1 && t > EV.bm_roll) bigT('РЕФОРМЫ — СВЕРНУТЬ', 760, 200, 56, '#ffe08a', { k: popK(t, EV.bm_roll, 0.35) });
      if (sh === 2) { if (t > EV.bm_free) plaque(460, 220, 360, 100, 'СВОБОДЕН ✓', '', { k: popK(t, EV.bm_free, 0.3), band: '#2e5a3a', size: 44 }); if (t > EV.bm_debt) plaque(860, 220, 400, 100, 'В ДОЛГАХ ✗', 'НА ПОЛВЕКА', { k: popK(t, EV.bm_debt, 0.3), band: '#7a1a1a', size: 44, subSize: 22 }); } });
    cut(t, EV.bm_son - 0.05); cut(t, EV.bm_crack - 0.05);
  };
  DIR.bomb = { outfit: 'victorian', light: { side: -1, rim: '#e8f0ff' }, grade: ['#3a3a4a', 0.08],
    act: () => [[S0.bomb, 'suspicious'], [EV.bm_bomb, 'shock'], [EV.bm_bomb + 1.2, 'annoyed'], [EV.bm_son, 'sideeye'], [EV.bm_crack, 'annoyed'], [EV.bm_free, 'talk'], [EV.bm_debt, 'sideeye']],
    pose: (t, u, b) => { const sh = bmShot(t); return Object.assign(b, { x: sh === 1 ? 280 : 1500, y: 1000, s: 0.95, flip: sh !== 1, look: [0.7, -0.2], squash: t > EV.bm_bomb && t < EV.bm_bomb + 0.3 ? 0.3 : b.squash, hand: sh === 0 && t > EV.bm_bomb && t < EV.bm_son ? [80, -320] : undefined }); },
    cam: () => [[S0.bomb, 900, 540, 0.04], [EV.bm_bomb - 0.1, 820, 540, 0.1], [EV.bm_bomb + 0.1, 780, 520, 0.16, 'x'], [EV.bm_son - 0.06, 800, 520, 0.12], [EV.bm_son - 0.04, 960, 540, 0.03], [EV.bm_crack - 0.06, 760, 540, 0.12],
      [EV.bm_crack - 0.04, 800, 540, 0.04], [S1.bomb, 860, 540, 0.12]] };
  TRANS_IN.bomb = TR.ink(960, 540);

  // ================= census
  EV.cs_97 = wtk('g2', 'девяносто'); EV.cs_125 = wtk('g2', 'сто'); EV.cs_zap = LE('g2') - 0.05; EV.cs_read = wtk('g3', 'Читать'); EV.cs_5 = wtk('g3', 'пятый.'); EV.cs_9 = wtk('g3', 'девять'); EV.cs_vil = wtk('g3', 'деревне.');
  SHAKES.push([EV.cs_zap, 0.3, 8]);
  WORLD.census = (t, u, cat) => {
    lay(8, () => { vgrad(-400, 1300, ['#8ab0d8', '#c8dcec', '#f2ead4']); glow(400, 150, 500, 'rgba(255,244,214,1)', 0.45); for (let q = 0; q < 4; q++) ell(500 + q * 480, 150 + (q % 2) * 60, 220, 50, { wash: '#ffffff', washA: 0.7, line: false }); });
    lay(4.5, () => { sil([[-500, 760], [-500, 640], [600, 600], [1400, 630], [2500, 610], [2500, 760]], '#8aa878', 1); church(1700, 700, 0.55); for (let q = 0; q < 4; q++) izba(-200 + q * 420, 700, 0.5, t, q + 11); vgrad(700, 860, ['#a8b878', '#8a9a5a']); });
    lay(2.6, () => { izba(200, 860, 0.85, t, 1); izba(1350, 860, 0.85, t, 2); push(700, 860, 0.8); rect(-40, -160, 80, 160, { wash: '#8a8a8a', washA: 1, w: 2, col: L }); pencil([[-70, -180], [120, -300]], { w: 6, col: '#6a4a2a', pass2: false }); pencil([[0, -160], [0, -260]], { w: 6, col: '#6a4a2a', pass2: false }); pop();
      for (let q = 0; q < 6; q++) { push(-100 + q * 400, 880, 0.6); blob([[-20, 0], [-10, -30], [10, -30], [20, 0]], { wash: ['#f2ece0', '#c8502a', '#3a3a3a'][q % 3], washA: 1, w: 1.4, col: L }); ell(14, -34, 8, 8, { wash: ['#f2ece0', '#c8502a', '#3a3a3a'][q % 3], washA: 1, w: 1.2, col: L }); pop(); } });
    lay(1.9, () => { vgrad(860, 1300, ['#a08a60', '#7a6440']); for (let q = 0; q < 2; q++) pencil([[-400, 940 + q * 50], [2400, 930 + q * 50]], { w: 4, col: '#5a4428', a: 0.5, pass2: false }); for (let q = 0; q < 40; q++) pencil([[(q * 97) % 2400 - 200, 960 + (q * 41) % 300], [(q * 97) % 2400 - 194, 940 + (q * 41) % 300]], { w: 3, col: '#6a8a3a', pass2: false }); });
    lay(1.45, () => { push(560, 990, 1); rect(-140, -110, 280, 20, { wash: '#7a5a3a', washA: 1, w: 2, col: L }); for (const d of [-1, 1]) rect(d * 120 - 8, -90, 16, 90, { wash: '#6a4a2a', washA: 1, w: 1.6, col: L }); rect(-90, -136, 130, 26, { wash: '#f2e6c8', washA: 1, w: 2, col: L }); txt('ПЕРЕПИСЬ 1897', -25, -122, 12, { font: 'Osw', col: '#3a1a0a' }); ell(80, -120, 16, 10, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); pop();
      human(450, 990, 1.0, t, { body: '#2a3a5a', bodyD: '#121a30', trim: '#d8a838', skin: '#ecc8a0', hat: 'cap', hatCol: '#2a3a5a', legs: '#2a2a2a', beard: 'short', armR: 'hold', prop: 'paper', seed: 8230, face: 'calm' });
      for (let q = 0; q < 5; q++) peas(720 + q * 110, 995 - (q % 2) * 6, 0.92, t, q + 2, { armR: q === 0 ? 'point' : 'hold', face: q === 0 ? 'smile' : 'calm', flip: -1 }); for (let q = 0; q < 2; q++) human(1260 + q * 60, 995, 0.55, t, { body: q ? '#c83a2a' : '#f2ece0', skin: '#e8c4a0', hat: q ? 'scarf' : null, hatCol: '#e8c030', legs: '#4a3a2a', armR: 'wave', seed: 8240 + q, face: 'smile' });
      pencil([[1640, 1000], [1640, 420]], { w: 14, col: '#6a4a2a', pass2: false }); pencil([[1580, 460], [1700, 460]], { w: 8, col: '#6a4a2a', pass2: false }); for (const d of [-1, 1]) ell(1640 + d * 50, 450, 8, 12, { wash: '#e8f0f6', washA: 1, w: 1.4, col: L });
      line([[-200, 520], [800, 560], [1590, 450]], { w: 2.4, col: '#2a2a2a', pass2: false }); line([[1690, 450], [2100, 500], [2400, 480]], { w: 2.4, col: '#2a2a2a', pass2: false }); });
    lay(1.6, () => { rays(400, 150, 0.7, 0.5, 1700, 'rgba(255,246,214,1)', 0.08, 5, t); motes(18, [0, 300, W, 900], '#fff6d8', t, 8250, { sp: 4, vx: 5, sz: 2.2, a: 0.4, add: true }); });
    lay(1, () => { castShadow(1560, 1000, 110, 260, 0.9, 0.3, '#2a2010'); cat(); });
    lay(0.72, () => { for (let q = 0; q < 5; q++) pencil([[-100 + q * 60, 1100], [-60 + q * 60, 880]], { w: 10, col: '#6a4a2a', pass2: false }); pencil([[-120, 920], [260, 900]], { w: 8, col: '#6a4a2a', pass2: false }); push(1880, 1100, 1); ell(0, -50, 90, 50, { wash: '#8a6a3a', washA: 1, w: 3, col: L }); ell(0, -96, 70, 20, { wash: '#5a7aa0', washA: 1, w: 2, col: L }); pop(); });
    scr(() => { moodDark(W * 0.5, H * 0.6, 520, 1300, '#0a0a14', 0.25);
      if (t > EV.cs_97) { const k = popK(t, EV.cs_97, 0.35); bigT('ПЕРЕПИСЬ 1897', 520, 150, 44, '#ffffff', { k }); if (t > EV.cs_125) { bigT(fmtN(Math.round(counterV(t, EV.cs_125, 1.1, 0, 125) ) * 1e6), 520, 230, 70, '#ffe08a', { k: popK(t, EV.cs_125, 0.3) }); txt('ЧЕЛОВЕК', 520, 290, 24, { font: 'Osw', col: '#ffffff' }); } }
      if (t > EV.cs_read) { const k = popK(t, EV.cs_read, 0.35); for (let i = 0; i < 5; i++) { const x = 280 + i * 90, on = i === 0 && t > EV.cs_5 - 0.3; push(x, 420, k * 1.5); ell(0, -40, 16, 16, { wash: on ? '#ffe08a' : '#8a8a8a', washA: 1, w: 2, col: L }); rect(-18, -22, 36, 46, { wash: on ? '#ffe08a' : '#8a8a8a', washA: 1, w: 2, col: L }); if (on) rect(-14, -10, 28, 20, { wash: '#f6f2ea', washA: 1, w: 1.6, col: L }); pop(); }
        bigT('ЧИТАЕТ 1 ИЗ 5', 460, 510, 32, '#ffffff', { k }); }
      if (t > EV.cs_9) { const k = popK(t, EV.cs_9, 0.35); for (let i = 0; i < 10; i++) { const x = 800 + (i % 5) * 80, y = 380 + Math.floor(i / 5) * 76, city = i === 9; push(x, y, k * 0.8); if (city) { rect(-30, -70, 60, 70, { wash: '#8a8aa0', washA: 1, w: 2, col: L }); windows(-24, -64, 48, 60, 2, 3, i, 1, '#ffe08a', '#ffe08a', 1); } else MAPFLY.ICON.house(); pop(); }
        bigT('9 ИЗ 10 — В ДЕРЕВНЕ', 960, 510, 32, '#ffffff', { k }); } });
  };
  DIR.census = { outfit: 'cardigan', light: { side: -1, rim: '#fff0c0' }, grade: ['#5a5a3a', 0.05],
    act: () => [[S0.census, 'talk'], [EV.cs_125, 'awe'], [EV.cs_zap, 'shock'], [EV.cs_zap + 1.8, 'annoyed'], [EV.cs_5, 'sideeye'], [EV.cs_vil, 'smug']],
    pose: (t, u, b) => Object.assign(b, { x: 1560, y: 1000, s: 0.95, flip: true, look: [0.7, -0.2], hand: t > EV.cs_zap - 0.5 && t < EV.cs_zap + 1.2 ? [100, -335] : undefined, squash: t > EV.cs_zap && t < EV.cs_zap + 1.4 ? 0.12 * Math.sin(t * 60) : b.squash }),
    afterCat: (t, u, P) => { const [hx, hy] = headAt(P); gagZap(hx, hy, P.s, t, EV.cs_zap, 1.4); },
    cam: () => [[S0.census, 900, 540, 0.04], [EV.cs_125, 820, 520, 0.08], [EV.cs_zap - 0.1, 1300, 520, 0.2, 'x'], [EV.cs_read + 0.4, 1000, 540, 0.08], [S1.census, 980, 540, 0.12]] };
  TRANS_IN.census = TR.whip(1);
})();
