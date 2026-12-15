"""Zhizhen Hall. Northwest classroom wing, lower gate and glass soffit.

The photos in Y6 and Y7 supersede parts of the two early Y1 views.
Coordinates, floor heights, room locations and unseen elevations remain
modelled assumptions. No textures were sampled from the reference photos.
"""

import json
from pathlib import Path
from types import SimpleNamespace
from facade import *
from scatter import oval
from planted import zz
from classroom import Local
from engineering import roof_mech, panes

control = json.loads(Path(__file__).with_name('zhizhen_pose.json').read_bytes())
D = SimpleNamespace(**control['frame'])
G = SimpleNamespace(**control['door'])
palette(
    """
zzlip=dddcd7 zzshadow=645f52 zzcase=e8e7df zzgauge=b6b2ad zzjoint=aaaca7 zzsheet=eeeeec
zzliner=aca9a6 zzgap=26282d zzgray=c9c7c1 zzedges=737779 zzsteel=68686a zzmill=adb1b6
zzrib=93948f zzsoffit=cac9c3 zzbase=8d8e8d zzcon=8a8681 zzasphalt=686663 zzwalk=aea8a0
zzmull=303038 zzblue=305274 zzcast2=1a2131 zzblack=202029 zzslot=363339 zzfoil=dadad4
zzpane0=243341 zzpane1=293543 zzpane2=3c4854 zzpane3=4d6071 zzpane4=647986 zzpane5=3f4e5a
zzcurtain=697582 zzdoor=222a35 zzchrome=9da1a7 zzlight=f4f1d5 zzcover=e6e2d8 zzsoil2=7d7160
"""
)


class Shell(Local):
    def panel(self, left, right, near, far, bottom, top, m):
        assert right > left and far > near and top > bottom, (left, right, near, far, bottom, top, m)
        self.B((left + right) * 0.5, (near + far) * 0.5, right - left, far - near, bottom, top - bottom, m)

    def text(self, s, x, y, z, h, m='zzblack', t=0, depth=0.002):
        if HI and bpy:
            return text3(
                self.b.name + ' · ' + s.replace(' ', '')[:12],
                s,
                self.point(x, y, z),
                self.a.t + t,
                h,
                m,
                self.b.group,
                depth,
            )

    def oval(self, x, y, z, w, d, h, m, n=16, k=8, t=0):
        oval(self.b, self.point(x, y, z), (w, d, h), m, n, k, t + self.a.t)


def section(name, ref, ax=zz):
    group = LAB + '/致臻楼 · 工程实践'
    return Shell(
        Body(
            '致臻楼 · ' + name,
            group,
            {'依据': ref, '说明': '按透视照片和常见尺度绘制，设备外形、朝向和室内位置为示意。'},
        ),
        ax,
    )


def crown(o):
    # Y6. The projecting frame ends before the short wing, leaving a
    # vertical strip of glazing over the recess for the side door.
    x = D.lip
    y0 = -30.516
    y1 = D.box
    o.panel(x, -44.902, y0, y1, D.soffit, D.soffit + 0.473, 'zzlip')
    o.panel(x, -44.902, y0, y1, D.top - 0.497, D.top + 0.039, 'zzsheet')
    for y in (y0 + 0.226, y1 - 0.221):
        o.B((x + D.returnX) / 2, y, D.returnX - x, 0.458, D.soffit, D.top - D.soffit, 'zzcase')
    c = o.at(x + 0.69, y1 - 0.406, 0, -pi / 2)
    span = y1 - y0 - 0.814
    for j in range(21):
        p = j * span / 21
        d = span / 21
        c.B(p, 0.019, 0.085, 0.189, D.soffit + 0.459, D.top - D.soffit - 0.91, 'zzmull')
        for k in range(2):
            z = D.soffit + 0.471 + k * (D.top - D.soffit - 0.966) * 0.5
            h = (D.top - D.soffit - 0.969) * 0.5
            c.B(p + d / 2, 0.054, d - 0.061, 0.058, z, h, 'zzpane' + str(2 + (j + j // 5 + k * 2) % 4))
            c.B(p + d / 2, -0.026, d, 0.144, z, 0.119, 'zzsteel')
            c.B(p + d / 2, -0.022, d, 0.153, z + h - 0.909, 0.072, 'zzmull')
            if j % 4 == 1:
                c.B(p + d / 2, -0.037, d - 0.098, 0.032, z + 0.049, h * 0.219, 'zzcurtain')
            if j % 3 == 0:
                c.B(p + d / 2, -0.081, 0.037, 0.036, z + 0.092, h - 0.126, 'zzmull')
        c.B(p, -0.16, 0.062, 0.386, D.soffit + 0.451, D.top - D.soffit - 0.88, 'zzsteel')
    for j in range(11):
        o.B(x + 0.028, y0 + 1.983 + 3.632 * j, 0.059, 0.036, D.soffit, 0.449, 'zzjoint')
    # Window band above the sheltered side entrance.
    for j in range(10):
        y = D.box + 0.743 + 1.591 * j
        for k in range(3):
            o.B(-45.46, y, 0.081, 1.58, 9.34 + k * 4.427, 4.449, 'zzpane' + str((j + k) % 5))
            o.B(-45.562, y, 0.069, 1.597, 9.34 + k * 4.427, 0.159, 'zzmull')
        o.B(-45.51, y - 0.78, 0.153, 0.069, 9.34, 13.623, 'zzmill')
    o.B(-39.741, 16.371, 0.213, 15.236, 0.158, 4.376, 'zzdoor')
    for k in range(8):
        y = 9.05 + 0.937 + 1.848 * k
        o.B(-39.894, y, 0.082, 1.81, 0.21, 4.129, 'zzpane4')
        o.B(-39.948, y - 0.927, 0.094, 0.081, 0.19, 4.267, 'zzmull')
        o.B(-39.96, y, 0.105, 1.846, 3.244, 0.094, 'zzmull')
    o.B(-42.29, 16.373, 5.017, 15.218, 0.064, 0.124, 'zzwalk')
    for j in range(4):
        o.B(-42.75, 10.899 + 3.687 * j, 0.628, 0.217, 4.486, 0.042, 'zzlight')


def wing(o):
    junction(o)
    # End piers and shallow reveal frame. The centre behind the narrow
    # windows is left open for the high hall.
    d = D
    near = d.face - d.inset
    o.panel(d.x0, d.x0 + d.cheeks, d.seat - 0.374, d.face, 0.074, d.height, 'zzsheet')
    o.panel(d.x1 - d.cheeks, d.x1, d.seat - 0.374, d.face, 0.074, d.height, 'zzsheet')
    o.panel(d.x0, d.x1, d.seat - 0.14, d.face, d.height - d.hollow, d.height, 'zzlip')
    for lo, hi in ((d.x0 + 0.422, -27.6), (30.68, d.x1 - 0.402)):
        o.panel(lo, hi, 26.772, near - 0.365, 0.096, d.height - d.hollow, 'zzcase')
        o.B((lo + hi) / 2, 33.816, hi - lo - 0.211, 12.661, d.height, 0.057, 'zzgreen')
        for j in range(6):
            o.B((lo + hi) / 2, 29.142 + 1.789 * j, hi - lo - 0.571, 0.115, d.height + 0.056, 0.045, 'zzrib')
    # Recessed, staggered reveals. A second narrower light appears to
    # either side of each paired slot on alternate floors.
    windows = [d.x0 + d.first + j * d.step + (d.edge if j else 0) for j in range(12)]
    windows.extend([d.x1 - d.far - (14 - j) * d.step for j in range(15)])
    stair = d.x0 + d.first + 12 * d.step + d.gap
    baywidth = 1.573
    for k in range(4):
        z = d.sill + k * d.pitch
        bottom = z if k == 0 else z - d.pitch + d.light
        if not k:
            bottom = 0.073
        o.panel(d.x0 + 0.642, d.x1 - 0.642, near - 0.426, near, bottom, z, 'zzcase')
        if k and HI:
            o.B(0.01, near + 0.005, d.x1 - d.x0 - 1.421, 0.014, z - 0.45, 0.01, 'zzjoint')
        last = d.x0 + 0.532
        for j, x in enumerate(windows):
            w = 0.438 if j == 0 else 1.116 if j in (5, 11, 17, 22) else baywidth
            if j == 12:
                o.panel(last, stair - 0.611, near - 0.426, near, z, z + d.light, 'zzcase')
                o.panel(stair - 0.611, stair + 0.611, near - 0.426, near, z, z + d.light, 'zzlip')
                for off in [0.677, 2.491]:
                    o.B(stair, near + 0.004, 1.146, 0.019, z + off, 0.417, 'zzgap')
                    o.B(stair, near + 0.046, 1.219, 0.111, z + off - 0.061, 0.073, 'zzsheet')
                last = stair + 0.611
            o.panel(last, x - w * 0.5, near - 0.426, near, z, z + d.light, 'zzcase')
            last = x + w * 0.5
            o.B(x, near - 0.289, w + 0.014, 0.083, z, d.light, 'zzpane' + str((k * 2 + j // 2) % 4))
            for sign in (-1, 1):
                o.B(x + sign * (w / 2 - 0.032), near - 0.198, 0.066, 0.179, z, d.light, 'zzslot')
            o.B(x, near - 0.062, w, 0.244, z, 0.041, 'zzgauge')
            o.B(x, near - 0.044, w, 0.147, z + d.light - 0.034, 0.038, 'zzshadow')
            if w > 1.4:
                t = x + (0.173 if k % 2 else -0.173)
                o.B(t, near - 0.116, 0.49, 0.254, z, d.light, 'zzsheet')
                if HI:
                    for s in (-1, 1):
                        o.B(t + s * 0.255, near - 0.145, 0.026, 0.201, z, d.light, 'zzmull')
            if HI:
                o.B(last + 0.47, near + 0.001, 0.008, 0.006, z, d.light, 'zzjoint')
        o.panel(last, d.x1 - 0.512, near - 0.426, near, z, z + d.light, 'zzcase')
    o.panel(
        d.x0 + 0.601,
        d.x1 - 0.61,
        near - 0.417,
        near,
        d.sill + 3 * d.pitch + d.light,
        d.height - d.hollow + 0.123,
        'zzcase',
    )
    for x in [d.x0, d.x1]:
        for j in range(12):
            o.B(x, near - 0.762 - j * 1.041, 0.736, 0.011, 0.193, d.height - 0.37, 'zzjoint')
    o.panel(-27.789, 30.83, 26.743, near - 0.251, 0.019, 0.21, 'zzbase')
    o.panel(-27.877, 30.81, 26.813, near - 0.19, 14.251, 14.529, 'zzroof')
    # Nine raised roof lights in the recessed bay identified in S1.
    for j in range(9):
        x = -20.2 + 5.108 * j
        o.B(x, 31.931, 2.679, 9.187, 14.494, 0.427, 'zzcase')
        o.B(x, 31.933, 2.439, 8.915, 14.921, 0.077, 'frosted')
        for k in range(6):
            o.B(x, 27.64 + 1.704 * k, 2.47, 0.068, 14.99, 0.067, 'zzsteel')
    for j in range(13):
        roof_mech(o.b, zz(-23.433 + 4.124 * j, 38.681), 2.931, 1.635, 14.53, zz.t)


def entry(o):
    # The outside face and the right-hand return of the entrance in Y7.
    d = G
    left = -14.792
    o.panel(
        left - 0.021,
        d.right + 0.026,
        d.front - 0.03,
        d.rear + 0.234,
        d.top + d.rise,
        d.top + d.band + 0.024,
        'zzcase',
    )
    # The shaded soffit rises toward the internal jamb, then steps down
    # over the door heads. The running joints give its depth at eye level.
    for k in range(24):
        l = left + (d.right - left) * k / 24
        r = left + (d.right - left) * (k + 1) / 24
        o.face(
            [
                (l, d.front, d.top),
                (l, d.rear - d.depth, d.top + d.rise),
                (r, d.rear - d.depth, d.top + d.rise),
                (r, d.front, d.top),
            ],
            'zzsoffit',
        )
        if k % 2 == 0:
            o.R(
                (l, d.front, d.top - 0.012),
                (l, d.rear - d.depth, d.top + d.rise - 0.012),
                0.009,
                'zzjoint',
                5,
            )
            o.B(
                (l + r) / 2,
                (d.rear + d.front) / 2,
                0.271,
                0.183,
                d.top + d.rise * 0.56 - 0.129,
                0.074,
                'zzlight',
            )
        o.B(
            (l + r) / 2,
            d.front + 0.136,
            r - l - 0.006,
            0.346,
            d.top,
            d.band,
            ('zzlip', 'zzcase', 'zzsheet')[k % 3],
        )
        o.B((l + r) / 2, d.front - 0.052, 0.382, 0.022, d.top + d.band * 0.52, d.band * 0.452, 'zzlip')
    o.panel(left, d.right, d.rear - d.depth, d.rear + 0.173, d.top, d.top + d.rise, 'zzlip')
    # Broad panel returns are broken up by offset cuts.
    for side, x in [(-1, left), (1, d.right)]:
        for i in range(7):
            for j in range(6):
                h = (d.top - 0.107) / 7
                step = (d.rear - d.front) / 6
                o.B(
                    x - side * 0.006,
                    d.front + (0.5 + j) * step,
                    0.022,
                    step - 0.009,
                    0.105 + h * i,
                    h - 0.008,
                    'zzcase' if (i + j) % 3 else 'zzlip',
                )
        o.B(x - side * d.inset * 0.49, d.rear + 0.078, d.inset, 0.471, 0.209, d.top - 0.204, 'zzsheet')
    # Slim dark plaque. Letters face the entrance.
    o.B(
        d.right - 0.052,
        d.plateY,
        d.plateH * 0.5 - 0.13,
        d.plateW,
        d.plateZ - d.plateH * 0.5,
        d.plateH,
        'zzfoil',
    )
    o.B(
        d.right - 0.104,
        d.plateY,
        0.019,
        d.plateW * 0.98,
        d.plateZ - d.plateH * 0.499,
        d.plateH * 0.98,
        'zzsheet',
    )
    o.text('致 臻 楼', d.right - 0.122, d.plateY, d.plateZ, 0.263, 'zzgap', -pi / 2, 0.011)
    # The doors are recessed behind four glass bays. Frames and the
    # horizontal dark spandrel were read from the group photograph.
    xp = d.right - d.inset
    for j in range(4):
        start = xp - (j + 1) * d.end
        lo = max(start, left)
        hi = start + d.end
        w = hi - lo
        o.B((lo + hi) / 2, d.rear, w, 0.391, d.first, 0.996, 'zzmull')
        for k in range(5):
            dx = w / 5
            x = lo + (k + 0.5) * dx
            o.B(
                x,
                d.rear - 0.063,
                dx - 0.032,
                0.094,
                d.first + 0.989,
                d.top - d.first - 0.98,
                'zzpane' + str((k + j) % 3),
            )
            o.B(x - dx / 2, d.rear - 0.164, 0.079, 0.143, d.first + 0.911, d.top - d.first - 0.905, 'zzslot')
            for z in [d.first + 0.97, d.head, (d.head + d.top) / 2, d.top - 0.048]:
                o.B(x, d.rear - 0.173, dx, 0.187, z, 0.078, 'zzslot')
            entrance = j in (1, 2) and 0 < k < 4
            o.B(x, d.rear + 0.013, dx - 0.029, 0.02, 0.286, d.first - 0.271, 'libfacadeglass')
            o.B(x - dx / 2, d.rear - 0.029, 0.061, 0.119, 0.269, d.first - 0.247, 'zzmull')
            for z in (0.271, 2.97, d.first - 0.061):
                o.B(x, d.rear - 0.022, dx, 0.136, z, 0.071, 'zzmull')
            if entrance:
                off = x + dx * (0.402 if k == 2 else -0.402)
                o.C(off, d.rear - 0.157, 0.017, 1.217, 0.793, 'zzchrome', 9)
                for z in (1.294, 1.939):
                    o.R((off, d.rear - 0.161, z), (off, d.rear - 0.008, z), 0.017, 'zzchrome')
                o.B(x, d.rear - 0.083, dx - 0.052, 0.008, 1.488, 0.116, 'zzfoil')
        o.B(hi - 0.006, d.rear - 0.12, 0.718, 0.531, 0.211, d.top - 0.192, 'zzmull')
    for s, e in [(-44.626, left), (d.right, 45.017)]:
        n = 11
        for j in range(n):
            width = (e - s) / n
            x = s + width * (j + 0.5)
            for f in (0, 1):
                z = 0.691 + f * 4.081
                o.B(x, d.front - 0.042, 1.624, 0.104, z, 3.172, 'zzgap')
                o.B(x, d.front - 0.104, 1.527, 0.042, z + 0.066, 3.034, 'zzpane' + str((j + 2 * f) % 6))
                o.B(x + 0.217 * (1 - 2 * f), d.front - 0.149, 0.458, 0.285, z, 3.174, 'zzsheet')
                o.B(x, d.front - 0.117, 1.793, 0.296, z - 0.077, 0.111, 'zzgray')
            o.B(x + width * 0.5, d.front - 0.004, 0.009, 0.01, 0.181, 8.276, 'zzjoint')
    o.B(0.05, -34.986, 29.804, 9.732, 0.096, 0.171, 'zzwalk')
    o.B(0.0, -46.063, 31.586, 20.128, 0.025, 0.103, 'zzcon')
    for j in range(14):
        o.B(-3.173, -37.512 - j * 1.354, 19.96, 0.686, 0.128, 0.016, 'zzwalk')
    for s in [-1, 1]:
        c = 11.887 * s
        o.B(c, -41.033, 6.927, 8.146, 0.128, 0.123, 'zzgray')
        o.B(c, -41.033, 6.613, 7.884, 0.238, 0.045, 'grass')
        for i in range(7):
            o.B(c - 3.031 + 1.016 * i, -45.121, 0.993, 0.227, 0.136, 0.104, 'zzbase')
    # Floor and visible surfaces behind the glazed entry.
    o.panel(left, d.right, d.rear - 0.178, -15.29, 0.121, 0.267, 'zzwalk')
    for i in range(15):
        for j in range(9):
            o.B(
                -13.829 + 1.889 * i,
                -29.662 + 1.65 * j,
                1.885,
                1.646,
                0.266,
                0.007,
                'zzgray' if (i + j) % 3 else 'zzlip',
            )
    o.panel(left, d.right, -15.666, -15.288, 0.269, d.top, 'zzcase')
    for x in [-11.532, -6.514, -1.399, 3.671, 8.876]:
        o.B(x, -15.699, 2.259, 0.157, 0.271, 3.39, 'zzmull')
        for s in [-1, 1]:
            o.B(x + s * 0.532, -15.789, 1.032, 0.021, 0.285, 3.239, 'zzrib')
            o.B(x + s * 0.093, -15.826, 0.025, 0.076, 1.195, 0.69, 'zzchrome')
    for j in range(27):
        x = -14.3 + 1.041 * j
        o.B(x, -22.84, 1.031, 14.925, 4.152, 0.175, 'zzlip')
        for k in range(6):
            o.B(x - 0.459 + k * 0.171, -22.84, 0.053, 14.91, 4.021, 0.167, 'zzsteel')
        if j % 3 == 0:
            for k in range(6):
                o.B(x, -29.03 + 2.528 * k, 0.092, 1.389, 4.005, 0.15, 'zzlight')
            if j % 2 == 0:
                o.light(x, -22.964, 3.918, 338, 2.801, 12.826)
    for x in [-7.722, 5.37]:
        o.B(x, -19.639, 0.673, 0.728, 0.254, 3.838, 'zzsheet')
    for y in [-27.837, -22.009, -16.934]:
        o.B(d.right - 0.061, y, 0.143, 4.774, 0.636, 2.701, 'zzlip')
        for j in range(5):
            o.B(d.right - 0.137, y - 1.962 + j * 0.939, 0.018, 0.059, 0.866, 1.94, 'zzjoint')
    o.text('工 程 实 践 教 育 中 心', -1.418, -15.881, 3.741, 0.403, 'zzmull', 0, 0.009)


def rooms():
    commons()
    from workshop import in_hall

    in_hall()


def views(cam):
    from mathutils import Vector, Matrix

    for n, name, f in [(501, '四排窄窗与转角', 36.73), (502, '入口铭牌与门楣', 27.353)]:
        q = control['views'][str(n)]
        eye = Vector(q['eye'])
        rot = Matrix(q['rotation'])
        ob = cam(str(n) + ' 致臻楼 · ' + name, eye, eye + rot @ Vector((0, 0, -f)), 0, q['lens'])
        if ob:
            ob.rotation_euler = rot.to_euler()
            ob.data.shift_x, ob.data.shift_y = q['shift']
            ob.data.sensor_fit = 'HORIZONTAL'
            ob.data.clip_start = 0.043
            ob['对照'] = q['source']

    def shot(n, name, eye, end, lens):
        ob = cam(str(n) + ' 致臻楼 · ' + name, zz(*eye), zz(*end), 0, lens)
        if ob:
            ob.data.clip_start = 0.036

    shot(503, '侧门上方的玻璃框', (-53.647, 21.617, 5.341), (-45.986, 6.834, 11.889), 17.174)
    shot(504, '错开的窗间隔板', (-42.608, 48.847, 8.892), (-29.677, 40.993, 9.067), 32.211)
    shot(505, '门牌近观', (7.001, -40.746, 2.414), (13.577, -34.441, 3.18), 42.098)
    shot(506, '透过门厅', (-8.846, -26.521, 1.761), (2.017, -17.094, 1.733), 21.066)
    shot(507, '吊顶格栅与入口', (8.129, -22.667, 1.702), (-4.073, -29.439, 1.935), 22.431)
    shot(508, '内院露台', (14.864, -5.836, 11.371), (-3.664, 2.218, 11.163), 23.343)
    shot(509, '绿屋面与采光带', (-87.619, 87.806, 99.302), (-2.693, 8.429, 14.651), 29.979)
    from workshop import detail_views

    detail_views(shot)


def terrace(o):
    # The central planted court and two belts at the ends follow S1.
    # Bench and paving details are illustrative.
    for s in [-1, 1]:
        y = s * 9.012
        o.B(1.033, y, 35.877, 2.213, 9.639, 0.157, 'zzsoil2')
        o.B(1.033, y, 35.761, 2.092, 9.788, 0.077, 'lawn')
        for t in [-1, 1]:
            o.B(1.033, y + t * 1.133, 36.133, 0.114, 9.589, 0.339, 'zzgray')
        o.B(1.02, s * 6.819, 29.132, 1.961, 9.631, 0.058, 'zzwalk')
        for j in range(37):
            x = -13.045 + j * 0.781
            o.B(x, s * 6.823, 0.775, 1.926, 9.689, 0.019, 'zzlip' if not j % 3 else 'zzgray')
        for j in range(5):
            x = -9.921 + j * 5.268
            for sy in [-1, 1]:
                o.B(x + 0.746 * sy, s * 7.409, 0.139, 0.427, 9.703, 0.402, 'zzmull')
            for k in range(5):
                o.B(x, s * (7.196 + 0.112 * k), 1.954, 0.1, 10.082, 0.061, 'vcbench')
        o.B(1.093 + 13.666 * s, 0.09, 1.423, 11.562, 9.593, 0.097, 'zzcase')
        o.B(1.164 + 11.836 * s, -0.01, 0.135, 11.674, 9.603, 0.144, 'zzlip')
    for j in range(19):
        y = -5.391 + 0.59 * j
        o.B(0.918, y, 23.675, 0.573, 9.633, 0.025, 'zzgarden' if j % 2 else 'zzgreen')
    for j in range(17):
        o.B(-9.913 + 1.312 * j, 0.094, 1.303, 1.776, 9.656, 0.052, 'zzwalk')
    o.B(-0.136, 0.183, 0.038, 1.669, 9.709, 0.017, 'zzgray')
    for j in range(7):
        x = -16.097 + j * 5.703
        for s in [-1, 1]:
            o.C(x, s * 9.002, 0.489, 9.861, 0.019, 'zzsoil2', 20)
            o.C(x + 1.58, s * 8.523, 0.067, 9.843, 0.391, 'zzgap')
            o.C(x + 1.58, s * 8.523, 0.064, 10.234, 0.106, 'zzlight')
            o.C(x + 1.58, s * 8.523, 0.073, 10.341, 0.026, 'zzgap')


def commons():
    # Floor-to-ceiling strip glazing, displays and movable stands.
    # Y7 fixes the ceiling and polished floor. Poster content is original.
    o = section('室内 · 入口活动栏与课题展板', 'Y7。图案和布置仅作示意。')
    for j in range(4):
        x = 13.433
        y = -27.401 + j * 3.056
        c = o.at(x, y, 0.274, -pi / 2)
        c.B(0, 0.027, 2.572, 0.127, 0.417, 2.618, 'zzmull')
        c.B(0, -0.046, 2.523, 0.058, 0.471, 2.524, 'vcwhite')
        c.B(0, -0.079, 2.516, 0.017, 2.33, 0.654, 'vcblue')
        c.text(
            ['工 程 实 践', '创 新 创 业', '项 目 课 程', '实 践 教 学'][j],
            0,
            -0.094,
            2.646,
            0.157,
            'zzsheet',
        )
        for k in range(4):
            u = -0.928 + k * 0.617
            for v in [0, 1]:
                c.B(u, -0.088, 0.58, 0.018, 0.493 + 0.898 * v, 0.847, 'vcpaper')
                c.B(u, -0.102, 0.491, 0.011, 1.046 + 0.895 * v, 0.241, 'vcjade' if (k + v) % 3 else 'vccyan')
                for l in range(9):
                    c.B(
                        u,
                        -0.106,
                        0.432 - 0.054 * ((k + v + l) % 3),
                        0.011,
                        0.584 + l * 0.047 + 0.894 * v,
                        0.009,
                        'vcgrey',
                    )
    # Poster rack aligned with the wall shown in the visit.
    for j in range(3):
        c = o.at(3.673 + 1.16 * j, -20.747, 0.274, -0.127 * j)
        for s in (-1, 1):
            c.B(s * 0.437, 0, 0.038, 0.581, 0.021, 0.053, 'zzsteel')
            c.B(s * 0.437, 0, 0.041, 0.041, 0.046, 1.911, 'zzchrome')
        c.B(0, -0.033, 0.956, 0.036, 0.337, 1.643, 'vcpaper')
        c.B(0, -0.058, 0.922, 0.021, 1.643, 0.298, 'vcblue2' if j == 0 else 'vcseal' if j == 1 else 'vccyan')
        c.text(['实训大厅', '课程作品', '工程训练'][j], -0.068, -0.071, 1.811, 0.115, 'zzsheet')
        for t in range(6):
            c.B(-0.08, -0.056, 0.531 + 0.034 * (t % 4), 0.016, 0.529 + t * 0.036, 0.011, 'zzsteel')
        for m in range(5):
            c.B(
                -0.343 + 0.141 * m,
                -0.059,
                0.093,
                0.018,
                0.832,
                0.628 - (m * 3 + j) % 5 * 0.085,
                'vcjade' if m % 2 else 'vccyan',
            )
        c.B(0.402, -0.059, 0.007, 0.018, 0.756, 0.877, 'vcgrey')
        c.B(0, -0.059, 0.81, 0.018, 0.756, 0.009, 'vcgrey')
    for j in range(3):
        c = o.at(-14.316, -20.907 - j * 2.963, 0.284, pi / 2)
        c.B(0, 0, 2.705, 0.145, 0.288, 3.246, 'zzmull')
        for p in [-0.627, 0.627]:
            c.B(p, -0.083, 1.189, 0.058, 0.363, 3.073, 'zzpane4')
        c.B(0, -0.129, 2.691, 0.101, 2.827, 0.053, 'zzmull')
    for j in range(3):
        c = o.at(-10.866, -20.693 - j * 2.134, 0.278, pi / 2)
        c.rosette(0, 0, 1.937, 0.762, 0.119, 0.281, 'vcblue', 0.086, 5)
        c.rosette(0, 0.279, 1.94, 0.209, 0.327, 0.426, 'vcblue', 0.089, 5)
        for k in range(3):
            c.rosette(-0.626 + 0.626 * k, -0.114, 0.612, 0.544, 0.374, 0.084, 'vccyan', 0.038, 4)
        for s in [-1, 1]:
            c.B(s * 0.764, 0, 0.064, 0.487, 0, 0.166, 'vciron')
    for x, y in [(-7.914, -20.517), (9.976, -17.395), (-11.016, -27.19), (11.218, -28.032)]:
        o.C(x, y, 0.248, 0.277, 0.454, 'zzcase', 18, 0.292)
        o.C(x, y, 0.248, 0.734, 0.018, 'zzsoil2', 17)
        for j in range(20):
            t = j * 2.4
            h = 1.372 + 0.228 * sin(j * 0.75)
            p = (x + 0.171 * cos(t), y + 0.167 * sin(t), h)
            r = (x + 0.617 * cos(t), y + 0.618 * sin(t), h + 0.417 * cos(5 * t))
            o.R((x, y, 0.721), p, 0.013, 'leaf5')
            u, v = 0.104 * sin(t), -0.104 * cos(t)
            a = ((p[0] + r[0]) * 0.5, (p[1] + r[1]) * 0.5, (p[2] + r[2]) * 0.5 + 0.11)
            for s in [-1, 1]:
                o.face([p, a, r, (a[0] + s * u, a[1] + s * v, a[2] - 0.136)], 'leaf2' if j % 3 else 'hedge')
    o.finish()


def junction(o):
    # Y6. Cross-arm, inactive signal heads and the ribbed cabinet by
    # the planted corner. The junction has not been measured in situ.
    c = o.at(-39.454, 52.338, 0)
    c.C(0, 0, 0.241, 0.101, 0.128, 'zzgray', 22)
    c.C(0, 0, 0.167, 0.216, 0.251, 'zzlip', 22)
    c.C(0, 0, 0.139, 0.383, 5.682, 'zzsheet', 22, 0.089)
    for z in [0.191, 0.391, 5.531, 5.739, 5.973]:
        c.C(0, 0, 0.161 if z < 2 else 0.124, z, 0.052, 'zzsteel', 18)
    c.R((0, 0, 5.643), (0, 9.111, 5.694), 0.084, 'zzsheet', 14, 0.051)
    c.R((0, 0.135, 5.99), (0, 1.48, 5.654), 0.039, 'zzsteel')
    c.B(0, 0.247, 0.213, 0.47, 5.53, 0.226, 'zzcase')
    c.C(0, 0, 0.119, 6.06, 0.057, 'zzchrome')
    for k in range(6):
        u = pi / 3 * k
        c.C(0.19 * cos(u), 0.19 * sin(u), 0.021, 0.229, 0.041, 'zzsteel', 6)
    c.B(0, 8.493, 0.136, 0.716, 4.486, 1.739, 'zzgap')
    c.B(0.071, 8.493, 0.094, 0.611, 4.52, 1.677, 'zzsteel')
    for j in range(3):
        z = 4.791 + j * 0.566
        c.R((-0.05, 8.493, z), (-0.168, 8.493, z), 0.239, 'zzblack', 24)
        c.R((-0.167, 8.493, z), (-0.212, 8.493, z), 0.193, 'zzpane0', 24)
        for k in range(11):
            u = k * pi / 11
            v = u + pi / 11
            a, b = 0.228 * cos(u), 0.228 * sin(u)
            h, i = 0.228 * cos(v), 0.228 * sin(v)
            c.face(
                [
                    (-0.14, 8.493 + a, z + b),
                    (-0.392, 8.493 + a, z + b),
                    (-0.392, 8.493 + h, z + i),
                    (-0.14, 8.493 + h, z + i),
                ],
                'zzblack',
            )
    c = o.at(-43.417, 46.231, 0.082, -1.571)
    c.B(0, 0, 1.237, 0.744, 0.002, 0.164, 'zzbase')
    c.B(0, 0, 1.104, 0.671, 0.158, 1.238, 'zzsteel')
    c.B(0, 0, 1.212, 0.736, 1.387, 0.064, 'zzrib')
    for s in [-1, 1]:
        c.B(s * 0.27, -0.343, 0.515, 0.029, 0.226, 1.088, 'zzliner')
        c.B(s * 0.053, -0.371, 0.024, 0.051, 0.711, 0.173, 'zzgap')
        for j in range(8):
            c.B(s * 0.269, -0.364, 0.383, 0.019, 0.308 + j * 0.036, 0.019, 'zzshadow')
    for u, v in [(-47.323, 31.661), (-33.774, 51.79), (8.322, 51.961)]:
        c = o.at(u, v, 0.119, pi / 2 if u < -44 else 0)
        c.C(0, 0, 0.163, 0, 0.231, 'zzsteel')
        c.C(0, 0, 0.092, 0.223, 5.183, 'zzsheet', 18, 0.053)
        c.R((0, 0, 4.981), (0, -0.932, 5.252), 0.051, 'zzmill')
        c.oval(0, -1.051, 5.301, 0.149, 0.467, 0.072, 'zzsteel')
        c.oval(0, -1.083, 5.277, 0.131, 0.354, 0.071, 'zzcase')
