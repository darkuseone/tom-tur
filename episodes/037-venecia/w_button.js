/* 037 — сцена `button`: тот же Гранд-канал, что в хуке (window.VQ), — петля. Том на набережной показывает телефон:
   карточка «Сибирская лиственница? → АЛЬПЫ ✓ · ИСТРИЯ ✓» с кнопкой «ОТПРАВИТЬ»; на «Пиши город» Том подмигивает — «ПОДПИШИСЬ»
   на этой фразе. Одна концовка. Здесь же — бейдж «срез сваи» (сквозная нить) во всех сценах. */
(() => {
  EV.bt_send = wtk('x1', 'Отправь');
  EV.endcard = wtk('x1', 'Пиши');
  KEYW.push('сваи.', 'отмотаем!');
  const L = VEC.ink;
  function phone(t) { if (t < EV.bt_send - 0.1 || t > EV.endcard - 0.05) return; const k = popK(t, EV.bt_send - 0.1, 0.3); push(740, 1080, 0.95 * k, 0.05);
    rect(-150, -260, 300, 520, { wash: '#1a1a20', washA: 1, w: 4, col: '#000' }); rect(-130, -230, 260, 450, { wash: '#f4f0e8', washA: 1, line: false });
    txt('Сибирская', 0, -190, 30, { col: L, font: 'Osw' }); txt('лиственница?', 0, -152, 30, { col: L, font: 'Osw' });
    push(0, -60, 1); ell(0, 0, 56, 56, { wash: VEC.larch, washA: 1, w: 2, col: L }); for (let i = 1; i < 5; i++) pencil(ellPts(2, -2, 56 - i * 11, 54 - i * 11, 0, 0, 24), { w: 1.2, col: VEC.wood, pass2: false, gap: false }); pop();
    txt('АЛЬПЫ ✓', 0, 30, 34, { col: '#2a8a4a', font: 'Osw' }); txt('ИСТРИЯ ✓', 0, 72, 30, { col: '#2a8a4a', font: 'Osw' }); txt('СИБИРЬ ✗', 0, 112, 28, { col: VEC.cin, font: 'Osw' });
    push(0, 180, 1); rect(-100, -26, 200, 52, { wash: '#2a7ad8', washA: 1, w: 2, col: L }); poly([[-60, 0], [-20, -16], [-34, 14]], { wash: '#ffffff', washA: 1, line: false }); txt('ОТПРАВИТЬ', 24, 2, 26, { col: '#ffffff', font: 'Osw' }); pop(); pop(); }
  WORLD.button = (t, u, cat) => { const Q = window.VQ; lay(40, () => Q.sky(t)); lay(16, () => Q.far(t)); lay(5, () => Q.banks(t)); lay(3, () => Q.water(t)); lay(1, () => { Q.quay(t); cat(); }); lay(0.6, () => Q.front(t));
    lay(2.2, () => motes(18, [-100, 600, 1200, 1200], '#ffe8c0', t, 37040, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 })); };
  DIR.button = {
    outfit: 'hoodieVE', light: { side: 1, rim: '#ffc890' }, grade: ['#2a1a3a', 0.05],
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'grin'], [EV.endcard, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 330, y: 1680, s: 1.0, look: t > EV.endcard ? [0, 0] : [0.6, -0.4], hand: t > EV.endcard ? [170, -360] : [190, -380], point: t > EV.bt_send && t < EV.endcard }),
    hud: t => phone(t),
    cam: () => [[S0.button, 620, 1380, 0.06], [EV.bt_send, 640, 1360, 0.06], [EV.endcard - 0.1, 600, 1330, 0.02], [EV.endcard + 0.2, 580, 1320, -0.04, 'x'], [DUR, 580, 1320, -0.04]]
  };
  TRANS_IN.button = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1 + Math.sin(e * Math.PI) * 0.08); whiteOut(Math.sin(e * Math.PI) * 0.5, '230,255,250'); } };
  Object.keys(PILE).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); pileBadge(t, n); }; });
})();
