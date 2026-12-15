"""A view from the entrance to the display hall.

C7–C8 show the grand piano, window frames, ribbed ceiling and student
energy-saving prototypes at different events. Their locations here are
for a walk-through and should not be read as a present-day inventory.
"""

from ningyuan import *

palette(
    """
nypiano=19191e nylacquer=121316 nykey=efebdd nysharp=11131a nyvelvet=52292b nybrass=c09549
nymusic=e5dfc8 nyink=28282e nyleather=2e2b2d nybeech=8b6843 nyhoney=b98245
nyscreen=f4923c nyorange=e05427 nycard=dce7e7 nywarm=f5dc93 nyember=d23e1e
nybody=eeeee8 nystripes=c62b1c nycar=80ac40 nycanopy=16202c nytyre=2b2a2a
nywall=afaeab nyrib=b2afa9 nychannel=555456 nycharcoal=464949
"""
)
PIANO = (29.531, 39.92, 0.684)


def piano(q):
    # x along the keyboard. A traced spline curls from the short treble
    # wall around the bass strings. Lift the lid on its long hinge.
    rim = [(-0.77, -0.294), (0.77, -0.294), (0.77, 0.361), (0.743, 0.478), (0.69, 0.603)]
    for j in range(1, 17):
        t = j / 16
        rim.append((0.69 - 0.672 * t, 0.603 + 0.668 * (0.5 - 0.5 * cos(pi * t))))
    for j in range(1, 22):
        t = (j / 21) * pi * 0.86
        rim.append((-0.38 + 0.398 * cos(t), 1.271 + 0.374 * sin(t)))
    rim.extend([(-0.771, 1.328), (-0.779, 0.416)])
    case = q.a.poly(*rim)
    # Keybed, soundboard and rim.
    q.b.solid(case, q.z + 0.624, 0.116, 'nypiano')
    q.b.solid(case - case.buffer(-0.044), q.z + 0.725, 0.233, 'nylacquer')
    q.b.solid(case.buffer(-0.061), q.z + 0.728, 0.056, 'nybeech', 'nyhoney')
    q.B(0, -0.209, 1.413, 0.44, 0.688, 0.077, 'nylacquer')
    q.B(0, -0.387, 1.458, 0.058, 0.769, 0.019, 'nyvelvet')
    q.B(0, -0.193, 1.423, 0.041, 0.77, 0.088, 'nypiano')
    for s in [-1, 1]:
        q.B(0.724 * s, -0.235, 0.112, 0.425, 0.674, 0.177, 'nylacquer')
    # A0 to C8. The black keys are indexed by pitch class.
    x = -0.661
    white = 0
    for midi in range(21, 109):
        if midi % 12 in (1, 3, 6, 8, 10):
            q.B(x + (white - 0.5) * 0.02592, -0.271, 0.0142, 0.145, 0.805, 0.031, 'nysharp')
        else:
            u = x + white * 0.02592
            q.B(u, -0.307, 0.02498, 0.231, 0.759, 0.047, 'nykey')
            q.B(u, -0.425, 0.02491, 0.007, 0.788, 0.017, 'nykey')
            white += 1
    assert white == 52
    for j in range(82):
        u = -0.702 + j * 0.01698
        # Front portion of the string fan, inside the curved rim.
        end = 1.384 if u < -0.122 else 0.978 - 0.741 * u
        q.R((u, 0.044, 0.809), (u * 0.824 - 0.087, end, 0.789), 0.00191, 'nybrass', 4)
        q.C(u, 0.046, 0.004, 0.795, 0.029, 'nybrass', 6)
    for j in range(3):
        u = -0.57 + j * 0.419
        q.R((u, 0.045, 0.842), (u - 0.099, 0.791 - 0.22 * j, 0.831), 0.028, 'nybrass', 9)
    q.B(0, 0.018, 1.384, 0.07, 0.858, 0.037, 'nybrass')

    # Low prop angle matching the partially raised lid visible in C7.
    def point(p, h):
        x, y = p
        return (-0.77 + (x + 0.77) * cos(0.177), y, 0.982 + (x + 0.77) * sin(0.177) + h)

    top = [point(p, 0.041) for p in rim]
    base = [point(p, 0) for p in rim]
    q.face(top, 'nylacquer')
    q.face(base[::-1], 'nypiano')
    for i in range(len(rim)):
        q.face([base[i - 1], base[i], top[i], top[i - 1]], 'nylacquer')
    q.R((0.639, 0.306, 0.863), point((0.612, 0.421), 0), 0.014, 'nybrass')
    for y in [0.139, 0.872, 1.206]:
        q.B(-0.761, y, 0.043, 0.084, 0.951, 0.057, 'nybrass')
    for x, y in [(-0.638, -0.146), (0.638, -0.146), (-0.426, 1.369)]:
        q.C(x, y, 0.067, 0.091, 0.554, 'nylacquer', 16, 0.106)
        q.C(x, y, 0.07, 0.058, 0.049, 'nybrass', 14)
        q.R((x - 0.033, y, 0.044), (x + 0.032, y, 0.044), 0.042, 'nybrass', 16)
        q.C(x, y, 0.115, 0.566, 0.058, 'nylacquer', 19)
    # Pedal lyre and its three brass pedals.
    for s in [-1, 1]:
        q.C(0.098 * s, 0.019, 0.014, 0.102, 0.562, 'nybrass')
        q.R((0.089 * s, 0.052, 0.146), (0.177 * s, 0.578, 0.644), 0.01, 'nybrass')
    q.B(0, 0.019, 0.281, 0.121, 0.064, 0.081, 'nylacquer')
    for x in [-0.067, 0, 0.067]:
        q.ellipse(x, -0.085, 0.068, 0.021, 0.093, 0.021, 'nybrass')
    # Stool with button tufting.
    q.rosette(0, -0.873, 0.719, 0.361, 0.405, 0.092, 'nyleather', 0.037)
    for s in (-1, 1):
        for v in (-1, 1):
            q.B(s * 0.298, -0.873 + v * 0.134, 0.052, 0.052, 0.007, 0.428, 'nypiano')
            q.C(s * 0.298, -0.873 + v * 0.134, 0.036, 0.008, 0.026, 'nybrass', 10)
    for i in range(4):
        for j in range(2):
            q.C((i - 1.5) * 0.143, -0.952 + j * 0.156, 0.012, 0.497, 0.003, 'nysharp', 9)


def score(o):
    o.C(0, 0, 0.018, 0.102, 0.967, 'nycharcoal', 10)
    for i in range(3):
        c = o.at(0, 0, 0, i * 2 * pi / 3)
        c.R((0, 0, 0.183), (0.284, 0, 0.009), 0.013, 'nygrid')
        c.R((0.26, 0, 0.018), (0.308, 0, 0.008), 0.016, 'nysharp')
    o.B(0, 0, 0.663, 0.019, 0.989, 0.351, 'nysharp')
    o.B(0, -0.034, 0.67, 0.092, 0.984, 0.024, 'nyink')
    for side in [-1, 1]:
        c = o.at(side * 0.146, -0.021, 1.011)
        c.B(0, 0, 0.287, 0.006, 0, 0.317, 'nymusic')
        for k in range(4):
            base = 0.04 + 0.069 * k
            for i in range(5):
                c.B(0, -0.0035, 0.242, 0.001, base + 0.005 * i, 0.00082, 'nyink')
            for i in range(10):
                u = -0.106 + i * 0.0237
                v = base + 0.0027 * (((k + 1) * (i + 2) + i + side) % 9)
                c.ellipse(u, -0.0046, v, 0.006, 0.001, 0.0038, 'nyink', 7, 4)
                c.B(u + 0.005, -0.004, 0.001, 0.001, v, 0.022, 'nyink')
        c.B(0, -0.0045, 0.137, 0.001, 0.288, 0.006, 'nyink')


def prototype_car(o, k):
    # Streamlined shells inspired by the two student projects in C8.
    # The sweeping shoulder and the lower skirt use separate surfaces.
    clr = 'nystripes' if k == 0 else 'nycar'

    def p(t, v):
        x = 1.436 * cos(t)
        r = max(0, sin(t)) ** 0.776
        z = 0.423 - 0.152 * cos(t)
        return x, 0.461 * r * cos(v), max(0.107, z + 0.317 * r * sin(v))

    for i in range(36):
        a, b = pi * i / 36, pi * (i + 1) / 36
        for j in range(24):
            u, v = 2 * pi * j / 24, 2 * pi * (j + 1) / 24
            poly = [p(a, u), p(b, u), p(b, v), p(a, v)]
            if i == 0:
                poly.pop()
            if i == 35:
                poly.pop(2)
            o.face(poly, clr if j in (0, 1, 11, 12, 13, 22, 23) else 'nybody', True)
    o.ellipse(-0.139, 0, 0.619, 0.659, 0.339, 0.276, 'nycanopy', 36, 17)
    for side in (-1, 1):
        for x in (-0.836, 0.835):
            y = 0.359 * side
            o.R((x, y, 0.194), (x, y + 0.083 * side, 0.194), 0.188, 'nytyre', 22)
            o.R((x, y + 0.086 * side, 0.194), (x, y + 0.096 * side, 0.194), 0.119, 'nycorner', 22)
            o.R((x, y + 0.097 * side, 0.194), (x, y + 0.105 * side, 0.194), 0.072, clr, 20)
        o.R((0.32, side * 0.279, 0.674), (0.492, side * 0.546, 0.689), 0.012, 'nygrid')
        o.ellipse(0.491, side * 0.551, 0.698, 0.076, 0.039, 0.034, clr)
    o.text('0' + str(3 + 2 * k), -0.05, -0.469, 0.389, 0.158, 'nyblack', 0, 0.004)


def gallery(hall):
    o = part(
        hall,
        '室内 · 风采展示厅与门厅',
        'C5、C7、C8、W1。钢琴与节能车取自不同年份的影像，展廊进深和楼内位置推演。',
    ).at(0, 0, D.step)
    # Large-format floor panels and continuous cut-stone returns.
    for i in range(21):
        for j in range(16):
            o.B(
                23.542 + i * 0.996,
                38.756 + j * 0.968,
                0.991,
                0.963,
                -0.004,
                0.012,
                ('nyrock', 'nyrock2', 'nystone', 'nyrock3')[(i * 7 + j * 5 + i // 4) % 4],
            )
    for x in (24.842, 31.734, 40.576):
        o.B(x, 45.93, 0.083, 15.421, 0.008, 0.003, 'nyseam')
    # Slotted downlights and ribs over the lower part of the lobby.
    for j in range(14):
        x = 23.412 + 0.691 * j
        o.B(x, 46.032, 0.701, 15.745, 3.894, 0.198, 'nychannel')
        o.B(x, 46.032, 0.559, 15.752, 3.536, 0.421, 'nyrib')
        o.B(x, 53.716, 0.559, 0.232, 0, 3.55, 'nywall')
        for k in range(7):
            y = 39.612 + 2.138 * k
            o.C(x + 0.337, y, 0.062, 3.817, 0.087, 'nygrid', 12)
            o.C(x + 0.337, y, 0.051, 3.807, 0.014, 'nyglow', 14)
        if j % 3 == 0:
            o.light(x + 0.326, 45.846, 3.392, 242, 1.528, 13.66, (0.959, 0.98, 1.0))
    for y in [39.66, 44.737, 49.842]:
        o.B(38.077, y, 10.803, 0.102, 9.355, 0.073, 'nystrip')
        o.light(38.077, y, 8.943, 532, 8.661, 3.194, (0.961, 0.97, 1.0))
    for s in [35.346, 40.314]:
        o.C(s, 51.472, 0.267, 0.012, 9.434, 'nychalk', 23)
        o.C(s, 51.472, 0.316, 0.009, 0.327, 'nyface', 21)
    for k in range(2):
        o.B(37.881, 52.394, 10.851, 3.161, 4.007 + k * 4.214, 0.447, 'nyivory')
        if not k:
            o.B(37.881, 50.808, 10.916, 0.059, 4.454, 0.913, 'libfacadeglass')
            o.B(37.881, 50.781, 10.945, 0.063, 5.382, 0.057, 'nynickel')
            for j in range(11):
                o.C(32.508 + j * 1.058, 50.79, 0.026, 4.421, 0.977, 'nynickel', 9)
        for j in range(4):
            x = 33.827 + 2.519 * j
            o.B(x, 53.656, 1.717, 0.21, 4.454 * k, 2.647, 'nybrown')
            o.B(x, 53.525, 1.533, 0.094, 4.454 * k + 0.014, 2.519, 'nyglass1')
            o.B(x, 53.437, 0.054, 0.128, 4.454 * k + 0.014, 2.519, 'nynickel')
    # A tiled screen, inspired by the 2017 inauguration. No event photos.
    display = o.at(27.986, 52.737)
    display.B(0, 0, 6.878, 0.431, 0, 3.409, 'nyivory')
    for j in range(5):
        for k in range(3):
            display.B(
                (j - 2) * 1.308,
                -0.228,
                1.298,
                0.076,
                0.756 + k * 0.812,
                0.801,
                ('nyscreen', 'nyorange', 'nyember')[k],
            )
    display.text('科 技  ·  艺 术  ·  人 文', 0, -0.272, 2.711, 0.404)
    display.text('汽 车 学 院    风 采 展 示 厅', 0, -0.273, 1.739, 0.319)
    for s in [-1, 1]:
        display.B(s * 1.74, -0.218, 2.969, 0.059, 0.075, 0.597, 'nywall')
        display.C(s * 0.317, -0.249, 0.016, 0.36, 0.146, 'nygrid', 8)
    for k in range(3):
        o.light(38.741, 39.216 + k * 5.49, 4.241, 182, 3.388, 4.854)
    o.finish()
    music = part(
        hall, '室内 · 琴凳与谱架', 'C7。琴盖、键盘、谱架与脚轮按照片和常见尺度制作，谱页为自绘。'
    ).at(0, 0, D.step + 0.01)
    piano(music.at(PIANO[0], PIANO[1], 0, PIANO[2]))
    score(music.at(27.389, 40.723, 0, 2.617))
    for j in range(2):
        prototype_car(music.at(30.941, 48.449 + j * 2.206, 0.012, -0.476 + j * 0.151), j)
    music.finish()
