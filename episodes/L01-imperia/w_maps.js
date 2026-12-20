/* L01 — карты-полёты (MAPFLY + исторические границы GEO.hist, примерные): Том стоит у края карты-стола справа внизу и показывает лапой.
   sweden · poltava · partition · march1812 · retreat · caucasus · peak · crimea · transsib · tsushima · ww1.
   Приёмы: заливка «акварелью» от центра, затемнение (черкесы), подсветка (Швеция, Крым), толстые стрелки походов, пунктир флотов и выселения,
   поп-ап фигурки из бумаги (MAPFLY.stand), табло-счётчики с цифрами из реплик, булавки с названиями. Свет — лампа слева сверху, тень Тома вправо. */
(() => {
  const L = L1.ink, CT = GEO.cent;
  const P_ = { narva: [28.19, 59.38], novg: [31.27, 58.52], spb: [30.32, 59.94], stock: [18.07, 59.33], polt: [34.55, 49.59], nyst: [21.41, 60.8], bender: [29.48, 46.83], mosc: [37.62, 55.75],
    simf: [34.1, 44.95], ist: [28.98, 41.01], warsaw: [21.01, 52.23], berlin: [13.4, 52.52], vienna: [16.37, 48.21], kovno: [23.9, 54.9], vilna: [25.28, 54.69], smol: [32.04, 54.78],
    borod: [35.82, 55.52], berez: [28.4, 54.3], tiflis: [44.8, 41.7], trab: [39.72, 41.0], samsun: [36.33, 41.29], tashk: [69.24, 41.3], bukh: [64.42, 39.77], khiva: [60.36, 41.38], kok: [70.94, 40.53],
    sev: [33.52, 44.6], evp: [33.37, 45.2], varna: [27.91, 43.2], vlad: [131.9, 43.12], libau: [21.0, 56.5], tsu: [129.3, 34.4] };
  const lab = (V, s, ll, size, k, o = {}) => MAPFLY.label(V, ll[0], ll[1], s, size, Object.assign({ k }, o));
  const tPaint = (V, key, col, k, o = {}) => MAPFLY.territory(V, key, col, k, CT[key], o);
  function troop(t, n, o) { for (let q = 0; q < n; q++) human((q - (n - 1) / 2) * 70, (q % 2) * 14, 1, t, Object.assign({ armR: 'hold', prop: 'musket', seed: (o.seed || 1) + q, face: 'calm', flip: o.flip }, o)); }
  function fortS(t, col, flag) { rect(-110, -120, 220, 120, { wash: '#b8a888', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 6; q++) rect(-110 + q * 40, -140, 22, 22, { wash: '#b8a888', washA: 1, w: 2, col: L });
    rect(-40, -60, 80, 60, { wash: '#3a2a1a', washA: 1, w: 2, col: L }); pencil([[0, -140], [0, -240]], { w: 4, col: '#4a2a10', pass2: false }); poly([[0, -240], [80, -228], [80, -188], [0, -196]], { wash: col, washA: 1, w: 2, col: L }); if (flag) flag(); }
  function sweFlag() { pencil([[0, -218], [80, -210]], { w: 9, col: L1.sweY, pass2: false }); pencil([[26, -240], [26, -194]], { w: 9, col: L1.sweY, pass2: false }); }
  function ship(x, y, s, col, ang = 0, sink = 0, steam = false) {          // кораблик-значок: парусник или броненосец, тонет (наклон + вниз + прозрачность)
    if (sink >= 1) return; push(x, y + sink * 30 * s, s, ang * 0 + sink * 0.9); ctx.globalAlpha = 1 - sink * 0.8;
    blob([[-46, -10], [46, -10], [36, 12], [-36, 12]], { wash: col, washA: 1, w: 2.4, col: L });
    if (steam) { rect(-24, -30, 40, 20, { wash: '#6a6a70', washA: 1, w: 2, col: L }); rect(-10, -52, 12, 24, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); if (!sink) ell(0, -62, 12, 8, { wash: '#bbbbbb', washA: 0.6, line: false }); }
    else { pencil([[0, -10], [0, -70]], { w: 3, col: L, pass2: false }); poly([[4, -66], [34, -18], [4, -18]], { wash: '#f6efe0', washA: 1, w: 2, col: L }); poly([[-4, -60], [-30, -18], [-4, -18]], { wash: '#f6efe0', washA: 1, w: 2, col: L }); }
    ctx.globalAlpha = 1; pop(); }
  function loco(x, y, ang) { push(x, y, 0.9, ang); rect(-50, -30, 70, 34, { wash: '#2a2a30', washA: 1, w: 2.4, col: L }); rect(10, -54, 34, 58, { wash: '#7a1e1a', washA: 1, w: 2.4, col: L }); rect(-40, -50, 14, 22, { wash: '#2a2a30', washA: 1, w: 2, col: L });
    [-36, -8, 24].forEach(wx => ell(wx, 8, 12, 12, { wash: '#1a1a1a', washA: 1, w: 2, col: L })); for (let q = 0; q < 3; q++) { const ph = (FRAME / 30 * 1.5 + q / 3) % 1; ell(-34 - ph * 70, -60 - ph * 40, 12 + ph * 20, 10 + ph * 14, { wash: '#efe8dc', washA: 0.7 * (1 - ph), line: false }); } pop(); }
  function stdPose(name, extra) {                                          // общий DIR карты: Том у края стола
    return (t, u, b) => { const e = extra ? extra(t) : {}; return Object.assign(stageTom(b, e.at || {}), { point: !!e.hand, hand: e.hand, look: e.look || [0.6, -0.3] }); };
  }
  function shell(name, V_, draw, o = {}) {                                 // мир-карта: карта, верхний свет, частицы, Том, стол
    WORLD[name] = (t, u, cat) => {
      lay(1, () => scr(() => { const V = V_(t); draw(V, t); lightPool(380, 260, 900, 520, 'rgba(255,214,150,0.35)', 0.8); moodDark(1500, 900, 400, 1200, '#1a0c06', 0.38); MAPFLY.paper(0.8); if (o.weather) o.weather(t); }));
      lay(1.5, () => { rays(-80, -80, 0.7, 0.5, 1800, 'rgba(255,220,160,1)', 0.07, 6, t); motes(30, [0, 0, W, H], '#ffe4b8', t, 4100 + name.length, { sp: 8, vx: 12, sz: 2.6, a: 0.4, add: true }); });
      lay(1, () => { castShadow(1690, 1012, 100, 240, 0.9, 0.3, '#2a140a'); cat(); });
      lay(0.72, () => mapTable(t, o.table || {}));
    };
  }

  // =============== sweden: 1700, ни одного порта на Балтике; Нарва
  EV.sw_r = S0.sweden + 0.15; EV.sw_port = wtk('a1', 'порта'); EV.sw_swe = wtk('a1', 'Швеция.'); EV.sw_war = wtk('a2', 'войну'); EV.sw_narva = wtk('a2', 'Нарвой,'); EV.sw_lose = wtk('a2', 'проигрывает.');
  shell('sweden', t => empMap(t, [[S0.sweden, 30, 57.5, 62, 0.3, 0], [EV.sw_port - 0.2, 23, 59, 92, 0.34, 0], [LS('a2'), 27, 59, 120, 0.38, 0], [EV.sw_narva, 28.4, 59.2, 210, 0.42, -0.03], [S1.sweden, 28.6, 59.2, 240, 0.44, -0.04]],
    { labels: [[19, 57.6, 'БАЛТИЙСКОЕ МОРЕ', 34, { col: '#2a5a7a', hand: true, rot: -0.2 }]] }),
  (V, t) => {
    tPaint(V, 'R1700', L1.emp, clamp((t - EV.sw_r) / 0.9), { a: 0.5 });
    const sk = clamp((t - EV.sw_swe) / 0.6), pulse = t > EV.sw_swe ? 0.5 + 0.5 * Math.sin((t - EV.sw_swe) * 6) : 0;
    tPaint(V, 'SWE1700', L1.swe, Math.max(clamp((t - EV.sw_r - 0.3) / 0.9), sk), { a: 0.5 + 0.2 * pulse });
    lab(V, 'ШВЕЦИЯ', [16, 62], 44, clamp((t - EV.sw_r - 0.5) / 0.4), { col: '#1a2a6a' }); lab(V, 'РОССИЯ', [36, 58], 50, clamp((t - EV.sw_r) / 0.4), { col: '#6a1e14' });
    if (t > EV.sw_swe) { const [x, y] = V.P([28.6, 59.9]), k = popK(t, EV.sw_swe, 0.4); push(x, y, clamp(k, 0, 1.2) * 0.9); rect(-34, -20, 68, 56, { wash: '#c89a40', washA: 1, w: 3, col: L }); pencil(ellPts(0, -20, 24, 30, 0, 0, 30).slice(16, 31), { w: 9, col: '#8a8a90', pass2: false }); ell(0, 6, 7, 9, { wash: L, washA: 1, line: false }); pop(); }
    MAPFLY.stand(V, ...P_.stock, popK(t, EV.sw_swe, 0.4), 0.55, () => fortS(t, L1.swe, sweFlag), { sw: 160 });
    const ar = bigArrow(V, [P_.novg, [29.8, 59.1], P_.narva], clamp((t - EV.sw_war) / 0.8) * (1 - 0.5 * clamp((t - EV.sw_lose) / 0.5)), L1.emp, { w: 30, bend: 0.1, a: 1 - 0.6 * clamp((t - EV.sw_lose) / 0.5) });
    if (t > EV.sw_lose) bigArrow(V, [[27.4, 59.5], [28.9, 59.1], [30.0, 58.7]], clamp((t - EV.sw_lose) / 0.6), L1.swe, { w: 34, bend: -0.1 });
    MAPFLY.stand(V, 27.7, 59.45, popK(t, EV.sw_narva, 0.4), 0.5, () => troop(t, 4, { body: '#2a4a9a', skin: '#ecc8a0', hat: 'tricorn', legs: '#e8d8a0', seed: 4110, face: t > EV.sw_lose ? 'grin' : 'calm' }), { sw: 200 });
    if (t > EV.sw_narva) { const [x, y] = V.P(P_.narva); mapBang(x, y - 10, 1.1, t, EV.sw_narva + 0.2); }
    MAPFLY.pin(V, ...P_.narva, 'НАРВА', popK(t, EV.sw_narva), { col: L1.swe });
    plaque(330, 320, 420, 140, 'ПОРТОВ: 0', 'РОССИЯ НА БАЛТИКЕ · 1700', { k: popK(t, EV.sw_port, 0.35), band: '#2a4a7a', size: 60 });
    if (t > EV.sw_lose) plaque(330, 500, 420, 120, 'НАРВА 1700', 'ПЕРВЫЙ БОЙ — ПОРАЖЕНИЕ', { k: popK(t, EV.sw_lose + 0.2, 0.35), col: L1.swe, size: 50 });
  });
  DIR.sweden = { outfit: 'preobr', light: { side: -1, rim: '#ffd8a0' }, grade: ['#2a3a5a', 0.08],
    act: () => [[S0.sweden, 'awe'], [EV.sw_port, 'annoyed'], [EV.sw_swe, 'sideeye'], [EV.sw_war, 'proud'], [EV.sw_lose, 'shock'], [EV.sw_lose + 0.8, 'annoyed']],
    pose: stdPose('sweden', t => ({ hand: (t > EV.sw_port && t < EV.sw_port + 1.2) || (t > EV.sw_narva && t < EV.sw_lose + 0.3) ? [150, -300] : undefined })) };
  SHAKES.push([EV.sw_narva + 0.2, 0.3, 8]);

  // =============== poltava: Полтава 1709, Ништадт 1721, титул императора
  EV.pl_bang = wtk('a6', 'Полтавой'); EV.pl_swe = wtk('a6', 'шведов,'); EV.pl_nyst = wtk('a6', 'Ништадтскому'); EV.pl_balt = wtk('a6', 'Прибалтики.'); EV.pl_tit = wtk('a7', 'императора.'); EV.pl_1721 = wtk('a7', 'Тысяча'); EV.pl_birth = wtk('a7', 'рождения');
  shell('poltava', t => empMap(t, [[S0.poltava, 32, 52, 72, 0.32, 0], [EV.pl_bang, 34.2, 50.2, 150, 0.4, 0], [EV.pl_nyst - 0.2, 26, 58.5, 100, 0.36, 0], [EV.pl_tit - 0.3, 29.5, 59.4, 140, 0.4, 0], [EV.pl_1721 + 0.1, 62, 58, 26, 0.24, 0], [S1.poltava, 70, 58, 23, 0.22, 0]]),
  (V, t) => {
    tPaint(V, 'R1700', L1.emp, 1, { a: 0.45 }); tPaint(V, 'SWE1700', L1.swe, 1 - clamp((t - EV.pl_balt) / 0.8) * 0.0, { a: 0.45 });
    if (t > EV.pl_balt) tPaint(V, 'G1721', '#d8402a', clamp((t - EV.pl_balt) / 0.8), { a: 0.8 });
    if (t > EV.pl_1721) tPaint(V, 'R1721', '#b8281e', clamp((t - EV.pl_1721) / 1.0), { a: 0.75, edge: '#ffd070' });
    bigArrow(V, [[30.2, 53.5], [33.4, 51.0], P_.polt], clamp((t - S0.poltava - 0.2) / 0.9) * (1 - clamp((t - EV.pl_swe) / 0.4)), L1.swe, { w: 28 });
    if (t > EV.pl_swe) MAPFLY.route(V, [P_.polt, [32.5, 48.3], P_.bender], (t - EV.pl_swe) / 1.0, { col: '#c8d8ff', bend: 0.1 });
    bigArrow(V, [[37.5, 51.2], [35.4, 50.1], [34.7, 49.7]], clamp((t - EV.pl_bang + 0.4) / 0.5), L1.emp, { w: 34 });
    if (t > EV.pl_bang) { const [x, y] = V.P(P_.polt); mapBang(x, y, 1.2, t, EV.pl_bang); }
    MAPFLY.stand(V, 34.9, 49.9, popK(t, EV.pl_bang, 0.4), 0.48, () => { troop(t, 3, { body: '#2a5a3a', skin: '#ecc8a0', hat: 'tricorn', legs: '#b8302a', seed: 4120 }); push(250, 0, 1); horse(0, 0, 0.8, t, {}); human(0, -150, 0.9, t, { body: '#2a5a3a', skin: '#ecc8a0', hat: 'tricorn', legs: '#3a2a1a', armR: 'up', prop: 'sword', seed: 4124, face: 'grin', hair: '#2a1a10' }); pop(); }, { sw: 260 });
    MAPFLY.pin(V, ...P_.polt, 'ПОЛТАВА 1709', popK(t, EV.pl_bang + 0.2), { col: L1.emp });
    MAPFLY.pin(V, ...P_.nyst, 'НИШТАДТ 1721', popK(t, EV.pl_nyst), { col: L1.swe, left: true });
    MAPFLY.stand(V, 22.6, 60.4, popK(t, EV.pl_nyst, 0.4), 0.5, () => { rect(-80, -100, 160, 110, { wash: '#faf4e4', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 5; q++) pencil([[-60, -80 + q * 16], [60, -80 + q * 16]], { w: 2, col: '#7a6a4a', pass2: false }); ell(50, -10, 18, 18, { wash: '#b8281e', washA: 1, w: 2, col: L }); }, { sw: 120 });
    MAPFLY.stand(V, ...P_.spb, popK(t, EV.pl_tit, 0.45), 0.7, () => { human(0, 0, 1, t, { body: '#2a5a3a', skin: '#ecc8a0', legs: '#2a2a2a', trim: '#d8a838', armR: 'up', hair: '#2a1a10', seed: 4125, face: 'grin' }); push(0, -370 - Math.max(0, 1 - (t - EV.pl_tit) / 0.6) * 160, 1); MAPFLY.ICON.crown(); pop();
      for (let q = 0; q < 3; q++) human(-150 - q * 70, 10, 0.85, t, { body: '#7a1e22', skin: '#e8c4a0', hat: 'tricorn', legs: '#2a2a2a', armR: q === 0 ? 'wave' : 'down', seed: 4126 + q, face: 'smile' }); }, { sw: 280 });
    lab(V, 'ШВЕЦИЯ', [16, 62], 44, 1, { col: '#1a2a6a' }); lab(V, 'ОСМАНСКАЯ ИМПЕРИЯ', [32, 41.5], 30, 1, { col: '#1a4a3a' });
  }, { table: { candle: true } });
  DIR.poltava = { outfit: 'preobr', light: { side: -1, rim: '#ffd8a0' }, grade: ['#5a3a18', 0.08],
    act: () => [[S0.poltava, 'suspicious'], [EV.pl_bang, 'proud'], [EV.pl_nyst, 'smug'], [EV.pl_tit, 'awe'], [EV.pl_birth, 'grin']],
    pose: stdPose('poltava', t => ({ hand: (t > EV.pl_bang && t < EV.pl_bang + 1.4) || (t > EV.pl_balt && t < EV.pl_balt + 1.2) ? [150, -300] : undefined })),
    hud: t => scr(() => { if (t > EV.pl_1721) bigT('1721 — РОЖДЕНИЕ ИМПЕРИИ', 820, 230, 84, '#ffd070', { k: popK(t, EV.pl_1721 + 0.2, 0.35), rot: -0.02 }); }) };
  SHAKES.push([EV.pl_bang, 0.3, 8]);

  // =============== partition: на юг (Крым) и на запад (разделы Речи Посполитой)
  EV.pt_south = wtk('c2', 'юг:'); EV.pt_war = wtk('c2', 'Османской'); EV.pt_man = wtk('c2', 'манифест'); EV.pt_crim = wtk('c2', 'присоединено'); EV.pt_west = LS('c3');
  EV.pt_p1 = wtk('c3', 'Пруссией'); EV.pt_p2 = wtk('c3', 'Австрией'); EV.pt_3x = wtk('c3', 'трижды'); EV.pt_gone = wtk('c3', 'остаётся');
  shell('partition', t => empMap(t, [[S0.partition, 36, 47.5, 72, 0.34, 0], [EV.pt_war, 33.5, 45.5, 100, 0.38, 0], [EV.pt_crim - 0.3, 34.2, 45.4, 165, 0.42, 0], [EV.pt_west, 26, 51, 80, 0.36, 0], [EV.pt_3x, 22.5, 52, 100, 0.38, 0], [S1.partition, 23, 52.2, 112, 0.4, 0]]),
  (V, t) => {
    tPaint(V, 'R1721', L1.emp, 1, { a: 0.45 }); tPaint(V, 'OTTO', L1.otto, 1, { a: 0.4 });
    tPaint(V, 'SOUTH', '#d8402a', clamp((t - EV.pt_south) / 1.2), { a: 0.7 });
    if (t > EV.pt_south) [[[39.5, 50.5], [38.5, 47.5]], [[34.5, 49.5], [33.5, 47.0]]].forEach((p, i) => bigArrow(V, p, clamp((t - EV.pt_south - i * 0.2) / 0.6), L1.emp, { w: 24 }));
    if (t > EV.pt_war) { const [x, y] = V.P([36.5, 46.6]); mapBang(x, y, 0.9, t, EV.pt_war); const [x2, y2] = V.P([29.5, 46.0]); mapBang(x2, y2, 0.8, t, EV.pt_war + 0.3); }
    const ck = clamp((t - EV.pt_crim) / 0.8), cpulse = t > EV.pt_crim && t < EV.pt_crim + 2 ? 0.25 * Math.sin((t - EV.pt_crim) * 10) : 0;
    tPaint(V, 'CRIM', t > EV.pt_crim ? '#c8281e' : L1.otto, t > EV.pt_crim ? ck : 1, { a: 0.65 + cpulse });
    MAPFLY.stand(V, 34.6, 45.1, popK(t, EV.pt_man, 0.4) * (1 - clamp((t - EV.pt_west) / 0.3)), 0.55, () => { rect(-90, -120, 180, 130, { wash: '#faf4e4', washA: 1, w: 2.4, col: L }); txt('МАНИФЕСТЪ', 0, -96, 22, { font: 'Osw', col: '#3a1a0a' }); for (let q = 0; q < 4; q++) pencil([[-66, -70 + q * 18], [66, -70 + q * 18]], { w: 2, col: '#7a6a4a', pass2: false }); ell(54, -8, 18, 18, { wash: '#b8281e', washA: 1, w: 2, col: L }); }, { sw: 140 });
    lab(V, 'КРЫМСКОЕ ХАНСТВО', [34.2, 45.6], 24, clamp((t - EV.pt_man + 0.4) / 0.4) * (1 - clamp((t - EV.pt_west) / 0.3)), { col: '#1a3a2a' });
    const pk = clamp((t - EV.pt_west) / 0.6); tPaint(V, 'PLC', '#e8a8b0', pk, { a: 0.65 });
    const parts = [['PLC_RU', '#c8281e', EV.pt_3x, '1772'], ['PLC_PR', '#5a5a6a', EV.pt_3x + 0.7, '1793'], ['PLC_AT', '#d8b040', EV.pt_3x + 1.4, '1795']];
    parts.forEach(([key, col, t0]) => { if (t > t0) tPaint(V, key, col, clamp((t - t0) / 0.6), { a: 0.8 }); });
    if (t > EV.pt_p1) bigArrow(V, [P_.berlin, [17.5, 52.6]], clamp((t - EV.pt_p1) / 0.5), L1.pru, { w: 26 });
    if (t > EV.pt_p2) bigArrow(V, [P_.vienna, [19.5, 50.2]], clamp((t - EV.pt_p2) / 0.5), L1.aus, { w: 26 });
    if (t > EV.pt_3x) bigArrow(V, [[31.5, 54.5], [26.5, 53.0]], clamp((t - EV.pt_3x) / 0.5), L1.emp, { w: 28 });
    const gone = clamp((t - EV.pt_gone) / 0.6); lab(V, 'РЕЧЬ ПОСПОЛИТАЯ', CT.PLC, 34, pk * (1 - gone * 0.75), { col: '#5a1a2a' });
    if (gone > 0) { const [x, y] = V.P(CT.PLC); pencil([[x - 230, y], [x - 230 + 460 * gone, y - 6]], { w: 8, col: L1.red, pass2: false }); }
    lab(V, 'ПРУССИЯ', [14.5, 53.5], 30, pk); lab(V, 'АВСТРИЯ', [15.5, 47.8], 30, pk); lab(V, 'ЧЁРНОЕ МОРЕ', [34, 43.2], 30, 1, { col: '#2a5a7a', hand: true });
    MAPFLY.pin(V, ...P_.warsaw, 'ВАРШАВА', popK(t, EV.pt_3x + 0.3), { col: '#5a1a2a' });
    if (t > EV.pt_3x) parts.forEach(([key, col, t0, yr], i) => plaque(260 + i * 250, 300, 220, 110, yr, ['ПЕРВЫЙ', 'ВТОРОЙ', 'ТРЕТИЙ'][i] + ' РАЗДЕЛ', { k: popK(t, t0, 0.3), band: col, size: 46, subSize: 20 }));
  });
  DIR.partition = { outfit: 'kamzol', light: { side: -1, rim: '#ffd8a0' }, grade: ['#5a3a18', 0.08],
    act: () => [[S0.partition, 'proud'], [EV.pt_war, 'suspicious'], [EV.pt_crim, 'smug'], [EV.pt_west, 'sideeye'], [EV.pt_3x, 'annoyed'], [EV.pt_gone, 'shock']],
    pose: stdPose('partition', t => ({ hand: (t > EV.pt_crim && t < EV.pt_crim + 1.2) || (t > EV.pt_3x && t < EV.pt_gone + 0.6) ? [150, -300] : undefined })) };

  // =============== march1812: Неман → Бородино
  EV.m_neman = wtk('d1', 'Неман'); EV.m_army = wtk('d1', 'армия'); EV.m_600 = wtk('d1', 'шестисот'); EV.m_bor = wtk('d2', 'Бородином'); EV.m_70 = wtk('d2', 'семидесяти');
  const ADV = [P_.kovno, P_.vilna, [28.7, 54.6], P_.smol, [34.5, 55.2], P_.borod, P_.mosc];
  shell('march1812', t => empMap(t, [[S0.march1812, 29, 55, 85, 0.36, 0], [EV.m_neman, 24.5, 55, 150, 0.4, 0], [EV.m_600, 29.5, 55.1, 105, 0.38, 0], [EV.m_bor - 0.2, 35.4, 55.5, 175, 0.43, 0], [S1.march1812, 36.2, 55.6, 205, 0.45, 0]]),
  (V, t) => {
    tPaint(V, 'R1796', L1.emp, 1, { a: 0.42 }); lab(V, 'РОССИЙСКАЯ ИМПЕРИЯ', [33, 57.4], 36, 1, { col: '#6a1e14' });
    const adv = clamp((t - EV.m_army) / (EV.m_bor - EV.m_army + 0.4));
    bigArrow(V, ADV.slice(0, 6), adv, L1.fra, { w: 60, taper: 0.9, bend: 0.04 });
    if (t > EV.m_neman) { const [x, y] = V.P(P_.kovno); ell(x, y, 30, 30, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: L1.fra }); }
    MAPFLY.stand(V, 23.2, 55.2, popK(t, EV.m_army, 0.4), 0.5, () => { troop(t, 5, { body: '#2a3a8a', skin: '#ecc8a0', hat: 'helmet', hatCol: '#1a1a2a', legs: '#f2ece0', seed: 4140, walk: t * 8 }); }, { sw: 300 });
    MAPFLY.pin(V, ...P_.kovno, 'НЕМАН', popK(t, EV.m_neman), { col: L1.fra, left: true });
    if (t > EV.m_bor) { const [x, y] = V.P(P_.borod); mapBang(x, y, 1.4, t, EV.m_bor); mapBang(x + 60, y - 30, 1.0, t, EV.m_bor + 0.25); }
    MAPFLY.stand(V, 36.3, 55.3, popK(t, EV.m_bor, 0.4), 0.5, () => { troop(t, 4, { body: '#2a4a2a', skin: '#ecc8a0', hat: 'helmet', hatCol: '#1a2a1a', legs: '#e8e0d0', seed: 4146, flip: -1 }); }, { sw: 260 });
    MAPFLY.pin(V, ...P_.borod, 'БОРОДИНО', popK(t, EV.m_bor + 0.2), { col: L1.red });
    MAPFLY.pin(V, ...P_.mosc, 'МОСКВА', popK(t, EV.m_bor + 0.5), { col: L1.emp });
    plaque(330, 320, 440, 140, '≈ ' + fmtN(counterV(t, EV.m_600 - 0.3, 0.9, 0, 600000)), 'ВЕЛИКАЯ АРМИЯ НАПОЛЕОНА', { k: popK(t, EV.m_600 - 0.3, 0.35), band: L1.fra, col: L1.fra, size: 58 });
    if (t > EV.m_70) plaque(330, 500, 440, 140, '≈ 70 000', 'ПОТЕРИ ЗА ОДИН ДЕНЬ · ОБЕ СТОРОНЫ', { k: popK(t, EV.m_70, 0.35), band: '#5a1a12', size: 58, subSize: 22 });
  });
  DIR.march1812 = { outfit: 'hussar', light: { side: -1, rim: '#ffd8a0' }, grade: ['#3a3a5a', 0.08],
    act: () => [[S0.march1812, 'suspicious'], [EV.m_army, 'awe'], [EV.m_600, 'shock'], [EV.m_bor, 'scared'], [EV.m_70, 'annoyed']],
    pose: stdPose('march1812', t => ({ hand: t > EV.m_neman && t < EV.m_600 + 0.6 ? [150, -300] : undefined })) };
  SHAKES.push([EV.m_bor, 0.4, 10]);

  // =============== retreat: Москва → Неман, мороз, голод, казаки; 600 000 → ≈120 000
  EV.r_frost = wtk('d4', 'мороз,'); EV.r_hunger = wtk('d4', 'голод,'); EV.r_cos = wtk('d4', 'казаки'); EV.r_120 = wtk('d4', 'ста');
  const BACK = [P_.mosc, [34.5, 55.0], P_.smol, [30.5, 54.5], P_.berez, P_.vilna, P_.kovno];
  shell('retreat', t => empMap(t, [[S0.retreat, 34, 55.2, 120, 0.4, 0], [EV.r_cos, 30, 54.8, 115, 0.4, 0], [S1.retreat, 27, 54.7, 105, 0.38, 0]], { tint: false }),
  (V, t) => {
    tPaint(V, 'R1796', '#b8c8d8', 1, { a: 0.35 });
    bigArrow(V, ADV, 1, L1.fra, { w: 60, taper: 0.9, bend: 0.04, a: 0.25 });
    const rk = clamp((t - S0.retreat - 0.2) / (S1.retreat - S0.retreat - 0.8));
    bigArrow(V, BACK, rk, '#1a1a22', { w: 60 * (0.2 + 0.8 * (1 - rk * 0.8)), taper: 1.8, bend: -0.04 });
    MAPFLY.stand(V, 32.5, 54.2, popK(t, EV.r_cos, 0.4), 0.5, () => { for (let q = 0; q < 2; q++) { push(q * 220 - 110, q * 10, 1); horse(0, 0, 0.8, t, { walk: t * 9 }); human(0, -150, 0.85, t, { body: '#2a3a5a', skin: '#e8c4a0', hat: 'fur', legs: '#7a1e1a', armR: 'up', prop: 'spear', seed: 4150 + q, face: 'grin' }); pop(); } }, { sw: 300 });
    [[EV.r_frost, '❄', '#bfe0ff', [31.5, 55.6]], [EV.r_hunger, '∅', '#e8c8a0', [29.6, 54.0]]].forEach(([t0, ic, col, ll]) => { const k = popK(t, t0, 0.35); if (k <= 0) return; const [x, y] = V.P(ll); push(x, y, clamp(k, 0, 1.2)); ell(0, 0, 54, 54, { wash: col, washA: 1, w: 3, col: L }); txt(ic, 0, 4, 60, { font: 'Osw', col: '#1a2a4a' }); pop(); });
    MAPFLY.pin(V, ...P_.berez, 'БЕРЕЗИНА', popK(t, S0.retreat + 2.2), { col: '#1a1a22', left: true });
    plaque(330, 320, 440, 140, fmtN(counterV(t, EV.r_120 - 0.6, 1.0, 600000, 120000)), 'УХОДЯТ НАЗАД · ПО ОЦЕНКАМ', { k: popK(t, S0.retreat + 0.3, 0.35), band: '#1a1a22', col: '#1a1a22', size: 58 });
  }, { weather: t => MAPFLY.weather(t, 'snow', 0.9, 4) });
  DIR.retreat = { outfit: 'hussar', light: { side: -1, rim: '#d8e8ff' }, grade: ['#3a4a6a', 0.14],
    act: () => [[S0.retreat, 'cold'], [EV.r_cos, 'grin'], [EV.r_120, 'awe']], pose: stdPose('retreat', t => ({ hand: t > EV.r_cos && t < EV.r_cos + 1.2 ? [150, -300] : undefined, at: {} })) };

  // =============== caucasus: Кавказская война, выселение черкесов, Средняя Азия
  EV.c_war = wtk('e1', 'Кавказская'); EV.c_fin = LS('e2'); EV.c_dark = wtk('e2', 'тёмных'); EV.c_exile = wtk('e2', 'выселение'); EV.c_otto = wtk('e2', 'Османскую');
  EV.c_est = LS('e3'); EV.c_range = wtk('e3', 'десятков'); EV.c_fact = wtk('e3', 'Спорят'); EV.c_asia = LS('e4');
  const CAS = [['ТАШКЕНТ', P_.tashk, wtk('e4', 'Ташкент,')], ['БУХАРА', P_.bukh, wtk('e4', 'Бухара,')], ['ХИВА', P_.khiva, wtk('e4', 'Хива,')], ['КОКАНД', P_.kok, wtk('e4', 'Коканд.')]];
  shell('caucasus', t => empMap(t, [[S0.caucasus, 42, 44, 110, 0.38, 0], [EV.c_fin + 0.2, 39.5, 43.4, 150, 0.42, 0], [EV.c_exile, 36.5, 42.4, 112, 0.38, 0], [EV.c_est + 0.5, 37.5, 43, 100, 0.36, 0], [EV.c_asia, 55, 42, 55, 0.3, 0], [CAS[2][2], 64, 41.2, 80, 0.34, 0], [S1.caucasus, 66, 41.5, 86, 0.35, 0]]),
  (V, t) => {
    tPaint(V, 'R1830', L1.emp, 1, { a: 0.42 }); tPaint(V, 'OTTO', L1.otto, 1, { a: 0.4 }); tPaint(V, 'TRANSC', L1.emp, 1, { a: 0.42 });
    tPaint(V, 'CAUC', '#d8402a', clamp((t - EV.c_war) / 2.4), { a: 0.7 });
    if (t > EV.c_war && t < EV.c_fin + 1) { [[45.5, 43.2], [43.0, 43.6], [40.5, 44.2]].forEach(([lo, la], i) => { const [x, y] = V.P([lo, la]); mapBang(x, y, 0.7, t, EV.c_war + 0.4 + i * 0.5); }); }
    const dk = clamp((t - EV.c_dark) / 0.8); if (dk > 0) tPaint(V, 'CIRC', '#1e1a22', dk, { a: 0.72, edge: '#e8e0d8' });
    if (t > EV.c_exile) [[CT.CIRC, P_.trab], [[38.0, 44.6], P_.samsun], [[37.4, 44.8], P_.ist]].forEach(([a, b], i) => MAPFLY.route(V, [a, b], (t - EV.c_exile - i * 0.35) / 1.4, { col: '#e8e0d8', bend: 0.18, w: 6, icon: (x, y, ang) => ship(x, y, 0.55, '#6a5a4a', ang) }));
    lab(V, 'ЧЕРКЕСИЯ', CT.CIRC, 28, dk, { col: '#f2ece0' }); lab(V, 'ОСМАНСКАЯ ИМПЕРИЯ', [33, 39.6], 30, 1, { col: '#1a4a3a' }); lab(V, 'ЧЁРНОЕ МОРЕ', [34, 43.3], 28, 1, { col: '#2a5a7a', hand: true });
    MAPFLY.pin(V, ...P_.tiflis, 'ТИФЛИС', popK(t, EV.c_war + 0.3), { col: L1.emp });
    if (t > EV.c_asia - 0.2) { tPaint(V, 'CASIA', '#d8402a', clamp((t - EV.c_asia) / 1.2), { a: 0.6 }); tPaint(V, 'PROT', '#e88a5a', clamp((t - EV.c_asia - 0.4) / 1.0), { a: 0.55 }); }
    CAS.forEach(([n, ll, t0]) => MAPFLY.pin(V, ...ll, n, popK(t, t0), { col: L1.emp, left: n === 'ХИВА' }));
    MAPFLY.stand(V, 68.6, 42.6, popK(t, CAS[0][2], 0.4), 0.45, () => { rect(-70, -150, 140, 150, { wash: '#d8c08a', washA: 1, w: 2.4, col: L }); ell(0, -170, 60, 50, { wash: '#3a8ab8', washA: 1, w: 2.4, col: L }); rect(110, -220, 34, 220, { wash: '#d8c08a', washA: 1, w: 2, col: L }); human(-160, 0, 1, t, { body: '#e8d8a8', skin: '#c89a78', hat: 'turban', legs: '#3a2a1a', long: 1, seed: 4160, face: 'calm' }); }, { sw: 240 });
    plaque(330, 300, 420, 120, '1817–1864', 'КАВКАЗСКАЯ ВОЙНА · ПОЧТИ ПОЛВЕКА', { k: popK(t, EV.c_war, 0.35) * (1 - clamp((t - EV.c_est) / 0.3)), band: '#5a1a12', size: 52 });
    if (t > EV.c_range && t < EV.c_asia + 0.2) { const k = popK(t, EV.c_range, 0.35); plaque(560, 300, 760, 120, 'ДЕСЯТКИ ТЫСЯЧ … СОТНИ ТЫСЯЧ', 'ОЦЕНКИ ПОГИБШИХ И ВЫСЕЛЕННЫХ РАСХОДЯТСЯ', { k, band: '#b87a12', col: '#5a3a08', size: 42 }); }
    if (t > EV.c_fact && t < EV.c_asia + 0.2) plaque(560, 470, 760, 100, 'ФАКТ ВЫСЕЛЕНИЯ НЕ ОСПАРИВАЕТСЯ', '', { k: popK(t, EV.c_fact, 0.35), col: '#1f7a3a', size: 38 });
  });
  DIR.caucasus = { outfit: 'victorian', light: { side: -1, rim: '#ffd8a0' }, grade: ['#3a2a2a', 0.1],
    act: () => [[S0.caucasus, 'suspicious'], [EV.c_dark, 'annoyed'], [EV.c_exile, 'scared'], [EV.c_est, 'suspicious'], [EV.c_fact, 'talk'], [EV.c_asia, 'awe']],
    pose: stdPose('caucasus', t => ({ hand: (t > EV.c_exile && t < EV.c_exile + 1.6) || (t > EV.c_asia + 0.2 && t < S1.caucasus - 0.4) ? [150, -300] : undefined })) };

  // =============== peak: ≈22,8 млн км², шестая часть суши; трещина пятая
  EV.pk_area = wtk('e7', 'двадцати'); EV.pk_six = wtk('e7', 'Шестая'); EV.pk_cost = wtk('e8', 'дороже');
  const RIM = [P_.vlad, P_.warsaw, P_.tashk, P_.tiflis, [177, 64.7], [104.3, 52.3]];
  shell('peak', t => empMap(t, [[S0.peak, 98, 58, 15.5, 0.2, 0], [EV.pk_area, 104, 57, 17.5, 0.22, 0], [LS('e8'), 104, 57, 17, 0.2, 0], [S1.peak, 102, 57, 18.5, 0.22, 0]]),
  (V, t) => {
    tPaint(V, 'R1895', L1.emp, clamp((t - S0.peak - 0.1) / 1.2), { a: 0.7, edge: '#6a1e14' });
    if (t > EV.pk_six) { const g = 0.5 + 0.5 * Math.sin((t - EV.pk_six) * 5); ctx.save(); ctx.globalCompositeOperation = 'lighter'; tPaint(V, 'R1895', '#ffd070', 1, { a: 0.18 * g }); ctx.restore(); }
    if (t > EV.pk_cost) RIM.forEach((ll, i) => { const f = ((t - EV.pk_cost) * 0.9 + i * 0.17) % 1; MAPFLY.route(V, [P_.spb, ll], Math.min(1, (t - EV.pk_cost) / 0.8), { col: '#ffe8a0', bend: 0.12, w: 4, icon: () => {} });
      const pts = MAPFLY.arcPts(V, [P_.spb, ll], 0.12, 30), p = pts[Math.floor(f * 29)]; ell(p[0], p[1], 14, 14, { wash: '#e8b83a', washA: 1, w: 2, col: L }); txt('₽', p[0], p[1] + 1, 16, { font: 'Osw', col: '#6a4a10' }); });
    lab(V, 'РОССИЙСКАЯ ИМПЕРИЯ', [95, 62], 54, clamp((t - S0.peak - 0.6) / 0.5), { col: '#4a0e08' });
    MAPFLY.pin(V, ...P_.spb, 'ПЕТЕРБУРГ', popK(t, S0.peak + 0.5), { col: L1.emp, left: true }); MAPFLY.pin(V, ...P_.vlad, 'ВЛАДИВОСТОК', popK(t, S0.peak + 0.8), { col: L1.emp });
    plaque(700, 860, 600, 150, fmtN(counterV(t, EV.pk_area - 0.3, 1.2, 0, 22800000)) + ' КМ²', 'ПЛОЩАДЬ НА ПИКЕ · ПОЧТИ 23 МЛН', { k: popK(t, EV.pk_area - 0.3, 0.35), band: L1.emp, size: 62 });
    if (t > EV.pk_six) { const k = popK(t, EV.pk_six, 0.35); push(1160, 840, clamp(k, 0, 1.2)); ell(0, 0, 90, 90, { wash: '#7fb0bd', washA: 1, w: 3, col: L }); ctx.save(); ctx.fillStyle = L1.emp; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 90, -1.5708, -1.5708 + 6.2832 / 6 * clamp(k)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = L; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); txt('⅙ СУШИ', 0, -118, 40, { font: 'Osw', col: '#2a1a10' }); pop(); }
  });
  DIR.peak = { outfit: 'victorian', light: { side: -1, rim: '#ffd8a0' }, grade: ['#5a2a18', 0.08],
    act: () => [[S0.peak, 'proud'], [EV.pk_area, 'awe'], [EV.pk_cost, 'sideeye']], pose: stdPose('peak', t => ({ hand: t > EV.pk_area && t < EV.pk_six + 1 ? [150, -300] : undefined })) };

  // =============== crimea: против России — Османская империя, Британия, Франция
  EV.cr_otto = wtk('f1', 'Османская'); EV.cr_brit = wtk('f1', 'Британия'); EV.cr_fra = wtk('f1', 'Франция.');
  const ALLY = [['ОСМАНСКАЯ ИМПЕРИЯ', L1.otto, [P_.varna, [31.5, 44.6], P_.evp], EV.cr_otto], ['БРИТАНИЯ', L1.brit, [P_.ist, [31.0, 43.0], [33.2, 44.4]], EV.cr_brit], ['ФРАНЦИЯ', L1.fra, [[26.5, 40.3], [30.5, 42.3], [33.0, 44.1]], EV.cr_fra]];
  shell('crimea', t => empMap(t, [[S0.crimea, 31.5, 44.0, 78, 0.34, 0], [EV.cr_fra, 32.2, 43.6, 92, 0.36, 0], [S1.crimea, 33.0, 44.2, 118, 0.4, 0]]),
  (V, t) => {
    tPaint(V, 'R1830', L1.emp, 1, { a: 0.42 }); tPaint(V, 'OTTO', L1.otto, 1, { a: 0.45 }); const g = 0.5 + 0.5 * Math.sin(t * 5); tPaint(V, 'CRIM', '#e8583a', 1, { a: 0.55 + 0.25 * g, edge: '#ffe0a0' });
    ALLY.forEach(([n, col, pts, t0], i) => { if (t < t0 - 0.2) return; const r = bigArrow(V, pts, clamp((t - t0 + 0.2) / 0.8), col, { w: 30, bend: 0.12 });
      const [x, y] = V.P(pts[0]); plaque(x, y - 60, 300, 64, n, '', { k: popK(t, t0, 0.3), col, size: 30, s: 0.9 });
      if (i > 0 && r) ship(r.tip[0] - 30, r.tip[1] + 30, 0.7, col, 0, 0, i === 2); });
    MAPFLY.pin(V, ...P_.sev, 'СЕВАСТОПОЛЬ', popK(t, S0.crimea + 0.6), { col: L1.emp });
    lab(V, 'ЧЁРНОЕ МОРЕ', [33.5, 43.0], 30, 1, { col: '#2a5a7a', hand: true });
    plaque(360, 320, 420, 120, '1853–1856', 'КРЫМСКАЯ ВОЙНА · 3 ПРОТИВ 1', { k: popK(t, S0.crimea + 0.3, 0.35), band: '#5a1a12', size: 54 });
  });
  DIR.crimea = { outfit: 'cardigan', light: { side: -1, rim: '#ffd8a0' }, grade: ['#2a3a4a', 0.08],
    act: () => [[S0.crimea, 'suspicious'], [EV.cr_otto, 'annoyed'], [EV.cr_brit, 'shock'], [EV.cr_fra, 'scared']], pose: stdPose('crimea', t => ({ hand: t > EV.cr_otto && t < EV.cr_fra + 0.8 ? [150, -300] : undefined })) };

  // =============== transsib: больше 9 000 км рельсов до Тихого океана
  EV.ts_rail = wtk('g1', 'Транссиб'); EV.ts_km = wtk('g1', 'девяти'); EV.ts_ocean = wtk('g1', 'океана.');
  const RAIL = [P_.mosc, [49.1, 55.8], [61.4, 55.15], [73.37, 54.98], [82.9, 55.0], [92.87, 56.0], [104.3, 52.3], [113.5, 52.03], [127.5, 50.3], [135.07, 48.48], P_.vlad];
  shell('transsib', t => { const f = clamp((t - EV.ts_rail) / (EV.ts_ocean - EV.ts_rail + 0.3)), i = Math.min(RAIL.length - 2, Math.floor(f * (RAIL.length - 1))), u = f * (RAIL.length - 1) - i, c = [lerp(RAIL[i][0], RAIL[i + 1][0], u), lerp(RAIL[i][1], RAIL[i + 1][1], u)];
    return empMap(t, [[S0.transsib, 55, 55, 34, 0.3, 0], [EV.ts_rail, 62, 55, 38, 0.32, 0], [EV.ts_rail + 0.01, c[0] - 8, c[1] - 1, 40, 0.34, -0.02], [S1.transsib, 128, 47, 46, 0.34, -0.02]]); },
  (V, t) => {
    tPaint(V, 'R1895', L1.emp, 1, { a: 0.4 });
    const f = clamp((t - EV.ts_rail) / (EV.ts_ocean - EV.ts_rail + 0.3)), pts = MAPFLY.arcPts(V, RAIL, 0.02, 160), n = Math.max(2, Math.floor(pts.length * f)), Q = pts.slice(0, n);
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = 14; ctx.beginPath(); Q.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
    ctx.strokeStyle = '#e8d8b0'; ctx.lineWidth = 4; ctx.setLineDash([10, 10]); ctx.stroke(); ctx.restore();
    if (f > 0 && f < 1.02) { const a = Q[Q.length - 2] || Q[0], b = Q[Q.length - 1]; loco(b[0], b[1] - 16, Math.atan2(b[1] - a[1], b[0] - a[0])); }
    [['МОСКВА', P_.mosc, 0], ['ОМСК', [73.37, 54.98], 0.35], ['ИРКУТСК', [104.3, 52.3], 0.62], ['ВЛАДИВОСТОК', P_.vlad, 0.98]].forEach(([nm, ll, ff]) => MAPFLY.pin(V, ...ll, nm, f >= ff ? popK(t, EV.ts_rail + ff * (EV.ts_ocean - EV.ts_rail), 0.3) : 0, { col: L1.emp, s: 0.8 }));
    lab(V, 'ТИХИЙ ОКЕАН', [150, 42], 40, clamp((t - EV.ts_ocean) / 0.4), { col: '#2a5a7a', hand: true });
    plaque(420, 320, 480, 140, fmtN(counterV(t, EV.ts_rail, EV.ts_ocean - EV.ts_rail + 0.3, 0, 9000)) + (t > EV.ts_ocean ? '+' : '') + ' КМ', 'ТРАНССИБ · 1891–1916', { k: popK(t, EV.ts_rail - 0.2, 0.35), band: '#3a3a40', size: 60 });
  });
  DIR.transsib = { outfit: 'victorian', light: { side: -1, rim: '#ffd8a0' }, grade: ['#3a3020', 0.08],
    act: () => [[S0.transsib, 'proud'], [EV.ts_km, 'awe'], [EV.ts_ocean, 'grin']], pose: stdPose('transsib', t => ({ hand: t > EV.ts_rail && t < EV.ts_ocean ? [150, -300] : undefined })) };

  // =============== tsushima: эскадра вокруг полсвета, 7 месяцев, Цусима; юг Сахалина
  EV.tu_war = wtk('g4', 'Японией.'); EV.tu_sq = wtk('g4', 'Эскадра'); EV.tu_7 = wtk('g4', 'семь'); EV.tu_half = wtk('g4', 'полсвета'); EV.tu_bang = wtk('g4', 'гибнет'); EV.tu_sakh = wtk('g5', 'Сахалина.');
  const ROUTE2 = [P_.libau, [10.6, 57.9], [-5.8, 46.0], [-9.5, 35.0], [-17.4, 14.7], [-1.5, -3.0], [12.0, -25.0], [18.5, -36.0], [35.0, -31.0], [48.3, -13.3], [80.0, 3.0], [109.2, 11.9], [122.0, 25.0], P_.tsu];
  shell('tsushima', t => empMap(t, [[S0.tsushima, 32, 50, 26, 0.18, 0], [EV.tu_sq, 22, 40, 14, 0.12, 0], [EV.tu_half, 50, 8, 8.5, 0.08, 0], [EV.tu_bang - 0.4, 120, 28, 26, 0.24, 0], [LS('g5'), 136, 42, 52, 0.34, 0], [S1.tsushima, 140, 46, 62, 0.36, 0]], { tint: true }),
  (V, t) => {
    tPaint(V, 'R1895', L1.emp, 1, { a: 0.4 }); tPaint(V, 'JPN', '#f2ece0', 1, { a: 0.7, edge: '#b8281e' });
    if (t > EV.tu_war) { const [x, y] = V.P([125, 40]); mapBang(x, y, 0.9, t, EV.tu_war); }
    const rk = clamp((t - EV.tu_sq) / (EV.tu_bang - EV.tu_sq - 0.1)), sunk = clamp((t - EV.tu_bang - 0.2) / 1.0);
    MAPFLY.route(V, ROUTE2, rk, { col: '#e8f0ff', bend: 0.02, w: 6, icon: (x, y, a) => { for (let q = 0; q < 3; q++) ship(x - q * 26, y + q * 10, 0.55, '#3a3a44', 0, q < 2 ? sunk : sunk * 0.5, true); } });
    if (t > EV.tu_bang) { const [x, y] = V.P(P_.tsu); mapBang(x, y, 1.3, t, EV.tu_bang); }
    MAPFLY.pin(V, ...P_.tsu, 'ЦУСИМА', popK(t, EV.tu_bang + 0.2), { col: '#1a1a22' });
    if (t > EV.tu_sakh - 0.3) { tPaint(V, 'SAKH_S', '#f2ece0', clamp((t - EV.tu_sakh + 0.3) / 0.6), { a: 0.95, edge: '#b8281e' }); lab(V, 'ЮГ САХАЛИНА → ЯПОНИЯ', [146, 47.5], 26, popK(t, EV.tu_sakh, 0.3), { col: '#8a1a14' }); }
    lab(V, 'ЯПОНИЯ', [139, 37.5], 34, clamp((t - EV.tu_bang) / 0.4), { col: '#8a1a14' });
    plaque(330, 320, 400, 130, String(Math.max(1, Math.min(7, Math.ceil(rk * 7)))) + ' МЕС.', 'ЭСКАДРА С БАЛТИКИ В ПУТИ', { k: popK(t, EV.tu_7 - 0.2, 0.35) * (1 - clamp((t - LS('g5')) / 0.3)), band: '#2a3a5a', size: 60 });
  });
  DIR.tsushima = { outfit: 'sailor', light: { side: -1, rim: '#ffd8a0' }, grade: ['#2a3a5a', 0.1],
    act: () => [[S0.tsushima, 'suspicious'], [EV.tu_sq, 'proud'], [EV.tu_half, 'awe'], [EV.tu_bang, 'shock'], [EV.tu_sakh, 'annoyed']],
    pose: stdPose('tsushima', t => ({ hand: t > EV.tu_sq && t < EV.tu_half + 1 ? [150, -300] : undefined })) };
  SHAKES.push([EV.tu_bang, 0.4, 10]);

  // =============== ww1: под ружьё 15+ млн; погибших 1 … 2+ млн
  EV.w_war = wtk('k1', 'Первая'); EV.w_15 = wtk('k1', 'пятнадцати'); EV.w_dead = LS('k2'); EV.w_range = wtk('k2', 'двух');
  const F14 = [[21.2, 55.9], [22.8, 54.4], [20.4, 53.0], [19.6, 51.6], [21.0, 50.4], [22.8, 49.6], [24.2, 48.9], [25.8, 48.2]];
  const F15 = [[23.9, 57.1], [26.5, 55.9], [26.3, 54.5], [25.6, 53.1], [26.1, 52.1], [25.4, 51.1], [25.6, 49.6], [26.0, 48.4]];
  shell('ww1', t => empMap(t, [[S0.ww1, 26, 52, 92, 0.36, 0], [EV.w_dead, 25, 52.5, 110, 0.4, 0], [S1.ww1, 25.5, 52.5, 118, 0.42, 0]], { borders: true }),
  (V, t) => {
    tPaint(V, 'R1914', L1.emp, 1, { a: 0.4 });
    ['DEU', 'AUT', 'HUN', 'CZE', 'SVK'].forEach(iso => MAPFLY.paint(V, iso, '#5a5a6a', 1, null, { a: 0.4 }));
    const mv = clamp((t - EV.w_dead) / 3.0), F = F14.map((p, i) => [lerp(p[0], F15[i][0], sm(mv)), lerp(p[1], F15[i][1], sm(mv))]);
    const S = MAPFLY.arcPts(V, F, 0, 80), dk = clamp((t - EV.w_war) / 0.8), n = Math.max(2, Math.floor(S.length * dk));
    ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 16; ctx.beginPath(); S.slice(0, n).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.strokeStyle = '#d8281e'; ctx.lineWidth = 7; ctx.stroke();
    for (let i = 2; i < n; i += 4) { const [x, y] = S[i], a = Math.atan2(S[i][1] - S[i - 1][1], S[i][0] - S[i - 1][0]); ctx.fillStyle = '#d8281e'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 2.2) * 18, y + Math.sin(a + 2.2) * 18); ctx.lineTo(x + Math.cos(a + 1.2) * 18, y + Math.sin(a + 1.2) * 18); ctx.fill(); } ctx.restore();
    [[22.0, 54.1], [20.6, 52.0], [23.4, 49.3]].forEach((ll, i) => { const [x, y] = V.P(ll); mapBang(x, y, 0.8, t, EV.w_war + 0.3 + i * 0.4); });
    if (mv > 0.2) lab(V, 'ФРОНТ 1915', F15[2], 26, mv, { col: '#8a1a14' }); lab(V, 'ГЕРМАНИЯ', [11.5, 51.2], 34, 1, { col: '#2a2a3a' }); lab(V, 'АВСТРО-ВЕНГРИЯ', [17.5, 47.6], 30, 1, { col: '#2a2a3a' });
    const sk = popK(t, EV.w_15 - 0.3, 0.35); if (sk > 0) { plaque(380, 330, 520, 150, fmtN(counterV(t, EV.w_15 - 0.3, 1.0, 0, 15000000)) + '+', 'ПОД РУЖЬЁМ', { k: sk, band: '#3a4a2a', size: 62 });
      for (let q = 0; q < 15; q++) { const kk = clamp((t - EV.w_15 - q * 0.05) / 0.2); if (kk <= 0) continue; push(160 + (q % 5) * 90, 460 + Math.floor(q / 5) * 90, 0.24 * kk); human(0, 0, 1, t, { body: '#6a6a4a', skin: '#e8c4a0', hat: 'cap', hatCol: '#5a5a3a', legs: '#4a4a32', armR: 'hold', prop: 'musket', seed: 4170 + q, face: 'calm' }); pop(); } }
    if (t > EV.w_dead) plaque(1000, 300, 560, 120, '1 … 2+ МЛН', 'ПОГИБШИХ · ИСТОРИКИ СПОРЯТ', { k: popK(t, EV.w_dead + 0.2, 0.35), band: '#1a1a22', col: '#1a1a22', size: 56 });
  });
  DIR.ww1 = { outfit: 'voen', light: { side: -1, rim: '#ffd8a0' }, grade: ['#3a3a2a', 0.12],
    act: () => [[S0.ww1, 'shock'], [EV.w_15, 'awe'], [EV.w_dead, 'annoyed']], pose: stdPose('ww1', t => ({ hand: t > EV.w_war && t < EV.w_15 + 1 ? [150, -300] : undefined })) };
  SHAKES.push([EV.w_war + 0.3, 0.3, 8]);
})();
