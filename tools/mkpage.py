"""Собирает страницу выпуска для HyperFrames: build/<эп>/film/ = engine/* + episodes/<эп>/*.js + шрифты, index.html из engine/page.html.
  python3 tools/mkpage.py <эпизод> [папка] [t0 длина]   # папка по умолчанию build/<эп>/film (своя папка — для параллельной работы)
  t0/длина — кусок длинного ролика для рендера кусками (tools/render_long.sh); размер кадра — episode.json "size": [1920, 1080] (по умолчанию 1080×1920)."""
import json, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main(ep, out=None, t0=0.0, cdur=None):
    d = ROOT / 'episodes' / ep; f = Path(out).resolve() if out else ROOT / 'build' / ep / 'film'
    if f.exists(): shutil.rmtree(f)
    f.mkdir(parents=True)
    E = json.load(open(d / 'episode.json')); DUR = json.load(open(d / 'times.json'))['DUR']
    for p in [*(ROOT / 'engine').glob('*.js'), ROOT / 'engine/vendor/gsap.min.js']: shutil.copy(p, f)
    for p in d.glob('*.js'): shutil.copy(p, f)
    for p in (ROOT / 'assets/fonts').glob('*.ttf'): shutil.copy(p, f)
    FPS = E.get('fps') or json.load(open(ROOT / 'tools/config.json'))['render'].get('fps', 24)
    w, h = E.get('size') or [1080, 1920]; cdur = cdur or round(DUR - t0, 3)
    html = (ROOT / 'engine/page.html').read_text().replace('__DUR__', str(DUR)).replace('__FPS__', str(FPS)).replace('__CDUR__', str(cdur)).replace('__T0__', str(t0)).replace('__W__', str(w)).replace('__H__', str(h))
    html = html.replace('__WORLDS__', ''.join(f'<script src="{w}"></script>' for w in E['worlds']))
    (f / 'index.html').write_text(html)
    print(f, 'DUR', DUR)


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    a = sys.argv
    main(a[1], a[2] if len(a) > 2 else None, float(a[3]) if len(a) > 3 else 0.0, float(a[4]) if len(a) > 4 else None)
