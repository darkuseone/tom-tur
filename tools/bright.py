"""Яркость ролика: не темновато ли (владелец 25.12.2026 про L02). Шкала 0–255: L02 = 79 «темноватый», L01 = 99, шортсы 047–059 = 110–127.
  python3 tools/bright.py <эп>          # до рендера: по кадрам последнего check.sh (build/<эп>/shots/t*.png)
  python3 tools/bright.py <эп> video    # после рендера: build/<эп>/chat.mp4, кадр раз в 2 с
Норма: среднее ≥ 100; тёмных кадров (< 55) ≤ 10 %. Мрачная тема — темнее только трагические сцены, а не весь ролик."""
import re, subprocess, sys
from pathlib import Path
if len(sys.argv) < 2: sys.exit(__doc__)
b = Path(__file__).resolve().parent.parent / 'build' / sys.argv[1]
F = 'scale=160:-1,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-'
def Y(p, pre=''): return [float(x) for x in re.findall(r'YAVG=([\d.]+)', subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-vf', pre + F, '-an', '-f', 'null', '-'], capture_output=True, text=True).stdout)]
if sys.argv[2:] == ['video']: V = [(i * 2, y) for i, y in enumerate(Y(b / 'chat.mp4', 'fps=1/2,'))]
else: V = [(float(p.stem[1:]), Y(p)[0]) for p in sorted(b.glob('shots/t*.png'), key=lambda p: float(p.stem[1:]))]
if not V: sys.exit('нет кадров: сначала tools/check.sh <эп> (или рендер)')
m = sum(y for _, y in V) / len(V); dark = [t for t, y in V if y < 55]
print(f'яркость {m:.0f} (норма ≥ 100), тёмных кадров {len(dark) / len(V):.0%} (норма ≤ 10 %)', '— ok' if m >= 100 and len(dark) <= len(V) * 0.1 else '— ТЕМНО')
if dark: print('тёмные, с:', ', '.join(f'{t:g}' for t in dark[:30]))
