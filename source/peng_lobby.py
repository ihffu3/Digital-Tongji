"""Public side of Pengyuan 7. P2 / 06 and 07.

The ceiling layout and the receiving desk reproduce repeated features of
the photographs. Floor plan, height and the side alcove are illustrative.
Noticeboard and welcome display text are typeset anew.
"""

from pengyuan import *
from residences import oval
from peng_entry import G

Q = Axis(PG(-28.45, 1.57), PG.t)
WA = Axis(Q(-6.187, 6.379), Q.t + pi / 2)
F = 0.196
C = 4.97
palette(
    """
pgplaster=ecece1 pgceil=48aabf pgceramic=f3f2ed pgbare=ddd9d2 pgboard=308db6 pgmid=248296
pgbrightred=e93d33 pgegg=fbebcf pgamber=f5912c pgwelcome=f56d31 pgwarmred=9a1018
pgstem=39622e pglime=668728 pggreen=335e38 pgpetal=d7464a pgpetal2=b61e24
pgvane=858680 pgpush=6c787e pgkiosk=276487 pgslab=ccc9c2 pgedging=baa078
pgcab=e8e5da pgedgeblack=555754 pgsand=e7dfd1 pglabel=9c131b pgpoppy=f49843
"""
)


def letters(a, u, v, z, s, h, m, depth=0.003, label='字牌'):
    return text3('朋园7号楼 · ' + label, s, a(u, v, z), a.t, h, m, G, depth)


def area(x, y, z, w, l, pow):
    if not bpy:
        return
    d = bpy.data.lights.new('七号楼 · 灯带补光', type='AREA')
    d.energy = pow
    d.shape = 'RECTANGLE'
    d.size = w
    d.size_y = l
    d.color = (1.0, 0.943, 0.86)
    ob = bpy.data.objects.new(d.name, d)
    ob.location = Q(x, y, z)
    ob.rotation_euler[2] = Q.t
    collection(G).objects.link(ob)


def hall(b):
    a = Q
    pg(b, a, 0, 6.966, 12.854, 14.171, 0.055, 0.141, 'pgfloorgray')
    for i in range(14):
        pg(b, a, 0, 0.65 + i * 0.991, 12.416, 0.006, F - 0.001, 0.002, 'pgpainted')
    for i in range(13):
        pg(b, a, (i - 6) * 0.992, 7.0, 0.006, 13.92, F - 0.001, 0.002, 'pgpainted')
    pg(b, a, 0, 6.994, 12.854, 14.177, C, 0.314, 'pgceil')
    for side in [-1, 1]:
        pg(b, a, 6.298 * side, 7.068, 0.212, 14.29, 0.117, C - 0.093, 'pgplaster')
        pg(b, a, 6.183 * side, 7.068, 0.046, 14.29, F, 0.102, 'pgbrushed')
        pg(b, a, 6.219 * side, 6.949, 0.293, 14.069, C + 0.33, 0.711, 'pgbatt')
    for y in (0.0, 13.973):
        pg(b, a, 0, y, 12.59, 0.189, 3.695, 2.515, 'pgbatt')
        for x in (-4.72, 4.72):
            pg(b, a, x, y, 3.053, 0.132, F, 3.585, 'pgclear')
            for h in (0.196, 1.389, 2.761, 3.65):
                pg(b, a, x, y, 3.087, 0.175, h, 0.072, 'pganod')
            for u in (-1.52, 0.004, 1.52):
                pg(b, a, x + u, y, 0.067, 0.17, F, 3.55, 'pganod')
        for x in (-1.63, 1.63):
            pg(b, a, x, y, 3.244, 0.06, F + 2.717, 0.815, 'pgclear')
            pg(b, a, x, y, 3.255, 0.18, F + 2.699, 0.083, 'pgalloy')
            for j in (-1, 1):
                pg(b, a, x + j * 1.584, y, 0.13, 0.2, F, 3.52, 'pgalloy')
                u = Axis(a(x + 1.475 * j, y), a.t + j * 0.402 if not y else a.t)
                pg(b, u, -j * 0.727, 0, 1.417, 0.046, F + 0.061, 2.556, 'pgclear')
                for x1 in (0, 1.416):
                    pg(b, u, -j * x1, 0, 0.061, 0.083, F + 0.011, 2.659, 'pgbrushed')
                for h in (0.021, 1.284, 2.573):
                    pg(
                        b,
                        u,
                        -j * 0.724,
                        0,
                        1.479,
                        0.083,
                        F + h,
                        0.097 if h != 1.284 else 0.034,
                        'pgshine' if h != 1.284 else 'pgmint',
                    )
                for k in (-1, 1):
                    for h in (0.83, 1.516):
                        pg(b, u, -j * 1.306, k * 0.073, 0.041, 0.139, F + h, 0.036, 'pgbrushed')
                    b.rod(
                        u(-j * 1.306, k * 0.132, F + 0.776),
                        u(-j * 1.306, k * 0.132, F + 1.631),
                        0.025,
                        'silver',
                        10,
                    )
        pg(b, a, 0, y, 6.529, 0.195, 3.63, 0.116, 'pgalloy')
        pg(b, a, 0, y, 3.82, 0.216, 3.813, 0.396, 'pgmid')
    pg(b, a, 0, 6.946, 12.877, 14.255, 5.295, 0.113, 'pgcement')
    letters(a, 0, -0.123, 4.061, '朋园   7   号楼', 0.256, 'pgceramic', 0.014, '门牌')
    pg(b, a, 0, 1.174, 5.535, 1.43, F + 0.002, 0.013, 'pgmat')
    for i in range(22):
        pg(b, a, 0, 0.504 + 0.062 * i, 5.531, 0.019, F + 0.015, 0.005, 'pgpainted')
    # Light shelf, soffit over the vestibule and the wall return.
    pg(b, a, 0, 1.017, 12.415, 2.066, 3.755, 1.295, 'pgplaster')
    pg(b, a, 0, 2.055, 11.115, 0.012, 3.914, 0.214, 'pgvane')
    for i in range(8):
        pg(b, a, 0, 2.067, 11.124, 0.014, 3.914 + i * 0.028, 0.009, 'pgalloy')
    for x in (-5.0, -2.5, 0.0, 2.5, 5.0):
        pg(b, a, x, 1.29, 0.98, 0.113, 3.748, 0.011, 'pgstrip')
        b.cyl(a(x, 0.675), 0.047, 3.719, 0.056, 'pgstrip')
        for y in (12.164, 3.166, 8.051):
            b.cyl(a(x, y), 0.081, C - 0.076, 0.081, 'pgceramic')
            b.cyl(a(x, y), 0.063, C - 0.087, 0.023, 'pgstrip')
    for x in [-3.343, 0.521, 4.406]:
        pg(b, a, x, 8.045, 0.29, 11.98, C - 0.428, 0.449, 'pgplaster')
        for d in [-1, 1]:
            pg(b, a, x + d * 0.371, 8.041, 0.052, 11.977, C - 0.31, 0.053, 'pgplaster')
    for y in (2.76, 7.013, 11.267, 13.878):
        pg(b, a, 0, y, 12.449, 0.096, 4.389, 0.081, 'pgplaster')
        for x in np.arange(-5.755, 6.15, 2.06):
            pg(b, a, x, y, 0.037, 0.044, 4.42, 0.571, 'pgplaster')
    # The three groups hang below the upper beams on thin rods.
    r = 0.752
    shell = []
    for x, y in [(-4.41, 4.21), (-0.739, 5.723), (3.555, 4.866), (-3.26, 9.061), (2.418, 10.285)]:
        for dx, dy in [(0, 0), (1.5 * r, 0.5 * sqrt(3) * r), (0, sqrt(3) * r)]:
            u = x + dx
            v = y + dy
            shell.append(Polygon([a(u + r * cos(i * pi / 3), v + r * sin(i * pi / 3)) for i in range(6)]))
            for s in (-1, 1):
                b.cyl(a(u + s * r, v), 0.013, 4.21, 0.76, 'pgbright', 6)
    shape = union([p.boundary.buffer(0.053, join_style=2) for p in shell])
    b.solid(shape, 4.146, 0.122, 'pgplaster')
    b.solid(shape.buffer(-0.014, join_style=2), 4.139, 0.011, 'pgstrip')
    for x, y, w, l, power in [
        (-3.81, 5.33, 2.91, 4.17, 277.0),
        (0.026, 5.78, 3.418, 4.21, 219.0),
        (3.512, 4.711, 2.692, 3.457, 188.0),
        (-3.112, 10.661, 3.121, 4.211, 306.0),
        (3.187, 10.24, 3.311, 3.773, 204.0),
    ]:
        area(x, y, 4.077, w, l, power)


def pot(b, a, x, y, z, sc=1.0, seed=12, flowers=False):
    rng = random.Random(seed)

    def pt(u, v, w):
        return a(x + u * sc, y + v * sc, z + w * sc)

    def vase(r, h, d, m, r2):
        b.cyl(a(x, y), r * sc, z + h * sc, d * sc, m, 24, r2 * sc)

    vase(0.16, 0, 0.381, 'pgceramic', 0.217)
    for i in range(8):
        vase(0.173 + i * 0.0055, 0.076 + 0.039 * i, 0.015, 'pglinen', 0.183 + i * 0.0055)
    vase(0.226, 0.369, 0.053, 'pgceramic', 0.223)
    vase(0.192, 0.417, 0.012, 'pgrecess', 0.195)
    for i in range(37):
        angle0 = i * 2.399
        t, s = cos(angle0), sin(angle0)
        reach = rng.uniform(0.228, 0.566) * (1.0 if i < 30 else 0.47)
        height = rng.uniform(0.695, 1.019) if i < 30 else rng.uniform(0.931, 1.243)
        material = rng.choice(['pgstem', 'pgstem', 'pgfresh', 'pglime', 'pggreen'])

        def p(v, u=0.0, lift=0):
            return pt(
                t * v * reach - s * u,
                s * v * reach + t * u,
                0.401 + (height - 0.401) * sin(1.908 * v) - v * v * reach * 0.261 + lift,
            )

        b.rod(pt(0.059 * t, 0.059 * s, 0.422), p(0.309), sc * 0.008, 'pgstem', 5)
        old = None
        w = rng.uniform(0.043, 0.098)
        for j in range(8):
            v = 0.306 + 0.111 * j
            k = sin(pi * j / 7.0) * w + 0.001
            new = (p(v, -k), p(v, 0.0, 0.365 * k), p(v, k))
            if old:
                for h in (0, 1):
                    b.face((old[h], old[h + 1], new[h + 1], new[h]), material, True)
            old = new
    if flowers:
        for i in range(7):
            u = 0.275 * cos(i * 2.39)
            v = 0.228 * sin(i * 2.39)
            h = 0.973 + rng.uniform(0.01, 0.449)
            b.rod(pt(0, 0, 0.426), pt(u, v, h), 0.007 * sc, 'pgstem')
            for k in range(6):
                t = i + k * pi / 3
                b.face(
                    [
                        pt(u, v, h),
                        pt(u + 0.067 * cos(t - 0.67), v + 0.067 * sin(t - 0.67), h + 0.034),
                        pt(u + 0.091 * cos(t), v + 0.091 * sin(t), h + 0.099),
                        pt(u + 0.067 * cos(t + 0.67), v + 0.067 * sin(t + 0.67), h + 0.055),
                    ],
                    'pgpetal' if k % 2 else 'pgpetal2',
                )
            b.rod(pt(u, v, h), pt(u + 0.016, v, h + 0.134), 0.014 * sc, 'pgpeach', 8)


def reception(b):
    a = WA
    # The return at the front of the desk is a raised white worktop.
    pg(b, a, 0, -1.833, 5.112, 1.038, F, 1.086, 'pgcork')
    pg(b, a, 0, -1.834, 5.158, 1.051, F + 1.081, 0.055, 'pgpine')
    pg(b, a, 0, -2.362, 5.092, 0.037, F + 0.008, 0.053, 'pgedging')
    for x in (-2.515, 2.515):
        pg(b, a, x, -1.117, 0.088, 0.484, F, 1.128, 'pgcork')
    for x in (-1.664, -0.831, 0.002, 0.835, 1.668):
        pg(b, a, x, -2.361, 0.008, 0.009, F + 0.076, 1.002, 'pgedging')
    pg(b, a, -1.316, -2.392, 2.616, 0.176, F + 0.363, 1.15, 'pgceramic')
    pg(b, a, -1.316, -2.144, 2.628, 0.719, F + 1.478, 0.087, 'pgbright')
    for i in range(6):
        x = -2.363 + 0.414 * i
        pg(b, a, x, -2.492, 0.361, 0.023, F + 0.975, 0.489, 'pgbrightred' if i % 2 == 0 else 'pgamber')
        for dy in (0.041, 0.392):
            pg(b, a, x, -2.508, 0.327, 0.009, F + 0.977 + dy, 0.019, 'pgpeach')
        letters(a, x, -2.513, F + 1.248, '欢迎新同学！'[i], 0.246, 'pgegg')
    pg(b, a, -1.512, -1.404, 0.818, 0.11, F + 1.216, 0.517, 'pgcarbon')
    pg(b, a, -0.484, -1.416, 0.153, 0.176, F + 1.124, 0.367, 'pgwhite')
    b.rod(a(-0.503, -1.446, F + 1.446), a(-0.697, -1.466, F + 1.749), 0.016, 'pgblack')
    for i in range(5):
        pot(b, a, 0.301 + i * 0.475, -2.062, F + 1.135, 0.443, i + 203, i == 1)
    pot(b, a, 3.163, -0.746, F, 1.11, 129)
    pot(b, a, -3.067, -1.067, F, 1.028, 122, True)
    # Blue noticeboards and a wall clock. Only legible, non-personal
    # headlines are modeled. Short bars represent the smaller type.
    pg(b, a, 0.225, -0.065, 5.742, 0.121, 1.691, 1.128, 'pgboard')
    for x in (-2.62, -0.071, 0.616, 1.57, 2.499, 3.091):
        pg(b, a, x, -0.139, 0.028, 0.048, 1.689, 1.139, 'pgchrome')
    for z in (1.684, 2.81):
        pg(b, a, 0.221, -0.139, 5.743, 0.061, z, 0.024, 'pgchrome')
    for x, z, w, h in [
        (-1.831, 2.168, 0.196, 0.337),
        (-1.48, 2.183, 0.241, 0.324),
        (0.262, 2.274, 0.598, 1.003),
        (1.126, 2.327, 0.717, 0.157),
        (1.126, 2.102, 0.717, 0.157),
        (1.126, 1.887, 0.717, 0.157),
        (2.071, 2.199, 0.673, 0.75),
    ]:
        pg(b, a, x, -0.134, w, 0.015, z - h * 0.5, h, 'pgwhite')
        for j in range(max(1, int(h / 0.076))):
            pg(b, a, x, -0.149, w * (0.64 if j % 3 else 0.56), 0.006, z - h * 0.383 + 0.063 * j, 0.007, 'pgvane')
    for j, h in enumerate(['楼栋公告', '作息时间', '便民服务', '导览']):
        letters(a, [-1.349, 1.092, 2.035, 2.799][j], -0.161, 2.723, h, 0.101, 'pglinen')
    for i in range(9):
        pg(b, a, 2.788, -0.153, 0.449 - 0.047 * (i % 3), 0.008, 1.938 + 0.084 * i, 0.018, 'pgsky')
    letters(a, 2.904, -0.034, 3.159, '7', 3.124, 'pgpanel', 0.019)
    letters(a, 2.035, -0.075, 3.043, '同济朋园', 0.264, 'pgaqua', 0.014)
    for r, d, m in [(0.158, 0.048, 'pgbrushed'), (0.141, 0.057, 'pgwhite')]:
        b.rod(a(-1.216, 0, 3.164), a(-1.216, -d, 3.164), r, m, 36)
    for i in range(12):
        t = i * pi / 6
        b.rod(
            a(-1.216 + 0.101 * cos(t), -0.061, 3.164 + 0.101 * sin(t)),
            a(-1.216 + 0.127 * cos(t), -0.061, 3.164 + 0.127 * sin(t)),
            0.005,
            'pgmat',
        )
    for u, d, m in [(0.110, 0.036, 'pgblack'), (-0.061, 0.049, 'pgmat'), (-0.045, -0.108, 'pgbrightred')]:
        b.rod(a(-1.216, -0.068, 3.164), a(-1.216 + u, -0.069, 3.164 + d), 0.004, 'pgmat' if m == 'pgmat' else m)
    pg(b, a, -3.587, -0.069, 1.601, 0.108, 1.979, 0.68, 'pgstation')
    letters(a, -3.58, -0.146, 2.398, '朋园社区', 0.215, 'pgegg', 0.006)
    letters(a, -3.58, -0.146, 2.166, '服务台', 0.153, 'pgegg', 0.006)


def lobby():
    shell = Body('朋园7号楼 · 门厅外壳和吊灯', G)
    hall(shell)
    shell.save()
    b = Body('朋园7号楼 · 服务台与便民柜', G, {'依据': 'P2 / 06、07，家具位置为示意。'})
    reception(b)
    kiosk(b)
    welcome(b)
    b.save()


def desk_views(cam):
    for n, name, a, p, t, f in [
        (441, '朋园七号楼 · 新生接待处', Q, (3.721, 10.478, 0.833), (-2.282, 4.392, 2.535), 16.279),
        (442, '朋园七号楼 · 六边形吊灯', Q, (-1.39, 11.27, 1.395), (0.118, 5.14, 3.883), 19.11),
        (443, '朋园七号楼 · 爱心驿站', WA, (4.391, -3.336, 1.084), (4.74, -0.462, 1.063), 30.72),
        (444, '朋园七号楼 · 迎新展板', Q, (0.949, 7.24, 1.136), (3.37, 2.618, 1.492), 31.81),
    ]:
        c = cam(str(n) + ' ' + name, a(*p), a(*t), 0, f)
        if c:
            c.data.clip_start = 0.042


def kiosk(b):
    # The front of the cabinet consists of two full-height panels and
    # two banks of three. The symbols are drawn from line segments.
    a = Axis(WA(4.595, -0.061), WA.t)
    D = 0.455

    def stroke(x, z, line, r=0.005, y=-D - 0.017):
        pts = [a(x + u, y, z + v) for u, v in line]
        for p, q in zip(pts, pts[1:]):
            b.rod(p, q, r, 'pglabel', 6)

    def icon(i, x, z):
        def draw(*pts):
            stroke(x, z, pts)

        def ring(u, v, r):
            stroke(x, z, [(u + r * cos(t * pi / 12), v + r * sin(t * pi / 12)) for t in range(25)], 0.0032)

        if i == 0:
            draw((0.0, 0.128), (0.0, -0.071), (0.012, -0.095), (0.036, -0.097), (0.053, -0.074))
            for k in range(-2, 2):
                u = k * 0.062
                points = [(u + 0.062 * t, 0.002 + 0.15 * t * (1.0 - t)) for t in (0.0, 0.29, 0.5, 0.73, 1.0)]
                points.extend(
                    [
                        (u + 0.062 * t, 0.013 + 0.097 * sqrt(max(0.0, 1.0 - ((u + 0.062 * t) / 0.124) ** 2)))
                        for t in (1.0, 0.75, 0.5, 0.25, 0.0)
                    ]
                )
                b.face([a(x + p, -D - 0.018, z + q) for p, q in points], 'pglabel')
        elif i == 1:
            for u in (-0.027, 0.027):
                draw((u - 0.031, 0.083), (u + 0.031, 0.083))
                for s in (-1, 1):
                    draw((u + 0.022 * s, 0.083), (u + 0.012 * s, 0.012), (u, -0.028), (u, -0.096))
                draw((u - 0.015, 0.021), (u + 0.015, 0.021))
        elif i == 2:
            draw(
                (-0.069, -0.055),
                (-0.043, -0.069),
                (0.023, 0.031),
                (0.063, 0.04),
                (0.029, 0.076),
                (-0.018, 0.029),
                (-0.069, -0.055),
            )
            draw((0.031, 0.076), (0.061, 0.087))
            draw((0.071, 0.048), (0.088, 0.067))
        elif i == 3:
            draw((-0.042, 0.067), (0.039, 0.067))
            draw((0, 0.068), (0, -0.053))
            draw((-0.021, -0.062), (-0.021, 0.01), (0.017, 0.01), (0.017, -0.062))
            draw((-0.048, -0.061), (0.039, -0.061))
            draw((0.043, -0.056), (0.065, -0.035), (0.065, 0.046))
        elif i == 4:
            draw((-0.061, -0.056), (-0.073, 0.066), (0.073, 0.066), (0.061, -0.056), (-0.061, -0.056))
            draw((-0.023, 0.047), (0.023, 0.047), (0.023, 0.022), (-0.023, 0.022), (-0.023, 0.047))
            for u in (-0.029, 0.029):
                for h in (-0.013, -0.037):
                    ring(u, h, 0.01)
        elif i == 5:
            draw((-0.058, -0.037), (-0.058, 0.041), (0.058, 0.041), (0.058, -0.037), (-0.058, -0.037))
            draw((-0.021, 0.041), (-0.021, 0.074), (0.021, 0.074), (0.021, 0.041))
            draw((0, 0.027), (0, -0.022))
            draw((-0.023, 0.002), (0.023, 0.002))
        elif i == 6:
            draw((-0.062, -0.039), (0.023, 0.046), (0.032, 0.031), (-0.054, -0.046), (-0.062, -0.039))
            draw((-0.062, 0.066), (0.056, -0.052))
            ring(0.027, 0.024, 0.024)
            ring(0.042, -0.002, 0.024)
        else:
            for u in (-0.035, 0.029):
                draw(
                    (u - 0.018, -0.056),
                    (u - 0.018, 0.019),
                    (u - 0.006, 0.031),
                    (u - 0.006, 0.067),
                    (u + 0.013, 0.067),
                    (u + 0.013, 0.031),
                    (u + 0.019, 0.013),
                    (u + 0.019, -0.056),
                    (u - 0.018, -0.056),
                )
                draw((u - 0.018, 0.006), (u + 0.018, 0.006))
                draw((u - 0.018, -0.024), (u + 0.018, -0.024))

    pg(b, a, 0, -0.203, 2.189, 0.417, F, 0.063, 'pgslab')
    pg(b, a, 0, -0.198, 2.21, 0.425, F + 0.058, 1.36, 'pgedgeblack')
    pg(b, a, 0, -0.216, 2.246, 0.471, F + 1.411, 0.038, 'pgcab')
    pg(b, a, 0, -0.242, 1.417, 0.093, F + 1.447, 0.313, 'pgwarmred')
    pg(b, a, -0.018, -0.297, 0.002, 0.01, F + 1.469, 0.265, 'pgegg')
    letters(a, -0.341, -0.299, F + 1.654, '爱心驿站', 0.116, 'pglinen', 0.004)
    letters(a, -0.341, -0.299, F + 1.527, '小小驿站  大大能量', 0.035, 'pglinen')
    for j in range(6):
        x = 0.094 + (j % 3) * 0.122
        z = F + 1.542 + (j // 3) * 0.118
        pg(b, a, x, -0.297, 0.103, 0.012, z - 0.047, 0.097, 'pgcab')
        letters(a, x, -0.308, z + 0.004, '雨伞药线针筒'[j], 0.067, 'pglabel')
    pg(b, a, 0.539, -0.298, 0.228, 0.012, F + 1.459, 0.292, 'pgegg')
    for i, s in enumerate(['朋 园', '服 务', '社 区']):
        letters(a, 0.539, -0.308, F + 1.691 - 0.083 * i, s, 0.052, 'pglabel')
    labels = [
        ('公益伞', 'Public welfare umbrella'),
        ('拐杖', 'Crutch'),
        ('手电筒', 'Flashlight'),
        ('打气筒', 'Inflator'),
        ('电子秤', 'Electronic scale'),
        ('医药箱', 'Medical box'),
        ('针线包', 'Sewing kit'),
        ('防暑防蚊用品', 'Summer supplies'),
    ]
    for i, (cn, en) in enumerate(labels):
        if i < 2:
            x = -0.751 if not i else -0.137
            z = F + 0.746
            w = 0.689 if not i else 0.526
            h = 1.346
        else:
            x = 0.376 if not i % 2 else 0.867
            z = F + 1.192 - 0.449 * ((i - 2) // 2)
            w = 0.484
            h = 0.441
        pg(b, a, x, -0.422, w, 0.066, z - h * 0.5, h, 'pgcab')
        pg(b, a, x, -D - 0.007, 0.109, 0.025, z + h * 0.5 - 0.035, 0.031, 'pgdark')
        v = z + 0.189 if i < 2 else z + 0.046
        icon(i, x, v)
        v -= 0.158 if i < 2 else 0.107
        letters(a, x, -D - 0.015, v, cn, 0.079 if i != 7 else 0.063, 'pglabel', 0.002)
        letters(a, x, -D - 0.015, v - 0.071, en, 0.037 if not i else 0.042, 'pglabel', 0.002)
    pot(b, a, 1.615, -0.168, F, 1.073, 762, True)


def welcome(b):
    # Temporary display inside the lobby. There are two clear doorways.
    a = Axis(Q(3.644, 2.426), Q.t + pi - 0.179)
    for x in (-1.532, 0.0, 1.532):
        pg(b, a, x, 0, 0.094, 0.579, F, 0.05, 'pgvane')
        pg(b, a, x, 0, 0.038, 0.034, F + 0.05, 0.599, 'pgbrushed')
    n = 20
    for j in range(n):
        t = j / (n - 1)
        colour = [min(255, int(230 + 24 * t)), int(49 + 131 * t), int(36 + 15 * t)]
        name = 'pgSunset' + str(j)
        PALETTE[name] = ''.join('%02x' % k for k in colour)
        pg(b, a, 0, 0, 3.872, 0.086, F + 0.169 + 1.882 * (1 - j / n), 1.882 / n + 0.001, name)
    rng = random.Random(1189)
    for i in range(63):
        x = rng.uniform(-1.84, 1.841)
        z = F + 0.369 + rng.random() * 1.716
        if abs(x) < 1.46 and 0.966 < z < 1.968:
            continue
        b.rod(
            a(x, -0.073, z),
            a(x + 0.031, -0.073, z + 0.091 * rng.uniform(-1.0, 1.0)),
            0.009,
            rng.choice(['pgegg', 'pgamber', 'pgpeach', 'pgstation', 'pglinen']),
        )
    for i in range(4):
        r = 0.583 - i * 0.056
        for j in range(32):

            def p(t):
                return a(-1.236 + r * cos(t), -0.054, F + 0.279 + r * sin(t))

            b.rod(p(pi * j / 32), p(pi * (j + 1) / 32), 0.022, 'pgegg' if not i % 2 else 'pgbrightred')
    for u, v, m in ((0.027, 0.0, 'pgstation'), (0.0, 0.014, 'pgegg')):
        letters(a, u, -0.079 - v, F + 1.479, '你好，新同学', 0.374, m, 0.008, '迎新展板')
    letters(
        a, 0.062, -0.088, F + 1.008, 'T O N G J I    ·    J I A D I N G', 0.094, 'pgceramic', 0.005, '迎新展板'
    )
    for x, m, h, word in [(-1.849, 'pgkiosk', 2.113, '相'), (1.789, 'pgwarmred', 2.271, '遇')]:
        pg(b, a, x, -0.118, 0.508, 0.084, F + 0.015, h, 'pgcab')
        pg(b, a, x, -0.175, 0.459, 0.052, F + 0.28, h - 0.324, m)
        for i in range(3):
            letters(
                a,
                x,
                -0.215,
                F + 1.643 - i * 0.405,
                ('相逢在' if x < 0 else '新朋园')[i],
                0.244,
                'pgegg',
                0.012,
                '立牌',
            )
        b.rod(a(x, -0.088, F + h), a(x, -0.228, F + h), 0.247, 'pgpeach', 28)
        b.rod(a(x, -0.232, F + h), a(x, -0.256, F + h), 0.18, 'pgkiosk', 24)
        letters(a, x, -0.269, F + h + 0.021, word, 0.238, 'pgwhite', 0.011, '立牌')
    for k in (-1, 1):
        for j in (0, 1, 2):
            x = 0.763 + j * 1.412
            b.cyl(Q(k * x, 0.693), 0.24, 3.484, 0.308, 'pgbrightred', 24, 0.119)
            b.cyl(Q(k * x, 0.693), 0.098, 3.218, 0.276, 'pglabel', 24, 0.24)
            b.cyl(Q(k * x, 0.693), 0.039, 3.061, 0.16, 'pgpeach', 8)
