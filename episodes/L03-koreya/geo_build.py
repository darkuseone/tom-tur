"""L03: Корея и соседи — Natural Earth. Провинции = лоскуты чогакпо. python3 episodes/L03-koreya/geo_build.py → geo.js"""
import json
from pathlib import Path
from shapely.geometry import shape, box, Polygon
from shapely.ops import unary_union
ROOT = Path(__file__).resolve().parents[2]; C = ROOT / 'build/geo_cache'; L = lambda n: json.load(open(C / n))['features']
BB = box(98, 18, 156, 56)
def rings(g, tol, mn):
    out = []; g = g.simplify(tol, preserve_topology=True)
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if isinstance(p, Polygon) and p.area >= mn: out.append([[round(x, 3), round(y, 3)] for x, y in p.exterior.coords])
    return out
A0 = {f['properties']['ADM0_A3']: shape(f['geometry']).buffer(0).intersection(BB) for f in L('ne_10m_admin_0_countries.geojson')}
cn = [[a, a, rings(g, 0.03, 0.02)] for a, g in A0.items() if not g.is_empty and a not in ('KOR', 'PRK')]
prov = []; KP = []
for f in L('ne_10m_admin_1_states_provinces.geojson'):
    p = f['properties']
    if p['adm0_a3'] in ('KOR', 'PRK'):
        g = shape(f['geometry']).buffer(0); KP.append(g); big = g.area
        prov.append([p['adm0_a3'], p.get('name') or '', g])
# города-провинции влить в соседей, чтобы лоскуты были крупные
small = [q for q in prov if q[2].area < 0.16]; bigs = [q for q in prov if q[2].area >= 0.16]
for q in small:
    j = min(bigs, key=lambda b: b[2].distance(q[2]) - (0.5 if b[2].buffer(0.02).intersects(q[2]) and b[0] == q[0] else 0)); j[2] = unary_union([j[2], q[2]]).buffer(0.004).buffer(-0.004)
kor = unary_union(KP).buffer(0.006).buffer(-0.006)
out = {'near': {'cn': cn, 'lakes': [], 'rivers': []}, 'kor': rings(kor, 0.012, 0.004), 'prov': [[a, n, rings(g, 0.014, 0.004)] for a, n, g in bigs], 'hist': {}, 'cent': {}}
for f in L('ne_10m_rivers_lake_centerlines.geojson'):
    g = shape(f['geometry']).intersection(box(124, 34, 131, 43)); n = f['properties'].get('name') or ''
    if g.is_empty: continue
    for l in (g.geoms if hasattr(g, 'geoms') else [g]):
        if l.geom_type == 'LineString' and l.length > 0.3: out['near']['rivers'].append([n, [[round(x, 3), round(y, 3)] for x, y in l.simplify(0.01).coords]])
P = Path(__file__).parent / 'geo.js'; P.write_text('const GEO = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(P.stat().st_size // 1024, 'KB', len(out['kor']), [(a, n, sum(map(len, r)), len(r)) for a, n, r in out['prov']], [(n, len(l)) for n, l in out['near']['rivers']])
