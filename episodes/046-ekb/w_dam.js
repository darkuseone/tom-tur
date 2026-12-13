/* 046 — сцена `dam` (1723). Холодное утро конца осени на Исети, первый снег; низкое солнце слева — главный свет, контровой на брёвнах.
   Бревенчатая плотина-сруб поперёк реки ещё в лесах: сваебойная «баба» на треноге, мужики тянут верёвки, двое несут бревно, лошадь с телегой земли.
   Слева острог-частокол с башней и деревянной церковью, справа молотовая фабрика с водяным колесом, кузнечный молот, дым.
   На «плотины» — камера к плотине. На «1723» — плашка «1723 · ПЛОТИНА НА ИСЕТИ / ТАТИЩЕВ · ДЕ ГЕННИН». На «перекрывают» Том тянет рычаг —
   деревянные затворы падают, вода перестаёт литься, пруд поднимается по рейке, колесо раскручивается, молот бьёт — искры.
   На «Исеть» — плашка «18.11.1723 · ПЕРВОЕ ЖЕЛЕЗО». */
(() => {
  const L = EKC.ink;
  EV.dm_dam = wtk('s2', 'плотины:'); EV.dm_1723 = wtk('s2', 'тысяча'); EV.dm_block = wtk('s2', 'перекрывают'); EV.dm_iset = wtk('s2', 'Исеть.');
  EV.dm_iron = EV.dm_block + 0.55; SHAKES.push([EV.dm_block + 0.25, 0.18, 5]);
  const gate = t => sm(clamp((t - EV.dm_block - 0.05) / 0.25)), rise = t => sm(clamp((t - EV.dm_block - 0.2) / 1.2)), spin = t => 0.6 + 2.4 * rise(t);
  const hammer = t => { if (t < EV.dm_iron) return 0; const ph = ((t - EV.dm_iron) * 2.4) % 1; return ph < 0.15 ? 1 - ph / 0.15 : 0; };
  const angle = t => { const t0 = S0.dam, a = 0.6 * (t - t0); return t < EV.dm_block ? a : a + 2.4 * (t - EV.dm_block) - 1.2 * 1.2 * (1 - rise(t)); };

  function sky(t) { vgrad(-300, 1100, ['#5a7aa8', '#8aa8c8', '#d8d0c0', '#f0c890'], 1); glow(80, 700, 300, '#fff0c8', 0.45); ell(80, 700, 60, 60, { wash: '#fff6e0', washA: 1, line: false });
    for (let q = 0; q < 5; q++) { const r = rng(47200 + q), x = ((r() * 1300 + t * 10) % 1500) - 200; blob([[x, 260 + q * 90], [x + 180, 236 + q * 90], [x + 420, 256 + q * 90], [x + 330, 286 + q * 90], [x + 60, 290 + q * 90]], { wash: '#f2ece8', washA: 0.55, line: false }); } }
  function far(t) { hills(930, 120, '#6a7a8a', 11, 1); for (let q = 0; q < 30; q++) { const r = rng(47220 + q); spruceEK(q * 42 - 60 + r() * 14, 960, 90 + r() * 90, 47220 + q, { col: '#3a5a5a', colD: '#2a4a4a', line: false, snow: true }); }
    for (const x of [200, 880]) for (let q = 0; q < 6; q++) { const ph = (t * 0.25 + q / 6) % 1; blob([[x - 30 - ph * 60, 900 - ph * 320], [x + ph * 40, 880 - ph * 340], [x + 30 + ph * 70, 904 - ph * 320]], { wash: '#c8c0b8', washA: 0.4 * (1 - ph), line: false }); }
    haze('#d8e0e8', 0.12); }
  function pond(t) { const lv = rise(t); rect(-200, 980 - lv * 50, 1480, 200 + lv * 50, { wash: '#5a7a8a', washA: 1, w: 2, col: L });
    for (let q = 0; q < 12; q++) { const r = rng(47260 + q); pencil([[r() * 1200 - 60, 990 - lv * 50 + r() * 120], [r() * 1200 + 40, 991 - lv * 50 + r() * 120]], { w: 2, col: '#c8e0e8', a: 0.5, pass2: false }); }
    for (let q = 0; q < 4; q++) { const x = 200 + q * 260 + Math.sin(t * 0.5 + q) * 20; push(x, 1010 - lv * 50, 0.4); pencil([[-60, 0], [60, 0]], { w: 12, col: '#6a4a2a', pass2: false }); pop(); } }
  function fort(t) {                                                       // острог: частокол, угловая башня, церковь, избы, дым из труб
    for (let x = -100; x < 520; x += 22) shape([[x, 1150], [x, 1010 + (x % 44 ? 6 : 0)], [x + 11, 994], [x + 22, 1010], [x + 22, 1150]], { wash: x % 44 ? '#7a5a3a' : '#6a4a2e', washA: 1, w: 1.4, col: L });
    push(470, 1150, 0.9); rect(-50, -230, 100, 230, { wash: EKC.wood, washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) pencil([[-50, -q * 28], [50, -q * 28]], { w: 1.6, col: EKC.woodD, pass2: false }); shape([[-66, -230], [0, -330], [66, -230]], { wash: '#5a3a24', washA: 1, w: 2, col: L }); rect(-14, -190, 28, 30, { wash: '#1a1008', washA: 1, w: 1.4, col: L });
    blob([[-66, -230], [0, -334], [66, -230], [40, -236], [0, -300], [-40, -236]], { wash: EKC.snow, washA: 0.9, line: false }); pop();
    push(210, 1010, 0.75); rect(-60, -140, 120, 140, { wash: '#8a6a44', washA: 1, w: 2, col: L }); shape([[-70, -140], [0, -200], [70, -140]], { wash: '#5a3a24', washA: 1, w: 2, col: L }); rect(-16, -260, 32, 60, { wash: '#8a6a44', washA: 1, w: 1.6, col: L });
    blob([[-24, -260], [0, -310], [24, -260]], { wash: '#4a6a8a', washA: 1, w: 1.6, col: L }); pencil([[0, -310], [0, -350]], { w: 3, col: EKC.gold, pass2: false }); pencil([[-12, -336], [12, -336]], { w: 3, col: EKC.gold, pass2: false }); pop();
    for (const x of [40, 340]) { rect(x - 50, 950, 100, 60, { wash: '#7a5434', washA: 1, w: 1.6, col: L }); shape([[x - 60, 950], [x, 910], [x + 60, 950]], { wash: '#5a3a24', washA: 1, w: 1.6, col: L }); rect(x - 10, 966, 20, 18, { wash: '#ffcf80', washA: 1, w: 1, col: L });
      for (let q = 0; q < 4; q++) { const ph = (t * 0.5 + q / 4) % 1; ell(x + 30 + ph * 20, 900 - ph * 120, 10 + ph * 20, 8 + ph * 14, { wash: '#d8d0c8', washA: 0.5 * (1 - ph), line: false }); } } }
  function damBuild(t) {                                                    // плотина-сруб в лесах, рейка уровня, сваебойная треножная «баба»
    const g = gate(t), fl = 1 - g;
    plotinka(560, 1300, 0.95, t, { era: 1723, wheel: false, flow: [fl, fl, 1], gates: [g, g, 0] });
    for (const x of [80, 1040]) { pencil([[x, 1300], [x, 900]], { w: 6, col: '#8a6a44', pass2: false }); pencil([[x - 40, 1000], [x + 40, 1000]], { w: 5, col: '#8a6a44', pass2: false }); pencil([[x - 40, 940], [x + 40, 940]], { w: 5, col: '#8a6a44', pass2: false }); }
    push(820, 1080, 1); rect(-14, -180, 28, 180, { wash: '#f2ece0', washA: 1, w: 2, col: L }); for (let q = 0; q < 9; q++) { pencil([[-14, -q * 20], [q % 2 ? 0 : 6, -q * 20]], { w: 3, col: L, pass2: false }); } txt('ВОДА', 0, -196, 20, { col: EKC.paper, font: 'Osw' });
    const lv = rise(t); rect(-14, -40 - lv * 110, 28, 40 + lv * 110, { wash: '#3a8ac0', washA: 0.75, line: false }); if (lv > 0.05) { poly([[18, -40 - lv * 110], [34, -50 - lv * 110], [34, -30 - lv * 110]], { wash: '#ff3a2a', washA: 1, line: false }); } pop();
    const py = 1010 + Math.abs(Math.sin(t * 2.4)) * -90; push(300, 1080, 0.9); pencil([[-80, 0], [0, -260], [80, 0]], { w: 7, col: '#6a4a2a', pass2: false }); pencil([[0, -260], [0, -40]], { w: 3, col: '#c8b088', pass2: false });
    rect(-30, py - 1080 - 30, 60, 60, { wash: '#5a3a1e', washA: 1, w: 2, col: L }); pop();
    for (let q = 0; q < 3; q++) { const pull = Math.sin(t * 2.4 + q * 0.2); human(200 + q * 50, 1150 + q * 4, 0.55, t, { body: ['#a8845a', '#7a6a5a', '#8a5a3a'][q], skin: '#e8b890', hat: ['cap', 'fur', 'scarf'][q], hatCol: '#5a4a3a', legs: '#4a4a52', armL: pull > 0 ? 'up' : 'hold', armR: pull > 0 ? 'up' : 'hold', seed: 4720 + q, beard: q === 1, flip: 1 }); } }
  function factory(t) {                                                     // молотовая фабрика: сруб, колесо от водослива, кричный молот, наковальня, искры
    push(900, 1300, 1); rect(-120, -300, 300, 300, { wash: '#7a5434', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 10; q++) pencil([[-120, -q * 30], [180, -q * 30]], { w: 1.6, col: EKC.woodD, pass2: false });
    shape([[-140, -300], [30, -400], [200, -300]], { wash: '#4a3020', washA: 1, w: 2.4, col: L }); blob([[-140, -300], [30, -404], [200, -300], [160, -306], [30, -380], [-100, -306]], { wash: EKC.snow, washA: 0.9, line: false });
    rect(100, -480, 40, 180, { wash: '#6a4a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 6; q++) { const ph = (t * 0.5 + q / 6) % 1; ell(120 + ph * 40, -490 - ph * 200, 16 + ph * 30, 12 + ph * 20, { wash: '#5a5450', washA: 0.6 * (1 - ph), line: false }); }
    rect(-60, -200, 120, 200, { wash: '#1a0e08', washA: 1, w: 2, col: L }); glow(0, -80, 160, '#ff8a3a', 0.35 + 0.3 * hammer(t)); pop();
    push(800, 1180, 1, angle(t)); ell(0, 0, 120, 120, { wash: 'rgba(0,0,0,0)', washA: 0, w: 7, col: EKC.woodD }); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.283; pencil([[0, 0], [Math.cos(a) * 120, Math.sin(a) * 120]], { w: 5, col: EKC.wood, pass2: false }); rect(Math.cos(a) * 120 - 16, Math.sin(a) * 120 - 9, 32, 18, { wash: EKC.woodL, washA: 1, w: 1.4, col: L, rot: a }); }
    ell(0, 0, 18, 18, { wash: EKC.iron, washA: 1, w: 2, col: L }); pop();
    for (let q = 0; q < 6; q++) { const r = rng(47300 + q), ph = (t * 2 + r()) % 1; ell(800 + (r() - 0.5) * 200, 1290 - ph * 60, 20 + ph * 20, 8 + ph * 6, { wash: '#e8f4ff', washA: 0.6 * (1 - ph), line: false }); }
    const hm = hammer(t); push(900, 1240, 1); rect(-40, -10, 80, 40, { wash: EKC.iron, washA: 1, w: 2, col: L }); push(-140, -60, 1, -0.4 + 0.4 * (1 - hm) * 0 + (hm > 0 ? 0 : -0.35)); pencil([[0, 0], [140, 40]], { w: 12, col: EKC.woodD, pass2: false }); rect(120, 20, 50, 50, { wash: EKC.iron, washA: 1, w: 2, col: L }); pop();
    rect(-24, -26, 48, 16, { wash: '#ffb040', washA: 1, w: 1.4, col: L }); glow(0, -20, 60, '#ffb040', 0.5);
    if (hm > 0.2) for (let q = 0; q < 16; q++) { const r = rng(hsh(Math.floor(t * 2.4), q)), a = -1.57 + (r() - 0.5) * 2.6, d = (1 - hm) * 160 + 20; pencil([[Math.cos(a) * d * 0.6, -20 + Math.sin(a) * d * 0.6], [Math.cos(a) * d, -20 + Math.sin(a) * d]], { w: 3, col: '#ffd060', pass2: false }); }
    pop();
    human(1000, 1300, 0.7, t, { body: '#4a3a30', skin: '#e0a880', hat: 'cap', hatCol: '#2a2a2a', legs: '#3a3a3a', armR: 'hold', armL: 'hold', prop: 'stick', seed: 4730, beard: true, flip: -1, face: 'calm' }); }
  function yard(t) {                                                        // стройплощадка: двое несут бревно, лошадь с телегой земли, Татищев и де Геннин с планом, солдат
    const bx = 540 + Math.sin(t * 0.6) * 20; for (const [dx, sd] of [[-90, 4740], [90, 4741]]) human(bx + dx, 1430, 0.7, t, { body: dx < 0 ? '#9a7a54' : '#7a6a5a', skin: '#e8b890', hat: dx < 0 ? 'fur' : 'cap', hatCol: '#4a3a2a', legs: '#4a4a52', armL: 'up', armR: 'up', seed: sd, flip: 1 });
    pencil([[bx - 170, 1430 - 330 * 0.7], [bx + 170, 1430 - 330 * 0.7]], { w: 22, col: '#8a6a44', pass2: false }); ell(bx + 170, 1430 - 231, 11, 11, { wash: '#c8a070', washA: 1, w: 1.4, col: L });
    const hx = 120 + ((t - S0.dam) * 40); push(hx, 1450, 0.7); blob([[-120, -170], [-60, -200], [80, -196], [120, -170], [110, -110], [-110, -110]], { wash: '#5a3a24', washA: 1, w: 2, col: L });
    for (const [lx, d] of [[-90, 0], [-60, 1], [70, 0.5], [100, 1.5]]) pencil([[lx, -120], [lx + Math.sin(t * 6 + d) * 8, 0]], { w: 10, col: '#4a3020', pass2: false });
    blob([[110, -200], [170, -250], [200, -230], [190, -190], [140, -160]], { wash: '#5a3a24', washA: 1, w: 2, col: L }); pencil([[150, -230], [120, -150]], { w: 6, col: '#2a1a10', pass2: false });
    rect(-360, -170, 210, 90, { wash: '#8a6a44', washA: 1, w: 2, col: L }); blob([[-360, -170], [-300, -210], [-200, -214], [-150, -170]], { wash: '#5a4a32', washA: 1, w: 1.6, col: L });
    for (const wx of [-330, -180]) { ell(wx, -60, 44, 44, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: EKC.woodD }); for (let q = 0; q < 6; q++) { const a = q / 6 * 3.14 + t * 3; pencil([[wx, -60], [wx + Math.cos(a) * 44, -60 + Math.sin(a) * 44]], { w: 3, col: EKC.woodD, pass2: false }); } } pop();
    human(150, 1470, 0.72, t, { body: '#2a5a3a', skin: '#f0c8a8', hat: 'tricorn', hatCol: '#1a1a1a', legs: '#b8302a', armR: 'point', seed: 4745, face: 'calm', flip: 1, long: 1 });
    human(240, 1475, 0.72, t, { body: '#3a2a4a', skin: '#f0c8a8', hat: 'tricorn', hatCol: '#1a1a1a', legs: '#2a2a2a', armL: 'hold', armR: 'hold', prop: 'scroll', seed: 4746, face: 'calm', flip: -1, long: 1 });
    human(1000, 1480, 0.72, t, { body: '#2a5a3a', skin: '#e8b890', hat: 'tricorn', hatCol: '#1a1a1a', legs: '#b8302a', armR: 'hold', prop: 'spear', seed: 4747, flip: -1, face: 'calm' }); }
  function ground(t) {                                                      // грязь со снегом, колеи, щепа, брёвна, тачка, кувалды, вёдра, лужи с ледком
    rect(-300, 1460, 1680, 700, { wash: '#6a5a48', washA: 1, line: false }); for (let q = 0; q < 30; q++) { const r = rng(47320 + q); ell(r() * 1300 - 100, 1500 + r() * 400, 30 + r() * 60, 8 + r() * 10, { wash: q % 3 ? '#e8ecf0' : '#4a3a2a', washA: 0.85, line: false }); }
    for (const y of [1560, 1600]) pencil([[-100, y], [1200, y + 40]], { w: 5, col: '#3a2a1a', a: 0.6, pass2: false });
    lightPool(380, 1700, 600, 160, 'rgba(255,220,160,0.35)', 0.6);
    for (const [x, y] of [[860, 1640], [700, 1880]]) { blob([[x - 70, y], [x - 30, y - 20], [x + 60, y - 16], [x + 80, y + 4], [x, y + 16]], { wash: '#a8c0d0', washA: 1, w: 1.6, col: L }); pencil([[x - 40, y - 4], [x + 30, y - 2]], { w: 2, col: '#ffffff', a: 0.8, pass2: false }); }
    for (let q = 0; q < 14; q++) { const r = rng(47360 + q); poly([[r() * 1200 - 60, 1680 + r() * 220], [r() * 1200 - 40, 1676 + r() * 220], [r() * 1200 - 50, 1690 + r() * 220]], { wash: '#d8b880', washA: 1, w: 1, col: L }); }
    push(960, 1760, 0.85); pencil([[-90, -30], [40, -40]], { w: 6, col: EKC.woodD, pass2: false }); shape([[-40, -30], [60, -70], [80, -20], [-30, 0]], { wash: EKC.wood, washA: 1, w: 2, col: L }); ell(80, -6, 22, 22, { wash: EKC.woodD, washA: 1, w: 2, col: L }); pop();
    for (const [x, r] of [[600, 0.4], [640, -0.2]]) { push(x, 1780, 0.9, r); pencil([[0, 0], [0, -110]], { w: 5, col: EKC.wood, pass2: false }); rect(-26, -130, 52, 26, { wash: EKC.iron, washA: 1, w: 1.6, col: L }); pop(); }
    for (const x of [760, 800]) { push(x, 1820, 0.8); shape([[-22, 0], [-26, -50], [26, -50], [22, 0]], { wash: '#8a6a44', washA: 1, w: 1.6, col: L }); pencil([[-26, -50], [0, -76], [26, -50]], { w: 2, col: L, pass2: false }); pop(); } }
  function front(t) {                                                       // штабель брёвен слева, моток верёвки, угол лесов справа
    for (let q = 0; q < 4; q++) for (let i = 0; i < 4 - q; i++) { const x = -40 + i * 90 + q * 45, y = 1920 - q * 80; ell(x, y, 46, 42, { wash: '#c8a070', washA: 1, w: 2.4, col: L }); for (let k = 1; k < 4; k++) ell(x, y, 46 * k / 4, 42 * k / 4, { wash: 'rgba(0,0,0,0)', washA: 0, w: 1.4, col: '#8a6a44' }); }
    pencil([[1120, 2000], [1060, 1200]], { w: 18, col: '#5a3a1e', pass2: false }); pencil([[1180, 1400], [980, 1440]], { w: 12, col: '#5a3a1e', pass2: false });
    for (let q = 0; q < 4; q++) ell(1000, 1900, 60 - q * 12, 22 - q * 4, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#c8b088' }); }
  function hud(t) {
    ekPlate(t, EV.dm_1723, 330, 760, 0.9, '1723 · ПЛОТИНА НА ИСЕТИ', 'ТАТИЩЕВ · ДЕ ГЕННИН', { t1: EV.dm_iron - 0.05 });
    ekPlate(t, EV.dm_iron, 360, 760, 0.95, '18.11.1723', 'ПЕРВОЕ ЖЕЛЕЗО', { col: '#ffb040', c2: '#ffd080' }); }

  WORLD.dam = (t, u, cat) => {
    lay(40, () => sky(t)); lay(20, () => far(t)); lay(11, () => pond(t)); lay(7, () => fort(t)); lay(3, () => damBuild(t)); lay(2.4, () => factory(t)); lay(1.6, () => ground(t)); lay(1.35, () => yard(t));
    lay(1, () => { castShadow(310, 1700, 120, 260, 0.8, 0.3, '#1a1420'); cat();
      push(470, 1700, 1); pencil([[0, 0], [0, -320]], { w: 10, col: EKC.woodD, pass2: false }); push(0, -320, 1, -0.5 + 1.0 * gate(t)); pencil([[0, 0], [-160, -60]], { w: 12, col: EKC.wood, pass2: false }); ell(-160, -60, 14, 14, { wash: EKC.iron, washA: 1, w: 2, col: L }); pop(); pencil([[0, -320], [140, -700]], { w: 3, col: '#c8b088', pass2: false }); pop(); });
    lay(0.62, () => front(t)); lay(2, () => motes(40, [-100, 0, 1200, 1900], '#ffffff', t, 47400, { sp: 50, vx: 14, sz: 3, a: 0.7, wob: 14 }));
    lay(9, () => rays(80, 700, 0.35, 0.5, 1500, '#fff0c8', 0.1, 6, t));
    scr(() => moodDark(560, 1200, 560, 1300, '#10141e', 0.35)); depthFog('#d8e0e8', 0.03);
  };
  DIR.dam = {
    outfit: 'preobr', light: { side: -1, rim: '#fff0c8' }, grade: ['#2a3a4a', 0.04], hud,
    act: () => [[S0.dam, 'proud'], [EV.dm_dam, 'talk'], [EV.dm_1723, 'proud'], [EV.dm_block, 'grin'], [EV.dm_iron, 'awe'], [EV.dm_iset, 'smug']],
    pose: (t, u, b) => { const w1 = clamp((t - S0.dam - 0.2) / 0.7), pull = sm(clamp((t - EV.dm_block + 0.15) / 0.3));
      return Object.assign(b, { x: lerp(120, 330, sm(w1)), y: 1700, s: 0.92, walk: w1 > 0 && w1 < 1 ? t * 9 : 0, look: t > EV.dm_block ? [0.8, -0.6] : [0.6, -0.3],
        point: t > EV.dm_dam && t < EV.dm_1723, hand: t > EV.dm_block - 0.3 && t < EV.dm_iron ? [130, lerp(-560, -420, pull)] : [150, -300], squash: Math.abs(t - EV.dm_block - 0.15) < 0.12 ? 0.06 : 0, tailUp: t > EV.dm_iron }); },
    cam: () => [[S0.dam, 540, 960, 0.02], [EV.dm_dam, 600, 960, 0.08], [EV.dm_block - 0.2, 520, 1050, 0.12], [EV.dm_iron, 700, 1050, 0.1], [S1.dam, 640, 980, 0.04]]
  };
  TRANS_IN.dam = { a: 0.08, b: 0.32, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(A, 0, 0); const R = 30 + e * 1500, P = new Path2D(); for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.283, rr = R * (i % 2 ? 0.62 : 1); i ? P.lineTo(540 + Math.cos(a) * rr, 1150 + Math.sin(a) * rr) : P.moveTo(540 + rr, 1150); } P.closePath();
    ctx.save(); ctx.clip(P); ctx.drawImage(B, 0, 0); ctx.restore(); glow(540, 1150, 200 + R * 0.4, '#ffd060', 0.6 * (1 - e));
    for (let q = 0; q < 40; q++) { const r = rng(47420 + q), a = r() * 6.283, d = R * (0.4 + r() * 0.8); ctx.strokeStyle = `rgba(255,${180 + r() * 60},80,${1 - e})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(540 + Math.cos(a) * d * 0.85, 1150 + Math.sin(a) * d * 0.85); ctx.lineTo(540 + Math.cos(a) * d, 1150 + Math.sin(a) * d); ctx.stroke(); } }); } };
})();
