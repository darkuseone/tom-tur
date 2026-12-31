"""L04: США как игровое поле — Natural Earth. Куски = территории, как их присоединяли. python3 episodes/L05-kuba/geo_build.py → geo.js
Границы внутри запада — по водоразделу и рекам (упрощённо): годятся для игрового поля, не для атласа."""
import json
from pathlib import Path
from shapely.geometry import shape, box, Polygon, LineString
from shapely.ops import unary_union
ROOT = Path(__file__).resolve().parents[2]; C = ROOT / 'build/geo_cache'; L = lambda n: json.load(open(C / n))['features']
BB = box(-130, 22.5, -62, 52)
def rings(g, tol, mn):
    out = []; g = g.simplify(tol, preserve_topology=True)
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if isinstance(p, Polygon) and p.area >= mn: out.append([[round(x, 2), round(y, 2)] for x, y in p.exterior.coords])
    return sorted(out, key=len, reverse=True)
ST = {f['properties']['postal']: shape(f['geometry']).buffer(0) for f in L('ne_10m_admin_1_states_provinces.geojson') if f['properties']['adm0_a3'] == 'USA'}
lakes = unary_union([shape(f['geometry']).buffer(0) for f in L('ne_10m_lakes.geojson') if f['properties'].get('name') in ('Lake Superior', 'Lake Michigan', 'Lake Huron', 'Lake Erie', 'Lake Ontario')])
S = {k: v.difference(lakes) for k, v in ST.items()}; U = lambda s: unary_union([S[k] for k in s.split()])
W_ = 'WA OR CA NV ID UT AZ MT WY CO NM'; MISS = {}
riv = {}
for f in L('ne_10m_rivers_lake_centerlines.geojson'):
    n = f['properties'].get('name') or ''
    if n in ('Mississippi', 'Missouri', 'Ohio', 'Rio Grande', 'Arkansas', 'Red', 'Colorado', 'Tennessee'):
        g = shape(f['geometry']).intersection(BB)
        for l in (g.geoms if hasattr(g, 'geoms') else [g]):
            if l.geom_type == 'LineString' and l.length > 0.3: riv.setdefault(n, []).append(l)
div = [(-114.07, 49.2), (-113.2, 47.6), (-112.5, 46.3), (-113.9, 45.6), (-113.3, 44.6), (-111.1, 44.5), (-109.7, 43.4), (-108.9, 42.4), (-107.2, 41.5), (-106.9, 41.0), (-106.1, 40.3), (-105.9, 39.6), (-106.4, 39.2)]
ark = [(-106.4, 39.2), (-105.9, 38.5), (-104.7, 38.25), (-103.0, 38.05), (-101.5, 37.95), (-100.0, 37.75), (-100.0, 36.5)]
east = Polygon(div + ark + [(-60, 36.5), (-60, 60), (-114.07, 60)])                                   # к востоку от водораздела и к северу от Арканзаса
rio = [(-106.4, 39.2), (-107.0, 38.0), (-107.3, 37.6), (-105.9, 37.4), (-105.8, 36.6), (-106.1, 35.8), (-106.6, 35.0), (-106.9, 34.0), (-107.1, 33.2), (-106.55, 31.8)]
texW = Polygon(rio + [(-106.55, 25), (-90, 25), (-90, 36.5), (-100, 36.5)] + ark[::-1])
west = U(W_)
col = U('GA SC NC VA WV MD DE DC PA NJ NY CT RI MA ME NH VT')
mn = S['MN']; mnE = mn.intersection(Polygon([(-95.2, 47.2), (-94.2, 46.6), (-94.2, 45.6), (-93.2, 44.95), (-92.7, 44.7), (-91.2, 43.4), (-80, 43.4), (-80, 50), (-95.2, 50)]))
la = S['LA']; laE = la.intersection(Polygon([(-91.6, 31.05), (-91.2, 30.5), (-91.1, 30.25), (-90.2, 30.2), (-88, 30.3), (-88, 31.5), (-91.6, 31.5)]))
w83 = unary_union([U('TN KY OH IN IL MI WI AL MS'), mnE]); fl = unary_union([S['FL'], laE])
tex = unary_union([S['TX'], west.intersection(texW), S['OK'].intersection(box(-103.1, 36.49, -100, 37.1)), S['KS'].intersection(texW)]).buffer(0)
lou = unary_union([U('AR MO IA OK KS NE SD ND'), la.difference(laE), mn.difference(mnE), west.intersection(east)]).difference(tex).buffer(0)
ore = west.intersection(box(-125, 42, -108, 49.3)).difference(lou).buffer(0)
rest = west.difference(lou).difference(ore).difference(tex).buffer(0)
gad = rest.intersection(Polygon([(-114.8, 32.72), (-113.5, 32.9), (-111.8, 33.3), (-110.3, 33.0), (-109.0, 32.8), (-107.0, 32.0), (-106.4, 31.8), (-106.4, 30), (-115, 30)]))
mex = rest.difference(gad)
fill = lambda g: g.buffer(0.03).buffer(-0.03)
P_ = dict(col=col, w83=w83, lou=lou, fl=fl, tex=tex, ore=ore, mex=mex, gad=gad)
pc = {k: rings(fill(g), 0.045, 0.05) for k, g in P_.items()}
A0 = {f['properties']['ADM0_A3']: shape(f['geometry']).buffer(0).intersection(BB) for f in L('ne_50m_admin_0_countries.geojson')}
out = {'pc': pc, 'cn': [[a, rings(g.difference(lakes) if a == 'CAN' else g, 0.06, 0.05)] for a, g in A0.items() if a != 'USA' and not g.is_empty], 'lakes': rings(lakes, 0.05, 0.1),
  'st': {k: rings(fill(v), 0.04, 0.05) for k, v in S.items() if k not in ('AK', 'HI', 'DC')}, 'riv': {n: [[[round(x, 2), round(y, 2)] for x, y in l.simplify(0.04).coords] for l in ls] for n, ls in riv.items()},
  'ak': rings(ST['AK'].intersection(box(-170, 51, -129, 72)), 0.12, 0.3), 'hi': rings(ST['HI'], 0.03, 0.01)}
P = Path(__file__).parent / 'geo.js'; P.write_text('const GEO = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(P.stat().st_size // 1024, 'KB', {k: (len(v), sum(map(len, v))) for k, v in pc.items()}, [c[0] for c in out['cn']], {n: sum(map(len, l)) for n, l in out['riv'].items()})
