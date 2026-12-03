/* 041 — сцена `button` (x1): тот же ночной перекрёсток Сибуя, что в хуке (window.TQ), — петля. Том показывает телефон-«чат»:
   «Токио — самый большой город?» → «ООН 2025: 1 ДЖАКАРТА · 2 ДАККА · 3 ТОКИО» и кнопку «ОТПРАВИТЬ»; на «Пиши город» — «ПОДПИШИСЬ».
   Одна концовка. Здесь же — бейдж «УДАРЫ n/3 · ВСТАЛ» (сквозная нить HITS) во всех сценах. */
(() => {
  EV.bt_send = wtk('x1', 'Отправь');
  EV.endcard = wtk('x1', 'Пиши');
  KEYW.push('город.', 'отмотаем!');
  const L = TKC.ink;
  function phone(t) { if (t < EV.bt_send - 0.1 || t > EV.endcard - 0.05) return; const k = popK(t, EV.bt_send - 0.1, 0.3); push(740, 1080, 0.95 * k, 0.05);
    rect(-150, -260, 300, 520, { wash: '#1a1a20', washA: 1, w: 4, col: '#000' }); rect(-130, -230, 260, 450, { wash: '#f4f0e8', washA: 1, line: false });
    txt('Токио — самый', 0, -190, 28, { col: L, font: 'Osw' }); txt('большой город?', 0, -152, 30, { col: TKC.cin, font: 'Osw' });
    rect(-110, -120, 220, 40, { wash: '#e8e0d0', washA: 1, line: false }); txt('ООН · 2025', 0, -100, 24, { col: '#5a5a5a', font: 'Osw' });
    [['1 ДЖАКАРТА', '#c88a10'], ['2 ДАККА', '#6a6a6a'], ['3 ТОКИО', TKC.cin]].forEach(([s, c], i) => txt(s, 0, -40 + i * 44, 30, { col: c, font: 'Osw' }));
    push(0, 180, 1); rect(-100, -26, 200, 52, { wash: '#2a7ad8', washA: 1, w: 2, col: L }); poly([[-60, 0], [-20, -16], [-34, 14]], { wash: '#ffffff', washA: 1, line: false }); txt('ОТПРАВИТЬ', 24, 2, 26, { col: '#ffffff', font: 'Osw' }); pop(); pop(); }
  WORLD.button = (t, u, cat) => { const Q = window.TQ; lay(40, () => Q.sky(t)); lay(10, () => Q.towers(t)); lay(4, () => Q.crossing(t)); lay(1, () => { Q.walk(t); cat(); }); lay(0.62, () => Q.front(t));
    lay(2.2, () => motes(16, [-100, 600, 1200, 1500], '#ff8ac8', t, 41070, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 })); };
  DIR.button = {
    outfit: 'hoodieTK', light: { side: 1, rim: '#ff8ac8' }, grade: ['#1a0a2a', 0.05],
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'grin'], [EV.endcard, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 330, y: 1680, s: 1.0, look: t > EV.endcard ? [0, 0] : [0.6, -0.4], hand: t > EV.endcard ? [170, -360] : [190, -380], point: t > EV.bt_send && t < EV.endcard }),
    hud: t => phone(t),
    cam: () => [[S0.button, 620, 1380, 0.06], [EV.bt_send, 640, 1360, 0.06], [EV.endcard - 0.1, 600, 1330, 0.02], [EV.endcard + 0.2, 580, 1320, -0.04, 'x'], [DUR, 580, 1320, -0.04]]
  };
  TRANS_IN.button = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1 + Math.sin(e * Math.PI) * 0.08); scr(() => { const a = Math.sin(e * Math.PI); for (let q = 0; q < 8; q++) rect(0, q * 240, W, 120, { wash: [TKC.neonP, TKC.neonC][q % 2], washA: a * 0.6, line: false }); }); } };
  Object.keys(HITS).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); hitBadge(t, n); }; });
})();
