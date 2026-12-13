"""Exercise indoor lighting while navigating and when the view has settled."""

import json

from gestures import check, prepare, report, same, view, work
from playwright.sync_api import sync_playwright


def preset(p, touch):
    prepare(p)
    label = 'touch ' if touch else 'desktop '
    E = p.evaluate
    E("""() => {
      const e=inspect3D, gl=e.renderer.getContext();
      window.measureLight = () => ({
        ...e.lanterns.stats, tiles:e.ui.roomShadowN.value, lamps:e.ui.lightCount.value,
        ao:e.samples().indirect, q:e.ui.quality.value, active:e.samples().active,
        eye:e.frame().eye, walking:e.mode.walk, error:gl.getError()
      });
      window.waitLight = async patch => {
        if(patch)e.style(patch);
        await e.idle();
        while(e.samples().active||e.isBusy())await new Promise(requestAnimationFrame);
        return measureLight()
      };
    }""")
    caps = E('inspect3D.device')
    low = caps['coarse'] or caps['light']
    soft = caps['soft']
    check(label + ' pointer class', caps['coarse'] == touch, caps)

    def settle(**style):
        result = E('p=>waitLight(p)', style)
        assert not result['error'] and not result['active'], result
        return result

    for num in [429, 461]:
        prefix = label + str(num)
        view(p, num)
        start = settle(performance='fine')
        count = min(start['lamps'], 0 if soft else 2 if low else 4)
        check(prefix + ' local lamps', start['lamps'] >= 3, start)
        check(prefix + ' tile count', start['tiles'] == count)
        check(prefix + ' contact pass', start['ao'] != soft)
        if count:
            check(prefix + ' casters', start['casters'] > 0 and start['edge'] == (384 if low else 576))
        again = settle()
        check(prefix + ' cache', start['frames'] == again['frames'])
        E('inspect3D.walk(!inspect3D.mode.walk)')
        switched = settle()
        check(
            prefix + ' switch',
            same(start['eye'], switched['eye'], 0.0001)
            and switched['walking'] != start['walking']
            and switched['ao'] == start['ao']
            and switched['tiles'] == count,
        )
        moving = E("""async()=>{
            const e=inspect3D,out=[];
            e.walk(true);
            for(let i=0;i<6;i++){
                e.move(i%2?-.11:.11,0,0,.036);
                await new Promise(requestAnimationFrame);
                out.push(measureLight())
            }
            return out
        }""")
        check(
            prefix + ' motion',
            all(
                s['q'] < 0.4 and not s['tiles'] and not s['ao']
                and s['frames'] == again['frames'] and not s['error'] for s in moving
            ),
            [s['q'] for s in moving],
        )
        end = settle()
        check(
            prefix + ' stop',
            end['tiles'] == count and end['ao'] == start['ao'] and same(start['eye'], end['eye'], 0.0001),
            end,
        )
        if num == 429:
            changed = settle(people=not E('inspect3D.mode.people'))
            check(prefix + ' geometry', not count or changed['frames'] > end['frames'], changed['frames'])
            clay = settle(clay=True)
            check(prefix + ' clay', not clay['tiles'])
            night = settle(clay=False, night=True)
            check(prefix + ' night', night['tiles'] == count and night['ao'] == start['ao'])
        fast = settle(performance='fast', night=False)
        check(prefix + ' fast', not fast['tiles'] and not fast['ao'])
        auto = settle(performance='auto')
        check(prefix + ' auto', auto['tiles'] == (0 if soft or low else 2), auto)
        check(prefix + ' auto occlusion', auto['ao'] == (not soft and not touch))
    view(p, 26)
    check(label + ' bridge', settle(performance='fine')['tiles'] == 0)
    view(p, 1)
    far = settle()
    check(label + ' aerial', not far['tiles'] and not far['ao'], far)
    p.close()


if __name__ == '__main__':
    with sync_playwright() as pw:
        b = pw.chromium.launch(
            channel='msedge', headless=True, args=['--disable-extensions', '--disk-cache-size=4194304']
        )
        for touch in (False, True):
            context = b.new_context(
                offline=True, locale='zh-CN', reduced_motion='reduce',
                is_mobile=touch, has_touch=touch,
                viewport={'width': 390, 'height': 844} if touch else {'width': 1256, 'height': 840},
            )
            preset(context.new_page(), touch)
            context.close()
        b.close()
    (work / 'room_shadow_test.json').write_text(json.dumps(report, ensure_ascii=False, indent=1), 'utf8')
    print('CHECKS', len(report['checks']), report['issues'])
    assert not report['issues']
