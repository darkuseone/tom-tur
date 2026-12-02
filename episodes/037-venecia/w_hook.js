/* 037 — сцена `hook`. 0–1,25 с: глобус — от Сибири к Адриатике тянется пунктир «?» → наезд в лагуну (остров-«рыба», Гранд-канал) →
   облачная вспышка → Гранд-канал на закате: палаццо по обе стороны, Салюте и колокольня вдали, гондолы и вапоретто.
   Нижняя треть кадра — «аквариумный» разрез под водой: под палаццо лес свай вверх ногами в иле, на свае бирка «СИБИРЬ?».
   Главный свет — низкое закатное солнце справа; второй — холодная бирюза под водой. Том на набережной: на «держит» стучит
   по полосатой свае-пали (качается), на «нырнул» камера проваливается под воду к сваям, на «Отматываем» — часы.
   Планы — window.VQ (кнопка возвращается сюда — петля). */
(() => {
  const G1 = 1.25, L = VEC.ink, SUN = [930, 520], WL = 1180;
  EV.hk_zoom = 0.38; EV.hk_land = G1; EV.hk_sib = wtk('h1', 'Сибирская'); EV.hk_hold = wtk('h1', 'держит'); EV.hk_dive = wtk('h1', 'нырнул'); EV.hk_check = wtk('h1', 'проверил'); EV.hk_go = wtk('h2', 'Отматываем');
  KEYW.push('Венецию?', 'проверил.');
  function sky(t) { vgrad(-900, 1250, ['#2a3a7a', '#8a6aa0', '#f0a070', '#ffd890'], 1); glow(SUN[0], SUN[1], 200, 'rgba(255,210,140,1)', 0.35); ell(SUN[0], SUN[1], 60, 60, { wash: '#fff0c8', washA: 1, line: false });
    for (let i = 0; i < 5; i++) { const y = 200 + i * 70, dx = (t * 8 + i * 90) % 260; blob([[-260 + dx, y], [200 + dx, y - 20], [800 + dx, y - 8], [1300, y + 10], [300, y + 18]], { wash: i % 2 ? '#f8c0a0' : '#ffe0c0', washA: 0.45, line: false }); }
    for (let i = 0; i < 5; i++) { const x = 140 + i * 150 + Math.sin(t * 0.8 + i) * 40, y = 380 + (i % 2) * 50; pencil([[x - 16, y - Math.sin(t * 8 + i) * 8], [x, y], [x + 16, y - Math.sin(t * 8 + i) * 8]], { w: 3, col: '#3a2a3a', pass2: false }); } }
  function far(t) {                                                   // даль: Салюте слева, колокольня справа, низкие дома в дымке
    salute(140, WL - 20, 0.62, t); campanile(1000, WL - 30, 0.6, t);
    for (let i = 0; i < 9; i++) palazzo(-300 + i * 190 + (i > 3 ? 220 : 0), WL - 20, 170, 200 + (i % 3) * 50, [VEC.ochre, VEC.pink, VEC.cream, VEC.terra][i % 4], t, { seed: 30 + i, floors: 3, pali: false, chim: 1, door: false });
    depthFog('#f8d0b0', 0.08); }
  function banks(t) {                                                 // средний план: правый берег крупно, левый — уходящий ряд
    palazzo(-420, WL, 380, 520, VEC.pink, t, { seed: 1, plants: 1, laundry: 1 }); palazzo(-40, WL, 300, 470, VEC.ochreL, t, { seed: 2, shutCol: '#2a6a5a' });
    palazzo(660, WL, 420, 640, VEC.cin, t, { seed: 3, plants: 1, floors: 4 }); palazzo(1080, WL, 360, 560, VEC.cream, t, { seed: 4, laundry: 1, smoke: 1 });
    for (let i = 0; i < 4; i++) { const x = 700 + i * 90; rect(x - 40, WL - 150, 80, 18, { wash: '#f4f0e8', washA: 1, w: 1.2, col: L }); human(x, WL - 30, 0.5, t, { body: ['#2a4a8a', '#e8b030', '#c84a3a', '#3a3a44'][i], hat: i % 2 ? 'brim' : undefined, hatCol: '#f4f0e8', legs: '#2a2a36', armR: i === 1 ? 'wave' : 'hold', prop: i === 2 ? 'phone' : undefined, seed: 37020 + i, face: 'smile', flip: i % 2 ? -1 : 1 }); }
    push(820, WL - 120, 1); for (let q = 0; q < 3; q++) { pencil([[q * 110, 0], [q * 110, -110]], { w: 3, col: '#3a3a3a', pass2: false }); poly([[q * 110 - 60, -110], [q * 110, -150], [q * 110 + 60, -110]], { wash: q % 2 ? '#f4f0e8' : VEC.cin, washA: 1, w: 1.4, col: L }); } pop();
  }
  function water(t) {                                                 // канал + разрез под водой: ил, лес свай, бирка
    canal(WL, t);
    reflect(WL, () => { palazzo(660, WL, 420, 640, VEC.cin, t, { seed: 3, floors: 4, pali: false }); }, 0.16);
    rect(-900, WL + 120, 2900, 1500, { wash: '#0e3a44', washA: 0.85, line: false }); pencil([[-900, WL + 120], [2000, WL + 120]], { w: 4, col: VEC.lagoonL, a: 0.7, pass2: false });
    const sib = t > EV.hk_sib - 0.05;
    for (let i = 0; i < 22; i++) pile(380 + i * 42 + (i % 2) * 8, WL + 130, 380 + (i % 3) * 40, 30, t, { col: i % 4 ? VEC.wood : VEC.larch, tag: i === 9 && sib ? 'СИБИРЬ?' : null });
    blob([[-900, WL + 420], [200, WL + 400], [800, WL + 440], [2000, WL + 410], [2000, WL + 1400], [-900, WL + 1400]], { wash: VEC.mud, washA: 0.92, w: 2, col: L });
    const r = rng(37030); for (let i = 0; i < 70; i++) ctx.fillStyle = 'rgba(20,14,8,0.35)', ctx.fillRect(r() * 2800 - 800, WL + 440 + r() * 500, 4 + r() * 8, 3);
    for (let i = 0; i < 5; i++) fishV(500 + i * 170, WL + 220 + (i % 2) * 60, 0.7, t, ['#c8d8d0', '#e8c060', '#a8c0c8'][i % 3], i);
    motes(26, [300, WL + 140, 1300, WL + 420], '#e8fff8', t, 37031, { sp: -14, vx: 0, sz: 4, a: 0.5, wob: 6 });
    shaft(SUN[0] - 200, WL + 120, 140, 320, 0.15, 'rgba(160,255,240,1)', 0.12);
    gondola(560, WL + 10, 0.75, t, { pass: '#c84a6a', seed: 1 }); const vx = -500 + ((t * 120) % 2400);
    push(vx, WL + 6, 0.55); blob([[-380, -10], [380, -10], [420, -60], [-400, -60]], { wash: '#f4f0e0', washA: 1, w: 2, col: L }); rect(-300, -160, 520, 100, { wash: '#e8d070', washA: 1, w: 2, col: L }); for (let q = 0; q < 7; q++) rect(-280 + q * 72, -148, 56, 60, { wash: '#2a4a5a', washA: 1, w: 1.2, col: L }); rect(-40, -60, 80, 30, { wash: '#1a3a7a', washA: 1, line: false }); txt('1', 0, -44, 30, { col: '#ffffff', font: 'Osw' }); pop();
  }
  function quay(t) {                                                  // набережная Тома: камень истрийский, полосатая пали, кафе
    const r = rng(37050); rect(-600, 1560, 1080, 900, { wash: VEC.stone, washA: 1, w: 2.4, col: L });
    for (let row = 0; row < 8; row++) for (let c = 0; c < 9; c++) { const bx = -600 + c * 130 + (row % 2) * 65, by = 1580 + row * 70; if (bx > 470) continue; rect(bx, by, Math.min(126, 476 - bx), 66, { wash: r() > 0.5 ? '#ddd4be' : '#efe6d2', washA: 1, w: 1.2, col: VEC.stoneD }); }
    rect(-600, 1550, 1080, 24, { wash: '#f8f0dc', washA: 1, w: 2, col: L }); rect(470, 1550, 30, 900, { wash: VEC.stoneD, washA: 1, w: 2, col: L });
    pencil(ellPts(470, 1640, 22, 22, 0, 0, 24), { w: 5, col: '#3a3a3a', pass2: false, gap: false }); line([[470, 1660], [520, 1700], [560, 1640]], { w: 4, col: '#c8a868', pass2: false });
    push(420, 1600, 1); rect(-20, -60, 40, 60, { wash: '#3a3a3a', washA: 1, w: 1.6, col: L }); ell(0, -62, 26, 10, { wash: '#4a4a4a', washA: 1, w: 1.4, col: L }); pop();
    push(-150, 1560, 1); pencil([[0, 0], [0, -620]], { w: 9, col: '#1e1e22', pass2: false }); rect(-26, -700, 52, 80, { wash: '#f8e8b0', washA: 1, w: 2, col: L }); poly([[-36, -700], [0, -740], [36, -700]], { wash: '#1e1e22', washA: 1, w: 1.6, col: L }); pop();
    push(-280, 1640, 1); ell(0, -80, 70, 14, { wash: '#f4f0e8', washA: 1, w: 1.6, col: L }); pencil([[0, -80], [0, 0]], { w: 4, col: '#2a2a2a', pass2: false }); for (const d of [-1, 1]) { pencil([[d * 90, 0], [d * 90, -90], [d * 70, -110]], { w: 4, col: '#2a2a2a', pass2: false }); } rect(-20, -112, 12, 30, { wash: '#a8202a', washA: 0.8, w: 1, col: L }); rect(14, -106, 12, 24, { wash: '#f8f0d0', washA: 0.8, w: 1, col: L }); pop();
    human(90, 1600, 0.85, t, { body: '#3a6ac8', hat: 'brim', hatCol: '#f4e8c8', legs: '#e8e0d0', armR: 'up', prop: 'phone', seed: 37060, face: 'grin', flip: -1 });
    push(170, 1640, 1); rect(-40, -70, 80, 70, { wash: '#c8282a', washA: 1, w: 1.6, col: L }); rect(-10, -96, 20, 26, { wash: '#2a2a2a', washA: 1, line: false }); pop();
    const kk = t > EV.hk_hold && t < EV.hk_hold + 0.8 ? Math.sin((t - EV.hk_hold) * 20) * (1 - (t - EV.hk_hold) / 0.8) * 0.12 : 0;
    push(560, 1580, 1, kk); pali(0, 0, 420, [VEC.cin, '#f4f0e8'], t, 3); pop();
    for (let i = 0; i < 4; i++) pigeon(-60 + i * 90, 1680 + (i % 2) * 20, 1, t, i);
    push(-60, 1660, 1); ell(0, 0, 80, 18, { wash: '#f4f0e8', washA: 1, w: 1.6, col: L }); pencil([[0, 0], [0, 120]], { w: 5, col: '#2a2a2a', pass2: false }); ell(-24, -12, 14, 18, { wash: '#f8f0d8', washA: 1, w: 1.2, col: L }); ell(20, -10, 16, 8, { wash: '#7a3a1a', washA: 1, w: 1.2, col: L }); pop();
    lightPool(700, 1700, 700, 160, 'rgba(255,210,150,1)', 0.25); castShadow(330, 1690, 100, 520, -0.35, 0.3);
    if (t > EV.hk_dive && t < EV.hk_dive + 0.6) { const k = (t - EV.hk_dive) / 0.6; for (let i = 0; i < 14; i++) { const a = -Math.PI * (0.1 + i / 16), d = 40 + k * 260; ell(640 + Math.cos(a) * d, WL - 20 + Math.sin(a) * d * 0.8 + k * k * 300, 10, 14, { wash: '#e8fff8', washA: 0.9 * (1 - k), line: false }); } }
  }
  function front(t) { push(-260, 900, 1); for (let i = 0; i < 2; i++) { pencil([[i * 60, 1300], [i * 60, -400]], { w: 22, col: '#2a1a14', pass2: false }); } poly([[-200, -380], [0, -600], [320, -380]], { wash: VEC.cin, washA: 1, w: 2, col: L }); pop();
    push(1300, 1700, 1); for (let q = 0; q < 6; q++) ell(-40 + q * 30, -60 - (q % 2) * 20, 30, 26, { wash: q % 2 ? '#e83a5a' : '#3a8a3a', washA: 1, w: 1.2, col: L }); rect(-90, -40, 220, 60, { wash: VEC.terra, washA: 1, w: 2, col: L }); pop(); }
  window.VQ = { sky, far, banks, water, quay, front, WL };
  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, Object.assign({ t1: G1 }, VE_GLOBE))); return; }
    lay(40, () => sky(t)); lay(16, () => far(t)); lay(5, () => banks(t)); lay(3, () => water(t)); lay(1, () => { quay(t); cat(); }); lay(0.6, () => front(t));
    lay(2.2, () => motes(18, [-100, 600, 1200, 1200], '#ffe8c0', t, 37040, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 }));
    GLOBE.burst(t, G1);
  };
  DIR.hook = {
    outfit: 'hoodieVE', light: { side: 1, rim: '#ffc890' }, grade: ['#2a1a3a', 0.05],
    act: () => [[0, 'awe'], [EV.hk_land, 'suspicious'], [EV.hk_sib, 'shock'], [EV.hk_hold, 'sideeye'], [EV.hk_dive, 'grin'], [EV.hk_check, 'smug'], [EV.hk_go, 'grin']],
    pose: (t, u, b) => { const w1 = clamp((t - G1) / 0.8), x = lerp(-40, 330, sm(w1)), knock = t > EV.hk_hold && t < EV.hk_hold + 0.5, hop = t > EV.hk_dive && t < EV.hk_dive + 0.5 ? Math.sin((t - EV.hk_dive) / 0.5 * Math.PI) * 60 : 0;
      return Object.assign(b, { x, y: 1680 - hop, s: 1.0, walk: w1 < 1 ? t * 9 : 0, look: t > EV.hk_dive && t < EV.hk_go ? [0.6, 0.7] : [0.7, -0.3], hand: knock ? [200, -260 + Math.sin(t * 30) * 20] : (t > EV.hk_go ? [170, -360] : [160, -300]), point: t > EV.hk_sib && t < EV.hk_hold, squash: hop ? -0.06 : 0, watchInHand: t > EV.hk_go, glow: t > EV.hk_go ? 0.5 : 0, tailUp: t > EV.hk_go }); },
    cam: () => [[0, 540, 960, 0], [G1, 540, 960, 0], [G1 + 0.01, 620, 900, -0.12], [G1 + 0.8, 580, 980, -0.04], [EV.hk_sib, 600, 1060, 0.04, 'x'], [EV.hk_dive, 620, 1080, 0.04], [EV.hk_dive + 0.5, 700, 1520, 0.16, 'x'], [EV.hk_check + 0.2, 680, 1480, 0.14], [EV.hk_go, 460, 1180, 0.14], [S1.hook, 470, 1200, 0.22]]
  };
  TRANS_IN.tunnel = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(A, 1 + e * 0.4, 540, 960, 1, null, 0, 0, e * 0.6); scr(() => { ctx.save(); ctx.globalAlpha = e; ctx.drawImage(B, 0, 0); ctx.restore(); }); } };
})();
