/* 042 — сцена `button` (2026, петля к хуку). Тот же зал бункера-музея (window.SQ), экскурсия, зелёная лампа.
   Том залез на «место Сталина» (кресло с табличкой) — «Сталин тут ни разу, а я — пожалуйста»; на «Отправь самарцу» показывает телефон с сообщением,
   гид грозит указкой, туристы фотографируют (вспышки). На «Пиши» выскакивает «ПОДПИШИСЬ» и висит до конца (одна концовка, хвост 0,8 с).
   Здесь же — бейдж-сквозная нить «ГЕРМОДВЕРЬ» (smBadge из samara.js) во всех сценах эпох. */
(() => {
  const L = SMC.ink, GR = 1560;
  EV.bt_send = wtk('x1', 'Отправь'); EV.bt_bunk = wtk('x1', 'бункере.'); EV.endcard = wtk('x1', 'Пиши');
  KEYW.push('самарцу:', 'бункере.');
  function phone(t) { if (t < EV.bt_send - 0.1 || t > EV.endcard - 0.05) return; const k = popK(t, EV.bt_send - 0.1, 0.3); push(860, 1040, 0.9 * k, 0.06);
    rect(-150, -260, 300, 520, { wash: '#1a1a20', washA: 1, w: 4, col: '#000' }); rect(-130, -230, 260, 450, { wash: '#f4f0e8', washA: 1, line: false });
    rect(-130, -230, 260, 50, { wash: '#2e5f8a', washA: 1, line: false }); txt('Самарцу', 0, -198, 26, { col: '#ffffff', font: 'Osw' });
    rect(-110, -160, 220, 120, { wash: '#dceaf6', washA: 1, w: 1.4, col: '#8aa0b8' }); txt('Ты был в бункере', 0, -118, 24, { col: L, font: 'Osw' }); txt('Сталина? −37 м', 0, -82, 26, { col: SMC.bordo, font: 'Osw' });
    rect(-110, -20, 220, 120, { wash: '#1e2a3a', washA: 1, w: 1.4, col: L }); hatchWheel(0, 40, 44, t * 2, { col: '#8a7040', colD: '#4a3a1c', colL: '#d0b070' });
    push(0, 180, 1); rect(-100, -26, 200, 52, { wash: '#2a7ad8', washA: 1, w: 2, col: L }); poly([[-60, 0], [-20, -16], [-34, 14]], { wash: '#ffffff', washA: 1, line: false }); txt('ОТПРАВИТЬ', 24, 2, 26, { col: '#ffffff', font: 'Osw' }); pop(); pop(); }
  function flashes(t) { for (let q = 0; q < 3; q++) { const tt = (t * 0.9 + q * 0.37) % 1; if (tt < 0.06 && t > EV.bt_bunk - 0.4) { const x = [140, 1200, 1380][q]; glow(x, 1110, 160, 'rgba(255,255,255,1)', 0.8 * (1 - tt / 0.06)); } } }
  WORLD.button = (t, u, cat) => { const Q = window.SQ;
    lay(12, () => Q.wall(t, { pinK: 1 })); lay(8, () => Q.floor(t)); lay(6, () => Q.table(t)); lay(3, () => { Q.visitors(t); flashes(t); });
    lay(1, () => { Q.desk(t); Q.chair(t, 0); Q.door(t, 0); cat(); phone(t); }); lay(0.62, () => Q.roomFront(t));
    lay(2.5, () => motes(26, [200, 500, 800, 1400], '#ffe8b8', t, 42990, { sp: 6, vx: 3, sz: 3, a: 0.5, wob: 10 })); depthFog('#2a1a0e', 0.05); };
  DIR.button = {
    outfit: 'hoodieSMR', light: { side: 1, rim: '#ffd89a' }, grade: ['#2a1a0a', 0.06],
    act: () => [[S0.button, 'smug'], [EV.bt_send, 'grin'], [EV.bt_bunk, 'sideeye'], [EV.endcard, 'wink']],
    pose: (t, u, b) => { const hp = clamp((t - EV.endcard) / 0.4); return Object.assign(b, { x: 700 + 20 * sm(hp), y: lerp(GR - 30, GR - 262, sm(hp)) - Math.sin(hp * Math.PI) * 70, s: 0.86, look: t > EV.endcard ? [0, 0] : [0.5, -0.3], hand: t > EV.endcard ? [-170, -380] : t > EV.bt_send ? [190, -400] : [-160, -300], tailUp: true,
      point: t > EV.endcard, squash: Math.abs(t - S0.button - 0.25) < 0.12 || Math.abs(t - EV.endcard - 0.42) < 0.1 ? 0.05 : 0 }); },
    cam: () => [[S0.button, 640, 1000, 0.02], [EV.bt_send, 680, 980, 0.08], [EV.endcard - 0.1, 640, 1000, 0.02], [EV.endcard + 0.2, 620, 1020, -0.04, 'x'], [DUR, 620, 1020, -0.04]]
  };
  TRANS_IN.button = { a: 0.15, b: 0.3, fx(k, t, A, B) { const e = sm(k);   // гермодверь проворачивается и уводит в музей
    scr(() => { ctx.drawImage(B, 0, 0); ctx.save(); ctx.globalAlpha = 1 - e; ctx.translate(540, 960); ctx.rotate(e * 1.4); ctx.scale(1 + e * 0.6, 1 + e * 0.6); ctx.drawImage(A, -540, -960); ctx.restore();
      push(540, 960, 1 + e * 2, e * 4); ctx.save(); ctx.globalAlpha = Math.sin(e * Math.PI); hatchWheel(0, 0, 260, 0, { col: '#8a7040', colD: '#4a3a1c', colL: '#d0b070' }); ctx.restore(); pop(); }); } };
  // сквозная нить: бейдж «ГЕРМОДВЕРЬ» в каждой эпохе
  Object.keys(SM_STAT).forEach(n => { if (!DIR[n]) return; const h = DIR[n].hud; DIR[n].hud = t => { if (h) h(t); smBadge(t, n); }; });
})();
