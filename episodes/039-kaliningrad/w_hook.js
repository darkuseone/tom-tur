/* 039 — сцена `hook`. 0–1,25 с: глобус — пунктир Царское Село → Кёнигсберг, эксклав подсвечен янтарём → наезд → облака →
   2026, Центральная площадь на Королевской горе: пустырь на месте замка и снесённого Дома Советов, раскопки фундаментов, за ним Преголя,
   собор Канта на острове, Рыбная деревня, чайки, туристы. Главный свет — низкое балтийское солнце сквозь облака справа.
   На «исчезла» над пустырём проступает призрак замка (контур) и янтарная панель — и рассыпается; на «следу» по земле к люку в подвал
   светятся янтарные следы; Том светит фонарём. Планы — window.KQ (петля). */
(() => {
  const G1 = 1.25, L = KGC.ink, GR = 1560, SUN = [900, 520];
  EV.hk_zoom = 0.38; EV.hk_land = G1; EV.hk_gone = wtk('h1', 'исчезла'); EV.hk_city = wtk('h1', 'Калининграде!'); EV.hk_trace = wtk('h1', 'следу.'); EV.hk_go = wtk('h2', 'Отматываем');
  KEYW.push('Калининграде!', 'следу.');
  const ghost = t => t > EV.hk_gone - 0.05 && t < EV.hk_go ? Math.sin(clamp((t - EV.hk_gone + 0.05) / (EV.hk_go - EV.hk_gone)) * Math.PI) : 0;
  function sky(t) { vgrad(-900, 1300, ['#5a6a8a', '#9aa8b8', '#e8d8c0'], 1); glow(SUN[0], SUN[1], 200, 'rgba(255,230,190,1)', 0.35); for (let i = 0; i < 6; i++) { const dx = (t * 10 + i * 90) % 300; blob([[-300 + dx + i * 280, 220 + (i % 3) * 90], [-60 + dx + i * 280, 180 + (i % 3) * 90], [180 + dx + i * 280, 210 + (i % 3) * 90], [-40 + dx + i * 280, 250 + (i % 3) * 90]], { wash: i % 2 ? '#c8ccd4' : '#e8e8ec', washA: 0.8, line: false }); }
    for (let i = 0; i < 5; i++) { const x = 200 + i * 150 + Math.sin(t * 0.8 + i) * 40, y = 480 + (i % 2) * 40; pencil([[x - 16, y - Math.sin(t * 7 + i) * 7], [x, y], [x + 16, y - Math.sin(t * 7 + i) * 7]], { w: 3, col: '#3a3a4a', pass2: false }); } }
  function far(t) {                                                  // остров с собором, Рыбная деревня, мост, река
    river(1180, t); rect(-200, 1100, 700, 90, { wash: '#5a8a5a', washA: 1, w: 2, col: L }); cathedralK(200, 1110, 0.7, t);
    for (let i = 0; i < 6; i++) { const x = 640 + i * 130, h = 220 + (i % 3) * 40; push(x, 1180, 1); rect(-60, -h, 120, h, { wash: ['#f4e8d0', '#e8c8a0', '#d8e0e8'][i % 3], washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) { pencil([[-60, -h + 40 + q * 50], [60, -h + 40 + q * 50]], { w: 5, col: '#5a3a22', pass2: false }); pencil([[-60 + q * 40, -h], [-60 + q * 40, 0]], { w: 4, col: '#5a3a22', pass2: false }); } poly([[-70, -h], [0, -h - 90], [70, -h]], { wash: KGC.brick, washA: 1, w: 2, col: L }); pop(); }
    rect(-700, 1150, 2600, 24, { wash: '#8a8a8a', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 26; q++) pencil([[-700 + q * 100, 1150], [-700 + q * 100, 1200]], { w: 4, col: '#6a6a6a', pass2: false });
    depthFog('#d8dce4', 0.07); }
  function site(t) {                                                 // пустырь на месте замка: забор, раскопки фундаментов, кран, люди
    rect(-900, 1300, 2900, 400, { wash: '#a89878', washA: 1, w: 2, col: L }); const r = rng(39020); for (let i = 0; i < 60; i++) { ctx.fillStyle = 'rgba(80,60,40,0.35)'; ctx.fillRect(r() * 2600 - 700, 1310 + r() * 300, 10, 3); }
    for (let q = 0; q < 5; q++) { rect(-300 + q * 260, 1360, 200, 50, { wash: KGC.brickD, washA: 1, w: 1.6, col: L }); for (let c = 0; c < 6; c++) pencil([[-300 + q * 260 + c * 34, 1360], [-300 + q * 260 + c * 34, 1410]], { w: 1, col: '#4a1a10', pass2: false }); }
    for (let q = 0; q < 18; q++) pencil([[-700 + q * 150, 1300], [-700 + q * 150, 1200]], { w: 4, col: '#4a4a4a', pass2: false }); pencil([[-700, 1220], [2000, 1220]], { w: 2, col: '#4a4a4a', pass2: false }); pencil([[-700, 1260], [2000, 1260]], { w: 2, col: '#4a4a4a', pass2: false });
    push(1220, 1300, 1); pencil([[0, 0], [0, -620]], { w: 12, col: '#e8b030', pass2: false }); pencil([[-300, -600], [200, -600]], { w: 10, col: '#e8b030', pass2: false }); pencil([[-260, -600], [-260, -400]], { w: 2, col: '#3a3a3a', pass2: false }); rect(-290, -400, 60, 40, { wash: '#6a6a6a', washA: 1, w: 1.4, col: L }); pop();
    const P = [[-120, '#3a6ac8', 'phone'], [80, '#e83a5a', null], [760, '#f4e070', 'stick'], [920, '#2a2a3a', null], [1060, '#4a8a6a', 'phone']];
    P.forEach(([x, c, pr], i) => human(x, 1330 + (i % 2) * 20, 0.62, t, { body: c, hat: i % 2 ? 'cap' : 'scarf', hatCol: '#e8e0d0', legs: '#2a2a36', armR: pr ? 'up' : 'swing', prop: pr || undefined, seed: 39030 + i, face: t > EV.hk_gone && t < EV.hk_go ? 'shock' : 'smile', flip: x > 600 ? -1 : 1 }));
    const g = ghost(t); if (g > 0) { const S2 = 0.7, X = 560, B = 1300, P2 = [[-590, 0], [-590, -520], [-500, -660], [-430, -520], [-430, -400], [-90, -400], [-90, -900], [0, -1200], [90, -900], [90, -400], [430, -400], [430, -520], [500, -660], [590, -520], [590, 0]].map(([a, b]) => [X + a * S2, B + b * S2]);
      sil(P2, '#ffe0a8', 0.6 * g); pencil(P2.concat([P2[0]]), { w: 6, col: '#fff2d0', a: 0.95 * g, pass2: false, gap: true }); txt('ЗАМОК · 1255–1968', X, B - 300, 34, { col: '#fff2d0', font: 'Osw', a: g });
      if (g > 0.3) amberPanel(X, B - 470, 200, 130, t, { shine: 1 }); }
  }
  function ground(t) {                                               // мостовая, люк в подвал, янтарные следы, урна, голуби
    rect(-900, GR - 40, 2900, 900, { wash: '#8a8a86', washA: 1, w: 2, col: L }); for (let q = 0; q < 18; q++) for (let r2 = 0; r2 < 8; r2++) rect(-700 + q * 140 + (r2 % 2) * 70, GR - 30 + r2 * 60, 130, 52, { wash: (q + r2) % 3 ? '#9a9a94' : '#7a7a74', washA: 1, w: 1, col: '#5a5a56' });
    push(800, GR + 160, 1); ell(0, 0, 110, 40, { wash: '#3a3a3a', washA: 1, w: 3, col: L }); for (let q = 0; q < 5; q++) pencil([[-80 + q * 40, -26], [-80 + q * 40, 26]], { w: 3, col: '#5a5a5a', pass2: false }); if (t > EV.hk_trace) glow(0, 0, 120, 'rgba(255,170,40,1)', 0.35); pop();
    if (t > EV.hk_trace - 0.1) { const k = clamp((t - EV.hk_trace + 0.1) / 0.7); for (let i = 0; i < 7; i++) { if (i / 7 > k) break; ell(380 + i * 60, GR + 120 + (i % 2) * 30, 16, 9, { wash: KGC.amberL, washA: 0.9, w: 1, col: KGC.amberD }); } }
    push(-200, GR + 120, 1); rect(-30, -90, 60, 90, { wash: '#3a4a3a', washA: 1, w: 1.6, col: L }); pop(); for (let i = 0; i < 3; i++) { push(120 + i * 60, GR + 260, 1, 0, i % 2 ? -1 : 1); blob([[-22, 0], [-12, -18], [10, -20], [20, -8], [12, 4]], { wash: '#8a8a96', washA: 1, w: 1.4, col: L }); pop(); }
    push(1080, GR + 140, 1); rect(-150, -120, 300, 120, { wash: '#6a4a2a', washA: 1, w: 2, col: L }); poly([[-180, -240], [180, -240], [150, -170], [-150, -170]], { wash: KGC.brick, washA: 1, w: 2, col: L }); for (const d of [-140, 140]) pencil([[d, -170], [d, -120]], { w: 5, col: '#3a2a1a', pass2: false }); for (let q = 0; q < 8; q++) ell(-120 + q * 34, -132, 12, 10, { wash: [KGC.amber, KGC.amberL, '#c86a08'][q % 3], washA: 1, w: 1, col: KGC.amberD }); txt('ЯНТАРЬ', 0, -204, 30, { col: '#fff2d0', font: 'Osw' }); pop();
    human(1240, GR + 160, 0.8, t, { body: '#5a6a3a', hat: 'scarf', hatCol: '#e8c040', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 39050, face: 'smile', flip: -1 });
    push(-60, GR + 300, 1); rect(-140, -40, 280, 20, { wash: '#6a4a2a', washA: 1, w: 1.6, col: L }); rect(-140, -90, 280, 16, { wash: '#6a4a2a', washA: 1, w: 1.6, col: L }); for (const d of [-120, 120]) pencil([[d, -20], [d, 30]], { w: 6, col: '#2a2a2a', pass2: false }); pop();
    push(500, GR + 340, 1); for (const d of [-70, 70]) pencil(ellPts(d, 0, 46, 46, 0, 0, 24), { w: 5, col: '#2a2a2a', pass2: false, gap: false }); line([[-70, 0], [-10, -60], [70, 0]], { w: 5, col: KGC.brick, pass2: false }); pencil([[-10, -60], [40, -60], [70, 0]], { w: 5, col: KGC.brick, pass2: false }); pop();
    lightPool(SUN[0] - 200, GR + 80, 800, 160, 'rgba(255,230,190,1)', 0.22); castShadow(330, GR + 120, 100, 500, -0.4, 0.3);
  }
  function front(t) { push(-260, 1000, 1); pencil([[0, 1300], [0, -500]], { w: 16, col: '#2a2a2e', pass2: false }); for (const d of [-1, 1]) { rect(d * 50 - 24, -580, 48, 70, { wash: '#f8f0d0', washA: 1, w: 2, col: L }); } pop();
    push(1330, 1900, 1.2); for (let q = 0; q < 7; q++) ell(-40 + (q % 3) * 50, -500 + Math.floor(q / 3) * 90, 90, 70, { wash: q % 2 ? '#3a5a3a' : '#2a4a2a', washA: 1, w: 1.6, col: L }); pencil([[0, 0], [0, -400]], { w: 20, col: '#3a2a1a', pass2: false }); pop(); }
  window.KQ = { sky, far, site, ground, front };
  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, KG_GLOBE))); return; }
    lay(40, () => sky(t)); lay(14, () => far(t)); lay(4, () => site(t)); lay(1, () => { ground(t); cat(); }); lay(0.62, () => front(t));
    lay(2.2, () => motes(16, [-100, 600, 1200, 1500], '#ffe8c0', t, 39040, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 }));
    GLOBE.burst(t, G1);
  };
  DIR.hook = {
    outfit: 'hoodieKG', light: { side: 1, rim: '#ffd8a0' }, grade: ['#1a2a3a', 0.05],
    act: () => [[0, 'awe'], [EV.hk_land, 'suspicious'], [EV.hk_gone, 'shock'], [EV.hk_city, 'sideeye'], [EV.hk_trace, 'smug'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - G1) / 0.8); return Object.assign(b, { x: lerp(-40, 320, sm(w1)), y: GR + 120, s: 1.0, walk: w1 < 1 ? t * 9 : 0, prop: t > EV.hk_trace - 0.2 && t < EV.hk_go ? 'lantern' : undefined, glow: t > EV.hk_go ? 0.5 : (t > EV.hk_trace ? 0.4 : 0),
      look: t > EV.hk_trace ? [0.8, 0.6] : [0.7, -0.4], hand: t > EV.hk_go ? [170, -360] : [170, -280], point: t > EV.hk_gone && t < EV.hk_trace - 0.2, watchInHand: t > EV.hk_go, tailUp: t > EV.hk_go }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 620, 960, -0.1], [G1 + 0.8, 580, 1080, 0.0], [EV.hk_gone, 600, 1020, -0.04, 'x'], [EV.hk_trace, 620, 1180, 0.1, 'x'], [EV.hk_go, 480, 1140, 0.12], [S1.hook, 480, 1160, 0.2]]
  };
  TRANS_IN.tunnel = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.4, 540, 960, 1, null, 0, 0, e * 0.8); scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); }); } };
})();
