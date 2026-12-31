"""L05: карты Кубы — Natural Earth. python3 episodes/L05-kuba/geo_build.py → geo.js. car — Карибы и пролив (50m), cu — Куба крупно (10m), atl — Атлантика до Урала (50m, СССР одним куском)."""
import json
from pathlib import Path
from shapely.geometry import shape, box, Polygon
from shapely.ops import unary_union
ROOT = Path(__file__).resolve().parents[2]; C = ROOT / 'build/geo_cache'; L = lambda n: json.load(open(C / n))['features']
def rings(g, tol, mn, d=2):
    out = []; g = g.simplify(tol, preserve_topology=True)
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if isinstance(p, Polygon) and p.area >= mn: out.append([[round(x, d), round(y, d)] for x, y in p.exterior.coords])
    return sorted(out, key=len, reverse=True)
A50 = {}; 
for f in L('ne_50m_admin_0_countries.geojson'): A50[f['properties']['ADM0_A3']] = shape(f['geometry']).buffer(0)
CB = box(-100, 7, -58, 36); car = {}
for k, g in A50.items():
    q = g.intersection(CB)
    if q.is_empty: continue
    n = {'USA': 'US', 'MEX': 'MX', 'CUB': 'CU', 'BHS': 'BS', 'VEN': 'VE', 'COL': 'CO', 'JAM': 'JM', 'HTI': 'HT', 'DOM': 'DO'}.get(k, 'X')
    car.setdefault(n, []).extend(rings(q, 0.03, 0.02))
cu = []; gt = []
for f in L('ne_10m_admin_0_countries.geojson'):
    a = f['properties']['ADM0_A3']; 
    if a == 'CUB': cu = rings(shape(f['geometry']).buffer(0), 0.008, 0.003, 3)
    if a == 'USG': gt = rings(shape(f['geometry']).buffer(0), 0.001, 0.0001, 4)
AB = box(-130, 3, 75, 72); SU = 'RUS UKR BLR MDA EST LVA LTU GEO ARM AZE KAZ UZB TKM KGZ TJK'.split()
atl = {'SU': rings(unary_union([A50[k] for k in SU]).buffer(0.02).intersection(AB), 0.12, 0.8, 1), 'CU': rings(A50['CUB'], 0.05, 0.1), 'US': rings(A50['USA'].intersection(AB), 0.1, 0.6, 1), 'TR': rings(A50['TUR'], 0.08, 0.3, 1), 'ES': rings(A50['ESP'].intersection(AB), 0.08, 0.6, 1)}
done = set(SU) | {'CUB', 'USA', 'TUR', 'ESP'}
rest = []
for k, g in A50.items():
    if k in done: continue
    q = g.intersection(AB)
    if not q.is_empty: rest.append(q)
atl['X'] = [r for q in rest for r in rings(q, 0.14, 0.9, 1)]
s = 'const GEOK = ' + json.dumps({'car': car, 'cu': cu, 'gt': gt, 'atl': atl}, separators=(',', ':')) + ';\n'
(ROOT / 'episodes/L05-kuba/geo.js').write_text(s); print(len(s), {k: sum(map(len, v)) for k, v in {**car, **{'a_' + k: v for k, v in atl.items()}}.items()}, len(cu), sum(map(len, cu)), gt[:1])
