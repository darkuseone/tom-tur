/* 039 — сцена `button`: та же площадь на Королевской горе, что в хуке (window.KQ), — петля. Том показывает телефон:
   «Янтарная комната · где? · след — подвалы замка · ищут до сих пор» с кнопкой «ОТПРАВИТЬ»; на «Пиши город» — «ПОДПИШИСЬ». Одна концовка.
   Здесь же — досье «ДЕЛО» (сквозная нить) во всех сценах. */
(() => {
  EV.bt_send = wtk('x1', 'Отправь');
  EV.endcard = wtk('x1', 'Пиши');
  KEYW.push('комнату.', 'отмотаем!');
  const L = KGC.ink;
  function phone(t) { if (t < EV.bt_send - 0.1 || t > EV.endcard - 0.05) return; const k = popK(t, EV.bt_send - 0.1, 0.3); push(740, 1080, 0.95 * k, 0.05);
    rect(-150, -260, 300, 520, { wash: '#1a1a20', washA: 1, w: 4, col: '#000' }); rect(-130, -230, 260, 450, { wash: '#f4f0e8', washA: 1, line: false });
    txt('Янтарная комната', 0, -190, 26, { col: L, font: 'Osw' }); amberPanel(0, -100, 180, 110, t, { shine: 1 }); txt('ГДЕ? НИКТО НЕ ЗНАЕТ', 0, 0, 22, { col: KGC.brickD, font: 'Osw' }); txt('СЛЕД — ПОДВАЛЫ', 0, 40, 24, { col: '#2a5a3a', font: 'Osw' }); txt('ЗАМКА · 1945', 0, 74, 24, { col: '#2a5a3a', font: 'Osw' });
    push(0, 180, 1); rect(-100, -26, 200, 52, { wash: '#2a7ad8', washA: 1, w: 2, col: L }); poly([[-60, 0], [-20, -16], [-34, 14]], { wash: '#ffffff', washA: 1, line: false }); txt('ОТПРАВИТЬ', 24, 2, 26, { col: '#ffffff', font: 'Osw' }); pop(); pop(); }
  WORLD.button = (t, u, cat) => { const Q = window.KQ; lay(40, () => Q.sky(t)); lay(14, () => Q.far(t)); lay(4, () => Q.site(t)); lay(1, () => { Q.ground(t); cat(); }); lay(0.62, () => Q.front(t));
    lay(2.2, () => motes(16, [-100, 600, 1200, 1500], '#ffe8c0', t, 39040, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 })); };
  DIR.button = {
    outfit: 'hoodieKG', light: { side: 1, rim: '#ffd8a0' }, grade: ['#1a2a3a', 0.05],
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'grin'], [EV.endcard, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 330, y: 1680, s: 1.0, look: t > EV.endcard ? [0, 0] : [0.6, -0.4], hand: t > EV.endcard ? [170, -360] : [190, -380], point: t > EV.bt_send && t < EV.endcard }),
    hud: t => phone(t),
    cam: () => [[S0.button, 620, 1380, 0.06], [EV.bt_send, 640, 1360, 0.06], [EV.endcard - 0.1, 600, 1330, 0.02], [EV.endcard + 0.2, 580, 1320, -0.04, 'x'], [DUR, 580, 1320, -0.04]]
  };
  TRANS_IN.button = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1 + Math.sin(e * Math.PI) * 0.08); whiteOut(Math.sin(e * Math.PI) * 0.5, '255,220,160'); } };
  Object.keys(CASE).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); caseBadge(t, n); }; });
})();
