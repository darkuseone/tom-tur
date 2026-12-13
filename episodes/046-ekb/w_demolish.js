/* 046 — сцена `demolish` (сентябрь 1977). Ночь, тот же Ипатьевский дом (перекличка с 1918), позади — Вознесенская церковь и панельные дома.
   Главный свет — прожектор на мачте справа: холодный белый конус на дом, всё остальное тонет в темноте. Экскаватор, бульдозер, самосвал,
   рабочие в касках, милиционеры, ограждение «ПРОХОД ЗАКРЫТ», за ним две женщины. На «сносят» ковш бьёт в фасад, дом осыпается, пыль, тряска.
   На «приказу Москвы» — бумага «РЕШЕНИЕ ПОЛИТБЮРО» со штампом. На «Руководит» камера уходит вправо: у чёрной «Волги» человек в пальто и шляпе,
   плашка «Б. ЕЛЬЦИН — ПЕРВЫЙ СЕКРЕТАРЬ ОБКОМА». Том (кожаная куртка, кепка) стоит слева с фонариком. */
(() => {
  const L = EKC.ink, FL = [980, 760];
  EV.de_77 = wtk('s6', 'семьдесят'); EV.de_house = wtk('s6', 'Ипатьевский'); EV.de_demol = wtk('s6', 'сносят'); EV.de_order = wtk('s6', 'приказу'); EV.de_yel = wtk('s6', 'Руководит');
  const HIT = EV.de_demol + 0.15; SHAKES.push([HIT, 0.2, 7]); SHAKES.push([HIT + 0.9, 0.12, 4]);
  const dem = t => sm(clamp((t - HIT) / 1.9)) * 0.8, arm = t => t < HIT - 0.4 ? -0.6 : t < HIT ? lerp(-0.6, 0.15, sm((t - HIT + 0.4) / 0.4)) : 0.15 - 0.25 * Math.abs(Math.sin((t - HIT) * 2.2));

  function sky(t) { vgrad(-300, 1100, ['#06080e', '#101626', '#2a2434', '#5a3a3a'], 1); for (let q = 0; q < 24; q++) { const r = rng(48100 + q); ctx.fillStyle = `rgba(230,236,255,${0.25 + 0.3 * Math.sin(t * 2 + q)})`; ctx.fillRect(r() * 1080, r() * 600, 3, 3); } }
  function far(t) {                                                        // панельные пятиэтажки и девятиэтажки с окнами, кран, Вознесенская церковь
    for (const [x, w, h] of [[-120, 300, 260], [200, 220, 380], [700, 260, 300], [980, 260, 420]]) { rect(x, 1040 - h, w, h, { wash: '#2a2e3a', washA: 1, w: 1.6, col: L }); windows(x + 12, 1040 - h + 14, w - 24, h - 30, Math.floor(w / 34), Math.floor(h / 40), x * 3, 0.35, '#ffd890', '#8ab0e0', 0.8); }
    push(560, 1040, 0.62); rect(-120, -260, 240, 260, { wash: '#3a3a4a', washA: 1, w: 2, col: L }); rect(-60, -380, 120, 120, { wash: '#3a3a4a', washA: 1, w: 2, col: L }); blob([[-62, -380], [-56, -440], [0, -500], [56, -440], [62, -380]], { wash: '#3a4a3a', washA: 1, w: 2, col: L }); pencil([[0, -500], [0, -556]], { w: 4, col: '#8a7a50', pass2: false });
    rect(-220, -520, 90, 520, { wash: '#343444', washA: 1, w: 2, col: L }); shape([[-230, -520], [-175, -640], [-120, -520]], { wash: '#3a4a3a', washA: 1, w: 2, col: L }); pop();
    pencil([[860, 1040], [860, 560]], { w: 8, col: '#3a3a44', pass2: false }); pencil([[700, 580], [1100, 580]], { w: 7, col: '#3a3a44', pass2: false }); glow(1100, 580, 14, '#ff3020', 0.7 * (Math.sin(t * 4) > 0)); haze('#2a2434', 0.2); }
  function site(t) {                                                       // дом под снос + экскаватор + бульдозер + самосвал
    rect(-300, 1030, 1680, 700, { wash: '#221e1c', washA: 1, line: false }); vgrad(1030, 1200, ['rgba(90,58,58,0.6)', 'rgba(34,30,28,0)'], 1);
    push(500, 1440, 0.86, 0, -1); ipatiev(0, 0, 1, t, { wall: '#bcb4a8', dark: true, demol: dem(t) }); pop();
    lightPool(500, 1400, 460, 120, 'rgba(230,240,255,0.3)', 0.6);
    for (let q = 0; q < 10; q++) { const r = rng(48140 + q), b = clamp((t - HIT) / 1.6), ph = (t * 0.4 + r()) % 1; if (t < HIT) break; ell(300 + r() * 500, 1400 - ph * 400 - b * 60, 80 + ph * 160, 50 + ph * 100, { wash: '#a89a8a', washA: 0.45 * (1 - ph), line: false }); }
    push(880, 1460, 0.95); rect(-180, -40, 300, 50, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 8; q++) ell(-160 + q * 38, -14, 14, 14, { wash: '#3a3a3a', washA: 1, w: 1.4, col: L });
    rect(-150, -200, 240, 160, { wash: '#e8a020', washA: 1, w: 2.4, col: L }); rect(-60, -280, 130, 90, { wash: '#e8a020', washA: 1, w: 2, col: L }); rect(-46, -266, 100, 60, { wash: '#2a3a4a', washA: 1, w: 1.4, col: L });
    human(0, -200, 0.4, t, { body: '#3a4a5a', skin: '#e8c0a0', hat: 'helmet', hatCol: '#f0f0f0', legs: '#2a2a2a', armL: 'hold', armR: 'hold', seed: 4830 });
    push(-120, -180, 1, -2.4 + arm(t)); rect(0, -16, 320, 32, { wash: '#e8a020', washA: 1, w: 2.4, col: L }); push(320, 0, 1, 1.2 - arm(t) * 0.5); rect(0, -12, 220, 24, { wash: '#e8a020', washA: 1, w: 2, col: L });
    push(220, 0, 1, 0.6); shape([[0, -30], [80, -40], [100, 30], [0, 40]], { wash: '#5a5a5a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 4; q++) poly([[100, -20 + q * 14], [120, -16 + q * 14], [100, -10 + q * 14]], { wash: '#8a8a8a', washA: 1, w: 1, col: L }); pop(); pop(); pop();
    pop();
    push(160, 1500, 0.8); rect(-160, -60, 240, 60, { wash: '#2a2a2a', washA: 1, w: 2, col: L }); rect(-130, -160, 180, 100, { wash: '#c8a030', washA: 1, w: 2, col: L }); rect(-200, -120, 40, 120, { wash: '#8a8a8a', washA: 1, w: 2, col: L }); pop(); }
  function crew(t) {                                                       // рабочие, милиция, ограждение, зеваки
    for (const [x, sd, arm] of [[330, 4840, 'point'], [620, 4841, 'hold'], [700, 4842, 'up']]) human(x, 1540, 0.6, t, { body: '#3a4a5a', skin: '#e8c0a0', hat: 'helmet', hatCol: '#e8a020', legs: '#2a2a32', armR: arm, prop: arm === 'hold' ? 'stick' : undefined, seed: sd, face: 'calm', flip: x > 500 ? -1 : 1 });
    for (const [x, sd] of [[180, 4843], [1060, 4844]]) human(x, 1560, 0.62, t, { body: '#3a4a6a', skin: '#e8c0a0', hat: 'police', hatCol: '#2a3a5a', legs: '#1e2a3e', armL: 'hips', seed: sd, face: 'calm', flip: x > 500 ? -1 : 1 });
    for (let x = -100; x < 1300; x += 120) { pencil([[x, 1600], [x, 1520]], { w: 5, col: '#2a2a2a', pass2: false }); for (let q = 0; q < 4; q++) pencil([[x + q * 30, 1540], [x + q * 30 + 30, 1540]], { w: 10, col: q % 2 ? '#f0f0f0' : '#d82a2a', pass2: false }); }
    human(80, 1520, 0.5, t, { body: '#5a4a5a', skin: '#e8c0a0', hat: 'scarf', hatCol: '#6a5a8a', long: 1, legs: '#2a2a2a', armR: 'hold', seed: 4845, face: 'calm' }); human(10, 1525, 0.48, t, { body: '#4a3a3a', skin: '#e8c0a0', hat: 'scarf', hatCol: '#8a3a3a', long: 1, legs: '#2a2a2a', seed: 4846, face: 'calm' }); }
  function official(t) {                                                   // «Волга» и человек в пальто и шляпе с водителем
    push(930, 1680, 0.95); rect(-200, -110, 400, 80, { wash: '#16161a', washA: 1, w: 2.4, col: L }); shape([[-120, -110], [-80, -180], [90, -180], [140, -110]], { wash: '#16161a', washA: 1, w: 2.4, col: L });
    for (const wx of [-100, 0, 100]) if (wx) rect(wx - 40, -170, 80, 52, { wash: '#2a3a4a', washA: 1, w: 1.4, col: L }); ell(-150, -36, 36, 36, { wash: '#0a0a0e', washA: 1, w: 2, col: L }); ell(140, -36, 36, 36, { wash: '#0a0a0e', washA: 1, w: 2, col: L });
    ell(196, -80, 12, 10, { wash: '#ffe8a0', washA: 1, w: 1, col: L }); glow(196, -80, 60, '#ffe8a0', 0.3); pencil([[-200, -70], [200, -70]], { w: 2, col: '#c8c8d0', a: 0.7, pass2: false }); pop();
    human(760, 1690, 0.82, t, { body: '#3a3a40', bodyD: '#1a1a20', skin: '#e8c0a0', hat: 'boater', hatCol: '#2a2a2e', long: 1, legs: '#2a2a2e', armL: 'hips', armR: t > EV.de_yel ? 'point' : 'down', seed: 4850, face: 'calm', flip: -1 });
    human(1060, 1690, 0.74, t, { body: '#2a2a30', skin: '#e8c0a0', hat: 'cap', hatCol: '#1a1a20', legs: '#2a2a2e', armL: 'hold', seed: 4851, face: 'calm', flip: -1 }); }
  function ground(t) {                                                     // грязь, колеи, кирпичи и обломки, лужа, рама окна, ведро
    rect(-300, 1590, 1680, 600, { wash: '#2a2420', washA: 1, line: false }); for (const y of [1640, 1700, 1780]) pencil([[-200, y], [1300, y - 30]], { w: 6, col: '#1a1612', a: 0.7, pass2: false });
    lightPool(560, 1720, 620, 160, 'rgba(230,240,255,0.32)', 0.6);
    for (let q = 0; q < 26; q++) { const r = rng(48180 + q); rect(r() * 1200 - 60, 1620 + r() * 300, 26 + r() * 20, 14, { wash: q % 3 ? '#a84a32' : '#c8c0b0', washA: 1, w: 1.2, col: L, rot: r() * 2 }); }
    blob([[600, 1860], [680, 1840], [800, 1850], [820, 1880], [700, 1890]], { wash: '#2a3446', washA: 1, w: 1.4, col: L }); ell(700, 1866, 40, 6, { wash: '#c8d8ff', washA: 0.6, line: false });
    push(420, 1880, 0.9, 0.3); rect(-60, -80, 120, 160, { wash: 'rgba(0,0,0,0)', washA: 0, w: 6, col: '#e8e0d0' }); pencil([[0, -80], [0, 80]], { w: 4, col: '#e8e0d0', pass2: false }); pencil([[-60, 0], [60, 0]], { w: 4, col: '#e8e0d0', pass2: false }); pop();
    push(1000, 1820, 0.8); shape([[-30, 0], [-34, -60], [34, -60], [30, 0]], { wash: '#6a6a72', washA: 1, w: 1.6, col: L }); pop(); }
  function mast(t) { pencil([[FL[0], 1600], [FL[0], FL[1]]], { w: 10, col: '#2a2a30', pass2: false }); for (let q = 0; q < 8; q++) pencil([[FL[0] - 10, FL[1] + q * 100], [FL[0] + 10, FL[1] + q * 100 + 100]], { w: 3, col: '#2a2a30', pass2: false });
    rect(FL[0] - 60, FL[1] - 30, 120, 50, { wash: '#3a3a44', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) ell(FL[0] - 36 + q * 36, FL[1] - 4, 16, 16, { wash: '#f4f8ff', washA: 1, w: 1.4, col: L });
    glow(FL[0], FL[1], 160, '#e8f0ff', 0.55); rays(FL[0] - 20, FL[1] + 10, 2.6, 0.5, 900, '#e8f0ff', 0.14, 6, t); }
  function front(t) { for (let x = -100; x < 1300; x += 260) { push(x, 1980, 1.1); rect(-110, -170, 220, 60, { wash: '#d82a2a', washA: 1, w: 2, col: L }); for (let q = 0; q < 4; q++) rect(-110 + q * 55, -170, 27, 60, { wash: '#f2f2f2', washA: 1, line: false }); pencil([[-90, -110], [-90, 0]], { w: 8, col: '#1a1a1a', pass2: false }); pencil([[90, -110], [90, 0]], { w: 8, col: '#1a1a1a', pass2: false }); pop(); }
    push(840, 1830, 1); rect(-110, -60, 220, 70, { wash: '#f2ece0', washA: 1, w: 2.4, col: L }); txt('ПРОХОД ЗАКРЫТ', 0, -24, 26, { col: '#c8302a', font: 'Osw' }); pop(); }
  function hud(t) {
    if (t > EV.de_order - 0.05 && t < EV.de_yel - 0.05) { const k = popK(t, EV.de_order - 0.05, 0.35); push(560, 830, k, -0.04); rect(-230, -130, 460, 260, { wash: '#f2ece0', washA: 1, w: 3, col: L });
      txt('РЕШЕНИЕ', 0, -86, 40, { col: '#2a2a2a', font: 'Osw' }); txt('ПОЛИТБЮРО ЦК', 0, -38, 40, { col: '#2a2a2a', font: 'Osw' }); for (let q = 0; q < 3; q++) pencil([[-180, 6 + q * 22], [180, 6 + q * 22]], { w: 2, col: '#8a8a8a', pass2: false });
      if (t > EV.de_order + 0.25) { const q = popK(t, EV.de_order + 0.25, 0.25); push(110, 80, q * 1.1, -0.2); rect(-110, -30, 220, 60, { wash: 'rgba(0,0,0,0)', washA: 0, w: 5, col: '#c8302a' }); txt('СНЕСТИ', 0, 4, 40, { col: '#c8302a', font: 'Osw' }); pop(); } pop(); }
    ekPlate(t, EV.de_yel, 600, 820, 0.95, 'Б. ЕЛЬЦИН', 'ПЕРВЫЙ СЕКРЕТАРЬ СВЕРДЛОВСКОГО ОБКОМА', { col: '#c8c8d0', c2: '#e8e8f0' }); }

  WORLD.demolish = (t, u, cat) => {
    lay(40, () => sky(t)); lay(14, () => far(t)); lay(3.2, () => site(t)); lay(4, () => mast(t)); lay(2.2, () => crew(t)); lay(1.6, () => ground(t)); lay(1.25, () => official(t));
    lay(1, () => { castShadow(260, 1700, 120, 300, -1.1, 0.36, '#04040c'); cat(); if (t > S0.demolish + 0.5) { rays(380, 1240, -0.25, 0.2, 520, '#fff6d8', 0.2, 3, t); } });
    lay(0.62, () => front(t)); lay(2.4, () => motes(50, [100, 900, 1000, 1600], '#d8d0c8', t, 48220, { sp: -8, vx: 6, sz: 3, a: 0.45 * clamp((t - HIT) / 0.5), wob: 30 }));
    if (Math.abs(t - HIT) < 0.15) scr(() => screenFill('#ffffff', 0.25 * (1 - Math.abs(t - HIT) / 0.15), 'lighter'));
    scr(() => moodDark(560, 1250, 460, 1250, '#02030a', 0.5)); depthFog('#3a3440', 0.03);
  };
  DIR.demolish = {
    outfit: 'kurtka77', light: { side: 1, rim: '#e8f0ff' }, grade: ['#101830', 0.06], hud,
    act: () => [[S0.demolish, 'cold'], [EV.de_house, 'suspicious'], [HIT, 'shock'], [EV.de_order, 'annoyed'], [EV.de_yel, 'sideeye']],
    pose: (t, u, b) => Object.assign(b, { x: 260, y: 1700, s: 0.92, look: t > EV.de_yel ? [0.9, -0.1] : [0.7, -0.4], hand: [150, -440], squash: Math.abs(t - HIT) < 0.12 ? 0.06 : 0 }),
    cam: () => [[S0.demolish, 540, 960, 0.04], [EV.de_house, 500, 1060, 0.1], [HIT + 0.3, 520, 1080, 0.14], [EV.de_order, 560, 1000, 0.06], [EV.de_yel, 720, 1100, 0.14], [S1.demolish, 740, 1110, 0.16]]
  };
  TRANS_IN.demolish = { a: 0.08, b: 0.32, fx(k, t, A, B) { const e = sm(k), x = lerp(1500, -900, e); scr(() => { ctx.drawImage(B, 0, 0); ctx.save(); ctx.beginPath(); ctx.rect(x + 300, 0, W, H); ctx.clip(); ctx.drawImage(A, 0, 0); ctx.restore();
    ctx.save(); ctx.translate(x, 960); ctx.rotate(-0.1); ctx.fillStyle = '#4a4a4a'; ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -900); ctx.lineTo(420, -700); ctx.lineTo(520, 900); ctx.lineTo(0, 1000); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8a8a8a'; for (let q = 0; q < 6; q++) { ctx.beginPath(); ctx.moveTo(-20, -700 + q * 300); ctx.lineTo(-90, -650 + q * 300); ctx.lineTo(-20, -600 + q * 300); ctx.fill(); } ctx.restore(); }); } };
})();
