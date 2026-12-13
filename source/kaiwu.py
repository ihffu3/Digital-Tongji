"""Kaiwu. Three separate north labs, western courts and the east entrance."""

from kaiwu_east import *
from roofs import vent, rooftop_grid


def northern(hall, b):
    # Slits in the three pavilions, horizontal sunshades in the two interstices.
    p = Part(b, kw)
    top = D.northHeight
    y = D.apron
    width = D.ribWidth
    foil = D.ribWidth / 10.21
    aperture = 0.311
    for j in range(3):
        right = D.ribEnd - j * D.pitch
        left = right - width
        xc = right - 0.5 * width
        core = kw.r(xc, 64.752, width - 0.031, 12.981)
        b.solid(core, 0.113, top - 0.564, 'kwrock', 'tar')
        cap(b, core, top - 0.347, 0.316, 0.047, 'kwrock', 'tar')
        for s in [-1, 1]:
            row = p.at(xc, y if s < 0 else 71.877, 0, 0 if s < 0 else pi)
            row.B(0, 0.583, width, 0.408, 0.111, top - 0.352, 'kwglass2')
            # Ten dark openings with stone blades between. The last strip turns the corner.
            edges = [(k + 0.62) * foil - width * 0.5 for k in range(10)]
            xs = [-width / 2 - aperture * 0.5] + edges + [width / 2 + aperture * 0.5]
            for k in range(11):
                l, r = xs[k] + aperture * 0.5, xs[k + 1] - aperture * 0.5
                row.box(l + 0.008, r - 0.008, 0.075, 0.418, 0.108, top - 0.054, 'kwash')
                for i in range(15):
                    dz = (top - 0.142) / 15
                    row.B(
                        0.5 * (l + r),
                        0.034,
                        r - l,
                        0.093,
                        0.142 + i * dz,
                        dz - 0.014,
                        ('kwlight', 'kwivory', 'kwcap')[(i + j + 3 * k + j * i) % 3],
                    )
                if k < 10:
                    a = edges[k]
                    for layer in [0, 1, 2, 3]:
                        row.B(a, 0.211, aperture + 0.026, 0.376, 4.911 + layer * 3.347, 0.116, 'kwsteel')
                    for d in [-1, 1]:
                        row.B(a + d * 0.126, 0.176, 0.026, 0.221, 0.276, top - 0.515, 'kwjoint')
            row.B(0, 0.363, width + 0.062, 0.818, top - 0.16, 0.167, 'kwivory')
            row.B(0, 0.223, width + 0.023, 0.342, 0.003, 0.271, 'kwslate')
        # Match the service hoods visible in the current and older aerials.
        for k in range(4):
            vent(b, kw(xc - 4.992 + k * 2.939, 67.822), kw.t, top - 0.325, 2.457, 1.562, 0.811)
        for s in [-1, 1]:
            p.B(xc - 4.54, 64.668 + s * 4.089, 2.391, 2.979, top - 0.343, 1.073, 'kwash')
            p.B(xc - 4.54, 64.668 + s * 4.089, 2.512, 3.12, top + 0.674, 0.146, 'kwlight')
        if j == 2:
            continue
        l = right - D.pitch
        span = left - l
        u = (l + left) * 0.5
        p.B(u, 64.661, span + 0.123, 11.389, 0.122, top - 1.777, 'kwglass')
        p.B(u, 64.653, span + 0.12, 11.942, 5.198, top - 6.823, 'kwjoint')
        p.B(u, 64.659, span + 0.251, 12.731, top - 0.499, 0.353, 'kwcap')
        for sgn in [-1, 1]:
            q = p.at(u, 58.512 if sgn < 0 else 70.827, 0, 0 if sgn < 0 else pi)
            q.B(0, 0.284, span, 0.534, 4.71, 0.517, 'kwcap')
            for k in range(5):
                q.B(span * (k / 4 - 0.5), 0.423, 0.071, 0.257, 0.249, 4.461, 'kwjoint')
            for k in range(51):
                q.B(span * ((k + 0.5) / 51 - 0.5), 0.341, 0.031, 0.131, 5.229, 4.832, 'kwsteel')
            for row in range(2):
                zz = 10.037 + row * 3.975
                q.B(0, -0.031, span, 0.466, zz + 3.506, 0.457, 'kwcap')
                for k in range(6):
                    z = zz + 0.317 + k * 0.547
                    q.B(0, -0.042, span, 0.463, z, 0.127, 'kwshadow')
                    q.B(0, -0.283, span, 0.063, z + 0.022, 0.097, 'kwstain')
    # The end wall hides the eastern service stair except for its slender vertical slot.
    end = p.at(74.3, 59.1, 0, pi / 2)
    end.box(-0.04, 12.84, 0.111, 3.338, 0.072, top - D.cap - 0.076, 'kwash')
    end.box(0.152, 12.853, -0.01, 0.169, 0.241, top - D.cap - 0.193, 'kwglass')
    panel(end, 0, 6.802, -0.133, 0.126, top - D.cap, 6, 15)
    panel(end, 8.143, 12.84, -0.133, 0.126, top - D.cap, 4, 15)
    for k in range(4):
        end.B(7.471, 0.031, 1.396, 0.174, 1.581 + k * 4.251, 0.155, 'kwjoint')
    end.B(7.468, -0.057, 0.102, 0.188, 0.216, top - D.cap - 0.431, 'kwrock')
    end.B(6.391, 1.581, 12.923, 3.378, top - D.cap - 0.191, 0.196, 'kwcap')
    # The lower gallery continues under the screen to the north-west lecture block.
    p.B(10.228, 62.733, 16.785, 11.663, 3.243, 11.113, 'kwglass3')
    p.B(9.898, 63.613, 17.593, 10.752, 14.272, 0.531, 'kwcap')
    for j in range(9):
        p.B(2.78 + 1.579 * j, 56.836, 0.138, 0.32, 3.503, 10.81, 'kwsteel')
    p.B(9.713, 53.171, 6.294, 30.126, 0.138, 15.436, 'kwglass2')
    for s in [-1, 1]:
        for j in range(13):
            p.B(9.713 + s * 3.117, 38.772 + 1.675 * j, 0.256, 0.14, 0.118, 15.67, 'kwsteel')
        for j in range(4):
            p.B(9.713 + s * 3.133, 48.23, 0.348, 19.791, 3.63 + 3.977 * j, 0.526, 'kwlight')
    p.B(9.713, 53.171, 6.646, 30.234, 15.53, 0.437, 'kwrock')
    wing = kw.r(-8.236, 66.896, 24.676, 19.082)
    shell(b, wing, 0.131, 16.981, 4, 'kwrock', 'slit', 2.012, 116)
    cap(b, wing, 17.621, 0.478, 0.413, 'kwash', 'tar')
    p.B(-15.414, 54.172, 10.862, 6.413, 0.124, 3.838, 'kwglass2')
    p.B(-15.414, 54.172, 10.914, 6.544, 3.913, 0.218, 'kwash')


def courts(hall, b):
    # Roof outline traced on multiple dates, S1/S11. West service court and
    # three roof lights; the offset front screen is only on the east.
    p = Part(b, kw)
    span = kw.r(-4.66, 11.837, 93.287, 23.48)
    rear = kw.r(-20.77, 35.014, 61.162, 9.822)
    east = kw.r(28.93, 28.147, 38.214, 24.239)
    gallery = A.r(8.983, 21.177, 10.38, 33.126)
    cafe = CAFE.r(0, 7.248, 16.753, 14.72)
    # The reading cafe is an interpretation. Leave both partial interiors open.
    b.solid(span - gallery - cafe, -0.049, 16.301, 'kwrock', 'tar')
    b.solid(rear - gallery, 0.014, 13.221, 'kwcap', 'tar')
    b.solid(east - gallery - span, 0.091, D.roof - 0.393, 'kwcap', 'tar')
    # Upper cover outside the double-height rooms.
    cap(b, span - gallery, 16.473, 0.438, 0.091, 'kwrock', 'tar')
    cap(b, rear, 13.511, 0.376, 0.078, 'kwcap', 'tar')
    cap(b, east - span, D.roof - 0.224, 0.346, 0.043, 'kwrock', 'tar')
    b.solid(CAFE.r(0, 7.237, 17.036, 14.961), 11.166, 5.16, 'kwlight', 'tar')
    b.solid(kw.r(-34.733, 12.032, 32.883, 23.978), 16.391, 2.68, 'kwlight', 'tar')
    cap(b, kw.r(-34.731, 12.024, 32.787, 23.936), 19.43, 0.471, 0.146, 'kwcap', 'tar')
    for x, y, l, w, z in [
        (-32.496, 9.861, 12.753, 6.018, 19.434),
        (-10.853, 9.638, 18.334, 6.934, 16.482),
        (26.079, 27.374, 29.396, 6.476, D.roof - 0.185),
    ]:
        rooflight(b, kw(x, y), l, w, kw.t, z, 'facglass3')
    for j in range(6):
        vent(b, kw(-48.21 + 4.132 * j, 17.68), kw.t, 19.431, 3.642, 2.163, 1.229)
    for j in range(5):
        vent(b, kw(-9.711 + j * 4.151, 19.37), kw.t, 16.493, 3.462, 1.926, 1.409)
    for j in range(4):
        vent(b, kw(-41.775 + 5.912 * j, 34.133), kw.t, 13.511, 4.227, 2.179, 0.927)
    rooftop_grid(b, kw.r(20.173, 9.413, 36.431, 16.275), 16.501, kw.t, 3.844)
    p.B(35.942, 18.917, 8.793, 4.54, 16.516, 2.393, 'kwcap')
    p.B(35.942, 18.917, 8.911, 4.654, 18.844, 0.255, 'kwrock')
    for j in range(7):
        p.B(-44.912 + j * 4.256, 26.801, 0.381, 6.916, 12.746, 0.754, 'kwivory')
    p.B(-19.481, 26.912, 64.014, 6.78, 0.113, 2.921, 'kwglass2')
    for j in range(3):
        p.B(-47.115 + 25.33 * j, 26.809, 6.318, 6.768, 3.026, 10.076, 'kwglass3')
        p.B(-47.115 + 25.33 * j, 26.809, 6.497, 6.816, 13.069, 0.194, 'kwrock')

    # Shoulders of the court and service side.
    def side(x, y, t, width, stories, step, m):
        s = p.at(x, y, 0, t)
        n = max(1, round(width / 1.837))
        s.B(width * 0.5, -0.079, width, 0.166, 0.259, stories * step, 'kwglass2')
        for j in range(n + 1):
            s.B(j * width / n, -0.217, 0.271, 0.498, 0.234, stories * step, m)
        for k in range(stories):
            z = 0.238 + k * step
            s.B(width * 0.5, -0.149, width, 0.352, z, 0.916, 'kwcap')
            s.B(width * 0.5, -0.19, width, 0.184, z + step - 0.75, 0.071, 'kwsteel')
            s.B(width * 0.5, -0.216, width, 0.459, z + step - 0.221, 0.224, m)

    side(-51.298, 0.145, 0.0, 91.994, 4, 3.994, 'kwlight')
    side(-51.296, 23.497, -pi / 2, 23.342, 4, 4.057, 'kwrock')
    side(-51.247, 39.91, -pi / 2, 9.768, 3, 4.34, 'kwrock')
    side(6.024, 39.912, pi, 57.342, 3, 4.383, 'kwivory')
    side(47.884, 40.213, pi, 34.633, 3, 4.582, 'kwlight')
    # West side of the east tower and the narrow service cleft below the skylight.
    p.B(42.182, 8.011, 1.115, 15.831, 0.059, 16.297, 'kwrock')
    p.B(39.221, 18.067, 15.946, 4.461, 0.049, 13.762, 'kwlight')
    p.B(42.594, 35.039, 10.81, 9.968, 0.049, 13.612, 'kwcap')
    # Shallow southern entry. The institutional sign and main staircase face east.
    p.B(-10.732, -1.164, 13.429, 3.132, 0.066, 0.458, 'kwash')
    p.B(-10.732, -1.121, 13.411, 3.097, 4.017, 0.364, 'kwrock')
    for x in [-16.191, -5.297]:
        p.B(x, -2.201, 0.461, 0.698, 0.453, 3.654, 'kwsteel')
    p.B(-10.732, -2.964, 12.968, 0.651, 0.053, 0.188, 'kwash')
    p.B(-10.732, -2.623, 12.971, 0.55, 0.193, 0.154, 'kwslate')
    p.B(-10.732, -2.266, 12.971, 0.561, 0.337, 0.15, 'kwcap')


def shelter(p):
    # Blue roof north of the entrance in S1 and S11. Curved profile and
    # structural members are interpreted, as are the parked bicycles.
    palette("kwbikeglass=4587ac kwbikeedge=689abd")
    c = p.at(66.254, 47.031)
    end = 5.827

    def top(x):
        return 2.931 - 0.091 * x * x

    for j in range(5):
        y = -end + j * end * 0.5
        c.B(0, y, 0.272, 0.288, 0.125, 0.217, 'kwash')
        c.B(0, y, 0.093, 0.087, 0.178, 2.741, 'kwsteel')
        for side in [-1, 1]:
            c.R((0, y, 1.718), (side * 1.616, y, top(1.616) - 0.086), 0.032, 'kwstain')
        for k in range(14):
            a = -2.247 + k * 0.321
            b = a + 0.321
            c.R((a, y, top(a) - 0.041), (b, y, top(b) - 0.041), 0.049, 'kwstain')
    for k in range(14):
        a = -2.247 + k * 0.321
        b = a + 0.321
        c.face([(a, -end, top(a)), (b, -end, top(b)), (b, end, top(b)), (a, end, top(a))], 'kwbikeglass')
        c.face(
            [
                (a, end, top(a) - 0.015),
                (b, end, top(b) - 0.015),
                (b, -end, top(b) - 0.015),
                (a, -end, top(a) - 0.015),
            ],
            'kwbikeedge',
        )
    for i in range(-3, 4):
        x = i * 0.749
        c.B(x, 0, 0.064, end * 2 + 0.091, top(x) - 0.071, 0.082, 'kwbikeedge')
    for i in [-1, 1]:
        c.B(i * 0.397, 0, 0.043, end * 2, 0.361, 0.044, 'kwsteel')
        for k in range(16):
            u = -5.523 + 0.738 * k
            c.R((i * 0.391, u, 0.399), (i * 0.623, u, 0.139), 0.014, 'kwsteel')
        for k in [-1, 1]:
            c.R((i * 0.397, k * end, 0.141), (i * 0.397, k * end, 0.39), 0.022, 'kwjoint')


def build(hall):
    b = hall.b
    northern(hall, b)
    courts(hall, b)
    entrance(hall, Part(b, A))
    shelter(Part(b, kw))
    b.save()
    if HI:
        from kaiwu_inside import atrium
        from kaiwu_cafe import make

        atrium(hall)
        make(hall)
