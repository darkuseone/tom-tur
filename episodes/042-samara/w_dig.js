/* 042 — сцена `dig` (1942). Разрез: ночь, наверху жёлтый обком с затемнёнными окнами, лучи прожекторов, часовой, полуторка вывозит грунт под брезентом.
   Камера проваливается вниз вместе с Томом (костюм метростроевца) в бадье на тросе: слои грунта, бетонные кольца шахты, лестницы, лампы через каждые 4 м,
   рабочие с кирками и отбойником, вёдра с породой ползут вверх. Внизу — арматура и опалубка будущих этажей бункера, к стене прислонена рама гермодвери.
   Справа — шкала глубины; «тайком» — штамп «СЕКРЕТНО», «тридцать семь» — счётчик −37 м, «вниз» — бадья садится на дно (пыль, тряска).
   Главный свет — подвесные лампы шахты (тёплый жёлтый). Вход — пол уходит вниз (провал). */
(() => {
  const L = SMC.ink, TOP = 1000, PXM = 58, BOT = TOP + 37 * PXM;
  EV.dg_obkom = wtk('s7', 'обкомом'); EV.dg_dig = wtk('s7', 'роют'); EV.dg_37 = wtk('s7', 'тридцать'); EV.dg_down = wtk('s7', 'вниз.');
  KEYW.push('тайком', 'бункер', 'метров', 'вниз.');
  SHAKES.push([EV.dg_down + 0.1, 0.25, 8]);
  const camY = t => { const k1 = sm(clamp((t - EV.dg_obkom) / 0.8)), k2 = clamp((t - EV.dg_dig) / (EV.dg_down + 0.1 - EV.dg_dig)); return lerp(760, 1040, k1) + Math.pow(k2, 1.3) * (BOT - 520 - 1040); };
  const depth = t => 37 * Math.pow(clamp((t - EV.dg_dig) / (EV.dg_down + 0.1 - EV.dg_dig)), 1.3);

  function nightSky(t) { const y0 = TOP - 1400; vgrad(y0, TOP, ['#060a18', '#121a34', '#24304e'], 1);
    for (let q = 0; q < 3; q++) { const a = -1.9 + q * 0.5 + Math.sin(t * 0.7 + q) * 0.25; push(200 + q * 340, TOP - 60, 1, a); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(200,220,255,0.12)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1600, -60); ctx.lineTo(1600, 60); ctx.closePath(); ctx.fill(); ctx.restore(); pop(); }
    for (let q = 0; q < 30; q++) { const r = rng(42710 + q); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(r() * 1500 - 200, y0 + r() * 900, 3, 3); } }
  function surface(t) {                                              // обком, затемнение, часовой, полуторка
    push(540, TOP, 1); rect(-700, -620, 1400, 620, { wash: '#a89058', washA: 1, w: 2.4, col: L }); rect(-720, -650, 1440, 40, { wash: '#c8c0a8', washA: 1, w: 2, col: L });
    for (let r = 0; r < 3; r++) for (let q = 0; q < 8; q++) { const x = -640 + q * 165, y = -580 + r * 180; rect(x, y, 90, 120, { wash: (q * 3 + r) % 7 === 0 ? '#d8a860' : '#1a1c26', washA: 1, w: 1.6, col: L }); pencil([[x, y], [x + 90, y + 120]], { w: 3, col: '#e8e0d0', a: 0.6, pass2: false }); pencil([[x + 90, y], [x, y + 120]], { w: 3, col: '#e8e0d0', a: 0.6, pass2: false }); }
    for (let q = 0; q < 9; q++) rect(-700 + q * 170, -620, 26, 620, { wash: '#c8c0a8', washA: 1, w: 1.4, col: L }); pop();
    rect(-400, TOP - 200, 1900, 200, { wash: '#2a2e3a', washA: 0.5, line: false });
    for (let q = 0; q < 12; q++) { const x = 260 + q * 46; rect(x, TOP - 170, 40, 170, { wash: '#5a4a32', washA: 1, w: 1.4, col: L }); } txt('СТРОЙКА', 520, TOP - 90, 34, { col: '#e8dcc0', font: 'Osw' });
    human(60, TOP, 0.62, t, { body: '#4a5a3a', hat: 'cap', hatCol: '#3a4a2e', legs: '#2a2a22', armR: 'hold', prop: 'spear', propAng: 0.05, seed: 42720, face: 'calm' });
    const gx = ((t - S0.dig) * 160) % 1800 + 700; push(gx, TOP, 0.62); rect(-260, -170, 320, 140, { wash: '#3a4a2e', washA: 1, w: 2, col: L }); blob([[-250, -170], [-200, -240], [40, -240], [60, -170]], { wash: '#5a6a4a', washA: 1, w: 1.6, col: L });
    blob([[60, -30], [60, -180], [160, -200], [200, -110], [260, -90], [260, -30]], { wash: '#2e3a24', washA: 1, w: 2, col: L }); for (const d of [-180, 180]) ell(d, -24, 40, 40, { wash: '#1a1a1a', washA: 1, w: 1.6, col: L }); glow(270, -70, 40, 'rgba(120,140,255,1)', 0.4); pop(); }
  function strata(t) {                                               // слои грунта (только видимые)
    const cy = camY(t), y0 = cy - 1100, y1 = cy + 1100, C = ['#6a4a2e', '#8a6a42', '#5a3e26', '#a08058', '#4a3424', '#7a5a3a', '#6a5a4a', '#5a4a3a'];
    for (let i = 0; i < 16; i++) { const a = TOP + i * 150, b = a + 150; if (b < y0 || a > y1) continue; rect(-700, a, 2500, 152, { wash: C[i % 8], washA: 1, line: false }); pencil([[-700, a], [1800, a + Math.sin(i) * 20]], { w: 2.4, col: '#2a1a0e', a: 0.6, pass2: false });
      const r = rng(42730 + i); for (let k = 0; k < 18; k++) ell(-650 + r() * 2400, a + 20 + r() * 110, 8 + r() * 20, 6 + r() * 10, { wash: ['#c8b090', '#8a7a6a', '#a89070'][k % 3], washA: 0.7, w: 1, col: '#3a2a1a' }); }
    if (BOT + 400 > y0) rect(-700, Math.max(TOP + 2400, y0), 2500, 1200, { wash: '#4a3a2c', washA: 1, line: false });
    moodDark(540, cy, 400, 1200, '#0a0604', 0.45); }
  function shaftWorks(t) {                                           // шахта: кольца, лестница, лампы, рабочие, вёдра, дно с арматурой
    const cy = camY(t); rect(290, TOP, 500, BOT - TOP + 40, { wash: '#2a221a', washA: 1, line: false });
    for (let y = TOP; y < BOT; y += 120) { if (y < cy - 1100 || y > cy + 1100) continue; rect(250, y, 40, 116, { wash: '#8a8880', washA: 1, w: 1.6, col: L }); rect(790, y, 40, 116, { wash: '#8a8880', washA: 1, w: 1.6, col: L }); }
    for (let y = TOP; y < BOT; y += 40) { if (y < cy - 1100 || y > cy + 1100) continue; pencil([[320, y], [380, y]], { w: 4, col: '#8a6a3a', pass2: false }); } pencil([[320, TOP], [320, BOT]], { w: 5, col: '#8a6a3a', pass2: false }); pencil([[380, TOP], [380, BOT]], { w: 5, col: '#8a6a3a', pass2: false });
    for (let m = 4; m <= 36; m += 4) { const y = TOP + m * PXM; if (y < cy - 1100 || y > cy + 1100) continue; pencil([[300, y - 40], [780, y - 40]], { w: 2, col: '#2a2a2a', pass2: false }); ell(720, y - 30, 16, 12, { wash: '#ffe0a0', washA: 1, w: 1.2, col: L }); glow(720, y - 26, 110, 'rgba(255,214,140,1)', 0.4); lightPool(560, y + 40, 220, 30, 'rgba(255,214,140,1)', 0.2); }
    pencil([[690, TOP - 180], [690, BOT]], { w: 3, col: '#2a2a2a', pass2: false }); const bk = ((t * 260) % (BOT - TOP)); for (let q = 0; q < 3; q++) { const y = BOT - ((bk + q * 700) % (BOT - TOP)); rect(660, y - 50, 60, 50, { wash: '#5a4a3a', washA: 1, w: 1.6, col: L }); ell(690, y - 50, 30, 8, { wash: '#8a6a4a', washA: 1, line: false }); }
    push(540, TOP - 20, 1); for (const d of [-280, 280]) pencil([[d, 0], [0, -260]], { w: 12, col: '#5a3a1e', pass2: false }); ell(0, -260, 40, 40, { wash: '#4a4a4a', washA: 1, w: 2, col: L }); pencil([[0, -260], [150, -260], [150, 0]], { w: 3, col: '#2a2a2a', pass2: false }); pop();
    for (const [x, sd] of [[-120, 42740], [1080, 42741]]) human(x, TOP, 0.6, t, { body: '#6a6a4a', hat: 'cap', hatCol: '#3a3a2a', legs: '#3a3a2a', armL: 'up', armR: 'up', seed: sd, face: 'angry', flip: x > 540 ? -1 : 1 });
    const W = [[460, TOP + 12 * PXM, 'axe'], [620, TOP + 21 * PXM, 'stick'], [470, TOP + 29 * PXM, 'axe'], [620, BOT - 10, 'stick'], [880, BOT - 10, 'axe'], [180, BOT - 10, 'stick']];
    W.forEach(([x, y, p], i) => { if (y < cy - 1100 || y > cy + 1100) return; const sw = Math.sin(t * 8 + i * 1.7); human(x, y, 0.6, t, { body: ['#5a5a3a', '#4a4a3e', '#6a5a3a'][i % 3], hat: 'cap', hatCol: '#2a2a22', legs: '#2a2a22', armR: 'up', prop: p, propAng: -0.5 + sw * 0.6, seed: 42742 + i, face: 'angry', flip: i % 2 ? -1 : 1 });
      if (sw > 0.8) for (let k = 0; k < 4; k++) ell(x + 50 + k * 14, y - 20 - k * 10, 6, 4, { wash: '#a08060', washA: 1, line: false }); });
    rect(-200, BOT, 1500, 60, { wash: '#8a8a84', washA: 1, w: 2, col: L });            // дно: опалубка и арматура будущих этажей
    for (let q = 0; q < 14; q++) pencil([[-160 + q * 100, BOT], [-160 + q * 100, BOT - 300]], { w: 4, col: '#5a3a2a', pass2: false }); for (let q = 0; q < 4; q++) pencil([[-200, BOT - 60 - q * 70], [1300, BOT - 60 - q * 70]], { w: 3, col: '#5a3a2a', pass2: false });
    rect(-200, BOT - 320, 300, 320, { wash: '#a8a49a', washA: 0.85, w: 2, col: L }); rect(900, BOT - 360, 400, 360, { wash: '#a8a49a', washA: 0.85, w: 2, col: L });
    push(1000, BOT, 1, -0.12); rect(-110, -330, 220, 330, { wash: '#5c6c74', washA: 1, w: 3, col: L }); hatchWheel(0, -170, 70, t * 0.3, { col: '#8a7040', colD: '#4a3a1c', colL: '#d0b070' }); pop();
    if (t > EV.dg_down && t < EV.dg_down + 0.8) smoke(540, BOT - 20, t, 8, '#b8a888', 0.6 * (1 - (t - EV.dg_down) / 0.8), 42750, { sp: 1.2, s0: 40, grow: 160, rise: 60, dx: 0 }); }
  function bucket(t) {                                               // бадья с Томом (передняя стенка поверх Тома)
    const y = camY(t) + 640; pencil([[540, y - 560], [540, TOP - 280]], { w: 4, col: '#2a2a2a', pass2: false }); for (const d of [-120, 120]) pencil([[540 + d, y - 120], [540, y - 560]], { w: 3, col: '#2a2a2a', pass2: false });
    shape([[400, y - 150], [680, y - 150], [660, y + 10], [420, y + 10]], { wash: '#6a6a6e', washA: 1, w: 3, col: L }); pencil([[402, y - 120], [678, y - 120]], { w: 4, col: '#3a3a3e', pass2: false }); pencil([[410, y - 40], [670, y - 40]], { w: 4, col: '#3a3a3e', pass2: false });
    for (let q = 0; q < 5; q++) ell(430 + q * 55, y - 132, 6, 6, { wash: '#9a9aa0', washA: 1, line: false }); }
  function frontRock(t) { const cy = camY(t);
    for (const s of [-1, 1]) { const x = s < 0 ? -40 : 1120; for (let q = 0; q < 6; q++) { const y = cy - 900 + q * 380; blob([[x, y], [x + s * 140, y + 60], [x + s * 180, y + 200], [x + s * 90, y + 340], [x, y + 380]].map(([a, b]) => [a, b]), { wash: q % 2 ? '#3a2a1c' : '#4a3424', washA: 1, w: 2.4, col: L }); } }
    pencil([[1010, cy - 1100], [1040, cy + 1100]], { w: 10, col: '#1a1a1a', pass2: false }); pencil([[1050, cy - 1100], [1070, cy + 1100]], { w: 6, col: '#7a2a1a', pass2: false });
    motes(30, [100, cy - 960, 1000, cy + 960], '#e8c890', t, 42760, { sp: -120, vx: 6, sz: 4, a: 0.55, wob: 6 }); }

  function town(t) {                                                 // затемнённый Куйбышев за обкомом: крыши, трубы, аэростат, зенитка, патруль
    const y = TOP + 120;
    for (let q = 0; q < 9; q++) { const x = -420 + q * 240, h = 300 + (q * 73) % 160, r = rng(42790 + q);
      rect(x, y - h, 200, h, { wash: q % 2 ? '#2a2a36' : '#33303c', washA: 1, w: 1.8, col: L });
      poly([[x - 14, y - h], [x + 100, y - h - 90 - r() * 40], [x + 214, y - h]], { wash: '#3a2a2a', washA: 1, w: 1.8, col: L });
      for (let rr = 0; rr < 3; rr++) for (let c = 0; c < 3; c++) { const lit = r() < 0.12; rect(x + 24 + c * 58, y - h + 40 + rr * 80, 34, 46, { wash: lit ? '#e8b860' : '#14141c', washA: 1, w: 1, col: L }); if (!lit) pencil([[x + 24 + c * 58, y - h + 40 + rr * 80], [x + 58 + c * 58, y - h + 86 + rr * 80]], { w: 2, col: '#cfc8b8', a: 0.4, pass2: false }); }
      rect(x + 140, y - h - 120, 24, 70, { wash: '#2a2222', washA: 1, w: 1.4, col: L }); smoke(x + 152, y - h - 130, t, 3, '#4a4a58', 0.35, 42795 + q, { sp: 0.4, s0: 16, grow: 30, rise: 120 }); }
    push(880, y - 760 + Math.sin(t * 0.6) * 10, 1); ell(0, 0, 120, 44, { wash: '#6a6e7a', washA: 1, w: 2, col: L }); poly([[90, -10], [150, -50], [150, 30]], { wash: '#5a5e6a', washA: 1, w: 1.6, col: L }); pencil([[0, 44], [-20, 700]], { w: 2, col: '#2a2a2a', a: 0.6, pass2: false }); pop();
    push(-120, y - 10, 1); rect(-80, -40, 160, 40, { wash: '#3a4a3a', washA: 1, w: 1.8, col: L }); pencil([[0, -40], [120, -150]], { w: 10, col: '#2a3a2a', pass2: false }); ell(0, -40, 30, 20, { wash: '#2a3a2a', washA: 1, w: 1.4, col: L }); pop();
    human(1180 - ((t * 40) % 300), y + 10, 0.55, t, { body: '#4a5a3a', hat: 'cap', hatCol: '#3a4a2e', legs: '#2a2a22', prop: 'spear', propAng: 0.05, armR: 'hold', walk: t * 6, seed: 42797, face: 'calm', flip: -1 });
    human(1250 - ((t * 40) % 300), y + 12, 0.55, t, { body: '#4a5a3a', hat: 'cap', hatCol: '#3a4a2e', legs: '#2a2a22', prop: 'spear', propAng: 0.05, armR: 'hold', walk: t * 6 + 1, seed: 42798, face: 'calm', flip: -1 });
    human(-300, y + 8, 0.55, t, { body: '#5a3a3a', hair: '#3a2010', legs: '#2a2a2a', armR: 'hold', seed: 42799, face: 'calm', long: 1 }); }
  WORLD.dig = (t, u, cat) => {
    lay(6, () => nightSky(t)); lay(3, () => town(t));
    lay(1, () => { surface(t); strata(t); shaftWorks(t); cat(); bucket(t); }); lay(0.62, () => frontRock(t));
    lay(2.2, () => motes(16, [0, camY(t) - 900, 1080, camY(t) + 900], '#ffe0a0', t, 42770, { sp: 20, vx: 2, sz: 3, a: 0.4, wob: 8 }));
  };
  DIR.dig = {
    outfit: 'metro', light: { side: 1, rim: '#ffd890' }, grade: ['#3a2a14', 0.08],
    hud: t => { const d = depth(t), a = clamp((t - EV.dg_dig + 0.2) / 0.3);
      if (a > 0) { push(960, 1000, 1); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(16,10,8,0.85)'; ctx.fillRect(-60, -320, 120, 640); ctx.restore();
        for (let m = 0; m <= 37; m++) { const y = -300 + m / 37 * 600; pencil([[-30, y], [m % 5 ? 0 : 20, y]], { w: m % 5 ? 2 : 4, col: SMC.paper, a, pass2: false }); }
        poly([[-56, -300 + d / 37 * 600 - 14], [-30, -300 + d / 37 * 600], [-56, -300 + d / 37 * 600 + 14]], { wash: SMC.gold, washA: a, line: false }); pop();
        push(900, 1400, 1 + 0.3 * popK(t, EV.dg_37 + 0.6, 0.35)); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(16,10,8,0.9)'; ctx.fillRect(-130, -56, 260, 112); ctx.restore(); txt('−' + Math.round(d) + ' м', 0, 8, 70, { col: d > 36.5 ? '#ff6a4a' : SMC.paper, font: 'Osw', a }); pop(); }
      if (t > EV.dg_dig - 0.15) { const k = popK(t, EV.dg_dig - 0.15, 0.3); const fa = clamp(1 - (t - EV.dg_37) / 0.4); if (fa > 0) { push(330, 840, k, -0.14); ctx.save(); ctx.globalAlpha = fa; rect(-200, -56, 400, 112, { wash: 'rgba(0,0,0,0)', washA: 0, w: 8, col: '#d8281e' }); txt('СЕКРЕТНО', 0, 12, 64, { col: '#d8281e', font: 'Osw' }); ctx.restore(); pop(); } } },
    act: () => [[S0.dig, 'suspicious'], [EV.dg_dig, 'sideeye'], [EV.dg_37, 'shock'], [EV.dg_down, 'scared']],
    pose: (t, u, b) => t < EV.dg_obkom + 0.6
      ? Object.assign(b, { x: lerp(160, 540, sm(clamp((t - S0.dig) / 0.8))), y: TOP + 120, s: 0.8, walk: t < S0.dig + 0.8 ? t * 9 : 0, look: [0.6, -0.4] })
      : Object.assign(b, { x: 540, y: camY(t) + 640 - 120, s: 0.78, look: t > EV.dg_37 ? [0, 0.9] : [0.3, -0.5], hand: [150, -400], handF: [-150, -400], tailUp: true, squash: Math.abs(t - EV.dg_down - 0.1) < 0.12 ? 0.06 : 0 }),
    cam: () => { const K = []; for (let i = 0; i <= 24; i++) { const tt = lerp(S0.dig, S1.dig, i / 24); K.push([tt, 540, camY(tt), tt > EV.dg_down ? 0.06 : 0]); } return K; }
  };
  TRANS_IN.dig = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k);                 // провал: кадр уходит вниз
    scr(() => { ctx.drawImage(B, 0, 0); ctx.save(); ctx.translate(540, 960 + e * e * 2100); ctx.rotate(e * 0.08); ctx.drawImage(A, -540, -960); ctx.restore();
      const yE = e * e * 2100; ctx.fillStyle = 'rgba(20,12,6,0.9)'; ctx.fillRect(0, yE - 40, 1080, 60); const r = rng(42780); ctx.fillStyle = '#8a6a42'; for (let q = 0; q < 30; q++) { ctx.beginPath(); ctx.arc(r() * 1080, yE - 40 - r() * 300 * e, 6 + r() * 10, 0, 6.283); ctx.fill(); } }); } };
})();
