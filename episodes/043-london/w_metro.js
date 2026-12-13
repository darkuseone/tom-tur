/* 043 — сцена `metro` (сент. 1859 → 10.01.1863). Фаза А — звонница: на «трещина!» по колоколу бежит светящаяся трещина, штамп,
   рабочие хватаются за головы; на «молчит» молот обматывают тряпкой и вешают табличку «НЕ ЗВОНИТЬ», Том — палец к губам (шёпота нет —
   жест). На «под землёй» — клуб пара закрывает кадр, и мы в тоннеле открытого способа: кирпичный свод, газовые рожки, платформа,
   викторианские пассажиры, носильщик с тележкой, афиши; на «метро» из темноты с паром и фонарём въезжает зелёный паровоз с деревянными
   вагонами «METROPOLITAN RAILWAY». Том в сюртуке с билетом. Переход на входе — звуковая волна колокола расходится кругом и открывает новый кадр. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.mt_crack = wtk('s6', 'трещина!'); EV.mt_silent = wtk('s6', 'молчит,'); EV.mt_under = wtk('s6', 'землёй'); EV.mt_first = wtk('s6', 'первое'); EV.mt_metro = wtk('s6', 'метро.');
  KEYW.push('трещина!', 'метро.');
  const SW = () => EV.mt_under - 0.3, under = t => t >= SW() + 0.18, TR = () => EV.mt_first - 0.5;
  SHAKES.push([EV.mt_crack, 0.3, 6]);
  const hat = (x, y, w, h, o) => { const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; hatch(pathOf(P), bbOf(P), { gap: o.gap, ang: o.ang, col: o.col, a: o.a }); };

  function skyB(t) { vgrad(-200, 1900, ['#7a8a98', '#b8c0c0', '#d8d0bc'], 1); fogBank(t, 900, 0.4, 44201, { n: 6, col: '#c8ccc8', sp: 8 });
    for (let i = 0; i < 14; i++) { const r = rng(44210 + i), x = -100 + i * 100, h = 60 + r() * 120; rect(x, 1500 - h, 90, h, { wash: '#8a8478', washA: 1, w: 1.5, col: '#4a463c' }); }
    thamesBand(1500, 1640, t, { col: '#6a7a7a', colD: '#3a4a4a', hl: '#d0d8d0' }); }
  function silenceProps(t) { if (t < EV.mt_silent) return; const k = popK(t, EV.mt_silent, 0.35);
    push(700, 1040, k, -0.06); rect(-130, -50, 260, 100, { wash: '#f0e6cc', washA: 1, w: 3, col: L }); txt('НЕ ЗВОНИТЬ', 0, 12, 40, { col: '#a81a0e', font: 'Osw' }); pencil([[-110, -50], [-40, -130]], { w: 2, col: L, pass2: false }); pencil([[110, -50], [40, -130]], { w: 2, col: L, pass2: false }); pop();
    push(820, 1180, k); blob([[-60, -40], [60, -50], [70, 40], [-50, 50]], { wash: '#c8b890', washA: 1, w: 3, col: L }); for (let q = 0; q < 4; q++) pencil([[-60, -30 + q * 22], [66, -36 + q * 22]], { w: 3, col: '#8a6a3a', pass2: false }); pop(); }
  function workersA(t) { const cr = t > EV.mt_crack;
    human(940, GR + 40, 0.8, t, { body: '#e8e0d0', legs: '#3a3a3a', hair: '#5a3a1a', beard: 'long', hat: 'brim', hatCol: '#2a2420', armR: cr ? 'up' : 'hold', armL: cr ? 'up' : 'hold', face: cr ? 'shock' : 'calm', seed: 44220, flip: true });
    human(1100, GR + 30, 0.76, t, { body: '#5a4a3a', legs: '#2a2a2a', hair: '#2a1a10', hat: 'cap', hatCol: '#3a3020', armR: cr ? 'point' : 'hold', prop: t > EV.mt_silent ? undefined : 'stick', armL: 'hold', face: cr ? 'shock' : 'calm', seed: 44221, flip: true });
    human(160, GR + 20, 0.7, t, { body: '#2a2a3a', legs: '#2a2a2a', hair: '#8a8a8a', beard: 'long', hat: 'brim', hatCol: '#1a1a1a', armR: 'hold', prop: 'scroll', armL: 'hold', face: cr ? 'angry' : 'calm', seed: 44222 });
    push(820, GR + 50); rect(-60, -50, 120, 50, { wash: LDC.wood, washA: 1, w: 2, col: L }); pop(); push(1000, GR + 50); ell(0, -30, 40, 30, { wash: '#c8a870', washA: 1, w: 2, col: L }); pop(); }

  // ---------- фаза Б: тоннель Метрополитен 1863
  function vault(t) { vgrad(0, 2200, ['#1a120c', '#2a1e14', '#1a120c'], 1);
    ctx.save(); ctx.beginPath(); ctx.moveTo(-300, 1500); ctx.lineTo(-300, 760); ctx.quadraticCurveTo(540, 60, 1380, 760); ctx.lineTo(1380, 1500); ctx.closePath(); ctx.fillStyle = '#6a3a24'; ctx.fill(); ctx.restore();
    for (let r = 0; r < 12; r++) { const y0 = 760 - r * 0; pencil(ellPts(540, 1300, 840 - r * 18, 1180 - r * 26, 0, 0, 40).filter(p => p[1] < 1300), { w: 2, col: '#3a1e10', pass2: false }); }
    for (let r = 0; r < 20; r++) for (let c = 0; c < 6; c++) { const x = -260 + c * 56 + (r % 2) * 28, y = 800 + r * 36; if (y < 1500) rect(x, y, 52, 32, { wash: (r + c) % 3 ? '#7a4228' : '#8a4e30', washA: 1, w: 1, col: '#3a1e10' }); }
    for (let r = 0; r < 20; r++) for (let c = 0; c < 6; c++) { const x = 1060 + c * 56 + (r % 2) * 28, y = 800 + r * 36; if (y < 1500) rect(x, y, 52, 32, { wash: (r + c) % 3 ? '#7a4228' : '#8a4e30', washA: 1, w: 1, col: '#3a1e10' }); }
    ell(540, 900, 260, 230, { wash: '#0a0604', washA: 1, w: 4, col: L }); glow(540, 940, 200, 'rgba(255,220,150,1)', t > TR() ? 0.3 + 0.6 * clamp((t - TR()) / 1) : 0.08);
    for (const gx of [80, 300, 780, 1000]) { push(gx, 980); pencil([[0, 0], [0, -60]], { w: 4, col: '#2a2a2a', pass2: false }); ell(0, 10, 18, 26, { wash: '#ffe0a0', washA: 0.95, w: 2, col: L }); pop(); glow(gx, 990, 150, 'rgba(255,214,140,1)', 0.7); }
    [[120, 'PADDINGTON'], [960, 'FARRINGDON']].forEach(p => { push(p[0], 1180); rect(-110, -40, 220, 70, { wash: '#f0e6cc', washA: 1, w: 3, col: L }); txt(p[1], 0, 8, 28, { col: '#1a2a5a', font: 'Osw' }); pop(); });
    push(300, 1260, 0.8); rect(-90, -130, 180, 200, { wash: '#e8c87a', washA: 1, w: 3, col: L }); txt('METRO-', 0, -80, 28, { col: '#8a1a0e', font: 'Osw' }); txt('POLITAN', 0, -46, 28, { col: '#8a1a0e', font: 'Osw' }); txt('1863', 0, 10, 40, { col: '#1a1a1a', font: 'Osw' }); pop();
    push(800, 1260, 0.8); rect(-90, -130, 180, 200, { wash: '#a8c8a0', washA: 1, w: 3, col: L }); txt('PEARS', 0, -70, 34, { col: '#1a3a1a', font: 'Osw' }); txt('SOAP', 0, -24, 34, { col: '#1a3a1a', font: 'Osw' }); pop(); }
  function track(t) { vgrad(1300, 1500, ['#2a2018', '#1a120c'], 1); for (let q = 0; q < 16; q++) { const x = -200 + q * 100; poly([[x, 1500], [x + 80, 1500], [x + 60, 1300], [x + 20, 1300]], { wash: '#3a2a1a', washA: 1, w: 1.5, col: L }); }
    pencil([[-300, 1470], [1380, 1470]], { w: 8, col: '#8a8a92', pass2: false }); pencil([[-300, 1380], [1380, 1380]], { w: 6, col: '#8a8a92', pass2: false }); }
  function train(t) { const k = sm(clamp((t - TR()) / 1.6)), x = lerp(-1000, 560, k);
    push(x, 1470, 1.2);
    for (let c = 0; c < 2; c++) { const cx = -560 - c * 520; rect(cx - 240, -300, 480, 240, { wash: '#7a4a24', washA: 1, w: 3, col: L }); hat(cx - 240, -300, 480, 240, { gap: 12, ang: 1.57, col: '#3a2010', a: 0.3 });
      for (let q = 0; q < 5; q++) { rect(cx - 220 + q * 92, -270, 70, 80, { wash: '#ffd890', washA: 1, w: 2, col: L }); human(cx - 186 + q * 92, -180, 0.22, t, { body: ['#2a2a2a', '#6a2a4a', '#2a3a5a'][q % 3], hat: q % 2 ? 'brim' : 'bun', hatCol: '#1a1a1a', hair: '#3a2a1a', seed: 44230 + q + c * 7, face: 'smile' }); }
      ell(cx - 150, -40, 46, 46, { wash: '#2a2a2a', washA: 1, w: 3, col: L }); ell(cx + 150, -40, 46, 46, { wash: '#2a2a2a', washA: 1, w: 3, col: L }); }
    rect(-300, -250, 560, 190, { wash: '#2e5a2e', washA: 1, w: 4, col: L }); rect(-300, -400, 200, 150, { wash: '#2e5a2e', washA: 1, w: 4, col: L }); rect(-280, -380, 80, 70, { wash: '#ffd890', washA: 1, w: 2, col: L });
    ell(80, -160, 170, 80, { wash: '#3e6a3e', washA: 1, w: 3, col: L }); rect(140, -380, 60, 140, { wash: '#1a1a1a', washA: 1, w: 3, col: L }); rect(130, -396, 80, 22, { wash: LDC.bronzeL, washA: 1, w: 2, col: L });
    ell(-20, -280, 40, 30, { wash: LDC.bronzeL, washA: 1, w: 2, col: L }); ell(250, -150, 30, 30, { wash: '#fff2c0', washA: 1, w: 3, col: L }); glow(250, -150, 160, 'rgba(255,240,190,1)', 0.9);
    for (const wx of [-200, -20, 160]) { ell(wx, -40, 60, 60, { wash: '#c8201e', washA: 1, w: 4, col: L }); for (let q = 0; q < 6; q++) { const a = -x * 0.02 + q * 1.047; pencil([[wx, -40], [wx + Math.cos(a) * 56, -40 + Math.sin(a) * 56]], { w: 3, col: '#2a2a2a', pass2: false }); } }
    pencil([[-200, -40], [160, -40]], { w: 8, col: '#8a8a92', pass2: false });
    txt('METROPOLITAN RAILWAY', -600, -320, 34, { col: LDC.goldL, font: 'Osw' });
    smoke(170, -400, t, 8, '#e8e4dc', 0.7, 44240, { sp: 1.4, s0: 30, grow: 120, rise: 500, dx: -400 }); pop(); }
  function platform(t) { rect(-300, 1500, 1700, 40, { wash: '#a89a80', washA: 1, w: 3, col: L }); vgrad(1540, 2600, ['#6a5a46', '#3a3026'], 1);
    for (let q = 0; q < 14; q++) pencil([[-300 + q * 120, 1540], [-360 + q * 140, 2600]], { w: 2, col: '#2a2016', pass2: false });
    const P = [[560, '#6a2a4a', true, 'bun'], [680, '#2a2a2a', false, 'brim'], [820, '#3a4a6a', true, 'bun'], [960, '#4a3a2a', false, 'brim'], [1100, '#2a3a2a', false, 'cap']];
    P.forEach((p, i) => human(p[0], 1740 + (i % 2) * 20, 0.66, t, { body: p[1], hair: ['#3a2a1a', '#7a5a2a', '#c8a060'][i % 3], long: p[2], hat: p[3], hatCol: '#2a2420', beard: i === 3 ? 'long' : undefined,
      armR: t > EV.mt_metro ? 'wave' : 'hold', armL: 'hold', prop: i === 1 ? 'stick' : i === 3 ? 'scroll' : undefined, face: t > EV.mt_metro ? 'smile' : 'calm', seed: 44250 + i, flip: true, look: [-0.8, -0.2] }));
    push(460, 1800, 0.8); rect(-80, -70, 160, 60, { wash: LDC.wood, washA: 1, w: 3, col: L }); ell(-50, -6, 20, 20, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); ell(50, -6, 20, 20, { wash: '#2a2a2a', washA: 1, w: 2, col: L });
    rect(-60, -130, 80, 60, { wash: '#6a3a1a', washA: 1, w: 2, col: L }); rect(10, -110, 60, 40, { wash: '#8a6a3a', washA: 1, w: 2, col: L }); pop();
    push(1240, 1820, 0.8); rect(-40, -260, 80, 260, { wash: '#2e5a2e', washA: 1, w: 3, col: L }); ell(0, -200, 30, 30, { wash: '#f0e6cc', washA: 1, w: 2, col: L }); pencil([[0, -200], [0, -222]], { w: 2, col: L, pass2: false }); pop(); }
  function steam(t) { const k = clamp((t - SW()) / 0.5); if (k <= 0 || k >= 1) return; const a = Math.sin(k * Math.PI);
    scr(() => { screenFill('#e8e8e4', a * 0.9); for (let q = 0; q < 12; q++) { const r = rng(44260 + q); glow(r() * 1080, r() * 1920, 400, 'rgba(255,255,255,1)', a); } }); }

  WORLD.metro = (t, u, cat) => {
    if (!under(t)) { const cr = clamp((t - EV.mt_crack) / 0.4);
      lay(14, () => skyB(t)); lay(7, () => LQ.wall(t)); lay(2.2, () => { LQ.rig(t, { hammer: 0, crack: t > EV.mt_crack ? 1 : 0, crackGlow: cr * (0.6 + 0.4 * Math.sin(t * 9)) }); silenceProps(t); });
      lay(1, () => { workersA(t); cat(); }); lay(0.62, () => LQ.front(t));
      lay(2.5, () => motes(24, [100, 500, 1000, 1500], '#fff0c8', t, 44270, { sp: 6, vx: 3, sz: 3, a: 0.4, wob: 10 })); scr(() => moodDark(540, 1100, 480, 1300, '#0a0806', 0.42)); }
    else { lay(6, () => vault(t)); lay(3.4, () => { track(t); train(t); }); lay(1, () => { platform(t); cat(); });
      lay(0.6, () => { pencil([[1180, 2400], [1220, 600]], { w: 40, col: '#3a2a1a', pass2: false }); ell(-60, 2160, 240, 140, { wash: '#4a3a2a', washA: 1, w: 4, col: L }); });
      lay(2.5, () => motes(30, [0, 700, 1080, 1500], '#ffe8c0', t, 44271, { sp: 10, vx: 6, sz: 3, a: 0.5, wob: 14 })); scr(() => moodDark(540, 1000, 500, 1300, '#050302', 0.45)); }
    steam(t);
  };
  DIR.metro = {
    outfit: 'victorian', light: { side: 1, rim: '#ffd8a0' }, grade: ['#2a1a0a', 0.06],
    hud: t => { if (t > EV.mt_crack && !under(t)) { const k = popK(t, EV.mt_crack, 0.3); push(700, 1330, k * 0.85, 0.05); rect(-230, -56, 460, 112, { wash: 'rgba(0,0,0,0)', washA: 0, w: 7, col: '#d8281e' }); txt('ТРЕЩИНА · 1859', 0, 18, 58, { col: '#d8281e', font: 'Osw' }); pop(); }
      if (t > EV.mt_metro - 0.1) { const k = popK(t, EV.mt_metro - 0.1, 0.3); push(700, 1300, k * 0.85, -0.03); rect(-250, -60, 500, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('ПЕРВОЕ В МИРЕ МЕТРО', 0, -8, 40, { col: '#8a2a1a', font: 'Osw' }); txt('10.01.1863 · ЛОНДОН', 0, 36, 24, { col: '#3a3022', font: 'Osw' }); pop(); } },
    act: () => [[S0.metro, 'talk'], [EV.mt_crack, 'shock'], [EV.mt_silent, 'sideeye'], [SW() + 0.2, 'awe'], [EV.mt_metro, 'grin']],
    pose: (t, u, b) => { if (!under(t)) return Object.assign(b, { x: 320, y: GR + 120, s: 0.86, look: t > EV.mt_crack ? [0.8, -0.5] : [0.5, -0.3], hand: t > EV.mt_silent ? [70, -440] : t > EV.mt_crack ? [200, -420] : [150, -300], point: t > EV.mt_crack && t < EV.mt_silent, tailUp: t > EV.mt_crack && t < EV.mt_crack + 0.6, squash: Math.abs(t - EV.mt_crack) < 0.1 ? 0.07 : 0 });
      return Object.assign(b, { x: 300, y: 1780, s: 0.84, look: [-0.8, -0.2], prop: 'scroll', propAng: -0.3, hand: t > EV.mt_metro ? [180, -440] : [150, -300], point: t > EV.mt_metro, squash: Math.abs(t - EV.mt_metro) < 0.1 ? 0.06 : 0 }); },
    cam: () => [[S0.metro, 560, 1000, 0.1], [EV.mt_crack, 560, 1040, 0.2], [EV.mt_silent, 600, 1060, 0.14], [SW() + 0.18, 540, 1180, -0.04], [TR(), 520, 1160, 0.0], [S1.metro, 560, 1180, 0.08]]
  };
  TRANS_IN.metro = { a: 0.04, b: 0.45, fx(k, t, A, B) { const e = sm(k);      // звуковые кольца колокола расходятся и меняют кадр
    scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); ctx.arc(540, 820, e * 1500, 0, 6.283); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      for (let q = 0; q < 3; q++) { const r = e * 1500 - q * 60; if (r > 0) { ctx.save(); ctx.strokeStyle = 'rgba(255,224,140,' + (0.8 - q * 0.2) * (1 - e) + ')'; ctx.lineWidth = 16 - q * 4; ctx.beginPath(); ctx.arc(540, 820, r, 0, 6.283); ctx.stroke(); ctx.restore(); } } }); } };
})();
