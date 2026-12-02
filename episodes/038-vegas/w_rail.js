/* 038 — сцена `rail` (s3): «Город родила железная дорога: в девятьсот пятом участки распродали за два дня.»
   15 мая 1905: деревянная станция, паровоз San Pedro, LA & Salt Lake с паром, палаточный городок, помост аукциониста с молотком,
   толпа покупателей с поднятыми руками, доска-план участков. Главный свет — утреннее солнце справа сквозь пар.
   На «железная» въезжает паровоз (пар на весь кадр); на «девятьсот» — молоток аукциониста; на «распродали» клетки плана краснеют
   «ПРОДАНО», Том поднимает табличку «№ 7»; на «два дня» — табло «15–16 МАЯ · 2 ДНЯ». */
(() => {
  const L = VLC.ink, GR = 1560, SUN = [960, 420];
  EV.rl_train = wtk('s3', 'железная'); EV.rl_year = wtk('s3', 'девятьсот'); EV.rl_sold = wtk('s3', 'распродали'); EV.rl_days = wtk('s3', 'дня.');
  KEYW.push('дорога:', 'дня.');
  const tr = t => sm(clamp((t - EV.rl_train + 0.6) / 1.2)), sold = t => clamp((t - EV.rl_sold) / Math.max(0.6, EV.rl_days - EV.rl_sold + 0.3));
  function sky(t) { vgrad(-900, 1300, ['#5a9ad8', '#b8d8e8', '#f8e4c0'], 1); glow(SUN[0], SUN[1], 220, 'rgba(255,236,190,1)', 0.4); ell(SUN[0], SUN[1], 54, 54, { wash: '#fff8e0', washA: 1, line: false }); rays(SUN[0], SUN[1], 2.5, 0.6, 1200, 'rgba(255,236,200,1)', 0.1, 6, t); }
  function far(t) { mountainsV(1160, t, { col: '#b8805a', colD: '#8a5a3a' }); depthFog('#f0e0c8', 0.08); }
  function town(t) {                                                 // палатки, первые дома, станция, телеграф, паровоз
    sandGround(1250, t, { seed: 5 });
    for (let i = 0; i < 9; i++) { const x = -400 + i * 170 + (i > 4 ? 300 : 0); push(x, 1280, 0.8); poly([[-70, 0], [0, -110], [70, 0]], { wash: i % 2 ? '#f4ecd8' : '#e8dcc0', washA: 1, w: 2, col: L }); pencil([[0, -110], [0, -140]], { w: 3, col: '#5a3a22', pass2: false }); rect(-14, -50, 28, 50, { wash: '#2a1a10', washA: 1, line: false }); pop(); }
    for (let i = 0; i < 3; i++) { push(-260 + i * 240, 1300, 1); rect(-90, -170, 180, 170, { wash: ['#c89a6a', '#a8b0b8', '#d8b888'][i], washA: 1, w: 2, col: L }); rect(-100, -200, 200, 40, { wash: '#8a5a32', washA: 1, w: 1.6, col: L }); txt(['HOTEL', 'BANK', 'SALOON'][i], 0, -180, 30, { col: '#f4ecd8', font: 'Osw' }); rect(-24, -80, 48, 80, { wash: '#2a1a10', washA: 1, w: 1.2, col: L }); pop(); }
    for (let i = 0; i < 8; i++) { const x = -500 + i * 280; pencil([[x, 1300], [x, 1040]], { w: 6, col: '#5a3a22', pass2: false }); pencil([[x - 30, 1060], [x + 30, 1060]], { w: 4, col: '#5a3a22', pass2: false }); } pencil([[-500, 1070], [1700, 1066]], { w: 1.6, col: '#3a2a1a', pass2: false });
    push(980, 1320, 1); rect(-200, -200, 400, 200, { wash: '#c8784a', washA: 1, w: 2, col: L }); poly([[-230, -200], [0, -270], [230, -200]], { wash: '#6a3a2a', washA: 1, w: 2, col: L }); rect(-140, -250, 280, 40, { wash: '#f4ecd8', washA: 1, w: 1.6, col: L }); txt('LAS VEGAS', 0, -228, 30, { col: VLC.red, font: 'Osw' }); for (let q = 0; q < 3; q++) rect(-150 + q * 110, -150, 70, 90, { wash: '#ffe0a0', washA: 1, w: 1.4, col: L }); pop();
    pencil([[-900, 1360], [2000, 1360]], { w: 6, col: '#4a4a4a', pass2: false }); pencil([[-900, 1384], [2000, 1384]], { w: 6, col: '#4a4a4a', pass2: false }); for (let q = 0; q < 30; q++) rect(-880 + q * 100, 1356, 16, 34, { wash: '#6a4a2a', washA: 1, line: false });
    const x = lerp(1900, 400, tr(t)); push(x, 1360, 0.9); rect(-260, -200, 300, 160, { wash: '#1a1a1e', washA: 1, w: 2, col: L }); rect(40, -260, 160, 220, { wash: '#2a2a30', washA: 1, w: 2, col: L }); rect(60, -240, 120, 80, { wash: '#ffd890', washA: 1, w: 1.4, col: L });
    rect(-240, -300, 50, 100, { wash: '#1a1a1e', washA: 1, w: 2, col: L }); poly([[-260, -300], [-170, -300], [-180, -340], [-250, -340]], { wash: '#1a1a1e', washA: 1, w: 2, col: L }); ell(-300, -80, 30, 60, { wash: '#c8282a', washA: 1, w: 2, col: L }); ell(-262, -140, 20, 20, { wash: '#ffe8a0', washA: 1, w: 1.6, col: L });
    for (const d of [-180, -80, 100]) { push(d, -40, 1, -t * 6 * (1 - tr(t))); pencil(ellPts(0, 0, 44, 44, 0, 0, 24), { w: 8, col: '#c8282a', pass2: false, gap: false }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283; pencil([[0, 0], [Math.cos(a) * 40, Math.sin(a) * 40]], { w: 3, col: '#c8282a', pass2: false }); } pop(); }
    rect(260, -200, 340, 160, { wash: '#2a5a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) rect(280 + q * 80, -180, 56, 60, { wash: '#ffe0a0', washA: 1, w: 1.2, col: L });
    for (let q = 0; q < 5; q++) { const ph = (t * 0.8 + q / 5) % 1; ell(-215 + ph * 120, -360 - ph * 400, 40 + ph * 120, 30 + ph * 80, { wash: '#f4f4f0', washA: 0.8 * (1 - ph), line: false }); } pop();
  }
  function auction(t) {                                              // помост, аукционист, доска-план, толпа
    push(760, GR + 40, 1); rect(-200, -160, 400, 160, { wash: '#8a5a32', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) pencil([[-200, -140 + q * 26], [200, -140 + q * 26]], { w: 1.4, col: '#5a3a22', pass2: false });
    rect(-210, -170, 420, 18, { wash: '#f4ecd8', washA: 1, w: 1.6, col: L }); for (let q = 0; q < 5; q++) rect(-200 + q * 90, -168, 40, 14, { wash: q % 2 ? '#e8283a' : '#2a4aa8', washA: 1, line: false });
    human(0, -170, 0.95, t, { body: '#2a2a2a', hat: 'brim', hatCol: '#1a1a1a', beard: 'long', legs: '#2a2a2a', armR: t > EV.rl_year && Math.sin((t - EV.rl_year) * 12) > 0 ? 'up' : 'hold', prop: 'stick', seed: 38300, face: 'grin', flip: -1 }); pop();
    push(1080, GR - 340, 1); rect(-160, -160, 320, 300, { wash: '#f4ecd8', washA: 1, w: 3, col: L }); txt('ЛОТЫ', 0, -128, 32, { col: L, font: 'Osw' }); const sk = sold(t);
    for (let q = 0; q < 24; q++) { const c = q % 6, r = Math.floor(q / 6), on = sk * 24 > q; rect(-140 + c * 46, -96 + r * 56, 42, 50, { wash: on ? '#e8283a' : '#e8dcc0', washA: 1, w: 1.2, col: L }); if (on) pencil([[-136 + c * 46, -92 + r * 56], [-102 + c * 46, -50 + r * 56]], { w: 2, col: '#ffffff', pass2: false }); }
    pop();
    for (let q = 0; q < 7; q++) { const x = -200 + q * 130 + (q > 3 ? 120 : 0), raise = t > EV.rl_year && Math.sin(t * 5 + q * 1.7) > 0.2; human(x, GR + 90 + (q % 2) * 40, 0.78, t, { body: ['#5a4a3a', '#3a4a6a', '#8a3a2a', '#6a6a4a', '#2a3a2a', '#7a5a8a', '#4a3a2a'][q], hat: ['brim', 'cap', 'brim', 'merchant', 'brim', 'scarf', 'cap'][q], hatCol: '#3a2a1a', long: q === 5 ? 1 : undefined, legs: '#2a2a2a', armR: raise ? 'up' : 'hold', seed: 38310 + q, face: raise ? 'grin' : 'calm', flip: q > 3 ? -1 : 1 }); }
  }
  function ground(t) { rect(-900, GR + 160, 2900, 900, { wash: '#c8a070', washA: 1, w: 2, col: L }); const r = rng(38320); for (let i = 0; i < 60; i++) { ctx.fillStyle = 'rgba(120,80,40,0.35)'; ctx.fillRect(r() * 2600 - 700, GR + 180 + r() * 600, 10, 3); }
    for (let q = 0; q < 2; q++) { push(-120 + q * 1200, GR + 330, 1); rect(-60, -80, 120, 80, { wash: '#8a5a32', washA: 1, w: 1.6, col: L }); pencil([[-60, -40], [60, -40]], { w: 3, col: '#3a3a3a', pass2: false }); pop(); }
    push(560, GR + 360, 1); ell(0, -40, 46, 60, { wash: '#8a5a32', washA: 1, w: 1.6, col: L }); for (const y of [-80, -10]) pencil([[-44, y], [44, y]], { w: 3, col: '#3a3a3a', pass2: false }); pop();
    castShadow(330, GR + 160, 100, 400, -0.5, 0.3); lightPool(700, GR + 160, 700, 120, 'rgba(255,236,190,1)', 0.2); }
  function board(t) { if (t < EV.rl_days - 0.2) return; const k = popK(t, EV.rl_days - 0.2, 0.3); push(700, 1100, 0.9 * k, -0.03); rect(-240, -60, 480, 120, { wash: 'rgba(16,10,8,0.9)', washA: 0.92, w: 3, col: VLC.gold }); txt('15–16 МАЯ 1905 · 2 ДНЯ', 0, 6, 40, { col: VLC.gold, font: 'Osw' }); pop(); }
  function front(t) { push(-250, 1000, 1); pencil([[0, 1300], [0, -900]], { w: 26, col: '#3a2416', pass2: false }); pencil([[-80, -820], [120, -820]], { w: 12, col: '#3a2416', pass2: false }); pop();
    if (tr(t) > 0.3 && tr(t) < 1) scr(() => { const a = Math.sin((tr(t) - 0.3) / 0.7 * Math.PI) * 0.5, r = rng(38330); for (let i = 0; i < 14; i++) ell(r() * W, r() * H * 0.6, 200 + r() * 200, 120 + r() * 100, { wash: '#f8f8f4', washA: a, line: false }); }); }
  WORLD.rail = (t, u, cat) => { lay(40, () => sky(t)); lay(18, () => far(t)); lay(5, () => town(t)); lay(1, () => { ground(t); auction(t); cat(); }); lay(0.62, () => front(t));
    lay(2.4, () => motes(18, [-100, 700, 1200, 1700], '#f8e8c8', t, 38340, { sp: 2, vx: 6, sz: 3, a: 0.5, wob: 10 })); };
  DIR.rail = {
    outfit: 'victorian', light: { side: 1, rim: '#ffe8c0' }, grade: ['#3a2a1a', 0.05], hud: t => board(t),
    act: () => [[S0.rail, 'talk'], [EV.rl_train, 'awe'], [EV.rl_year, 'smug'], [EV.rl_sold, 'grin'], [EV.rl_days, 'shock']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 160, s: 1.0, hand: t > EV.rl_sold ? [150, -460] : [180, -300], prop: t > EV.rl_sold ? 'scroll' : undefined, look: t > EV.rl_year ? [0.9, -0.3] : [0.6, -0.5] }),
    afterCat: (t, u, P) => { if (t < EV.rl_sold) return; const x = P.x + P.hand[0] * P.s, y = P.y + P.hand[1] * P.s; push(x, y - 60, 1, 0.1); pencil([[0, 60], [0, -10]], { w: 6, col: '#5a3a22', pass2: false }); rect(-50, -70, 100, 70, { wash: '#f4ecd8', washA: 1, w: 2, col: L }); txt('№ 7', 0, -34, 34, { col: VLC.red, font: 'Osw' }); pop(); },
    cam: () => [[S0.rail, 600, 1240, 0.02], [EV.rl_train, 520, 1160, -0.04, 'x'], [EV.rl_year, 680, 1240, 0.06], [EV.rl_sold, 620, 1200, 0.04], [S1.rail, 640, 1200, 0.06]]
  };
  TRANS_IN.rail = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const a = Math.sin(e * Math.PI), r = rng(38350); for (let i = 0; i < 24; i++) ell(r() * W, r() * H, (220 + r() * 240) * (0.6 + a), (160 + r() * 160) * (0.6 + a), { wash: '#f8f8f4', washA: 0.95 * a, line: false }); }); } };
})();
