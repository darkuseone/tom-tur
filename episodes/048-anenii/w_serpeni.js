/* 048 — s6 «В сорок четвёртом у Днестра, рядом, погибли больше одиннадцати тысяч солдат.» Карта-полёт MAPFLY №3, тяжёлая эпоха.
   Переход: сверху разворачивается рулон штабной карты. Холодные сумерки, дым тянется над бумагой; единственный тёплый свет — керосинка на
   краю стола (передний план). «сорок четвёртом» — календарь «1944». «у Днестра» — камера наезжает на петлю Днестра у Шерпен, красные стрелки
   апреля переходят реку, лодка-переправа с бойцами (без боя). «рядом,» — булавка НОВЫЕ АНЕНЫ и пунктир «≈ 20 КМ». «погибли больше одиннадцати»
   — серые стрелки контрудара, плацдарм заливается тёмным, счётчик «> 11 000». «тысяч солдат.» — мемориал 2004 с вечным огнём и стенами имён,
   люди с цветами. Щит-улика 6/7. Без кадров сражения, без символики. */
(() => {
  const L = AC.ink, s6 = LS('s6');
  EV.sp_cal = s6 + 0.15; EV.sp_river = WT('s6', 'Днестра,'); EV.sp_near = WT('s6', 'рядом,'); EV.sp_dead = WT('s6', 'погибли'); EV.sp_num = WT('s6', 'одиннадцати'); EV.sp_mem = WT('s6', 'тысяч'); EV.sp_end = WT('s6', 'солдат.');
  const ZONE = [[29.30, 47.105], [29.37, 47.078], [29.383, 47.035], [29.368, 47.0], [29.30, 46.993], [29.262, 47.04]];
  const KEYS = [[S0.serpeni, 29.15, 46.98, 300, 0.40, 0.02], [EV.sp_river + 0.15, 29.335, 47.045, 3000, 0.44, 0], [EV.sp_near + 0.1, 29.29, 46.97, 2500, 0.44, 0],
    [EV.sp_dead + 0.3, 29.32, 47.035, 2900, 0.46, -0.02], [S1.serpeni, 29.325, 47.04, 3200, 0.48, -0.03]];
  const DN = [[29.2, 47.26], [29.179, 47.197], [29.13, 47.09], [29.156, 47.114], [29.189, 47.12], [29.2, 47.155], [29.25, 47.15], [29.291, 47.14], [29.295, 47.122], [29.33, 47.10], [29.371, 47.079], [29.385, 47.055], [29.381, 47.03], [29.37, 47.008], [29.35, 46.997], [29.318, 46.99], [29.30, 46.982], [29.316, 46.959], [29.376, 46.935], [29.459, 46.953], [29.475, 46.9], [29.49, 46.84]];
  function river(V) { const S = DN.map(V.P); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; [[clamp(V.z / 160, 4, 22), '#3e6f96'], [clamp(V.z / 320, 2, 10), '#7fb0d0']].forEach(([w, c]) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(S[0][0], S[0][1]);
    for (let i = 1; i < S.length - 1; i++) ctx.quadraticCurveTo(S[i][0], S[i][1], (S[i][0] + S[i + 1][0]) / 2, (S[i][1] + S[i + 1][1]) / 2); ctx.lineTo(S[S.length - 1][0], S[S.length - 1][1]); ctx.stroke(); }); ctx.restore();
    if (V.z > 1500) { const [x, y] = V.P([29.405, 47.10]); txt('Днестр', x, y, 34, { col: '#2a5a8a', a: clamp((V.z - 1500) / 600) }); } }
  const arrowHead = col => (x, y, a) => { push(x, y, 1, a); poly([[22, 0], [-14, -16], [-6, 0], [-14, 16]], { wash: col, washA: 1, w: 2, col: L }); pop(); };
  const soldier = (x, y, s, t, sd, o = {}) => human(x, y, s, t, Object.assign({ body: '#6a6a3e', skin: '#e4bc94', hat: 'helmet', legs: '#4a4a2e', armR: 'hold', seed: sd, face: 'calm' }, o));

  function crossing(t) { const b = Math.sin(t * 2.2) * 5;                        // лодка-переправа: четверо в касках, вёсла, рябь
    for (let q = 0; q < 4; q++) ell(-120 + q * 90, 18 + (q % 2) * 8, 60, 8, { wash: 'rgba(0,0,0,0)', washA: 0, w: 2, col: '#cfe0ee', a: 0.6 });
    poly([[-230, -40 + b], [230, -40 + b], [190, 10 + b], [-200, 10 + b]], { wash: '#5a4028', washA: 1, w: 2.4, col: L });
    for (let q = 0; q < 4; q++) soldier(-150 + q * 100, -30 + b, 0.8, t, 5001 + q, { armR: q % 2 ? 'hold' : 'down', prop: q === 0 || q === 3 ? 'oar' : undefined, flip: -1 }); }
  function column(t) { for (let q = 0; q < 4; q++) soldier(-180 + q * 120, 0, 0.9, t, 5005 + q, { walk: t * 6 + q, armR: 'swing', flip: -1 });
    push(260, 0, 0.8); rect(-60, -60, 120, 60, { wash: '#4a4a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 2; q++) ell(-34 + q * 68, 0, 22, 22, { wash: '#2a2a1a', washA: 1, w: 2, col: L }); pop(); }
  function memorial(t) {                                                      // стела, вечный огонь, стены с именами, люди с цветами
    for (let q = 0; q < 2; q++) { push(q ? 200 : -200, 0, 1); rect(-120, -150, 240, 150, { wash: '#b8b4a8', washA: 1, w: 2.2, col: L }); for (let r = 0; r < 9; r++) pencil([[-100, -134 + r * 15], [100 - (r % 3) * 20, -134 + r * 15]], { w: 1.4, col: '#4a4a44', a: 0.7, pass2: false }); pop(); }
    poly([[-40, 0], [-24, -420], [24, -420], [40, 0]], { wash: '#d8d4c8', washA: 1, w: 2.4, col: L }); pencil([[0, -400], [0, -40]], { w: 1.4, col: '#8a8678', pass2: false });
    ell(0, -10, 54, 16, { wash: '#5a5650', washA: 1, w: 2, col: L }); const fl = Math.sin(t * 13) * 6; blob([[-22, -14], [-10, -60 - fl], [4, -84 + fl], [16, -52], [24, -14]], { wash: '#ffb040', washA: 1, w: 1.6, col: '#8a3a10' }); glow(0, -40, 70, 'rgba(255,180,80,1)', 0.5);
    [[-330, '#3a3a4a', 'scarf', 1], [-260, '#5a3a2a', undefined, 0], [300, '#2a3a5a', 'cap', 0]].forEach(([x, b, h, lg], i) => human(x, 0, 0.75, t, { body: b, skin: '#e4bc94', hat: h, legs: '#2a2a30', long: lg, armR: 'hold', prop: 'candle', seed: 5010 + i, face: 'calm', flip: x > 0 ? -1 : 1 }));
    for (let q = 0; q < 5; q++) ell(-60 + q * 30, 6, 12, 8, { wash: q % 2 ? '#c8283a' : '#e8d84a', washA: 1, w: 1, col: L }); }

  WORLD.serpeni = (t, u, cat) => {
    lay(1, () => scr(() => {
      const V = aneniMap(t, MAPFLY.fly(t, KEYS), { cy: 1080, fills: {}, tint: false, land: '#c4bca4' }), zs = Math.min(1.15, Math.pow(V.z / 2500, 0.5)); river(V);
      const dz = popK(t, EV.sp_dead, 0.6); MAPFLY.zone(V, ZONE, '#5a2a2a', clamp((t - EV.sp_dead) / 0.9), { from: [29.37, 47.04] });
      for (let q = 0; q < 2; q++) MAPFLY.route(V, [[29.47, 47.09 - q * 0.05], [29.41, 47.07 - q * 0.04], [29.34, 47.055 - q * 0.04]], (t - EV.sp_river - q * 0.25) / 0.7, { bend: 0.1, col: '#c8383a', icon: arrowHead('#c8383a') });
      for (let q = 0; q < 2; q++) MAPFLY.route(V, [[29.16, 47.10 - q * 0.07], [29.22, 47.07 - q * 0.06], [29.29, 47.05 - q * 0.05]], (t - EV.sp_dead + 0.3 - q * 0.2) / 0.7, { bend: -0.1, col: '#6a6a72', icon: arrowHead('#6a6a72') });
      MAPFLY.stand(V, 29.384, 47.048, popK(t, EV.sp_river + 0.2, 0.45) * (1 - clamp((t - EV.sp_mem) / 0.4)), 0.7 * zs, () => crossing(t), { sw: 330 });
      MAPFLY.stand(V, 29.285, 47.03, popK(t, EV.sp_river + 0.5, 0.45) * (1 - clamp((t - EV.sp_mem) / 0.4)), 0.65 * zs, () => column(t), { sw: 360 });
      const MS = MAPFLY.stand(V, 29.325, 47.025, popK(t, EV.sp_mem, 0.5), 0.85 * zs, () => memorial(t), { sw: 380 });
      const near = popK(t, EV.sp_near, 0.4); if (near > 0) { const [ax, ay] = V.P(ANN_LL), [sx, sy] = V.P([29.353, 47.032]); ctx.save(); ctx.setLineDash([14, 10]); ctx.globalAlpha = clamp(near); ctx.strokeStyle = AC.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, sx, clamp(near)), lerp(ay, sy, clamp(near))); ctx.stroke(); ctx.restore();
        push((ax + sx) / 2 - 130, (ay + sy) / 2, clamp(near, 0, 1.2), -0.06); rect(-74, -26, 148, 52, { wash: AC.paper, washA: 1, w: 2.4, col: L }); txt('≈ 20 КМ', 0, 2, 32, { font: 'Osw', col: AC.ink }); pop(); }
      MAPFLY.pin(V, 29.353, 47.032, 'ШЕРПЕНЫ', popK(t, EV.sp_river + 0.3), { col: '#8a2a2a' });
      MAPFLY.pin(V, ...ANN_LL, 'НОВЫЕ АНЕНЫ', popK(t, EV.sp_near), { col: AC.gold, left: true, size: 34 });
      MAPFLY.pin(V, ...KISH_LL, 'КИШИНЁВ', popK(t, S0.serpeni + 0.3) * (1 - clamp((t - EV.sp_river) / 0.4)), { col: AC.ink, left: true });
      MAPFLY.weather(t, 'clouds', 0.12 + 0.12 * dz, 44);
      for (let q = 0; q < 6; q++) { const ph = (t * 0.12 + q / 6) % 1; ell(lerp(-100, 1200, ph), 980 + (q % 3) * 140 + Math.sin(t + q) * 20, 220, 60, { wash: '#8a8a90', washA: 0.1 * Math.sin(ph * Math.PI) * (0.4 + dz), line: false }); }
      lightPool(200, 1700, 600, 500, 'rgba(255,190,110,0.35)', 0.9); moodDark(300, 1650, 500, 1300, '#0c0e18', 0.5); MAPFLY.paper(0.7);
      MAPFLY.calendar(890, 830, '1944', popK(t, EV.sp_cal, 0.35), undefined, 1, { sub: 'АПРЕЛЬ–АВГУСТ', s: 0.75 });
      const n = Math.round(11000 * sm(clamp((t - EV.sp_num) / 1.2)));
      MAPFLY.badge(290, 800, { icon: 'people', num: '> ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), sub: 'ПОГИБЛИ · АПРЕЛЬ–АВГУСТ', k: popK(t, EV.sp_num, 0.35), s: 0.9 });
      push(MS ? MS[0] : 540, MS ? Math.max(730, MS[1] - 470 * MS[2]) : 880, 1, 0.04); const mk = popK(t, EV.sp_mem + 0.3, 0.35); if (mk > 0) { push(0, 0, clamp(mk, 0, 1.2)); rect(-120, -34, 240, 68, { wash: AC.paper, washA: 1, w: 2.4, col: L }); txt('МЕМОРИАЛ · 2004', 0, 2, 30, { font: 'Osw', col: AC.ink }); pop(); } pop();
      shieldCheck(t, EV.sp_end, 190, 1110, 6, [['УЛИКА 6/7', AC.otto, 34], ['ПЛАЦДАРМ 1944', AC.ink, 30]], { s: 0.42 });
    }));
    lay(2.4, () => scr(() => { glow(1100, 300, 600, 'rgba(160,180,220,0.9)', 0.18); rays(1080, 260, 2.4, 0.35, 1500, 'rgba(200,210,240,1)', 0.05, 5, t); }));
    lay(1.6, () => motes(40, [0, 400, 1080, 1700], '#b8bcc8', t, 5020, { sp: 6, vx: -18, sz: 3, a: 0.3, wob: 30 }));
    lay(1, () => { castShadow(860, 1720, 110, 260, -0.7, 0.3, '#0a0c14'); cat(); });
    lay(0.7, () => {                                                         // край штабного стола: керосинка (главный свет), бинокль, телефон, каска, кружка, письма-треугольники
      rect(-200, 1820, 1480, 260, { wash: '#3a2a1a', washA: 1, w: 3, col: L }); for (let q = 0; q < 5; q++) pencil([[-200, 1850 + q * 30], [1280, 1846 + q * 30]], { w: 1.4, col: '#1a1008', a: 0.5, pass2: false });
      push(120, 1850, 1); rect(-34, -30, 68, 30, { wash: '#5a4a2a', washA: 1, w: 2, col: L }); blob([[-30, -30], [-40, -110], [0, -150], [40, -110], [30, -30]], { wash: 'rgba(255,240,200,0.35)', washA: 1, w: 2, col: L }); blob([[-8, -60], [0, -96], [8, -60]], { wash: '#ffc860', washA: 1, line: false }); pop();
      glow(120, 1770, 160, 'rgba(255,190,100,1)', 0.75);
      push(330, 1870, 1, -0.1); for (let q = 0; q < 2; q++) { rect(-50 + q * 56, -40, 46, 70, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); ell(-27 + q * 56, -42, 22, 10, { wash: '#4a6a8a', washA: 1, w: 1.4, col: L }); } pop();
      push(560, 1870, 1); rect(-70, -60, 140, 60, { wash: '#4a4a30', washA: 1, w: 2.2, col: L }); pencil([[-50, -64], [-30, -90], [30, -90], [50, -64]], { w: 6, col: '#1a1a14', pass2: false }); ell(0, -30, 18, 18, { wash: '#2a2a20', washA: 1, w: 1.4, col: L }); pop();
      push(760, 1880, 1, 0.1); blob([[-70, 0], [-60, -50], [0, -70], [60, -50], [70, 0]], { wash: '#5a5a36', washA: 1, w: 2.2, col: L }); pop();
      push(920, 1870, 1); rect(-30, -60, 60, 60, { wash: '#8a8a8a', washA: 1, w: 2, col: L }); ell(34, -30, 16, 20, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: L }); pop();
      for (let q = 0; q < 3; q++) { push(1000 + q * 40, 1900 - q * 6, 1, 0.3 - q * 0.2); poly([[-40, 0], [40, 0], [0, -46]], { wash: '#efe6d0', washA: 1, w: 1.6, col: L }); pop(); }
      push(250, 1920, 1, 0.4); pencil([[-60, 0], [60, 0]], { w: 6, col: '#8a3a1a', pass2: false }); pop(); push(460, 1930, 1); ell(0, 0, 30, 30, { wash: '#c8b070', washA: 1, w: 2, col: L }); pencil([[0, 0], [12, -22]], { w: 3, col: '#a8283a', pass2: false }); pop(); });
  };
  DIR.serpeni = {
    outfit: 'voen', light: { side: -1, rim: '#ffcf8a' }, grade: ['#2a3040', 0.16],
    act: () => [[S0.serpeni, 'talk'], [EV.sp_river, 'suspicious'], [EV.sp_dead, 'sad'], [EV.sp_num, 'shock'], [EV.sp_mem, 'sad']],
    pose: (t, u, b) => Object.assign(b, { x: 860, y: 1720, s: 0.8, flip: -1, look: t < EV.sp_mem ? [-0.6, -0.5] : [-0.3, 0.2], point: t > EV.sp_river && t < EV.sp_dead, hand: [200, -330] }),
    cam: () => [[S0.serpeni, 540, 960, 0], [S1.serpeni, 540, 960, 0.03]]
  };
  TRANS_IN.serpeni = { a: 0.1, b: 0.4, fx(k, t, A, B) {                     // сверху разворачивается рулон штабной карты
    scr(() => { const e = sm(k), y = e * 2000; ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 1080, y); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.fillStyle = '#000'; ctx.globalAlpha = 0.35; ctx.fillRect(0, y, 1080, 40); ctx.restore();
      if (y < 1960) { rect(-20, y - 40, 1120, 80, { wash: '#d8c8a0', washA: 1, w: 3, col: AC.ink }); for (let q = 0; q < 4; q++) pencil([[-20, y - 30 + q * 20], [1100, y - 30 + q * 20]], { w: 1.4, col: '#8a7450', a: 0.6, pass2: false }); } }); } };
})();
