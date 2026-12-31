# API движка — шпаргалка (читать ВМЕСТО engine/*.js и tom.js)

> Экономия токенов: `engine/tom.js` ≈ 108 КБ, `engine.js` + `core.js` ≈ 25 КБ. Не читать целиком. Здесь всё, что нужно для мира; детали — `grep -n` по имени.

## Холст и время
- Кадр 1080×1920 (`W`, `H`), центр 540/960, пол героя `GY = 1450`. Время `t` — секунды ролика, `u` — от начала сцены. Линия «кипит» по `FRAME` (12/с), движение — 24 к/с.
- Случайность только с зерном: `rng(seed)` → `r()`; `hsh(...числа)` → зерно. «Кипящее» зерно: `rng(hsh(FRAME, k))`, стабильное: `rng(k)`.
- `clamp(x,a=0,b=1)`, `lerp(a,b,k)`, `sm(k)` (smoothstep), `popK(t,t0,d=0.35)` (выскок с отскоком 0→1), `lerpC('#rrggbb','#rrggbb',k)` (props.js).

## Рисование (engine.js)
- `push(x,y,s=1,r=0,fx=1)` / `pop()` — трансформ (толщины линий остаются в экранных px).
- `pencil(pts,{w,col,a,jit,gap:false,pass2:false,taper:false,key})` — карандашная линия. `line(cp,{...,smooth:false})` — через сплайн.
- Формы (контур + заливки): `shape(pts,o)`, `ell(cx,cy,rx,ry,o)`, `blob(cp,o)` (сплайн), `rect(x,y,w,h,o)`, `poly(pts,o)` (core). Опции `o`: `wash` (цвет акварели) `washA`, `fill` (цветной карандаш, дорого), `shade:{gap,a,ang,col}` (штриховка), `line:false`, `w`, `col`, `rot` (для ell). Возвращают `{path, bb}`.
- `hatch(path,bb,{ang,gap,w,col,a,seg})`, `crayon(path,bb,col,o)` — дорого на больших площадях. `wash(path,col,a)`.
- `spline(cp,closed,n)`, `pathOf(pts)`, `bbOf(pts)`, `ellPts(cx,cy,rx,ry,rot,over,n)`.
- `txt(s,x,y,size,{font:'Osw'|'Hand'|'KHand'|'KSign',col,a,align,rot,reveal,bold})` — Osw = Oswald (заголовки), Hand = Caveat (рукопись), KHand = Nanum Pen (хангыль от руки), KSign = Black Han Sans (корейские вывески; `bold:false`).

## Сцена, свет, частицы (core.js)
- `lay(z, fn)` — слой на глубине z (1 = план героя; фон 20–40; средние 3–8; передний план 0.5–0.7). Камера `CAM {x,y,z}` задаётся `DIR.cam`.
- `vgrad(y0,y1,[цвета],a)` — вертикальный градиент на всю ширину; `haze(col,a)` — воздух между слоями; `screenFill(col,a,op)`.
- `glow(x,y,r,col,a,op='lighter')`, `rays(x,y,ang,spread,len,col,a,n,t)`, `motes(n,[x0,y0,x1,y1],col,t,seed,{sp,vx,sz,a,tw,add,wob,stretch})` (снег/пыль/пепел/пузыри), `sil(pts,col,a)` (силуэт без линии), `windows(x,y,w,h,cols,rows,seed,on,cA,cB,a)`, `note(s,x,y,t,t0,t1,col,size,rot,arr)` (рукописная заметка со стрелкой).
- `K` — палитра (ink, amber, ember, brick, stone, water, snow, ice, copper, patina, steel…), `shakeAmt(t)`.
- Буферы переходов: `BUF[0/1]`, `renderTo(canvas, fn)`.

## Переходы (episodes/<эп>/transitions.js)
`drawBuf(c,s,cx,cy,a,op,dx,dy,rot)`, `inCircle(cx,cy,R,fn)`, `inPath(path,fn)`, `ringFX(cx,cy,R,t,cols,a)`, `smear(c,dx,dy,n,base)`, `whiteOut(a,'r,g,b')`, `scr(fn)` — рисовать в экранных координатах.
`TRANS_IN[сцена] = { a, b, fx(k, t, A, B), holdA?, runA? }` — k 0→1 за (a+b) с вокруг S0.сцены; A — прошлая сцена, B — эта.

## Том: `tom(o)` (через DIR.pose; ноги в (x,y), рост ≈ 540·s, голова ≈ y−372·s, плечи ≈ [±64,−232])
`x y s rot flip` · `expr expr2 ek` (смешивание эмоций — приходит из act) · `look:[x,y]` (−1…1) · `hand:[x,y]` `handF:[x,y]` (лапы, локальные) · `point` · `walk` (фаза, напр. `t*8`) · `tilt nod squash` · `chatter frost sweat tailUp` · `watchInHand glow spin` (часы) · `prop` + `propAng`/`propAngF` · `noHat noBlink squint` · `outfit` · `light {side, rim}`.
- **Эмоции (14):** neutral talk shock awe smug sideeye annoyed grin laugh scared cold proud suspicious wink.
- **Костюмы:** 001 — puffer miner astro safari fur explorer dutch victorian sailor iron hoodie; 002 — pufferM diver tulup knyaz kolchuga master painter founder hussar metro hoodieM. Новый костюм: запись в `OUTFIT` + ветка в `costume5` (тело) + `hat5` (шапка); параметры костюма: `pin print capTxt boots mail cuff cuffFur cuffGold slash rolled mitt splash soot long gloves collar detail hat` (grep `OF.<имя>`).
- **Реквизит prop:** coin binoc trowel brush spyglass goblet scroll chisel key medal lantern.

## Режиссура выпуска (каркас 002+: scenes.js / direct.js)
- Реестры: `WORLD[n] = (t,u,cat) => {...; lay(1, () => {...; cat();}) }`, `DIR[n] = { outfit, light, grade:[цвет,сила], act:()=>[[t,эмоция],...], pose:(t,u,b)=>Object.assign(b,{...}), cam:()=>[[t,x,y,z,'x'?],...], hud?(t), afterCat?(t,u,P) }`, `TRANS_IN[n]`.
- Время: `S0.n`/`S1.n` (начало/конец сцены), `LS(k)`/`LE(k)`/`LF(k, доля)` (реплика), `WT(k,'слово')` (фрагмент субтитра со словом), `DUR`. Никаких захардкоженных секунд.
- `EV.<сцена>_<событие> = ...` (звук берёт их через `tools/evdump.cjs`), `SHAKES.push([t0, длит, px])`, `KEYW.push('слово.')` (ровно как в субтитрах, с пунктуацией).
- Камера: `'x'` в ключе — экспо-провал (Spider-Verse), скорость даёт линии и RGB-сдвиг. Панч-зума на KEYW нет (убран с 049 v2: читался как дёрганье).
- HUD (сам): хук (`hook()` в direct.js, текст из episode.json-идеи), табличка года `YR`, шкала, субтитры y≈1588, «ПОДПИШИСЬ» в последнюю секунду. Голова Тома — вне y 1520–1660; верх y 140–380 — под табличку.
- Обложка: `w_cover.js` → `COVER = { scene, t, cam:{x,y,z}, pose:{...}, title:[[строка,цвет],...], size (170), ty (440), badge, sub }` → `node tools/cover.cjs <эп>`. Плашка города — под заголовком; Том и локация — в полосе y 240–1680 (сетка 3:4). render.sh вставляет её первым кадром ролика; в чат — отдельным файлом тоже.

## Инструменты (короткий вывод)
- `tools/check.sh <эп> [t1 t2 …]` — сборка + ошибки + контакт-лист `build/<эп>/shots/sheet.jpg` + мс/кадр одной командой.
- `python3 tools/new_episode.py <NNN-город> "<Город>"` — заготовка выпуска (каркас 002+).
- `python3 tools/libindex.py` → `docs/library.md` — индекс готовых деталей из прошлых миров (что брать за основу).

## Свет (core.js, с 024)
`lightPool(x,y,rx,ry,col,a)` — пятно света на земле/стене · `shaft(x,y,w,len,ang,col,a)` — столб света (ang 0 = вниз) · `castShadow(x,y,w,len,ang,a)` — длинная тень от ног в сторону от света · `moodDark(x,y,r0,r1,col,a)` — затемнение вдали от источника · `depthFog(col,a)` — воздух между планами · `const BLOOM = 0.3` в scenes.js — свечение ярких мест. Рецепт: один главный источник → пятно + лучи + тени от него + темнота вокруг + `DIR.light.rim` в цвет источника.

## Карта-полёт MAPFLY (`engine/mapfly.js`, 047) и общие детали Еревана
- `MAPFLY.fly(t, [[t, lon, lat, z, tilt, rot], …])` → камера; `MAPFLY.base(t, V, {fills:{ISO:[col,k,from]}, labels, mountains, zNear, tint})`; гео — `episodes/<эп>/geo.js` из `tools/geo.py`.
- `stand(V, lon, lat, k, s, fn, {sw})` — поп-ап из бумаги (масштаб не растёт с зумом: умножать на `(V.z/zRef)^p`); `pin`, `route(V, [ll…], k, {bend})`, `badge(x, y, {icon, num, sub, k, s})`, `split(k, fa, fb, {seed})` — рваный сплит, `calendar(x, y, год, k, prev, flip, {sub})`, `meter`, `weather(t, 'clouds'|'dust', a, seed)`, `paper(a)`. Демо — `tools/mapdemo.cjs`.
- Ереван (`episodes/047-yerevan/yerevan.js`): `ararat(x, y, s, t, {...})`, `tuffWall`, `cuneiform(x, y, w, rows, k)`, `stoneCheck(t, t0, x, y, [[строка, цвет, размер]], {head, s})`, `urartuFort`, `armChurch`, `apricotTree`, `carpet`, `fruitBasket`, `karas`, `yerMap(t, cam, {cx, cy, fills})`, `yerDesk(t)`.
- Флаг обложки `COVER_ON` читать функцией во время кадра (`() => typeof COVER_ON !== 'undefined' && COVER_ON`), не при загрузке мира.

## Том v4 (`engine/tom4.js`, сразу после `tom2.js` и `tom3.js` в worlds) — 26.12.2026
- Общий файл с «ТОМ НА ВКУС» (`tom-food/lib/tom4.js`). Пропорции тела — как в `engine/tom.js` (не вытянутые, как в v3); `o.v2` не действует; `noShadow`, `noChain`, `turn`, `PROPS[…].back` работают. Рот — `LIP` из `align.py`, без него — Rhubarb.
- Новые эмоции: sad grave angry think skeptic tender firm excited (к 14 прежним). Рот — `python3 tools/align.py <эп>` после `prep_voice.py`, потом `build_data.py` (сам берёт `align/`, субтитры и `WT` — по точному времени).
- `walkPath(P, t, [[t, x, y], …])` — идёт по пути, шаг привязан к расстоянию, разворот и присед сами; `pawTrail(t, путь, {gap, fade})` — следы; `reachTo(P, X, Y, k, {both, far, noLean})` — лапа к точке кадра без растягивания, корпус и взгляд за ней, `P.reach` — где лапа на самом деле.
- **`engine/tomside.js`** (сразу после `tom4.js`, до `ink.js`; с 061 и L06): `side` 0…1 — корпус в профиль, `lean`, `feet: [[x, y], [x, y]]`, `face: 'camera'` — лицо прямо; `tomRide(P, {seat, bar, pedal, r, a, feet, lean})` — верхом, точки в координатах кадра; `glint` — блик; `TOMX.arm / leg / tail` — предельные длины. Лист — `tools/tomside.cjs`, ворота — `tools/tomcheck.cjs`.
- Стол-карта США: `episodes/L04-usa/table.js` — `TB.view/table/board/piece/on/dash`, `gcard`, `diceRoll`, `chairT`, `flagT`.
- Гостиница «Куба»: `episodes/L05-kuba/kuba.js` — `KM.view/draw/route/dot/ruler` (карта-плакат), `keyK`, `tagK`, `lockK`, `plateK`, `rodK` (толстые дужки при `ink.js`), `KT.*` (переходы), `PK`/`rowK` (люди), `LOBBY.wall`.
