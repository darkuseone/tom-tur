/* 043 — сцена `bell` (1859). Фаза А — солнечный полдень у нового Вестминстерского дворца: готический фасад с пинаклями, башня Виктории,
   новенькая башня с часами (12:00), по Темзе шлёпает колёсный пароход, на набережной — дамы в кринолинах, джентльмены, бобби,
   мальчишка-газетчик кричит «BIG BEN!», кэб-хэнсом с лошадью, голуби. На «парламенте» Том указывает тростью на башню, плашка.
   Камера проваливается в циферблат (белый диск растёт на весь кадр) — фаза Б: звонница, новенький Большой колокол (без трещины),
   рабочие в фартуках и котелках, молот бьёт на «колокол» — кольца звука, пыль, Том зажимает уши; на «четырнадцать» — плашка-весы:
   колокол против 13 гирь «1 Т» + 0,7. Том в сюртуке и цилиндре. Переход — пепел пожара гасит дождь: кадр смывает косыми струями. */
(() => {
  const L = LDC.ink, GR = 1600;
  EV.bl_parl = wtk('s5', 'парламенте'); EV.bl_bom = wtk('s5', 'колокол'); EV.bl_14 = wtk('s5', 'четырнадцать'); EV.bl_t = wtk('s5', 'тонн.');
  KEYW.push('колокол', 'тонн.');
  const SW = () => EV.bl_bom - 0.42, inside = t => t >= SW() + 0.2, HIT = () => EV.bl_bom + 0.05;
  SHAKES.push([HIT(), 0.35, 9]);
  const hat = (x, y, w, h, o) => { const P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; hatch(pathOf(P), bbOf(P), { gap: o.gap, ang: o.ang, col: o.col, a: o.a }); };

  // ---------- фаза А: дворец и набережная
  function skyA(t) { vgrad(-400, 1400, ['#8aaac8', '#c4d4dc', '#f0e2c0'], 1); glow(240, 380, 260, 'rgba(255,246,214,1)', 0.75); ell(240, 380, 64, 64, { wash: '#fffaf0', washA: 1, line: false });
    rays(240, 380, 0.9, 0.7, 1600, '#fff4d8', 0.12, 6, t); fogBank(t, 520, 0.35, 44001, { n: 6, col: '#e8ecec', sp: 8 }); fogBank(t, 980, 0.3, 44002, { n: 6, col: '#d8d4c4', sp: 12 }); }
  function cityFar(t) { for (let i = 0; i < 16; i++) { const r = rng(44010 + i), x = -150 + i * 92, h = 80 + r() * 90; rect(x, 1180 - h, 80, h, { wash: '#a8a498', washA: 1, w: 2, col: '#5a564c' });
      pencil([[x + 20, 1180 - h], [x + 20, 1180 - h - 30]], { w: 6, col: '#6a5a4a', pass2: false }); smoke(x + 20, 1180 - h - 30, t, 3, '#8a8478', 0.35, 44020 + i, { sp: 0.4, s0: 10, grow: 30, rise: 160, dx: 50 }); }
    push(-40, 1180, 0.55); rect(-120, -620, 240, 620, { wash: '#c8b48a', washA: 1, w: 3, col: L }); for (let q = 0; q < 5; q++) rect(-80 + q * 36, -560, 18, 70, { wash: '#5a4a38', washA: 1, line: false });
    for (let q = 0; q < 4; q++) poly([[-120 + q * 80, -620], [-100 + q * 80, -700], [-80 + q * 80, -620]], { wash: '#c8b48a', washA: 1, w: 2, col: L }); pop(); }
  function palace(t) { const y = 1380; rect(-200, y - 300, 1120, 300, { wash: '#d8c08a', washA: 1, w: 3, col: L }); hat(-200, y - 300, 1120, 300, { gap: 16, ang: 1.2, col: '#8a7444', a: 0.3 });
    for (let q = 0; q < 28; q++) { const x = -190 + q * 40; pencil([[x, y - 300], [x, y]], { w: 2, col: '#8a7444', pass2: false }); if (q % 2) { rect(x + 6, y - 250, 22, 60, { wash: '#4a5a6a', washA: 1, w: 1.5, col: L }); rect(x + 6, y - 150, 22, 60, { wash: '#4a5a6a', washA: 1, w: 1.5, col: L }); }
      poly([[x - 6, y - 300], [x, y - 350], [x + 6, y - 300]], { wash: '#d8c08a', washA: 1, w: 1.5, col: L }); }
    rect(-200, y - 310, 1120, 14, { wash: '#b8a070', washA: 1, w: 2, col: L }); }
  function towerA(t) { clockTower(880, 1460, 0.52, t, { h: 0.05, m: 0 }); }
  function river(t) { thamesBand(1400, 1560, t, { col: '#6a8a8a', colD: '#3a5a5a', hl: '#e8f0e8' });
    const x = 200 + ((t - S0.bell) * 50) % 600; push(x, 1490, 0.6);
    blob([[-200, 0], [200, 0], [170, 50], [-170, 50]], { wash: '#2a2a2a', washA: 1, w: 3, col: L }); rect(-150, -50, 300, 50, { wash: '#e8e0d0', washA: 1, w: 3, col: L });
    for (let q = 0; q < 7; q++) rect(-130 + q * 40, -40, 20, 20, { wash: '#4a5a6a', washA: 1, w: 1.5, col: L });
    ell(0, -10, 70, 70, { wash: '#8a2a1a', washA: 1, w: 3, col: L }); for (let q = 0; q < 8; q++) { const a = t * 4 + q * 0.785; pencil([[0, -10], [Math.cos(a) * 66, -10 + Math.sin(a) * 66]], { w: 3, col: '#3a1a0a', pass2: false }); }
    rect(40, -190, 40, 140, { wash: '#2a2a2a', washA: 1, w: 3, col: L }); rect(36, -196, 48, 16, { wash: '#c8201e', washA: 1, w: 2, col: L });
    smoke(60, -200, t, 6, '#4a4a4a', 0.5, 44030, { sp: 1, s0: 20, grow: 60, rise: 300, dx: -160 }); pop(); }
  function cab(x, y, s, t) { push(x, y, s);
    for (let l = 0; l < 4; l++) { const lx = -300 + l * 34, sw = Math.sin(t * 10 + l * 1.6) * 14; pencil([[lx, -80], [lx + sw, -30], [lx + sw, 0]], { w: 8, col: '#1a120c', pass2: false }); }
    blob([[-330, -140], [-200, -146], [-176, -116], [-196, -84], [-320, -80]], { wash: '#6a4a2a', washA: 1, w: 3, col: L }); blob([[-200, -136], [-150, -200], [-120, -196], [-118, -176], [-166, -120]], { wash: '#6a4a2a', washA: 1, w: 3, col: L });
    pencil([[-190, -110], [-40, -120]], { w: 5, col: L, pass2: false });
    rect(-60, -240, 170, 170, { wash: '#1e2a22', washA: 1, w: 3, col: L }); rect(-40, -220, 70, 60, { wash: '#8aa0a8', washA: 1, w: 2, col: L }); ell(40, -50, 70, 70, { wash: false, w: 6, col: L });
    for (let q = 0; q < 8; q++) { const a = t * 3 + q * 0.785; pencil([[40, -50], [40 + Math.cos(a) * 66, -50 + Math.sin(a) * 66]], { w: 2, col: '#5a4a3a', pass2: false }); }
    human(120, -240, 0.42, t, { body: '#2a2a2a', hair: '#3a2a1a', hat: 'brim', hatCol: '#1a1a1a', armR: 'hold', prop: 'stick', armL: 'hold', seed: 44040 }); pop(); }
  function crowdA(t) { const bom = inside(t);
    const P = [[420, '#6a2a4a', true, 'brim', 'calm'], [520, '#2a2a3a', false, 'brim', 'smile'], [640, '#3a5a7a', true, 'bun', 'calm'], [760, '#2a2a2a', false, 'police', 'calm'], [880, '#7a5a3a', false, 'cap', 'grin'], [990, '#4a3a2a', false, 'brim', 'calm'], [1100, '#8a6a8a', true, 'bun', 'smile']];
    P.forEach((p, i) => human(p[0], 1640 + (i % 2) * 14, 0.6, t, { body: p[1], hair: ['#3a2a1a', '#6a4a2a', '#c8a060'][i % 3], long: p[2], hat: p[3], hatCol: p[3] === 'police' ? '#1a1e2a' : '#2a2420', beard: i === 5 ? 'long' : undefined,
      armR: t > EV.bl_parl && i % 2 ? 'point' : 'hold', armL: i === 4 ? 'up' : 'hold', prop: i === 4 ? 'scroll' : i === 1 ? 'stick' : undefined, face: p[4], seed: 44050 + i, look: [0.7, -0.6], flip: i % 3 === 0 }));
    if (t > S0.bell + 0.6) { push(880, 1160, 0.8); rect(-70, -26, 140, 40, { wash: '#f0e6cc', washA: 1, w: 2, col: L }); txt('BIG BEN!', 0, 4, 24, { col: '#1a1a1a', font: 'Osw' }); pop(); }
    for (let q = 0; q < 6; q++) { const r = rng(44060 + q), fl = t > EV.bl_parl + 0.5 ? (t - EV.bl_parl - 0.5) * 300 : 0, x = 300 + q * 120 + fl * (r() - 0.3), y = 1660 - fl * (0.6 + r());
      ell(x, y, 16, 10, { wash: '#8a8a92', washA: 1, w: 2, col: L }); pencil([[x - 14, y - 4], [x - 24, y - 12 + Math.sin(t * 20 + q) * 8 * (fl > 0)], [x - 4, y - 6]], { w: 3, col: '#5a5a62', pass2: false }); } }
  function quay(t) { vgrad(1600, 2600, ['#9a8a70', '#6a5a46'], 1); for (let q = 0; q < 14; q++) rect(-200 + q * 110, 1600, 106, 30, { wash: '#b8a888', washA: 1, w: 2, col: '#4a3e2e' });
    for (let i = 0; i < 20; i++) { const r = rng(44070 + i); ell(-100 + r() * 1300, 1680 + r() * 300, 12 + r() * 20, 4, { wash: '#5a4a36', washA: 0.5, line: false }); }
    // фонарь, скамья, ящик газет, бочка
    push(1020, 1760, 0.9); pencil([[0, 0], [0, -460]], { w: 10, col: '#1e2a22', pass2: false }); rect(-30, -520, 60, 60, { wash: '#e8e0c0', washA: 1, w: 3, col: L }); pop();
    push(720, 1820, 0.8); rect(-110, -60, 220, 18, { wash: LDC.woodL, washA: 1, w: 3, col: L }); rect(-110, -120, 220, 14, { wash: LDC.woodL, washA: 1, w: 3, col: L }); pencil([[-100, -42], [-104, 0]], { w: 6, col: '#1e2a22', pass2: false }); pencil([[100, -42], [104, 0]], { w: 6, col: '#1e2a22', pass2: false }); pop();
    push(560, 1830, 0.8); rect(-50, -70, 100, 70, { wash: '#8a5a2a', washA: 1, w: 3, col: L }); for (let q = 0; q < 3; q++) rect(-40 + q * 6, -90 - q * 8, 80, 12, { wash: '#f0e6cc', washA: 1, w: 1.5, col: L }); pop();
    push(880, 1840, 0.8); ell(0, -50, 46, 56, { wash: '#7a4a2a', washA: 1, w: 3, col: L }); pencil([[-44, -70], [44, -70]], { w: 4, col: '#3a3a3a', pass2: false }); pencil([[-44, -30], [44, -30]], { w: 4, col: '#3a3a3a', pass2: false }); pop(); }

  // ---------- фаза Б: звонница 1859
  function skyB(t) { vgrad(-200, 1900, ['#9ab4c8', '#d0d8d4', '#f0e2c0'], 1);
    for (let i = 0; i < 14; i++) { const r = rng(44080 + i), x = -100 + i * 100, h = 60 + r() * 120; rect(x, 1500 - h, 90, h, { wash: '#a8a090', washA: 1, w: 1.5, col: '#5a564c' }); pencil([[x + 30, 1500 - h], [x + 30, 1470 - h]], { w: 6, col: '#6a5a4a', pass2: false }); }
    push(560, 1500); ell(0, -200, 140, 130, { wash: '#b8b0a0', washA: 1, w: 2, col: '#5a564c' }); rect(-160, -200, 320, 200, { wash: '#b0a898', washA: 1, w: 2, col: '#5a564c' }); pencil([[0, -330], [0, -390]], { w: 6, col: '#6a6a6a', pass2: false }); pop();
    thamesBand(1500, 1640, t, { col: '#7a9a9a', colD: '#4a6a6a', hl: '#f0f4ec' }); fogBank(t, 1300, 0.3, 44090, { n: 6, col: '#e8e4d8', sp: 10 }); }
  function workers(t) { const bom = t > HIT();
    human(940, GR + 40, 0.8, t, { body: '#e8e0d0', legs: '#3a3a3a', hair: '#5a3a1a', beard: 'long', hat: 'brim', hatCol: '#2a2420', armR: bom ? 'up' : 'hold', armL: bom ? 'up' : 'hold', prop: bom ? undefined : 'scroll', face: bom ? 'shock' : 'calm', seed: 44100, flip: true });
    human(1100, GR + 30, 0.76, t, { body: '#5a4a3a', legs: '#2a2a2a', hair: '#2a1a10', hat: 'cap', hatCol: '#3a3020', armR: 'hold', prop: 'stick', armL: 'hold', face: bom ? 'shock' : 'grin', seed: 44101, flip: true });
    push(820, GR + 50); rect(-60, -50, 120, 50, { wash: LDC.wood, washA: 1, w: 2, col: L }); pencil([[-40, -50], [0, -90], [40, -50]], { w: 3, col: '#3a3a3a', pass2: false }); pop();
    push(1000, GR + 50); ell(0, -30, 40, 30, { wash: '#c8a870', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) ell(0, -30 - q * 8, 30 - q * 6, 10, { wash: false, w: 2, col: '#8a6a3a' }); pop();
    push(120, GR + 50); rect(-40, -120, 80, 120, { wash: '#4a4a4a', washA: 1, w: 3, col: L }); txt('1859', 0, -50, 26, { col: LDC.goldL, font: 'Osw' }); pop(); }

  function dial(t) { const k = clamp((t - SW()) / 0.45); if (k <= 0 || k >= 1) return;
    scr(() => { const r = 90 + Math.pow(k, 2.2) * 1700; ctx.save(); ctx.globalAlpha = k < 0.8 ? 1 : (1 - k) / 0.2; clockFace(540, 820, r, t, { h: 0.05, m: 0 }); ctx.restore(); }); }

  WORLD.bell = (t, u, cat) => {
    if (!inside(t)) { lay(40, () => skyA(t)); lay(16, () => cityFar(t)); lay(7, () => palace(t)); lay(4, () => towerA(t)); lay(3, () => river(t)); lay(1.7, () => { cab(1240 - (t - S0.bell) * 40, 1700, 0.8, t); crowdA(t); }); lay(1, () => { quay(t); cat(); });
      lay(0.62, () => { push(-40, 2100, 1.2); pencil([[0, 0], [0, -900]], { w: 26, col: '#1e2a22', pass2: false }); rect(-50, -980, 100, 90, { wash: '#e8e0c0', washA: 1, w: 3, col: L }); pop(); });
      lay(3, () => motes(16, [200, 800, 1100, 1500], '#fff8e0', t, 44110, { sp: 6, vx: 4, sz: 3, a: 0.4, wob: 10 })); depthFog('#dcd8c8', 0.05); }
    else { const hit = clamp((t - HIT() + 0.2) / 0.2) * (1 - clamp((t - HIT()) / 0.35)), ring = clamp((t - HIT()) / 1.3);
      lay(14, () => skyB(t)); lay(7, () => LQ.wall(t)); lay(2.2, () => LQ.rig(t, { hammer: hit, crack: 0, swing: Math.sin((t - HIT()) * 9) * 0.012 * (1 - ring), ring: t > HIT() ? ring * 1.3 : 0 }));
      lay(1, () => { workers(t); cat(); }); lay(0.62, () => LQ.front(t));
      lay(2.5, () => { motes(30, [100, 500, 1000, 1500], '#fff0c8', t, 44120, { sp: 8, vx: 3, sz: 3, a: 0.5, wob: 10 }); if (t > HIT()) motes(30, [200, 600, 900, 900], '#c8b080', t, 44121, { sp: 140, vx: 0, sz: 4, a: 0.7 * (1 - ring), wob: 20 }); });
      scr(() => { moodDark(540, 1000, 520, 1300, '#0a0806', 0.35); if (t > HIT() && t < HIT() + 0.15) screenFill('#fff8e0', 0.35 * (1 - (t - HIT()) / 0.15)); }); }
    dial(t);
  };
  function scales(t) { const k = popK(t, EV.bl_14 - 0.1, 0.3), tip = sm(clamp((t - EV.bl_14) / 0.8)); push(710, 1270, k * 0.8);
    rect(-250, -150, 500, 300, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L });
    pencil([[0, 110], [0, -60]], { w: 6, col: '#4a3a2a', pass2: false }); const a = 0.12 * (1 - tip); push(0, -60, 1, a); pencil([[-180, 0], [180, 0]], { w: 6, col: '#4a3a2a', pass2: false });
    push(-160, 30, 1, -a); pencil([[0, -30], [0, 10]], { w: 2, col: L, pass2: false }); bigBell(0, 50, 0.22, t, { crack: 0 }); pop();
    push(160, 30, 1, -a); pencil([[0, -30], [0, 10]], { w: 2, col: L, pass2: false }); const n = Math.round(13 * tip);
    for (let q = 0; q < n; q++) { const x = -60 + (q % 5) * 30, y = 40 - Math.floor(q / 5) * 28; rect(x - 13, y - 24, 26, 24, { wash: '#3a3a3a', washA: 1, w: 1.5, col: L }); }
    if (tip > 0.95) rect(80, 16, 16, 24, { wash: '#6a6a6a', washA: 1, w: 1.5, col: L }); pop(); pop();
    txt('13,7 ТОННЫ', 0, -104, 46, { col: '#8a2a1a', font: 'Osw' }); txt('= 13 ГИРЬ ПО 1 Т + 0,7', 0, 136, 22, { col: '#3a3022', font: 'Osw' }); pop(); }
  DIR.bell = {
    outfit: 'victorian', light: { side: -1, rim: '#fff0c8' }, grade: ['#3a3a2a', 0.04],
    hud: t => { if (t > EV.bl_parl && !inside(t)) { const k = popK(t, EV.bl_parl, 0.3); push(560, 880, k, -0.03); rect(-240, -60, 480, 120, { wash: '#f2e6c8', washA: 0.97, w: 3, col: L }); txt('НОВЫЙ ПАРЛАМЕНТ · 1859', 0, -8, 38, { col: '#8a2a1a', font: 'Osw' }); txt('БАШНЯ С ЧАСАМИ ГОТОВА', 0, 36, 22, { col: '#3a3022', font: 'Osw' }); pop(); }
      if (t > EV.bl_14 - 0.1) scales(t); },
    act: () => [[S0.bell, 'talk'], [EV.bl_parl, 'proud'], [SW() + 0.2, 'awe'], [HIT(), 'shock'], [HIT() + 0.5, 'grin'], [EV.bl_t, 'proud']],
    pose: (t, u, b) => { const ins = inside(t), ears = t > HIT() - 0.1 && t < HIT() + 0.8;
      return Object.assign(b, ins ? { x: 300, y: GR + 120, s: 0.86, look: [0.8, -0.4], hand: ears ? [30, -470] : [200, -330], point: !ears && t > EV.bl_14, squash: Math.abs(t - HIT()) < 0.1 ? 0.08 : 0, tailUp: ears }
        : { x: 290, y: GR + 180, s: 0.86, look: [0.8, -0.6], prop: 'scroll', propAng: -0.4, point: t > EV.bl_parl, hand: t > EV.bl_parl ? [220, -440] : [140, -300], walk: t < EV.bl_parl ? t * 8 : 0 }); },
    cam: () => [[S0.bell, 600, 1040, 0.04], [EV.bl_parl, 700, 1000, 0.08], [SW() - 0.05, 860, 900, 0.14], [SW() + 0.2, 560, 1020, 0.0], [HIT(), 560, 1040, 0.06], [S1.bell, 560, 1080, 0.12]]
  };
  TRANS_IN.bell = { a: 0.04, b: 0.45, fx(k, t, A, B) { const e = sm(k);      // косой дождь смывает пожар
    scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1080 * e * 1.6, 0); ctx.lineTo(1080 * e * 1.6 - 600, 1920); ctx.lineTo(0, 1920); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.strokeStyle = 'rgba(220,235,245,0.7)'; ctx.lineWidth = 3; for (let q = 0; q < 80; q++) { const r = rng(44130 + q), x = r() * 1500, y = ((r() * 1920 + t * 3000) % 2100) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 40, y + 120); ctx.stroke(); } ctx.restore(); }); } };
})();
