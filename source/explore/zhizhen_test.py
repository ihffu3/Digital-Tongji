"""Check fitted cameras on wide and portrait screens, with network disabled."""

from gestures import check, prepare, view, root, report, work, same
from playwright.sync_api import sync_playwright
from math import cos, dist, radians, sin
import json


def preset(p, touch):
    prepare(p)
    E = p.evaluate
    label = 'touch ' if touch else 'desktop '
    ref = json.loads((root / 'source/zhizhen_pose.json').read_bytes())['views']
    assert set(ref) == {'501', '502'}
    views = [*range(501, 517), 94, 95]
    for num in views:
        frame = view(p, num)
        item = E('n=>CAMPUS.views[n]', num)
        prefix = label + str(num)
        key = '27'
        indoor = 510 <= num <= 515 or num in (506, 507)
        check(prefix + ' place', str(item['site']) == key and frame['mode']['inside'] == indoor)
        if str(num) in ref:
            src = ref[str(num)]
            eye = frame['eye']
            forward = [(t - e) / dist(frame['target'], eye) for e, t in zip(eye, frame['target'])]
            check(
                prefix + ' pose',
                same(eye, src['eye'], 0.0001)
                and same(frame['up'], [r[1] for r in src['rotation']], 0.0001)
                and same(forward, [-r[2] for r in src['rotation']], 0.0001),
            )
            ratio = frame['width'] / frame['height']
            adjusted = [x * min(1.0, item['ratio'] / ratio) for x in src['shift']]
            check(
                prefix + ' framing',
                abs(item['focal'] - src['lens']) < 0.001
                and abs(item['ratio'] - src['frame'][0] / src['frame'][1]) < 0.00001
                and same(frame['shift'], adjusted, 0.0001),
                frame['shift'],
            )
            metrics = src['check']
            count, tolerance = {501: (38, 1.3), 502: (18, 2.6)}[num]
            check(prefix + ' checks held out', metrics['count'] == count and metrics['median_px'] < tolerance)
        stats = E(
            """key=>inspect3D.data.meshes.filter(o=>o.visible&&String(o.userData.k)===key)
                .map(o=>[o.userData.l,!!o.userData.glass])""",
            key,
        )
        expected = 'inside' if indoor else 'building'
        check(prefix + ' model', any(layer == expected for layer, _ in stats), stats[:16])
        if indoor:
            c, s = cos(radians(58.465407)), sin(radians(58.465407))
            x, y, z = frame['eye']
            dx, dy = x + 371.68145, y - 403.82668
            a, b = c * dx + s * dy, c * dy - s * dx
            if num in (506, 507):
                bounds = (-14.8, 13.69, -30.43, -15.666, 0.27, 4.015)
            elif num in (514, 515):
                bounds = (14.24, 30.67, 27.04, 40.03, 0.27, 4.16)
            else:
                bounds = (-18.21, 13.959, 27.1, 40.27, 0.24, 12.13)
            l, r, bottom, top, floor, ceil = bounds
            check(prefix + ' room bounds', l < a < r and bottom < b < top and floor < z < ceil)
            count = E(
                """([c,s,l,r,b,t])=>{
                const u=inspect3D.ui;
                return u.lightEye.value.slice(0,u.lightCount.value).filter(p=>{
                    const x=p.x+371.68145,y=p.y-403.82668;
                    const a=c*x+s*y,d=c*y-s*x;
                    return l<a && a<r && b<d && d<t && p.z>1 && p.z<10;
                }).length;
            }""",
                [c, s, l, r, bottom, top],
            )
            check(prefix + ' room lights', count >= 2, count)
    info = E("()=>CAMPUS.places['27']")
    check(label + ' Zhizhen', info['name'].startswith('致臻楼') and all(n in info['views'] for n in views))
    check(label + ' measurements', '32504.4' in info['remark'] and abs(info['xy'][2] - 23.95) < 0.01)
    p.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        b = pw.chromium.launch(
            channel='msedge', headless=True, args=['--disable-extensions', '--disk-cache-size=4194304']
        )
        for touch in (False, True):
            context = b.new_context(
                offline=True,
                locale='zh-CN',
                reduced_motion='reduce',
                is_mobile=touch,
                has_touch=touch,
                viewport={'width': 390, 'height': 844} if touch else {'width': 1420, 'height': 871},
            )
            preset(context.new_page(), touch)
            context.close()
        b.close()
    (work / 'zhizhen_test.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), 'utf8')
    print('CHECKS', len(report['checks']), report['issues'])
    assert not report['issues']
