"""Welcome hall in Zhixin Hall. Z3–5 for glazing, screen and loggia.
The desk contents and screen artwork are original, temporary arrangements.
"""

from zhixin import *

CX = -2.784
Y = 53.24
F = 0.266
RIGHT = CX - H.face
LEFT = CX + H.face
palette(
    """
zxflare=85d0fb zxaqua=5496da zxwhite=ebf3fb zxchalk2=d8d9d9 zxtable=821323 zxtable2=8c162a
zxlinen=952032 zxtitle=f5dfad zxyellow=f1bb50 zxpaper=f0ece4 zxpage=bbcfdf zxwin=858e92
zxgreenery=537849 zxtop=9c8157 zxslim=757b7d zxdesk=cdceca zxpale=e8e3dd zxbrim=7c8082
"""
)


def handrail(o, span, height=1.073):
    count = max(1, round(span / 1.41))
    for k in range(count):
        o.B((k + 0.5) * span / count, 0, span / count - 0.028, 0.032, 0.027, height - 0.099, 'arailglass')
    for k in range(count + 1):
        x = k * span / count
        o.B(x, 0, 0.037, 0.066, 0.0, height - 0.018, 'zxchrome')
        for z in [0.164, 0.849]:
            o.B(x, -0.052, 0.112, 0.064, z, 0.046, 'zxmill')
    o.B(span / 2, 0, span, 0.084, height - 0.069, 0.074, 'zxchrome')


def stairs(o):
    # Folded plate and two parallel stringers with transparent guards.
    rise = (4.234 - F) / 23
    for j in range(23):
        y = 59.575 + j * 0.293
        z = F + j * rise
        o.B(6.898, y, 2.117, 0.311, z + 0.041, rise - 0.04, 'zxhinge')
        o.B(6.898, y, 2.126, 0.323, z + rise - 0.037, 0.039, 'zxcurb')
        o.B(6.898, y - 0.136, 2.127, 0.031, z + rise - 0.002, 0.006, 'zxshadow')
        if j % 2 == 0:
            for s in [-1, 1]:
                o.C(6.898 + s * 0.979, y, 0.013, z + rise, 1.023, 'zxchrome', 7)
    for s in [-1, 1]:
        x = 6.898 + s * 0.979
        o.R((x, 59.48, F), (x, 66.22, 4.074), 0.124, 'zxhinge', 4)
        o.R((x, 59.48, F + 1.099), (x, 66.324, 5.188), 0.032, 'zxchrome', 9)
        for j in range(5):
            y = 59.431 + j * 1.337
            z = F + j * 0.792
            o.face(
                [(x, y, z + 0.22), (x, y + 1.319, z + 1.012), (x, y + 1.319, z + 1.777), (x, y, z + 0.985)],
                'arailglass',
            )
    o.B(6.863, 67.334, 3.255, 2.616, 3.873, 0.361, 'zxmint')
    handrail(o.at(5.271, 66.113, 4.234, pi / 2), 5.832)
    handrail(o.at(5.271, 71.945, 4.234, pi / 2), 1.615)
    o.B(6.67, 70.956, 3.011, 5.114, 3.85, 0.384, 'zxmint')


def loggia(hall, o):
    ax = o.a
    # Alternate paving, reveal strips and balcony edges.
    o.B(CX, 61.391, 22.616, 24.501, 0.092, 0.145, 'zxdado')
    for j in range(16):
        for k in range(17):
            x = CX + (j - 7.5) * 1.405
            y = 50.298 + 1.414 * k
            o.B(
                x,
                y,
                1.397,
                1.406,
                0.213,
                0.053,
                ('zxdesk', 'zxchalk2', 'zxdesk', 'zxconcrete')[(k * 7 + j * 11 + j * k) % 4],
            )
    o.B(CX, 73.308, 22.477, 0.746, 0.21, 0.053, 'zxconcrete')
    o.B(CX, 50.013, 22.551, 0.76, F, 16.021, 'zxchalk2')
    for side in [-1, 1]:
        x = CX + side * 11.124
        o.B(x, 61.757, 0.183, 23.621, F, 16.053, 'zxmint')
        if side < 0:
            o.B(RIGHT - 0.101, 63.293, 0.211, 20.266, F, 15.912, 'zxmint')
        for k in range(6):
            y = 54.736 + 3.212 * k
            for j in range(4):
                if side > 0 and j < 2:
                    continue
                sx = RIGHT if side < 0 else LEFT + 2.967
                z = F + j * 3.886
                for i in range(3):
                    o.B(
                        sx - side * 0.017,
                        y + (i - 1) * 0.894,
                        0.044,
                        0.841,
                        z + 0.925,
                        1.848,
                        'zxwin' if (j + k + i) % 5 else 'zxglass3',
                    )
                    o.B(sx - side * 0.07, y + (i - 1.5) * 0.894, 0.103, 0.048, z + 0.899, 1.913, 'zxalum')
                for dy in [-1.34, 1.34]:
                    o.B(sx - side * 0.089, y + dy, 0.136, 0.067, z + 0.897, 1.924, 'zxmill')
                for pos in [0.898, 2.775]:
                    o.B(sx - side * 0.073, y, 0.143, 2.736, z + pos, 0.049, 'zxmill')
                for q in range(7):
                    o.B(sx - side * 0.08, y, 0.161, 2.702, z + 0.273 + q * 0.093, 0.046, 'zxhinge')
                if side < 0 and j == 0:
                    o.B(sx + 0.061, y, 0.137, 2.736, F, 2.096, 'zxdesk')
                    for m in range(9):
                        o.B(sx + 0.141, y, 0.072, 2.682, F + 0.214 + m * 0.124, 0.069, 'zxbrim')
        for z in [H.rail, H.rail + 4.034, 16.151]:
            if side > 0:
                o.B(6.381, 61.57, 3.479, 23.956, z - 0.672, 0.672, 'zxmint')
                handrail(o.at(4.686, 53.271, z, pi / 2), 19.954)
            else:
                o.B(-11.881, 61.73, 3.086, 23.817, z - 0.671, 0.671, 'zxmint')
            for k in range(7):
                o.C(CX + side * 8.414, 54.37 + 2.831 * k, 0.081, z - 0.694, 0.023, 'facled', 10)
    for y in [H.pierY, 67.812]:
        o.B(H.pierX, y, 0.96, 0.921, F, 16.221, 'zxmint')
        for j in range(1, 8):
            o.B(H.pierX, y, 0.966, 0.923, F + 2.011 * j, 0.011, 'zxdesk')
    # Tall screen, fixed glazed band above, and walkable corridors on two levels.
    o.B(CX, Y - 0.144, H.face * 2, 0.271, H.top - 3 * H.step, 3 * H.step, 'zxshadow')
    for j in range(3):
        for i in range(10):
            o.B(
                CX + H.face * (0.9 - i * 0.2),
                Y - 0.026,
                H.face * 0.2 - 0.013,
                0.059,
                H.top - (j + 1) * H.step + 0.007,
                H.step - 0.014,
                'zxgraph',
            )
    for side in [-1, 1]:
        x = CX + side * (H.face - 1.573)
        o.B(x, Y - 0.221, 3.123, 0.321, F, H.top - 3 * H.step - F, 'zxframe')
        o.B(x, Y - 0.045, 2.12, 0.061, F, 1.798, 'zxblack')
        o.B(x, Y + 0.002, 0.056, 0.061, F, 1.797, 'zxmill')
        for k in [-1, 1]:
            o.C(x + 0.127 * k, Y + 0.085, 0.014, 1.072, 0.532, 'zxchrome')
    for z in [H.rail, H.rail + 4.034]:
        o.B(CX, 51.668, 21.914, 3.147, z - (H.rail - H.course), H.rail - H.course, 'zxmint')
        handrail(o.at(RIGHT, Y, z), H.face * 2)
        for i in range(19):
            x = CX + H.face * (1 - i / 9)
            o.B(x, Y - 0.074, 0.061, 0.132, z - 2.231, 1.445, 'zxmill')
            if i < 18:
                o.B(
                    x - H.face / 18,
                    Y - 0.094,
                    H.face / 9 - 0.045,
                    0.051,
                    z - 2.164,
                    1.21,
                    'zxwin' if i % 4 == 1 else 'zxdesk',
                )
        for k in range(5):
            o.B(CX + (k - 2) * 2.789, 50.454, 2.67, 0.077, z + 0.161, 2.666, 'zxglass4')
            hall.grow(CX + (k - 2) * 3.171, 52.449, z + 0.018, 1.468, 445 + k)
    # Blank reveals, inset door and service conduits facing the stair.
    for idx in range(4):
        y = 53.762 + 5.035 * idx
        o.B(8.236, y, 0.132, 2.165, 0.251, 2.682, 'zxgraph')
        for side in [-1, 1]:
            o.B(8.131, y + side * 0.518, 0.091, 0.964, 0.302, 2.528, 'zxmill')
            o.B(8.073, y + side * 0.518, 0.042, 0.819, 0.536, 2.142, 'zxglass3')
            o.C(8.015, y + side * 0.109, 0.013, 1.194, 0.481, 'zxchrome')
        o.B(8.062, y, 0.168, 0.423, 2.965, 0.147, 'zxgreen')
    for k in range(5):
        o.R(
            (8.133, 55.651, 3.684 + k * 0.096), (8.133, 60.39 + k * 0.108, 3.684 + k * 0.096), 0.026, 'zxmill'
        )
        o.R((8.133, 60.39 + k * 0.108, 3.684 + k * 0.096), (8.133, 60.39 + k * 0.108, 1.533), 0.026, 'zxmill')
    o.B(CX, 61.662, 22.184, 24.041, 16.211, 0.189, 'zxchalk')
    o.B(-1.727, 62.045, 15.842, 17.338, 16.146, 0.066, 'zxvelum')
    for j in range(12):
        o.B(-9.611 + j * 1.435, 62.051, 0.097, 17.526, 16.023, 0.145, 'zxmill')
    for j in range(10):
        o.B(-1.728, 53.341 + j * 1.929, 15.857, 0.139, 16.028, 0.14, 'zxchalk')
    stairs(o)


def screen(o):
    a = o.at(CX + H.offset, Y + 0.144, H.bottom, pi)
    a.B(0, 0.097, 8.084, 0.174, -0.034, 4.55, 'zxframe')
    a.B(0, 0.015, 8, 0.029, 0, 4.48, 'zxnavy')
    for i in range(36):
        z = i * 4.48 / 36
        a.B(0, -0.004, 7.996, 0.009, z, 0.125, ('zxindigo', 'zxblue', 'zxindigo', 'zxnavy')[min(3, i // 9)])
    for k in range(15):
        t = 0.38 * k
        line = [
            (
                -4.0 + 8.0 * j / 46,
                -0.016,
                0.67 + 0.21 * sin(0.14 * j + t * 0.448) + 0.106 * cos(j * 0.253 + t * 0.332) + k * 0.011,
            )
            for j in range(47)
        ]
        for u, v in zip(line, line[1:]):
            a.R(u, v, 0.008, ('zxaqua', 'zxsky', 'zxcyan')[k % 3], 4)
    for i in range(46):
        angle = 2 * pi * i / 46
        x = cos(angle)
        z = 0.74 * sin(angle)
        u = 1.935 + sin(i * 0.558) * 0.101
        radius = min(3.974 / max(0.002, abs(x)), 2.197 / max(0.002, abs(z)))
        s0 = (x * u, -0.013, z * u + 2.24)
        s1 = (x * radius, -0.013, z * radius + 2.24)
        a.R(s0, s1, 0.008, 'zxaqua', 4)
        if not i % 3:
            a.ellipsoid(s1[0], s1[1] - 0.008, s1[2], 0.031, 0.011, 0.031, 'zxflare', 7, 4)
    a.text('相遇在济', -1.54, -0.038, 2.681, 0.773, 'zxsnow', depth=0.004)
    a.text('E 启新程', 1.269, -0.039, 1.899, 0.763, 'zxwhite', depth=0.004)
    a.text('同 济 大 学    电 子 与 信 息 工 程 学 院', 0, -0.042, 0.936, 0.164, 'zxsnow')
    a.text('TONGJI    UNIVERSITY', 0, -0.045, 0.648, 0.133, 'zxwhite')


def counter(o, x, y, index):
    a = o.at(x, y, F, pi)
    a.B(0, 0, 2.663, 0.749, 0.706, 0.061, 'zxpale')
    for j in [-1, 1]:
        for k in [-1, 1]:
            a.C(j * 1.164, 0.27 * k, 0.028, 0.008, 0.712, 'zxframe')
    a.B(0, -0.367, 2.656, 0.041, 0.128, 0.619, 'zxtable')
    for j in range(28):
        t = (j + 0.5) / 28 * 2.641 - 1.32
        a.ellipsoid(
            t,
            -0.389,
            0.434,
            0.079,
            0.02 + 0.016 * cos(t * 8.3),
            0.317,
            'zxtable2' if j % 3 == 1 else 'zxlinen',
            7,
            5,
        )
    a.text('电 子 与 信 息 工 程 学 院', 0, -0.435, 0.444, 0.132, 'zxtitle', depth=0.001)
    for j in [-1, 1]:
        q = a.at(j * 0.634, 0.768, 0.008)
        q.B(0, 0, 0.462, 0.437, 0.411, 0.058, 'zxplush')
        q.B(0, 0.217, 0.47, 0.053, 0.482, 0.35, 'zxteal')
        for k in [-1, 1]:
            q.R((k * 0.185, -0.167, 0), (k * 0.185, -0.167, 0.416), 0.014, 'zxchrome')
            q.R((k * 0.185, 0.187, 0), (k * 0.185, 0.188, 0.817), 0.014, 'zxchrome')
    tag = ['信息登记', '报到服务', '领取资料', '校园导览'][index]
    a.B(0.851, -0.226, 0.684, 0.029, 0.768, 0.18, 'zxyellow')
    a.R((0.553, -0.211, 0.941), (0.553, -0.095, 0.766), 0.016, 'zxgold')
    a.R((1.152, -0.211, 0.941), (1.152, -0.095, 0.766), 0.016, 'zxgold')
    a.text(tag, 0.851, -0.248, 0.858, 0.103, 'zxshadow', depth=0.0011)
    for j in range(8):
        a.B(
            -0.906 + 0.003 * cos(j * 2),
            -0.114,
            0.319,
            0.233,
            0.768 + j * 0.008,
            0.0077,
            'zxpaper' if j % 2 else 'zxpage',
            0.016 * sin(j),
        )
    for j in range(5):
        a.B(-0.907, -0.164 + 0.026 * j, 0.239 if j else 0.151, 0.003, 0.832, 0.001, 'zxmill')
    a.B(-0.827, -0.101, 0.161, 0.017, 0.833, 0.012, 'zxframe', 0.512)
    # Notebook with an opening screen and a bank of separate keys.
    a.B(0, 0.093, 0.38, 0.24, 0.77, 0.016, 'zxslim')
    for k in range(5):
        for j in range(13):
            a.B((j - 6) * 0.026, 0.041 + k * 0.018, 0.022, 0.014, 0.786, 0.003, 'zxframe')
    a.B(0, -0.023, 0.381, 0.014, 0.785, 0.226, 'zxmill')
    a.B(0, -0.013, 0.351, 0.012, 0.798, 0.191, 'zxblue')
    a.B(0, -0.031, 0.052, 0.003, 0.891, 0.033, 'zxchalk2')
    a.C(0.418, 0.082, 0.036, 0.768, 0.212, 'libinnerglass', 14)
    a.C(0.418, 0.082, 0.038, 0.861, 0.065, 'zxcyan', 14)
    a.C(0.418, 0.082, 0.036, 0.977, 0.036, 'libinnerglass', 14, 0.021)
    a.C(0.418, 0.082, 0.022, 1.013, 0.016, 'zxsky', 14)


def foyer(hall):
    o = element(hall, '室内 · 玻璃长廊与迎新厅', 'Z4、Z5，屏幕宽高取采购要求，桌面物品和屏幕图案为新编。')
    hall.b = o.b
    loggia(hall, o)
    screen(o)
    for j in range(4):
        counter(o, CX + 4.272 - 2.728 * j, 59.114, j)
    for x in [CX - 5.983, CX + 5.635]:
        hall.grow(x, 58.271, F, 2.378, int(42 * x))
    hall.lamp(CX, 62.114, 15.613, 11.467, 12.994, 4418, (0.981, 0.994, 1.0))
    hall.lamp(CX, 57.312, 8.304, 9.548, 3.357, 831, (0.961, 0.984, 1.0))
    hall.lamp(CX, 68.789, 6.448, 10.324, 4.062, 741, (0.965, 0.993, 1.0))
    hall.lamp(CX + H.offset, Y + 0.378, 3.543, 7.14, 3.317, 264, (0.271, 0.43, 1.0), 0, pi / 2)
    o.finish()
