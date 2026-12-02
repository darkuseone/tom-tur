/* 038 — сцена `meadows` (s1): «Сначала тут был оазис в пустыне: испанцы назвали его «Лас-Вегас» — «Луга».»
   1829, долина Вегаса: красные горы, пустыня с юккой и кактусами, посреди — зелёный луг у родников, тополя, камыш, ручей;
   пайюты у хижин из веток; с холма спускается караван торговцев с мулами (Рафаэль Ривера на коне впереди).
   Главный свет — полуденное солнце сверху-справа, жаркое марево; второй — холодная бирюза родника.
   На «оазис» Том зачерпывает воду — брызги, луг зеленеет; на «испанцы» караван выходит из-за холма; на «Луга» — табличка-словарь
   «LAS VEGAS = ЛУГА», трава колышется волной. */
(() => {
  const L = VLC.ink, GR = 1560, SUN = [900, 360];
  EV.md_oasis = wtk('s1', 'оазис'); EV.md_span = wtk('s1', 'испанцы'); EV.md_name = wtk('s1', 'Лас-Вегас»'); EV.md_mead = wtk('s1', 'Луга».');
  KEYW.push('пустыне:', '«Луга».');
  const green = t => sm(clamp((t - EV.md_oasis) / 0.8));
  function sky(t) { vgrad(-900, 1300, ['#3a7ad8', '#8ac0e8', '#f8e8c8'], 1); glow(SUN[0], SUN[1], 220, 'rgba(255,240,200,1)', 0.4); ell(SUN[0], SUN[1], 60, 60, { wash: '#fffbe8', washA: 1, line: false });
    for (let i = 0; i < 3; i++) { const x = 200 + i * 300 + Math.sin(t * 0.4 + i) * 80, y = 420 + i * 30; pencil([[x - 22, y - 10], [x, y], [x + 22, y - 10]], { w: 4, col: '#2a1a1a', pass2: false }); } }
  function far(t) { mountainsV(1120, t, { col: '#c8704a', colD: '#8a4a2a' }); mountainsV(1200, t, { col: '#d8905a', colD: '#a86a3a' }); depthFog('#f8e0c0', 0.08); }
  function valley(t) {                                               // пустыня, луг у родников, тополя, пайюты, караван
    sandGround(1220, t, { seed: 1 }); const g = green(t);
    blob([[-200, 1300], [100, 1240], [600, 1230], [1000, 1260], [1300, 1320], [900, 1420], [200, 1420]], { wash: lerpC('#a8a060', '#4aa04a', g), washA: 1, w: 2, col: L });
    for (let i = 0; i < 40; i++) { const x = -150 + i * 36, sw = Math.sin(t * 2 + i * 0.4) * (t > EV.md_mead ? 12 : 4); line([[x, 1340 + (i % 3) * 20], [x + sw, 1290 + (i % 3) * 20]], { w: 3, col: lerpC('#8a8a4a', '#2a8a3a', g), pass2: false }); }
    ell(560, 1320, 160, 34, { wash: '#4ad0d8', washA: 1, w: 2, col: L }); ell(560, 1316, 100, 18, { wash: '#a8f0f0', washA: 0.7, line: false }); line([[700, 1330], [900, 1370], [1100, 1360], [1400, 1400]], { w: 14, col: '#4ad0d8', pass2: false });
    for (let i = 0; i < 5; i++) { const x = 160 + i * 220, h = 260 + (i % 2) * 60, sw = Math.sin(t * 0.8 + i) * 6; pencil([[x, 1300], [x + sw, 1300 - h]], { w: 12, col: '#6a4a2a', pass2: false }); for (let q = 0; q < 6; q++) ell(x + sw - 60 + (q % 3) * 60, 1300 - h - 40 + Math.floor(q / 3) * 60, 60, 50, { wash: lerpC('#a8a868', q % 2 ? '#4a9a3a' : '#6ab84a', g), washA: 1, w: 1.4, col: L }); }
    for (let h = 0; h < 2; h++) { push(-80 + h * 200, 1300, 0.9); blob([[-80, 0], [-60, -110], [0, -140], [60, -110], [80, 0]], { wash: '#a88a5a', washA: 1, w: 2, col: L }); for (let q = 0; q < 7; q++) pencil([[-70 + q * 22, 0], [-6 + q * 4, -130]], { w: 1.4, col: '#7a5a3a', pass2: false }); rect(-20, -60, 40, 60, { wash: '#2a1a10', washA: 1, w: 1, col: L }); pop(); }
    for (let q = 0; q < 3; q++) human(-40 + q * 120 + (q > 1 ? 340 : 0), 1330, 0.6, t, { body: ['#a8784a', '#8a5a3a', '#c89a6a'][q], hair: '#1a1410', legs: '#6a4a2a', armR: q === 1 ? 'hold' : 'swing', prop: q === 1 ? 'spear' : undefined, seed: 38100 + q, face: 'calm', flip: q > 1 ? -1 : 1 });
    const ck = sm(clamp((t - EV.md_span + 0.3) / 1.4));
    for (let m = 0; m < 4; m++) { const x = lerp(1500, 860, ck) + m * 130, y = 1260 + m * 6; push(x, y, 0.55, 0, -1); blob([[-90, -40], [-80, -100], [60, -110], [100, -80], [80, -40]], { wash: m === 0 ? '#5a3a2a' : '#8a6a4a', washA: 1, w: 2, col: L }); ell(110, -110, 30, 22, { wash: m === 0 ? '#5a3a2a' : '#8a6a4a', washA: 1, w: 1.6, col: L });
      for (const lx of [-70, -40, 50, 80]) pencil([[lx, -44], [lx + Math.sin(t * 8 + lx) * 8, 10]], { w: 7, col: '#4a3a2a', pass2: false }); if (m > 0) rect(-50, -150, 100, 50, { wash: '#c8b080', washA: 1, w: 1.4, col: L });
      human(0, -90, 0.8, t, { body: ['#2a4a8a', '#8a3a2a', '#5a5a3a', '#6a4a6a'][m], hat: 'brim', hatCol: '#3a2a1a', legs: '#3a2a2a', armR: m === 0 ? 'point' : 'hold', seed: 38110 + m, face: 'calm' }); pop(); }
  }
  function ground(t) {                                               // ближний план: песок, камни, кактусы, ящерица, череп быка
    sandGround(GR, t, { seed: 2 }); for (let i = 0; i < 6; i++) blob([[-500 + i * 300, GR + 120], [-460 + i * 300, GR + 70], [-400 + i * 300, GR + 76], [-370 + i * 300, GR + 120]], { wash: VLC.rock, washA: 1, w: 1.6, col: L });
    cactusV(-120, GR + 60, 1.1); joshua(1080, GR + 90, 1.0, t); cactusV(820, GR + 180, 0.8);
    push(600, GR + 260, 1); blob([[-60, 0], [-50, -30], [40, -34], [70, -10], [40, 6]], { wash: '#f4ecd8', washA: 1, w: 1.6, col: L }); for (const d of [-1, 1]) line([[d * 40, -24], [d * 90, -60], [d * 110, -40]], { w: 6, col: '#f4ecd8', pass2: false }); pop();
    const lx = 200 + Math.sin(t * 2) * 40; push(lx, GR + 300, 1, 0, Math.cos(t * 2) > 0 ? 1 : -1); blob([[-60, 0], [-20, -10], [30, -8], [50, 0], [30, 6], [-20, 8]], { wash: '#8a9a4a', washA: 1, w: 1.4, col: L }); for (const d of [-1, 1]) pencil([[d * 14, 0], [d * 26, 16]], { w: 3, col: '#6a7a3a', pass2: false }); pop();
    tumble(lerp(-300, 1400, ((t - S0.meadows) * 0.25) % 1), GR + 160, 1, t);
    if (t > EV.md_oasis && t < EV.md_oasis + 0.6) { const k = (t - EV.md_oasis) / 0.6; for (let i = 0; i < 12; i++) { const a = -Math.PI * (0.15 + i / 14); ell(560 + Math.cos(a) * k * 160, GR - 10 + Math.sin(a) * k * 160 + k * k * 160, 8, 12, { wash: '#a8f0f0', washA: 0.9 * (1 - k), line: false }); } }
    ell(540, GR + 10, 120, 24, { wash: '#4ad0d8', washA: 1, w: 2, col: L }); castShadow(330, GR + 120, 100, 300, 0.6, 0.3); lightPool(560, GR + 60, 500, 120, 'rgba(255,240,200,1)', 0.25);
  }
  function card(t) { if (t < EV.md_name - 0.1) return; const k = popK(t, EV.md_name - 0.1, 0.3); push(700, 1080, 0.9 * k, -0.03); rect(-230, -80, 460, 160, { wash: '#f8f0dc', washA: 1, w: 3, col: L });
    txt('LAS VEGAS', 0, -30, 54, { col: VLC.red, font: 'Osw' }); txt('= «ЛУГА»', 0, 40, 50, { col: VLC.green, font: 'Osw' }); pop(); }
  function front(t) { push(-260, 2000, 1.3); cactusV(0, 0, 2.4); pop(); push(1340, 2100, 1.2); joshua(0, 0, 2.6, t, 3); pop(); }
  function extras(t) {                                              // толстороги на камнях, орёл, корзинщица-пайюта, кролик
    for (let q = 0; q < 2; q++) { push(980 + q * 120, 1280 - q * 30, 0.7, 0, -1); blob([[-60, 0], [-50, -60], [40, -66], [70, -40], [50, 0]], { wash: '#a8845a', washA: 1, w: 1.8, col: L }); ell(80, -70, 24, 20, { wash: '#a8845a', washA: 1, w: 1.6, col: L }); pencil(ellPts(70, -84, 20, 18, 0.5, 0, 16), { w: 6, col: '#6a5a3a', pass2: false }); for (const lx of [-40, -20, 30, 46]) pencil([[lx, -6], [lx, 26]], { w: 5, col: '#6a4a2a', pass2: false }); pop(); }
    const ex = 300 + Math.sin(t * 0.5) * 300; push(ex, 560 + Math.sin(t) * 30, 1); line([[-80, 0], [-30, -24 + Math.sin(t * 4) * 16], [0, 0], [30, -24 + Math.sin(t * 4) * 16], [80, 0]], { w: 6, col: '#3a2a1a', pass2: false }); pop();
    human(-260, 1560, 0.72, t, { body: '#a8784a', hair: '#1a1410', legs: '#6a4a2a', armR: 'hold', seed: 38140, face: 'calm' }); push(-200, 1570, 0.8); blob([[-40, 0], [-50, -50], [-30, -70], [30, -70], [50, -50], [40, 0]], { wash: '#c8a060', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 4; q++) pencil([[-44, -10 - q * 14], [44, -10 - q * 14]], { w: 2, col: '#8a5a2a', pass2: false }); pop();
    const rx = 900 + Math.abs(Math.sin(t * 3)) * 20; push(rx, 1660, 0.8); ell(0, -16, 22, 14, { wash: '#b8a088', washA: 1, w: 1.4, col: L }); for (const d of [-6, 6]) ell(d + 18, -38, 4, 14, { wash: '#b8a088', washA: 1, w: 1, col: L }); pop();
  }
  WORLD.meadows = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(4, () => valley(t)); lay(1, () => { ground(t); cat(); }); lay(2.2, () => extras(t)); lay(0.62, () => front(t));
    lay(2.4, () => motes(20, [-100, 700, 1200, 1700], '#f8e8c8', t, 38120, { sp: 2, vx: 6, sz: 3, a: 0.5, wob: 10 }));
  };
  DIR.meadows = {
    outfit: 'colono', light: { side: 1, rim: '#fff0c0' }, grade: ['#3a2a0a', 0.05], hud: t => card(t),
    act: () => [[S0.meadows, 'neutral'], [EV.md_oasis, 'grin'], [EV.md_span, 'suspicious'], [EV.md_name, 'talk'], [EV.md_mead, 'proud']],
    pose: (t, u, b) => { const scoop = t > EV.md_oasis - 0.2 && t < EV.md_oasis + 0.6; return Object.assign(b, { x: 330, y: GR + 120, s: 1.0, squash: scoop ? 0.08 : 0, tilt: scoop ? 0.12 : 0, hand: scoop ? [220, -120] : [180, -320], look: t > EV.md_span ? [0.9, -0.2] : [0.6, 0.6], point: t > EV.md_span && t < EV.md_name }); },
    cam: () => [[S0.meadows, 560, 1240, 0.06], [EV.md_oasis, 560, 1300, 0.12], [EV.md_span, 680, 1180, 0.0, 'x'], [EV.md_mead, 600, 1200, 0.06], [S1.meadows, 600, 1200, 0.08]]
  };
  TRANS_IN.meadows = { a: 0.1, b: 0.35, fx(k, t, A, B) { const e = sm(k); drawBuf(B); scr(() => { const r = rng(38130); for (let i = 0; i < 40; i++) ell(r() * W, r() * H, 120 + r() * 260, 60 + r() * 120, { wash: VLC.sandD, washA: 0.9 * (1 - e), line: false, rot: r() }); ctx.save(); ctx.globalAlpha = (1 - e) * 0.8; ctx.fillStyle = VLC.sand; ctx.fillRect(0, 0, W, H); ctx.restore(); }); } };
})();
