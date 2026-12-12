/* 042 — сцена `rename` (1935). Ясное утро, солнце слева сверху. Вокзальная площадь: кирпичный вокзал с часами, над входом вывеска «САМАРА».
   Рабочие на лесах снимают буквы по одной (с «переименуют»), на «Куйбышев» падает новая вывеска «КУЙБЫШЕВ» (отскок, пыль).
   Площадь: трамвай, полуторка с ящиками, милиционер, пионеры, женщина с портфелем, газетчик, квасная бочка.
   Ближний план: пивной ларёк с плакатом «ВЕНСКОЕ»; Том в кожанке с ведром клея и кистью: на «пиво» мажет клеем, на «Жигулёвское» шлёпает новую этикетку.
   Вход — жестяная табличка «САМАРА» переворачивается на петле, на обороте «1935». */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.rn_all = wtk('s4', 'переименуют'); EV.rn_city = wtk('s4', 'Куйбышев,'); EV.rn_beer = wtk('s4', 'пиво'); EV.rn_zhig = wtk('s4', 'Жигулёвское');
  KEYW.push('переименуют', 'Куйбышев,', '«Жигулёвское».');
  SHAKES.push([EV.rn_city + 0.12, 0.2, 6]);
  const OLD = 'САМАРА'.split('');

  function sky(t) { vgrad(-500, 1000, ['#4a7ab0', '#8ab4d8', '#dce8ec'], 1); glow(120, 300, 260, 'rgba(255,240,200,1)', 0.4); rays(120, 300, 0.9, 0.9, 1500, 'rgba(255,245,215,1)', 0.1, 6, t);
    for (let q = 0; q < 3; q++) { const x = ((q * 420 + t * 16) % 1800) - 300, y = 260 + q * 120; blob([[x - 150, y], [x - 80, y - 50], [x + 50, y - 60], [x + 160, y - 18], [x + 120, y + 16], [x - 120, y + 14]], { wash: '#ffffff', washA: 0.8, w: 1.2, col: '#a8b8c8' }); } }
  function skyline(t) { const B = 1060;
    for (let q = 0; q < 10; q++) { const x = -500 + q * 230, h = 160 + (q * 53 % 5) * 40; rect(x, B - h, 200, h, { wash: ['#b8a890', '#c8b8a0', '#a8988a'][q % 3], washA: 1, w: 1.4, col: '#5a5a5a' }); windows(x + 14, B - h + 20, 172, h - 40, 4, Math.floor(h / 50), 42410 + q, 0.4, '#f8e8b8', '#6a7a8a', 0.9); }
    for (let q = 0; q < 3; q++) { const x = 760 + q * 150; rect(x, B - 420 + q * 30, 40, 420 - q * 30, { wash: '#8a5a4a', washA: 1, w: 1.4, col: L }); smoke(x + 20, B - 430 + q * 30, t, 5, '#d8d8d8', 0.4, 42420 + q, { sp: 0.2, s0: 16, grow: 70, rise: 300, dx: 80 }); }
    push(-200, B, 1); rect(-40, -300, 80, 300, { wash: '#e8e0d0', washA: 1, w: 1.4, col: L }); blob([[-34, -300], [-40, -350], [0, -400], [40, -350], [34, -300]], { wash: '#7a8a9a', washA: 1, w: 1.4, col: L }); pop();
    depthFog('#c8d8e4', 0.18); }
  function station(t) {                                              // вокзал: кирпич, арки, часы, леса, вывеска
    const B = 1230; push(540, B, 1);
    rect(-560, -430, 1120, 430, { wash: '#b85a3a', washA: 1, w: 2.4, col: L }); for (let q = 0; q < 14; q++) pencil([[-560, -410 + q * 30], [560, -410 + q * 30]], { w: 1, col: '#7a3420', a: 0.35, pass2: false });
    rect(-600, -450, 1200, 30, { wash: '#efe4cc', washA: 1, w: 2, col: L }); rect(-200, -620, 400, 190, { wash: '#b85a3a', washA: 1, w: 2.4, col: L }); poly([[-220, -620], [0, -700], [220, -620]], { wash: '#5a6a6a', washA: 1, w: 2, col: L });
    ell(0, -560, 50, 50, { wash: '#f4efe2', washA: 1, w: 2.4, col: L }); const ha = t * 0.2; pencil([[0, -560], [Math.sin(ha) * 30, -560 - Math.cos(ha) * 30]], { w: 3, col: L, pass2: false }); pencil([[0, -560], [Math.sin(ha * 12) * 42, -560 - Math.cos(ha * 12) * 42]], { w: 2, col: L, pass2: false });
    for (let q = 0; q < 5; q++) { const x = -440 + q * 220; rect(x - 60, -330, 120, 330, { wash: '#4a3a30', washA: 1, w: 2, col: L }); ell(x, -330, 60, 50, { wash: '#4a3a30', washA: 1, line: false }); windows(x - 50, -320, 100, 160, 2, 3, 42430 + q, 0.5, '#f8e0a0', '#5a6a7a', 0.9); }
    for (const x of [-560, -330, 330, 560]) pencil([[x, -480], [x, -320]], { w: 6, col: '#8a6a3a', pass2: false }); pencil([[-580, -400], [580, -400]], { w: 8, col: '#8a6a3a', pass2: false });
    // вывеска: старые буквы снимают по одной → новая падает
    const rem = clamp((t - EV.rn_all) / (EV.rn_city - 0.15 - EV.rn_all)), nk = popK(t, EV.rn_city, 0.35);
    rect(-360, -520, 720, 100, { wash: '#2a2a2a', washA: t < EV.rn_city ? 0.15 : 0, line: false });
    OLD.forEach((c, i) => { const gone = rem * OLD.length > i + 0.5, fall = clamp(rem * OLD.length - i - 0.5); if (t > EV.rn_city + 0.3) return; const y = -470 + (gone ? fall * fall * 900 : 0);
      push(-250 + i * 100, y, 1, gone ? fall * 1.4 * (i % 2 ? 1 : -1) : 0); txt(c, 0, 0, 96, { col: '#f4efe2', font: 'Osw', a: gone ? 1 - fall : 1 }); pop(); });
    if (t > EV.rn_city - 0.05) { const dy = lerp(-400, 0, clamp((t - EV.rn_city + 0.05) / 0.18)); push(0, -470 + dy, nk); rect(-380, -60, 760, 120, { wash: '#c8281e', washA: 1, w: 3, col: L }); txt('КУЙБЫШЕВ', 0, 34, 100, { col: '#f8f0d8', font: 'Osw' }); pop();
      if (t < EV.rn_city + 0.7) smoke(0, -400, t, 6, '#e8dcc8', 0.6 * (1 - (t - EV.rn_city) / 0.7), 42440, { sp: 1.2, s0: 30, grow: 120, rise: 40, dx: 0 }); }
    for (const [x, sd, up] of [[-420, 42441, 1], [380, 42442, 0]]) human(x, -400, 0.5, t, { body: '#4a5a6a', hat: 'cap', hatCol: '#2a2a2a', legs: '#2a2a3a', armR: 'up', armL: up ? 'up' : 'hold', seed: sd, face: t > EV.rn_city ? 'grin' : 'calm', flip: x > 0 ? -1 : 1 });
    for (const x of [-300, 300]) { pencil([[x, -700], [x, -330]], { w: 4, col: '#c8a020', pass2: false }); rect(x - 70, -260, 140, 70, { wash: '#c8281e', washA: 1, w: 1.6, col: L }); txt('1935', x, -214, 34, { col: '#f8f0d8', font: 'Osw' }); }
    pop(); lightPool(540, B + 20, 600, 40, 'rgba(255,245,215,1)', 0.18); }
  function square(t) {                                               // площадь: трамвай, полуторка, люди
    shape([[-800, 1240], [1900, 1230], [1900, 1700], [-800, 1700]], { wash: '#a8a29a', washA: 1, w: 2, col: L });
    for (let q = 0; q < 2; q++) pencil([[-800, 1300 + q * 40], [1900, 1294 + q * 40]], { w: 4, col: '#6a6a6a', pass2: false });
    pencil([[-800, 1050], [1900, 1040]], { w: 2, col: '#3a3a3a', pass2: false });
    const tx = ((t * 120) % 2400) - 900; push(tx, 1330, 0.7);          // трамвай
    rect(-300, -260, 600, 240, { wash: '#c8402a', washA: 1, w: 2.4, col: L }); rect(-300, -150, 600, 40, { wash: '#efe0b0', washA: 1, w: 1.4, col: L });
    for (let q = 0; q < 6; q++) rect(-270 + q * 92, -240, 70, 80, { wash: '#a8c8d8', washA: 1, w: 1.4, col: L }); pencil([[0, -260], [80, -420]], { w: 4, col: L, pass2: false });
    for (const d of [-200, 200]) ell(d, -10, 30, 30, { wash: '#2a2a2a', washA: 1, w: 1.6, col: L }); txt('3', 230, -120, 40, { col: L, font: 'Osw' }); pop();
    const gx = 1300 - ((t * 90) % 2000); push(gx, 1420, 0.72, 0, -1);  // полуторка
    rect(-260, -170, 320, 140, { wash: '#4a5a3a', washA: 1, w: 2, col: L }); for (let q = 0; q < 3; q++) rect(-250 + q * 100, -230, 90, 60, { wash: '#a07848', washA: 1, w: 1.4, col: L });
    blob([[60, -30], [60, -180], [160, -200], [200, -110], [260, -90], [260, -30]], { wash: '#3a4a2e', washA: 1, w: 2, col: L }); rect(90, -170, 60, 60, { wash: '#a8c0c8', washA: 1, w: 1.2, col: L });
    for (const d of [-180, 180]) ell(d, -24, 40, 40, { wash: '#1a1a1a', washA: 1, w: 1.6, col: L }); pop();
    human(-120, 1470, 0.74, t, { body: '#e8e4dc', hat: 'police', hatCol: '#f0ece0', legs: '#2a2a3a', armR: 'point', seed: 42450, face: 'angry' });
    for (let q = 0; q < 3; q++) human(120 + q * 70, 1500, 0.56, t, { body: '#f0ece4', hat: 'scarf', hatCol: '#c8281e', legs: '#2a2a3a', armR: q === 1 ? 'wave' : 'swing', seed: 42451 + q, face: 'smile' });
    human(470, 1470, 0.72, t, { body: '#5a4a6a', hair: '#2a1a10', legs: '#3a3a4a', armR: 'hold', seed: 42454, face: 'calm', long: 1, flip: -1 }); rect(500, 1300, 60, 46, { wash: '#4a2a14', washA: 1, w: 1.4, col: L });
    human(860, 1480, 0.66, t, { body: '#8a7a5a', hat: 'cap', hatCol: '#4a3a2a', legs: '#3a3a3a', armR: 'up', seed: 42455, face: 'grin' });
    push(860, 1480, 0.66); rect(30, -520, 110, 80, { wash: '#f2eee4', washA: 1, w: 1.6, col: L, rot: 0.08 }); txt('ГАЗЕТА', 84, -484, 20, { col: L, font: 'Osw' }); pop();
    push(1180, 1470, 0.72); ell(0, -100, 110, 80, { wash: '#d8a030', washA: 1, w: 2, col: L }); for (const d of [-60, 60]) ell(d, -10, 26, 26, { wash: '#3a3a3a', washA: 1, w: 1.4, col: L }); txt('КВАС', 0, -90, 34, { col: '#7a1a1a', font: 'Osw' }); pop();
    human(1290, 1470, 0.7, t, { body: '#f4efe4', hair: '#c8a060', legs: '#4a3a3a', armR: 'hold', seed: 42456, face: 'smile', long: 1, flip: -1 });
    castShadow(-120, 1470, 50, 120, 0.6, 0.2); castShadow(470, 1470, 50, 120, 0.6, 0.2); }
  function near(t) {                                                 // пивной ларёк, ящики, ведро с клеем
    shape([[-900, GR - 90], [2100, GR - 90], [2100, 2400], [-900, 2400]], { wash: '#8a8478', washA: 1, w: 2, col: L });
    for (let r = 0; r < 8; r++) for (let q = 0; q < 22; q++) { const x = -900 + q * 140 + (r % 2) * 70, y = GR - 60 + r * 50; rect(x, y, 130, 46, { wash: (q + r) % 3 ? '#9a948a' : '#7e786e', washA: 1, w: 1.1, col: '#4a4640' }); }
    push(860, GR + 40, 1);                                          // ларёк «ПИВО-ВОДЫ»
    rect(-260, -560, 520, 560, { wash: '#3a6a5a', washA: 1, w: 2.4, col: L }); poly([[-300, -560], [0, -660], [300, -560]], { wash: '#c8281e', washA: 1, w: 2, col: L });
    rect(-240, -640, 480, 70, { wash: '#f2eee0', washA: 1, w: 2, col: L, rot: 0 }); txt('ПИВО-ВОДЫ', 0, -592, 46, { col: '#c8281e', font: 'Osw' });
    rect(-220, -400, 260, 380, { wash: '#efe4c8', washA: 1, w: 2, col: L }); blob([[-150, -40], [-150, -200], [-120, -240], [-120, -290], [-60, -290], [-60, -240], [-30, -200], [-30, -40]], { wash: '#5a3a18', washA: 1, w: 2, col: L });
    const z = popK(t, EV.rn_zhig - 0.05, 0.32), pasted = t > EV.rn_beer + 0.15;
    if (t < EV.rn_zhig - 0.05) { rect(-200, -392, 220, 80, { wash: '#f4d888', washA: 1, w: 1.8, col: L }); txt('ВЕНСКОЕ', -90, -340, 40, { col: '#7a2a1a', font: 'Osw' }); }
    if (pasted && t < EV.rn_zhig) { ctx.save(); ctx.globalAlpha = 0.5; rect(-210, -402, 240, 100, { wash: '#f8f4e0', washA: 1, line: false }); ctx.restore(); }
    if (z > 0) { push(-90, -352, z, -0.06); rect(-130, -50, 260, 100, { wash: '#e8c040', washA: 1, w: 2.4, col: L }); txt('ЖИГУЛЁВСКОЕ', 0, 16, 40, { col: '#7a1a1a', font: 'Osw' }); pop(); }
    rect(60, -400, 180, 180, { wash: '#a8c8d0', washA: 0.8, w: 2, col: L }); human(150, -40, 0.62, t, { body: '#f4f0e8', hair: '#6a3a1a', hat: 'scarf', hatCol: '#f4f0e8', armR: 'hold', seed: 42460, face: 'smile', flip: -1 });
    rect(-260, -60, 520, 60, { wash: '#2a4a3e', washA: 1, w: 2, col: L }); pop();
    for (let q = 0; q < 4; q++) { const x = 1240 + (q % 2) * 150, y = GR + 40 - Math.floor(q / 2) * 110; rect(x - 70, y - 110, 140, 110, { wash: '#a07848', washA: 1, w: 2, col: L });
      for (let k = 0; k < 4; k++) { rect(x - 56 + k * 30, y - 150, 18, 50, { wash: '#5a3a14', washA: 1, w: 1, col: L }); } txt('ПИВО', x, y - 50, 24, { col: '#3a2a1a', font: 'Osw' }); }
    push(130, GR + 50, 1); for (const d of [-90, 90]) ell(d, -40, 46, 46, { wash: 'rgba(0,0,0,0)', washA: 0, w: 4, col: '#2a2a2a' }); pencil([[-90, -40], [-20, -90], [60, -90], [90, -40], [-20, -90]], { w: 4, col: '#7a1a1a', pass2: false }); pencil([[60, -90], [50, -120]], { w: 4, col: '#2a2a2a', pass2: false }); pop();
    lightPool(700, GR + 60, 460, 60, 'rgba(255,240,200,1)', 0.25); castShadow(860, GR + 40, 420, 220, 0.6, 0.25); }
  function front(t) { push(-40, 1960, 1.1); rect(-90, -160, 180, 160, { wash: '#7a7a7a', washA: 1, w: 2.4, col: L }); ell(0, -160, 90, 20, { wash: '#e8e4d0', washA: 1, w: 2, col: L }); pencil([[20, -170], [120, -320]], { w: 10, col: '#8a6a3a', pass2: false }); rect(100, -360, 50, 50, { wash: '#d8c8a0', washA: 1, w: 1.6, col: L }); pop();
    for (let q = 0; q < 3; q++) { push(1700 + q * 60, 1920, 1.1, 0.3 - q * 0.2); rect(-30, -360, 60, 360, { wash: ['#f2ead8', '#e8d8b0', '#f4e4c0'][q], washA: 1, w: 2, col: L }); ell(0, -360, 30, 12, { wash: '#d8c8a0', washA: 1, w: 1.4, col: L }); pop(); }
    push(1960, 1300, 1); pencil([[0, 700], [0, -700]], { w: 26, col: '#2a2a2a', pass2: false }); pop();
    motes(16, [-100, 600, 2000, 1700], '#ffffff', t, 42470, { sp: 6, vx: 10, sz: 3, a: 0.4, wob: 12 }); }

  WORLD.rename = (t, u, cat) => {
    lay(40, () => sky(t)); lay(16, () => skyline(t)); lay(8, () => station(t)); lay(4, () => square(t)); lay(1, () => { near(t); cat(); }); lay(0.62, () => front(t)); depthFog('#dce8ec', 0.03);
  };
  DIR.rename = {
    outfit: 'komissar', light: { side: -1, rim: '#fff0c8' }, grade: ['#8aa0b8', 0.05],
    act: () => [[S0.rename, 'suspicious'], [EV.rn_all, 'sideeye'], [EV.rn_city, 'shock'], [EV.rn_beer, 'grin'], [EV.rn_zhig, 'smug']],
    pose: (t, u, b) => { const w = clamp((t - EV.rn_city - 0.2) / 0.7);
      return Object.assign(b, { x: lerp(300, 520, sm(w)), y: GR + 130, s: 0.86, walk: w > 0 && w < 1 ? t * 9 : 0, look: t < EV.rn_beer ? [0.2, -0.9] : [0.9, -0.2],
        prop: 'brush', propAng: t > EV.rn_beer ? -1.2 + Math.sin(t * 16) * 0.4 : -0.3, hand: t > EV.rn_beer ? [220, -470] : [150, -250], squash: Math.abs(t - EV.rn_zhig) < 0.1 ? 0.05 : 0 }); },
    cam: () => [[S0.rename, 540, 880, -0.04], [EV.rn_all, 540, 840, 0.02], [EV.rn_city, 540, 820, 0.12], [EV.rn_city + 0.6, 560, 900, 0.04], [EV.rn_beer, 700, 1040, 0.06], [S1.rename, 760, 1080, 0.16]]
  };
  TRANS_IN.rename = { a: 0.2, b: 0.35, fx(k, t, A, B) { const e = sm(k), sc = Math.abs(Math.cos(e * Math.PI)), back = e > 0.5;   // жестяная табличка на петле
    scr(() => { ctx.drawImage(back ? B : A, 0, 0); const vis = 1 - Math.abs(e - 0.5) * 1.6; if (vis <= 0) return;
      ctx.save(); ctx.globalAlpha = clamp(vis * 1.6); ctx.translate(540, 960); ctx.scale(Math.max(0.02, sc), 1); ctx.rotate(Math.sin(e * 6) * 0.03);
      ctx.fillStyle = back ? '#c8281e' : '#2e5f8a'; ctx.fillRect(-500, -320, 1000, 640); ctx.strokeStyle = '#f2ead8'; ctx.lineWidth = 18; ctx.strokeRect(-460, -280, 920, 560);
      ctx.fillStyle = '#d8d8d8'; for (const [x, y] of [[-470, -290], [470, -290], [-470, 290], [470, 290]]) { ctx.beginPath(); ctx.arc(x, y, 16, 0, 6.283); ctx.fill(); }
      ctx.fillStyle = '#f8f0d8'; ctx.font = '700 210px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(back ? '1935' : 'САМАРА', 0, 10); ctx.restore(); }); } };
})();
