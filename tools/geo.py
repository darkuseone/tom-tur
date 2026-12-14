"""Геоданные для карты-полёта MAPFLY (engine/mapfly.js) — Natural Earth (общественное достояние, атрибуция не нужна).

python3 tools/geo.py <эп> --near lon0,lat0,lon1,lat1 [--far lon0,lat0,lon1,lat1] [--tol 0.01] [--ftol 0.08]
  → episodes/<эп>/geo.js: const GEO = { near: {cn, lakes, rivers}, far: {cn} }
     cn: [[ISO, 'Имя', [[lon,lat],...] ...кольца]], lakes: [[имя, кольцо]], rivers: [[имя, линия]]
  near — 1:10m в рамке места (подробная береговая линия, озёра, реки), far — 1:50m в широкой рамке (континент).
Рамки брать с запасом: камера не должна видеть край рамки (там срез полигонов).
Кэш исходников — build/geo_cache (качается один раз, ≈ 30 МБ, в git не идёт).
"""
import json, sys, argparse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / 'build/geo_cache'
SRC = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/'


def load(name):
    CACHE.mkdir(parents=True, exist_ok=True)
    p = CACHE / f'{name}.geojson'
    if not p.exists() or p.stat().st_size < 1000:
        urllib.request.urlretrieve(SRC + name + '.geojson', p)
    return json.load(open(p))


def clip(ring, bb):                                    # Сазерленд–Ходжмен по прямоугольнику
    x0, y0, x1, y1 = bb
    def cut(pts, inside, inter):
        out = []
        for i in range(len(pts)):
            a, b = pts[i - 1], pts[i]
            ia, ib = inside(a), inside(b)
            if ib:
                if not ia: out.append(inter(a, b))
                out.append(b)
            elif ia: out.append(inter(a, b))
        return out
    def ix(x):
        return lambda a, b: [x, a[1] + (b[1] - a[1]) * (x - a[0]) / ((b[0] - a[0]) or 1e-12)]
    def iy(y):
        return lambda a, b: [a[0] + (b[0] - a[0]) * (y - a[1]) / ((b[1] - a[1]) or 1e-12), y]
    p = ring
    for ins, it in ((lambda q: q[0] >= x0, ix(x0)), (lambda q: q[0] <= x1, ix(x1)), (lambda q: q[1] >= y0, iy(y0)), (lambda q: q[1] <= y1, iy(y1))):
        if not p: break
        p = cut(p, ins, it)
    return p


def clip_line(line, bb):                               # линию — просто разрезать на куски внутри рамки
    x0, y0, x1, y1 = bb; out, cur = [], []
    for q in line:
        if x0 <= q[0] <= x1 and y0 <= q[1] <= y1: cur.append(q)
        elif cur: out.append(cur); cur = []
    if cur: out.append(cur)
    return [c for c in out if len(c) > 1]


def dp(pts, tol):                                      # Дуглас–Пекер без рекурсии (замкнутое кольцо — режем пополам)
    if len(pts) < 4: return pts
    if abs(pts[0][0] - pts[-1][0]) + abs(pts[0][1] - pts[-1][1]) < 1e-9:
        far = max(range(len(pts)), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
        if 0 < far < len(pts) - 1: return dp(pts[:far + 1], tol)[:-1] + dp(pts[far:], tol)
    keep = [False] * len(pts); keep[0] = keep[-1] = True; st = [(0, len(pts) - 1)]
    while st:
        a, b = st.pop(); ax, ay = pts[a]; bx, by = pts[b]; dx, dy = bx - ax, by - ay; L = (dx * dx + dy * dy) ** 0.5 or 1e-12
        best, bi = 0, -1
        for i in range(a + 1, b):
            d = abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / L
            if d > best: best, bi = d, i
        if best > tol: keep[bi] = True; st += [(a, bi), (bi, b)]
    return [p for p, k in zip(pts, keep) if k]


def rings(geom):
    if geom['type'] == 'Polygon': return [geom['coordinates'][0]]
    if geom['type'] == 'MultiPolygon': return [p[0] for p in geom['coordinates']]
    return []


def lines(geom):
    if geom['type'] == 'LineString': return [geom['coordinates']]
    if geom['type'] == 'MultiLineString': return geom['coordinates']
    return []


def inbb(ring, bb):
    xs = [q[0] for q in ring]; ys = [q[1] for q in ring]
    return not (max(xs) < bb[0] or min(xs) > bb[2] or max(ys) < bb[1] or min(ys) > bb[3])


def rnd(r): return [[round(x, 3), round(y, 3)] for x, y in r]


def countries(name, bb, tol, min_area):
    out = []
    for f in load(name)['features']:
        p = f['properties']; rs = []
        for r in rings(f['geometry']):
            if not inbb(r, bb): continue
            xs = [q[0] for q in r]; ys = [q[1] for q in r]
            if (max(xs) - min(xs)) * (max(ys) - min(ys)) < min_area: continue
            c = dp(clip(r, bb), tol)
            if len(c) >= 3: rs.append(rnd(c))
        if rs: out.append([p['ADM0_A3'], p.get('NAME_RU') or p['NAME'], rs])
    return out


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--near', required=True); ap.add_argument('--far')
    ap.add_argument('--tol', type=float, default=0.01); ap.add_argument('--ftol', type=float, default=0.08)
    a = ap.parse_args(); bb = [float(v) for v in a.near.split(',')]
    near = {'cn': countries('ne_10m_admin_0_countries', bb, a.tol, a.tol * a.tol * 4), 'lakes': [], 'rivers': []}
    for f in load('ne_10m_lakes')['features']:
        for r in rings(f['geometry']):
            if inbb(r, bb):
                c = dp(clip(r, bb), a.tol)
                if len(c) >= 3: near['lakes'].append([f['properties'].get('name_ru') or f['properties'].get('name') or '', rnd(c)])
    for f in load('ne_10m_rivers_lake_centerlines')['features']:
        for l in lines(f['geometry']):
            for c in clip_line(l, bb):
                c = dp(c, a.tol)
                if len(c) > 1: near['rivers'].append([f['properties'].get('name_ru') or f['properties'].get('name') or '', rnd(c)])
    G = {'near': near, 'nearBB': bb}
    if a.far:
        fb = [float(v) for v in a.far.split(',')]; G['far'] = {'cn': countries('ne_50m_admin_0_countries', fb, a.ftol, a.ftol * a.ftol * 6)}; G['farBB'] = fb
    s = json.dumps(G, ensure_ascii=False, separators=(',', ':'))
    out = ROOT / 'episodes' / a.ep / 'geo.js'; out.write_text('/* Natural Earth (public domain) — tools/geo.py */\nconst GEO = ' + s + ';\n')
    n = sum(len(r) for c in near['cn'] for r in c[2]); nf = sum(len(r) for c in G.get('far', {}).get('cn', []) for r in c[2])
    print(f'{out.relative_to(ROOT)}: {len(s) // 1024} КБ · near {len(near["cn"])} стран {n} точек, озёр {len(near["lakes"])}, рек {len(near["rivers"])} · far {nf} точек')


if __name__ == '__main__':
    main()
