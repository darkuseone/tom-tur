/* 044 — сцена `button` (2026, петля к хуку): тот же ночной Приморский бульвар, что в хуке (window.BQ), но ракурс ниже и ближе:
   Пламенные башни горят во весь фасад, чайхана, ковры, гуляющие. У Тома в лапе телефон, рядом столик с армуду и нардами.
   «Отправь» — крупно чат «Другу: Нобелевка — на нефти Баку!» с медалью; «динамите» — второй пузырь: динамит перечёркнут.
   «Пиши» — «ОТПРАВИТЬ», бумажный самолётик улетает к башням, из-за кадра влетает бакинский ковёр-самолёт, Том запрыгивает
   и поднимается над плашкой «ПОДПИШИСЬ» (лицо выше плашки); висит до конца, хвост 0,8 с.
   Здесь же — бейдж-сквозная нить «ОГОНЬ БАКУ» (bkBadge из baku.js) во всех сценах эпох. */
(() => {
  const L = BKC.ink;
  EV.bt_send = wtk('x1', 'Отправь'); EV.bt_think = wtk('x1', 'думает,'); EV.bt_nob = wtk('x1', 'Нобелевка');
  EV.bt_dyn = wtk('x1', 'динамите.'); EV.endcard = wtk('x1', 'Пиши');
  KEYW.push('Отправь', 'Нобелевка', 'динамите.');
  const P0 = () => EV.bt_send + 0.05, CIN = () => EV.endcard - 0.35, LIFT = () => EV.endcard + 0.05;
  const carpX = t => t < CIN() ? -400 : lerp(-400, 330, sm(clamp((t - CIN()) / 0.35))) + sm(clamp((t - LIFT()) / 0.6)) * 50;
  const carpY = t => lerp(1712, 1040, sm(clamp((t - LIFT()) / 0.6))) + (t > LIFT() ? Math.sin(t * 3) * 8 : 0);

  PROPS.phoneBK = t => { push(0, -10, 1, -0.15); rect(-22, -44, 44, 82, { wash: '#1a1a20', washA: 1, w: 2, col: L }); rect(-17, -38, 34, 66, { wash: '#bfe2ff', washA: 1, line: false }); glow(0, -6, 40, 'rgba(190,226,255,1)', 0.25); pop(); };

  function phone(t) { if (t < P0() || t > EV.endcard - 0.05) return; const k = popK(t, P0(), 0.3); push(735, 1040, 0.95 * k, 0.05);
    rect(-150, -260, 300, 520, { wash: '#16141a', washA: 1, w: 4, col: '#000' }); rect(-130, -230, 260, 450, { wash: '#f2ece0', washA: 1, line: false });
    rect(-130, -230, 260, 50, { wash: '#3a1a24', washA: 1, line: false }); ell(-96, -205, 16, 16, { wash: BKC.fire, washA: 1, w: 1.4, col: '#000' }); txt('Другу', 10, -198, 26, { col: '#ffffff', font: 'Osw' });
    if (t > EV.bt_send + 0.25) { const kb = popK(t, EV.bt_send + 0.25, 0.25); push(0, -85, kb);
      rect(-118, -75, 236, 150, { wash: '#dff4cf', washA: 1, w: 1.6, col: '#7aa06a' }); poly([[100, 75], [126, 92], [80, 75]], { wash: '#dff4cf', washA: 1, w: 1.2, col: '#7aa06a' });
      nobelMedal(-74, -4, 34, t, { slice: t > EV.bt_nob ? 1 : 0 });
      txt('Нобелевка —', 44, -36, 22, { col: L, font: 'Osw' }); txt('на нефти', 44, -2, 24, { col: L, font: 'Osw' }); txt('БАКУ!', 44, 42, 34, { col: '#c8401e', font: 'Osw' }); pop(); }
    if (t > EV.bt_dyn - 0.1) { const kd = popK(t, EV.bt_dyn - 0.1, 0.25); push(0, 60, kd);
      rect(-118, -40, 236, 80, { wash: '#ffffff', washA: 1, w: 1.6, col: '#9a9a9a' });
      push(-72, 10, 0.3); dynamite(0, 0, 1, t, { lit: t < EV.bt_dyn + 0.25, cross: clamp((t - EV.bt_dyn - 0.25) / 0.2) }); pop();
      txt('НЕ динамит!', 30, 4, 28, { col: '#c8201e', font: 'Osw' }); pop(); }
    const pr = Math.abs(t - EV.endcard + 0.2) < 0.12 ? 0.92 : 1;
    push(0, 172, pr); rect(-100, -26, 200, 52, { wash: '#c8401e', washA: 1, w: 2, col: L }); poly([[-70, 0], [-30, -16], [-44, 14]], { wash: '#ffffff', washA: 1, line: false }); txt('ОТПРАВИТЬ', 22, 2, 26, { col: '#ffffff', font: 'Osw' }); pop(); pop(); }

  function plane(t) { const f = clamp((t - EV.endcard + 0.1) / 0.6); if (f <= 0 || f >= 1) return;
    const x = lerp(750, 1120, f), y = lerp(1210, 520, f) - Math.sin(f * Math.PI) * 120;
    for (let q = 1; q < 6; q++) { const g = Math.max(0, f - q * 0.05); ell(lerp(770, 1120, g), lerp(1220, 520, g) - Math.sin(g * Math.PI) * 120, 4, 4, { wash: '#ffffff', washA: 0.5 - q * 0.08, line: false }); }
    push(x, y, 1.1, -0.6); poly([[-40, 10], [40, 0], [-40, -14], [-24, 0]], { wash: '#ffffff', washA: 1, w: 2, col: L }); pencil([[-24, 0], [40, 0]], { w: 1.4, col: L, pass2: false }); pop(); }

  function table(t) { push(560, 1720, 1);                                            // столик у Тома: армуду, блюдце, лимон, сахар, нарды
    rect(-90, -110, 180, 14, { wash: '#7a4a2a', washA: 1, w: 2, col: L }); pencil([[-70, -96], [-80, 0]], { w: 6, col: '#4a2a14', pass2: false }); pencil([[70, -96], [80, 0]], { w: 6, col: '#4a2a14', pass2: false });
    ell(-40, -112, 30, 7, { wash: '#e8d8b8', washA: 1, w: 1.4, col: L });
    poly([[-50, -114], [-54, -146], [-46, -158], [-34, -158], [-26, -146], [-30, -114]], { wash: '#b8401e', washA: 0.85, w: 1.6, col: L }); ell(-40, -158, 12, 3, { wash: '#f4d8a0', washA: 1, w: 1, col: L });
    for (let q = 0; q < 3; q++) { const k = (t * 0.8 + q / 3) % 1; ell(-40 + Math.sin(k * 8 + q) * 6, -170 - k * 50, 4 + k * 4, 4 + k * 4, { wash: '#ffffff', washA: 0.25 * (1 - k), line: false }); }
    ell(10, -116, 10, 6, { wash: '#f4e04a', washA: 1, w: 1.2, col: L }); rect(30, -124, 14, 12, { wash: '#ffffff', washA: 1, w: 1, col: L }); rect(46, -122, 12, 10, { wash: '#ffffff', washA: 1, w: 1, col: L });
    pop();
    push(560, 1790, 1, 0.04); rect(-120, -16, 240, 32, { wash: '#8a5a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) poly([[-110 + q * 28, -14], [-96 + q * 28, 12], [-82 + q * 28, -14]], { wash: q % 2 ? '#e8d4a0' : '#5a2a14', washA: 1, w: 0.8, col: L });
    for (let q = 0; q < 5; q++) ell(-60 + q * 26, -22, 9, 5, { wash: q % 2 ? '#f4ead0' : '#2a1a10', washA: 1, w: 1, col: L }); pop();
    ell(560, 1812, 150, 14, { wash: '#0a0604', washA: 0.35, line: false }); }

  function carpet(t) { if (t < CIN()) return; const x = carpX(t), y = carpY(t), h = sm(clamp((t - LIFT()) / 0.6));
    ell(x, 1716, 170 * (1 - h * 0.6), 16 * (1 - h * 0.5), { wash: '#0a0604', washA: 0.35 * (1 - h * 0.7), line: false });
    push(x, y, 1); const top = [], bot = [];
    for (let i = 0; i <= 10; i++) { const u = i / 10, wv = Math.sin(u * 6.3 - t * 9) * 9; top.push([-200 + u * 400, -18 + wv]); bot.unshift([-180 + u * 400, 26 + wv]); }
    const c = poly(top.concat(bot), { wash: BKC.red, washA: 1, w: 2.4, col: L }); shadeG(c.path, 0, -20, 0, 30, '#2a0808', 0.35);
    pencil(top.map(([a, b]) => [a + 4, b + 7]), { w: 5, col: BKC.gold, pass2: false }); pencil(bot.map(([a, b]) => [a - 4, b - 7]), { w: 5, col: BKC.gold, pass2: false });
    for (let i = 1; i < 10; i += 2) { const u = i / 10, wv = Math.sin(u * 6.3 - t * 9) * 9, cx = -190 + u * 400; poly([[cx, -6 + wv], [cx + 16, 4 + wv], [cx, 14 + wv], [cx - 16, 4 + wv]], { wash: i % 4 === 1 ? BKC.seaD : BKC.gold, washA: 1, w: 1.2, col: L }); }
    for (let q = 0; q < 6; q++) { const wv = Math.sin(-t * 9) * 9; pencil([[-200 - q * 1, -14 + q * 7 + wv], [-222, -10 + q * 7 + wv + Math.sin(t * 12 + q) * 4]], { w: 2, col: BKC.paper, pass2: false });
      const w2 = Math.sin(6.3 - t * 9) * 9; pencil([[200 - q * 3, -14 + q * 7 + w2], [222, -10 + q * 7 + w2 + Math.sin(t * 12 + q) * 4]], { w: 2, col: BKC.paper, pass2: false }); }
    pop(); }

  function extras(t) {                                                              // ближний ряд бульвара: семья с мороженым, фотограф с ростовым флагштоком огней
    human(980, 1760, 0.72, t, { body: '#2a4a6a', hair: '#1a1410', legs: '#2a2a34', armR: 'hold', prop: 'phone', seed: 44901, face: 'happy', flip: -1 });
    human(1090, 1770, 0.6, t, { body: '#c84a5a', hair: '#3a2410', legs: '#3a3040', armR: 'wave', seed: 44902, face: 'happy', flip: -1, long: 1 });
    ell(1060, 1640 + Math.sin(t * 2) * 6, 22, 26, { wash: '#e8402a', washA: 1, w: 1.6, col: L }); pencil([[1060, 1666 + Math.sin(t * 2) * 6], [1080, 1720]], { w: 1.2, col: L, pass2: false });
    lightPool(1030, 1790, 180, 18, '#ffcf8a', 0.15); }

  WORLD.button = (t, u, cat) => {
    lay(40, () => BQ.sky(t)); lay(16, () => BQ.far(t)); lay(8, () => BQ.city(t)); lay(3.2, () => BQ.blvd(t)); lay(1.6, () => BQ.ground(t));
    lay(1.25, () => extras(t)); lay(1.1, () => table(t));
    lay(1, () => { carpet(t); cat(); castShadow(330, 1700, 120, 240, 2.6, t < LIFT() ? 0.3 : 0.1, '#0a0604'); phone(t); plane(t); });
    lay(0.6, () => BQ.front(t));
    lay(2.4, () => motes(26, [100, 600, 1000, 1500], '#ffcf8a', t, 44940, { sp: 14, vx: 4, sz: 3, a: 0.5, wob: 12 }));
    lay(2.8, () => { for (let q = 0; q < 5; q++) { const x = ((q * 420 + t * 12) % 2000) - 400; blob([[x, 1470], [x + 160, 1430], [x + 380, 1450], [x + 420, 1490], [x + 60, 1500]], { wash: '#3a2a3a', washA: 0.18, line: false }); } });
    scr(() => moodDark(560, 1100, 560, 1300, '#06040a', 0.4)); depthFog('#2a1a2a', 0.05);
  };
  DIR.button = {
    outfit: 'hoodieBAKU', light: { side: 1, rim: '#ffa050' }, grade: ['#2a1428', 0.06],
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'grin'], [EV.bt_think, 'sideeye'], [EV.bt_nob, 'smug'], [EV.bt_dyn, 'shock'], [EV.bt_dyn + 0.35, 'grin'], [EV.endcard, 'wink']],
    pose: (t, u, b) => { const hop = clamp((t - EV.endcard) / 0.3), h = sm(clamp((t - LIFT()) / 0.6)), up = t > EV.endcard;
      return Object.assign(b, { x: up ? carpX(t) : 330, y: (up ? carpY(t) - 12 : 1700) - Math.sin(hop * Math.PI) * 70, s: lerp(0.95, 0.84, h),
        look: up ? [0.1, -0.1] : t > EV.bt_send ? [0.7, -0.4] : [0.4, -0.5], prop: up ? undefined : 'phoneBK',
        hand: up ? [150, -380] : t > EV.bt_send && t < EV.bt_dyn ? [170, -360] : [140, -300], point: t > EV.bt_send + 0.2 && t < EV.bt_think,
        squash: Math.abs(t - S0.button - 0.25) < 0.1 || Math.abs(t - EV.endcard - 0.32) < 0.1 ? 0.06 : 0, tailUp: up }); },
    cam: () => [[S0.button, 560, 1070, 0.04], [EV.bt_send, 600, 1070, 0.1], [EV.bt_dyn, 620, 1060, 0.12], [EV.endcard - 0.1, 580, 1060, 0.08],
      [EV.endcard + 0.2, 560, 960, -0.02, 'x'], [DUR, 560, 950, 0]]
  };
  TRANS_IN.button = { a: 0.1, b: 0.25, fx(k, t, A, B) { const e = sm(k);     // огонь прожигает кадр «сегодня» изнутри: дыра с тлеющей кромкой
    const R = e * 1500, pts = []; for (let q = 0; q < 48; q++) { const a = q / 48 * 6.283, r = R * (1 + 0.1 * Math.sin(q * 7.3) + 0.06 * Math.sin(q * 3.1 + e * 9)); pts.push([540 + Math.cos(a) * r, 1100 + Math.sin(a) * r]); }
    scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.globalAlpha = 1 - e * 0.6; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
      ctx.strokeStyle = '#1a0804'; ctx.lineWidth = 46; ctx.stroke(); ctx.strokeStyle = '#ff7a1a'; ctx.lineWidth = 14; ctx.stroke(); ctx.strokeStyle = '#ffe08a'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }); } };
  // сквозная нить: бейдж «ОГОНЬ БАКУ» в каждой эпохе
  Object.keys(BK_FIRE).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); bkBadge(t, n); }; });
})();
