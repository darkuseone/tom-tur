/* 044 — сцена `fire` (s1, 1700-е): «Тут горит сама земля: газ выходит из камней. Поэтому огню здесь молились веками.»
   Сумерки над Апшероном. Главный свет — газовое пламя, которое бьёт из трещин скального гребня на переднем плане. За ним — храм огня
   Атешгях: пятиугольный двор-караван-сарай с кельями, в центре алтарь-павильон с четырьмя горящими трубами и куполом; паломники
   молятся у огня, караван верблюдов отдыхает, вдали Каспий и плоские крыши деревни. На «горит» гребень вспыхивает, на «камней» Том
   поднимает камень — из-под него бьёт струя пламени, Том отдёргивает лапу; на «молились» паломники поднимают руки, на «веками»
   пламя на алтаре разгорается. Переход — земля трескается, из трещин бьёт свет огня. */
(() => {
  const L = BKC.ink, GR = 1560;
  EV.fr_burn = wtk('s1', 'горит'); EV.fr_gas = wtk('s1', 'газ'); EV.fr_stone = wtk('s1', 'камней.'); EV.fr_pray = wtk('s1', 'молились'); EV.fr_age = wtk('s1', 'веками.');
  KEYW.push('земля:', 'камней.', 'молились');
  const flare = t => 0.7 + 0.5 * sm(clamp((t - EV.fr_burn) / 0.3)), jet = t => t > EV.fr_stone ? sm(clamp((t - EV.fr_stone) / 0.2)) : 0;

  function sky(t) { vgrad(-300, 1400, ['#141032', '#3a2450', '#a8503a', '#e88a4a'], 1);
    const r = rng(44400); for (let i = 0; i < 50; i++) { ctx.fillStyle = `rgba(255,245,220,${0.25 + r() * 0.5})`; ctx.fillRect(-200 + r() * 1500, -300 + r() * 600, 3, 3); }
    for (let q = 0; q < 6; q++) { const x = ((q * 300 + t * 6) % 1800) - 400, y = 380 + q * 70; blob([[x, y], [x + 160, y - 30], [x + 340, y - 10], [x + 380, y + 24], [x + 60, y + 30]], { wash: q % 2 ? '#6a3a4a' : '#8a4a4a', washA: 0.75, line: false }); pencil([[x + 40, y + 26], [x + 340, y + 20]], { w: 3, col: '#ffb070', a: 0.5, pass2: false }); } }
  function far(t) {                                                          // равнина Апшерона, полоска Каспия, деревня с плоскими крышами, караван вдали
    vgrad(1180, 1260, ['#2a8a8a', '#1a5a62'], 1); for (let q = 0; q < 10; q++) pencil([[q * 160 - 200, 1200 + (q % 3) * 14], [q * 160 - 120, 1198 + (q % 3) * 14]], { w: 3, col: BKC.seaL, a: 0.5, pass2: false });
    blob([[-400, 1270], [-100, 1230], [300, 1250], [700, 1225], [1100, 1245], [1500, 1230], [1600, 1500], [-400, 1500]], { wash: '#7a5a46', washA: 1, w: 2, col: L });
    for (let q = 0; q < 9; q++) { const x = 700 + q * 70, h = 36 + (q % 3) * 14; rect(x, 1250 - h, 60, h, { wash: '#a07856', washA: 1, w: 1.6, col: L }); rect(x + 20, 1250 - h + 10, 12, 14, { wash: q % 2 ? '#ffc070' : '#3a2418', washA: 1, w: 1, col: L }); }
    pencil([[1080, 1215], [1080, 1150]], { w: 10, col: '#8a6a4a', pass2: false }); ell(1080, 1146, 10, 8, { wash: '#8a6a4a', washA: 1, w: 1.2, col: L });
    for (let q = 0; q < 5; q++) { const x = ((q * 90 + t * 10) % 700) - 200; push(x, 1262, 0.22); camelBK(0, 0, 1, t + q, { walk: 1, col: '#3a2418', load: q % 2 === 0 }); pop(); } }
  function altar(x, y, s, t, k) {                                            // центральный павильон Атешгяха: арки, купол, 4 горящие трубы
    push(x, y, s); const b = rect(-150, -220, 300, 220, { wash: '#c8a470', washA: 1, w: 2.4, col: L }); shadeG(b.path, -150, 0, 150, 0, '#3a2008', 0.4);
    for (const dx of [-90, 0, 90]) { shape([[dx - 34, 0], [dx - 34, -120], [dx, -158], [dx + 34, -120], [dx + 34, 0]], { wash: '#2a1408', washA: 1, w: 1.8, col: L }); }
    blob([[-110, -220], [-90, -300], [0, -340], [90, -300], [110, -220]], { wash: '#b8946a', washA: 1, w: 2.2, col: L }); pencil([[0, -340], [0, -380]], { w: 5, col: L, pass2: false });
    for (const dx of [-140, 140]) { rect(dx - 14, -300, 28, 80, { wash: '#a8845a', washA: 1, w: 1.8, col: L }); gasFlame(dx, -300, 0.36 * k, t, 44410 + dx); }
    gasFlame(0, -380, 0.5 * k, t, 44415); glow(0, -60, 180, 'rgba(255,150,60,1)', 0.25 * k); gasFlame(0, -10, 0.7 * k, t, 44418); pop(); }
  function temple(t) {                                                       // пятиугольный двор: стены с кельями-арками, ворота, паломники
    const k = 0.8 + 0.4 * sm(clamp((t - EV.fr_age) / 0.4));
    const wl = shape([[60, 1420], [180, 1180], [560, 1120], [940, 1180], [1060, 1420]], { wash: '#b89464', washA: 1, w: 2.6, col: L }); shadeG(wl.path, 60, 1150, 60, 1420, '#3a2008', 0.45);
    for (let q = 0; q < 11; q++) { const x = 120 + q * 84, y = 1300 + Math.abs(q - 5) * 12; shape([[x - 24, y + 70], [x - 24, y + 10], [x, y - 14], [x + 24, y + 10], [x + 24, y + 70]], { wash: '#3a2010', washA: 1, w: 1.6, col: L }); }
    for (let q = 0; q < 20; q++) rect(80 + q * 50, 1150 + Math.abs(q - 9.5) * 6, 26, 20, { wash: '#c8a474', washA: 1, w: 1.2, col: L });
    shape([[470, 1420], [470, 1260], [560, 1190], [650, 1260], [650, 1420]], { wash: '#7a5a38', washA: 1, w: 2.2, col: L }); shape([[500, 1420], [500, 1280], [560, 1236], [620, 1280], [620, 1420]], { wash: '#ff9a4a', washA: 0.85, w: 1.6, col: L });
    altar(560, 1330, 0.62, t, k);
    const up = t > EV.fr_pray; [[340, '#e8d8b0', 'turban', '#e8a03a'], [430, '#d86a2a', 'turban', '#f0e0b0'], [700, '#e8e0c8', 'turban', '#c83a2a'], [790, '#c8783a', undefined, undefined]].forEach(([x, c, h, hc], i) =>
      human(x, 1430, 0.5, t, { body: c, hair: '#1a1410', beard: i % 2 ? 1 : 0, skin: '#b07a4e', legs: '#e8d8b0', long: 1, hat: h, hatCol: hc, armR: up ? 'up' : 'hold', armL: up ? 'up' : undefined, seed: 44420 + i, face: up ? 'happy' : 'calm', flip: x > 560 ? -1 : 1 }));
    lightPool(560, 1430, 360, 50, '#ffa050', 0.25); }
  function camp(t) {                                                         // караван у храма: верблюды с тюками, купец, шатёр, котёл на огне, собака
    camelBK(880, 1520, 0.5, t, {}); camelBK(1060, 1540, 0.46, t, { flip: -1, col: '#a87a46' });
    blob([[-60, 1530], [-20, 1430], [60, 1400], [140, 1430], [170, 1530]], { wash: '#8a3a2a', washA: 1, w: 2, col: L }); shape([[40, 1530], [60, 1440], [80, 1530]], { wash: '#2a1408', washA: 1, w: 1.4, col: L });
    for (let q = 0; q < 3; q++) { push(150 + q * 40, 1540 - q * 18, 1, 0); ell(0, 0, 34, 16, { wash: [BKC.red, '#3a5a8a', '#c8a04a'][q], washA: 1, w: 1.6, col: L }); pop(); }
    human(1000, 1545, 0.56, t, { body: '#3a5a7a', hair: '#1a1410', beard: 1, legs: '#4a3a2a', long: 1, hat: 'turban', hatCol: '#f0e8d0', armR: 'point', prop: 'stick', seed: 44430, face: 'calm', flip: -1 });
    human(250, 1550, 0.54, t, { body: '#6a4a2a', hair: '#2a1a10', legs: '#3a3028', hat: 'fur', hatCol: '#3a2a1a', armR: 'hold', seed: 44431, face: 'happy' });
    pencil([[700, 1560], [730, 1500], [760, 1560]], { w: 4, col: L, pass2: false }); ell(730, 1520, 26, 18, { wash: '#2a2420', washA: 1, w: 1.6, col: L }); gasFlame(730, 1560, 0.18, t, 44433);
    push(800, 1575, 0.5); blob([[-60, 0], [-50, -40], [20, -46], [60, -30], [70, 0]], { wash: '#8a6a4a', washA: 1, w: 2, col: L }); ell(70, -46, 18, 14, { wash: '#8a6a4a', washA: 1, w: 1.6, col: L }); pop(); }
  function seam(t) {                                                         // скальный гребень: трещины, языки газового пламени — главный свет сцены
    const g = shape([[-400, 1700], [-200, 1610], [100, 1580], [520, 1600], [900, 1570], [1300, 1600], [1600, 1680], [1600, 2200], [-400, 2200]], { wash: '#5a3a2a', washA: 1, w: 2.4, col: L });
    shadeG(g.path, 0, 1580, 0, 2100, '#120804', 0.55); hatch(g.path, g.bb, { gap: 16, ang: 0.3, col: '#2a140a', a: 0.3, w: 1.4 });
    for (let q = 0; q < 14; q++) { const r = rng(44440 + q); pencil([[r() * 1400 - 200, 1640 + r() * 300], [r() * 1400 - 200, 1660 + r() * 300]], { w: 2, col: '#1a0a04', a: 0.6, pass2: false }); ell(r() * 1500 - 250, 1700 + r() * 300, 20 + r() * 30, 10 + r() * 10, { wash: '#7a5a44', washA: 1, w: 1.4, col: L }); }
    const f = flare(t); glow(620, 1620, 300, 'rgba(255,140,50,1)', 0.22 * f / 1.2); burningSeam(600, 1300, 1612, t, 44450, 0.48 * f, 1); gasFlame(560, 1640, 0.7 * f, t, 44458);
    lightPool(800, 1620, 700, 80, '#ff9a4a', 0.35); rays(800, 1560, -1.57, 0.9, 900, '#ffb060', 0.12, 9, t); }
  function stone(t) { const X = 540; const j = jet(t), lift = t > EV.fr_stone - 0.2 ? sm(clamp((t - EV.fr_stone + 0.2) / 0.25)) : 0;
    if (j > 0) { gasFlame(X, 1720, 0.9 * j, t, 44460); ell(X, 1722, 40, 12, { wash: '#1a0a04', washA: 1, line: false }); glow(X, 1560, 160, 'rgba(255,190,90,1)', 0.25 * j); }
    if (t < EV.fr_stone + 0.3) { push(X - lift * 80, 1720 - lift * 110, 1, -lift * 0.6); blob([[-50, 0], [-40, -40], [10, -54], [52, -30], [50, 0]], { wash: '#8a6a52', washA: 1, w: 2, col: L }); pop(); }
    else { push(440, 1790, 1, 0.8); blob([[-50, 0], [-40, -40], [10, -54], [52, -30], [50, 0]], { wash: '#8a6a52', washA: 1, w: 2, col: L }); pop(); } }
  function front(t) {                                                       // передний план: лежащий верблюд с тюками справа, медный поднос с кувшинами и светильником слева
    push(0, 320, 1);
    push(1120, 1960, 1.7, 0, -1); camelBK(0, 0, 1, t, { col: '#8a5a32', load: true }); pop();
    push(170, 1880, 1.5); ell(0, 0, 130, 34, { wash: '#b8862e', washA: 1, w: 2.2, col: L }); ell(0, -4, 104, 24, { wash: '#d8a848', washA: 1, w: 1.4, col: L });
    for (const [dx, h, c] of [[-60, 90, '#8a4a22'], [0, 120, '#b86a2e'], [56, 80, '#6a3a1a']]) { blob([[dx - 22, -10], [dx - 30, -h * 0.6], [dx - 10, -h], [dx + 10, -h], [dx + 30, -h * 0.6], [dx + 22, -10]], { wash: c, washA: 1, w: 2, col: L }); pencil([[dx - 18, -h * 0.55], [dx + 18, -h * 0.55]], { w: 3, col: '#f0c060', pass2: false }); }
    ell(100, -16, 26, 10, { wash: '#c89040', washA: 1, w: 1.6, col: L }); gasFlame(118, -22, 0.12, t, 44490); pop();
    blob([[-400, 2000], [-320, 1720], [-200, 1680], [-80, 1820], [-60, 2000]], { wash: '#1a0e08', washA: 1, w: 2, col: L });
    blob([[1200, 2000], [1240, 1760], [1360, 1700], [1500, 1780], [1500, 2000]], { wash: '#1a0e08', washA: 1, w: 2, col: L });
    for (let q = 0; q < 8; q++) pencil([[-150 + q * 18, 1760], [-160 + q * 22, 1640 - (q % 3) * 30]], { w: 3, col: '#3a2a14', pass2: false });
    for (let q = 0; q < 6; q++) pencil([[1260 + q * 20, 1750], [1250 + q * 24, 1630 - (q % 2) * 40]], { w: 3, col: '#3a2a14', pass2: false }); pop(); }

  WORLD.fire = (t, u, cat) => {
    lay(40, () => sky(t)); lay(18, () => far(t)); lay(8, () => temple(t)); lay(4, () => camp(t)); lay(1.6, () => seam(t)); lay(1, () => { stone(t); cat(); castShadow(330, 1760, 110, 260, -2.2, 0.35, '#0a0402'); }); lay(0.6, () => front(t));
    lay(2.4, () => motes(40, [300, 1000, 1200, 1700], '#ffc070', t, 44470, { sp: -40, vx: 6, sz: 4, a: 0.7, wob: 14 }));
    scr(() => moodDark(700, 1500, 600, 1300, '#0a0410', 0.4)); depthFog('#3a2040', 0.05);
  };
  DIR.fire = {
    outfit: 'shapan', light: { side: 1, rim: '#ffa040' }, grade: ['#3a1a20', 0.06],
    hud: t => { bkPlate(t, EV.fr_burn + 0.1, 640, 900, 0.8, 'АТЕШГЯХ · ХРАМ ОГНЯ', 'ГАЗ ГОРИТ ПРЯМО ИЗ ЗЕМЛИ'); },
    act: () => [[S0.fire, 'awe'], [EV.fr_burn, 'shock'], [EV.fr_gas, 'talk'], [EV.fr_stone, 'shock'], [EV.fr_stone + 0.4, 'grin'], [EV.fr_pray, 'awe'], [EV.fr_age, 'proud']],
    pose: (t, u, b) => { const w = sm(clamp((u - 0.1) / 0.6)), grab = t > EV.fr_stone - 0.25 && t < EV.fr_stone + 0.1, burn = t > EV.fr_stone + 0.1 && t < EV.fr_stone + 0.6;
      return Object.assign(b, { x: lerp(180, 320, w), y: 1760, s: 0.92, walk: w > 0 && w < 1 ? t * 9 : 0, look: t > EV.fr_pray ? [0.6, -0.5] : [0.8, 0.2],
        hand: grab ? [190, -110] : burn ? [60, -520] : t > EV.fr_age ? [170, -420] : [150, -300], handF: burn ? [-60, -500] : undefined,
        squash: burn && t < EV.fr_stone + 0.25 ? 0.06 : 0, tailUp: burn, bend: grab ? 0.25 : 0 }); },
    cam: () => [[S0.fire, 640, 1180, -0.08], [EV.fr_burn, 640, 1160, -0.02], [EV.fr_gas, 560, 1260, 0.1], [EV.fr_stone + 0.2, 520, 1300, 0.16], [EV.fr_pray, 620, 1180, 0.12], [S1.fire, 580, 1170, 0.16]]
  };
  TRANS_IN.fire = { a: 0.0, b: 0.4, fx(k, t, A, B) { const e = sm(k);            // земля трескается — из трещин бьёт огонь, сквозь них открывается эпоха
    scr(() => { ctx.drawImage(A, 0, 0); ctx.save(); ctx.beginPath();
      for (let q = 0; q < 6; q++) { const r = rng(44480 + q), x0 = r() * W, P = []; for (let i = 0; i <= 10; i++) P.push([x0 + (r() - 0.5) * 260, i * H / 10]); const wd = e * (60 + r() * 260);
        P.forEach(([x, y], i) => i ? ctx.lineTo(x - wd, y) : ctx.moveTo(x - wd, y)); for (let i = P.length - 1; i >= 0; i--) ctx.lineTo(P[i][0] + wd, P[i][1]); ctx.closePath(); }
      ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
      ctx.save(); ctx.globalAlpha = (1 - e) * 0.6; ctx.fillStyle = '#ff8a2a'; ctx.globalCompositeOperation = 'lighter'; ctx.fillRect(0, 0, W, H); ctx.restore(); if (e > 0.85) { ctx.save(); ctx.globalAlpha = (e - 0.85) / 0.15; ctx.drawImage(B, 0, 0); ctx.restore(); } }); } };
})();
