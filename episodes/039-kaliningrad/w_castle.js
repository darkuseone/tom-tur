/* 039 — сцена `castle` (s1): «Тут стоял замок тевтонцев — Кёнигсберг, в честь чешского короля.»
   1255, холм над Преголей: стройка — деревянный частокол, кирпичные стены растут, леса, кран-«беличье колесо», каменщики, рыцари в белых
   плащах-накидках (без крестов и гербов), телега с волами, лодки с кирпичом по реке. Главный свет — утреннее солнце слева, дымка над рекой.
   На «замок» стены и башня вырастают; на «Кёнигсберг» — табличка «KÖNIGSBERG = КОРОЛЕВСКАЯ ГОРА»; на «короля» въезжает всадник в короне. */
(() => {
  const L = KGC.ink, GR = 1560, SUN = [140, 480];
  EV.cs_castle = wtk('s1', 'замок'); EV.cs_name = wtk('s1', 'Кёнигсберг,'); EV.cs_king = wtk('s1', 'короля.');
  KEYW.push('тевтонцев', 'короля.');
  const grow = t => sm(clamp((t - EV.cs_castle + 0.2) / 0.9));
  function sky(t) { vgrad(-900, 1300, ['#6a8ab8', '#b8c8d8', '#f4dcc0'], 1); glow(SUN[0], SUN[1], 220, 'rgba(255,230,190,1)', 0.35); ell(SUN[0], SUN[1], 54, 54, { wash: '#fff6e0', washA: 1, line: false });
    for (let i = 0; i < 4; i++) { const dx = (t * 8 + i * 120) % 300; blob([[-200 + dx + i * 320, 260 + i * 50], [60 + dx + i * 320, 230 + i * 50], [260 + dx + i * 320, 260 + i * 50], [60 + dx + i * 320, 290 + i * 50]], { wash: '#ffffff', washA: 0.6, line: false }); } }
  function hill(t) {                                                 // холм, замок растёт, леса, кран, лес по склонам
    blob([[-900, 1300], [-400, 1100], [100, 1000], [700, 980], [1200, 1060], [1900, 1250], [1900, 1400], [-900, 1400]], { wash: '#6a8a4a', washA: 1, w: 2, col: L });
    for (let i = 0; i < 14; i++) { const x = -700 + i * 190, y = 1120 + Math.abs(i - 6) * 18; poly([[x - 40, y], [x, y - 120], [x + 40, y]], { wash: i % 2 ? '#2a5a3a' : '#3a6a3a', washA: 1, w: 1.2, col: L }); }
    const g = grow(t); push(560, 1010, 0.7); ctx.save(); ctx.beginPath(); ctx.rect(-900, -1300 + (1 - g) * 1000, 1800, 1400); ctx.clip(); castleK(0, 0, 1, t, {}); ctx.restore();
    for (let q = 0; q < 6; q++) pencil([[-480 + q * 190, 0], [-480 + q * 190, -560]], { w: 5, col: '#8a6a3a', a: 0.9, pass2: false }); for (let q = 0; q < 4; q++) pencil([[-500, -120 - q * 130], [500, -120 - q * 130]], { w: 4, col: '#8a6a3a', a: 0.9, pass2: false });
    for (let q = 0; q < 5; q++) human(-420 + q * 200, -120 - (q % 3) * 130, 0.6, t, { body: ['#8a6a4a', '#6a5a4a', '#a87a4a'][q % 3], hat: 'cap', hatCol: '#5a4a3a', legs: '#4a3a2a', armR: 'up', prop: q % 2 ? 'axe' : undefined, propAng: Math.sin(t * 7 + q) * 0.6, seed: 39100 + q, face: 'calm' }); pop();
    push(1100, 1060, 1); pencil([[0, 0], [-60, -360]], { w: 10, col: '#6a4a2a', pass2: false }); pencil([[-60, -360], [-240, -260]], { w: 8, col: '#6a4a2a', pass2: false }); pencil([[-240, -260], [-240, -120]], { w: 2, col: '#3a2a1a', pass2: false }); rect(-270, -120, 60, 40, { wash: KGC.brick, washA: 1, w: 1.4, col: L });
    push(20, -60, 1, t * 1.5); pencil(ellPts(0, 0, 70, 70, 0, 0, 30), { w: 8, col: '#6a4a2a', pass2: false, gap: false }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; pencil([[0, 0], [Math.cos(a) * 70, Math.sin(a) * 70]], { w: 4, col: '#6a4a2a', pass2: false }); } pop(); pop();
    depthFog('#e8e0d8', 0.06); }
  function river_(t) { river(1300, t); for (let b = 0; b < 2; b++) { const x = ((t * (40 + b * 20) + b * 700) % 2200) - 600; push(x, 1340 + b * 50, 0.8); blob([[-160, -20], [160, -20], [130, 20], [-130, 20]], { wash: '#6a4a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) rect(-100 + q * 40, -50, 34, 30, { wash: KGC.brick, washA: 1, w: 1, col: L }); human(-130, -20, 0.5, t, { body: '#5a5a3a', legs: '#3a2a1a', armR: 'hold', prop: 'oar', seed: 39110 + b, face: 'calm' }); pop(); } }
  function ground(t) {                                               // ближний берег: кирпичи, глина, рыцари, телега с волами
    blob([[-900, GR - 40], [300, GR - 70], [1000, GR - 50], [2000, GR - 30], [2000, 2400], [-900, 2400]], { wash: '#8a7a5a', washA: 1, w: 2, col: L }); const r = rng(39120); for (let i = 0; i < 60; i++) { ctx.fillStyle = 'rgba(60,40,20,0.35)'; ctx.fillRect(r() * 2600 - 700, GR + r() * 600, 10, 3); }
    for (let s2 = 0; s2 < 3; s2++) for (let q = 0; q < 6 - s2; q++) rect(560 + q * 44 + s2 * 22, GR + 120 - s2 * 22, 42, 20, { wash: q % 2 ? KGC.brick : KGC.brickL, washA: 1, w: 1, col: L });
    push(-200, GR + 200, 1); ell(0, -10, 80, 26, { wash: '#a8845a', washA: 1, w: 2, col: L }); ell(0, -16, 64, 18, { wash: '#c8a070', washA: 1, line: false }); pop();
    for (let q = 0; q < 2; q++) human(840 + q * 140, GR + 40, 0.85, t, { body: '#f0ece0', bodyD: '#b8b0a0', hat: 'helmet', hatCol: '#a8a8b0', long: 1, legs: '#4a4a4a', armR: 'hold', prop: 'spear', seed: 39130 + q, face: 'calm', flip: -1 });
    const kk = sm(clamp((t - EV.cs_king + 0.5) / 0.8)); push(lerp(1600, 1180, kk), GR + 120, 0.9, 0, -1); blob([[-90, -50], [-80, -120], [60, -130], [100, -100], [80, -50]], { wash: '#f4f0e8', washA: 1, w: 2, col: L }); ell(110, -136, 30, 22, { wash: '#f4f0e8', washA: 1, w: 1.6, col: L });
      for (const lx of [-60, -30, 50, 70]) pencil([[lx, -54], [lx + Math.sin(t * 9 + lx) * 8 * (1 - kk), 10]], { w: 8, col: '#5a5a5a', pass2: false }); rect(-60, -150, 120, 30, { wash: '#7a2a8a', washA: 1, w: 1.4, col: L });
      human(0, -110, 0.85, t, { body: '#7a2a8a', hat: 'crown', hatCol: '#f4c040', legs: '#4a3a2a', armR: 'wave', seed: 39140, face: 'smile' }); pop();
    push(-460, GR + 100, 0.8); rect(-120, -90, 240, 60, { wash: '#8a6a3a', washA: 1, w: 2, col: L }); for (const d of [-80, 80]) pencil(ellPts(d, -20, 36, 36, 0, 0, 20), { w: 6, col: '#4a2e18', pass2: false, gap: false }); for (let q = 0; q < 4; q++) rect(-100 + q * 50, -130, 40, 40, { wash: KGC.brick, washA: 1, w: 1, col: L }); blob([[140, -60], [150, -110], [260, -116], [290, -80], [270, -50]], { wash: '#8a6a4a', washA: 1, w: 1.8, col: L }); pop();
    castShadow(330, GR + 120, 100, 500, 0.4, 0.3); lightPool(SUN[0] + 300, GR + 60, 700, 140, 'rgba(255,230,190,1)', 0.22); }
  function sign(t) { if (t < EV.cs_name - 0.1) return; const k = popK(t, EV.cs_name - 0.1, 0.3); push(700, 1100, 0.85 * k, -0.03); rect(-260, -80, 520, 160, { wash: '#f4ecd8', washA: 1, w: 3, col: L }); txt('KÖNIGSBERG', 0, -26, 54, { col: KGC.brickD, font: 'Osw' }); txt('= КОРОЛЕВСКАЯ ГОРА', 0, 40, 38, { col: '#2a5a3a', font: 'Osw' }); pop(); }
  function front(t) { push(-250, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 30, col: '#4a3a24', pass2: false }); for (let q = 0; q < 6; q++) pencil([[-40, -800 + q * 140], [200, -860 + q * 140]], { w: 14, col: '#4a3a24', pass2: false }); pop(); }
  function extras(t) {                                              // кузнец с горном, плотник пилит бревно, женщина с корзиной, куры, собака
    push(-380, 1500, 0.9); rect(-80, -90, 160, 90, { wash: '#6a6a6a', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) { const fl = Math.sin(t * 12 + q) * 8; poly([[-60 + q * 30, -90], [-50 + q * 30, -140 - fl], [-40 + q * 30, -90]], { wash: q % 2 ? '#ff8a2a' : '#ffd24a', washA: 1, line: false }); } glow(0, -110, 80, 'rgba(255,150,60,1)', 0.3); pop();
    human(-260, 1500, 0.74, t, { body: '#5a3a2a', legs: '#3a2a1a', armR: 'up', prop: 'axe', propAng: Math.sin(t * 8) * 0.6, seed: 39160, face: 'calm', flip: -1 });
    push(280, 1520, 0.9); pencil([[-160, 0], [160, -20]], { w: 30, col: '#8a5a32', pass2: false }); pencil([[0, -60], [Math.sin(t * 10) * 30, 10]], { w: 4, col: '#c8c8c8', pass2: false }); pop(); human(380, 1520, 0.72, t, { body: '#6a6a3a', hat: 'cap', hatCol: '#5a4a3a', legs: '#3a2a1a', armR: 'hold', seed: 39161, face: 'calm', flip: -1 });
    human(1300, 1540, 0.74, t, { body: '#8a4a5a', hat: 'scarf', hatCol: '#e8e0d0', long: 1, legs: '#3a2a1a', armR: 'hold', seed: 39162, face: 'smile', flip: -1 });
    for (let q = 0; q < 3; q++) { const hop = Math.abs(Math.sin(t * 6 + q)) * 8; push(1100 + q * 50, 1660 - hop, 0.8); blob([[-20, 0], [-16, -26], [10, -28], [20, -12], [14, 0]], { wash: q % 2 ? '#f4f0e8' : '#c86a3a', washA: 1, w: 1.4, col: L }); pop(); }
  }
  WORLD.castle = (t, u, cat) => { lay(40, () => sky(t)); lay(8, () => hill(t)); lay(4, () => river_(t)); lay(2.2, () => extras(t)); lay(1, () => { ground(t); cat(); }); lay(0.62, () => front(t));
    lay(2.4, () => motes(20, [-100, 600, 1200, 1600], '#f4e0c0', t, 39150, { sp: 2, vx: 4, sz: 3, a: 0.5, wob: 10 })); };
  DIR.castle = {
    outfit: 'kolchuga', light: { side: -1, rim: '#ffe0b0' }, grade: ['#2a2a1a', 0.05], hud: t => sign(t),
    act: () => [[S0.castle, 'neutral'], [EV.cs_castle, 'awe'], [EV.cs_name, 'proud'], [EV.cs_king, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 1.0, prop: 'trowel', hand: [180, -300], look: t > EV.cs_king ? [0.9, 0] : [0.6, -0.7], point: t > EV.cs_castle && t < EV.cs_name }),
    cam: () => [[S0.castle, 560, 1010, -0.02], [EV.cs_castle, 600, 910, -0.06, 'x'], [EV.cs_name, 580, 1010, 0.02], [EV.cs_king, 680, 1070, 0.06], [S1.castle, 700, 1070, 0.08]]
  };
  TRANS_IN.castle = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const y = lerp(H + 100, -H, e); for (let r2 = 0; r2 < 16; r2++) for (let q = 0; q < 8; q++) rect(q * 140 - (r2 % 2) * 70, y + r2 * 70, 136, 66, { wash: (q + r2) % 3 ? KGC.brick : KGC.brickL, washA: 1, w: 2, col: KGC.ink }); }); } };
})();
