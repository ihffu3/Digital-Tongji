"""Zhixin 117. Folding seats, wooden coffers and two side aisles.
Z5–9 guide the screen and finish. The room position, number of seats,
coffer grid and service openings are a reconstruction, not a seating plan.
"""

from zhixin import *
from classroom import badge
import zhixin_lobby  # Registers the shared desk and sign materials.

AUD = Axis(zx(53.449, 35.584), zx.t)
BASE = 0.274
HALF = 6.411
DEPTH = 18.52
HEIGHT = 4.933
PITCH = 0.584
ROWS = 13
SEATS = 16
FIRST = 5.378
RUN = 0.938


def pad(o, y, z, w, h, depth, tilt, rad, mat, fine):
    # A rounded wooden panel or piped cushion. Plane faces point toward the
    # stage. With a -90 degree tilt the surface points upward.
    r = min(w * 0.47, h * 0.47, rad)
    sine, cosine = sin(tilt), cos(tilt)
    half = depth * 0.5
    bevel = min(0.014 if mat.startswith('zxplush') or mat == 'zxteal' else 0.004, half * 0.69, r * 0.75)
    seams = (
        [
            (-half, 0.001),
            (-half + bevel, 0.0),
            (half - bevel, 0.0),
            (half - 0.19 * bevel, 0.52 * bevel),
            (half, bevel),
        ]
        if fine
        else [(-half, 0.0), (half - bevel, 0.0), (half, bevel)]
    )
    prev = None
    for d, inset in seams:
        ring = []
        for j in range(4):
            xc = (w * 0.5 - r) * (1 if j == 0 or j == 3 else -1)
            zc = (h * 0.5 - r) * (1 if j < 2 else -1)
            pieces = 4 if fine else 1
            for k in range(pieces + 1):
                a = pi * 0.5 * (j + k / pieces)
                u = xc + (r - inset) * cos(a)
                v = zc + (r - inset) * sin(a)
                ring.append(o.point(u, y - v * sine - d * cosine, z + v * cosine - d * sine))
        if prev is None:
            o.b.face(ring[::-1], mat)
        else:
            for k in range(len(ring)):
                o.b.face([prev[k - 1], prev[k], ring[k], ring[k - 1]], mat, True)
        prev = ring
    o.b.face(prev, mat)


def level(row):
    return 0.19 * max(0, row - 1)


def seating(o):
    rng = random.Random(11723)
    for i in range(ROWS):
        y = FIRST + i * RUN
        z = level(i)
        if i >= 2:
            o.B(
                0,
                y + 0.018,
                2 * HALF - 0.024,
                RUN + 0.003,
                -0.028,
                z + 0.028,
                'zxash' if i % 2 else 'zxmaple2',
            )
            for side in [-1, 1]:
                o.B(side * 5.393, y - 0.367, 1.092, 0.104, z, 0.002, 'zxyellow')
                o.B(side * 5.393, y - 0.405, 1.092, 0.017, z + 0.002, 0.003, 'zxframe')
        for j in range(SEATS + 1):
            x = (j - SEATS / 2) * PITCH
            a = o.at(x, y, z)
            a.B(0, 0, 0.044, 0.332, 0.006, 0.024, 'zxblack')
            a.B(0, 0, 0.026, 0.046, 0.026, 0.646, 'zxframe')
            a.B(0, -0.144, 0.027, 0.311, 0.625, 0.036, 'zxblack')
            a.B(0, -0.153, 0.058, 0.368, 0.653, 0.034, 'zxframe')
            a.B(0, -0.306, 0.02, 0.026, 0.006, 0.636, 'zxblack')
            a.B(0, -0.145, 0.027, 0.327, 0.232, 0.026, 'zxblack')
            a.B(0, -0.297, 0.039, 0.044, 0.004, 0.013, 'zxframe')
            a.R((-0.064, -0.166, 0.262), (0.064, -0.166, 0.262), 0.019, 'zxframe', 9)
            if j in (0, SEATS) and i > 1:
                a.B(0, -0.142, 0.035, 0.276, 0.038, 0.584, 'zxframe')
                a.B(0.019 if j else -0.019, -0.142, 0.004, 0.242, 0.113, 0.454, 'zxhinge')
        for j in range(SEATS):
            a = o.at((j + 0.5 - SEATS / 2) * PITCH, y, z)
            exact = i < 3 or (i == 6 and j > 9)
            flat = (i == 0 and j in (4, 5, 6, 9, 10, 11)) or (i > 1 and rng.random() < 0.137)
            col = 'zxplush' if (i + j * 2) % 6 else 'zxteal'
            pad(a, 0.129, 0.704, 0.548, 0.537, 0.022, -0.276, 0.031, 'zxback', exact)
            pad(a, 0.074, 0.651, 0.536, 0.327, 0.067, -0.273, 0.038, col, exact)
            pad(a, 0.163, 0.894, 0.538, 0.134, 0.063, -0.222, 0.028, 'zxteal', exact)
            pad(a, 0.138, 0.823, 0.512, 0.009, 0.014, -0.265, 0.004, 'zxseam', False)
            a.B(0, 0.059, 0.532, 0.061, 0.495, 0.069, 'zxframe')
            if flat:
                pad(a, -0.155, 0.389, 0.521, 0.398, 0.019, -pi / 2, 0.022, 'zxback', exact)
                pad(a, -0.148, 0.441, 0.522, 0.417, 0.083, -pi / 2, 0.043, col, exact)
                for side in [-1, 1]:
                    a.R((side * 0.224, -0.169, 0.24), (side * 0.224, -0.092, 0.392), 0.019, 'zxframe', 7)
            else:
                pad(a, -0.173, 0.314, 0.52, 0.429, 0.019, -0.107, 0.027, 'zxback', exact)
                pad(a, -0.126, 0.327, 0.51, 0.419, 0.071, -0.107, 0.046, col, exact)
                for side in [-1, 1]:
                    a.B(side * 0.242, -0.198, 0.067, 0.027, 0.224, 0.07, 'zxframe')
                    a.R((side * 0.201, -0.222, 0.258), (side * 0.268, -0.222, 0.258), 0.022, 'zxblack', 7)
                    if not exact:
                        continue
                    for h in [0.145, 0.482]:
                        dy = -0.187 + (h - 0.314) * 0.108
                        a.R((side * 0.209, dy + 0.012, h), (side * 0.209, dy - 0.005, h), 0.009, 'zxframe', 9)
                    a.R((side * 0.22, 0.121, 0.734), (side * 0.22, 0.159, 0.734), 0.009, 'zxhinge', 8)
    # Narrow freestanding writing tables in front of the first row.
    for n in range(6):
        a = o.at((n - 2.5) * 1.094, FIRST - 0.851, 0.0)
        a.rosette(0, 0, 0.339, 0.259, 0.004, 0.018, 'zxframe', 0.027)
        a.B(0, 0, 0.037, 0.052, 0.021, 0.578, 'zxframe')
        a.rosette(0, 0, 0.523, 0.272, 0.591, 0.018, 'zxframe', 0.037)
        if n not in (1, 3, 4):
            continue
        a.C(-0.119, -0.014, 0.032, 0.61, 0.087, 'zxtable', 18, 0.046)
        a.C(-0.119, -0.014, 0.046, 0.697, 0.004, 'zxsnow', 18)
        a.B(0.069, 0.023, 0.195, 0.17, 0.61, 0.012, 'zxpaper', 0.037)
        a.B(0.073, 0.009, 0.123, 0.009, 0.622, 0.007, 'zxblack', 0.318)


def acoustic(o, x0, x1, y0, y1, front, back, key):
    # A sawtooth in section with a recessed light slot at the shallow end.
    A = (x0, y0, front)
    B = (x1, y0, front)
    C = (x1, y1, back)
    E = (x0, y1, back)
    a = (x0, y0, front + 0.065)
    b = (x1, y0, front + 0.065)
    c = (x1, y1, back + 0.065)
    d = (x0, y1, back + 0.065)
    for quad in [[A, E, C, B], [a, b, c, d], [A, B, b, a], [E, d, c, C], [A, a, d, E], [B, C, c, b]]:
        o.face(quad, key)


def canopy(o):
    # The front edge of each blade overlaps the next light recess.
    o.B(0, DEPTH / 2, 2 * HALF + 0.14, DEPTH + 0.106, HEIGHT + 0.374, 0.177, 'zxframe')
    nx, ny = 7, 10
    gap = (DEPTH - 2.138) / ny
    width = 2 * HALF / nx
    for row in range(ny + 1):
        for j in range(nx):
            y = 2.138 + gap * (row - (j % 2) * 0.5)
            y0 = max(2.138, y) + 0.006
            y1 = min(DEPTH, y + gap) - 0.009
            if y1 - y0 < 0.3:
                continue
            x = -HALF + width * j
            dz = 0.303 if y0 > 2.15 else 0.0
            acoustic(
                o,
                x + 0.008,
                x + width - 0.008,
                y0,
                y1,
                HEIGHT - 0.134 if y0 > 2.15 else HEIGHT - 0.041,
                HEIGHT + dz,
                'zxoak' if (row + j) % 4 else 'zxoak3',
            )
            if y0 > 2.152:
                o.B(x + width / 2, y0 - 0.077, width - 0.094, 0.112, HEIGHT + 0.116, 0.161, 'zxframe')
                o.B(x + width / 2, y0 - 0.113, width - 0.136, 0.094, HEIGHT + 0.087, 0.131, 'zxled')
                o.B(x + width / 2, y0 - 0.111, width - 0.166, 0.107, HEIGHT + 0.218, 0.063, 'zxsnow')
                o.B(x + width / 2, y0 - 0.016, width - 0.022, 0.046, HEIGHT - 0.099, 0.225, 'zxoak')
            if (3 * j + row) % 7 == 1:
                # Recessed housings are anchored to the actual sloping panel.
                u = y0 + 0.276 * (y1 - y0)
                level = HEIGHT + (0.724 * (-0.134 if y0 > 2.15 else -0.041) + 0.276 * dz)
                o.C(x + width / 2, u, 0.062, level - 0.057, 0.109, 'zxframe', 14)
                o.C(x + width / 2, u, 0.042, level - 0.061, 0.008, 'zxhinge', 14)
    # Open metal ceiling grid over the rostrum.
    for j in range(113):
        o.B((j - 56) * 0.1139, 1.05, 0.019, 2.138, HEIGHT - 0.031, 0.12, 'zxmill')
    for i in range(21):
        o.B(0, i * 0.105, 2 * HALF, 0.017, HEIGHT - 0.026, 0.134, 'zxhinge')
    for i in range(11):
        x = (i - 5) * 1.135
        o.C(x, 1.266, 0.032, HEIGHT - 0.172, 0.209, 'zxframe', 9)
        o.C(x, 1.266, 0.076, HEIGHT - 0.271, 0.151, 'zxblack', 12)
        o.C(x, 1.266, 0.063, HEIGHT - 0.281, 0.013, 'zxled', 14)
    for col in (-1, 1):
        for i in range(4):
            o.light(col * 3.06, 4.661 + i * 3.687, HEIGHT - 0.174, 289, 5.87, 3.126, (1.0, 0.936, 0.836))
            o.at(col * 6.272, 4.519 + i * 3.681, 2.596, col * pi / 2).light(
                0, 0, 0, 61, 1.348, 2.686, (0.85, 0.936, 1.0), pi / 2
            )
    o.light(0, 1.702, HEIGHT - 0.341, 439, 7.01, 1.674, (1.0, 0.949, 0.882))
    o.light(0, 0.424, 2.642, 172, 4.55, 2.55, (0.48, 0.673, 1.0), pi / 2)


def walls(o):
    o.B(0, DEPTH / 2, HALF * 2 + 0.16, DEPTH + 0.2, -0.222, 0.223, 'zxash')
    for i in range(54):
        o.B(
            (i - 26.5) * (HALF / 27),
            3.235,
            HALF / 27 - 0.0016,
            6.461,
            -0.015,
            0.018,
            ('zxmaple', 'zxash', 'zxmaple2', 'zxmaple')[(i * 3 + i // 2) % 4],
        )
    o.B(0, DEPTH + 0.054, 2 * HALF + 0.18, 0.191, 0.0, HEIGHT + 0.433, 'zxkey')
    for j in range(21):
        o.B((j - 10) * 0.611, DEPTH - 0.026, 0.606, 0.061, 1.572, HEIGHT - 1.211, 'zxoak2')
    for side in (-1, 1):
        x = side * HALF
        o.B(x + 0.139 * side, DEPTH / 2, 0.156, DEPTH + 0.11, 0, HEIGHT + 0.41, 'zxglass2')
        o.B(x, 1.39, 0.137, 2.78, 0, HEIGHT + 0.41, 'zxgraph')
        o.B(x, 18.046, 0.093, 1.141, 0, HEIGHT + 0.410, 'zxmint')
        # White acoustic panels alternating with tall daylight strips.
        for i in range(7):
            center = 3.718 + i * 2.165
            o.B(x, center, 0.156, 1.731, 0, HEIGHT + 0.324, 'zxchalk')
            o.B(x - 0.097 * side, center, 0.052, 1.698, 0.014, 0.094, 'zxcurb')
            pos = center + 1.079
            for z in [0.024, 2.516, 4.602]:
                o.B(x - 0.014 * side, pos, 0.158, 0.442, z, 0.06, 'zxmill')
            for k in [-1, 1]:
                o.B(x, pos + k * 0.189, 0.122, 0.055, 0.015, HEIGHT, 'zxhinge')
            o.B(x + 0.014 * side, pos, 0.049, 0.375, 0.079, 4.586, 'zxvelum')
            if i % 2:
                for j in range(47):
                    o.B(x - 0.073 * side, pos, 0.052, 0.352, 1.89 + j * 0.059, 0.026, 'zxalum')


def platform(o):
    o.B(0, -0.099, 2 * HALF, 0.168, 0.0, HEIGHT + 0.358, 'zxblack')
    for j in range(12):
        for i in range(3):
            x = (j - 5.5) * HALF / 6
            if abs(x) > 4.258 and i == 0:
                continue
            z = [0.0, 2.141, 3.676, HEIGHT + 0.271]
            o.B(x, 0.029, HALF / 6 - 0.013, 0.087, z[i] + 0.005, z[i + 1] - z[i] - 0.012, 'zxgraph')
    for s in [-1, 1]:
        x = s * 5.359
        o.B(x, 0.018, 2.117, 0.061, 0, 2.135, 'zxframe')
        o.B(x, 0.054, 1.276, 0.079, 0.015, 2.078, 'zxblack')
        for k in [-1, 1]:
            o.C(x + 0.096 * k, 0.137, 0.011, 0.817, 0.332, 'zxchrome', 8)
        o.B(x, 0.078, 0.367, 0.013, 2.241, 0.139, 'zxmill')
        o.B(x, 0.099, 0.316, 0.017, 2.266, 0.089, 'zxgreen')
        o.R((x - 0.351, 0.419, HEIGHT), (x - 0.351, 0.419, 4.122), 0.024, 'zxframe')
        for i in range(3):
            a = o.at(x, 0.287 + i * 0.049, 3.694 + 0.307 * i)
            a.B(0, 0, 0.971, 0.517, 0, 0.3, 'zxframe')
            a.B(0, 0.269, 0.929, 0.026, 0.03, 0.241, 'zxblack')
            for j in range(18):
                a.B((j - 8.5) * 0.048, 0.289, 0.006, 0.013, 0.038, 0.216, 'zxhinge')
    o.B(0, 1.208, 8.033, 2.357, 0, 0.261, 'zxash')
    for j in range(14):
        o.B(0, 0.124 + 0.166 * j, 8.049, 0.165, 0.256, 0.019, 'zxoak3' if j % 4 == 1 else 'zxmaple2')
    o.B(0, 2.384, 8.04, 0.061, 0.246, 0.03, 'zxmaple')
    o.B(0, 0.111, 5.09, 0.096, 1.016, 2.974, 'zxframe')
    a = o.at(0, 0.177, 1.138, pi)
    a.B(0, 0.012, 4.8, 0.044, 0, 2.72, 'zxindigo')
    for j in range(27):
        for k in range(38):
            x = -2.394 + k * 0.126
            u = x + 0.126
            y = -0.016
            z = 0.344 + 0.148 * sin(x * 1.673 + 0.071 * j) + j * 0.0064
            h = 0.344 + 0.148 * sin(u * 1.673 + 0.071 * j) + j * 0.0064
            a.face(
                [(x, y, z), (u, y, h), (u, y, h + 0.004), (x, y, z + 0.004)], 'zxcyan' if j % 4 else 'zxsky'
            )
    a.text('智 信 讲 堂', 0, -0.024, 1.657, 0.497, 'zxsnow')
    a.text('电 子 与 信 息 工 程 学 院', 0, -0.025, 1.114, 0.123, 'zxwhite')
    a.text('T O N G J I    U N I V E R S I T Y', 0, -0.025, 0.869, 0.087, 'zxsky')
    # A small black rostrum with a recessed lectern and gooseneck microphones.
    c = o.at(2.246, 1.57, 0.275, pi)
    c.B(0, 0, 0.737, 0.452, 0.0, 0.067, 'zxblack')
    c.B(0, 0.013, 0.637, 0.372, 0.064, 1.013, 'zxframe')
    c.B(0, -0.178, 0.613, 0.031, 0.083, 0.973, 'zxblack')
    c.B(0, 0, 0.793, 0.477, 1.052, 0.041, 'zxframe')
    c.B(0, -0.221, 0.782, 0.036, 1.074, 0.072, 'zxframe')
    badge(c, 0, -0.204, 0.716, 0.153)
    c.B(0, 0.01, 0.363, 0.209, 1.094, 0.018, 'zxmill')
    c.B(0, -0.093, 0.356, 0.018, 1.11, 0.187, 'zxblack')
    c.B(0, -0.081, 0.34, 0.01, 1.114, 0.17, 'zxblue')
    for side in [-1, 1]:
        path = [
            (side * 0.269, 0.13, 1.073),
            (side * 0.269, 0.12, 1.224),
            (side * 0.224, 0.084, 1.353),
            (side * 0.162, 0.102, 1.411),
            (side * 0.124, 0.183, 1.427),
        ]
        for u, v in zip(path, path[1:]):
            c.R(u, v, 0.0064, 'zxblack', 9)
        c.R(path[-2], path[-1], 0.014, 'zxframe', 10)
    c.B(0.568, 0.013, 0.344, 0.389, 0.0, 0.062, 'zxblack')
    c.B(0.568, 0.013, 0.341, 0.351, 0.059, 0.888, 'zxframe')
    c.C(0.568, 0.014, 0.036, 0.948, 0.124, 'zxtable', 18, 0.045)
    c.C(0.568, 0.014, 0.045, 1.071, 0.008, 'zxsnow', 18)


def auditorium(hall):
    o = element(hall, '室内 · 117 报告厅', 'Z5–9。座席规模及所在翼楼为推断。', AUD)
    o.z = BASE
    walls(o)
    canopy(o)
    platform(o)
    o.finish()
    chairs = element(hall, '室内 · 117 翻板座席', 'Z6–9，以可见排布推演，非座位表。', AUD)
    chairs.z = BASE
    seating(chairs)
    chairs.finish()
