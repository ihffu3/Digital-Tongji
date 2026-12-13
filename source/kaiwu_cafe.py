"""Reading café in G1/54. The service counter, chairs, shelves and festival
display are original 3D geometry. This is a partial room in a conjectured bay.
"""

from kaiwu_east import *
from kaiwu_inside import ivy

palette(
    """
kwoak=b2762f kwoak2=885025 kwoak3=915832 kwwicker=d0ae75 kwwicker2=c7a567 kwtrim=3e3530
kwsaddle=26272a kwbrown=6a3b25 kwcoffee2=683823 kwcoffee3=6f3f28 kwbench=875c44 kwbirch=b9a38b
kwleaf1=537044 kwleaf2=405e4a kwchalk=ede8d5 kwpearl=ddd7c4 kwwax=e8d8ae
kwbottle=214638 kwappliance=222328 kwbrass=a67a45 kwmark=892222 kwmat=373741
kwlamp=d5c49b kwtile4=433e37 kwcord=5b554e kwseal=b11623 kwflag=d02732 kwstar=f8cd65
kwvelum=e3ebf3 kwcan=a8afaa kwbiscuit=c88231 kwpaper2=f0e8d2 kwcard1=715349 kwcard2=5b5b62 kwcard3=67573b
"""
)
ZC = 0.362


def cup(c, x, y, z, angle=0.0, coffee=True):
    p = c.at(x, y, z, angle)
    p.C(0, 0, 0.078, 0.002, 0.011, 'kwlinen', 16, 0.084)
    p.C(0, 0, 0.069, 0.013, 0.004, 'kwpearl', 16)
    p.C(0, 0, 0.033, 0.017, 0.057, 'kwpearl', 16, 0.052)
    p.C(0, 0, 0.052, 0.072, 0.009, 'kwcup', 16)
    p.C(0, 0, 0.046, 0.079, 0.002, 'kwcoffee2' if coffee else 'kwbronze', 16)
    if coffee:
        for j in range(4):
            r = 0.009 + j * 0.002
            xy = 0.017 - j * 0.008
            oval(p.b, p.point(0.008, xy, 0.0816), (r, r * 0.26, 0.0007), 'kwcream', 9, 4, angle + 0.514)
            oval(p.b, p.point(-0.008, xy, 0.0816), (r, r * 0.26, 0.0007), 'kwcream', 9, 4, angle - 0.514)
    p.arc(0.049, 0, 0.053, 0.021, 0.0052, 'kwpearl', 12, -1.912, 1.911)


def bentwood(c, x, y, t, soft=False, high=False):
    p = c.at(x, y, 0, t)
    z = 0.657 if high else 0.427
    r = 0.306 if soft else 0.235
    wood = 'kwwicker2' if soft else 'kwoak'
    # Tapered legs and crosspieces. Front and back profiles differ.
    for v in [-1, 1]:
        for u in [-1, 1]:
            bottom = (r * u * 0.901, r * v * 0.912, 0.021)
            p.R(bottom, (r * u * 0.821, r * v * 0.777, z - 0.003), 0.017 if not soft else 0.022, wood, 9, 0.026)
            p.C(bottom[0], bottom[1], 0.017, 0.001, 0.022, 'kwtrim', 8)
        p.R((r * v * 0.776, -r * 0.731, z - 0.047), (r * v * 0.776, r * 0.731, z - 0.047), 0.02, wood, 7)
        if high:
            p.R((r * v * 0.853, -r * 0.821, z - 0.428), (r * v * 0.853, r * 0.821, z - 0.428), 0.017, 'kwsteel')
        p.R(
            (r * v * 0.738, -r * 0.758, z - 0.031),
            (r * v * 0.842, -r * 0.901, z + 0.339),
            0.024,
            wood,
            9,
            0.019,
        )
        if soft:
            p.R((r * v * 0.977, r * 0.596, z), (r * v * 0.996, r * 0.572, z + 0.245), 0.016, wood, 8)
            p.rosette(r * v * 0.996, -0.034, 0.054, r * 1.614, z + 0.217, 0.044, wood, 0.016)
    p.rosette(0, 0, 2 * r, 2 * r, z - 0.031, 0.037, wood, 0.051)
    p.rosette(
        0,
        0.013,
        1.939 * r,
        1.721 * r,
        z + 0.003,
        0.112 if soft else 0.044,
        'kwwax' if soft else 'kwsaddle',
        0.078,
        4,
    )
    if not soft:
        oval(p.b, p.point(0, 0.021, z + 0.043), (0.219, 0.196, 0.024), 'kwsaddle', 10, 5, p.a.t)

    # Laminated curved back in three ribbons with a slightly eased top edge.
    def outline(s, d, k):
        yy = -1.108 + 0.506 * s * s
        return (
            s * r * 1.09,
            yy * r + d - (0.014 if k else 0),
            z + 0.264 + k * (0.104 if not soft else 0.159) + 0.026 * s * s,
        )

    for j in range(12):
        t0, t1 = [-1 + 2 * k / 12 for k in (j, j + 1)]
        for d in (-0.018, 0.018):
            p.face([outline(t0, d, 0), outline(t1, d, 0), outline(t1, d, 1), outline(t0, d, 1)], wood, True)
        for k in (0, 1):
            p.face(
                [outline(t0, -0.018, k), outline(t1, -0.018, k), outline(t1, 0.018, k), outline(t0, 0.018, k)],
                'kwwicker2' if soft else 'kwoak3',
            )
        if j in (0, 11):
            u = -1 if j == 0 else 1
            p.face(
                [outline(u, -0.018, 0), outline(u, 0.018, 0), outline(u, 0.018, 1), outline(u, -0.018, 1)], wood
            )
    if high:
        p.R((-r * 0.82, r * 0.848, 0.261), (r * 0.82, r * 0.848, 0.261), 0.02, 'kwsteel')


def tables(c):
    # Long common table with two welded end frames.
    x, y = -4.578, 9.516
    p = c.at(x, y)
    p.rosette(0, 0, 3.943, 0.903, 0.738, 0.067, 'kwoak', 0.018)
    for j in (-1.0, 1.0):
        dx = 1.693 * j
        for k in (-1.0, 1.0):
            p.B(dx, 0.327 * k, 0.066, 0.061, 0.044, 0.711, 'kwappliance', 0.01 * j)
            p.R((dx, 0.356 * k, 0.041), (dx - 0.112 * j, 0.327 * k, 0.737), 0.037, 'kwtrim', 5)
        for z in [0.024, 0.664]:
            p.B(dx, 0, 0.078, 0.756, z, 0.065, 'kwtrim')
        p.B(0, 0.232 * j, 3.389, 0.051, 0.627, 0.072, 'kwtrim')
    for i in range(5):
        p.B(0, -0.363 + 0.181 * i, 3.913, 0.003, 0.803, 0.0024, 'kwbronze')
    for j, x in enumerate([-6.207, -5.486, -4.598, -3.865, -2.991]):
        bentwood(c, x, 8.826 - 0.149 * (j % 3), (0.035, -0.092, 0.177, -0.03, 0.13)[j])
        bentwood(c, x + 0.051, 10.23 + 0.063 * (j % 2), pi + (0.131 if j % 2 else -0.055))
    bentwood(c, -2.278, 9.552, pi * 0.464)
    bentwood(c, -6.914, 9.486, -pi * 0.476)
    for i in (-1, 1):
        cup(p, -0.134 + i * 0.176, -0.24, 0.805, -i * 0.221)
        ivy(p, 0.307 + i * 0.076, 0.033, 0.805, 0.201, 763 + i)
    p.C(1.218, -0.213, 0.033, 0.805, 0.184, 'kwcan', 12)
    p.C(1.218, -0.213, 0.036, 0.851, 0.094, 'kwred', 12)
    p.C(1.218, -0.213, 0.032, 0.988, 0.048, 'kwcan', 12, 0.016)
    p.C(1.218, -0.213, 0.017, 1.036, 0.019, 'kwflag', 10)
    p.B(-1.094, 0.111, 0.219, 0.153, 0.806, 0.037, 'kwjade2', 0.11)
    p.B(-1.094, 0.111, 0.211, 0.149, 0.811, 0.027, 'kwpaper2', 0.11)
    for ix in range(3):
        for iy in range(2):
            u = 0.562 + ix * 2.329
            v = 9.582 + iy * 2.376
            q = c.at(u, v)
            q.C(0, 0, 0.309, 0, 0.046, 'kwmat', 16)
            q.C(0, 0, 0.057, 0.036, 0.702, 'kwtrim', 12)
            q.rosette(0, 0, 0.813, 0.758, 0.708, 0.058, 'kwbirch', 0.048)
            for k in range(4):
                theta = pi * 0.248 + k * pi / 2 + 0.057 * sin(8 * iy + ix * 3 + k)
                a = 0.943 if k == 2 else 0.859
                bentwood(q, a * sin(theta), -a * cos(theta), theta, True)
            cup(q, -0.106, -0.186, 0.764, -0.54, not (ix % 2))
            q.rosette(0.073, 0.038, 0.254, 0.172, 0.765, 0.021, 'kwcream', 0.004)
    # Tall bench with stools at the wall.
    c.B(3.77, 13.438, 7.571, 0.614, 0.984, 0.071, 'kwoak2')
    for j in range(5):
        c.B(0.231 + j * 1.803, 13.447, 0.084, 0.482, 0.021, 0.981, 'kwtrim')
    for i in range(7):
        bentwood(c, 0.684 + i * 0.969, 12.972, 0.017 - 0.027 * (i % 3), False, True)


def volumes(c, x, y, z, w, n, rng):
    shades = [
        'kwolive',
        'kwcream',
        'kwpaper',
        'kwcord',
        'kwred',
        'kwjade2',
        'kwcard1',
        'kwcard2',
        'kwmetal2',
        'kwcard3',
    ]
    pitch = w / n
    for i in range(n):
        h = rng.uniform(0.173, 0.269)
        t = rng.choice(shades)
        a = x - w * 0.5 + pitch * (i + 0.5)
        depth = 0.167 + rng.uniform(-0.018, 0.024)
        c.B(a, y, pitch - 0.004, depth, z, h, t)
        for k in [0, 1]:
            c.B(
                a,
                y - depth * 0.5 - 0.002,
                pitch * 0.707,
                0.004,
                z + h * (0.64 + 0.132 * k),
                0.007,
                'kwpaper2' if t != 'kwcream' else 'kwteak',
            )


def cupboard(c):
    rng = random.Random(5596)
    # Black cubbies are open at varying heights, with beech returns.
    p = c.at(-7.921, 11.257, 0, pi / 2)
    p.B(0, 0.183, 6.481, 0.076, 0.041, 2.531, 'kwrail')
    for j in range(12):
        x = -3.036 + 0.552 * j
        p.B(x, 0.018, 0.029, 0.371, 0.062, 2.535, 'kwtrim')
        count = 4 if j % 3 else 5
        if j == 11:
            break
        for i in range(count):
            z = 0.082 + 2.482 * i / count
            p.B(x + 0.276, 0.027, 0.553, 0.379, z, 0.037, 'kwtrim')
            p.B(x + 0.276, 0.031, 0.501, 0.371, z + 0.031, 0.019, 'kwwicker')
            if (i + j * 3) % 7 in (0, 5, 6):
                volumes(p, x + 0.279, 0.038, z + 0.054, 0.429, 9, rng)
            elif (i + j * 5) % 4 == 1:
                ivy(p, x + 0.271, 0.034, z + 0.055, 0.335, 114 + j)
            elif (3 * j + i) % 4:
                for k in range(3):
                    p.B(
                        x + 0.266,
                        0.034,
                        0.318 - 0.021 * k,
                        0.211,
                        z + 0.056 + 0.039 * k,
                        0.036,
                        ['kwpaper', 'kwjade2', 'kwcream'][k],
                        0.063 * k,
                    )
                p.C(x + 0.277, 0.02, 0.051, z + 0.172, 0.118, 'kwcoffee2', 12, 0.031)
            if j in (1, 5, 7, 9) and i == 2:
                p.B(x + 0.283, -0.176, 0.212, 0.02, z - 0.046, 0.095, 'kwred')
                p.glyph('阅 读', x + 0.283, -0.193, z - 0.001, 0.063, 'kwcream', 0.001)
    p.B(0.0, 0.006, 6.196, 0.422, 2.544, 0.072, 'kwtrim')
    p.B(0.42, 0.023, 1.465, 0.24, 2.61, 1.443, 'kwred')
    p.arc(-0.019, -0.106, 3.631, 0.179, 0.017, 'kwstar', 25)
    for i in range(5):
        t = pi / 2 + i * 2 * pi / 5
        u = t + 4 * pi / 5
        p.R(
            (-0.019 + 0.142 * cos(t), -0.112, 3.631 + 0.142 * sin(t)),
            (-0.019 + 0.142 * cos(u), -0.112, 3.631 + 0.142 * sin(u)),
            0.017,
            'kwstar',
        )
    for i in range(14):
        p.B(-3.414 + i * 0.519, 0.101, 0.04, 0.138, 2.626, 1.334, 'kwtrim')


def counter(c):
    rng = random.Random(3907)
    # Angled pale counter, stepped timber front and the short worktop.
    p = c.at(-4.467, 12.045)
    p.B(-0.138, 0.869, 6.731, 2.103, 0, 0.092, 'kwtile4')
    p.B(-1.817, 0.419, 2.333, 0.843, 0.093, 0.653, 'kwbirch')
    p.B(-1.818, 0.42, 2.402, 0.861, 0.721, 0.051, 'kwmetal')
    p.B(0.049, 0.402, 1.924, 0.794, 0.097, 0.929, 'kwbirch')
    p.B(0.049, 0.401, 1.939, 0.815, 1.017, 0.051, 'kwrock')
    p.face([(-1.25, -0.014, 0.703), (-0.831, -0.014, 0.703), (-0.831, -0.014, 1.06)], 'kwbirch')
    p.B(2.055, 0.421, 2.131, 0.828, 0.091, 1.063, 'kwoak2')
    p.B(2.048, 0.379, 2.303, 0.942, 1.146, 0.083, 'kwrock')
    for i in range(7):
        p.B(
            2.055,
            -0.016,
            2.062,
            0.052,
            0.159 + i * 0.141,
            0.137,
            ['kwoak2', 'kwoak', 'kwoak3', 'kwbench'][i % 4],
        )
    for i, h in enumerate(
        (
            0.099,
            0.134,
            0.281,
            0.14,
            0.211,
            0.36,
            0.144,
            0.205,
            0.102,
            0.286,
            0.359,
            0.421,
            0.376,
            0.271,
            0.189,
            0.307,
            0.415,
            0.199,
            0.238,
        )
    ):
        x = 1.91 + i * 0.061
        p.B(x, -0.047, 0.061, 0.014, 0.095, h, 'kwmark')
        if i in (3, 6, 10, 15):
            p.C(x, -0.055, 0.005, 0.095 + h, 0.087, 'kwmark', 6)
    p.glyph('开物', 1.342, -0.061, 0.837, 0.195, 'kwbrass', 0.005)
    # Coffee machine with portafilter handles, pressure gauge, steam wand and stacked cups.
    q = p.at(-1.537, 0.312, 0.755)
    q.rosette(0, 0, 0.699, 0.476, 0, 0.079, 'kwappliance', 0.026)
    q.rosette(0, 0.117, 0.677, 0.291, 0.078, 0.322, 'kwmark', 0.027)
    q.rosette(0, 0, 0.73, 0.496, 0.303, 0.172, 'kwred', 0.034)
    q.B(0, -0.252, 0.651, 0.031, 0.423, 0.034, 'kwmetal2')
    q.R((-0.163, -0.261, 0.377), (-0.163, -0.276, 0.377), 0.036, 'kwcream', 14)
    q.R((-0.163, -0.279, 0.377), (-0.151, -0.279, 0.398), 0.003, 'kwblack')
    q.glyph('开 物', 0.088, -0.271, 0.373, 0.071, 'kwstar', 0.001)
    for i in [-1, 1]:
        q.C(i * 0.152, -0.139, 0.052, 0.244, 0.064, 'kwstain', 10)
        q.R((i * 0.152, -0.141, 0.272), (i * 0.209, -0.318, 0.277), 0.014, 'kwappliance', 7)
        q.R((i * 0.321, -0.135, 0.326), (i * 0.362, -0.207, 0.101), 0.009, 'silver')
        cup(q, i * 0.152, -0.144, 0.079, pi * 0.45)
    for j in range(4):
        for k in range(2):
            q.C(-0.216 + 0.144 * j, -0.076 + 0.148 * k, 0.048, 0.478, 0.068, 'kwcup', 10, 0.035)
    for j in range(15):
        q.B(-0.282 + j * 0.041, -0.156, 0.02, 0.104, 0.077, 0.008, 'kwstain')
    for x in (-2.482, -0.923, 1.347, 2.695):
        a = p.at(x, 0.436, 1.236 if x > 1 else 0.768)
        a.C(0, 0, 0.091, 0, 0.192, 'kwstain' if x < 0 else 'kwpearl', 12, 0.082)
        a.C(0, 0, 0.085, 0.19, 0.025, 'kwmat', 12)
        for j in range(3):
            a.R((0, 0.024, 0.192), (0.038 * j - 0.039, 0.013 * j, 0.372 + 0.012 * j), 0.007, 'kwblack')
    p.B(0.316, 0.348, 0.492, 0.071, 1.078, 0.201, 'kwtrim')
    p.B(0.316, 0.289, 0.058, 0.134, 1.075, 0.136, 'kwstain')
    p.B(0.069, 0.261, 0.118, 0.074, 1.071, 0.134, 'kwred')
    ivy(p, 2.171, 0.191, 1.231, 0.238, 2802)
    ivy(p, 2.431, 0.143, 1.231, 0.217, 2801)
    # Rear shelves support volumes, coffee tins and teapots.
    c.B(-2.953, 14.317, 3.262, 0.144, 1.773, 0.921, 'kwblackboard')
    c.B(-2.953, 14.319, 3.364, 0.117, 1.726, 0.049, 'kwwalnut')
    c.glyph('开 物 书 吧', -3.149, 14.234, 2.422, 0.206, 'kwchalk', 0.0014)
    for j, txt in enumerate(['咖啡  ·  热茶  ·  牛奶', '阅读与交流']):
        c.glyph(txt, -3.139, 14.231, 2.182 - j * 0.191, 0.119, 'kwcream', 0.0015)
    c.arc(-1.736, 14.217, 2.281, 0.231, 0.012, 'kwpaper', 30)
    for j in range(3):
        c.R((-1.87 + 0.142 * j, 14.201, 2.181), (-1.882 + 0.133 * j, 14.2, 2.415), 0.009, 'kwpaper2')
    c.B(-3.364, 14.135, 4.767, 0.042, 2.951, 0.042, 'kwmetal2')
    for k in range(7):
        c.C(-5.518 + 0.701 * k, 14.129, 0.022, 2.849, 0.124, 'kwcan', 8)
        c.C(-5.518 + 0.701 * k, 14.129, 0.047, 2.846, 0.055, 'facled', 8)
    for j in range(3):
        c.B(-2.946, 14.131, 3.353, 0.426, 0.985 + 0.376 * j, 0.046, 'kwwalnut')
    for j in range(7):
        c.B(-4.599 + j * 0.551, 14.131, 0.035, 0.418, 1.006, 0.731, 'kwoak2')
        if j == 6:
            continue
        for k in range(2):
            x = -4.319 + j * 0.551
            z = 1.031 + 0.376 * k
            if (j + 3 * k) % 4 == 0:
                volumes(c, x, 14.124, z, 0.412, 7, rng)
            elif (j + k) % 5 == 0:
                ivy(c, x, 14.121, z, 0.31, 317 + j * 2 + k)
            else:
                for dx in [-0.12, 0, 0.135]:
                    tone = rng.choice(['kwclay', 'kwcup', 'kwlinen', 'kwbottle'])
                    c.C(x + dx, 14.124, 0.052, z, 0.173, tone, 9)
                    c.C(x + dx, 14.124, 0.052, z + 0.169, 0.056, tone, 9, 0.024)
                    c.C(x + dx, 14.124, 0.027, z + 0.221, 0.043, 'kwbrass', 8)
    c.B(-0.981, 13.751, 0.617, 0.764, 0.081, 1.483, 'kwcan')
    c.B(-0.981, 13.361, 0.554, 0.034, 0.198, 1.284, 'kwglass3')
    for i in range(4):
        c.B(-0.981, 13.337, 0.51, 0.044, 0.267 + 0.302 * i, 0.031, 'kwstain')
    c.C(-0.991, 13.753, 0.162, 1.58, 0.058, 'kwstar', 16)
    c.arc(-0.991, 13.676, 1.916, 0.287, 0.039, 'kwred', 38)
    c.glyph('福', -0.991, 13.611, 1.917, 0.427, 'kwscarlet', 0.012)


def cube(c, x, y, z, r, theta):
    # Pierced red paper squares on a wire cube. Form each open face with real holes.
    ax = theta * 0.63
    R = np.array([[cos(theta), -sin(theta), 0], [sin(theta), cos(theta), 0], [0, 0, 1.0]])
    R = R @ np.array([[1.0, 0, 0], [0, cos(ax), -sin(ax)], [0, sin(ax), cos(ax)]])

    def pt(q):
        return tuple(np.array([x, y, z]) + R @ np.asarray(q) * r)

    for i in range(3):
        for s in [-1, 1]:

            def uv(a, b):
                q = [0.0, 0.0, 0.0]
                q[i] = s
                q[(i + 1) % 3] = a
                q[(i + 2) % 3] = b
                return pt(q)

            for a in [-1.0, 1.0]:
                c.R(uv(a, -1), uv(a, 1), 0.024, 'kwmark')
                c.R(uv(-1, a), uv(1, a), 0.024, 'kwred')
                c.R(uv(a, 0), uv(0, 1), 0.019, 'kwflag')
                c.R(uv(a, 0), uv(0, -1), 0.019, 'kwred')
            for j in range(16):
                t = 2 * pi * j / 16
                u = t + pi / 8
                c.face(
                    [
                        uv(0.632 * cos(t), 0.632 * sin(t)),
                        uv(0.623 * cos(u), 0.623 * sin(u)),
                        uv(0.482 * cos(u), 0.482 * sin(u)),
                        uv(0.482 * cos(t), 0.482 * sin(t)),
                    ],
                    'kwred',
                )
                if j % 4 == 0:
                    c.R(uv(0.17 * cos(t), 0.17 * sin(t)), uv(0.631 * cos(t), 0.631 * sin(t)), 0.021, 'kwred')
            for u in [-1, 1]:
                for v in [-1, 1]:
                    c.R(uv(0.386 * u, 0.944 * v), uv(0.931 * u, 0.388 * v), 0.029, 'kwscarlet', 5)
                    c.R(uv(0.619 * u, 0.621 * v), uv(0.953 * u, 0.955 * v), 0.019, 'kwred', 5)
    c.C(x, y, 0.004, z + r, 6.652 - z - r, 'kwcord', 6)


def bunting(c):
    # Two slack strings carrying small flags, seen in the rear café photograph.
    def star(f, x, z, r, t):
        for k in range(5):
            th = t + pi * 0.4 * k
            tri = []
            for v, s in [(th - 0.2 * pi, 0.382), (th, 1.0), (th + 0.2 * pi, 0.382)]:
                tri.append(f(x + r * s * cos(v), z + r * s * sin(v), -0.0028))
            c.face([f(x, z, -0.0028), *tri], 'kwstar')

    for i, (x, y, z) in enumerate([(-4.771, 7.892, 3.526), (-4.842, 11.416, 3.711)]):

        def strand(u):
            return (x + u * 11.932, y, z + 0.239 * (u - 0.478) ** 2)

        for j in range(33):
            c.R(strand(j / 33), strand((j + 1) / 33), 0.0063, 'kwcord')
        for j in range(34):
            X, Y, T = strand((j + 0.5) / 34)

            def flag(u, v, dy=0):
                return (X + u + 0.009 * sin(8 * v + j), Y + 0.028 * sin(8 * u + 2 * v + j * 0.211) + dy, T - v)

            for k in range(5):
                a = k * 0.036 - 0.09
                b = a + 0.036
                c.face([flag(a, 0), flag(a, 0.237), flag(b, 0.237), flag(b, 0)], 'kwflag', True)
            star(flag, 0.043, 0.052, 0.035, pi / 2)
            for k in range(4):
                phi = -0.935 + k * 0.557
                star(flag, 0.043 + 0.059 * sin(phi), 0.052 + 0.061 * cos(phi), 0.0095, phi - 0.3)
    cube(c, -2.021, 8.036, 3.76, 0.263, 0.87)
    cube(c, -1.103, 11.405, 3.672, 0.238, 0.626)
    cube(c, -2.445, 8.701, 4.652, 0.285, 1.22)


def make(hall):
    hall.a = CAFE
    hall.t = CAFE.t
    b = Body(
        '开物馆 · 休息厅 · 阅读书吧',
        hall.group,
        {'对照': 'G1/54，书架、长桌、柜台与节日悬饰。位置、布置与陈列内容为推绘。'},
    )
    hall.b = b
    c = Part(b, CAFE, ZC)
    c.box(-8.409, 8.409, -0.166, 14.662, -0.52, -0.018, 'kwcoffee')
    for j in range(94):
        x = (j - 46.5) * 0.178
        for k in range(3):
            y = 8.594 + 1.981 * k
            c.B(
                x,
                y + 0.991,
                0.177,
                1.978,
                -0.029,
                0.029,
                ('kwcoffee2', 'kwcoffee3', 'kwbrown', 'kwcoffee3')[(j * 3 + j * k) % 4],
            )
    for i in range(21):
        for j in range(11):
            c.B(
                -8.363 + (i + 0.5) * 0.797,
                0.389 + j * 0.781,
                0.792,
                0.778,
                -0.026,
                0.029,
                'kwtile' if (i * j) % 3 else 'kwtile2',
            )
    c.box(-8.414, 8.414, 14.399, 14.662, -0.03, 8.831, 'kwwall')
    c.box(-8.414, 8.414, -0.176, 14.638, 8.476, 8.753, 'kwpaint')
    c.box(-8.414, 8.414, -0.145, 0.12, -0.068, 8.552, 'kwwall')
    for j in range(18):
        x = -7.922 + j * 0.931
        for k in range(6):
            c.B(x, 14.377, 0.923, 0.066, 0.014 + 0.575 * k, 0.562, 'kwbench' if (2 * j + k) % 3 else 'kwcedar')
        if j % 2 == 1 and j >= 9:
            c.B(x, 14.199, 0.231, 0.286, 0.19, 2.749, 'kwbirch')
        c.B(x, 14.401, 0.923, 0.053, 3.459, 5.123, 'kwwall' if j % 3 else 'kwpaint')
    for u in [-1, 1]:
        c.B(8.307 * u, 7.232, 0.152, 14.568, 0.011, 8.464, 'kwwall')
        for j in range(9):
            y = 0.815 + j * 1.619
            c.B(u * 8.166, y, 0.192, 1.536, 0.117, 3.796, 'facglass7')
            for zz in (0.278, 2.866):
                c.B(u * 8.073, y, 0.116, 1.467, zz, 0.078, 'kwrail')
            c.B(u * 8.114, y - 0.737, 0.246, 0.184, 0.043, 3.913, 'kwtrim')
        c.B(u * 6.994, 7.264, 2.76, 14.571, 3.511, 0.477, 'kwpaint')
        c.B(u * 5.641, 7.263, 0.047, 14.521, 3.462, 0.064, 'kwsteel')
        for j in range(12):
            y = 1.111 + j * 1.109
            c.R((u * 5.75, y, 3.451), (u * 5.939, y, 3.314), 0.041, 'kwappliance', 12)
            c.R((u * 5.932, y, 3.319), (u * 5.946, y, 3.306), 0.03, 'facled', 10)
            c.C(7.448 * u, y, 0.097, 3.485, 0.044, 'facled', 11)
    c.B(-5.321, 13.966, 1.607, 0.803, 0, 3.52, 'kwcedar')
    c.glyph('开物', -5.373, 13.542, 2.34, 0.284, 'kwbrass', 0.009)
    c.B(-0.694, 7.119, 8.327, 9.643, 8.341, 0.14, 'kwvelum')
    for j in range(6):
        c.B(-0.697, 2.39 + 1.882 * j, 8.329, 0.111, 8.243, 0.151, 'kwrail')
    tables(c)
    counter(c)
    cupboard(c)
    bunting(c)
    ivy(c, 7.491, 7.712, 0.051, 1.744, 372)
    hall.lamp(-1.497, 7.134, 8.211, 7.63, 9.421, 1121, (1.0, 0.932, 0.823))
    hall.lamp(-2.763, 11.327, 5.144, 5.136, 4.012, 282)
    hall.lamp(-7.411, 10.674, 3.397, 1.411, 5.337, 234, (0.957, 0.938, 0.917))
    c.finish()
