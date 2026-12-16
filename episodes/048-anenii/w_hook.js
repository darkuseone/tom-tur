/* 048 — хук «Шахматная доска на гербе Новых Анен? Я проверил — шахматы тут ни при чём.» Карта-полёт MAPFLY (Молдова).
   0–0,9 с: глобус-заставка с наездом на Молдову → бумажная карта: страна заливается песочным золотом, на «доска на гербе» из бумаги
   встаёт огромный щит-шахматная доска над Новыми Аненами, вокруг — шахматисты в парке, горожане, фигуры. «Новых Анен?» — булавка.
   «Я проверил» — большая лупа наезжает на щит (в стекле клетки зернистые — намёк на ответ). «шахматы тут ни при чём» — фигуры на карте
   падают, король катится, штамп «НИ ПРИ ЧЁМ». «Отматываем время!» — камера ныряет в щит, Том достаёт часы; переход — клетки переворачиваются.
   Свет — лампа справа сверху (тёплое пятно на карте, тень Тома влево). Том стоит на краю карты слева, передний план — край стола. */
(() => {
  const G1 = 0.9, L = AC.ink;
  const CV = () => typeof COVER_ON !== 'undefined' && COVER_ON;
  EV.hk_shield = 1.0; EV.hk_pin = WT('h1', 'Анен?') - 0.35; EV.hk_lens = WT('h1', 'проверил'); EV.hk_no = WT('h1', 'шахматы') + 0.15; EV.hk_stamp = WT('h1', 'при') + 0.05;
  EV.hk_dive = LS('h2') + 0.1; EV.hk_watch = LS('h2') + 0.25;
  const SH_LL = [29.22, 46.86];
  const KEYS = [[G1, 28.6, 47.0, 70, 0.12, 0], [EV.hk_pin, 29.05, 46.95, 300, 0.34, -0.04], [EV.hk_lens + 0.2, 29.2, 46.9, 520, 0.42, -0.05],
    [EV.hk_dive, 29.22, 46.9, 600, 0.44, -0.05], [S1.hook, 29.22, 46.93, 2600, 0.58, 0.02]];

  function chessTable(t, fall) {                                          // столик в парке: двое старичков играют, трое смотрят
    rect(-90, -110, 180, 14, { wash: '#7a4a2a', washA: 1, w: 2, col: L }); pencil([[-70, -96], [-70, 0]], { w: 6, col: '#4a2a10', pass2: false }); pencil([[70, -96], [70, 0]], { w: 6, col: '#4a2a10', pass2: false });
    chessBoard(0, -122, 4, 26, { sk: 0.35 }); if (fall < 1) { piece('king', -20, -128, 0.16, AC.gold, { rot: fall * 1.4 }); piece('knight', 22, -128, 0.16, AC.blk, { rot: fall * -1.2 }); }
    human(-150, 0, 1, t, { body: '#5a6a7a', skin: '#ecc8a0', hat: 'cap', legs: '#3a3a42', armR: 'point', seed: 4801, face: 'calm', beard: 1 });
    human(150, 0, 1, t, { body: '#8a5a3a', skin: '#e0b48e', hat: 'fur', legs: '#3a3024', armR: 'hips', seed: 4802, face: fall > 0 ? 'shock' : 'smile', flip: -1 });
    human(-40, -20, 0.8, t, { body: '#c8583a', skin: '#ecc8a0', legs: '#2a3a5a', armR: 'hips', seed: 4803, face: 'smile' }); human(60, -24, 0.78, t, { body: '#3a6a5a', skin: '#d8a882', hat: 'scarf', legs: '#4a3a4a', long: 1, armR: 'down', seed: 4804, face: 'calm' });
  }
  function townsfolk(t) { human(-110, 0, 1, t, { body: '#2a5a9a', skin: '#ecc8a0', legs: '#2a2a32', armR: 'wave', seed: 4805, face: 'smile' }); human(0, 0, 0.95, t, { body: '#d8b030', skin: '#e8c0a0', hat: 'bun', legs: '#6a3a3a', long: 1, armR: 'hold', prop: 'phone', seed: 4806, face: 'smile' });
    human(110, 0, 1, t, { body: '#6a3a5a', skin: '#d8a882', hat: 'cap', legs: '#2a2a32', armR: 'point', seed: 4807, face: 'calm', flip: -1 }); }
  function lens(V, t) {                                                   // лупа над щитом: в стекле клетки «зернистые»
    const k = popK(t, EV.hk_lens, 0.45) * clamp((EV.hk_dive - t) / 0.25); if (k <= 0) return;
    const [sx, sy, sf] = V.P(SH_LL), zs = Math.min(1.15, Math.pow(V.z / 520, 0.9)), R = 150 * clamp(k, 0, 1.2), lx = sx + 30 + Math.sin(t * 2) * 10, ly = sy - 300 * 0.85 * zs * sf;
    ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.283); ctx.clip(); ctx.fillStyle = AC.paper; ctx.fillRect(lx - R, ly - R, 2 * R, 2 * R);
    chessShield(lx + 20, ly + 60, 1.25, t, {}); const r = rng(4808); ctx.globalAlpha = 0.55; for (let q = 0; q < 160; q++) { ctx.fillStyle = q % 2 ? AC.sandD : '#fff2c8'; ctx.beginPath(); ctx.arc(lx + (r() - 0.5) * 2 * R, ly + (r() - 0.5) * 2 * R, 2 + r() * 3, 0, 6.283); ctx.fill(); }
    ctx.globalAlpha = 0.25; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(lx - R * 0.35, ly - R * 0.4, R * 0.35, R * 0.18, -0.6, 0, 6.283); ctx.fill(); ctx.restore();
    pencil(ellPts(lx, ly, R, R, 0, 0.02, 60), { w: 16, col: AC.goldD, pass2: false, gap: false }); pencil(ellPts(lx, ly, R + 8, R + 8, 0, 0.02, 60), { w: 3, col: L, pass2: false, gap: false });
    pencil([[lx - R * 0.72, ly + R * 0.72], [lx - R * 1.5, ly + R * 1.5]], { w: 26, col: '#4a2a14', pass2: false });
  }
  function stamp(t) { const k = popK(t, EV.hk_stamp, 0.3); if (k <= 0 || t > EV.hk_dive) return; const s = 2 - clamp(k, 0, 1.2);
    push(700, 1250 + (CV() ? 60 : 0), s, -0.12); ctx.save(); ctx.globalAlpha = 0.9; rect(-200, -64, 400, 128, { wash: 'rgba(0,0,0,0)', washA: 0, w: 9, col: '#c8281e' }); ctx.restore();
    txt('НИ ПРИ ЧЁМ', 0, 4, 66, { font: 'Osw', col: '#c8281e' }); pop(); }

  function mapWorld(t) {
    const V = aneniMap(t, MAPFLY.fly(t, KEYS), { fills: { MDA: [AC.gold, clamp((t - G1 - 0.1) / 0.8) * 0.7, ANN_LL] }, cy: 1080 });
    const zs = Math.min(1.15, Math.pow(V.z / 520, 0.9)), fall = clamp((t - EV.hk_no) / 0.4), out = 1 - clamp((t - EV.hk_dive) / 0.35);
    if (out > 0) { ctx.save(); ctx.globalAlpha = out;
    MAPFLY.stand(V, 28.82, 46.7, popK(t, G1 + 0.35, 0.4), 0.5 * zs, () => chessTable(t, fall), { sw: 160 });
    MAPFLY.stand(V, 29.6, 46.7, popK(t, G1 + 0.5, 0.4), 0.46 * zs, () => townsfolk(t), { sw: 150 });
    MAPFLY.stand(V, 29.66, 47.12, popK(t, G1 + 0.6, 0.4), 0.42 * zs, () => { piece('rook', -50, 0, 1, AC.blk, { rot: fall * -1.4 }); piece('queen', 60, 0, 1, AC.gold, { rot: fall * 1.5 }); }, { sw: 90 });
    MAPFLY.stand(V, 28.72, 47.14, popK(t, G1 + 0.7, 0.4), 0.42 * zs, () => { piece('pawn', 0, 0, 1, AC.gold, { rot: fall * 1.6 }); piece('knight', 90, 0, 1, AC.blk, { rot: fall * -1.3 }); }, { sw: 90 });
    MAPFLY.stand(V, 29.25, 46.62, popK(t, G1 + 0.8, 0.4), 0.36 * zs, () => { treeA(-130, 0, 0.5, t, 4809, { bloom: 1 }); treeA(130, 0, 0.45, t, 4810, { bloom: 1 }); human(0, 0, 1, t, { body: '#5a8a3a', skin: '#ecc8a0', hat: 'straw', legs: '#4a3a2a', armR: 'hold', prop: 'stick', seed: 4811, face: 'smile' }); }, { sw: 180 });
    ctx.restore(); }
    MAPFLY.pin(V, ...KISH_LL, 'КИШИНЁВ', popK(t, EV.hk_pin + 0.15), { left: true, size: 32, col: '#5a6a8a' });
    MAPFLY.pin(V, ...ANN_LL, 'НОВЫЕ АНЕНЫ', popK(t, EV.hk_pin), { col: AC.gold });
    const sh = t < EV.hk_dive ? MAPFLY.stand(V, ...SH_LL, popK(t, EV.hk_shield, 0.5), 0.85 * zs, () => { pencil([[0, 0], [0, -120]], { w: 10, col: '#4a2a14', pass2: false }); chessShield(0, -300, 1, t, { shine: 1 }); }, { sw: 160 }) : null;
    if (t >= EV.hk_dive) { const d = sm(clamp((t - EV.hk_dive) / (S1.hook - EV.hk_dive))); chessShield(540, lerp(830, 1000, d), lerp(0.98, 7.5, d * d), t, { shine: 1 }); }
    lens(V, t);
    MAPFLY.weather(t, 'clouds', 0.7 * clamp((t - G1) / 0.2) * clamp((G1 + 0.6 - t) / 0.3), 5);
    return V;
  }

  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, { lon: 28.6, lat: 47.0, label: 'МОЛДОВА', t1: G1, fromLon: 0, fromLat: 30, Rend: 9000 })); return; }
    lay(1, () => scr(() => { mapWorld(t); lightPool(760, 820, 760, 560, 'rgba(255,214,150,0.3)', 0.8); moodDark(200, 1000, 520, 1300, '#1a0e08', 0.4); MAPFLY.paper(0.8); stamp(t); }));
    lay(1.6, () => motes(26, [0, 300, 1080, 1700], '#ffe6b8', t, 4812, { sp: 8, vx: -6, sz: 3, a: 0.45, wob: 20, add: true }));
    lay(2.2, () => scr(() => { glow(1020, 120, 420, 'rgba(255,214,150,0.9)', 0.35); rays(1000, 60, 2.3, 0.5, 1200, 'rgba(255,226,170,1)', 0.08, 5, t); }));
    lay(1, () => { castShadow(240, 1700, 120, 300, -0.9, 0.3, '#2a140a'); cat(); });
    lay(0.72, () => aneniDesk(t));
    scr(() => GLOBE.burst(t, G1));
  };
  DIR.hook = {
    outfit: 'hoodieANN', light: { side: 1, rim: '#ffd890' }, grade: ['#5a3a1a', 0.06],
    act: () => [[0, 'shock'], [G1, 'talk'], [EV.hk_shield + 0.2, 'awe'], [EV.hk_lens, 'suspicious'], [EV.hk_no, 'smug'], [EV.hk_stamp, 'grin'], [LS('h2'), 'wink']],
    pose: (t, u, b) => { const w = clamp((t - EV.hk_lens) / 0.9), watch = t > EV.hk_watch;
      return Object.assign(b, { x: lerp(170, 240, sm(w)), y: 1700, s: 0.9, walk: w > 0 && w < 1 ? t * 9 : 0, look: [0.6, -0.6],
        point: t > G1 + 0.1 && t < EV.hk_stamp && !watch, hand: watch ? [120, -330] : t > EV.hk_stamp ? [150, -280] : [210, -420], watchInHand: watch, glow: watch ? clamp((t - EV.hk_watch) / 0.6) : 0 }); },
    cam: () => [[0, 540, 960, 0], [S1.hook, 540, 960, 0]]
  };
  TRANS_IN.tunnel = { a: 0.08, b: 0.34, fx(k, t, A, B) {                     // клетки переворачиваются по диагонали: за доской — колодец отмотки
    scr(() => { const C = 6, R = 10, cw = W / C, ch = H / R;
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const d = (r + c) / (R + C - 2) * 0.55, f = clamp((k - d) / 0.4), sx = Math.abs(Math.cos(f * Math.PI)), src = f < 0.5 ? A : B, x0 = c * cw, y0 = r * ch;
        ctx.save(); ctx.translate(x0 + cw / 2, y0 + ch / 2); ctx.scale(Math.max(0.02, sx), 1); ctx.drawImage(src, x0, y0, cw, ch, -cw / 2, -ch / 2, cw, ch);
        if (f > 0 && f < 1) { ctx.fillStyle = (r + c) % 2 ? AC.blk : AC.gold; ctx.globalAlpha = 0.5 * Math.sin(f * Math.PI); ctx.fillRect(-cw / 2, -ch / 2, cw, ch); } ctx.restore(); } }); } };
})();
