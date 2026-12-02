/* Выпуск 038 — Лас-Вегас. Сцены (эпохи), годы и подписи, реестры для миров. Загружается после engine/core.js, до tom.js и миров.
   Все времена — от реплик (VO/VD из data.js). Каждый мир-файл w_*.js регистрирует свою сцену:
     DIR[name] = { outfit, light, grade, act(), pose(t,u,base), cam(), hud?(t) }   — режиссура сцены (см. direct.js)
     WORLD[name] = (t, u, cat) => {...}                                               — рисование мира, cat() рисует Тома
     TRANS_IN[name] = { a, b, fx(k, t, A, B), holdA?, runA? }                        — переход В эту сцену (A — прошлая, B — эта)
     EV.*, SHAKES.push(...), KEYW.push(...)                                          — события, тряски, ключевые слова субтитров */
const SUBTITLE = 'Лас-Вегас сквозь время';
const SAT = 1.1;
const BLOOM = 0.12;                                        // свечение только самых ярких мест (12.11.2026: 0.3 давало ореол и мыло); 0 — выключить
const JUICE = 0.2;                                         // «сочность» итогового кадра: +контраст и насыщенность (владелец 12.11.2026)
const PROGRESS = true;                                    // точки «эпоха n/N» вместо шкалы 450 млн лет (для короткой истории; для геологии — убрать)
// const QUESTION = { q: 'КТО ПОСТРОИЛ ВЕГАС?', a: 'ВОДА, РЕЛЬСЫ, ПЛОТИНА, ЗАКОН', at: () => EV.answer };
const HOOK_LINES = ['МАФИЯ', 'ПОСТРОИЛА ВЕГАС?!'];
const QUESTION = { q: 'КТО ПОСТРОИЛ ВЕГАС?', a: 'ВОДА, РЕЛЬСЫ, ПЛОТИНА, ЗАКОН', at: () => EV.answer };
const CHAPTERS = { meadows: ['ГЛАВА 1', 'ОАЗИС'], dam: ['ГЛАВА 2', 'ЗАКОН'], atomic: ['ГЛАВА 3', 'БОМБА'], answer: ['ОТВЕТ', 'КТО ПОСТРОИЛ?'] };
const YR = { hook: ['2026', 'СТРИП'], tunnel: ['', ''], meadows: ['1829', 'ЛУГА'], fort: ['1855', 'МОРМОНЫ'], rail: ['1905', 'ЖЕЛЕЗНАЯ ДОРОГА'], dam: ['1931', 'ПЛОТИНА ГУВЕРА'], flamingo: ['1946', 'ФЛАМИНГО'], atomic: ['1951', 'АТОМНЫЙ ТУРИЗМ'], answer: ['1960', 'ОТВЕТ'], today: ['2026', 'ПАРАДИЗ'], button: ['', ''] };
const SC = SCN.map(([n, a, b]) => [n, a, b, YR[n][0], YR[n][1]]);
const S0 = {}, S1 = {}; SC.forEach(s => { S0[s[0]] = s[1]; S1[s[0]] = Math.min(s[2], DUR); });
const LS = k => VO[k], LE = k => VO[k] + VD[k], LF = (k, f) => VO[k] + VD[k] * f;
const EV = { h2: LS('h2'), hookEnd: Math.min(4.5, LE('h1') - 0.1), portal: LS('x1') + 0.4 };
const SHAKES = [];
const YEARS = { hook: 2026, meadows: 1829, fort: 1855, rail: 1905, dam: 1931, flamingo: 1946, atomic: 1951, answer: 1960, today: 2026 };
const KEYW = ['время!', 'город', 'отмотаем!'];
const DIR = {}, WORLD = {}, TRANS_IN = {};
/* WT('c2', 'московский') — время начала субтитра-фрагмента со словом (без ударений, без учёта регистра и знаков); для синхронизации действий со словами */
const WT = (k, w) => { const n = s => s.toLowerCase().replace(/[^а-яёa-z0-9-]/g, ''); const c = CAPS.find(c => c.key === k && c.words.some(x => n(x) === n(w))) || CAPS.find(c => c.key === k && c.words.some(x => n(x).startsWith(n(w)))); return c ? c.t0 : LS(k); };
