/* 044 — сцена `boom` (s4, 1901): «И к девятьсот первому Баку даёт половину нефти всей планеты!»
   Лес деревянных вышек до горизонта, розово-жёлтый закат за спиной фонтана: главный свет — низкое солнце позади, всё в контровом золоте.
   Бьёт нефтяной фонтан, его чёрный дождь накрывает поле; рабочие роют канавы-амбары, арбы с бочками, фотограф 1901 года с треногой,
   зеваки, мальчишки, собака. На «Баку» фонтан взмывает (удар), на «половину» над полем крутится планета-диаграмма: половина — чёрная
   нефть, «≈ 50 % НЕФТИ МИРА»; на «планеты!» Том, весь в нефти, вскидывает руки. Переход — доски вышки захлопываются ставнями и падают. */
(() => {
  const L = BKC.ink;
  EV.bm_901 = wtk('s4', 'девятьсот'); EV.bm_baku = wtk('s4', 'Баку'); EV.bm_half = wtk('s4', 'половину'); EV.bm_planet = wtk('s4', 'планеты!');
  KEYW.push('Баку', 'половину', 'планеты!'); SHAKES.push([EV.bm_baku, 0.4, 10]);
  const gk = t => t < S0.boom + 0.25 ? 0 : sm(clamp((t - S0.boom - 0.25) / 0.5)) * (t > EV.bm_baku ? 1.25 : 0.8);

  function sky(t) { vgrad(-300, 1300, ['#2a2a4a', '#8a4a6a', '#f08a5a', '#ffd890'], 1); glow(620, 1080, 320, 'rgba(255,230,160,1)', 0.5); ell(620, 1080, 110, 110, { wash: '#fff0c0', washA: 1, line: false });
    rays(620, 1080, -1.57, 2.6, 1400, '#ffe0a0', 0.12, 12, t);
    for (let q = 0; q < 5; q++) { const x = ((q * 330 + t * 10) % 1800) - 400, y = 300 + q * 80; blob([[x, y], [x + 180, y - 40], [x + 380, y - 14], [x + 420, y + 24], [x + 40, y + 30]], { wash: q % 2 ? '#6a3a5a' : '#8a4a5a', washA: 0.7, line: false }); pencil([[x + 40, y + 28], [x + 380, y + 20]], { w: 3, col: '#ffc080', a: 0.55, pass2: false }); } }
  function forest(t, n, y, s, seed, col) { for (let q = 0; q < n; q++) { const r = rng(seed + q), x = -300 + q * (1700 / n) + r() * 40; derrickBK(x, y + r() * 20, s * (0.85 + r() * 0.3), t, { boards: r() > 0.35, boardCol: col, soak: 0.6 });
      if (r() > 0.7) { const c = 0.5 + 0.5 * Math.sin(t * 2 + q); ell(x, y - 560 * s, 30 * s, 12 * s, { wash: '#1a120a', washA: 0.6 * c, line: false }); } } }
  function far(t) { const g = blob([[-400, 1180], [400, 1160], [1500, 1175], [1500, 1400], [-400, 1400]], { wash: '#4a3030', washA: 1, w: 2, col: L }); forest(t, 22, 1190, 0.3, 44700, '#2a1a1a');
    for (let q = 0; q < 6; q++) { const x = -200 + q * 300; pencil([[x, 1190], [x, 1120]], { w: 4, col: '#2a1a1a', pass2: false }); pencil([[x - 16, 1126], [x + 16, 1126]], { w: 3, col: '#2a1a1a', pass2: false }); }
    pencil([[-400, 1124], [1500, 1124]], { w: 1.4, col: '#2a1a1a', a: 0.6, pass2: false }); }
  function mid(t) { const g = blob([[-400, 1300], [400, 1290], [1500, 1300], [1500, 1600], [-400, 1600]], { wash: '#5a3a2e', washA: 1, w: 2, col: L }); hatch(g.path, g.bb, { gap: 16, ang: 0.1, col: '#1a0a04', a: 0.3, w: 1.2 });
    forest(t, 9, 1320, 0.6, 44720, '#3a2418'); for (let q = 0; q < 3; q++) ell(100 + q * 420, 1420, 150, 24, { wash: BKC.oil, washA: 1, w: 1.6, col: L });
    pencil([[-400, 1480], [1500, 1440]], { w: 12, col: '#3a3a40', pass2: false }); for (let q = 0; q < 8; q++) rect(-300 + q * 220, 1438 + q * -5, 14, 40, { wash: '#2a2a30', washA: 1, w: 1.2, col: L }); }
  function gusher(t) { const k = gk(t); if (k <= 0) return; derrickBK(760, 1560, 0.95, t, { boards: true, boardCol: '#2a1a12', soak: 1 }); gusherBK(760, 1500, 900 * k, t, Math.min(1, k), { rim: '#ffd890' });
    glow(760, 600, 300, 'rgba(255,220,160,1)', 0.12); }
  function crew(t) {                                                         // у фонтана: рабочие с лопатами, арбы с бочками, фотограф, зеваки, мальчишки, собака
    const g = blob([[-400, 1600], [400, 1590], [1500, 1600], [1500, 2400], [-400, 2400]], { wash: '#4a2e22', washA: 1, w: 2.2, col: L }); hatch(g.path, g.bb, { gap: 18, ang: -0.2, col: '#120804', a: 0.35, w: 1.4 });
    ell(760, 1700, 360, 50, { wash: BKC.oil, washA: 1, w: 2, col: L }); pencil([[500, 1690], [900, 1684]], { w: 6, col: '#ffc080', a: 0.5, pass2: false });
    [[420, '#5a4a36', 'swing', 'cap'], [560, '#3a3a3a', 'up', 'fur'], [980, '#6a4a2a', 'swing', 'cap'], [1120, '#4a4a5a', 'up', 'fur']].forEach(([x, c, ar, h], i) =>
      human(x, 1720, 0.6, t, { body: c, legs: '#2a2420', skin: '#a8784e', hair: '#1a1410', beard: i % 2, hat: h, hatCol: '#2a2420', armR: ar, armL: ar === 'up' ? 'up' : undefined, prop: ar === 'swing' ? 'axe' : undefined, seed: 44740 + i, face: t > EV.bm_baku ? 'shock' : 'calm', flip: x > 760 ? -1 : 1 }));
    push(1300, 1760, 0.62, 0, -1); for (const dx of [-30, 0, 30]) pencil([[0, -170], [dx * 2, 0]], { w: 5, col: '#2a1a10', pass2: false }); rect(-50, -230, 100, 70, { wash: '#2a2420', washA: 1, w: 2, col: L }); ell(-50, -196, 22, 22, { wash: '#6a7a8a', washA: 1, w: 1.6, col: L }); pop();
    human(1380, 1770, 0.62, t, { body: '#2a2a34', legs: '#2a2a34', skin: '#e0b090', hair: '#3a2a1a', beard: 1, hat: 'brim', hatCol: '#14141a', armR: 'hold', seed: 44750, face: 'happy', flip: -1 });
    for (const [x, c] of [[-40, '#8a3a2a'], [60, '#3a5a7a'], [140, '#6a6a3a']]) human(x, 1760, 0.56, t, { body: c, legs: '#2a2420', skin: '#c08a5e', hair: '#1a1410', hat: 'cap', hatCol: '#2a2420', armR: 'point', seed: 44760 + x, face: 'shock' });
    human(230, 1780, 0.4, t, { body: '#c8b080', legs: '#3a3026', skin: '#c08a5e', hair: '#1a1410', hat: 'cap', hatCol: '#3a2a1a', armR: 'up', armL: 'up', seed: 44770, face: 'happy' });
    push(330, 1790, 0.4); blob([[-60, 0], [-50, -40], [20, -46], [60, -30], [70, 0]], { wash: '#8a6a4a', washA: 1, w: 2, col: L }); ell(70, -46, 18, 14, { wash: '#8a6a4a', washA: 1, w: 1.6, col: L }); pop();
    push(1180, 1720, 0.55); horseBK(0, 0, 1, t, { col: '#5a3a24' }); pop(); for (const dx of [-90, 0, 90]) { ell(1000 + dx, 1640, 34, 40, { wash: '#6a4426', washA: 1, w: 1.6, col: L }); pencil([[970 + dx, 1630], [1030 + dx, 1630]], { w: 3, col: '#2a1808', pass2: false }); }
    lightPool(760, 1700, 700, 90, '#ffd890', 0.22); }
  function rain(t) { const k = gk(t); if (k <= 0) return; ctx.save(); const r = rng(hsh(FRAME, 4475)); for (let i = 0; i < 140 * k; i++) { const x = r() * 1600 - 260, y = (r() * 2200 + t * 900 * (0.6 + r() * 0.5)) % 2200 - 200;
      ctx.fillStyle = '#0e0804'; ctx.globalAlpha = 0.75; ctx.fillRect(x, y, 3 + r() * 4, 12 + r() * 20); } ctx.restore(); ctx.globalAlpha = 1; }
  function front(t) { push(0, 260, 1); push(1240, 1960, 1.4, 0, -1); derrickBK(0, 0, 0.5, t, { boards: true, boardCol: '#1a100a', soak: 1 }); pop();
    for (const [x, s] of [[60, 1.3]]) { push(x, 1900, s); blob([[-52, 0], [-62, -70], [-52, -150], [52, -150], [62, -70], [52, 0]], { wash: '#4a2e18', washA: 1, w: 2.4, col: L }); for (const y of [-26, -70, -122]) pencil([[-58, y], [58, y]], { w: 6, col: '#1a0a04', pass2: false }); ell(0, -150, 52, 12, { wash: BKC.oil, washA: 1, w: 1.6, col: L }); pop(); }
    pencil([[200, 1960], [520, 1900]], { w: 16, col: '#2a1a10', pass2: false }); poly([[500, 1880], [560, 1870], [570, 1920], [510, 1930]], { wash: '#6a6a72', washA: 1, w: 1.6, col: L }); pop(); }
  function planet(t) { if (t < EV.bm_half - 0.1) return; const k = popK(t, EV.bm_half - 0.1, 0.35), f = sm(clamp((t - EV.bm_half) / 0.6)); push(600, 850, 0.85 * k);
    rect(-250, -190, 500, 420, { wash: 'rgba(16,10,8,0.9)', washA: 1, w: 3, col: BKC.gold }); const R = 120;
    ell(0, -30, R, R, { wash: '#2a7aa0', washA: 1, w: 3, col: L }); for (const [x, y, rx, ry] of [[-50, -70, 50, 30], [40, 10, 60, 40], [-20, 40, 30, 20]]) blob(ellPts(x, y - 30, rx, ry, 0, 0, 9), { wash: '#5a9a4a', washA: 1, w: 1.6, col: L });
    ctx.save(); ctx.beginPath(); ctx.moveTo(0, -30); ctx.arc(0, -30, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * f); ctx.closePath(); ctx.fillStyle = '#0c0804'; ctx.globalAlpha = 0.92; ctx.fill(); ctx.restore(); ctx.globalAlpha = 1;
    pencil([[0, -30 - R], [0, -30 + R]], { w: 4, col: BKC.gold, a: f, pass2: false }); txt('≈ 50 % НЕФТИ МИРА', 0, 140, 44, { col: '#ffcf6a', font: 'Osw' }); txt('1901 · БАКУ', 0, 190, 30, { col: BKC.paper, font: 'Osw' }); pop(); }

  WORLD.boom = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(8, () => mid(t)); lay(4, () => gusher(t)); lay(2, () => crew(t)); lay(1, () => { cat(); castShadow(300, 1760, 110, 260, 0.2, 0.35); }); lay(0.6, () => front(t));
    lay(1.5, () => rain(t)); lay(3, () => motes(24, [0, 1080, 900, 1700], '#ffd890', t, 44780, { sp: -10, vx: 10, sz: 3, a: 0.5, wob: 10 }));
    scr(() => moodDark(620, 1000, 600, 1500, '#1a0a14', 0.4)); depthFog('#c07a6a', 0.05);
  };
  DIR.boom = {
    outfit: 'neftyanik', light: { side: 1, rim: '#ffd890' }, grade: ['#e08a5a', 0.05],
    hud: t => { planet(t); },
    act: () => [[S0.boom, 'shock'], [EV.bm_901, 'talk'], [EV.bm_baku, 'shock'], [EV.bm_half, 'awe'], [EV.bm_planet, 'laugh']],
    pose: (t, u, b) => { const w = sm(clamp((u - 0.05) / 0.4));
      return Object.assign(b, { x: lerp(160, 300, w), y: 1760, s: 0.9, walk: w > 0 && w < 1 ? t * 10 : 0, look: t > EV.bm_baku ? [0.6, -0.8] : [0.8, -0.2],
        hand: t > EV.bm_planet ? [120, -500] : t > EV.bm_half ? [190, -420] : [150, -300], handF: t > EV.bm_planet ? [-120, -500] : undefined, tailUp: t > EV.bm_baku, squash: t > EV.bm_baku && t < EV.bm_baku + 0.3 ? 0.06 : 0 }); },
    cam: () => [[S0.boom, 600, 1080, -0.12], [EV.bm_baku, 640, 1020, -0.08], [EV.bm_half, 620, 1120, 0.02], [S1.boom, 600, 1140, 0.08]]
  };
  TRANS_IN.boom = { a: 0.0, b: 0.4, fx(k, t, A, B) { const e = sm(k), n = 9, h = H / n;   // доски вышки захлопываются ставнями и падают — под ними 1901
    scr(() => { ctx.drawImage(e < 0.5 ? A : B, 0, 0);
      for (let i = 0; i < n; i++) { const d = clamp(e * 2 - i * 0.04), x = i % 2 ? W * (1 - Math.min(1, d * 1.3)) : -W + W * Math.min(1, d * 1.3), fall = e > 0.5 ? (e - 0.5) * 2 : 0, y = i * h + fall * fall * (H + 400) * (0.7 + 0.3 * ((i * 7) % 3));
        ctx.save(); ctx.translate(x + W / 2, y + h / 2); ctx.rotate(fall * (i % 2 ? 0.3 : -0.3)); ctx.fillStyle = i % 2 ? '#6a4426' : '#7a5030'; ctx.fillRect(-W / 2 - 20, -h / 2, W + 40, h + 2);
        ctx.strokeStyle = '#1a0e06'; ctx.lineWidth = 5; ctx.strokeRect(-W / 2 - 20, -h / 2, W + 40, h + 2); ctx.fillStyle = '#1a0e06'; for (const nx of [-W / 2 + 40, W / 2 - 40]) { ctx.beginPath(); ctx.arc(nx, 0, 7, 0, 6.3); ctx.fill(); }
        ctx.globalAlpha = 0.25; ctx.fillRect(-W / 2, h * 0.1, W, 3); ctx.restore(); } }); } };
})();
