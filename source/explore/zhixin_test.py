"""Check fitted cameras on wide and portrait screens, with network disabled."""

from gestures import check, prepare, view, root, report, work, same
from playwright.sync_api import sync_playwright
from math import dist
import json


def preset(p, touch):
    prepare(p)
    E = p.evaluate
    label = 'touch ' if touch else 'desktop '
    ref = json.loads((root / 'source/zhixin.json').read_bytes())['views']
    assert set(ref) == {'165', '463', '464', '465', '466'}
    views = [*range(463, 479), *range(165, 170)]
    for num in views:
        frame = view(p, num)
        item = E('n=>CAMPUS.views[n]', num)
        prefix = label + str(num)
        key = '23'
        indoor = 470 <= num <= 476 or num in (466, 168)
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
            count, tolerance = {
                165: (16, 1.8),
                463: (15, 3.0),
                464: (27, 3.4),
                465: (22, 1.9),
                466: (32, 1.5),
            }[num]
            check(prefix + ' checks held out', metrics['count'] == count and metrics['median_px'] < tolerance)
        stats = E(
            """key=>inspect3D.data.meshes.filter(o=>o.visible&&String(o.userData.k)===key)
                .map(o=>[o.userData.l,!!o.userData.glass])""",
            key,
        )
        expected = 'inside' if indoor else 'trim' if num in (465, 468) else 'building'
        check(prefix + ' model', any(layer == expected for layer, _ in stats), stats[:16])
        if num in (168, 466, 471):
            check(prefix + ' atrium glazing', any(glass for _, glass in stats))
        if 472 <= num <= 476:
            # Only count lights belonging to hall 117. The atrium and the
            # entrance are separate, even though their site key is shared.
            count = E(
                """()=>{
                const u=inspect3D.ui;
                return u.lightEye.value.slice(0,u.lightCount.value).filter(p=>{
                    let x=p.x+79.8236,y=p.y-355.9911;
                    const s=Math.sin(55.041*Math.PI/180),c=Math.cos(55.041*Math.PI/180);
                    return Math.abs(c*x+s*y)<6.5&&c*y-s*x>0&&c*y-s*x<18.7&&p.z<5.5;
                }).length;
            }"""
            )
            check(prefix + ' hall lamps', count >= 4, count)
            x, y, z = frame['eye']
            check(prefix + ' hall bounds', -91 < x < -73 and 355 < y < 367 and 1 < z < 4.3)
    info = E("()=>CAMPUS.places['23']")
    check(label + ' Zhixin', info['name'].startswith('智信馆') and all(n in info['views'] for n in views))
    check(label + ' height note', '28.1' in info['remark'] and abs(info['xy'][2] - 28.1) < 0.01)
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
    (work / 'zhixin_test.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), 'utf8')
    print('CHECKS', len(report['checks']), report['issues'])
    assert not report['issues']
