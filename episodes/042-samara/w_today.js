/* 042 — сцена `today` (2026). Синий час, проспект Ленина: ракета «Союз» стоит вертикально над павильоном музея «Самара Космическая»,
   её подсвечивают прожекторы от основания (главный свет — холодно-белый снизу), вокруг — тёплые фонари проспекта.
   Дальний план — многоэтажки с окнами, купол собора, краны; средний — проспект: троллейбус, трамвай, машины, велосипедист, прохожие;
   ближний — площадка у музея: лавки, дети с телефонами, собака на поводке, самокат, киоск с кофе; передний — ветки клёна и фонарный столб.
   «ступени ракеты Гагарина» — схема «Востока»: 4 боковых блока + центральный, золотом «СДЕЛАНО В КУЙБЫШЕВЕ», плашка «ВОСТОК · 12.04.1961»;
   «отсюда» — Том топает лапой (пыль, тряска); «Союз» — камера задирается вверх по ракете; «проспекте» — Том машет троллейбусу. Вход — ракетный дым. */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.td_stage = wtk('t1', 'ступени'); EV.td_gag = wtk('t1', 'Гагарина'); EV.td_here = wtk('t1', 'отсюда.'); EV.td_soyuz = wtk('t1', 'Союз'); EV.td_prosp = wtk('t1', 'проспекте!');
  KEYW.push('ступени', 'Гагарина', 'отсюда.', '«Союз»', 'проспекте!');
  SHAKES.push([EV.td_here + 0.05, 0.2, 6]);

  function sky(t) { vgrad(-900, 1100, ['#0a1430', '#1e3264', '#4a5a8e', '#d88a6a'], 1); for (let q = 0; q < 50; q++) { const r = rng(42910 + q); ctx.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.5})`; ctx.fillRect(r() * 1500 - 200, r() * 900 - 900, 3, 3); } }
  function skyline(t) { const B = 1120;
    for (let q = 0; q < 11; q++) { const x = -560 + q * 210, h = 260 + (q * 61 % 6) * 70; rect(x, B - h, 190, h, { wash: ['#2a3456', '#343e62', '#263050'][q % 3], washA: 1, w: 1.4, col: '#10142a' }); windows(x + 12, B - h + 16, 166, h - 30, 5, Math.floor(h / 40), 42920 + q, 0.5, '#ffd890', '#4a5a8a', 0.95); }
    push(1180, B, 1); rect(-60, -260, 120, 260, { wash: '#d8d0c0', washA: 1, w: 1.6, col: L }); blob([[-56, -260], [-64, -330], [0, -400], [64, -330], [56, -260]], { wash: '#e8b840', washA: 1, w: 1.6, col: L }); pencil([[0, -400], [0, -450]], { w: 4, col: L, pass2: false }); glow(0, -330, 80, 'rgba(255,220,120,1)', 0.3); pop();
    for (const x of [-300, 900]) { pencil([[x, B - 600], [x, B - 200]], { w: 8, col: '#e8a030', pass2: false }); pencil([[x - 200, B - 600], [x + 120, B - 600]], { w: 8, col: '#e8a030', pass2: false }); glow(x - 200, B - 600, 20, 'rgba(255,60,40,1)', 0.8); }
    depthFog('#4a5a8e', 0.16); }
  function rocket(t) {                                               // «Союз» над павильоном музея
    const X = 660, B = 1160; push(X, B, 0.66);
    rect(-360, -150, 720, 150, { wash: '#a8c0d8', washA: 0.85, w: 2.4, col: L }); for (let q = 0; q < 9; q++) pencil([[-360 + q * 90, -150], [-360 + q * 90, 0]], { w: 2, col: '#5a6a8a', pass2: false });
    rect(-380, -170, 760, 26, { wash: '#e8e8ec', washA: 1, w: 2, col: L }); signBoard(0, -100, 440, 54, 'САМАРА КОСМИЧЕСКАЯ', { bg: '#1e2a4a', col: '#f2f2f6', frame: '#e8a030', size: 30 });
    for (let q = 0; q < 6; q++) pencil([[-200 + q * 80, -170], [-150 + q * 60, -380]], { w: 6, col: '#c8c8d0', pass2: false });
    const C = '#eceef2', CD = '#a8aab8';
    for (const s of [-1, 1]) { shape([[s * 60, -380], [s * 150, -380], [s * 120, -700], [s * 70, -880]], { wash: C, washA: 1, w: 2.2, col: L }); shape([[s * 150, -380], [s * 120, -700], [s * 100, -700], [s * 125, -380]], { wash: CD, washA: 1, line: false }); rect(s * 105 - 18, -360, 36, 30, { wash: '#4a4a52', washA: 1, w: 1.4, col: L }); }
    rect(-60, -1460, 120, 1080, { wash: C, washA: 1, w: 2.4, col: L }); rect(-60, -1460, 34, 1080, { wash: CD, washA: 0.7, line: false });
    rect(-56, -1700, 112, 240, { wash: C, washA: 1, w: 2.2, col: L }); rect(-62, -1720, 124, 24, { wash: '#7a8a6a', washA: 1, w: 1.6, col: L });
    shape([[-56, -1720], [-50, -1900], [0, -2000], [50, -1900], [56, -1720]], { wash: C, washA: 1, w: 2.2, col: L }); pencil([[0, -2000], [0, -2080]], { w: 4, col: L, pass2: false });
    rect(-60, -1140, 120, 30, { wash: '#c8281e', washA: 1, line: false }); rect(-60, -1560, 120, 20, { wash: '#e8a030', washA: 1, line: false });
    for (let q = 0; q < 10; q++) pencil([[-60, -1440 + q * 100], [60, -1440 + q * 100]], { w: 1.4, col: '#8a8c9a', pass2: false });
    pop();
    for (const s of [-1, 1]) { shaft(X + s * 260, B - 40, 120, 2100, Math.PI + s * 0.12, 'rgba(220,235,255,1)', 0.12); glow(X + s * 260, B - 40, 60, 'rgba(220,235,255,1)', 0.5); }
    lightPool(X, B + 10, 420, 40, 'rgba(220,235,255,1)', 0.3); }
  function avenue(t) { const B = 1420;
    shape([[-800, 1170], [1900, 1170], [1900, 1700], [-800, 1700]], { wash: '#3a3e4a', washA: 1, w: 2, col: L });
    for (let q = 0; q < 14; q++) rect(-760 + q * 200, 1290, 110, 10, { wash: '#e8e0c8', washA: 0.8, line: false }); pencil([[-800, 1050], [1900, 1046]], { w: 2, col: '#1a1a1a', pass2: false }); pencil([[-800, 1066], [1900, 1062]], { w: 2, col: '#1a1a1a', pass2: false });
    const tb = ((t * 140) % 2600) - 1000; push(tb, 1330, 0.66);     // троллейбус
    rect(-330, -300, 660, 270, { wash: '#2e5f8a', washA: 1, w: 2.4, col: L }); rect(-330, -160, 660, 40, { wash: '#f2f2f6', washA: 1, w: 1.4, col: L });
    for (let q = 0; q < 6; q++) rect(-300 + q * 100, -280, 80, 100, { wash: '#ffe0a0', washA: 0.9, w: 1.4, col: L }); for (const d of [-40, 40]) pencil([[d, -300], [d + 120, -560]], { w: 4, col: L, pass2: false });
    for (const d of [-220, 220]) ell(d, -24, 40, 40, { wash: '#1a1a1a', washA: 1, w: 1.6, col: L }); glow(330, -80, 60, 'rgba(255,240,200,1)', 0.5); pop();
    for (let q = 0; q < 3; q++) { const cx = 1700 - ((t * 220 + q * 700) % 2600); push(cx, 1400, 0.62, 0, -1); blob([[-140, 0], [-130, -60], [-70, -100], [80, -100], [130, -60], [140, 0]], { wash: ['#c8281e', '#e8e8e8', '#2a2a2a'][q], washA: 1, w: 2, col: L });
      rect(-60, -92, 120, 36, { wash: '#a8c0d8', washA: 1, w: 1.2, col: L }); for (const d of [-80, 80]) ell(d, -4, 26, 26, { wash: '#1a1a1a', washA: 1, w: 1.4, col: L }); glow(-140, -40, 50, 'rgba(255,80,60,1)', 0.5); pop(); }
    const P = [[-300, '#e8b040', 'phone'], [-150, '#2a6a8a', undefined], [880, '#8a3a5a', 'phone'], [1040, '#3a3a3a', undefined], [1200, '#e8e0d0', 'phone']];
    P.forEach(([x, c, pr], i) => human(x, B + 40 + (i % 2) * 10, 0.7, t, { body: c, hair: ['#2a1a10', '#c8a060', '#5a3a1a'][i % 3], legs: '#2a2a3a', armR: pr ? 'up' : 'swing', prop: pr, seed: 42930 + i, face: i % 2 ? 'smile' : 'calm', flip: i % 2 ? -1 : 1, long: i === 2 }));
    const bx = ((t * 180) % 2400) - 700; push(bx, B + 50, 0.66); for (const d of [-60, 60]) ell(d, -40, 40, 40, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#1a1a1a' }); pencil([[-60, -40], [0, -100], [60, -40]], { w: 4, col: '#c8281e', pass2: false });
    human(0, -40, 0.9, t, { body: '#e8a030', hat: 'cap', hatCol: '#2a2a2a', legs: '#2a2a2a', armR: 'hold', seed: 42936, face: 'grin' }); pop(); }
  function plaza(t) {                                                // площадка у музея
    shape([[-900, GR - 90], [2100, GR - 90], [2100, 2400], [-900, 2400]], { wash: '#8a8890', washA: 1, w: 2, col: L });
    for (let r = 0; r < 8; r++) for (let q = 0; q < 16; q++) { const x = -900 + q * 200 + (r % 2) * 100, y = GR - 60 + r * 60; rect(x, y, 190, 56, { wash: (q + r) % 3 ? '#9a98a0' : '#7e7c86', washA: 1, w: 1.1, col: '#4a4850' }); }
    push(1240, GR + 40, 1); rect(-120, -300, 240, 300, { wash: '#2e5f8a', washA: 1, w: 2.4, col: L }); rect(-140, -330, 280, 40, { wash: '#e8a030', washA: 1, w: 2, col: L }); txt('КОФЕ', 0, -302, 30, { col: L, font: 'Osw' });
    rect(-100, -260, 200, 120, { wash: '#ffe0a0', washA: 0.9, w: 1.6, col: L }); glow(0, -200, 120, 'rgba(255,220,150,1)', 0.35); pop();
    push(-200, GR + 30, 1); rect(-180, -90, 360, 30, { wash: '#8a5a32', washA: 1, w: 2, col: L }); rect(-180, -150, 360, 26, { wash: '#8a5a32', washA: 1, w: 2, col: L }); for (const d of [-150, 150]) rect(d - 10, -60, 20, 60, { wash: '#2a2a2a', washA: 1, w: 1.4, col: L }); pop();
    human(-260, GR - 40, 0.7, t, { body: '#c8402a', hair: '#2a1a10', legs: '#2a2a3a', armR: 'up', prop: 'phone', seed: 42940, face: 'grin', long: 1 });
    human(-120, GR - 40, 0.52, t, { body: '#3a8a5a', hat: 'cap', hatCol: '#e8a030', legs: '#2a2a3a', armR: 'point', seed: 42941, face: 'grin' });
    human(1020, GR + 20, 0.78, t, { body: '#4a4a5a', hair: '#8a6a4a', legs: '#2a2a2a', armR: 'hold', seed: 42942, face: 'smile', flip: -1 });
    push(900, GR + 20, 0.5); blob([[-60, -10], [-50, -60], [40, -66], [70, -50], [90, -84], [112, -60], [80, -30], [60, -10]], { wash: '#d8b080', washA: 1, w: 2, col: L }); for (const d of [-40, 40]) pencil([[d, -14], [d, 30]], { w: 8, col: '#b89060', pass2: false }); pop();
    pencil([[960, GR - 420], [910, GR - 20]], { w: 2, col: '#c8281e', pass2: false });
    push(160, GR + 40, 1); pencil([[-40, 0], [60, 0]], { w: 8, col: '#2a2a2a', pass2: false }); pencil([[50, 0], [40, -150]], { w: 6, col: '#2a2a2a', pass2: false }); pencil([[20, -150], [60, -150]], { w: 6, col: '#2a2a2a', pass2: false }); for (const d of [-40, 60]) ell(d, 8, 14, 14, { wash: '#1a1a1a', washA: 1, line: false }); pop();
    for (const x of [500, 780]) { push(x, GR + 40, 1); rect(-14, -110, 28, 110, { wash: '#3a3a42', washA: 1, w: 1.6, col: L }); ell(0, -110, 16, 8, { wash: '#5a5a62', washA: 1, w: 1, col: L }); pop(); }
    if (t > EV.td_here && t < EV.td_here + 0.6) smoke(360, GR + 40, t, 6, '#c8c4cc', 0.5 * (1 - (t - EV.td_here) / 0.6), 42950, { sp: 1.2, s0: 20, grow: 80, rise: 20 });
    lightPool(560, GR + 60, 500, 60, 'rgba(220,235,255,1)', 0.25); castShadow(1020, GR + 20, 60, 200, -0.4, 0.2); }
  function front(t) { push(-120, 160, 1, Math.sin(t * 1.1) * 0.02); pencil([[-120, -60], [120, 180], [260, 420]], { w: 24, col: '#2a1a10', pass2: false });
    for (const [tx, ty, n] of [[120, 180, 7], [260, 420, 8], [40, 60, 6]]) { pencil([[tx, ty], [tx + 120, ty - 40]], { w: 8, col: '#2a1a10', pass2: false });
      for (let q = 0; q < n; q++) { const a = q / n * 6.283 + t * 0.3, x = tx + 120 + Math.cos(a) * 70, y = ty - 40 + Math.sin(a) * 50; push(x, y, 1, a); blob([[0, 0], [30, -26], [56, -8], [70, -36], [84, 0], [60, 30], [20, 30]], { wash: ['#c8601e', '#e8a030', '#a84a1a'][q % 3], washA: 1, w: 1.4, col: L }); pop(); } } pop();
    push(1180, 1980, 1); pencil([[0, 0], [0, -1700]], { w: 28, col: '#2a2a30', pass2: false }); pencil([[0, -1700], [-150, -1760]], { w: 14, col: '#2a2a30', pass2: false }); ell(-160, -1740, 40, 18, { wash: '#ffe8b0', washA: 1, w: 1.6, col: L }); glow(-160, -1730, 160, 'rgba(255,220,150,1)', 0.35); pop();
    motes(14, [-100, 300, 1180, 1600], '#e8a030', t, 42960, { sp: 30, vx: -20, sz: 8, a: 0.7, wob: 30 }); }

  WORLD.today = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => skyline(t)); lay(5, () => rocket(t)); lay(3, () => avenue(t)); lay(1, () => { plaza(t); cat(); }); lay(0.62, () => front(t)); depthFog('#2a3a6a', 0.03);
  };
  DIR.today = {
    outfit: 'hoodieSMR', light: { side: 1, rim: '#d8e8ff' }, grade: ['#2a3a6a', 0.06],
    hud: t => { if (t > EV.td_stage && t < EV.td_soyuz) { const k = popK(t, EV.td_stage, 0.3); push(250, 1000, k, -0.02);   // схема «Востока»
        rect(-170, -380, 340, 700, { wash: '#14203a', washA: 0.92, w: 3, col: '#e8a030' }); txt('ВОСТОК', 0, -330, 40, { col: '#f2f2f6', font: 'Osw' });
        const g = clamp((t - EV.td_gag) / 0.4); rect(-24, -260, 48, 420, { wash: lerpC('#dce0e8', '#eab840', g), washA: 1, w: 2, col: L }); poly([[-24, -260], [0, -300], [24, -260]], { wash: '#dce0e8', washA: 1, w: 1.6, col: L });
        for (const s of [-1, 1]) for (const d of [28, 64]) shape([[s * d, 160], [s * (d + 30), 160], [s * (d + 16), -40]], { wash: lerpC('#dce0e8', '#eab840', g), washA: 1, w: 1.6, col: L });
        txt('СТУПЕНИ —', 0, 230, 30, { col: '#eab840', font: 'Osw' }); txt('КУЙБЫШЕВ', 0, 270, 34, { col: '#eab840', font: 'Osw' }); pop();
        if (t > EV.td_gag) { const k2 = popK(t, EV.td_gag, 0.3); push(680, 820, k2, 0.03); rect(-250, -50, 500, 100, { wash: SMC.paper, washA: 0.96, w: 3, col: L }); txt('12.04.1961 · ГАГАРИН', 0, 12, 40, { col: SMC.bordo, font: 'Osw' }); pop(); } } },
    act: () => [[S0.today, 'proud'], [EV.td_gag, 'awe'], [EV.td_here, 'proud'], [EV.td_soyuz, 'awe'], [EV.td_prosp, 'laugh']],
    pose: (t, u, b) => Object.assign(b, { x: t < EV.td_soyuz ? 470 : lerp(470, 380, sm(clamp((t - EV.td_soyuz) / 0.6))), y: GR + 130, s: 0.86, walk: t > EV.td_soyuz && t < EV.td_soyuz + 0.6 ? t * 9 : 0,
      look: t > EV.td_prosp ? [-0.6, -0.2] : t > EV.td_soyuz ? [0.3, -1] : [0.4, -0.3], point: t > EV.td_here - 0.1 && t < EV.td_soyuz, hand: t > EV.td_here - 0.1 && t < EV.td_soyuz ? [160, -120] : t > EV.td_prosp ? [-180, -520 + Math.sin(t * 16) * 30] : undefined,
      squash: Math.abs(t - EV.td_here - 0.05) < 0.1 ? 0.07 : 0, tailUp: t > EV.td_soyuz }),
    cam: () => [[S0.today, 600, 980, -0.06], [EV.td_stage, 560, 1000, 0.02], [EV.td_here, 520, 1060, 0.08], [EV.td_soyuz, 600, 900, 0], [EV.td_soyuz + 0.8, 640, 300, -0.12], [EV.td_prosp - 0.1, 620, 560, -0.08], [S1.today, 560, 960, -0.02]]
  };
  TRANS_IN.today = { a: 0.2, b: 0.4, fx(k, t, A, B) { const e = sm(k), cov = 1 - Math.abs(e - 0.5) * 2;   // ракетный дым: пламя снизу, клубы вверх
    scr(() => { ctx.drawImage(e < 0.5 ? A : B, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(540, 2000, 50, 540, 2000, 900); g.addColorStop(0, `rgba(255,220,140,${0.9 * cov})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
      ctx.save(); const r = rng(42970); for (let q = 0; q < 44; q++) { const sp = 0.5 + r() * 0.9, x = 540 + (r() - 0.5) * 1500 * (0.3 + e), y = 2150 - e * 2700 * sp + r() * 400, rad = (140 + r() * 240) * (0.3 + cov);
        ctx.fillStyle = `rgba(${232 + q % 3 * 7},${226 + q % 4 * 6},${220 + q % 2 * 10},${0.9 * cov + 0.05})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.283); ctx.fill(); } ctx.restore(); }); } };
})();
