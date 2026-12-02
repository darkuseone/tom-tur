/* 039 — сцена `answer` (s7, ОТВЕТ): «Так где комната? Никто не знает: последний след — подвалы, закатанные под Дом Советов.»
   1970-е: разрез Королевской горы — наверху строится Дом Советов (две башни и «голова»), краны, рабочие, асфальтовый каток;
   внизу — засыпанные сводчатые подвалы замка, в одном слабое янтарное свечение и пустые рамы. Том с фонарём в подземном ходе.
   Главный свет — фонарь Тома (тёплый) в холодной темноте подземелья; сверху — серый день. На «где» Том светит в темноту; на «Никто» (EV.answer)
   — плашка-досье «ВЕРСИИ: СГОРЕЛА В 1945? ВЫВЕЗЕНА? В ПОДВАЛАХ?»; на «подвалы» луч выхватывает янтарный отблеск; на «Дом» наверху каток закатывает асфальт. */
(() => {
  const L = KGC.ink, SURF = 1000, GR = 1600;
  EV.an_where = wtk('s7', 'где'); EV.answer = wtk('s7', 'Никто'); EV.an_cell = wtk('s7', 'подвалы,'); EV.an_dom = wtk('s7', 'Дом');
  KEYW.push('знает:', 'Советов.');
  function sky(t) { vgrad(-900, SURF, ['#7a8492', '#a8b0b8', '#d0ccc4'], 1); }
  function surface(t) {                                              // стройка Дома Советов, краны, каток, рабочие
    const k = sm(clamp((t - S0.answer) / 4)) * 0.3 + 0.7; robotK(620, SURF, 0.62, t, { k });
    for (const x of [140, 1120]) { push(x, SURF, 0.8); pencil([[0, 0], [0, -700]], { w: 10, col: '#e8b030', pass2: false }); pencil([[-260, -680], [200, -680]], { w: 8, col: '#e8b030', pass2: false }); pencil([[-220, -680], [-220, -440]], { w: 2, col: '#3a3a3a', pass2: false }); rect(-250, -440, 60, 40, { wash: '#8a8a8a', washA: 1, w: 1.2, col: L }); pop(); }
    rect(-900, SURF - 20, 2900, 24, { wash: '#4a4a4c', washA: 1, w: 2, col: L });
    const rx = lerp(1500, 200, sm(clamp((t - EV.an_dom + 0.3) / 1.4))); push(rx, SURF - 20, 0.8); rect(-80, -140, 160, 90, { wash: '#e8b030', washA: 1, w: 2, col: L }); ell(-120, -50, 60, 60, { wash: '#6a6a6a', washA: 1, w: 2, col: L }); ell(90, -40, 44, 44, { wash: '#3a3a3a', washA: 1, w: 2, col: L }); pop();
    for (let q = 0; q < 5; q++) human(-300 + q * 220 + (q > 2 ? 300 : 0), SURF - 20, 0.5, t, { body: '#4a5a7a', hat: 'helmet', hatCol: q % 2 ? '#e8b030' : '#f4f0e8', legs: '#2a2a3a', armR: q % 2 ? 'up' : 'hold', prop: q === 1 ? 'axe' : undefined, seed: 39700 + q, face: 'calm', flip: q > 2 ? -1 : 1 });
  }
  function under(t) {                                                // толща земли, засыпанные своды, янтарный отблеск, ход Тома
    rect(-900, SURF + 4, 2900, 1600, { wash: '#3a2c20', washA: 1, line: false }); const r = rng(39710); for (let i = 0; i < 80; i++) { ctx.fillStyle = i % 2 ? 'rgba(20,14,8,0.5)' : 'rgba(110,90,60,0.35)'; ctx.fillRect(r() * 2600 - 700, SURF + 20 + r() * 900, 6 + r() * 10, 3 + r() * 4); }
    for (let q = 0; q < 6; q++) rect(-500 + q * 330, SURF + 30 + (q % 2) * 40, 120, 40, { wash: KGC.brickD, washA: 1, w: 1, col: L, rot: (q % 3 - 1) * 0.2 });
    for (let v = 0; v < 3; v++) { const x = 400 + v * 300; shape([[x - 120, SURF + 560], [x - 120, SURF + 330], [x - 70, SURF + 270], [x, SURF + 250], [x + 70, SURF + 270], [x + 120, SURF + 330], [x + 120, SURF + 560]], { wash: '#1a120c', washA: 1, w: 4, col: KGC.brickD });
      blob([[x - 120, SURF + 560], [x - 120, SURF + 420 + v * 30], [x - 40, SURF + 380 + v * 20], [x + 60, SURF + 410], [x + 120, SURF + 390], [x + 120, SURF + 560]], { wash: '#5a4634', washA: 1, w: 1.4, col: L });
      if (v === 1) { const g = t > EV.an_cell ? 0.4 + Math.sin(t * 5) * 0.1 : 0.1; glow(x, SURF + 360, 120, 'rgba(255,170,40,1)', g); rect(x - 40, SURF + 300, 80, 90, { wash: '#2a1a10', washA: 1, w: 3, col: '#c8a040' }); txt('?', x, SURF + 352, 56, { col: KGC.amberL, font: 'Osw' }); } }
    shape([[-900, GR - 160], [-900, GR + 140], [700, GR + 140], [700, GR - 160]], { wash: '#120c08', washA: 1, line: false }); for (let q = 0; q < 10; q++) pencil([[-800 + q * 150, GR - 160], [-800 + q * 150, GR + 140]], { w: 6, col: '#4a3a24', pass2: false }); pencil([[-900, GR - 160], [700, GR - 160]], { w: 8, col: '#4a3a24', pass2: false });
    rect(-900, GR + 140, 2900, 700, { wash: '#2a2018', washA: 1, line: false });
    if (t > EV.an_where - 0.1) { push(390, GR - 230, 1); poly([[0, 0], [700, -260], [700, 120]], { wash: '#ffe0a0', washA: 0.12, line: false }); pop(); }
    lightPool(330, GR + 40, 260, 60, 'rgba(255,200,120,1)', 0.35);
  }
  function versions(t) { if (t < EV.answer - 0.1) return; const k = popK(t, EV.answer - 0.1, 0.3); push(740, 820, 0.8 * k, 0.03); rect(-230, -130, 460, 260, { wash: '#d8c8a0', washA: 1, w: 3, col: L }); rect(-230, -130, 460, 44, { wash: '#a89868', washA: 1, w: 2, col: L }); txt('ВЕРСИИ', 0, -106, 30, { col: L, font: 'Osw' });
    ['СГОРЕЛА В 1945?', 'ВЫВЕЗЕНА?', 'В ПОДВАЛАХ?'].forEach((s, i) => txt(s, 0, -40 + i * 54, 36, { col: i === 2 && t > EV.an_cell ? KGC.brickD : '#3a2a1a', font: 'Osw' })); pop(); }
  function extras(t) {                                              // передний план: корни, балки, крысы, кирпичи, лопата и каска; люди наверху
    push(-260, GR, 1); for (let q = 0; q < 5; q++) line([[0, -700 + q * 120], [140 + q * 30, -660 + q * 140], [200 + q * 20, -560 + q * 140]], { w: 8 - q, col: '#3a2a18', pass2: false }); pencil([[60, -900], [60, 400]], { w: 40, col: '#2a1a10', pass2: false }); pop();
    push(1330, GR, 1); pencil([[0, -900], [0, 400]], { w: 46, col: '#2a1a10', pass2: false }); pencil([[-200, -300], [40, -360]], { w: 26, col: '#3a2416', pass2: false }); pop();
    for (let q = 0; q < 2; q++) { const rx = 560 + q * 140 + Math.sin(t * 2 + q) * 40; push(rx, GR + 120, 0.8, 0, Math.cos(t * 2 + q) > 0 ? 1 : -1); blob([[-30, 0], [-20, -20], [20, -22], [34, -8], [24, 4]], { wash: '#4a4440', washA: 1, w: 1.4, col: L }); line([[-30, -4], [-60, -10], [-80, 0]], { w: 2, col: '#6a5a50', pass2: false }); pop(); }
    push(760, GR + 150, 1); pencil([[-80, 0], [60, -160]], { w: 8, col: '#6a4a2a', pass2: false }); poly([[50, -180], [90, -200], [96, -150], [62, -140]], { wash: '#8a8a8a', washA: 1, w: 1.4, col: L }); blob([[-120, 0], [-110, -40], [-60, -50], [-50, 0]], { wash: '#e8b030', washA: 1, w: 1.6, col: L }); pop();
    for (let q = 0; q < 5; q++) rect(900 + q * 46, GR + 130 - (q % 2) * 20, 42, 20, { wash: KGC.brick, washA: 1, w: 1, col: L, rot: q * 0.3 });
  }
  function extras2(t) {                                             // наверху: прохожие, автобус, флажки стройки; в земле: трубы, кабели, кости-окаменелости
    for (let q = 0; q < 4; q++) human(-500 + q * 180, SURF - 20, 0.46, t, { body: ['#3a4a6a', '#8a3a3a', '#4a6a3a', '#6a5a3a'][q], hat: q % 2 ? 'cap' : 'scarf', hatCol: '#e8e0d0', legs: '#2a2a2a', armR: 'swing', seed: 39730 + q, walk: t * 6, face: 'calm' });
    push(1300, SURF - 20, 0.6); rect(-200, -160, 400, 140, { wash: '#e8c040', washA: 1, w: 2, col: L }); for (let q = 0; q < 5; q++) rect(-180 + q * 72, -140, 56, 50, { wash: '#4a5a6a', washA: 1, w: 1, col: L }); for (const d of [-120, 120]) ell(d, -10, 30, 30, { wash: '#1a1a1a', washA: 1, line: false }); pop();
    pencil([[-900, SURF + 180], [2000, SURF + 200]], { w: 22, col: '#5a5a5a', pass2: false }); pencil([[-900, SURF + 240], [2000, SURF + 230]], { w: 6, col: '#2a2a2a', pass2: false }); pencil([[-900, SURF + 250], [2000, SURF + 250]], { w: 4, col: '#c8282a', pass2: false });
    for (let q = 0; q < 4; q++) { push(-300 + q * 500, SURF + 700, 1, q); ell(0, 0, 30, 12, { wash: '#e8e0d0', washA: 1, w: 1.4, col: L }); pop(); }
  }
  WORLD.answer = (t, u, cat) => { lay(40, () => sky(t)); lay(6, () => surface(t)); lay(1.6, () => under(t)); lay(0.62, () => extras(t)); lay(1.7, () => extras2(t)); lay(1, () => cat()); moodDark(360, GR - 100, 400, 1300, '#000000', 0.3);
    lay(1.3, () => motes(20, [-200, GR - 150, 900, GR + 100], '#c8b088', t, 39720, { sp: 1, vx: 1, sz: 3, a: 0.5, wob: 6 })); };
  DIR.answer = {
    outfit: 'hoodieKG', light: { side: 1, rim: '#ffc870' }, grade: ['#1a120a', 0.06], hud: t => versions(t),
    act: () => [[S0.answer, 'suspicious'], [EV.an_where, 'talk'], [EV.answer, 'sideeye'], [EV.an_cell, 'awe'], [EV.an_dom, 'annoyed']],
    pose: (t, u, b) => Object.assign(b, { x: 300, y: GR + 120, s: 0.95, prop: 'lantern', hand: [190, -300], glow: 0.6, look: t > EV.an_dom ? [0.4, -0.9] : [0.9, -0.3], walk: t < EV.an_where ? t * 6 : 0 }),
    cam: () => [[S0.answer, 560, 1260, 0.14], [EV.an_where, 600, 1280, 0.16], [EV.answer, 560, 1240, 0.1, 'x'], [EV.an_cell, 680, 1280, 0.12], [EV.an_dom, 600, 1060, -0.02, 'x'], [S1.answer, 600, 1060, 0.0]]
  };
  TRANS_IN.answer = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B); scr(() => { const y = lerp(-H, H, e); rect(-20, y, W + 40, H, { wash: KGC.concrete, washA: 1, w: 4, col: KGC.ink }); for (let q = 0; q < 6; q++) rect(80 + q * 160, y + 200, 120, 60, { wash: '#4a4e54', washA: 1, w: 1.4, col: KGC.ink }); }); } };
})();
