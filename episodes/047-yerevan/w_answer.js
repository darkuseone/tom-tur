/* 047 — ответ на хук. Третья карта MAPFLY, тот же стол и та же лампа, что в хуке (петля смысла).
   «Так старше ли?» — карта отъезжает: Рим и Ереван на одном листе, между ними пунктир и весы-вопрос.
   «Дату Рима посчитали:» — перелёт к Риму; «семь царей по тридцать пять лет» — из бумаги встают семь царей,
   над каждым бирка «35», бумажная плашка «7 × 35 ЛЕТ → 753?» (дату вывели расчётом позже).
   «А у Еревана есть подпись самого царя.» — сплит рваной бумагой: справа Эребуни, камень с клинописью светится,
   рядом царь Аргишти, возвращается каменный «ЧЕК № 1». «По документам» — плашка-ответ (QUESTION), «плюс двадцать девять лет!» —
   красный штамп «+29 ЛЕТ» поверх шва. Том у края карты взвешивает «на ладонях» два календаря. */
(() => {
  const L = YC.ink;
  EV.an_q = LS('s10'); EV.an_rome = WT('s10', 'Дату'); EV.an_kings = WT('s10', 'семь'); EV.an_35 = WT('s10', 'тридцать'); EV.an_yer = LS('s11') - 0.12;
  EV.an_sign = WT('s11', 'подпись'); EV.an_tsar = WT('s11', 'царя'); EV.an_29 = WT('s11', 'плюс');
  const AK = [[S0.answer, 28.5, 41.0, 34, 0.08, 0], [EV.an_rome - 0.05, 28.5, 41.2, 40, 0.1, 0], [EV.an_rome + 0.9, 12.49, 41.89, 230, 0.36, 0], [S1.answer, 12.49, 41.89, 260, 0.38, 0]];
  const sk = t => clamp((t - EV.an_yer) / 0.4);
  function colosseum() { ell(0, -6, 120, 26, { wash: '#c8b088', washA: 1, w: 2, col: L }); poly([[-120, 0], [-120, -150], [60, -170], [120, -120], [120, 0]], { wash: '#e8d4a8', washA: 1, w: 2.2, col: L });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const x = -108 + i * 32, y = -18 - r * 46; if (x > 40 && r === 2) continue; poly([[x, y], [x, y - 26], [x + 10, y - 36], [x + 20, y - 26], [x + 20, y]], { wash: '#5a4430', washA: 1, w: 1.1, col: L }); } }
  function kings(t, x0, x1, y, s) {                                          // семь царей Рима: встают по одному, над каждым бирка «35»
    for (let i = 0; i < 7; i++) { const k = popK(t, EV.an_kings + i * 0.13, 0.3); if (k <= 0) continue; const x = lerp(x0, x1, i / 6);
      ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#1a0e08'; ctx.beginPath(); ctx.ellipse(x, y + 2, 40 * s, 8 * s, 0, 0, 6.28); ctx.fill(); ctx.restore();
      push(x, y, s); ctx.transform(1, 0, 0, clamp(k, 0, 1.2), 0, 0); human(0, 0, 1, t, { body: ['#8a1a2a', '#6a2a6a', '#2a4a8a', '#8a6a1a', '#3a6a3a', '#7a3a1a', '#4a4a6a'][i], skin: '#e2b48e', hat: 'crown', legs: '#3a2a1a', long: 1, armR: i % 2 ? 'hold' : 'down', prop: i % 2 ? 'scroll' : undefined, seed: 5800 + i, face: 'calm', beard: i % 3 ? 1 : 0, flip: i > 3 ? -1 : 1 }); pop();
      if (t > EV.an_35 - 0.2) { const kk = popK(t, EV.an_35 - 0.2 + i * 0.06, 0.25); push(x, y - 360 * s, kk); ell(0, 0, 30, 24, { wash: '#f6ecd6', washA: 1, w: 2, col: L }); txt('35', 0, 2, 30, { col: '#b8281e', font: 'Osw' }); pop(); } } }
  function romeSide(t, cx, zz, half) {
    const V = yerMap(t, half ? { lon: 12.49, lat: 41.89, z: 260, tilt: 0.38, rot: 0 } : MAPFLY.fly(t, AK), { cx, fills: { ARM: [YC.apricot, 1, YER_LL] } });
    MAPFLY.stand(V, 12.56, 41.93, popK(t, S0.answer + 0.1, 0.4), half ? 0.8 : Math.min(1, 0.25 + V.z / 300), colosseum, { sw: 120 });
    MAPFLY.pin(V, ...ROME_LL, 'РИМ', popK(t, S0.answer + 0.05), { left: true });
    if (half || V.z > 150) MAPFLY.stand(V, 12.25, 41.72, popK(t, EV.an_rome + 0.5, 0.4), half ? 0.2 : 0.16 * V.z / 230, () => {      // Варрон с табличкой расчёта и слушатели
      human(0, 0, 1, t, { body: '#f2ece0', skin: '#e2b48e', hat: 'laurel', legs: '#d8d0c0', long: 1, beard: 1, armR: 'hold', prop: 'scroll', seed: 5830, face: 'smile' });
      for (let q = 0; q < 2; q++) human(110 + q * 90, 0, 0.9, t, { body: ['#6a2a6a', '#b8281e'][q], skin: '#e2b48e', hat: ['scarf', 'helmet'][q], legs: '#6a4a3a', armR: 'down', seed: 5831 + q, face: 'shock', flip: -1 }); }, { sw: 260 });
    if (!half) { MAPFLY.pin(V, ...YER_LL, 'ЕРЕВАН', popK(t, S0.answer + 0.15), { col: YC.apricot }); MAPFLY.route(V, [ROME_LL, YER_LL], clamp((t - S0.answer) / 0.6), { bend: -0.22 }); }
    if (half) kings(t, 70, 470, 1160, 0.24); else kings(t, 170, 910, 1210, 0.34);
    if (t > EV.an_35 + 0.3) MAPFLY.badge(half ? 270 : 540, half ? 790 : 860, { icon: 'crown', num: '7 × 35 = 753?', sub: 'ДАТУ ВЫВЕЛИ РАСЧЁТОМ', k: popK(t, EV.an_35 + 0.3), s: half ? 0.62 : 1 }); }
  function yerSide(t) {
    const V = yerMap(t, { lon: 44.535, lat: 40.14, z: 300, tilt: 0.4, rot: 0 }, { cx: 810, fills: { ARM: [YC.apricot, 1, YER_LL] } });
    MAPFLY.stand(V, 44.6, 40.2, 1, 0.2, () => urartuFort(0, 0, 1, t, { half: 520 }), { sw: 700 });
    const gl = clamp((t - EV.an_sign) / 0.4);
    MAPFLY.stand(V, 44.535, 40.115, popK(t, EV.an_yer + 0.15, 0.4), 0.95, () => { poly([[-120, 0], [-126, -240], [-100, -260], [110, -262], [126, -240], [120, 0]], { wash: '#6a5a5c', washA: 1, w: 3, col: L });
      cuneiform(-100, -230, 200, 4, 1, { sz: 12, lh: 52, col: gl > 0 ? lerpC('#2a1a1a', '#ffc860', gl) : '#2a1a1a', seed: 5040, a: 0.95 }); if (gl > 0) glow(0, -130, 160, 'rgba(255,200,110,0.9)', 0.3 * gl);
      for (let q = 0; q < 2; q++) { const x = -250 - q * 110;                // археологи 1950 года: кисть и лопата, ящик с находками
        human(x, 0, 0.75, t, { body: ['#c8b890', '#7a8a5a'][q], skin: '#e2b48e', hat: ['straw', 'cap'][q], legs: '#5a4a3a', armR: q ? 'hold' : 'point', prop: q ? 'stick' : undefined, seed: 5840 + q, face: t > EV.an_sign ? 'shock' : 'calm' }); }
      for (let i = 0; i < 5; i++) { const px = -170 + i * 85; pencil([[px, 14], [px, -30]], { w: 3, col: '#6a4a22', pass2: false }); if (i) pencil([[px - 85, -24], [px, -24]], { w: 1.2, col: '#f6ecd6', a: 0.8, pass2: false }); }   // раскоп: колышки и шнур
      for (let i = 0; i < 6; i++) { const r = rng(5850 + i); ell(-150 + r() * 300, 10 + r() * 12, 10 + r() * 8, 5, { wash: '#8a7a5a', washA: 1, w: 1, col: L }); }
      rect(-150, -50, 70, 50, { wash: '#a8743a', washA: 1, w: 2, col: L }); txt('1950', -115, -24, 20, { col: '#f6ecd6', font: 'Osw' });
      human(220, 0, 0.9, t, { body: YC.bronzeL, skin: '#d8a070', hat: 'crown', legs: '#8e3a24', long: 1, armR: t > EV.an_tsar ? 'point' : 'hips', seed: 5810, face: t > EV.an_tsar ? 'grin' : 'calm', beard: 1, flip: -1 }); }, { sw: 160 });
    MAPFLY.pin(V, ...EREB_LL, 'ЭРЕБУНИ', 1, { col: YC.apricot, left: true }); }
  function mapW(t) { const k = sk(t);
    MAPFLY.split(k, () => romeSide(t, k > 0 ? 270 : 540, 0, k > 0), () => yerSide(t), { seed: 11 });
    if (t > EV.an_29 - 0.05) { const kk = popK(t, EV.an_29 - 0.05, 0.25); push(540, 1150, 1.6 - 0.6 * kk, -0.08); ctx.globalAlpha = clamp(kk * 2);
      rect(-250, -86, 500, 172, { wash: 'rgba(255,246,230,0.9)', washA: 1, w: 10, col: '#b8281e' }); txt('+29 ЛЕТ', 0, -8, 116, { col: '#b8281e', font: 'Osw' }); txt('ПО ДОКУМЕНТАМ', 0, 58, 30, { col: '#3a2416', font: 'Osw' }); ctx.globalAlpha = 1; pop(); } }

  WORLD.answer = (t, u, cat) => {
    lay(1, () => scr(() => { mapW(t); lightPool(330, 760, 760, 560, 'rgba(255,214,150,0.32)', 0.8); moodDark(420, 900, 640, 1300, '#1a0e08', 0.42); MAPFLY.paper(0.8); }));
    lay(1.6, () => motes(26, [0, 300, 1080, 1700], '#ffe6b8', t, 5820, { sp: 8, vx: 6, sz: 3, a: 0.45, wob: 20, add: true }));
    lay(2.2, () => scr(() => glow(60, 120, 420, 'rgba(255,214,150,0.9)', 0.35)));
    lay(1.3, () => scr(() => rays(60, 120, 0.95, 0.45, 1500, '#ffe0a8', 0.08, 5, t)));   // лучи настольной лампы через пыль над картой
    lay(1, () => { castShadow(210, 1700, 120, 300, 0.9, 0.3, '#2a140a'); cat(); });
    lay(0.72, () => yerDesk(t));
  };
  DIR.answer = {
    outfit: 'hoodieYER', light: { side: -1, rim: '#ffc890' }, grade: ['#5a3a1a', 0.06],
    hud: t => { if (t > EV.an_tsar) stoneCheck(t, EV.an_tsar, 820, 770, [['ПОДПИСЬ:', '#3a2416', 32], ['АРГИШТИ', YC.pomD, 46], ['782 ДО Н. Э.', '#3a2416', 30]], { head: 'ЧЕК № 1', seed: 5100, s: 0.85 }); },
    act: () => [[S0.answer, 'suspicious'], [EV.an_rome, 'sideeye'], [EV.an_35, 'smug'], [EV.an_yer, 'talk'], [EV.an_tsar, 'proud'], [EV.an_29, 'grin']],
    pose: (t, u, b) => Object.assign(b, { x: 200, y: 1700, s: 0.9, look: t < EV.an_yer ? [0.6, -0.6] : [0.8, -0.5], point: (t > EV.an_kings && t < EV.an_yer) || (t > EV.an_sign && t < EV.an_29), hand: t > EV.an_29 ? [170, -440] : [210, -420], handF: t > EV.an_29 ? [-170, -440] : undefined }),
    cam: () => [[S0.answer, 540, 960, 0], [S1.answer, 540, 960, 0]]
  };
  TRANS_IN.answer = { a: 0.1, b: 0.3, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(B, 0, 0); ctx.save(); ctx.translate(540, 1920); ctx.rotate(-e * 1.4); ctx.translate(-540, -1920); ctx.globalAlpha = 1 - e * 0.3; ctx.drawImage(A, 0, 0); ctx.restore(); }); } };   // 1968 переворачивается, как страница альбома, — под ней снова карта на столе
  KEYW.push('плюс');
})();
