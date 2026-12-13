/* 043 — сцена `blitz` (1940–41). Фаза А — ночь, набережная в затемнении: лучи прожекторов режут небо, аэростаты заграждения,
   хлопья зениток, тёмные силуэты самолётов без опознавательных знаков, далёкие зарева; мешки с песком, вход в метро «UNDERGROUND» —
   туда спускаются люди с одеялами, автобус с затемнёнными фарами, красная телефонная будка, пожарный насос. Том — уполномоченный ПВО
   (каска с «W», фонарь), на «бомбы» — свист и вспышка вдали, Том пригибается; на «пятьдесят семь ночей» — плашка-календарь: 57 лун
   зачёркиваются одна за другой. Фаза Б (на «Парламент») — горящий Вестминстерский дворец, пожарные с брандспойтами, башня с часами
   освещена заревом; на «бьёт» — колокол бьёт: золотые кольца звука идут над огнём, Том отдаёт честь.
   Переход — луч прожектора проходит по кадру и открывает ночь. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.bz_bomb = wtk('s7', 'бомбы'); EV.bz_57 = wtk('s7', 'пятьдесят'); EV.bz_row = wtk('s7', 'подряд.'); EV.bz_parl = wtk('s7', 'Парламент'); EV.bz_burn = wtk('s7', 'горит'); EV.bz_bom = wtk('s7', 'бьёт.');
  KEYW.push('бомбы', 'горит', 'бьёт.');
  const SW = () => EV.bz_parl - 0.2, B = t => t >= SW();
  SHAKES.push([EV.bz_bomb + 0.35, 0.3, 7], [EV.bz_bom, 0.3, 6]);
  const hat = (x, y, w, h, o) => { const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; hatch(pathOf(P), bbOf(P), { gap: o.gap, ang: o.ang, col: o.col, a: o.a }); };
  const flick = (t, s) => 0.8 + 0.2 * Math.sin(t * 13 + s * 7) * Math.sin(t * 7.3 + s * 3);
  function tongue(x, y, h, w, t, seed, a = 1) { const f = flick(t, seed), hh = h * f, sw = Math.sin(t * 9 + seed) * w * 0.3;
    blob([[x - w, y], [x - w * 0.6, y - hh * 0.4], [x + sw - w * 0.2, y - hh * 0.75], [x + sw * 1.4, y - hh], [x + sw + w * 0.25, y - hh * 0.6], [x + w * 0.7, y - hh * 0.3], [x + w, y]], { wash: LDC.fire, washA: 0.9 * a, line: false });
    blob([[x - w * 0.5, y], [x + sw * 0.6 - w * 0.1, y - hh * 0.5], [x + sw * 0.9, y - hh * 0.7], [x + w * 0.4, y - hh * 0.3], [x + w * 0.5, y]], { wash: LDC.fireL, washA: 0.95 * a, line: false }); }

  function sky(t) { vgrad(-400, 1500, ['#05080e', '#121a2a', '#3a2a2a', '#7a3a1e'], 1);
    for (let q = 0; q < 40; q++) { const r = rng(44301 + q); ell(r() * 1400 - 150, r() * 700, 2, 2, { wash: '#d8e0f0', washA: 0.6, line: false }); }
    [[120, 0.25], [520, -0.2], [900, 0.35]].forEach((p, i) => { const a = -1.57 + p[1] + Math.sin(t * 0.7 + i * 2) * 0.3; push(p[0], 1500, 1, a + 1.57); const g = ctx.createLinearGradient(0, 0, 0, -1800); g.addColorStop(0, 'rgba(220,230,255,0.35)'); g.addColorStop(1, 'rgba(220,230,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-90, -1800); ctx.lineTo(90, -1800); ctx.lineTo(14, 0); ctx.fill(); pop(); });
    [[200, 520], [700, 380], [1000, 620]].forEach((p, i) => { const y = p[1] + Math.sin(t + i) * 10; push(p[0], y, 0.7); blob([[-90, 0], [-60, -40], [60, -44], [110, -10], [60, 34], [-60, 34]], { wash: '#8a8a92', washA: 1, w: 3, col: L });
      poly([[-90, 0], [-130, -30], [-130, 30]], { wash: '#6a6a72', washA: 1, w: 2, col: L }); pencil([[0, 34], [10, 900]], { w: 1.5, col: '#6a6a72', pass2: false }); pop(); });
    for (let q = 0; q < 3; q++) { const x = ((t - S0.blitz) * (90 + q * 30) + q * 400) % 1500 - 200, y = 300 + q * 140; push(x, y, 0.5); pencil([[-60, 0], [60, 0]], { w: 10, col: '#0a0c12', pass2: false }); pencil([[-10, -50], [10, 50]], { w: 14, col: '#0a0c12', pass2: false }); pencil([[-60, -10], [-60, 12]], { w: 6, col: '#0a0c12', pass2: false }); pop(); }
    for (let q = 0; q < 7; q++) { const r = rng(44320 + q), ph = ((t * 0.9 + r()) % 1); if (ph < 0.35) { const x = 100 + r() * 900, y = 250 + r() * 500, k = ph / 0.35; glow(x, y, 40 + k * 50, 'rgba(255,220,150,1)', 0.9 * (1 - k)); for (let s = 0; s < 6; s++) { const a = s * 1.047; pencil([[x, y], [x + Math.cos(a) * 40 * k, y + Math.sin(a) * 40 * k]], { w: 2, col: '#ffe0a0', a: 1 - k, pass2: false }); } } }
    glow(300, 1400, 500, 'rgba(255,110,40,1)', 0.35); glow(1000, 1380, 400, 'rgba(255,110,40,1)', 0.3); }
  function skyline(t) { const C = '#14141c';
    for (let i = 0; i < 18; i++) { const r = rng(44330 + i), x = -150 + i * 85, h = 120 + r() * 200; rect(x, 1420 - h, 80, h, { wash: C, washA: 1, line: false }); poly([[x - 6, 1420 - h], [x + 40, 1420 - h - 40], [x + 86, 1420 - h]], { wash: '#1a1a24', washA: 1, w: 1.5, col: '#2a2a36' }); rect(x + 54, 1420 - h - 56, 14, 40, { wash: C, washA: 1, line: false });
      for (let w = 0; w < 6; w++) { const rr = rng(44335 + i * 10 + w); if (rr() > 0.75) rect(x + 10 + (w % 2) * 34, 1440 - h + 20 + Math.floor(w / 2) * 50, 20, 26, { wash: '#ffcf7a', washA: 0.5, line: false }); }
      if (i % 5 === 2) { pencil([[x + 40, 1420 - h], [x + 40, 1420 - h - 140]], { w: 6, col: C, pass2: false }); poly([[x + 28, 1420 - h - 60], [x + 40, 1420 - h - 170], [x + 52, 1420 - h - 60]], { wash: C, washA: 1, line: false }); } if (r() > 0.6) { tongue(x + 40, 1420 - h, 60 + r() * 60, 24, t, i, 0.9); smoke(x + 40, 1360 - h, t, 3, '#2a1a16', 0.5, 44340 + i, { sp: 0.5, s0: 30, grow: 80, rise: 400, dx: 60 }); } }
    push(820, 1420, 0.8); ell(0, -420, 150, 140, { wash: C, washA: 1, line: false }); rect(-200, -420, 400, 420, { wash: C, washA: 1, line: false }); pencil([[0, -560], [0, -640]], { w: 10, col: C, pass2: false }); pop();
    if (t > EV.bz_bomb + 0.3 && t < EV.bz_bomb + 1.3) { const k = (t - EV.bz_bomb - 0.3); glow(600, 1340, 200 + k * 300, 'rgba(255,200,120,1)', 0.9 * (1 - k)); } }
  function river(t) { thamesBand(1420, 1560, t, { col: '#1a1a24', colD: '#0a0a10', hl: '#ff9a4a' }); for (let q = 0; q < 8; q++) pencil([[100 + q * 120, 1450 + (q % 3) * 30], [160 + q * 120, 1452 + (q % 3) * 30]], { w: 4, col: '#ff9a4a', a: 0.4 + 0.3 * Math.sin(t * 3 + q), pass2: false }); }
  function street(t) {
    // автобус с масками на фарах, будка, вход в метро
    push(1080, 1640, 0.8); rect(-260, -340, 520, 300, { wash: '#7a1a14', washA: 1, w: 3, col: L }); for (let q = 0; q < 6; q++) { rect(-240 + q * 80, -320, 60, 70, { wash: '#2a2a3a', washA: 1, w: 2, col: L }); rect(-240 + q * 80, -170, 60, 70, { wash: '#2a2a3a', washA: 1, w: 2, col: L }); }
    pencil([[-260, -200], [260, -200]], { w: 3, col: '#e8e0d0', pass2: false }); ell(-160, -30, 46, 46, { wash: '#1a1a1a', washA: 1, w: 3, col: L }); ell(160, -30, 46, 46, { wash: '#1a1a1a', washA: 1, w: 3, col: L });
    rect(-266, -110, 20, 16, { wash: '#ffe8a0', washA: 0.6, line: false }); pop();
    push(800, 1640, 0.8); rect(-50, -300, 100, 300, { wash: '#b81a14', washA: 1, w: 3, col: L }); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) rect(-36 + c * 38, -270 + r * 56, 30, 46, { wash: '#2a2a3a', washA: 1, w: 1.5, col: L });
    poly([[-56, -300], [0, -330], [56, -300]], { wash: '#b81a14', washA: 1, w: 2, col: L }); pop();
    push(560, 1640, 0.9); rect(-180, -260, 360, 50, { wash: '#1a2a6a', washA: 1, w: 3, col: L }); txt('UNDERGROUND', 0, -228, 34, { col: '#f0e6cc', font: 'Osw' }); ell(0, -310, 50, 50, { wash: '#c8201e', washA: 1, w: 4, col: L }); rect(-60, -320, 120, 20, { wash: '#1a2a6a', washA: 1, w: 2, col: L });
    rect(-160, -210, 320, 210, { wash: '#0a0a10', washA: 1, w: 3, col: L }); for (let q = 0; q < 5; q++) rect(-150 + q * 10, -180 + q * 40, 300 - q * 20, 12, { wash: '#3a3a42', washA: 1, line: false }); glow(0, -60, 160, 'rgba(255,220,150,1)', 0.4); pop();
    const dn = (t - S0.blitz) * 40; [[440, '#5a4a3a', true], [520, '#3a3a4a', false], [620, '#6a3a3a', true]].forEach((p, i) => { const y = 1640 + Math.min(80, (dn + i * 20) % 120) * 0.6;
      human(p[0] + i * 10, y, 0.48, t, { body: p[1], hair: '#3a2a1a', long: p[2], armR: 'hold', armL: 'hold', prop: i === 1 ? 'candle' : undefined, face: 'calm', seed: 44350 + i, walk: t * 8 });
      push(p[0] + i * 10 + 30, y - 120); rect(-30, -20, 60, 40, { wash: '#8a7a5a', washA: 1, w: 2, col: L }); pop(); });
    // пожарный насос и мешки с песком
    push(820, 1700, 0.7); rect(-120, -110, 240, 90, { wash: '#a81a14', washA: 1, w: 3, col: L }); ell(-80, -16, 30, 30, { wash: '#1a1a1a', washA: 1, w: 2, col: L }); ell(80, -16, 30, 30, { wash: '#1a1a1a', washA: 1, w: 2, col: L }); ell(0, -140, 40, 30, { wash: LDC.bronzeL, washA: 1, w: 2, col: L }); pop(); }
  function sandbags(t) { for (let r = 0; r < 4; r++) for (let c = 0; c < 5 - r; c++) { const x = 560 + c * 90 + r * 45, y = 1840 - r * 44; ell(x, y, 50, 26, { wash: '#a8946a', washA: 1, w: 3, col: L }); pencil([[x - 30, y], [x + 30, y]], { w: 1.5, col: '#5a4a2a', pass2: false }); } }
  function groundA(t) { vgrad(1600, 2600, ['#2a2622', '#16140f'], 1); for (let q = 0; q < 12; q++) rect(-200 + q * 140, 1600, 136, 40, { wash: '#3a3630', washA: 1, w: 2, col: '#0a0a08' });
    for (let i = 0; i < 20; i++) { const r = rng(44360 + i); ell(-100 + r() * 1300, 1700 + r() * 300, 12 + r() * 22, 4, { wash: r() > 0.6 ? '#5a4a3a' : '#0a0a08', washA: 0.6, line: false }); }
    push(1000, 1900, 0.8); ell(0, -10, 60, 16, { wash: '#4a4a4a', washA: 1, w: 2, col: L }); rect(-40, -80, 80, 70, { wash: '#6a6a6a', washA: 1, w: 3, col: L }); pop();
    push(180, 1940, 0.8); rect(-60, -60, 120, 60, { wash: '#4a3a2a', washA: 1, w: 3, col: L }); txt('ARP', 0, -24, 24, { col: '#f0e6cc', font: 'Osw' }); pop(); }

  // ---------- фаза Б: горит дворец, колокол бьёт
  function skyB(t) { vgrad(-400, 1500, ['#0a0608', '#2a0e0a', '#8a2a10', '#e06a1e'], 1); fogBank(t, 600, 0.55, 44370, { n: 7, col: '#2a1010', sp: 10 }); fogBank(t, 980, 0.45, 44371, { n: 6, col: '#5a1a10', sp: 14 });
    [[200, 0.3], [880, -0.25]].forEach((p, i) => { const a = p[1] + Math.sin(t * 0.6 + i) * 0.2; push(p[0], 1500, 1, a); const g = ctx.createLinearGradient(0, 0, 0, -1800); g.addColorStop(0, 'rgba(220,230,255,0.25)'); g.addColorStop(1, 'rgba(220,230,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-90, -1800); ctx.lineTo(90, -1800); ctx.lineTo(14, 0); ctx.fill(); pop(); }); }
  function palaceB(t) { const y = 1440; rect(-260, y - 320, 900, 320, { wash: '#3a2418', washA: 1, w: 3, col: L });
    for (let q = 0; q < 22; q++) { const x = -250 + q * 40; pencil([[x, y - 320], [x, y]], { w: 2, col: '#1a0e08', pass2: false }); if (q % 2) { rect(x + 6, y - 270, 22, 60, { wash: '#ffa040', washA: 0.95, w: 1.5, col: L }); rect(x + 6, y - 170, 22, 60, { wash: '#ffa040', washA: 0.95, w: 1.5, col: L }); }
      poly([[x - 6, y - 320], [x, y - 370], [x + 6, y - 320]], { wash: '#3a2418', washA: 1, w: 1.5, col: L }); }
    for (let q = 0; q < 7; q++) tongue(-200 + q * 120, y - 320, 200 + (q % 3) * 80, 60, t, q + 1, 1); glow(200, y - 400, 500, 'rgba(255,130,40,1)', 0.6);
    smoke(200, y - 600, t, 8, '#1a0e0a', 0.6, 44380, { sp: 0.7, s0: 60, grow: 160, rise: 800, dx: 200 }); }
  function towerB(t) { clockTower(840, 1500, 0.55, t, { night: true, lit: true, h: -0.5, m: 0 }); glow(840, 1500 - 1270 * 0.55, 200, 'rgba(255,200,120,1)', 0.4);
    if (t > EV.bz_bom) { const ring = clamp((t - EV.bz_bom) / 1.2); for (let q = 0; q < 3; q++) { const ph = clamp(ring * 1.3 - q * 0.2); if (ph > 0 && ph < 1) pencil(ellPts(840, 1500 - 1420 * 0.55, 80 + ph * 700, 60 + ph * 500, 0, 0, 50), { w: 8 * (1 - ph), col: LDC.goldL, a: 0.9 * (1 - ph), pass2: false }); } } }
  function firemen(t) { [[380, 0], [520, 1]].forEach((p, i) => { human(p[0], 1700 + i * 10, 0.62, t, { body: '#2a2a3a', legs: '#1a1a24', hat: 'helmet', hatCol: '#c8c0a0', hair: '#2a1a10', armR: 'hold', armL: 'hold', face: 'angry', seed: 44390 + i, look: [0.8, -0.6] }); });
    pencil([[300, 1760], [420, 1500], [460, 1480]], { w: 10, col: '#6a5a3a', pass2: false });
    const sp = []; for (let q = 0; q <= 20; q++) { const k = q / 20; sp.push([460 + k * 520, 1480 - Math.sin(k * Math.PI) * 420 - k * 80]); } pencil(sp, { w: 8, col: '#c8e0f0', a: 0.8, pass2: false });
    for (let q = 0; q < 10; q++) { const r = rng(44395 + q), k = (t * 1.4 + r()) % 1; ell(460 + k * 520, 1480 - Math.sin(k * Math.PI) * 420 - k * 80 + r() * 20, 6, 4, { wash: '#e8f4ff', washA: 0.8, line: false }); }
    human(700, 1720, 0.6, t, { body: '#3a3a2a', hat: 'helmet', hatCol: '#3a3a2a', hair: '#2a1a10', armR: 'point', armL: 'hold', face: 'shock', seed: 44398, look: [0.8, -0.8] }); }
  function groundB(t) { vgrad(1640, 2600, ['#3a2216', '#1a100a'], 1); lightPool(600, 1760, 600, 100, '#ff8a3a', 0.4);
    for (let i = 0; i < 18; i++) { const r = rng(44400 + i); ell(-100 + r() * 1300, 1720 + r() * 300, 14 + r() * 26, 5, { wash: r() > 0.5 ? '#5a3a2a' : '#0a0604', washA: 0.6, line: false }); }
    for (let q = 0; q < 4; q++) { const x = 200 + q * 260; pencil([[x, 1800], [x + 120, 1790]], { w: 7, col: '#4a4030', pass2: false }); }
    push(980, 1880, 0.8); for (let r = 0; r < 3; r++) for (let c = 0; c < 3 - r; c++) ell(c * 90 + r * 45 - 90, -r * 40, 48, 24, { wash: '#a8946a', washA: 1, w: 3, col: L }); pop(); }

  WORLD.blitz = (t, u, cat) => {
    if (!B(t)) { lay(40, () => sky(t)); lay(12, () => skyline(t)); lay(7, () => river(t)); lay(2.4, () => street(t)); lay(1, () => { groundA(t); sandbags(t); cat(); });
      lay(0.6, () => { ell(1100, 2140, 260, 120, { wash: '#a8946a', washA: 1, w: 4, col: L }); ell(900, 2180, 240, 110, { wash: '#988458', washA: 1, w: 4, col: L }); });
      lay(3, () => motes(30, [0, 800, 1200, 1600], '#ffb060', t, 44410, { sp: -30, vx: 10, sz: 3, a: 0.6, wob: 14 })); scr(() => moodDark(400, 1100, 500, 1300, '#020204', 0.45)); }
    else { lay(40, () => skyB(t)); lay(9, () => palaceB(t)); lay(5, () => towerB(t)); lay(2.2, () => firemen(t)); lay(1, () => { groundB(t); cat(); });
      lay(0.6, () => { smoke(-40, 2000, t, 4, '#1a0e0a', 0.6, 44420, { sp: 0.8, s0: 80, grow: 160, rise: 500, dx: 100 }); });
      lay(3, () => motes(50, [-100, 500, 1200, 1700], '#ffb050', t, 44421, { sp: -80, vx: 20, sz: 4, a: 0.85, wob: 20 })); scr(() => moodDark(560, 1000, 560, 1400, '#050202', 0.3)); }
    if (t > SW() - 0.12 && t < SW() + 0.18) scr(() => screenFill('#ffe0b0', 0.8 * (1 - Math.abs(t - SW() - 0.03) / 0.15)));
  };
  function cal(t) { const k = popK(t, EV.bz_57, 0.3), n = Math.round(57 * clamp((t - EV.bz_57) / 1.4)); push(700, 1290, k * 0.85);
    rect(-260, -170, 520, 340, { wash: 'rgba(14,16,24,0.94)', washA: 0.94, w: 3, col: LDC.gold }); txt(n + ' НОЧЕЙ ПОДРЯД', 0, -116, 44, { col: LDC.goldL, font: 'Osw' });
    for (let q = 0; q < 57; q++) { const x = -225 + (q % 10) * 50, y = -60 + Math.floor(q / 10) * 40; ell(x, y, 14, 14, { wash: q < n ? '#e8e0c0' : '#3a3e4a', washA: 1, line: false }); if (q < n) pencil([[x - 14, y + 10], [x + 14, y - 10]], { w: 3, col: '#c8281e', pass2: false }); }
    txt('С 7 СЕНТЯБРЯ 1940', 0, 158, 24, { col: '#c8ccd8', font: 'Osw' }); pop(); }
  DIR.blitz = {
    outfit: 'arpW', light: { side: 1, rim: '#ff9a4a' }, grade: ['#0a1020', 0.08],
    hud: t => { if (t > EV.bz_57 && !B(t)) cal(t);
      if (B(t) && t > EV.bz_burn) { const k = popK(t, EV.bz_burn, 0.3); push(560, 880, k, -0.03); rect(-250, -60, 500, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('10.05.1941 · ЗАЛ ОБЩИН СГОРЕЛ', 0, -8, 34, { col: '#8a2a1a', font: 'Osw' }); txt('ЧАСЫ ИДУТ, КОЛОКОЛ БЬЁТ', 0, 36, 24, { col: '#3a3022', font: 'Osw' }); pop(); } },
    act: () => [[S0.blitz, 'talk'], [EV.bz_bomb, 'scared'], [EV.bz_57, 'cold'], [EV.bz_parl, 'shock'], [EV.bz_bom, 'proud']],
    pose: (t, u, b) => { const duck = t > EV.bz_bomb + 0.2 && t < EV.bz_bomb + 0.8;
      if (!B(t)) return Object.assign(b, { x: 320, y: GR + 120, s: 0.84, look: t > EV.bz_bomb ? [0.6, -0.8] : [0.5, -0.3], prop: 'lantern', propAng: 0, hand: [160, -300], squash: duck ? 0.12 : 0, tailUp: duck });
      return Object.assign(b, { x: 280, y: GR + 140, s: 0.84, look: [0.8, -0.7], hand: t > EV.bz_bom ? [110, -520] : [160, -320], point: t < EV.bz_bom }); },
    cam: () => [[S0.blitz, 600, 1000, 0.06], [EV.bz_bomb, 620, 980, 0.1], [EV.bz_57, 560, 1040, 0.14], [SW() - 0.01, 540, 1060, 0.16], [SW(), 640, 940, -0.06], [EV.bz_bom, 700, 900, 0.0], [S1.blitz, 700, 960, 0.06]]
  };
  TRANS_IN.blitz = { a: 0.04, b: 0.45, fx(k, t, A, B) { const e = sm(k);      // луч прожектора проходит по кадру и открывает ночь
    scr(() => { ctx.drawImage(A, 0, 0);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 1920 - 1920 * e * 1.2, 1080, 1920 * e * 1.2); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.translate(540, 2100); ctx.rotate(-1.57 + (e - 0.5) * 2); const g = ctx.createLinearGradient(0, 0, 0, -2400); g.addColorStop(0, 'rgba(240,245,255,0.8)'); g.addColorStop(1, 'rgba(240,245,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-220, -2400); ctx.lineTo(220, -2400); ctx.lineTo(30, 0); ctx.fill(); ctx.restore(); }); } };
})();
