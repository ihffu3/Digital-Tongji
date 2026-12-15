"""山影 · 中央大道分隔绿地。G3/08、PL1/05、S1、S11。
三排的落位、斜率、字区和峰线由两幅实景与卫星图联合估计。单位为米。
近排可数 32 根，另两排的根数、被挡部分、方管截面和灯具细部为推绘。
"""
from math import cos, sin, radians, hypot
from random import Random

from kit import Axis, Body, HI, Polygon, bpy, union

CENTER = (-50.27356, -81.61576)
LAWN = Axis(CENTER, radians(56.5))
ROWS = (
    Axis((-51.45133, -80.83165), 4.13415245),
    Axis((-47.99841, -79.53825), 4.08857327),
    Axis((-51.37095, -84.47738), 4.13655683),
)
BASE = .027
PITCH = 3.59421 / 31
WIDTH, DEPTH = .020, .047
# Each series runs from NE towards SW. Heights are relative to the gravel.
HEIGHTS = (
    (3.615, 3.608, 3.596, 3.583, 3.564, 3.545, 3.527, 3.504,
     3.477, 3.448, 3.420, 3.387, 3.351, 3.314, 3.274, 3.238,
     3.195, 3.139, 3.094, 3.058, 3.019, 2.984, 2.955, 2.933,
     2.916, 2.901, 2.885, 2.869, 2.852, 2.833, 2.821, 2.825),
    (3.108, 3.097, 3.079, 3.050, 3.023, 2.999, 2.977, 2.959,
     2.935, 2.908, 2.891, 2.881, 2.879, 2.887, 2.897, 2.911,
     2.953, 2.979, 3.021, 3.093, 3.178, 3.246, 3.276, 3.341,
     3.422, 3.495, 3.554, 3.595, 3.609, 3.610, 3.624, 3.620),
    (2.788, 2.799, 2.813, 2.833, 2.855, 2.882, 2.917, 2.960,
     3.004, 3.052, 3.101, 3.155, 3.211, 3.269, 3.328, 3.385,
     3.438, 3.490, 3.544, 3.587, 3.617, 3.637, 3.652, 3.657,
     3.653, 3.641, 3.624, 3.599, 3.565, 3.531, 3.489, 3.448),
)
COLUMNS = (
    ((-.76, .676, '自由平等'), (.724, .684, '公正法治')),
    ((-1.128, .798, '富强民主'), (.612, .789, '文明和谐')),
    ((-.762, .668, '爱国敬业'), (.746, .722, '诚信友善')),
)
SPOTS = ((0, -.858, -1.433), (1, .923, 1.138),
         (2, -.487, -1.517), (2, .259, 1.362))


def _local(a, x, y):
    dx, dy = x - a.c[0], y - a.c[1]
    return dx*a.u + dy*a.v, dy*a.u - dx*a.v


def open_grass(x, y):
    # S1 and Wayback 44710 both show lawn between the two carriageways.
    # The street trees on the opposite kerbs remain outside this strip.
    u, v = _local(LAWN, x, y)
    return -21 < u < 41.5 and abs(v) < 14.


def _clearance(x, y):
    d = 1e3
    for a in ROWS:
        u, v = _local(a, x, y)
        d = min(d, hypot(max(0., abs(u)-1.94), max(0., abs(v)-.18)))
    return d


def meadow(x, y, size, height):
    # The cached tufts that would overlap the new beds are returned to
    # the old, now vacant footprint. Reuse their type and orientation.
    if _clearance(x, y) < 1.58*size:
        x, y = x-8.42644, y-14.38424
    u, v = _local(LAWN, x, y)
    mown = max(0., min(1., (22.-abs(u))/7., (8.3-abs(v))/3.8))
    return x, y, height*(1.-.65*mown)


def margins(grade):
    # Narrow mown strips next to the gravel, using the existing grass
    # prefabs. Skip duplicates in the passage shared by two rows.
    placed = []
    rng = Random(10945)
    for a in ROWS:
        for side in (-1, 1):
            for i in range(4):
                x, y = a((i-1.5)*1.072+rng.uniform(-.079, .081), side*.829)
                if any(hypot(x-p, y-q) < .59 for p, q in placed):
                    continue
                placed.append((x, y))
                scale = (rng.uniform(.621, .701), .389, rng.uniform(.241, .364))
                yield rng.randrange(3), ((x, y, grade(x, y)+.004), a.t, scale)


def _letter(b, char, x, z, width):
    from facade import text3
    ob = text3('山影 · 字模', char, (0., 0., 0.), 0., 1., 'redcoat', b.group, 0., True)
    if ob is None:
        return None
    cv = ob.data
    cv.resolution_u = 2
    me = bpy.data.meshes.new_from_object(ob)
    try:
        xy = [v.co[:2] for v in me.vertices]
        xs, ys = zip(*xy)
        dx, dy = max(xs)-min(xs), max(ys)-min(ys)
        x0, y0 = min(xs), min(ys)
        xy = [(x + width*((u-x0)/dx-.5), z + .414*((v-y0)/dy-.5))
              for u, v in xy]
        shapes = [Polygon([xy[j] for j in f.vertices]) for f in me.polygons]
        glyph = union(g for g in shapes if g.is_valid and g.area > 1e-10)
        return glyph.buffer(.0097, quad_segs=1, join_style=2).simplify(.0024)
    finally:
        bpy.data.objects.remove(ob, do_unlink=True)
        bpy.data.meshes.remove(me)
        bpy.data.curves.remove(cv)


def _paint(b, a, row):
    # Map a patch of the inscription onto the two visible sides of
    # each individual tube. Gaps stay empty and no text faces the camera
    # as it moves. Keep the full steel silhouette at all detail levels.
    if not bpy:
        return
    from shapely.geometry import box
    # Oblique projection across the exposed edge. In the two left
    # rows the visible side of a post overlaps the next post.
    span = (.159, .149, PITCH)[row]
    rx, ry = WIDTH*.5, DEPTH*.5
    ox, oy = rx+.0011, ry+.0011  # clear of steel after WebGL quantisation
    for x, width, text in COLUMNS[row]:
        mask = union(_letter(b, c, x, BASE+z, width)
                     for c, z in zip(text, (2.48, 2.012, 1.386, .937)))
        if mask.is_empty:
            continue
        xmin, _, xmax, _ = mask.bounds
        for k in range(32):
            u = (k-15.5)*PITCH
            left, right = u-span*.5, u+span*.5
            if right <= xmin or left >= xmax:
                continue
            split = left + WIDTH
            for side, (lo, hi) in enumerate(((left, split), (split, right))):
                patch = Body('字片', '')
                patch.plane(mask & box(lo, .54, hi, 2.89), 0., 'redcoat')
                points = []
                for s, z, _ in patch.v:
                    t = (s-lo)/(hi-lo)
                    if side == 0:
                        points.append(a(u-rx+t*(rx+ox), -oy, z))
                    else:
                        points.append(a(u+ox, -oy+t*(oy+ry), z))
                b.batch(points, patch.f, 'redcoat')


def _pebble(b, a, rng, x, y, r):
    # Unequal rings and a tilted crown. Sink the lower ring into the
    # sand and keep the bottom open below it.
    material = rng.choice(('ash', 'stone', 'sand', 'plinth', 'rockbase',
                           'rockbase', 'basalt', 'blackmetal'))
    t = rng.random()*6.283
    h = rng.uniform(.34, .72)*r
    w = rng.uniform(.71, 1.05)*r
    pts = []
    for level in (0, 1):
        for i in range(4):
            phase = t + i*1.570796 + level*.225
            s = rng.uniform(.82, 1.11) if not level else rng.uniform(.41, .79)
            z = BASE+h*rng.uniform(.74, 1.19) if level else .012
            pts.append(a(x+r*s*cos(phase), y+w*s*sin(phase), z))
    start = len(b.f)
    b.batch(pts, ((0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6),
                  (3, 0, 4, 7), (4, 5, 6, 7)), material)
    b.smooth.extend(range(start, start+5))


def _gravel(b, a, seed):
    if not HI:
        b.solid(a.r(0, 0, 3.818, .29), -.028, BASE+.028, 'gravel', 'sand', False)
        return
    rng = Random(seed)
    prev = None
    for i in range(28):
        x = (i-13.5)*.1414
        lo, hi = -rng.uniform(.097, .137), rng.uniform(.097, .137)
        end = .034 if i in (0, 27) else 0.
        cur = [a(x, lo-.044, -.012), a(x, lo, BASE-end),
               a(x, hi, BASE-end), a(x, hi+.044, -.012)]
        if prev:
            for j in range(3):
                b.face((prev[j], cur[j], cur[j+1], prev[j+1]), 'sand' if j==1 else 'gravel')
        prev = cur
    for j in (-2, -1, 1, 2):
        for i in range(58):
            x = (i-28.5)*.063 + rng.uniform(-.011, .011)
            y = .056*j + rng.uniform(-.016, .016)
            _pebble(b, a, rng, x, y, rng.uniform(.023, .049))
    for i in range(31):
        _pebble(b, a, rng, (i-15)*PITCH, rng.uniform(-.013, .013), rng.uniform(.023, .036))


def _light(b, a, x, y):
    # Four low tilted housings, individually visible in the G3 view.
    b.block(a(x, y), .152, .091, -.018, .058, 'rockbase', a.t)
    b.block(a(x, y), .05, .038, .034, .088, 'blackmetal', a.t)
    tilt = .43 if y > 0 else -.43
    q = Body('灯壳', '')
    q.block((0, 0), .322, .184, -.028, .056, 'blackmetal')
    q.block((0, 0), .289, .153, .028, .006, 'oillamp')
    q.block((0, 0), .269, .134, .034, .004, 'frosted')
    start = len(b.v)
    b.v.extend(a(x+u, y+v*cos(tilt)-z*sin(tilt), .123+z*cos(tilt)+v*sin(tilt))
               for u, v, z in q.v)
    b.f.extend(tuple(start+k for k in face) for face in q.f)
    b.m.extend(q.m)


def panels(b):
    for row, a in enumerate(ROWS):
        _gravel(b, a, 86450+row)
        for k, h in enumerate(HEIGHTS[row]):
            b.block(a((k-15.5)*PITCH), WIDTH, DEPTH, -.022, h+BASE+.022, 'blackmetal', a.t)
        _paint(b, a, row)
    for row, x, y in SPOTS:
        _light(b, ROWS[row], x, y)


def _photo(camera, name, eye, yaw, pitch, roll, length, lens):
    d = length*cos(pitch)
    aim = (eye[0]+d*cos(yaw), eye[1]+d*sin(yaw), eye[2]+length*sin(pitch))
    ob = camera(name, eye, aim, 0, lens)
    if hasattr(ob, 'rotation_euler'):
        from mathutils import Quaternion
        ob.rotation_euler = (ob.rotation_euler.to_quaternion() @
                             Quaternion((0, 0, 1), -roll)).to_euler()


def view46(camera):
    _photo(camera, '46 山影 · 中央大道', (-69.91809, -95.21495, 1.46557),
           6.87437111, .04855549, -.00166093, 23.89, 36*1760.17032/924)


def views(camera):
    _photo(camera, '545 山影 · 三列峰线', (-57.43663, -86.48973, 1.39876),
           6.72570154, .07257387, -.01116275, 8.68, 36*1129.57524/1024)
    camera('546 山影 · 移步见字', (-54.68, -84.45, 1.64),
           (-51.31, -84.38, 1.852), 0, 25.5)
    camera('547 山影 · 方管与砾石', ROWS[2](1.89, -1.27, .754),
           ROWS[2](.84, 0., .342), 0, 35.)
    camera('548 中央大道 · 隔路望山影', (-37.4, -101.85, 1.73912),
           (*CENTER, 1.822), 0, 54.5)
