/* 038 — сцена `button`: тот же Стрип, что в хуке (window.LQ), — петля. Том показывает телефон: «Вегас построила мафия?
   → ВОДА · РЕЛЬСЫ · ПЛОТИНА · ЗАКОН ✓ · МАФИЯ — ОПОЗДАЛА» с кнопкой «ОТПРАВИТЬ»; на «Пиши город» — «ПОДПИШИСЬ». Одна концовка.
   Здесь же — бейдж-фишка «КТО СТРОИЛ» (сквозная нить) во всех сценах. */
(() => {
  EV.bt_send = wtk('x1', 'Отправь');
  EV.endcard = wtk('x1', 'Пиши');
  KEYW.push('Вегас.', 'отмотаем!');
  const L = VLC.ink;
  function phone(t) { if (t < EV.bt_send - 0.1 || t > EV.endcard - 0.05) return; const k = popK(t, EV.bt_send - 0.1, 0.3); push(740, 1080, 0.95 * k, 0.05);
    rect(-150, -260, 300, 520, { wash: '#1a1a20', washA: 1, w: 4, col: '#000' }); rect(-130, -230, 260, 450, { wash: '#f4f0e8', washA: 1, line: false });
    txt('Вегас построила', 0, -190, 28, { col: L, font: 'Osw' }); txt('мафия?', 0, -152, 30, { col: VLC.red, font: 'Osw' });
    ['ВОДА ✓', 'РЕЛЬСЫ ✓', 'ПЛОТИНА ✓', 'ЗАКОН ✓'].forEach((s, i) => txt(s, 0, -90 + i * 40, 28, { col: '#2a8a4a', font: 'Osw' })); txt('МАФИЯ — ПОЗЖЕ', 0, 82, 24, { col: VLC.red, font: 'Osw' });
    push(0, 180, 1); rect(-100, -26, 200, 52, { wash: '#2a7ad8', washA: 1, w: 2, col: L }); poly([[-60, 0], [-20, -16], [-34, 14]], { wash: '#ffffff', washA: 1, line: false }); txt('ОТПРАВИТЬ', 24, 2, 26, { col: '#ffffff', font: 'Osw' }); pop(); pop(); }
  WORLD.button = (t, u, cat) => { const Q = window.LQ; lay(40, () => Q.sky(t)); lay(14, () => Q.skyline(t)); lay(4, () => Q.street(t)); lay(1, () => { Q.sidewalk(t); cat(); }); lay(0.62, () => Q.front(t));
    lay(2.2, () => motes(18, [-100, 600, 1200, 1500], '#ff8ac8', t, 38060, { sp: 3, vx: 2, sz: 3, a: 0.5, wob: 8 })); };
  DIR.button = {
    outfit: 'hoodieLV', light: { side: 1, rim: '#ff8ac8' }, grade: ['#2a0a3a', 0.05],
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'grin'], [EV.endcard, 'wink']],
    pose: (t, u, b) => Object.assign(b, { x: 330, y: 1680, s: 1.0, look: t > EV.endcard ? [0, 0] : [0.6, -0.4], hand: t > EV.endcard ? [170, -360] : [190, -380], point: t > EV.bt_send && t < EV.endcard }),
    hud: t => phone(t),
    cam: () => [[S0.button, 620, 1380, 0.06], [EV.bt_send, 640, 1360, 0.06], [EV.endcard - 0.1, 600, 1330, 0.02], [EV.endcard + 0.2, 580, 1320, -0.04, 'x'], [DUR, 580, 1320, -0.04]]
  };
  TRANS_IN.button = { a: 0.12, b: 0.3, fx(k, t, A, B) { const e = sm(k); drawBuf(e < 0.5 ? A : B, 1 + Math.sin(e * Math.PI) * 0.08); whiteOut(Math.sin(e * Math.PI) * 0.5, '255,200,235'); } };
  Object.keys(CHIPB).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); chipBadge(t, n); }; });
})();
