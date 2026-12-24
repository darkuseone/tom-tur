"""L02: карта Европы 1919–1945 — береговые линии (Natural Earth) + примерные исторические границы из регионов admin-1 (shapely).
  python3 episodes/L02-germaniya/geo_build.py → episodes/L02-germaniya/geo.js.  На экране — подпись «границы примерные»."""
import json, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(ROOT / 'episodes/L01-imperia'))
from shapely.geometry import shape, box, Polygon, MultiPolygon, LineString
from shapely.ops import unary_union
C = ROOT / 'build/geo_cache'; L = lambda n: json.load(open(C / n))['features']
A1, A0, LAK, RIV = L('ne_10m_admin_1_states_provinces.geojson'), L('ne_10m_admin_0_countries.geojson'), L('ne_10m_lakes.geojson'), L('ne_10m_rivers_lake_centerlines.geojson')
BB = box(-14, 32, 62, 72)
R1 = {}
for f in A1:
    p = f['properties']
    if p['adm0_a3'] in ('DEU', 'POL', 'CZE', 'LTU', 'UKR', 'BLR', 'RUS', 'FRA', 'ITA'): R1.setdefault(p['adm0_a3'], []).append((p.get('name') or '', shape(f['geometry']).buffer(0)))
AC = {f['properties']['ADM0_A3']: shape(f['geometry']).buffer(0).intersection(BB) for f in A0}
def reg(a, *n):
    o = [g for m, g in R1[a] if m in n]; assert len(o) >= len(n) - 1, (a, n, len(o)); return unary_union(o)
def U(*g): return unary_union([AC[x] if isinstance(x, str) else x for x in g]).buffer(0.012).buffer(-0.012)
KAL = reg('RUS', 'Kaliningrad'); GP = reg('POL', 'Lower Silesian', 'Opole', 'Lubusz', 'West Pomeranian', 'Warmian-Masurian')
GER = U('DEU', GP, KAL); AUT = AC['AUT']; CZ = AC['CZE']
ring = CZ.difference(CZ.buffer(-0.24)).intersection(box(12, 48, 17.9, 51.2)); SUD = U(ring, reg('CZE', 'Karlovarský', 'Ústecký', 'Liberecký')).buffer(-0.02).buffer(0.02)
KRES = U(reg('UKR', 'Volyn', 'Rivne', "L'viv", "Ternopil'", "Ivano-Frankivs'k"), reg('BLR', 'Brest', 'Grodno'), reg('LTU', 'Vilniaus'))
POL = U(AC['POL'].difference(GP), KRES); POL_E = U(KRES, reg('POL', 'Podlachian')); POL_W = POL.difference(POL_E.buffer(0.01))
USSR = U(AC['RUS'].difference(KAL), AC['UKR'].difference(KRES), AC['BLR'].difference(KRES))
RHL = U(reg('DEU', 'Rheinland-Pfalz', 'Saarland'), reg('DEU', 'Nordrhein-Westfalen').intersection(box(5, 50, 7.6, 52)), reg('DEU', 'Baden-Württemberg').intersection(box(7, 47, 8.5, 50)), reg('DEU', 'Hessen').intersection(box(7, 49, 8.6, 50.6)))
SOV = U('RUS', 'UKR', 'BLR', 'EST', 'LVA', 'LTU', 'MDA'); EU = U(GER, AUT, CZ, 'SVK', POL, 'HUN', 'ROU', 'BGR', 'GRC', 'ALB', 'SRB', 'KOS', 'MNE', 'BIH', 'HRV', 'SVN', 'MKD', 'FRA', 'BEL', 'NLD', 'LUX', 'DNK', 'NOR')
def west(line, extra=()): return Polygon([(-20, 28), (-20, 75)] + line + [(line[-1][0], 28)])
W42 = west([(31, 75), (31.5, 68), (30.5, 62.5), (33.5, 61), (31.6, 60.1), (30.4, 59.85), (31.4, 58.4), (34.2, 56.5), (34.4, 54.6), (36.6, 53.4), (39.1, 51.7), (41.5, 49.8), (44.55, 48.9), (44.4, 46.4), (45.2, 44.2), (43.2, 43.1), (38.2, 44.1), (37.2, 43.5)])
T42 = U(EU, 'ITA', 'FIN', KAL, SOV.intersection(W42))
W43 = west([(31, 75), (31.5, 68), (30.5, 62.5), (33.5, 61), (30.3, 59.8), (31, 57.6), (30.4, 55.4), (30.7, 52.4), (29.6, 50.4), (32.2, 48.6), (33.6, 46.8), (36.8, 46), (36.8, 44)])
S_IT = box(6, 36, 20, 41.5)
T43 = U(EU, AC['ITA'].difference(S_IT), 'FIN', KAL, SOV.intersection(W43))
E44 = west([(25, 75), (27.8, 59.4), (26, 57.4), (23.6, 55.6), (22.8, 54.4), (21.3, 52.4), (21.6, 50.2), (22, 48.4), (21.2, 46.4), (20.2, 45), (19.4, 42)])
T44 = U(GER, AUT, CZ, 'SVK', POL, 'HUN', 'HRV', 'SVN', 'BIH', 'NLD', 'DNK', 'NOR', AC['ITA'].difference(box(6, 36, 20, 44)), 'LVA', 'EST', KAL).intersection(E44)
T45 = U(U(GER, CZ, AUT, 'SVK').intersection(Polygon([(7.4, 47), (8.6, 50), (6.8, 51.6), (6.6, 54), (8, 56), (14.6, 54.4), (14.7, 52.4), (15.6, 51), (18.4, 50), (18, 48.4), (16.8, 46), (9, 46)])), 'NLD', 'DNK', 'NOR', AC['ITA'].difference(box(6, 36, 20, 44.3)), 'SVN', 'HRV')
TEND = U(CZ, AUT.intersection(box(12, 46, 15, 49)), reg('DEU', 'Schleswig-Holstein'), 'DNK', 'NOR')
H = dict(GER=GER, AUT=AUT, CZE=CZ, SUD=SUD, CZR=CZ.difference(SUD), SVK=AC['SVK'], POL=POL, POL_E=POL_E, POL_W=POL_W, USSR=USSR, RHL=RHL, FRA=AC['FRA'], GBR=AC['GBR'], IRL=AC['IRL'], ITA=AC['ITA'], DNK=AC['DNK'], NOR=AC['NOR'], NLD=AC['NLD'], BEL=U('BEL', 'LUX'), MDA=AC['MDA'], HUN=AC['HUN'], ROU=U('ROU', 'MDA'), YUG=U('SRB', 'KOS', 'MNE', 'BIH', 'HRV', 'SVN', 'MKD'), GRC=AC['GRC'], BGR=AC['BGR'], ESP=U('ESP', 'PRT'), CHE=AC['CHE'], SWE=AC['SWE'], FIN=AC['FIN'], BAL=U('EST', 'LVA', AC['LTU'].difference(reg('LTU', 'Vilniaus'))), TUR=AC['TUR'], T42=T42, T43=T43, T44=T44, T45=T45, TEND=TEND)
def rings(g, tol, mn):
    g = g.simplify(tol, preserve_topology=True); out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if isinstance(p, Polygon) and p.area >= mn: out.append([[round(x, 2), round(y, 2)] for x, y in p.exterior.coords])
        elif isinstance(p, MultiPolygon): out += rings(p, tol, mn)
    return out
cn = []
for a, g in AC.items():
    if g.is_empty: continue
    r = rings(g, 0.03, 0.03)
    if r: cn.append([a, a, r])
RN = {'Rhine', 'Rhein', 'Danube', 'Donau', 'Elbe', 'Oder', 'Odra', 'Vistula', 'Wisla', 'Wisła', 'Dnieper', 'Volga', 'Don', 'Seine', 'Dniester', 'Neman', 'Loire', 'Rhône', 'Main', 'Po', 'Neva', 'Labe', 'Duna', 'Dunaj', 'Dunav', 'Dunărea', 'Rhin', 'Rijn', 'Waal'}
riv = []; seen = set()
for f in RIV:
    n = f['properties'].get('name') or ''; seen.add(n)
    if n in RN:
        g = shape(f['geometry']).intersection(BB).simplify(0.02)
        for l in (g.geoms if hasattr(g, 'geoms') else [g]):
            if l.geom_type == 'LineString' and len(l.coords) > 1: riv.append([n, [[round(x, 2), round(y, 2)] for x, y in l.coords]])
lak = [[f['properties'].get('name') or '', r] for f in LAK for r in rings(shape(f['geometry']).buffer(0).intersection(BB), 0.02, 0.12)]
hist = {k: rings(v, 0.035, 0.04) for k, v in H.items()}
cent = {k: [round(v.representative_point().x, 2), round(v.representative_point().y, 2)] for k, v in H.items()}
out = Path(__file__).parent / 'geo.js'; out.write_text('const GEO = ' + json.dumps({'near': {'cn': cn, 'lakes': lak, 'rivers': riv}, 'hist': hist, 'cent': cent}, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(out.stat().st_size // 1024, 'KB', {k: sum(map(len, v)) for k, v in hist.items()}, len(riv), len(lak))
