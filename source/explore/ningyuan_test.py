"""Check fitted cameras on wide and portrait screens, with offline switching between old and new signs."""

from gestures import check, prepare, view, root, report, work, same, move, center, click, after
from playwright.sync_api import sync_playwright
from math import dist, sin, cos, radians
import json


def check_lettering(p, old, label):
    after(p)
    result = p.evaluate(
        """()=>{
      const e=inspect3D;
      const list=e.data.meshes.filter(o=>o.visible&&Math.abs(o.userData.era)===185);
      return [e.mode.era, list.map(o=>o.userData.era)];
    }"""
    )
    check(
        label,
        result[0] == (185 if old else 0) and len(result[1]) >= 1 and set(result[1]) == {185 if old else -185},
        result,
    )


def switch_sign(p, touch, label):
    a = view(p, 499)
    button = p.locator('[data-cmd="year"]')
    check(label + ' switch to AUTO', button.is_visible() and 'AUTO' in button.inner_text())
    if not touch:
        x, y = center(p)
        a = move(p, (x, y), (x + 18, y + 13))
        p.locator('#spScene').focus()
        p.keyboard.press('b')
        p.keyboard.press('Enter')
        a = after(p)
    if touch:
        button.tap()
    else:
        button.click()
    b = after(p)
    check(
        label + ' preserves angle, focus and sun',
        same(a['eye'], b['eye'])
        and same(a['target'], b['target'])
        and same(a['optics'], b['optics'])
        and a['mode']['sunAz'] == b['mode']['sunAz'],
    )
    check_lettering(p, True, label + ' original')
    check(label + ' original link', p.url.endswith('#space/v500') and 'CAEE' in button.inner_text())
    if not touch:
        click(p, 'settings')
        click(p, 'save')
    button.click()
    check_lettering(p, False, label + ' current')
    check(label + ' current link', p.url.endswith('#space/v499'))
    if not touch:
        click(p, 'settings')
        click(p, 'open')
        check_lettering(p, True, label + ' restore saved sign')
        check(label + ' restored angle', same(a['eye'], after(p)['eye']))
    view(p, 185)
    p.locator('#spInfo [data-go-view="499"]').click()
    check_lettering(p, False, label + ' jump to direct comparison')
    check(label + ' comparison link', p.url.endswith('#space/v499'))


def preset(p, touch):
    prepare(p)
    E = p.evaluate
    label = 'touch ' if touch else 'desktop '
    ref = json.loads((root / 'source/ningyuan_pose.json').read_bytes())['views']
    assert set(ref) == {'185', '479', '480', '481', '482', '499'}
    views = [*range(479, 501), *range(185, 191), 334, 335]
    for num in views:
        frame = view(p, num)
        item = E('n=>CAMPUS.views[n]', num)
        prefix = label + str(num)
        key = '26'
        indoor = 488 <= num <= 496 or num in (188, 189, 334, 335, 482)
        check(prefix + ' place', str(item['site']) == key and frame['mode']['inside'] == indoor)
        if str(num) in ref:
            src = ref[str(num)]
            margin = 32 / 37 if num == 499 else 1
            lens = src['lens'] * margin
            initial = src['eye'][:]
            offset = src['shift'][:]
            if num == 481:
                # The photographic direction survives the move to the road.
                # Verify the changed pose and the original scale at the wall.
                initial[0] -= 25.82 * sin(radians(-31.121))
                initial[1] += 25.82 * cos(radians(-31.121))
                lens *= 1.0 - 25.82 / abs(src['local_eye'][1])
                offset[1] -= .003
            eye = frame['eye']
            forward = [(t - e) / dist(frame['target'], eye) for e, t in zip(eye, frame['target'])]
            check(
                prefix + ' pose',
                same(eye, initial, 0.0001)
                and same(frame['up'], [r[1] for r in src['rotation']], 0.0001)
                and same(forward, [-r[2] for r in src['rotation']], 0.0001),
            )
            ratio = frame['width'] / frame['height']
            adjusted = [x * margin * min(1.0, item['ratio'] / ratio) for x in offset]
            check(
                prefix + ' framing',
                abs(item['focal'] - lens) < 0.001
                and abs(item['ratio'] - src['frame'][0] / src['frame'][1]) < 0.00001
                and same(frame['shift'], adjusted, 0.0001),
                frame['shift'],
            )
            metrics = src['check']
            count, tolerance = {
                185: (23, 0.65),
                479: (27, 2.55),
                480: (8, 6.15),
                481: (32, 1.1),
                482: (25, 5.32),
                499: (29, 2.11),
            }[num]
            check(prefix + ' checks held out', metrics['count'] == count and metrics['median_px'] < tolerance)
        stats = E(
            """key=>inspect3D.data.meshes.filter(o=>o.visible&&String(o.userData.k)===key)
                .map(o=>[o.userData.l,!!o.userData.glass])""",
            key,
        )
        # The south window bays (487) are modelled into the main teaching units.
        expected = 'inside' if indoor else 'trim' if num in (484, 485, 486) else 'building'
        check(prefix + ' model', any(layer == expected for layer, _ in stats), stats[:16])
        if num in (185, 479, 484, 499, 500):
            check_lettering(p, num in (185, 479, 500), prefix + ' sign')
        if indoor:
            # Positions measured in the local frame of the two rooms.
            atrium = num in (188, 189, 334, 335, 482) or 488 <= num <= 491
            count = E(
                """atrium=>{
              const u=inspect3D.ui;
              const a=-31.121*Math.PI/180,s=Math.sin(a),c=Math.cos(a);
              return u.lightEye.value.slice(0,u.lightCount.value).filter(p=>{
                const x=p.x+340.84, y=p.y-467.32;
                const i=x*c+y*s,j=y*c-x*s;
                return atrium ? i>1 && i<23 && j>33 && j<56 : i>23 && i<44 && j>38 && j<54;
              }).length;
            }""",
                atrium,
            )
            check(prefix + ' room lighting', count >= 3, count)
    info = E("()=>CAMPUS.places['26']")
    check(label + ' Ningyuan', info['name'].startswith('宁远馆') and all(n in info['views'] for n in views))
    check(
        label + ' competing heights',
        all(s in info['remark'] for s in ('18.8', '17.4')) and abs(info['xy'][2] - 18.8) < 0.01,
    )
    switch_sign(p, touch, label)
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
    (work / 'ningyuan_test.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), 'utf8')
    print('CHECKS', len(report['checks']), report['issues'])
    assert not report['issues']
