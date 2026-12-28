"""Natural Earth 해안선으로 정적 전장 지도의 경계선을 만든다. 자료 갱신 때만 Python과 Shapely 2가 필요하다."""
import hashlib
import json
import urllib.request
from pathlib import Path
from shapely import Polygon, box, get_parts, make_valid

DIGESTS = {
    '10m': '9b9f584709c119d63fbadf484ce425260497697b7166be7a2fe360e8c0b171a8',
    '110m': 'ead5f68119c49a9250902e7da303bcb209341bbb8fefe7369a439b48b704658a'
}


def land(scale):
    url = f'https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/land-{scale}.json'
    with urllib.request.urlopen(url, timeout=30) as response:
        raw = response.read()
    if hashlib.sha256(raw).hexdigest() != DIGESTS[scale]:
        raise ValueError('원본 변경 확인 필요')
    topo = json.loads(raw)
    sx, sy = topo['transform']['scale']
    tx, ty = topo['transform']['translate']
    arcs = []
    for arc in topo['arcs']:
        x = y = 0
        points = []
        for dx, dy in arc:
            x += dx
            y += dy
            points.append((x*sx+tx, y*sy+ty))
        arcs.append(points)

    def ring(ids):
        result = []
        for idx in ids:
            points = arcs[idx] if idx >= 0 else arcs[~idx][::-1]
            result.extend(points[1:] if result else points)
        return result

    for poly in topo['objects']['land']['geometries'][0]['arcs']:
        shape = Polygon(ring(poly[0]), [ring(hole) for hole in poly[1:]])
        if shape.area > .001:
            yield shape


def paths(polys, bounds, tolerance):
    clip = box(*bounds) if bounds else None
    for poly in polys:
        if clip is not None:
            if not clip.intersects(poly.envelope):
                continue
            if not poly.is_valid:
                poly = make_valid(poly)
            poly = poly.intersection(clip)
        for piece in get_parts(poly.simplify(tolerance, preserve_topology=False)):
            if piece.geom_type != 'Polygon' or piece.area < tolerance**2*2:
                continue
            for edge in [piece.exterior, *piece.interiors]:
                # 0.01도 단위, 꼭짓점 간 차이만 보관한다.
                x = y = 0
                path = []
                for lon, lat in list(edge.coords)[:-1]:
                    a, b = round(lon*100), round(lat*100)
                    path.extend([a-x, b-y])
                    x, y = a, b
                yield path


coasts = list(land('10m'))
regions = [None, [119, 29, 136, 43], [-15, 29, 34, 58]]
layers = []
for bounds in regions:
    rings = list(paths(coasts if bounds else land('110m'), bounds, .025 if bounds else .16))
    layers.append(dict(bounds=bounds, rings=rings))
result = '// Natural Earth · world-atlas 2.0.2. tools/make-coasts.py로 생성.\n'
result += 'export const coasts = ' + json.dumps(layers, separators=(',', ':')) + ';\n'
Path('data/history/coasts.js').write_bytes(result.encode())
print('지도',len(result),[len(layer['rings']) for layer in layers])
