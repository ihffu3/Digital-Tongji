"""The entrance court shared by Pengyuan 6 and 7.

Two ground-level photo matches complement the aerial pair. The garden,
circulation, landing level and furniture locations are visual inferences.
"""

from pengyuan import *

G = CP + '/七号楼入口与门厅'
palette(
    """
pggate=c7c7c2 pgjoint=989893 pgbatt=dddcd6 pgbutt=858784 pgshine=d4d5d4
pgsteel=7f8891 pgblack=242a2c pgmat=4c5658 pgfloorgray=a7a7a4 pgstair=b1afa8
pgglyph=f3c35e pgmaint=61705e pgspot=fcf7d7 pgLED=fff8ea pgled=fff8ea
pganod=535d61 pgedge=dcaf52 pgpainted=8f9496 pgshadowline=4e5556
pgverm=bd5939 pgvinyl=e1e0dd pgmark=ece3ae pgguided=7f8f85 pgtop=aaaaa6
pgaqua=258e97 pgdeep=15536a pgsky=58b8cb pgblueboard=57a4c1 pgpanel=5fbbcc pglinen=f3f1e8 pgcork=e6bf88
pgpeach=f1b657 pgruby=ab3634 pgstation=8e2b2b pgfresh=5d8a4a pgfresh2=87ad53
"""
)
Y = -5.46
LEFT = section['left']
RIGHT = section['right']
HEAD = section['lintel']
TOP = section['top']
DY = section['tile']
BASE = 0.171


def B(b, x, y, l, w, z, h, m):
    pg(b, PG, x, y, l, w, z, h, m)


def rail(b, x, y, z, X, U, Z, r=0.024, m='pgsteel', n=8):
    b.rod(PG(x, y, z), PG(X, U, Z), r, m, n)


def sign(b):
    # Stone courses continue up and over the portal. In the photograph
    # the letters are raised individually on the cladding.
    first = -48.176
    B(b, (LEFT + first) / 2, Y + 0.414, LEFT - first, 0.824, 0.114, HEAD - 0.114, 'pggate')
    B(b, (first + RIGHT) / 2, Y + 0.414, RIGHT - first, 0.824, HEAD, TOP - HEAD, 'pggate')
    B(b, (first + RIGHT) / 2, Y + 0.416, RIGHT - first, 0.876, TOP, 0.044, 'pgbatt')
    for i in range(-7, 5):
        z = HEAD + DY * i
        x1 = LEFT if i < 0 else RIGHT
        B(b, (first + x1) / 2, Y - 0.009, x1 - first, 0.021, z - 0.007, 0.014, 'pgjoint')
        B(b, (first + x1) / 2, Y - 0.008, x1 - first, 0.024, z + 0.004, 0.007, 'pgbatt')
    for t in range(-11, 9):
        u = LEFT + 1.466 * t
        if u < first or u > RIGHT:
            continue
        z = 0.128 if u <= LEFT else HEAD
        B(b, u, Y - 0.006, 0.012, 0.014, z, TOP - z, 'pgbutt')
        B(b, u + 0.009, Y - 0.015, 0.006, 0.013, z, TOP - z, 'pgbatt')
    B(b, first + 0.147, 0.613, 0.737, 12.444, 0.125, TOP - 0.125, 'pggate')
    B(b, RIGHT + 0.857, Y + 1.029, 1.724, 2.045, 0.139, PGB - 0.753, 'pggate')
    for z in np.arange(0.659, 9.12, DY):
        B(b, RIGHT + 0.857, Y - 0.008, 1.716, 0.025, z, 0.013, 'pgjoint')
        B(b, RIGHT - 0.009, Y + 1.029, 0.025, 2.046, z, 0.013, 'pgjoint')
    B(b, -22.281, -4.275, 0.764, 0.811, 0.176, PGB - 0.821, 'pgbatt')
    for x, z, word, size in [
        (-37.107, 3.153, '朋园', 0.59),
        (-36.035, 2.989, '7', 1.844),
        (-34.981, 2.623, '号楼', 0.524),
    ]:
        ob = text3('朋园7号楼 · 门牌', word, PG(x, Y - 0.093, z), PG.t, size, 'pgglyph', G, 0.041)
        if ob and word == '7':
            ob.scale.x = 1.24


def steps(b):
    x0 = -25.062
    z0 = 0.219
    rise = 0.1695
    step = 0.317
    n = 26
    z1 = z0 + n * rise
    x1 = x0 + n * step
    # The flight nearest the viewer has risers with light stone nosings.
    for j in range(n):
        x = x0 + (j + 0.5) * step
        z = z0 + (j + 1) * rise
        B(b, x, -2.251, step + 0.018, 2.048, z0 - 0.017, z - z0 + 0.017, 'pgstair')
        B(b, x - 0.061, -2.251, step - 0.071, 2.031, z, 0.021, 'pgbatt')
        B(b, x - 0.132, -2.251, 0.027, 2.044, z + 0.021, 0.008, 'pgbutt')
    B(b, x0 - 1.263, -1.343, 2.582, 4.448, 0.167, z0 - 0.166, 'pgstair')
    B(b, x1 + 0.712, -1.363, 1.445, 4.044, z1 - 0.212, 0.212, 'pgstair')
    for y in (-3.248, -2.318, -1.255):
        rail(b, x0 - 0.093, y, z0 + 1.091, x1 + 0.029, y, z1 + 1.091, 0.036, 'silver', 10)
        if y != -2.318:
            for d in (0.297, 0.586, 0.763):
                rail(b, x0, y, z0 + d, x1, y, z1 + d, 0.014, 'pgsteel', 6)
        for j in range(0, n + 1, 3):
            z = z0 + j * rise
            rail(b, x0 + step * j, y, z + 0.032, x0 + step * j, y, z + 1.086, 0.022, 'pgsteel')
    for y in [-3.286, 0.586]:
        for h, m, r in [(0.261, 'pgsteel', 0.025), (0.649, 'pgsteel', 0.019), (1.091, 'silver', 0.039)]:
            rail(b, x1, y, z1 + h, x1 + 1.402, y, z1 + h, r, m)
        for dx in [0.023, 1.339]:
            rail(b, x1 + dx, y, z1, x1 + dx, y, z1 + 1.09, 0.028)
    escalator(b, x0 - 0.184, -0.315, z0, x1, z1)


def escalator(b, x0, y, z0, x1, z1):
    def panel(a, b0, m, offset=0.0):
        b.face(
            [
                PG(x0, y + a, z0 + offset),
                PG(x1, y + a, z1 + offset),
                PG(x1, y + b0, z1 + offset),
                PG(x0, y + b0, z0 + offset),
            ],
            m,
        )

    panel(-0.772, 0.772, 'pgsteel', -0.274)
    for s in (-1, 1):
        yt = y + s * 0.773

        # Glazed skirt, stainless stringer, belt and rounded lower newel.
        def side(d0, d1, m):
            b.face([PG(x0, yt, z0 + d0), PG(x1, yt, z1 + d0), PG(x1, yt, z1 + d1), PG(x0, yt, z0 + d1)], m)

        side(-0.291, 0.33, 'pgsteel')
        side(0.329, 1.074, 'pgclear')
        rail(b, x0, yt, z0 + 0.287, x1, yt, z1 + 0.287, 0.043, 'silver')
        rail(b, x0, yt, z0 + 1.079, x1, yt, z1 + 1.079, 0.058, 'pgblack', 11)
        for u, z, s1 in [(x0, z0, -1), (x1, z1, 1)]:
            rail(b, u, yt, z + 1.079, u + 0.756 * s1, yt, z + 1.079, 0.058, 'pgblack', 10)
            b.face(
                [
                    PG(u, yt, z + 0.161),
                    PG(u, yt, z + 1.053),
                    PG(u + 0.759 * s1, yt, z + 1.053),
                    PG(u + 0.759 * s1, yt, z + 0.161),
                ],
                'pgclear',
            )
            B(b, u + 0.437 * s1, yt, 0.874, 0.158, z, 0.225, 'pgsteel')
            for i in range(15):
                th = i * pi / 15
                v = th + pi / 15
                point = lambda t: PG(u + (0.756 + 0.45 * sin(t)) * s1, yt, z + 0.629 + 0.45 * cos(t))
                b.rod(point(th), point(v), 0.056, 'pgblack', 9)
                b.face([PG(u + 0.756 * s1, yt, z + 0.629), point(th), point(v)], 'pgclear')
        for j in range(1, 6):
            d = j / 6.0
            rail(
                b,
                x0 + d * (x1 - x0),
                yt,
                z0 + d * (z1 - z0) + 0.26,
                x0 + d * (x1 - x0),
                yt,
                z0 + d * (z1 - z0) + 1.07,
                0.012,
                'pgchrome',
                6,
            )
    for j in range(24):
        x = x0 + (x1 - x0) * (j + 0.5) / 24
        z = z0 + (z1 - z0) * (j + 1) / 24
        B(b, x, y, (x1 - x0) / 24 + 0.003, 1.472, z - 0.216, 0.208, 'pgmat')
        B(b, x - 0.158, y, 0.025, 1.444, z - 0.008, 0.008, 'pgedge')
        if HI:
            for k in range(19):
                B(b, x, y + (k - 9) * 0.072, 0.297, 0.017, z - 0.009, 0.008, 'pgsteel')
    for x, z in [(x0 - 1.02, z0), (x1 + 1.02, z1)]:
        B(b, x, y, 2.04, 1.413, z - 0.063, 0.066, 'pgsteel')
        for k in range(8):
            B(b, x + (k - 3.5) * 0.215, y, 0.019, 1.407, z + 0.003, 0.008, 'pgmat')


def passage(b):
    from peng_lobby import lobby

    lobby()
    for x in [-35.038, -27.913]:
        B(b, x, -0.216, 0.842, 0.949, 0.171, 5.964, 'pgbatt')
    B(b, -29.014, -0.204, 13.947, 0.921, 5.296, 0.986, 'pgbatt')
    B(b, -30.611, -0.006, 9.421, 3.253, 4.113, 0.046, 'pgclear')
    for i in range(9):
        B(b, -34.65 + i * 0.934, 0.246, 0.046, 3.747, 4.049, 0.136, 'pgalloy')
    for y in [-1.66, 1.504]:
        B(b, -30.872, y, 9.84, 0.153, 4.081, 0.246, 'pgshine')


def gateway():
    b = Body(
        '朋园7号楼 · 外观门廊、扶梯与连廊',
        G,
        {'依据': 'P2/03、32、33。入口朝向、横梁和踏步按图像拟合，侧边接驳段为估计。'},
    )
    a = PG
    plaza = a.r(-28.115, -5.446, 42.381, 19.821) | a.r(-28.272, 14.21, 13.982, 25.365)
    b.solid(((plaza - drive) - footprints) | a.r(-21.004, -3.15, 7.867, 8.266), 0.057, 0.105, 'pgpath', 'pgpav')
    sign(b)
    steps(b)
    passage(b)
    terrace(b)
    b.save()
    saplings()
    front_lawn()


def entry_views(cam):
    from mathutils import Matrix, Vector

    a = PG
    cam('253 朋园 · 七号楼入口', a(-41.172, -13.709, 1.62), a(-33.11, -4.548, 3.202), 0, 21.651)
    cam('254 朋园 · 宿舍阳台', a(15.771, -29.712, 41.59), a(4.851, -8.476, 39.538), 0, 45.123)
    cam('255 朋园 · 社区入口的灯', a(-37.955, -11.815, 1.68), a(-32.814, -4.59, 2.823), 0, 18.96)
    for n, title, reach in [(437, '七号楼入口仰视', 23.41), (438, '六号楼南面', 43.862)]:
        v = calibration['views'][str(n)]
        eye = Vector(v['eye'])
        rotation = Matrix(v['rotation'])
        c = cam(str(n) + ' 朋园 · ' + title, eye, eye + rotation @ Vector((0, 0, -reach)), 0, v['lens'])
        if c:
            c.rotation_euler = rotation.to_euler()
            c.data.shift_x, c.data.shift_y = v['shift']
            c.data.sensor_fit = 'HORIZONTAL'
            c.data.clip_start = 0.062
            c['对照'] = v['source']
    cam('439 朋园 · 电扶梯与直梯', a(-31.836, -4.116, 1.896), a(-22.77, -2.254, 2.21), 0, 25.699)
    cam('440 朋园 · 石材与楼号', a(-39.427, -10.617, 2.013), a(-36.157, -5.451, 2.995), 0, 44.299)

    from peng_lobby import desk_views

    desk_views(cam)
    cam('445 朋园 · 晾晒的衣物', place(6)(-13.94, -11.356, 19.533), place(6)(-12.671, -7.583, 19.481), 0, 39.81)
    cam('446 朋园 · 转角的百叶', a(-29.373, -13.652, 27.16), a(-21.068, -3.152, 32.423), 0, 29.69)
    cam('447 朋园 · 暮色下的七号楼', a(-59.3, -59.68, 13.6), a(-24.565, -3.891, 25.05), 0, 18.75)
    cam('448 朋园 · 三座塔楼与夏菽苑', a(-141.613, -164.74, 133.316), a(-3.18, -4.181, 24.983), 0, 37.671)


def terrace(b):
    from scatter import oval

    # Bridge on the west side of the lobby, returning to the sixth hall.
    # The landing and balustrade follow the long pale band in P2 / 03.
    deck = union(
        [
            PG.r(-41.29, 1.121, 13.605, 12.985),
            PG.r(-37.23, 14.969, 6.124, 17.446),
            PG.r(-38.94, 24.144, 9.667, 3.957),
        ]
    )
    h = 4.061
    b.solid(deck, h - 0.374, 0.374, 'pgcement', 'pgmarble')
    for u in (-47.68, -40.048, -35.587):
        for v in (-0.996, 6.761) if u == -47.68 else (6.791, 13.965, 21.523, 25.358):
            B(b, u, v, 0.479, 0.553, 0.148, h - 0.311, 'pgbatt')
    for x1, y1, x2, y2 in [
        (-47.928, 7.217, -40.093, 7.217),
        (-40.116, 7.383, -40.116, 21.933),
        (-34.201, 15.722, -34.201, 25.778),
        (-43.619, 22.282, -43.619, 25.972),
        (-47.832, -5.12, -47.832, 7.261),
    ]:
        b.band(PG(x1, y1), PG(x2, y2), 0.183, h, 1.138, 'pggate')
        for j in range(2):
            b.band(PG(x1, y1), PG(x2, y2), 0.193, h + 0.52 + j * 0.546, 0.016, 'pgjoint')
        balustrade(b, PG(x1, y1), PG(x2, y2), h + 1.125, 0.673, 'pgchrome', 1.416)
    # Facing the lawn, with a glass screen above dressed stone stringers.
    sx = -43.576
    ex = -40.029
    y1 = 22.26
    count = 23
    d = 0.372
    rise = (h - 0.164) / count
    y0 = y1 - count * d
    B(b, (sx + ex) / 2, y0 - 0.807, 4.094, 1.631, 0.068, 0.102, 'pgstair')
    for j in range(count):
        y = y0 + (j + 0.5) * d
        z = h - rise * (count - 1 - j)
        B(b, (sx + ex) / 2, y, ex - sx, d + 0.009, z - 0.427, 0.421, 'pgstair')
        B(b, (sx + ex) / 2, y - 0.016, ex - sx, d + 0.006, z - 0.009, 0.021, 'pgbatt')
    rail(b, (sx + ex) / 2, y0, 1.21, (sx + ex) / 2, y1, h + 1.09, 0.033)
    for j in range(1, count, 3):
        x = (sx + ex) / 2
        z = h - rise * (count - j)
        rail(b, x, y0 + j * d, z, x, y0 + j * d, z + 1.12, 0.022)
    for sign, x in [(-1, sx), (1, ex)]:
        for delta in (0.0, sign * 0.182):
            v = x + delta
            for z0, z1, m in [(-0.513, 1.144, 'pggate'), (1.144, 1.78, 'pgclear')]:
                b.face([PG(v, y0, 0.166 + z0), PG(v, y0, 0.166 + z1), PG(v, y1, h + z1), PG(v, y1, h + z0)], m)
        for j in range(8):
            y = y0 + (y1 - y0) * j / 7.0
            z = 0.171 + (h - 0.171) * j / 7.0
            rail(b, x, y, z + 1.032, x, y, z + 1.819, 0.029)
        for dz, w, m in [
            (0.065, 0.009, 'pgjoint'),
            (0.6, 0.009, 'pgjoint'),
            (1.121, 0.041, 'pgshine'),
            (1.798, 0.031, 'silver'),
        ]:
            rail(b, x + sign * 0.18, y0, dz + 0.166, x + sign * 0.18, y1, h + dz, w, m)
        for dz in (-0.513, 1.144):
            b.face(
                [
                    PG(x, y0, 0.166 + dz),
                    PG(x + sign * 0.182, y0, 0.166 + dz),
                    PG(x + sign * 0.182, y1, h + dz),
                    PG(x, y1, h + dz),
                ],
                'pgbatt',
            )
    # Parapet trees in the existing descent to the court.
    for i in range(4):
        x = -45.93 + i * 2.931
        B(b, x, 6.598, 2.716, 0.817, h, 0.496, 'pgcement')
        B(b, x, 6.598, 2.561, 0.741, h + 0.494, 0.063, 'pgmaint')
        rr = random.Random(326 + i)
        for k in range(7):
            oval(
                b,
                PG(x + 0.333 * (k - 3), 6.562, h + 0.65),
                (0.316, 0.298, 0.291 + rr.random() * 0.25),
                rr.choice(['pgfresh', 'pgmaint', 'pgfresh2']),
                9,
                5,
                0.0,
                0.16,
                rr,
            )
    # The foyer roof turns over the landing. No doorway is inferred
    # beyond the deep glazed reveal.
    B(b, -38.308, 26.325, 4.577, 0.193, 4.072, 3.619, 'glass4')
    for i in range(5):
        B(b, -38.308 + (i - 2) * 1.108, 26.183, 0.094, 0.169, 4.079, 3.644, 'pgchrome')
    B(b, -38.308, 26.171, 4.531, 0.174, 6.898, 0.112, 'pgchrome')
    B(b, -38.308, 25.714, 5.474, 1.462, 7.295, 0.242, 'pgshine')
    for u in (-38.437, -38.17):
        B(b, u, 26.058, 0.051, 0.08, 4.789, 0.973, 'silver')
    for x, z, t, size in [
        (-40.928, 5.828, '朋园', 0.543),
        (-40.041, 5.689, '6', 1.228),
        (-39.202, 5.417, '号楼', 0.495),
    ]:
        text3('朋园6号楼 · 外观门牌', t, PG(x, 25.931, z), PG.t, size, 'pggold', CP, 0.032)


def saplings():
    from arbor import leaf

    b = Body('朋园6号楼 · 外观草坪新植', CP)
    rng = random.Random(880)
    for x, y, scale in [(-54.76, 20.48, 5.739), (-46.769, 21.273, 6.973), (-80.175, 20.472, 5.781)]:
        h0 = 0.108
        b.cyl(PG(x, y), 0.721, 0.014, h0, 'mulch', 27)
        rail(b, x, y, h0, x - 0.075, y, h0 + 0.915 * scale, 0.076, 'pgunder')
        for i in range(4):
            t = pi * i / 2 + 0.72
            rail(b, x + cos(t), y + sin(t), h0, x - 0.017, y, 2.319, 0.045, 'pgwarm')
        for z in (2.15, 2.297):
            b.cyl(PG(x - 0.04, y), 0.148, z, 0.071, 'pgblack')
        for i in range(26):
            a = i * 2.399
            h = scale * (0.379 + 0.023 * i)
            offset = rng.uniform(0.606, 1.221) * (1.0 if i < 17 else 0.598)
            x1 = x - 0.07 + offset * cos(a)
            y1 = y + offset * sin(a)
            rail(b, x - 0.059, y, h - 0.31, x1, y1, h + 0.147, 0.017, 'pgunder', 6)
            for k in range(3):
                u = x1 + rng.uniform(-0.212, 0.214)
                v = y1 + rng.uniform(-0.212, 0.214)
                z = h + rng.uniform(0.167, 0.642)
                rail(b, x1, y1, h + 0.146, u, v, z, 0.008, 'pgunder', 5)
                for j in range(4):
                    t = a + 1.841 * j + rng.uniform(-0.352, 0.646)
                    sz = rng.uniform(0.15, 0.459)
                    tip = PG(u + sz * cos(t), v + sz * sin(t), z + rng.uniform(0.167, 0.445))
                    b.rod(PG(u, v, z), tip, 0.0051, 'pgunder', 4, 0.0021)
                    for q in range(6):
                        p = lerp(PG(u, v, z), tip, 0.151 + 0.158 * q)
                        d = t + (1.0 if q % 2 else -1.0) * rng.uniform(0.544, 1.64)
                        m = rng.choice(('pgfresh', 'pgfresh2', 'pgleaf', 'pgmaint'))
                        leaf(
                            b,
                            p,
                            d,
                            rng.uniform(0.111, 0.188),
                            rng.uniform(0.032, 0.064),
                            rng.uniform(-0.56, 0.93),
                            rng.uniform(-0.91, 0.926),
                            m,
                        )
    b.save()


def front_lawn():
    # Low undulation, short grass and a few lighter seed heads along the
    # south approach. Individual tips only in the near foreground.
    b = Body('朋园6号楼 · 外观草地与草尖', CP)
    palette('pgsod=789c45 blade_pg1=6b9639 blade_pg2=6c8930 blade_pg3=87aa3c blade_pg4=98ab4a')
    rng = random.Random(373904)
    x0, x1 = -86.57, -48.651
    y0, y1 = -14.197, 22.917

    def height(x, y):
        u = pi * (x - x0) / (x1 - x0)
        v = pi * (y - y0) / (y1 - y0)
        return 0.042 + sin(u) * sin(v) * (0.301 + 0.066 * cos(9 * u - 6 * v) + 0.047 * sin(4 * u + 5 * v))

    cols = 54
    rows = 53
    last = []
    for i in range(rows + 1):
        y = y0 + (y1 - y0) * i / rows
        pts = []
        for j in range(cols + 1):
            x = x0 + (x1 - x0) * j / cols
            pts.append(PG(x, y, height(x, y)))
            if j and i:
                b.face([last[j - 1], last[j], pts[j], pts[j - 1]], 'pgsod', True)
        last = pts
    b.save()
    if not HI:
        return
    from scatter import cloud

    def patch(detail):
        r = random.Random(8148)
        b = Body('朋园草坪 · 短草' + (' · 叶尖' if detail else ' · 预览'), GREEN)
        for k in range(93 if detail else 4):
            t = 2 * pi * r.random()
            radius = 0.211 * sqrt(r.random())
            x, y = radius * cos(t), radius * sin(t)
            material = 'blade_pg' + str(r.choice([1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 4]))
            size = r.uniform(0.032, 0.064)
            for j in range(3 if detail else 1):
                az = r.uniform(0.0, 6.284)
                dx, dy = cos(az), sin(az)
                w = r.uniform(0.0017, 0.0034)
                h = size * r.uniform(0.79, 1.27)
                reach = r.uniform(0.014, 0.043)
                kx, ky = x + 0.32 * dx * reach, y + 0.32 * dy * reach
                b.batch(
                    (
                        (x - w * dy, y + w * dx, -0.011),
                        (x + w * dy, y - w * dx, -0.011),
                        (kx + w * 0.711 * dy, ky - w * 0.711 * dx, h * 0.626),
                        (kx - w * 0.711 * dy, ky + w * 0.711 * dx, h * 0.626),
                        (x + dx * reach, y + dy * reach, h),
                    ),
                    [(0, 1, 2, 3), (2, 4, 3)],
                    material,
                )
        return b.save((0, 0, 0), True)

    clumps = []
    # Cluster along the camera-side verge, thinning into the rest of the lawn.
    for step in range(25):
        for col in range(36):
            x = -84.82 + col * 0.299 + rng.uniform(-0.103, 0.127)
            y = -9.278 + step * 0.304 + rng.uniform(-0.093, 0.14)
            if col > 21 or step > 16:
                if rng.random() > 0.48:
                    continue
            h = 0.963 + 0.19 * cos(x * 1.238 + y * 0.734) + rng.uniform(-0.11, 0.185)
            clumps.append((PG(x, y, height(x, y) - 0.001), rng.uniform(0.0, 2 * pi), (1.117, 1.117, h)))
    for i in range(414):
        x = rng.uniform(-85.952, -52.127)
        y = rng.triangular(-7.017, 19.961, 1.37)
        if x < -74.085 and y < -3.128:
            continue
        clumps.append(
            (PG(x, y, height(x, y) - 0.002), rng.uniform(0.0, 2 * pi), (1.769, 1.769, rng.uniform(0.512, 0.917)))
        )
    cloud('朋园 · 朝南草坪', GREEN + '/近景草叶', clumps, patch(False), patch(True), '地表叶片')
