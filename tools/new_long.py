"""Заготовка длинного ролика 16:9 на каркасе последнего длинного (не читать и не копировать файлы руками).
  python3 tools/new_long.py L03-osmany "Османская империя"
Копирует direct.js, transitions.js, lib.js, geo.js + geo_build.py (карта Европы 1919–1945 — под другую тему перестроить), пишет шаблоны
episode.json / scenes.js / lines.json / sound.py-подсказку / script.md / docs/sources/<эп>.md. Сцены sting, unwind, mgm — образцы, печатает, где они."""
import json, shutil, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
if len(sys.argv) < 3: sys.exit(__doc__)
ep, topic = sys.argv[1], sys.argv[2]; d = ROOT / 'episodes' / ep
if not ep.startswith('L'): sys.exit('номер длинного — L03-…; для шортса — tools/new_episode.py')
if d.exists(): sys.exit(f'{d} уже есть')
src = max((p for p in (ROOT / 'episodes').glob('L*') if (p / 'lib.js').exists()), key=lambda p: p.name)
(d / 'voice').mkdir(parents=True)
for f in ['direct.js', 'transitions.js', 'lib.js', 'geo.js', 'geo_build.py']:
    if (src / f).exists(): shutil.copy(src / f, d / f)
g = d / 'geo_build.py'
if g.exists(): g.write_text(g.read_text().replace(src.name, ep))
tail = (src / 'scenes.js').read_text(); a, b = tail.index('const SC = SCN.map'), tail.index('const YEARS ='); c, e = tail.index('const nrm ='), tail.index('const KEYR ='); k, z = tail.index('const KEYW ='), tail.index('const STAMPS =')
(d / 'scenes.js').write_text(f"""/* {ep[:3]} «{topic}» — длинный 16:9. Главы, годы, штампы, субтитры. HUD — engine/long.js (hudL). */
const SUBTITLE = '{topic}';
const SAT = 1.1, BLOOM = 0.12, JUICE = 0.2;
const TL_RANGE = [1900, 2000], TL_TICKS = [1900, 1950, 2000];              // TODO лента времени
const CHAPTERS = {{ /* сцена: ['ГЛАВА 1', 'НАЗВАНИЕ'] */ }};
const YR = {{ hook: ['', ''], sting: ['', ''], unwind: ['', ''], /* сцена: ['ГОД', 'МЕСТО'] */ mgm: ['', ''] }};
""" + tail[a:b] + "const YEARS = { /* сцена: год для ленты */ };\n" + tail[c:e] + "const KEYR = /^(todo)/;                                                     // слова, которые подсвечиваются в субтитрах\n" + tail[k:z] + """const STAMPS = [];                                                            // [время, 'ФАКТ' | 'СЛУХ' | 'ЛЕГЕНДА' | 'ОЦЕНКИ', x, y]
const PINS = [], PINXY = {};                                                  // булавки — только для стиля «расследование»; иначе оставить пустыми
""")
(d / 'episode.json').write_text(json.dumps({'num': ep[:3], 'city': topic, 'long': True, 'size': [1920, 1080], 'style': 'TODO — docs/long-styles.md', 'title': 'TODO', 'hook': 'TODO',
    'pace': {'sentence': 0.42, 'beats': {}}, 'timeline': {'scene_gap': 0.25, 'line_gap': 0.45, 'lead': {}, 'after': {}, 'tail': 6.0, 'tunnel': 1.4, 'pause': {'sting': 2.3, 'unwind': 1.4}},
    'worlds': ['tom2.js', 'tom3.js', 'tom4.js', 'tomside.js', 'ink.js', 'long.js', 'geo.js', 'lib.js', 'board.js', 'w_open.js', 'w_end.js'],
    'scenes': [['hook', ['h1', 'h2']], ['sting', []], ['unwind', []], ['mgm', ['x1', 'x2']]]}, ensure_ascii=False, indent=1))
(d / 'lines.json').write_text(json.dumps({'h1': '[deadpan] TODO', 'h2': '[sly] TODO', 'x1': '[warm] TODO', 'x2': '[playful, to the camera] TODO'}, ensure_ascii=False, indent=1))
(d / 'script.md').write_text(f'# {ep} — {topic}\n\nСтиль: TODO · Вопрос ролика: TODO · Повторяющийся ход: TODO · Доля карты: TODO %\n\n| время | сцена | реплика | текст | картинка (карта / событие) | костюм |\n|---|---|---|---|---|---|\n')
(ROOT / 'docs/sources' / f'{ep}.md').write_text(f'# {ep} — {topic}: факты и источники\n\n| реплика | факт | источник (2+) |\n|---|---|---|\n')
print('создан', d.relative_to(ROOT), '← каркас из', src.name)
for n in ('sting', 'unwind', 'mgm'):
    for f in src.glob('w_*.js'):
        for i, l in enumerate(f.read_text().split('\n'), 1):
            if f'WORLD.{n} =' in l: print(f'образец {n}: {f.relative_to(ROOT)}:{i}')
