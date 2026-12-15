"""Public atrium in Ningyuan. Showcase arrangement after C2, original panels.

The scene depicts a temporary installation. Bay intervals and the position
of the two side galleries are inferred rather than an as-built survey.
"""

from ningyuan import *
from scatter import instance

palette(
    """
nyceram=baa07e nyceram2=c6ae90 nycap=918776 nyrock=88888a nyrock2=828284 nyrock3=878889
nyjade=286258 nyjade1=317060 nyjade2=22534a nyjade3=285e54 nytear=79b6ab nypale=9fd0c1
nywine=731626 nyindigo=2e2665 nydeep=231b57 nymark=645990 nyblue=10558a nysky=2285ba nycyan=52a7bc
nyav=303d4d nytv=0b131d nybrake=cc3830 nyivory=eee8d6 nylevel=768889 nynote=6894ab nystrip=dcf0f3
nyseam=46535b nyrivet=737777 nyexhibit=233654 nyplume=e6bb59 nytint=afbdc8 nytool=305358
nyfiber=ceeee9 nyperforated=48474b nymatte=15171a
"""
)
LENGTH = 19.73
HALF = 10.645


def tiling(o):
    L = H.west
    o.B(L + LENGTH / 2, 0, LENGTH + 0.257, 2 * HALF + 0.146, -0.425, 0.417, 'nyrock2')
    s = LENGTH / 18
    for i in range(18):
        for j in range(21):
            x = L + s * (i + 0.5)
            y = (j - 10) * HALF * 2 / 21
            o.B(
                x,
                y,
                s - 0.0024,
                HALF * 2 / 21 - 0.0021,
                -0.011,
                0.017,
                ('nyrock', 'nyrock3', 'nyrock', 'nyrock2', 'nyrock3')[(i + j**2 + 3 * j * i) % 5],
            )
    # Dark floor inlays with mitred gaps around the central exhibits.
    for u in (-8.141, -4.443, -2.071, 2.081, 4.492, 8.127):
        for x, d in [(L + 2.991, 5.902), (L + 16.453, 6.477)]:
            o.B(x, u, d, 0.154, 0.005, 0.003, 'nyseam')
    for x in [L + 6.16, L + 13.462]:
        for s in (-1, 1):
            o.B(x, s * 7.373, 0.173, 5.866, 0.005, 0.003, 'nyseam')
    for i in (-1, 1):
        o.B(L + LENGTH / 2, i * HALF, LENGTH + 0.228, 0.203, -0.027, 0.139, 'nycap')


def wall(o):
    x = H.west
    # Deep green inset, interrupted by a pale band. The surface is shaded
    # using narrow highlights and a many-faceted, gently corrugated mesh.
    o.B(x - 0.142, 0, 0.25, 2 * H.stone, -0.096, H.ledge + 0.824, 'nyjade2')
    for side in (-1, 1):
        for k in range(3):
            w = (H.stone - H.jade) / 3
            y = side * (H.jade + (k + 0.5) * w)
            for z in range(14):
                o.B(
                    x - 0.047, y, 0.101, w - 0.008, 0.804 * z, 0.798, 'nyceram2' if (k + z) % 4 else 'nyceram'
                )
    levels = [0, 2.085, 4.31, H.cut, H.cut + H.green, H.ledge]

    def point(i, z):
        y = (i / 125 - 1) * H.jade
        return (x + 0.011 * sin(i * 7.533 + z * 1.75) + 0.004 * sin(z * 21.416), y, z)

    for m in range(5):
        bottom, high = levels[m : m + 2]
        steps = max(6, round((high - bottom) * 8))
        for j in range(steps):
            z0 = bottom + j * (high - bottom) / steps
            z1 = z0 + (high - bottom) / steps
            for i in range(250):
                cl = (
                    'nytear'
                    if m == 3
                    else ('nyjade1', 'nyjade', 'nyjade3', 'nyjade', 'nyjade2')[(17 * i + 5 * j + j // 3) % 5]
                )
                o.face([point(i, z0), point(i + 1, z0), point(i + 1, z1), point(i, z1)], cl, True)
    for j in range(6):
        o.B(x + 0.019, H.jade * (j / 2.5 - 1), 0.037, 0.029, 0, H.ledge, 'nytool')
    for z in levels:
        o.B(x + 0.013, 0, 0.029, 2 * H.jade, 0.041 + z, 0.026, 'nytool')
    # Two return corridors flank the central green wall.
    for s in (-1, 1):
        for k in range(3):
            z = [0, H.storey, H.upper][k]
            hi = [H.storey, H.upper, H.ledge + 0.361][k]
            o.B(x - 0.663, s * (H.stone + 1.162), 1.38, 2.322, z - 0.23, 0.238, 'nyrock')
            o.B(x - 1.23, s * (H.stone + 1.162), 0.16, 2.341, z, hi - z, 'nyband')
            if k:
                o.B(x, s * (H.stone + 1.079), 0.034, 2.194, z, 0.912, 'libfacadeglass')
                o.B(x, s * (H.stone + 1.079), 0.084, 2.213, z + 0.938, 0.067, 'nynickel')
    for j in range(12):
        y = (j - 5.5) * 1.269
        o.C(x + 0.245, y, 0.087, H.ledge - 0.043, 0.074, 'nygrid')
        o.C(x + 0.245, y, 0.076, H.ledge - 0.052, 0.016, 'nyglow')
        if HI:
            o.light(x + 0.291, y, H.ledge - 0.079, 28, 0.624, 0.637, (1.0, 0.826, 0.513), -0.118)
    # Plain reverse wall and narrow clerestory, above the open-through floor.
    far = x + LENGTH
    o.B(far, 0, 0.271, 2 * HALF, 0, H.ledge + 1.564, 'nycream')
    for j in range(16):
        y = (j - 7.5) * 1.222
        o.B(far - 0.202, y, 0.174, 1.181, 4.226, 4.814, 'nyglass6')
        o.B(far - 0.293, y, 0.044, 1.26, 6.712, 0.079, 'nyface')


def sides(o):
    L = H.west
    for s in (-1, 1):
        # The entrance corridor runs along the east gallery, to the left
        # when looking toward the display. Leave the central bay open.
        for k, (z, z1) in enumerate([(0, H.storey), (H.storey, H.upper), (H.upper, H.ledge + H.fascia)]):
            y = H.half * s
            if k or s > 0:
                o.B(L + LENGTH / 2, y + s * 1.372, LENGTH + 0.077, 2.689, z - 0.238, 0.238, 'nyrock')
                o.B(L + LENGTH / 2, y + s * 2.662, LENGTH + 0.083, 0.142, z, z1 - z, 'nyivory')
                for j in range(5):
                    x = L + 2.056 + 3.866 * j
                    q = o.at(x, y + s * 2.487, z, 0 if s > 0 else pi)
                    q.B(0, 0, 1.903, 0.194, 0, 2.413, 'nyband')
                    q.B(0, -0.109, 1.746, 0.073, 0.031, 2.331, 'nyglass3')
                    for du in (-0.371, 0.372):
                        q.B(du, -0.154, 0.707, 0.037, 0.114, 2.12, 'nyglass1')
                        q.C(du * 0.269, -0.194, 0.016, 0.796, 0.518, 'nynickel', 8)
                    q.B(1.114, -0.068, 0.216, 0.036, 1.513, 0.149, 'nyblue')
            band = (H.floor, H.upband, H.fascia)[k]
            top = H.ledge + band if k == 2 else z1
            for j in range(15):
                x = L + (j + 0.5) * LENGTH / 15
                o.B(x, y, LENGTH / 15 - 0.007, 0.221, top - band, band + 0.008, 'nychalk')
            o.B(L + LENGTH / 2, y - s * 0.052, LENGTH, 0.139, top - band, 0.034, 'nyface')
            if k < 2:
                for j in range(14):
                    width = LENGTH / 14
                    x = L + (j + 0.5) * width
                    c = o.at(x, y, top, 0 if s > 0 else pi)
                    c.B(0, 0, width - 0.013, 0.032, 0.051, 0.915, 'libfacadeglass')
                    c.B(-width * 0.5, 0, 0.039, 0.058, 0.032, 0.991, 'nynickel')
                    c.B(0, -0.027, width, 0.016, 0.594, 0.062, 'nywine')
                    c.B(0, 0, width, 0.112, 0.941, 0.059, 'nynickel')
                    if j % 2 == 1:
                        c.R((0, -0.03, 0.397), (0, -0.046, 0.397), 0.094, 'nywine', 20)
                        c.R((0, -0.047, 0.397), (0, -0.056, 0.397), 0.056, 'nysill', 16)
            for j in range(9):
                x = L + 0.872 + j * 2.267
                o.B(x, y + s * 1.215, 1.056, 0.125, top - 0.302, 0.039, 'nystrip')
    for s in (-1, 1):
        for j, x in enumerate((H.column1, H.column2, H.column2 * 2 - H.column1)):
            o.C(x, s * H.half, H.colR, 0.003, H.ledge + 0.331, 'nychalk', 32)
            o.C(x, s * H.half, H.colR + 0.033, 0, 0.216, 'nycap', 29)
            for h in (H.storey, H.upper):
                o.C(x, s * H.half, H.colR + 0.019, h - 0.056, 0.056, 'nyface', 28)


def roof(o):
    x = H.west + LENGTH * 0.5
    # The dark rectangle in S1 and S11 is longer across the hall.
    dz = H.ledge
    top = 13.905 - H.deck
    for s in (-1, 1):
        o.B(x + 8.10 * s, 0, 3.711, 21.498, dz, top - dz, 'nychalk')
        o.B(x, s * 9.909, 12.61, 1.789, dz, top - dz, 'nychalk')
        o.B(x + 6.279 * s, 0, 0.148, 18.134, dz, 1.051, 'nychalk')
        o.B(x + 6.211 * s, 0, 0.05, 18.186, dz + 1.034, 0.051, 'nynickel')
    o.B(x, 0, 12.591, 18.117, top - 0.171, 0.046, 'libinnerglass')
    for j in range(10):
        u = x + (j - 4.5) * 1.394
        o.B(u, 0, 0.128, 18.367, top - 0.466, 0.507, 'nyface')
        o.B(u, 0, 0.21, 18.367, top - 0.515, 0.065, 'nycorner')
        o.B(u, 0, 0.132, 18.517, top + 0.031, 0.092, 'nygrid')
        if j % 3 == 0:
            for dy in (-1, 1):
                o.R((u, dy * 9.031, top - 0.35), (u, dy * 6.386, top - 0.868), 0.043, 'nyface')
            o.B(u, 0, 0.192, 13.015, top - 0.954, 0.236, 'nyface')
        for k in range(13):
            y = (k - 6) * 1.486
            if j % 2 == 0:
                o.C(u, y, 0.022, top - 0.53, 0.407, 'nygrid', 6)
            o.C(u, y, 0.037, top + 0.1, 0.044, 'nycorner', 7)
    for j in range(13):
        y = (j - 6) * 1.486
        o.B(x, y, 12.536, 0.069, top - 0.327, 0.247, 'nyface')
        o.B(x, y, 12.628, 0.068, top - 0.083, 0.153, 'nygrid')
    if HI:
        for s in (-1, 1):
            o.light(x + 2.817 * s, 0, dz + 0.619, 1442, 6.176, 14.142, (0.839, 0.934, 1.0))
            o.light(x, s * 8.863, 8.48, 726, 15.694, 2.31, (0.936, 0.969, 1.0))
            o.light(x, s * 4.647, 9.562, 812, 11.13, 5.234, (0.976, 0.99, 1.0))


def exhibits(o, hall):
    from exhibit_cars import openwheel, classic, tyres

    models = [(H.autoX, H.autoY, H.autoR), (H.racerX, H.racerY, H.racerR), (H.speedX, H.speedY, H.speedR)]
    for i, (x, y, t) in enumerate(models):
        car = (
            classic(tyres)
            if i == 0
            else openwheel(
                '展车 · 学生方程式 ' + str(i),
                'xcarbon' if i == 1 else 'xframe',
                'xwhite' if i == 1 else 'facredcoat',
                i,
            )
        )
        marker = instance(car, hall.group, car.name if car else '展车', A(x, y, H.deck + 0.008), A.t + t)
        if marker:
            marker['说明'] = '据 C2 所示车型和位置推演。车身与图案为自主绘制的简化外形。'
        q = o.at(x, y - H.mid, 0.008, t)
        if i == 0:
            mini = car
            q.text('超越一号', 2.326, 0, 0.275, 0.091, 'nywhite', pi / 2, 0.0023)
        else:
            for s in [-1, 1]:
                q.B(-0.34, 0.552 * s, 0.486, 0.019, 0.128, 0.164, 'nywhite' if i == 1 else 'nyexhibit')
                q.B(-0.396, 0.563 * s, 0.306, 0.013, 0.189, 0.026, 'nyrust' if i == 1 else 'nycyan')
                q.B(-0.396, 0.563 * s, 0.268, 0.013, 0.226, 0.011, 'nygrid')
                q.R(
                    (0.29, 0.143 * s, 0.447),
                    (0.826, 0.125 * s, 0.384),
                    0.012,
                    'nyred' if i == 1 else 'nystrip',
                )
            for j in [0, 1]:
                q.B(1.277, 0, 0.177, 1.341, 0.136 + 0.102 * j, 0.009, 'nyblack')
    # Folded scarlet runners and eight independently placed scale models.
    for s in [-1, 1]:
        cy = s * 2.776
        x = H.west + 1.928
        o.B(x, cy, 1.042, 5.452, 0.821, 0.053, 'nywine')
        for j in range(106):
            y = cy - 2.722 + j * 0.05137
            x0 = x + 0.528 + 0.036 * cos(j * 1.461)
            x1 = x + 0.528 + 0.036 * cos((j + 1) * 1.461)
            o.face(
                [
                    (x0 + 0.083, y, 0.012),
                    (x1 + 0.083, y + 0.05137, 0.012),
                    (x1, y + 0.05137, 0.863),
                    (x0, y, 0.863),
                ],
                'nywine',
                True,
            )
        for j in range(4):
            y = cy - 1.969 + j * 1.313
            o.B(x, y, 0.694, 0.927, 0.874, 0.054, 'nyivory')
            o.B(x + 0.448, y - 0.317, 0.039, 0.439, 0.876, 0.261, 'nyoff')
            for k in range(3):
                o.B(
                    x + 0.47,
                    y - 0.318,
                    0.008,
                    0.278 + 0.052 * (k == 2),
                    0.931 + 0.063 * k,
                    0.017,
                    'nyexhibit',
                )
            if mini:
                size = 0.127 + 0.0093 * j
                instance(
                    mini,
                    hall.group,
                    '展台 · 技术样车缩比模型',
                    o.point(x, y, 0.934),
                    o.a.t + pi * 0.446,
                    (size,) * 3,
                )
    # Backdrop and graphics are a new design, not transcriptions of the
    # conference announcement or reproductions of the research posters.
    mid = (H.left + H.right) / 2
    length = H.right - H.left
    b = o.at(H.west + 0.419, mid, 0, pi / 2)
    b.B(0, 0.081, length, 0.171, 0, H.board, 'nydeep')
    for j in range(22):
        y = (j % 4) * 0.0008 - 0.013
        for i in range(24):
            u = i / 24 - 0.5
            v = (i + 1) / 24 - 0.5
            r = 0.72 + 0.031 * j

            def edge(t):
                return r + 0.44 * sin(6.04 * t + 0.61 + j * 0.091) + 0.574 * t

            b.R((u * length, y, edge(u)), (v * length, y, edge(v)), 0.006, 'nymark', 4)
    b.text('同  济  大  学    /    汽  车  学  院', -4.424, -0.017, 3.828, 0.211, 'nyivory')
    b.text('汽车学院建院二十周年', 0.048, -0.018, 2.961, 0.772, 'nywhite')
    b.text('2 0 0 3    —    2 0 2 3      ·      嘉  定  校  区', 0, -0.021, 1.963, 0.227, 'nyivory')
    b.text('20', length * 0.5 - 0.781, -0.023, 3.738, 0.559, 'nyplume')
    b.B(length * 0.5 - 0.742, -0.021, 0.874, 0.014, 3.414, 0.021, 'nyplume')
    for x in (H.west + 2.092, H.west + 4.487):
        for s in (-1, 1):
            c = o.at(x, s * (H.stone + 0.238), 0, pi / 2)
            c.B(0, 0, 1.01, 0.069, 2.334, 5.661, 'nyblue')
            for k, ch in enumerate('同济汽车'):
                c.text(ch, 0, -0.041, 7.097 - k * 1.113, 0.713, 'nyoff')
            for j in range(4):
                c.B(0, -0.038, 0.791 - 0.102 * j, 0.016, 2.598 + 0.089 * j, 0.039, 'nysky')


def posters(o):
    for h in (-1, 1):
        for j, title in enumerate(['概念设计', '车身结构', '试验验证', '学生车队', '能源与动力', '智能驾驶']):
            x = H.west + 7.862 + 1.408 * j
            q = o.at(x, h * (H.half - 0.873), 0, 0 if h == 1 else pi)
            q.B(0, 0, 1.365, 0.068, 0.012, 2.671, 'nywhite')
            q.B(0, -0.043, 1.361, 0.042, 0.045, 0.186, 'nysky')
            q.B(0, -0.049, 1.364, 0.049, 2.362, 0.32, 'nyblue')
            q.text(title, 0, -0.081, 2.532, 0.143, 'nywhite')
            q.B(-0.552, -0.064, 0.117, 0.038, 2.426, 0.202, 'nycyan')
            q.text('%02d' % (1 + j), -0.552, -0.089, 2.528, 0.064, 'nywhite')
            for k in range(2):
                q.B(0, -0.062, 1.184, 0.021, 2.219 - 0.884 * k, 0.049, 'nynote')
                for i in range(5):
                    q.B(
                        -0.32,
                        -0.058,
                        0.504 - 0.032 * ((i + j) % 3),
                        0.027,
                        2.118 - k * 0.88 - 0.059 * i,
                        0.018,
                        'nygrid',
                    )
                for i in range(9):
                    size = 0.062 + 0.227 * (0.5 + 0.5 * sin((i + 2 * j) * 1.058 + 0.65 * k))
                    q.B(
                        0.051 + i * 0.066,
                        -0.061,
                        0.051,
                        0.027,
                        1.843 - k * 0.88,
                        size,
                        ('nyblue', 'nycyan', 'nyrust', 'nynote')[(j + k + i) % 4],
                    )
                for i in range(3):
                    q.B(0, -0.066, 0.967 - 0.041 * i, 0.018, 1.696 - k * 0.884 - 0.052 * i, 0.019, 'nyseam')
            q.B(-0.031, -0.057, 1.234, 0.025, 0.308, 0.253, 'nytint')
            for i in range(8):
                q.B(-0.509 + 0.139 * i, -0.079, 0.066, 0.021, 0.361, 0.147, 'nywhite')
            for s in (-1, 1):
                q.B(0.529 * s, 0, 0.063, 0.568, 0.009, 0.055, 'nynickel')
                q.B(0.669 * s, 0.028, 0.032, 0.047, 0.009, 2.701, 'nyface')
    # Upright design mock-up next to the rows of posters.
    for h in [-1, 1]:
        q = o.at(H.west + 5.619, h * (H.half - 1.17), 0, pi / 2 - 0.641 * h)
        q.rosette(0, 0, 1.377, 0.865, 0.008, 0.121, 'nyblack', 0.135)
        q.B(0, 0.269, 0.836, 0.202, 0.126, 1.271, 'nyexhibit')
        q.B(0, 0.127, 0.912, 0.126, 0.692, 0.862, 'nytv')
        q.B(0, 0.061, 0.841, 0.026, 0.763, 0.704, 'nysky')
        for i in range(8):
            q.B(0, 0.036, 0.581 - 0.036 * (i % 3), 0.029, 0.889 + 0.051 * i, 0.016, 'nyivory')
        for s in (-1, 1):
            q.C(s * 0.447, -0.156, 0.039, 0.092, 0.704, 'nynickel', 12)
            q.B(s * 0.447, -0.147, 0.145, 0.186, 0.785, 0.042, 'nytool')
        q.text('同济汽车', 0, 0.032, 1.371, 0.114, 'nywhite')


def exhibition(hall):
    o = part(hall, '室内 · 中庭与回廊', 'C2、W1。约 420 平方米，方位与进深由照片关系推测。', A).at(
        0, H.mid, H.deck
    )
    tiling(o)
    wall(o)
    sides(o)
    roof(o)
    o.finish()
    if HI:
        s = part(hall, '室内 · 汽车展陈', 'C2。车型与布置为示意，图版为重新排版。', A).at(0, H.mid, H.deck)
        exhibits(s, hall)
        posters(s)
        s.finish()
