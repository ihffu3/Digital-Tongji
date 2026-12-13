"""Check fitted cameras on wide and portrait screens, with network disabled."""

from gestures import check, prepare, view, root, report, work, same
from playwright.sync_api import sync_playwright
from math import dist
import json


def preset(p, touch):
    prepare(p)
    E = p.evaluate
    label = 'touch ' if touch else 'desktop '
    ref = json.loads((root / 'source/kaiwu_pose.json').read_bytes())['views']
    assert set(ref) == {'449', '450', '451', '452'}
    views = [*range(449, 463), *range(175, 180)]
    for num in views:
        frame = view(p, num)
        item = E('n=>CAMPUS.views[n]', num)
        prefix = label + str(num)
        key = '24'
        indoor = 456 <= num <= 461 or num in (451, 452, 177, 178)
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
            count, tolerance = [(69, 1.0), (27, 2.1), (18, 2.5), (15, 3.0)][num - 449]
            check(prefix + ' checks held out', metrics['count'] == count and metrics['median_px'] < tolerance)
        stats = E(
            """key=>inspect3D.data.meshes.filter(o=>o.visible&&String(o.userData.k)===key)
                .map(o=>[o.userData.l,!!o.userData.glass])""",
            key,
        )
        expected = 'inside' if indoor else 'trim' if num in (175, 176, 449, 453, 454) else 'building'
        check(prefix + ' model', any(layer == expected for layer, _ in stats), stats[:16])
        if num in (177, 451, 452, 456, 457, 458):
            check(prefix + ' atrium glazing', any(glass for _, glass in stats))
        if num in (178, 459, 460, 461):
            # The cafe faces opaque shelves and the bar. Three area lights
            # are local to this room, separate from those in the atrium.
            count = E("""()=>{
                const u=inspect3D.ui;
                return u.lightEye.value.slice(0,u.lightCount.value).filter(
                    p=>Math.abs(p.x+222)<8&&Math.abs(p.y-450)<8&&p.z<10
                ).length
            }""")
            check(prefix + ' cafe lamps', count == 3, count)
            x, y, z = frame['eye']
            check(prefix + ' cafe bounds', -228 < x < -210 and 439 < y < 456 and 1 < z < 4)
    info = E("()=>CAMPUS.places['24']")
    check(label + ' Kaiwu', info['name'].startswith('开物馆') and all(n in info['views'] for n in views))
    check(label + ' height note', '20.43' in info['remark'] and abs(info['xy'][2] - 20.43) < 0.01)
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
    (work / 'kaiwu_test.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), 'utf8')
    print('CHECKS', len(report['checks']), report['issues'])
    assert not report['issues']
