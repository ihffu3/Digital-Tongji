"""A pair of registered atrium views and an interpretation of the G1 reading café."""

from kaiwu_east import *

palette(
    """
kwwall=e3dfdb kwbeam=dad8cf kwpaint=eee9e2 kwtile=353c3d kwtile2=343a3b kwtile3=343738
kwstripe=626160 kwhair=747474 kwrail=494443 kwfrost=99ada5 kwatrium=ecf1f4 kwrailcap=443e39
kwcedar=86634e kwsoffit=694533 kwteak=573327 kwrim=999490 kwlint=6a6461 kwbark=58382a
kwline=b9b6af kwlightwood=b29272 kwrecess=29292b kwtime=424573 kwcard=cbd2cc kwplinth=bfc4be
kwglaze=acb7b2 kwrecord=7f8480 kwlabel=4a413f kwbridge=27282f kwLED=294264 kwmoon=40526b
kwred=aa2123 kwscarlet=cb272a kwamber=dcac59 kwgold=bd9449 kwstring=c0773d kwink=463737
kwnew=6e645c kwwalnut=825c41 kwmaple=bb8952 kwcane=d6ad6b kwslats=9e6b46 kwcream=e6dfca
kwtable=a26c3d kwbronze=6e503b kwcoffee=593921 kwcup=cec9bc kwclay=9a5341 kwlinen=b79b70
kwjade2=3a5354 kwolive=636953 kwpile=c2b5a6 kwpaper=d2bf9a kwblueink=404e5b kwblackboard=3c443d
"""
)


def floor(c):
    w = H.right - H.left
    d = H.rear - D.glass
    c.box(H.left - 0.481, H.right + 0.418, D.glass - 0.039, H.rear + 0.119, -0.064, Z - 0.009, 'kwhair')
    for i in range(14):
        x = H.left + w * (i + 0.5) / 14
        for j in range(44):
            dy = d / 44
            y = D.glass + dy * (j + 0.5)
            c.B(
                x,
                y,
                w / 14 - 0.004,
                dy - 0.005,
                Z - 0.014,
                0.014,
                ('kwtile', 'kwtile2', 'kwtile3', 'kwtile', 'kwtile2')[(i * j + 17 * i + 11 * j) % 5],
            )
    for j in range(2, 43, 4):
        c.B(H.left + w / 2, D.glass + j * d / 44, w, 0.119, Z, 0.0027, 'kwstripe')
    for x in (H.left + 0.079, H.right - 0.079):
        c.B(x, D.glass + d / 2, 0.088, d, Z + 0.001, 0.127, 'kwrail')
        c.B(x, D.glass + d / 2, 0.094, d, Z + 0.126, 0.018, 'kwrim')


def railing(c, x0, x1, y, z, h, n):
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        c.B(x, y, 0.041, 0.058, z, 0.937 * h, 'kwrail')
        c.B(x, y, 0.067, 0.075, z, 0.211, 'kwrailcap')
        for q in (0.156, 0.863):
            c.B(x, y, 0.121, 0.061, z + h * q, 0.033, 'kwrim')
            c.R((x, y - 0.04, z + h * q), (x, y + 0.04, z + h * q), 0.014, 'kwsteel', 8)
        if i == n:
            continue
        a = x + 0.028
        b = x + (x1 - x0) / n - 0.028
        c.face(
            [(a, y, z + 0.025), (b, y, z + 0.025), (b, y, z + h * 0.896), (a, y, z + h * 0.896)], 'arailglass'
        )
        c.B((a + b) / 2, y + 0.011, b - a, 0.008, z + 0.014, 0.311, 'kwfrost')
    c.B((x0 + x1) / 2, y, x1 - x0 + 0.052, 0.072, z + h * 0.935, 0.048, 'kwrailcap')
    c.B((x0 + x1) / 2, y, x1 - x0 + 0.041, 0.043, z + h * 0.776, 0.034, 'kwrail')


def wood_ceiling(c, x0, x1, y0, y1, z, panels, small=True):
    c.box(x0, x1, y0, y1, z, z + 0.147, 'kwteak')
    dy = (y1 - y0) / panels
    n = max(1, round((x1 - x0) / 1.461))
    for j in range(panels):
        c.B(
            0.5 * (x0 + x1),
            y0 + (j + 0.5) * dy,
            x1 - x0,
            dy - 0.009,
            z - 0.017,
            0.035,
            'kwsoffit' if j % 3 else 'kwcedar',
        )
    for i in range(n):
        x = x0 + (i + 0.5) * (x1 - x0) / n
        for y in [y0 + 0.68, y1 - 0.779] if small else [(y1 + y0) * 0.5]:
            c.C(x, y, 0.098, z - 0.037, 0.037, 'kwrail', 12)
            c.C(x, y, 0.074, z - 0.044, 0.039, 'facled', 12)


def envelope(c):
    # The end of the exhibition and the white upper galleries remain open over the central strip.
    x0, x1 = H.left, H.right
    y = H.bridge
    back = y + H.deep
    cy = (x0 + x1) / 2
    d = H.deck
    h = H.ceiling
    c.box(x0 - 0.481, x1 + 0.411, H.rear, H.rear + 0.32, Z - 0.073, h + 0.381, 'kwwall')
    c.box(x0 - 0.381, x1 + 0.361, D.glass - 0.05, H.rear + 0.1, h, h + 0.365, 'kwbeam')
    c.box(x0 - 0.273, x1 + 0.287, D.glass - 0.04, D.glass + 0.636, D.sill, D.sill + 0.831, 'kwwall')
    # White window piers inside the entrance.
    for j in range(9):
        c.B(x0 + (x1 - x0) * j / 8, D.glass + 0.429, 0.486, 0.492, D.sill + 0.781, h - D.sill - 0.779, 'kwbeam')
    c.B(cy, D.glass + 0.131, x1 - x0, 0.081, D.sill + 0.777, h - D.sill - 0.776, 'facglass4')
    for j in range(2):
        c.B(cy, D.glass + 0.49, x1 - x0, 0.263, D.sill + 3.422 + j * 2.813, 0.191, 'kwwall')
    # Matching soffit and bridge section. The lanterns are just behind the screen.
    c.box(x0 - 0.108, x1 + 0.103, y, back, H.bottom, d, 'kwbeam')
    wood_ceiling(c, x0, x1, y, back, H.bottom - 0.001, 39)
    c.box(x0 - 0.091, x1 + 0.084, y + 0.103, back - 0.078, d, d + 0.026, 'kwtile')
    for dy in [y + 0.059, back - 0.053]:
        railing(c, x0, x1, dy, d + 0.021, H.rail, 7)
    for x in (x0 + 0.429, x1 - 1.927):
        c.B(x, y - 0.086, 0.399, 0.193, H.bottom + 0.355, 0.196, 'kwrecess')
        for e in (-1, 1):
            c.R(
                (x + e * 0.102, y - 0.194, H.bottom + 0.449),
                (x + e * 0.102, y - 0.197, H.bottom + 0.449),
                0.063,
                'kwblack',
                16,
            )
    c.box(x0 - 0.14, x1 + 0.051, H.rear - 1.263, H.rear + 0.02, H.slab, H.slab + 4.58, 'kwbeam')
    c.box(x0 - 0.19, x1 + 0.091, H.rear - 1.27, H.rear + 0.112, H.slab - 0.114, H.slab + 0.099, 'kwpaint')
    for i in range(5):
        c.C(x0 + 0.849 + i * (x1 - x0 - 1.69) / 4, H.rear - 0.537, 0.102, H.slab - 0.126, 0.057, 'facled', 10)
    # Staggered levels in G1. Upper walkway along the glass wall.
    c.box(x1, x1 + 0.18, D.glass, H.rear + 0.164, Z - 0.05, h + 0.119, 'kwwall')
    for i in [0, 1]:
        at = d + 3.503 * i
        c.box(H.tip, x1 + 0.12, D.glass + 0.321, y + 0.019, at - 0.249, at, 'kwpaint')
        railing(
            c.at(H.tip + 0.046, D.glass + 0.573, 0, pi / 2), 0, y - D.glass - 0.568, 0, at, 0.947 * H.rail, 11
        )
        for k in range(4):
            yp = D.glass + 0.663 + k * 4.094
            c.B(x1 - 0.042, yp, 0.121, 1.146, at, 0.929, 'kwteak')
            c.B(x1 - 0.049, yp, 0.067, 3.716, at + 1.052, 1.543, 'kwglass2')
        c.box(H.tip - 0.107, x1 + 0.136, back + 0.033, back + 1.247, at - 0.236, at, 'kwpaint')
        railing(c, H.tip, x1, back + 0.057, at, H.rail * 0.93, 1)
    c.box(x0 - 0.161, x0 + 0.216, D.glass, H.rear, 10.972, h + 0.09, 'kwpaint')
    # Inset stair with a folded white parapet, wood slats and the landings visible above it.
    c.box(x0 - 0.423, x0, D.glass, H.rear + 0.268, 0.09, h + 0.126, 'kwbeam')
    c.box(x0 - 0.03, x0 + 0.061, D.glass, y - 0.14, Z - 0.028, 3.751, 'kwpaint')
    for j in range(3):
        x = x0 + 0.076
        yy = D.glass + 0.034 + j * (y - D.glass) / 3
        c.B(x, yy, 0.618, 0.422, Z, h - Z, 'kwpaint')
        c.B(x, yy + 2.936, 0.251, 5.941, 7.849, 0.548, 'kwpaint')
        c.B(x, yy + 2.82, 0.188, 5.875, 10.978, 1.177, 'kwpaint')
        for k in range(29):
            c.B(
                x - 0.063,
                yy + 0.179 + 0.191 * k,
                0.127,
                0.174,
                4.029,
                3.818,
                'kwsoffit' if k % 4 else 'kwwalnut',
            )
        for k in range(11):
            c.B(
                x - 0.008, yy + 0.367 + 0.474 * k, 0.148, 0.455, 8.435, 2.456, 'kwglass2' if k % 2 else 'kwwall'
            )
        for k in range(10):
            c.B(x + 0.116, yy + 0.34 + 0.514 * k, 0.343, 0.507, 3.721 + 0.163 * k, 0.153, 'kwlightwood')

        def post(y, z):
            return (x + 0.328, y, z)

        length = (y - D.glass) / 3 - 0.441
        c.face(
            [post(yy, 3.517), post(yy + length, 3.517), post(yy + length, 6.036), post(yy, 4.293)], 'kwpaint'
        )
        c.B(x + 0.131, yy + 0.5 * length, 0.404, length, 3.449, 0.068, 'kwpaint')
        for side in [yy, yy + length]:
            c.B(x + 0.206, side, 0.247, 0.075, 3.483, 0.806 if side == yy else 2.55, 'kwpaint')
        c.R(post(yy, 4.293), post(yy + length, 6.036), 0.055, 'kwlightwood')
    for y0 in [y + 0.661, back + 3.011, H.rear - 3.443]:
        c.B(x0 + 0.053, y0, 0.183, 1.593, Z, 2.787, 'kwteak')
        c.B(x0 + 0.17, y0, 0.075, 1.162, Z + 0.076, 2.577, 'kwcedar')
        c.B(x0 + 0.225, y0 + 0.451, 0.062, 0.053, Z + 0.694, 0.719, 'kwmetal')
    # The skylight is a glazed grid in a deep reveal.
    c.box(x0 + 0.376, x1 - 0.428, 8.96, back + 0.694, h - 0.084, h - 0.038, 'kwatrium')
    for j in range(8):
        c.B(cy, 8.873 + j * (back + 0.67 - 8.873) / 7, x1 - x0 - 0.49, 0.141, h - 0.269, 0.224, 'kwrail')
    for j in range(5):
        c.B(
            x0 + 0.357 + j * (x1 - x0 - 0.732) / 4,
            8.899 + (back + 0.68 - 8.899) / 2,
            0.096,
            back + 0.68 - 8.899,
            h - 0.189,
            0.141,
            'kwsteel',
        )
    wood_ceiling(c, x0, x1, back + 0.477, H.rear + 1.0, 8.539, 38)
    c.box(x0 - 0.015, x1 + 0.038, back + 0.56, back + 0.647, 8.634, h + 0.04, 'kwpaint')


def atrium(hall):
    c = detailing(
        hall.group, '学院中庭 · 室内', 'G1/53、K4。入口、历史展廊和连桥按两向照片对应，展陈布局为推绘。'
    )
    hall.a = A
    hall.t = A.t
    hall.b = c.b
    floor(c)
    envelope(c)
    hall.lamp(8.932, 17.956, H.ceiling - 0.329, 6.455, 15.861, 1348, (0.918, 0.964, 1.0))
    hall.lamp(8.923, 31.289, 8.159, 5.003, 3.061, 419)
    hall.lamp(8.621, 24.991, H.bottom - 0.125, 5.832, 1.92, 198)
    hall.lamp(8.721, 9.926, 5.341, 5.112, 1.172, 146, (0.966, 0.982, 1.0))
    timeline(c)
    archive(c)
    display(c)
    hanging(c)
    c.finish()


def lantern(c, x, y, z, r=0.278):
    # Profile of a pleated lantern, with gold collars, long fringe and knots.
    h = 1.282 * r
    for j in range(24):
        a = j * pi / 12

        def pt(s, t, r0=1.0):
            radius = r * r0 * max(0.13, cos(s * pi / 2)) ** 0.651
            return (x + radius * cos(t), y + radius * sin(t), z + s * h * 0.5)

        for k in range(9):
            s = -1.0 + 2 * k / 9
            u = s + 2 / 9
            c.face(
                [pt(s, a, 0.968), pt(s, a + pi / 12, 0.968), pt(u, a + pi / 12, 0.968), pt(u, a, 0.968)],
                'kwscarlet' if j % 2 else 'kwred',
                True,
            )
            if j % 2 == 0:
                c.R(pt(s, a), pt(u, a), 0.0049, 'kwgold', 4)
    for sign in [-1, 1]:
        c.C(x, y, r * 0.386, z + sign * h * 0.488 - 0.028, 0.052, 'kwgold', 16)
        c.C(x, y, r * 0.39, z + sign * h * 0.488 - 0.008, 0.011, 'kwred', 16)
    c.C(x, y, r * 0.091, z - h * 0.682, h * 0.226, 'kwstring', 9)
    for j in range(11):
        a = j * 2 * pi / 11
        c.R(
            (x + 0.018 * cos(a), y + 0.018 * sin(a), z - h * 0.651),
            (x + 0.035 * cos(a), y + 0.035 * sin(a), z - h * (1.17 + j % 3 * 0.06)),
            0.0066,
            'kwscarlet',
        )
    c.C(x, y, 0.008, z + h * 0.452, 0.193, 'kwred', 7)


def hanging(c):
    for x in (H.lanternA, H.lanternB):
        lantern(c, x, H.bridge + H.frontGap, H.bottom - 0.328, 0.285)

    # Freestanding, intersecting hoop decorations in front of the roof light.
    def hoop(x, y, z, r, a, tilt, rim):
        def point(t):
            u, v, w = r * cos(t), r * sin(t) * sin(tilt), r * sin(t) * cos(tilt)
            return (x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a), z + w)

        pts = [point(2 * pi * j / 48) for j in range(49)]
        for p, q in zip(pts, pts[1:]):
            c.R(p, q, rim, 'kwscarlet', 6)

    for j, (x, y, z, r) in enumerate(
        (
            (7.112, 20.453, 9.075, 0.387),
            (8.723, 21.659, 9.756, 0.408),
            (9.643, 20.293, 8.991, 0.429),
            (7.613, 20.71, 8.861, 0.487),
            (8.875, 21.519, 8.657, 0.663),
        )
    ):
        c.C(x, y, 0.004, z + r, H.ceiling - z - r - 0.154, 'kwstring', 6)
        for i in range(3 if j != 3 else 1):
            hoop(
                x,
                y,
                z,
                r,
                0.111 + j * 0.253 + i * pi / 3,
                0.0 if i == 0 else (0.448 if i == 1 else -0.444),
                0.021 if j < 3 else 0.025,
            )
        if j == 3:
            continue
        if j < 3:
            hoop(x, y, z, r * 0.765, 0.014, 0.053, 0.018)
            for k in range(8):
                t = k * pi / 4
                c.R(
                    (x + 0.752 * r * cos(t), y, z + 0.752 * r * sin(t)),
                    (x + 0.926 * r * cos(t), y, z + 0.926 * r * sin(t)),
                    0.013,
                    'kwred',
                )
        c.glyph('春福喜庆吉'[j], x, y - 0.018, z, r * 1.215, 'kwred', 0.018)


def display(c):
    # Re-typeset event screen using original text, an engraved seal and arcs.
    sw, sh = H.display, H.screen
    sx, sz = H.screenMid, H.top - 0.5 * H.screen
    q = c.at(sx, H.bridge - 0.169, sz)
    q.B(0, 0.065, sw + 0.036, 0.196, -sh * 0.5 - 0.031, sh + 0.051, 'kwbridge')
    q.B(0, -0.036, sw - 0.016, 0.025, -sh * 0.5, sh, 'kwLED')
    for k in range(5):
        q.B(-0.5 * sw + 0.29 + k * (sw - 0.58) / 4, 0.158, 0.088, 0.253, -0.5 * sh - 0.251, 0.38, 'kwrail')
    for j in range(3):
        for i in range(32):

            def curve(x):
                return (
                    -sh * 0.406
                    + 0.101 * j
                    + 0.161 * cos(x * 7 + 0.942 * j)
                    + 0.086 * sin(3 * x)
                    + 0.162 * abs(x - 0.5)
                )

            x0 = i / 32
            x1 = x0 + 1 / 32
            y = -0.052 + 0.001 * j
            q.face(
                [
                    ((x0 - 0.5) * sw, y, -sh * 0.498),
                    ((x1 - 0.5) * sw, y, -sh * 0.498),
                    ((x1 - 0.5) * sw, y, curve(x1)),
                    ((x0 - 0.5) * sw, y, curve(x0)),
                ],
                ('kwmoon', 'kwblueink', 'kwink')[j],
            )
    badge(q, -0.422 * sw, -0.065, 0.421 * sh, 0.122)
    q.glyph('开物馆', -0.23 * sw, -0.064, 0.227 * sh, 0.294, 'kwletter', 0.004)
    q.glyph('从机电科到机器人', -0.127 * sw, -0.064, 0.097 * sh, 0.192, 'kwletter', 0.004)
    q.glyph('同济大学机械工程与机器人学院', -0.118 * sw, -0.064, -0.021 * sh, 0.144, 'kwletter', 0.005)
    q.glyph('1912     /     2025', -0.193 * sw, -0.064, -0.164 * sh, 0.115, 'kwmetal2', 0.004)
    for j, (x, z, r) in enumerate([(1.605, 0.381, 0.542), (1.023, -0.053, 0.193), (1.288, -0.525, 0.217)]):
        for radius in (r * 0.934, r * 0.653, r * 0.321):
            q.arc(x, -0.072, z, radius, 0.009, 'kwrim', 34)
        for k in range(12):
            t = k * pi / 6
            q.R(
                (x + r * 0.93 * cos(t), -0.073, z + r * 0.93 * sin(t)),
                (x + r * 1.09 * cos(t), -0.073, z + r * 1.09 * sin(t)),
                0.021,
                'kwmetal3',
                5,
            )


def ivy(c, x, y, z, height, seed):
    rng = random.Random(seed)
    p = c.at(x, y, z)
    p.C(0, 0, 0.112 * height, 0, height * 0.341, 'kwpot', 12, 0.177 * height)
    p.C(0, 0, 0.178 * height, 0.313 * height, 0.039 * height, 'kwblack', 16)
    p.C(0, 0, 0.159 * height, 0.351 * height, 0.009 * height, 'kwbark', 16)
    p.C(0, 0, 0.022 * height, 0.36 * height, 0.39 * height, 'kwtwig', 9)
    for j in range(25):
        k = 2.399 * j
        d = 0.16 * height * (0.5 + rng.random() * 0.7)
        e = height * (0.691 + rng.random() * 0.278)
        x1, y1 = d * cos(k), d * sin(k)
        p.R((0, 0, height * 0.467), (x1, y1, e), 0.009, 'kwtwig', 5, 0.004)
        for n in range(3):
            a = k + n * 2.094
            dx, dy = 0.194 * height * cos(a), 0.194 * height * sin(a)
            l = (x1 + dx * 0.47 + dy * 0.239, y1 + dy * 0.47 - dx * 0.239, e + 0.062 * height)
            r = (x1 + dx * 0.47 - dy * 0.239, y1 + dy * 0.47 + dx * 0.239, e + 0.066 * height)
            v = (x1 + dx, y1 + dy, e - 0.037 * height)
            mid = (x1 + dx * 0.53, y1 + dy * 0.53, e + 0.073 * height)
            shade = ('facplant', 'kwjade', 'facfir', 'facgreen')[int(rng.random() * 4)]
            for u, w in zip([(x1, y1, e), l, v, r], [l, v, r, (x1, y1, e)]):
                p.face([u, w, mid], shade, True)


def archive(c):
    # Rear identification wall recessed below the transom.
    x = 0.5 * (H.left + H.right)
    q = c.at(x, H.rear, Z)
    q.B(0, -0.047, 8.108, 0.15, 0, 3.372, 'kwbeam')
    for j in range(2):
        w = 7.182 - j * 0.963
        for s in (-1, 1):
            q.B(0.5 * w * s, -0.148, 0.042, 0.067, 0.111, 2.791 - 0.287 * j, 'kwlightwood')
        q.B(0, -0.158, w, 0.078, 2.872 - 0.28 * j, 0.068, 'kwlightwood')
    badge(q, -1.763, -0.188, 1.554, 0.381)
    q.glyph('机械工程与机器人学院', 0.411, -0.182, 1.594, 0.363, 'kwrail', 0.027)
    q.glyph('SCHOOL OF MECHANICAL ENGINEERING', 0.446, -0.183, 1.251, 0.132, 'kwrail', 0.011)
    for k in range(7):
        ivy(q, -2.251 + k * 0.764, -0.749, 0.024, 1.108 + (0.077 * k) % 0.2, 743 + k)
    for s in [-1, 1]:
        ivy(q, s * 2.871, -0.961, 0.018, 1.886, 287 + s)
    q.B(0, -0.179, 6.381, 0.111, 0.146, 0.079, 'facled')
    ivy(c, H.left + 0.578, H.bridge + 0.329, H.deck + 0.028, 1.589, 851)
    # Noticeboards, two rows of floor keys and framed panels along the lobby.
    left = c.at(H.left + 0.104, 13.258, Z, pi / 2)
    for i in range(2):
        b = left.at((i - 0.5) * 2.588)
        b.B(0, -0.038, 2.519, 0.083, 0.712, 1.559, 'kwrecord')
        b.glyph('楼层导览' if not i else '机械工程与机器人学院', 0, -0.088, 2.125, 0.136, 'kwpaper', 0.004)
        for k in range(5):
            b.glyph(str(5 - k) + 'F', -1.031, -0.091, 1.916 - 0.232 * k, 0.124, 'kwcream', 0.003)
            for n in range(3):
                b.B(
                    0.018,
                    -0.092,
                    1.625 - 0.236 * ((k * n + 1) % 4),
                    0.009,
                    1.914 - k * 0.232 - n * 0.046,
                    0.014,
                    'kwline',
                )
    for k in (0, 1):
        left.B(4.227 + k * 5.611, -0.036, 0.443, 0.061, 0.186, 2.724, 'kwred')
        left.B(4.227 + k * 5.611, -0.079, 0.401, 0.032, 1.923, 0.641, 'kwwall')
    for k in range(3):
        q = c.at(H.left + 0.527, 10.028 + k * 1.359, Z, pi / 2)
        q.B(0, -0.106, 1.169, 0.05, 0.337, 1.564, 'kwash')
        q.B(0, -0.143, 1.123, 0.029, 0.362, 1.49, 'kwcard')
        q.B(0, -0.165, 1.047, 0.021, 1.674, 0.162, 'kwteak')
        for j in range(4):
            q.B(0.011, -0.168, 0.914, 0.009, 0.536 + 0.249 * j, 0.076, 'kwline')
        for s in (-1, 1):
            q.B(s * 0.549, -0.099, 0.028, 0.047, 0.06, 1.831, 'kwsteel')
            q.B(s * 0.549, -0.1, 0.042, 0.529, 0.052, 0.044, 'kwrail')
            for y in [-0.298, 0.091]:
                q.R((s * 0.549 - 0.017, y, 0.046), (s * 0.549 + 0.017, y, 0.046), 0.043, 'kwrail', 8)


# K5/K6 supply the years. The illustrations and wording here are original
# interpretive graphics rather than scans of the display panels.
DATES = [
    (1907, '德文医学堂', '同济的起点'),
    (1912, '同济医工学堂', '设立机电科'),
    (1930, '工学院', '电工机械系'),
    (1937, '西迁求学', '战时办学'),
    (1958, '机电系', '建筑机电与设备'),
    (1979, '专业重建', '机械工程系'),
    (1987, '筹建机械学院', '学院筹备工作'),
    (1998, '学院更名', '机械工程学院'),
    (2002, '专业分立', '汽车学院成立'),
    (2005, '迁入嘉定', '机械工程学院'),
    (2012, '学院更名', '机械与能源工程学院'),
    (2016, '实验教学', '国家级示范中心'),
    (2018, '智能制造', '新增本科专业'),
    (2020, '工程实践', '中心交由学院托管'),
    (2024, '穿戴机器人', '市级重点实验室'),
    (2025, '学院重组', '机械工程与机器人学院'),
]


def panel_drawing(c, i):
    # Small vector diagrams of a building, a drive train and an articulated arm.
    ink = ('kwblueink', 'kwcoffee', 'kwjade2', 'kwteak')[i % 4]
    shade = ('kwnew', 'kwlightwood', 'kwolive', 'kwrim')[(i + 1) % 4]
    c.B(0, 0, 0.928, 0.013, -0.201, 0.411, 'kwpaper' if i % 2 else 'kwmetal2')
    if i % 3 == 0:
        for side in (-1, 1):
            c.B(side * 0.284, -0.013, 0.291, 0.012, -0.153, 0.191, shade)
            c.B(side * 0.286, -0.018, 0.321, 0.011, 0.028, 0.026, ink)
            for j in range(4):
                for dz in (-0.136, -0.043):
                    c.B(0.281 * side + (j - 1.5) * 0.064, -0.024, 0.03, 0.009, dz, 0.048, ink)
        c.B(0, -0.019, 0.253, 0.016, -0.151, 0.237, shade)
        c.B(0, -0.036, 0.083, 0.012, -0.151, 0.15, ink)
        c.face([(-0.157, -0.031, 0.079), (0.157, -0.031, 0.079), (0, -0.031, 0.174)], ink)
        for dx in (-0.092, 0.092):
            c.B(dx, -0.029, 0.022, 0.013, -0.162, 0.236, 'kwcream')
        c.B(0, -0.043, 0.915, 0.018, -0.176, 0.031, ink)
    elif i % 3 == 1:
        for x, z, r in [(-0.198, 0.011, 0.144), (0.051, -0.061, 0.092), (0.242, 0.057, 0.114)]:
            for size in (0.284, 0.776, 0.888):
                c.arc(x, -0.019, z, r * size, 0.005, ink, 21)
            for k in range(14):
                t = k * pi / 7
                c.R(
                    (x + 0.84 * r * cos(t), -0.022, z + 0.84 * r * sin(t)),
                    (x + r * cos(t), -0.022, z + r * sin(t)),
                    0.008,
                    ink,
                    4,
                )
            for k in range(6):
                t = k * pi / 3
                c.R(
                    (x + 0.226 * r * cos(t), -0.022, z + 0.226 * r * sin(t)),
                    (x + 0.758 * r * cos(t), -0.022, z + 0.758 * r * sin(t)),
                    0.005,
                    shade,
                    4,
                )
    else:
        pts = [(-0.251, -0.128), (-0.188, 0.126), (0.126, 0.079), (0.222, -0.02)]
        for (x, z), (xx, zz) in zip(pts, pts[1:]):
            c.R((x, -0.017, z), (xx, -0.017, zz), 0.03, ink, 7)
            c.R((x, -0.012, z), (x, -0.061, z), 0.046, shade, 14)
            c.R((x, -0.041, z), (x, -0.068, z), 0.023, ink, 10)
        c.B(-0.247, -0.03, 0.184, 0.026, -0.171, 0.058, ink)
        for k in (-1, 1):
            c.R((0.219, -0.027, -0.021), (0.224 + k * 0.064, -0.027, -0.109), 0.012, ink)
        c.B(0.228, -0.021, 0.081, 0.027, -0.16, 0.091, shade)


def timeline(c):
    # Divide the archive between fixed piers so no date or relief sits
    # behind a column. All four glazed screens share those same limits.
    piers = [11.997, H.pier2, H.bridge + H.deep, 35.381]
    widths = []
    for lo, hi, count in zip(piers, piers[1:], (4, 6, 6)):
        width = (hi - lo - 0.37) / count
        widths.extend((lo + 0.185 + (i + 0.5) * width, width) for i in range(count))
    for j, (date, caption, subtitle) in enumerate(DATES):
        mid, width = widths[j]
        side = width * 0.5 - 0.008
        p = c.at(H.right - 0.072, mid, Z, -pi / 2)
        p.B(0, 0.015, width + 0.001, 0.072, 0.006, 3.829, 'kwrail')
        p.B(0, -0.022, width - 0.011, 0.028, 0.019, 2.783, 'kwcard')
        p.B(0, -0.023, width - 0.008, 0.034, 2.806, 1.026, 'kwglaze')
        p.B(0, -0.036, width - 0.013, 0.009, 1.616, 0.303, 'kwtime')
        p.B(0, -0.044, width - 0.013, 0.008, 1.764, 0.009, 'kwmetal')
        p.B(0.463, -0.056, 0.016, 0.014, 1.659, 0.202, 'kwcream')
        p.R((0.46, -0.047, 1.762), (0.46, -0.073, 1.762), 0.029, 'kwmetal', 9)
        sign = 1 if j % 2 else -1
        p.glyph(str(date), 0.073, -0.064, 1.768 + sign * 0.069, 0.186, 'kwletter', 0.003)
        p.glyph(caption, 0.027, -0.058, 1.767 + sign * 0.362, 0.117, 'kwtype', 0.004)
        p.glyph(subtitle, 0.027, -0.058, 1.768 + sign * 0.484, 0.083, 'kwlabel', 0.0035)
        panel_drawing(p.at(0.017, -0.057, 1.746 - sign * 0.521), j)
        # Reflective strip and floor-to-ceiling glass skin with offset mullions.
        p.face(
            [(-side, -0.145, 0.063), (side, -0.145, 0.063), (side, -0.145, 3.837), (-side, -0.145, 3.837)],
            'libinnerglass',
        )
        if j in (4, 5):
            x = (side - 0.067) * (-1 if j == 4 else 1)
            p.C(x, -0.227, 0.014, 0.977, 1.225, 'silver', 9)
            for z in [1.086, 2.126]:
                p.R((x, -0.132, z), (x, -0.222, z), 0.014, 'silver', 8)
    for y in piers:
        c.B(H.right - 0.142, y, 0.337, 0.367, Z, 4.283, 'kwpaint')
        c.B(H.right - 0.164, y, 0.351, 0.383, Z, 0.119, 'kwrail')
    y = 11.986
    c.B(H.right - 0.149, (35.614 + y) / 2, 0.3, 35.614 - y, H.bottom, 1.145, 'kwwall')
    c.B(H.right - 0.131, 8.18, 0.296, 4.762, Z, 3.823, 'kwteak')
    for j in range(6):
        c.B(H.right - 0.29, 6.61 + j * 0.614, 0.082, 0.551, Z + 0.351, 2.639, 'kwrock')
