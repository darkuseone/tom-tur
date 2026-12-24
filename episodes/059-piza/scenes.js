/* Выпуск 059 — Пиза. Сцены (эпохи), годы и подписи, реестры для миров. Загружается после engine/core.js, до tom.js и миров.
   Все времена — от реплик (VO/VD из data.js). Каждый мир-файл w_*.js регистрирует свою сцену:
     DIR[name] = { outfit, light, grade, act(), pose(t,u,base), cam(), hud?(t) }   — режиссура сцены (см. direct.js)
     WORLD[name] = (t, u, cat) => {...}                                               — рисование мира, cat() рисует Тома
     TRANS_IN[name] = { a, b, fx(k, t, A, B), holdA?, runA? }                        — переход В эту сцену (A — прошлая, B — эта)
     EV.*, SHAKES.push(...), KEYW.push(...)                                          — события, тряски, ключевые слова субтитров */
const SUBTITLE = 'Пиза сквозь время';
const SAT = 1.1;
const BLOOM = 0.12;                                        // свечение только самых ярких мест (12.11.2026: 0.3 давало ореол и мыло); 0 — выключить
const JUICE = 0.2;                                         // «сочность» итогового кадра: +контраст и насыщенность (владелец 12.11.2026)
const PROGRESS = true;                                    // точки «эпоха n/N» вместо шкалы 450 млн лет (для короткой истории; для геологии — убрать)
const QUESTION = { q: 'КТО ЕЁ ДЕРЖИТ?', a: 'ВОЙНЫ!', at: () => EV.answer };
const HOOK_LINES = ['ПОЧЕМУ', 'НЕ ПАДАЕТ?'];
const YR = { hook: ['2026', 'ПИЗА'], tunnel: ['', ''], glina: ['1178', 'СТРОЙКА'], pauza: ['1200-е', 'СТРОЙКА СТОИТ'], banan: ['1272', 'ХИТРОСТЬ'], yadra: ['около 1590', 'ГАЛИЛЕЙ'], pricel: ['1944', 'ПРИЦЕЛ'], zemlya: ['1990', 'ЗАКРЫТО'], answer: ['1178 → 1272', 'РАЗГАДКА'], tryaska: ['1280 → 2026', 'ЗЕМЛЕТРЯСЕНИЯ'], button: ['2026', 'ПИЗА'] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = { h2: LS('h2'), hookEnd: Math.min(4.5, LE('h1') - 0.1), portal: LS('x1') + 0.4 };
const SHAKES = [];
const YEARS = { hook: 2026, glina: 1178, pauza: 1225, banan: 1272, yadra: 1590, pricel: 1944, zemlya: 1990, answer: 1200, tryaska: 1846, button: 2026 };
const KEYW = ['время!', 'город', 'отмотаем!'];
const DIR = {}, WORLD = {}, TRANS_IN = {};
/* WT('c2', 'московский') — время начала субтитра-фрагмента со словом (без ударений, без учёта регистра и знаков); для синхронизации действий со словами */
const WT = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); return c ? c.t0 : LS(k); };
EV.endcard = WT('x1', 'Пиши'); EV.wm_card = DUR - 3.6;
