"""Check fitted cameras on wide and portrait screens, with network disabled."""

from gestures import check, prepare, view, root, report, work, same
from playwright.sync_api import sync_playwright
from math import dist
import json


def preset(p, touch):
    prepare(p)
    E = p.evaluate
    label = 'touch ' if touch else 'desktop '
    ref = json.loads((root / 'source/peng_entry.json').read_bytes())['views']
    for num in [437, 438, 439, 440, 441, 442, 443, 444, 445, 446, 447, 448, 253, 254, 255, 249, 250, 251, 252]:
        frame = view(p, num)
        item = E('n=>CAMPUS.views[n]', num)
        prefix = label + str(num)
        key = '95' if num in (438, 445, 249, 250, 251, 252) else '96'
        indoor = 441 <= num <= 444 or 249 <= num <= 252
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
            check(prefix + ' checks held out', src['check']['count'] == 20 and src['check']['median_px'] < 2.5)
        if num in (253, 255, 249, 438, 439, 440, 441, 442, 443, 444, 445, 446):
            stats = E(
                """key=>inspect3D.data.meshes.filter(o=>o.visible&&String(o.userData.k)===key)
                    .map(o=>[o.userData.l,!!o.userData.glass])""",
                key,
            )
            expected = 'inside' if indoor else 'trim' if num in (253, 255, 439, 440) else 'building'
            check(prefix + ' model', any(l == expected for l, g in stats), stats[:16])
            if indoor:
                check(prefix + ' windows', any(g for l, g in stats))
    info = E("""()=>['95','96','97'].map(k=>CAMPUS.places[k])""")
    for i, place in enumerate(info):
        check(label + str(i + 6) + ' address', str(i + 6) + '号楼' in place['name'], place['name'])
    check(label + ' sample rooms', all(n in info[0]['views'] for n in (438, 445, 249, 250, 251, 252)))
    check(
        label + ' lobby',
        all(n in info[1]['views'] for n in (253, 255, 437, 439, 440, 441, 442, 443, 444, 446, 447)),
    )
    check(label + ' height note', '63.85' in info[1]['remark'] and abs(info[1]['xy'][2] - 59.79) < 0.01)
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
    (work / 'peng_test.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), 'utf8')
    print('CHECKS', len(report['checks']), report['issues'])
    assert not report['issues']
