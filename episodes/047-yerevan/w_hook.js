/* 047 — хук «Ереван старше Рима!». Карта-полёт MAPFLY в нашей рисовке (впервые в шортс).
   0–0,9 с: глобус-заставка с наездом на Рим → облака → бумажная карта над Римом: булавка РИМ, поп-ап Колизей и легионер,
   отрывной календарь «753» на «Рима!». «Я проверил» — пунктир Рим → Ереван, камера летит через Средиземное море (подскок, облака),
   под пунктиром плывёт бумажный корабль. «у него есть» — булавка ЕРЕВАН, Армения заливается абрикосовым, из бумаги встаёт
   крепость Эребуни с урартами и царём. «чек,» — сплит рваной бумагой: Рим «753» | Эребуни «???» + каменный «чек» (сквозная нить).
   «Отматываем время!» — сплит закрывается, камера ныряет к холму Эребуни, Том достаёт часы.
   Свет — настольная лампа слева сверху (тёплое пятно на карте, тень Тома вправо). Том стоит на краю карты, передний план — край стола. */
(() => {
  const G1 = 0.9, L = YC.ink;
  const CV = () => typeof COVER_ON !== 'undefined' && COVER_ON, cy = () => CV() ? 345 : 0;   // на обложке календари и камень ниже плашки города
  EV.hk_rome = 1.0; EV.hk_fly = WT('h1', 'проверил'); EV.hk_yer = WT('h1', 'есть'); EV.hk_check = WT('h1', 'чек,'); EV.hk_stone = WT('h1', 'высеченный');
  EV.hk_dive = LS('h2') + 0.1; EV.hk_watch = LS('h2') + 0.25;
  const KEYS = [[G1, 12.49, 41.89, 62, 0.1, 0], [EV.hk_fly + 0.05, 13.2, 41.8, 70, 0.14, 0], [EV.hk_yer + 0.35, 44.5, 40.1, 240, 0.38, -0.05],
    [EV.hk_check, 44.52, 40.12, 280, 0.4, -0.05], [EV.hk_dive, 44.53, 40.13, 330, 0.42, -0.04], [S1.hook, 44.535, 40.142, 1500, 0.56, 0.06]];
  const sK = t => clamp((t - EV.hk_check + 0.05) / 0.35) * clamp((EV.hk_dive - t) / 0.3);

  function colosseum() { ell(0, -6, 120, 26, { wash: '#c8b088', washA: 1, w: 2, col: L });
    poly([[-120, 0], [-120, -150], [60, -170], [120, -120], [120, 0]], { wash: '#e8d4a8', washA: 1, w: 2.2, col: L });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) { const x = -108 + i * 32, y = -18 - r * 46; if (x > 40 && r === 2) continue; poly([[x, y], [x, y - 26], [x + 10, y - 36], [x + 20, y - 26], [x + 20, y]], { wash: '#5a4430', washA: 1, w: 1.1, col: L }); } }
  function ship(t) { blob([[-60, -10], [60, -10], [44, 14], [-44, 14]], { wash: '#a8743a', washA: 1, w: 1.6, col: L }); pencil([[0, -10], [0, -110]], { w: 3, col: L, pass2: false });
    shape([[4, -104], [56 + Math.sin(t * 3) * 4, -40], [4, -20]], { wash: '#f6ecd6', washA: 1, w: 1.6, col: L }); rect(8, -70, 40, 10, { wash: YC.pom, washA: 1, line: false }); }
  const urartian = (x, t, sd, o = {}) => human(x, 0, 1, t, Object.assign({ body: '#8e3a24', skin: '#d8a070', hat: 'helmet', legs: '#5a2a14', boots: '#3a1a0a', armR: 'hold', prop: 'spear', seed: sd, face: 'calm' }, o));

  function mapWorld(t) {
    const main = () => {
      const V = yerMap(t, MAPFLY.fly(t, KEYS), { fills: { ARM: [YC.apricot, clamp((t - EV.hk_yer) / 0.8), YER_LL] } });
      MAPFLY.stand(V, 12.62, 41.95, popK(t, G1 + 0.05, 0.4), 0.55, colosseum, { sw: 120 });
      MAPFLY.stand(V, 12.1, 41.55, popK(t, G1 + 0.15, 0.4), 0.22, () => human(0, 0, 1, t, { body: '#b8281e', skin: '#e2b48e', hat: 'helmet', legs: '#6a4a3a', armR: 'hold', prop: 'spear', seed: 4801, face: 'calm' }));
      MAPFLY.stand(V, 13.1, 42.25, popK(t, G1 + 0.25, 0.4), 0.2, () => human(0, 0, 1, t, { body: '#f2ece0', skin: '#e2b48e', hat: 'laurel', legs: '#d8d0c0', long: 1, armR: 'point', seed: 4802, face: 'smile' }));
      MAPFLY.pin(V, ...ROME_LL, 'РИМ', popK(t, G1 + 0.08), { left: true });
      const shipK = clamp((t - EV.hk_fly) / 1.3), sl = lerp(15, 36, shipK), sb = lerp(37.5, 35.2, shipK);
      MAPFLY.stand(V, sl, sb, popK(t, EV.hk_fly + 0.1, 0.4), 0.5, () => ship(t), { sw: 70 });
      MAPFLY.route(V, [ROME_LL, YER_LL], (t - EV.hk_fly) / 1.1, { bend: -0.22 });
      const zs = Math.pow(V.z / 240, 0.95);
      MAPFLY.stand(V, ...EREB_LL, popK(t, EV.hk_yer + 0.1, 0.45), 0.1 * zs, () => urartuFort(0, 0, 1, t, { half: 520 }), { sw: 700 });
      MAPFLY.stand(V, 44.4, 40.05, popK(t, EV.hk_yer + 0.2, 0.4), 0.16 * zs, () => { for (let q = 0; q < 3; q++) urartian(-90 + q * 90, t, 4803 + q, { flip: q === 2 ? -1 : 1 }); }, { sw: 170 });
      MAPFLY.stand(V, 44.66, 40.07, popK(t, EV.hk_yer + 0.3, 0.4), 0.17 * zs, () => { human(0, 0, 1, t, { body: '#c8a040', skin: '#d8a070', hat: 'crown', legs: '#8e3a24', long: 1, armR: 'point', seed: 4806, face: 'smile', beard: 1 }); human(110, 0, 0.9, t, { body: '#7a5a3a', skin: '#d8a070', hat: 'cap', legs: '#5a3a24', armR: 'hold', prop: 'stick', seed: 4807, face: 'calm' }); }, { sw: 120 });
      MAPFLY.pin(V, ...YER_LL, 'ЕРЕВАН', popK(t, EV.hk_yer), { col: YC.apricot });
      if (t > G1 && t < EV.hk_fly + 0.35) MAPFLY.calendar(800, 1150, '753', popK(t, EV.hk_rome) * clamp((EV.hk_fly + 0.35 - t) * 4), undefined, 1, { sub: 'ДО Н. Э. · РИМ' });
      MAPFLY.weather(t, 'clouds', 0.7 * clamp((t - EV.hk_fly - 0.2) / 0.3) * clamp((EV.hk_yer + 0.4 - t) / 0.4), 3);
      return V;
    };
    const ks = sK(t);
    MAPFLY.split(ks, () => { if (ks <= 0) return main();
      const V = yerMap(t, { lon: 12.49, lat: 41.89, z: 260, tilt: 0.4, rot: 0 }, { cx: 270 });
      MAPFLY.stand(V, 12.56, 41.93, 1, 1.0, colosseum, { sw: 120 }); MAPFLY.pin(V, 12.49, 41.89, 'РИМ', 1, { left: true });
      MAPFLY.stand(V, 12.12, 41.6, 1, 0.24, () => { for (let q = 0; q < 3; q++) human(q * 95, 0, 1, t, { body: ['#f2ece0', '#b8281e', '#6a2a6a'][q], skin: '#e2b48e', hat: ['laurel', 'helmet', 'scarf'][q], legs: '#6a4a3a', long: q !== 1 ? 1 : 0, armR: q === 1 ? 'hold' : 'wave', prop: q === 1 ? 'spear' : undefined, seed: 4820 + q, face: 'smile' }); }, { sw: 260 });
      MAPFLY.calendar(270, 745 + cy(), '753', 1, undefined, 1, { sub: 'ДО Н. Э. · РИМ' }); },
    () => { const V = yerMap(t, { lon: 44.53, lat: 40.14, z: 260, tilt: 0.4, rot: 0 }, { cx: 810, fills: { ARM: [YC.apricot, 1, YER_LL] } });
      MAPFLY.stand(V, ...EREB_LL, 1, 0.22, () => urartuFort(0, 0, 1, t, { half: 520 }), { sw: 700 });
      MAPFLY.stand(V, 44.22, 39.98, 1, 0.2, () => { for (let q = 0; q < 4; q++) human(q * 85, 0, 1, t, { body: ['#8e3a24', '#c8a040', '#7a5a3a', '#8e3a24'][q], skin: '#d8a070', hat: ['helmet', 'crown', 'cap', 'helmet'][q], legs: '#5a2a14', long: q === 1 ? 1 : 0, beard: q === 1 ? 1 : 0, armR: q === 2 ? 'up' : 'hold', prop: q === 1 ? 'scroll' : q === 2 ? 'axe' : 'spear', seed: 4830 + q, face: q === 1 ? 'smile' : 'calm', flip: q > 1 ? -1 : 1 }); }, { sw: 300 });
      MAPFLY.pin(V, ...EREB_LL, 'ЭРЕБУНИ', 1, { col: YC.apricot, left: true });
      const spin = t < EV.hk_stone ? String(Math.floor(hsh(FRAME, 5) % 900) + 100) : '???';
      MAPFLY.calendar(830, 1200 + (CV() ? 170 : 0), spin, popK(t, EV.hk_check + 0.1), undefined, 1, { sub: 'ДО Н. Э. · ЕРЕВАН' });
      stoneCheck(t, EV.hk_stone, 800, 735 + cy(), [['ВЫСЕЧЕН', YC.ink, 42], ['В КАМНЕ', YC.pomD, 42]], { seed: 4808 }); }, { seed: 7 });
    if (ks <= 0 && t > EV.hk_dive) main();
  }

  WORLD.hook = (t, u, cat) => {
    if (t < G1) { lay(1, () => GLOBE.intro(t, { lon: ROME_LL[0], lat: ROME_LL[1], label: 'РИМ', t1: G1, fromLon: -20, fromLat: 30, Rend: 9000 })); return; }
    lay(1, () => scr(() => { mapWorld(t); lightPool(330, 760, 760, 560, 'rgba(255,214,150,0.32)', 0.8); moodDark(420, 900, 640, 1300, '#1a0e08', 0.42); MAPFLY.paper(0.8); }));
    lay(1.6, () => motes(26, [0, 300, 1080, 1700], '#ffe6b8', t, 4810, { sp: 8, vx: 6, sz: 3, a: 0.45, wob: 20, add: true }));
    lay(2.2, () => scr(() => glow(60, 120, 420, 'rgba(255,214,150,0.9)', 0.35)));
    lay(1, () => { castShadow(210, 1700, 120, 300, 0.9, 0.3, '#2a140a'); cat(); });
    lay(0.72, () => yerDesk(t));
    scr(() => GLOBE.burst(t, G1));
  };
  DIR.hook = {
    outfit: 'hoodieYER', light: { side: -1, rim: '#ffc890' }, grade: ['#5a3a1a', 0.06],
    act: () => [[0, 'shock'], [G1, 'talk'], [EV.hk_fly, 'smug'], [EV.hk_check, 'grin'], [EV.hk_stone, 'awe'], [LS('h2'), 'wink']],
    pose: (t, u, b) => { const w = clamp((t - EV.hk_fly) / 0.9), watch = t > EV.hk_watch;
      return Object.assign(b, { x: lerp(160, 230, sm(w)), y: 1700, s: 0.9, walk: w > 0 && w < 1 ? t * 9 : 0, look: t < EV.hk_check ? [0.6, -0.6] : [0.3, -0.2],
        point: t > G1 + 0.1 && t < EV.hk_check && !watch, hand: watch ? [120, -330] : t > EV.hk_check ? [150, -280] : [210, -420], watchInHand: watch, glow: watch ? clamp((t - EV.hk_watch) / 0.6) : 0 }); },
    cam: () => [[0, 540, 960, 0], [S1.hook, 540, 960, 0]]
  };
  TRANS_IN.tunnel = { a: 0.06, b: 0.22, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(B, 0, 0); drawBuf(A, 1 + e * 0.9, 540, 900, 1 - e, null, 0, 0, -e * 0.5);
    const r = rng(4811); for (let i = 0; i < 9; i++) { const a0 = r() * 6.283, d = 80 + e * 900; pencil([[540, 900], [540 + Math.cos(a0) * d * 0.5 + (r() - 0.5) * 60, 900 + Math.sin(a0) * d * 0.5], [540 + Math.cos(a0) * d, 900 + Math.sin(a0) * d]], { w: 6, col: '#1a0a04', a: 1 - e, pass2: false }); } }); } };
})();
