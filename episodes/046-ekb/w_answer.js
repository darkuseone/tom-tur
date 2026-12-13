/* 046 — сцена `answer` (1991, ответ на хук). Сентябрь, низкое солнце справа — главный тёплый свет, длинные тени, жёлтые липы.
   Тот же вокзал, что в 1941-м (перекличка): с автовышки рабочие снимают буквы «СВЕРДЛОВСК» — они падают; на «вернули» по одной встают
   «ЕКАТЕРИНБУРГ» (бейдж тоже). Площадь: троллейбус, «Москвич», киоск «ПЕЧАТЬ», бабушка с цветами, люди в куртках с газетами.
   На «А Екатерина» Том сдёргивает ткань с мольберта: парадный портрет в золотой раме — «ЕКАТЕРИНА I». На «Первая» — ответ (EV.answer).
   На «жена Петра» — рядом овальный портрет Петра I и золотая связка-кольцо. На «служанка» верхний холст отъезжает: под ним та же женщина
   в платке и с метлой — «МАРТА СКАВРОНСКАЯ · СЛУЖАНКА → ИМПЕРАТРИЦА». */
(() => {
  const L = EKC.ink, SUN = [1020, 620];
  EV.an_91 = wtk('s7', 'девяносто'); EV.an_name = wtk('s7', 'вернули.'); EV.an_cath = wtk('s7', 'Екатерина'); EV.answer = wtk('s7', 'Первая:'); EV.an_peter = wtk('s7', 'Петра,');
  EV.an_maid = wtk('s7', 'служанка'); EV.an_marta = wtk('s7', 'Марта!');
  const cloth = t => sm(clamp((t - EV.an_cath + 0.1) / 0.35)), slide = t => sm(clamp((t - EV.an_maid) / 0.5));
  const OLD = 'СВЕРДЛОВСК', NEW = 'ЕКАТЕРИНБУРГ';

  function sky(t) { vgrad(-300, 1000, ['#4a78b8', '#8ab0d8', '#e8d0a8', '#f8c888'], 1); glow(SUN[0], SUN[1], 260, '#fff0c8', 0.5); ell(SUN[0], SUN[1], 60, 60, { wash: '#fff6e0', washA: 1, line: false });
    for (let q = 0; q < 4; q++) { const r = rng(48300 + q), x = ((r() * 1300 + t * 9) % 1500) - 200; blob([[x, 300 + q * 70], [x + 160, 280 + q * 70], [x + 380, 296 + q * 70], [x + 300, 326 + q * 70], [x + 50, 330 + q * 70]], { wash: '#fff4e8', washA: 0.65, line: false }); } }
  function station(t) {                                                    // вокзал днём: колонны, часы, вывеска с буквами
    rect(-120, 640, 1320, 440, { wash: '#e8d8b8', washA: 1, w: 2.4, col: L }); for (let i = 0; i < 9; i++) { const x = -60 + i * 150; rect(x, 800, 70, 150, { wash: '#4a6a8a', washA: 1, w: 1.6, col: L }); ell(x + 35, 800, 35, 22, { wash: '#4a6a8a', washA: 1, w: 1.6, col: L }); rect(x + 80, 740, 26, 340, { wash: '#f2e8d0', washA: 1, w: 1.4, col: L }); }
    shape([[-140, 640], [540, 500], [1220, 640]], { wash: '#c8b088', washA: 1, w: 2.4, col: L }); ell(540, 580, 52, 52, { wash: '#f2ece0', washA: 1, w: 3, col: L }); pencil([[540, 580], [540, 546]], { w: 5, col: L, pass2: false }); pencil([[540, 580], [570, 590]], { w: 3, col: L, pass2: false });
    rect(120, 680, 840, 96, { wash: '#2a3a5a', washA: 1, w: 3, col: L });
    ctx.save(); ctx.font = '600 64px Osw'; const wO = ctx.measureText(OLD).width, wN = ctx.measureText(NEW).width; ctx.restore();
    for (let i = 0; i < OLD.length; i++) { const t0 = EV.an_91 + 0.1 + i * 0.07, f = t - t0; if (f > 1.4) continue; const x = 540 - wO / 2 + (i + 0.5) * wO / OLD.length, y = 728 + (f > 0 ? f * f * 900 : 0), r = f > 0 ? f * (i % 2 ? 3 : -3) : 0;
      push(x, y, 1, r); txt(OLD[i], 0, 0, 64, { col: '#ff8a7a', font: 'Osw' }); pop(); }
    for (let i = 0; i < NEW.length; i++) { const t0 = EV.an_name - 0.05 + i * 0.05; if (t < t0) continue; const q = popK(t, t0, 0.25), x = 540 - wN / 2 + (i + 0.5) * wN / NEW.length; push(x, 728, q); txt(NEW[i], 0, 0, 64, { col: '#ffe8b0', font: 'Osw' }); pop(); }
    if (t > EV.an_name) { const q = popK(t, EV.an_name + 0.3, 0.3); push(900, 630, q, 0.08); rect(-80, -30, 160, 60, { wash: EKC.mal, washA: 1, w: 3, col: L }); txt('1991', 0, 4, 40, { col: '#fff6e0', font: 'Osw' }); pop(); }
    rect(-120, 1060, 1320, 30, { wash: '#a89878', washA: 1, w: 2, col: L }); }
  function lift(t) {                                                       // автовышка: стрела, люлька с двумя рабочими
    push(1260, 1300, 0.9); rect(-160, -110, 320, 110, { wash: '#e8e0d0', washA: 1, w: 2.4, col: L }); rect(60, -190, 110, 80, { wash: '#e8e0d0', washA: 1, w: 2, col: L }); rect(76, -176, 80, 50, { wash: '#4a6a8a', washA: 1, w: 1.4, col: L });
    for (const wx of [-110, 110]) ell(wx, 0, 36, 36, { wash: '#1a1a1a', washA: 1, w: 2, col: L }); pencil([[-60, -110], [-260, -560]], { w: 18, col: '#d8a020', pass2: false }); pencil([[-260, -560], [-300, -600]], { w: 12, col: '#d8a020', pass2: false });
    rect(-390, -660, 170, 70, { wash: '#d8a020', washA: 1, w: 2, col: L }); human(-350, -600, 0.42, t, { body: '#3a5a8a', skin: '#e8c0a0', hat: 'helmet', hatCol: '#e8a020', legs: '#2a2a2a', armL: 'up', armR: 'up', seed: 4860 }); human(-270, -600, 0.42, t, { body: '#3a5a8a', skin: '#e8c0a0', hat: 'helmet', hatCol: '#f0f0f0', legs: '#2a2a2a', armR: 'point', seed: 4861, flip: -1 }); pop(); }
  function square(t) {                                                     // троллейбус, «Москвич», киоск, липы, люди
    for (const [x, sd] of [[-40, 48320], [180, 48321], [960, 48322], [1140, 48323]]) snowTree(x, 1240, 1.1, sd, { h: 200, snow: false, col: '#3a2a20' });
    for (const [x, sd] of [[-40, 48320], [180, 48321], [960, 48322], [1140, 48323]]) for (let q = 0; q < 14; q++) { const r = rng(sd + q * 7); ell(x + (r() - 0.5) * 260, 1240 - 160 - r() * 260, 40 + r() * 30, 30 + r() * 20, { wash: q % 3 ? '#e8b030' : '#d8701a', washA: 0.9, w: 1, col: '#8a5a10' }); }
    const tx = 1300 - ((t - S0.answer) * 90); push(tx, 1300, 0.8); rect(-260, -200, 520, 170, { wash: '#d84a3a', washA: 1, w: 2.4, col: L }); rect(-260, -110, 520, 40, { wash: '#f2ece0', washA: 1, line: false }); for (let i = 0; i < 6; i++) rect(-240 + i * 82, -186, 62, 60, { wash: '#4a6a8a', washA: 1, w: 1.4, col: L });
    pencil([[-120, -200], [-60, -330]], { w: 4, col: L, pass2: false }); pencil([[-80, -200], [-20, -330]], { w: 4, col: L, pass2: false }); for (const wx of [-170, 170]) ell(wx, -26, 34, 34, { wash: '#1a1a1a', washA: 1, w: 2, col: L }); pop(); pencil([[-200, 920], [1300, 900]], { w: 2, col: '#2a2a2a', pass2: false });
    push(200, 1330, 0.85); rect(-80, -200, 160, 200, { wash: '#4a8a6a', washA: 1, w: 2, col: L }); rect(-90, -220, 180, 30, { wash: '#2a5a4a', washA: 1, w: 2, col: L }); txt('ПЕЧАТЬ', 0, -204, 22, { col: '#f2ece0', font: 'Osw' }); rect(-64, -170, 128, 90, { wash: '#e8e0d0', washA: 1, w: 1.4, col: L }); for (let q = 0; q < 4; q++) rect(-58 + q * 30, -160, 24, 34, { wash: ['#c8302a', '#3a6aa8', '#e8b030', '#4a8a4a'][q], washA: 1, w: 1, col: L }); pop();
    for (const [x, sd, o] of [[340, 4870, { body: '#3a4a6a', hat: 'cap', armR: 'hold', prop: 'scroll' }], [430, 4871, { body: '#8a3a4a', hat: 'bun', long: 1, armL: 'swing' }], [820, 4872, { body: '#5a5a4a', hat: 'fur', armR: 'hold' }], [980, 4873, { body: '#2a2a3a', hat: 'cap', armL: 'swing', armR: 'swing' }]])
      human(x + Math.sin(t * 0.7 + x) * 10, 1400, 0.6, t, Object.assign({ skin: '#f0c8a8', hatCol: '#3a2a2a', legs: '#2a2a32', seed: sd, face: 'calm', flip: x > 600 ? -1 : 1 }, o));
    human(1040, 1420, 0.6, t, { body: '#6a4a6a', skin: '#f0c8a8', hat: 'scarf', hatCol: '#c8302a', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 4874, face: 'smile', flip: -1 }); for (let q = 0; q < 5; q++) ell(1000 + q * 10, 1420 - 200 * 0.6 - q * 8, 9, 9, { wash: ['#ff4a6a', '#ffd040', '#ffffff'][q % 3], washA: 1, w: 1, col: L }); }
  function easel(t) {                                                      // мольберт: Екатерина I → под холстом Марта; рядом овал с Петром I
    const cl = cloth(t), sl = slide(t), X = 680 + (1 - sm(clamp((t - EV.an_cath + 0.75) / 0.5))) * 760, Y = 1180; push(X, Y, 1, (X - 680) * 0.0002);
    pencil([[-120, 420], [-30, -280]], { w: 10, col: '#6a4a2a', pass2: false }); pencil([[120, 420], [30, -280]], { w: 10, col: '#6a4a2a', pass2: false }); pencil([[0, 420], [0, -280]], { w: 8, col: '#5a3a1e', pass2: false }); rect(-160, 210, 320, 20, { wash: '#6a4a2a', washA: 1, w: 2, col: L });
    rect(-170, -250, 340, 460, { wash: EKC.gold, washA: 1, w: 3, col: L }); for (let q = 0; q < 16; q++) ell(-160 + (q % 8) * 46, q < 8 ? -240 : 200, 8, 8, { wash: EKC.goldL, washA: 1, line: false });
    ctx.save(); ctx.beginPath(); ctx.rect(-146, -226, 292, 412); ctx.clip();
    rect(-146, -226, 292, 412, { wash: '#8a6a4a', washA: 1, line: false }); marta(0, 0, t);
    push(sl * 320, 0, 1); rect(-146, -226, 292, 412, { wash: '#3a2a3a', washA: 1, line: false }); empress(0, 0, t); pop();
    ctx.restore();
    if (cl < 1) { const y0 = -260 - cl * 700; blob([[-190, y0], [190, y0 - 10], [200, y0 + 500], [100, y0 + 520], [0, y0 + 490], [-110, y0 + 520], [-200, y0 + 500]], { wash: '#8a2a3a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 5; q++) pencil([[-150 + q * 70, y0 + 20], [-140 + q * 70, y0 + 480]], { w: 2, col: '#5a1a2a', a: 0.6, pass2: false }); }
    pop();
    if (t > EV.an_peter - 0.1) { const q = popK(t, EV.an_peter - 0.1, 0.35); push(890, 1010, q * 0.85); ell(0, 0, 110, 136, { wash: EKC.gold, washA: 1, w: 3, col: L }); ell(0, 0, 92, 116, { wash: '#2a3a2a', washA: 1, w: 2, col: L });
      blob([[-80, 110], [-70, 30], [-30, 10], [30, 10], [70, 30], [80, 110]], { wash: '#2a4a2a', washA: 1, w: 2, col: L }); ell(0, -30, 34, 42, { wash: '#f0c8a8', washA: 1, w: 2, col: L });
      blob([[-38, -48], [-30, -78], [0, -86], [30, -78], [38, -48], [44, -10], [34, -20], [30, -50], [-30, -50], [-34, -20], [-44, -10]], { wash: '#3a2418', washA: 1, w: 1.6, col: L }); pencil([[-16, -16], [-2, -12]], { w: 3, col: '#1a0e08', pass2: false }); pencil([[16, -16], [2, -12]], { w: 3, col: '#1a0e08', pass2: false });
      for (const ex of [-12, 12]) ell(ex, -34, 4, 4, { wash: '#1a0e08', washA: 1, line: false }); txt('ПЁТР I', 0, 170, 34, { col: '#fff6e0', font: 'Osw' }); pop();
      const k = clamp((t - EV.an_peter) / 0.4); for (let i = 0; i < 2; i++) ell(820 - 16 + i * 32, 1110, 22, 22, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6 * k, col: EKC.goldL }); }
  }
  function empress(x, y, t) {                                              // парадный портрет: тёмные волосы, корона, горностаевая мантия, лента
    blob([[-140, 200], [-120, 40], [-60, -10], [60, -10], [120, 40], [140, 200]], { wash: '#e8e0d8', washA: 1, w: 2, col: L }); for (let q = 0; q < 12; q++) { const r = rng(48360 + q); ell(-120 + r() * 240, 40 + r() * 150, 4, 8, { wash: '#1a1a1a', washA: 1, line: false }); }
    blob([[-70, 200], [-60, 20], [0, 0], [60, 20], [70, 200]], { wash: '#c8a850', washA: 1, w: 2, col: L }); pencil([[-60, 30], [50, 180]], { w: 14, col: '#3a6ac8', pass2: false });
    ell(0, -70, 50, 62, { wash: '#f0c8a8', washA: 1, w: 2, col: L }); blob([[-56, -60], [-60, -120], [0, -150], [60, -120], [56, -60], [70, 0], [40, -40], [-40, -40], [-70, 0]], { wash: '#2a1a14', washA: 1, w: 1.6, col: L });
    for (const ex of [-18, 18]) ell(ex, -76, 5, 5, { wash: '#1a0e08', washA: 1, line: false }); pencil([[-10, -42], [10, -42]], { w: 3, col: '#a8403a', pass2: false });
    shape([[-40, -140], [-46, -180], [-20, -160], [0, -196], [20, -160], [46, -180], [40, -140]], { wash: EKC.gold, washA: 1, w: 2, col: L }); ell(0, -176, 6, 6, { wash: '#d82a2a', washA: 1, line: false });
    if (t > EV.answer - 0.1) { const q = popK(t, EV.answer - 0.1, 0.3); push(0, 160, q); rect(-120, -26, 240, 52, { wash: 'rgba(12,10,14,0.85)', washA: 1, w: 2, col: EKC.goldL }); txt('ЕКАТЕРИНА I', 0, 2, 36, { col: EKC.goldL, font: 'Osw' }); pop(); } }
  function marta(x, y, t) {                                                // та же женщина: платок, фартук, метла
    blob([[-130, 200], [-110, 40], [-50, -10], [50, -10], [110, 40], [130, 200]], { wash: '#6a7a5a', washA: 1, w: 2, col: L }); blob([[-60, 200], [-50, 30], [50, 30], [60, 200]], { wash: '#f2ece0', washA: 1, w: 2, col: L });
    pencil([[90, 200], [70, -60]], { w: 8, col: '#8a6a3a', pass2: false }); for (let q = 0; q < 7; q++) pencil([[90, 200], [70 + q * 8, 240]], { w: 4, col: '#c8a050', pass2: false });
    ell(0, -70, 50, 62, { wash: '#f0c8a8', washA: 1, w: 2, col: L }); blob([[-62, -40], [-64, -110], [0, -144], [64, -110], [62, -40], [30, -100], [-30, -100]], { wash: '#c8402a', washA: 1, w: 2, col: L });
    for (const ex of [-18, 18]) ell(ex, -76, 5, 5, { wash: '#1a0e08', washA: 1, line: false }); pencil([[-12, -42], [0, -38], [12, -42]], { w: 3, col: '#a8403a', pass2: false });
    if (t > EV.an_maid + 0.2) { const q = popK(t, EV.an_maid + 0.2, 0.3); push(0, 160, q); rect(-136, -26, 272, 52, { wash: 'rgba(12,10,14,0.85)', washA: 1, w: 2, col: '#ff9a8a' }); txt('МАРТА', 0, 2, 38, { col: '#ffd8c8', font: 'Osw' }); pop(); } }
  function ground(t) {                                                     // асфальт с листьями, лужа, урна, скамья, голуби, газета, сумка
    rect(-300, 1420, 1680, 800, { wash: '#7a7a80', washA: 1, line: false }); for (let q = 0; q < 50; q++) { const r = rng(48400 + q); ell(r() * 1300 - 100, 1440 + r() * 460, 10, 6, { wash: q % 3 ? '#e8a020' : '#c8601a', washA: 0.9, line: false }); }
    lightPool(600, 1700, 700, 180, 'rgba(255,220,160,0.4)', 0.6); blob([[880, 1860], [960, 1840], [1080, 1850], [1100, 1880], [980, 1890]], { wash: '#5a7aa8', washA: 1, w: 1.4, col: L });
    benchEK(120, 1560, 0.85); binEK(980, 1580, 0.8);
    for (let q = 0; q < 4; q++) { const x = 420 + q * 40 + Math.sin(t * 4 + q) * 5, y = 1620 + (q % 2) * 20; blob([[x - 14, y], [x - 4, y - 16], [x + 14, y - 12], [x + 18, y], [x, y + 4]], { wash: '#7a7a8a', washA: 1, w: 1.4, col: L }); ell(x + 12, y - 16, 6, 6, { wash: '#5a5a6a', washA: 1, w: 1.2, col: L }); }
    push(300, 1860, 0.9, -0.15); rect(-70, -40, 140, 80, { wash: '#e8e0d0', washA: 1, w: 1.4, col: L }); txt('ВЕЧЕРНИЙ', 0, -20, 16, { col: L, font: 'Osw' }); for (let q = 0; q < 3; q++) pencil([[-60, 0 + q * 12], [60, 0 + q * 12]], { w: 1.4, col: L, a: 0.4, pass2: false }); pop(); }
  function front(t) { for (let q = 0; q < 18; q++) { const r = rng(48460 + q), ph = (t * 0.25 + r()) % 1, x = r() * 1200 + Math.sin(t * 2 + q) * 40; push(x, -100 + ph * 2200, 1.2, t * 2 + q); ell(0, 0, 14, 8, { wash: q % 2 ? '#e8a020' : '#d8701a', washA: 0.95, w: 1, col: '#8a5a10' }); pop(); } }
  function hud(t) { if (t > EV.an_maid) { const k = popK(t, EV.an_maid + 0.35, 0.35); push(560, 840, k, -0.03); rect(-330, -70, 660, 140, { wash: 'rgba(12,10,14,0.92)', washA: 0.94, w: 3, col: '#ff9a8a' });
      txt('МАРТА СКАВРОНСКАЯ', 0, -24, 44, { col: '#fff6e0', font: 'Osw' }); txt('СЛУЖАНКА  →  ИМПЕРАТРИЦА', 0, 30, 32, { col: EKC.goldL, font: 'Osw' }); pop(); } }

  WORLD.answer = (t, u, cat) => {
    lay(40, () => sky(t)); lay(6, () => { push(0, 170, 1); station(t); pop(); }); lay(4, () => { push(0, 170, 1); lift(t); pop(); }); lay(2.6, () => square(t)); lay(1.6, () => ground(t)); lay(1.25, () => easel(t));
    lay(1, () => { castShadow(300, 1700, 120, 320, -1.0, 0.32, '#2a1a10'); cat(); }); lay(0.62, () => front(t));
    lay(10, () => rays(SUN[0], SUN[1], 2.6, 0.6, 1500, '#fff0c8', 0.12, 6, t));
    if (t > EV.an_maid && t < EV.an_maid + 0.25) scr(() => screenFill('#ffe8c0', 0.25 * (1 - (t - EV.an_maid) / 0.25), 'lighter'));
    scr(() => moodDark(600, 1150, 620, 1300, '#1a1008', 0.3)); depthFog('#f0d0a0', 0.025);
  };
  DIR.answer = {
    outfit: 'pufferG', light: { side: 1, rim: '#ffd890' }, grade: ['#4a3010', 0.04], hud,
    act: () => [[S0.answer, 'talk'], [EV.an_name, 'proud'], [EV.an_cath, 'smug'], [EV.answer, 'grin'], [EV.an_maid, 'wink'], [EV.an_marta, 'laugh']],
    pose: (t, u, b) => { const pull = t > EV.an_cath - 0.2 && t < EV.an_cath + 0.4;
      return Object.assign(b, { x: 300, y: 1700, s: 0.92, look: t > EV.an_cath ? [0.9, -0.4] : [0.4, -0.9], hand: pull ? [260, -680] : t > EV.an_maid ? [250, -500] : [150, -300], point: t > EV.answer && t < EV.an_maid,
        squash: Math.abs(t - EV.an_cath - 0.1) < 0.12 ? 0.05 : 0, tailUp: t > EV.an_marta }); },
    cam: () => [[S0.answer, 540, 900, 0.08], [EV.an_name + 0.4, 540, 920, 0.06], [EV.an_cath - 0.1, 580, 1080, 0.06], [EV.an_peter, 660, 1060, 0.1], [EV.an_maid, 620, 1120, 0.14], [S1.answer, 600, 1100, 0.1]]
  };
  TRANS_IN.answer = { a: 0.08, b: 0.32, fx(k, t, A, B) { const e = sm(k); scr(() => { ctx.drawImage(B, 0, 0); const n = 8;
    for (let i = 0; i < n; i++) { const x0 = i * W / n, d = clamp(e * 1.6 - i * 0.08); ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, W / n + 1, H); ctx.clip(); ctx.translate(0, d * d * H * 1.1); ctx.rotate(d * (i % 2 ? 0.08 : -0.08)); ctx.drawImage(A, 0, 0); ctx.restore(); } }); } };
})();
