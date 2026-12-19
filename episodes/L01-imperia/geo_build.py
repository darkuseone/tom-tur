"""L01: геоданные карты империи — береговые линии (Natural Earth) + примерные исторические границы из регионов admin-1.
  python3 episodes/L01-imperia/geo_build.py  → episodes/L01-imperia/geo.js
GEO.far  — весь континент 1:50m (Аляска и Чукотка перенесены за 180° → долгота +360, чтобы империя была цельной);
GEO.near — Европа 1:10m (Балтика, Крым, Кавказ) с озёрами и реками;
GEO.hist — примерные территории (союзы регионов, shapely): R1700 … R1914, приросты G*, зоны соседей (Швеция 1700, Речь Посполитая и разделы,
           Крымское ханство, Черкесия, Османская империя, юг Сахалина). На экране подпись «границы примерные»."""
import json
from pathlib import Path
from shapely.geometry import shape, mapping, box, Polygon, MultiPolygon
from shapely.ops import unary_union
from shapely import affinity

ROOT = Path(__file__).resolve().parents[2]; C = ROOT / 'build/geo_cache'
A1 = json.load(open(C / 'ne_10m_admin_1_states_provinces.geojson'))['features']
A0F = json.load(open(C / 'ne_50m_admin_0_countries.geojson'))['features']
A0N = json.load(open(C / 'ne_10m_admin_0_countries.geojson'))['features']
LAKES = json.load(open(C / 'ne_10m_lakes.geojson'))['features']
RIV = json.load(open(C / 'ne_10m_rivers_lake_centerlines.geojson'))['features']

R1 = {}
for f in A1:
    p = f['properties']; R1.setdefault(p['adm0_a3'], []).append((p.get('name') or '', p.get('iso_3166_2') or '', shape(f['geometry']).buffer(0)))


def reg(a3, names=None, exclude=()):
    out = [g for n, i, g in R1.get(a3, []) if (names is None or n in names or i in names) and n not in exclude and i not in exclude]
    assert out or names is None, (a3, names)
    return unary_union(out)


def ctry(a3):
    for f in A0N:
        if f['properties']['ADM0_A3'] == a3: return shape(f['geometry']).buffer(0)
    raise KeyError(a3)


def wrap(g):                                                   # западное полушарие (Аляска, восток Чукотки) → долгота +360
    west = g.intersection(box(-180, -90, -100, 90)); east = g.intersection(box(-100, -90, 180, 90))
    return unary_union([east, affinity.translate(west, 360, 0)]) if not west.is_empty else g


RUS_ALL = reg('RUS')
NCAU = ['Krasnodar', 'Adygey', 'Karachay-Cherkess', 'Kabardin-Balkar', 'North Ossetia', 'Ingush', 'Chechnya', 'Dagestan', "Stavropol'"]
FAR_E = ["Primor'ye", 'Amur', 'Yevrey', 'Sakhalin']
CORE_OUT = ['Kaliningrad', 'Leningrad', 'City of St. Petersburg', 'Crimea', 'Sevastopol', 'Tuva', 'Gorno-Altay'] + NCAU + FAR_E
R1700 = unary_union([reg('RUS', exclude=CORE_OUT), reg('UKR', ['Chernihiv', 'Sumy', 'Poltava', 'Kharkiv', 'Kiev', 'Kiev City'])])
SWE1700 = unary_union([ctry('FIN'), ctry('EST'), reg('RUS', ['Leningrad', 'City of St. Petersburg']), reg('LVA', None, exclude=[])  # Лифляндия ≈ север Латвии ниже
                       .intersection(box(20, 56.9, 30, 60)), ctry('SWE')])
G1721 = unary_union([reg('RUS', ['Leningrad', 'City of St. Petersburg']), ctry('EST'), ctry('LVA').intersection(box(20, 56.85, 30, 60))])
R1721 = unary_union([R1700, G1721])
CRIM = unary_union([reg('RUS', ['Crimea', 'Sevastopol']), reg('UKR', ['Kherson'])])
SOUTH = unary_union([CRIM, reg('UKR', ['Mykolayiv', 'Zaporizhzhya', "Dnipropetrovs'k", "Donets'k", "Luhans'k", 'Kirovohrad']),
                     reg('UKR', ['Odessa']).intersection(box(29.6, 40, 35, 50)), reg('RUS', ['Krasnodar', 'Adygey', "Stavropol'"])])
PLC_RU = unary_union([ctry('BLR'), ctry('LTU').difference(reg('LTU', ['Klaipedos'])), ctry('LVA'),
                      reg('UKR', ['Zhytomyr', 'Vinnytsya', "Khmel'nyts'kyy", 'Rivne', 'Volyn', 'Cherkasy'])])
PLC_PR = reg('POL', ['Pomeranian', 'Kuyavian-Pomeranian', 'Greater Poland', 'Masovian', 'Podlachian', 'Warmian-Masurian', 'Łódź'])
PLC_AT = unary_union([reg('POL', ['Lesser Poland', 'Subcarpathian', 'Lublin', 'Świętokrzyskie', 'Silesian']), reg('UKR', ["L'viv", "Ternopil'", "Ivano-Frankivs'k"])])
PLC = unary_union([PLC_RU, PLC_PR, PLC_AT]).difference(ctry('LVA').intersection(box(20, 56.85, 30, 60)))
R1796 = unary_union([R1721, SOUTH, PLC_RU])
G1796 = R1796.difference(R1721)
CPOL = reg('POL', ['Masovian', 'Łódź', 'Lublin', 'Świętokrzyskie', 'Podlachian'])
BESS = unary_union([ctry('MDA'), reg('UKR', ['Odessa']).intersection(box(28, 40, 30.2, 47))])
TRANSC = unary_union([ctry('GEO'), ctry('AZE'), ctry('ARM')])
R1830 = unary_union([R1796, ctry('FIN'), BESS, CPOL, TRANSC])
CIRC = reg('RUS', ['Krasnodar', 'Adygey', 'Karachay-Cherkess', 'Kabardin-Balkar'])
CAUC = reg('RUS', NCAU)
CASIA = unary_union([ctry('KAZ'), ctry('UZB'), ctry('TKM'), ctry('KGZ'), ctry('TJK')])
PROT = unary_union([reg('UZB', ['Bukhoro', 'Navoi', 'Kashkadarya', 'Surkhandarya', 'Khorezm', 'Karakalpakstan'])])   # Бухара и Хива — протектораты
KARS = reg('TUR', ['Kars', 'Ardahan', 'Artvin'])
ALASKA = wrap(reg('USA', ['Alaska']))
SAKH_S = reg('RUS', ['Sakhalin']).intersection(box(140, 40, 150, 50))
R1866 = wrap(unary_union([R1830, CAUC, ctry('KAZ'), reg('UZB', ['Tashkent']), reg('RUS', FAR_E), reg('RUS', ['Tuva', 'Gorno-Altay']).intersection(box(80, 50, 100, 52))]))
R1866 = unary_union([R1866, ALASKA])
R1895 = wrap(unary_union([R1830, CAUC, CASIA, reg('RUS', FAR_E), KARS, reg('RUS', ['Gorno-Altay'])]))
R1914 = R1895.difference(SAKH_S)
OTTO = unary_union([ctry(a) for a in ['TUR', 'BGR', 'MKD', 'ALB', 'BIH', 'SRB', 'KOS', 'MNE', 'SYR', 'IRQ', 'LBN', 'ISR', 'PSX', 'JOR', 'ROU']]).difference(KARS)
JPN = ctry('JPN')
H = dict(R1700=R1700, SWE1700=SWE1700, G1721=G1721, R1721=R1721, CRIM=CRIM, SOUTH=SOUTH, PLC=PLC, PLC_RU=PLC_RU, PLC_PR=PLC_PR, PLC_AT=PLC_AT,
         R1796=R1796, G1796=G1796, R1830=R1830, CAUC=CAUC, CIRC=CIRC, CASIA=CASIA, PROT=PROT, KARS=KARS, ALASKA=ALASKA, SAKH_S=SAKH_S,
         R1866=R1866, R1895=R1895, R1914=R1914, OTTO=OTTO, JPN=JPN, RUS_ALL=wrap(RUS_ALL), FIN=ctry('FIN'), CPOL=CPOL, BESS=BESS, TRANSC=TRANSC)


def rings_of(g, tol, minA):
    g = g.simplify(tol, preserve_topology=True); out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if isinstance(p, Polygon) and p.area >= minA:
            out.append([[round(x, 2), round(y, 2)] for x, y in p.exterior.coords])
        elif isinstance(p, MultiPolygon):
            out += rings_of(p, tol, minA)
    return out


def countries(feats, bb, tol, minA, key='ADM0_A3', name='NAME_RU'):
    out = []
    for f in feats:
        p = f['properties']; g = shape(f['geometry']).buffer(0)
        parts = [g.intersection(box(*bb))]
        if bb[0] < -20: pass
        if p[key] in ('USA', 'RUS', 'CAN'): parts = [g.intersection(box(-30, -45, 180, 85)), affinity.translate(g.intersection(box(-180, -45, -120, 85)), 360, 0)]
        rr = [r for q in parts if not q.is_empty for r in rings_of(q, tol, minA)]
        if rr: out.append([p[key], p.get(name) or p.get('NAME'), rr])
    return out


FAR_BB = (-30, -45, 180, 85)
far = countries(A0F, FAR_BB, 0.07, 0.2)
NBB = (12, 38, 56, 67)
near = countries(A0N, NBB, 0.012, 0.004)
lakes = [[f['properties'].get('name') or '', r] for f in LAKES for r in rings_of(shape(f['geometry']).buffer(0).intersection(box(*NBB)), 0.01, 0.05)]
RN = {'Volga', 'Neva', 'Dnieper', 'Don', 'Neman', 'Daugava', 'Dniester', 'Western Dvina', 'Moskva', 'Vistula', 'Kuban'}
rivers = []
for f in RIV:
    n = f['properties'].get('name') or ''
    if n in RN:
        g = shape(f['geometry']).intersection(box(*NBB)).simplify(0.01)
        for l in (g.geoms if hasattr(g, 'geoms') else [g]):
            if l.geom_type == 'LineString' and len(l.coords) > 1: rivers.append([n, [[round(x, 2), round(y, 2)] for x, y in l.coords]])
hist = {k: rings_of(v, 0.07, 0.05) for k, v in H.items()}
cent = {k: [round(v.representative_point().x, 2), round(v.representative_point().y, 2)] for k, v in H.items()}

GEO = {'far': {'cn': far}, 'near': {'cn': near, 'lakes': lakes, 'rivers': rivers}, 'nearBB': list(NBB), 'hist': hist, 'cent': cent}
out = ROOT / 'episodes/L01-imperia/geo.js'
out.write_text('const GEO = ' + json.dumps(GEO, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(out, out.stat().st_size // 1024, 'KB', {k: sum(len(r) for r in v) for k, v in hist.items()})
