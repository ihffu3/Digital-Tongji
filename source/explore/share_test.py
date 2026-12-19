"""Real hash navigation and manual-copy fallback, with the clipboard isolated."""
import base64, json, math, re, struct, sys
from playwright.sync_api import sync_playwright
from gestures import prepare,view,after,click,report,work,check,url,same

def copy(p,manual=False):
    p.evaluate("window.sent=''")
    click(p,'settings')
    click(p,'share')
    if manual:
        field=p.locator('#spMessage textarea')
        field.wait_for()
        link=field.input_value()
        check('read-only fallback selects URL',field.evaluate("t=>t.readOnly&&t.selectionStart===0&&t.selectionEnd===t.value.length"))
        click(p,'dismiss')
    else:
        p.wait_for_function('()=>!!window.sent')
        link=p.evaluate('window.sent')
    check('URL-safe custom hash',link.startswith(url+'#space/c1-') and bool(re.fullmatch(r'c1-[\w-]{78,196}',link.split('/')[-1])),len(link))
    return link

def trial(p,name,manual=False):
    before=after(p)
    link=copy(p,manual)
    view(p,26 if name!='normal' else 389)
    p.goto(link)
    p.wait_for_function("goal=>Math.abs(inspect3D.cursor.x-goal)<.0002",arg=before['cursor']['x'])
    now=after(p)
    a,b=before['mode'],now['mode']
    check(name+' view and position',same(before['eye'],now['eye'],.00005) and same(before['target'],now['target'],.00005) and
          all(abs(before['cursor'][k]-now['cursor'][k])<.00001 for k in ('x','y','z','d','az','tilt','fov','roll','sx','sy','clip')) and before['cursor']['ortho']==now['cursor']['ortho'],now['eye'])
    keys=['key','walk','grounded','inside','gold','night','clay','era','trees','people','names','city','recital','train','isolate','focal','roof','cut','tint']
    check(name+' scene state',all(a[k]==b[k] for k in keys),{k:[a[k],b[k]] for k in keys if a[k]!=b[k]})
    check(name+' sunlight',all(abs(a[k]-b[k])<.0051 for k in ('sunAz','sunEl','lowEl')),[b[k] for k in ('sunAz','sunEl','lowEl')])
    check(name+' optics',same(before['optics'],now['optics'],1e-5),now['optics'])
    check(name+' link preserved',p.url==link,p.url.split('#')[-1])
    return link

def corrupt(link,field):
    head,payload=link.split('c1-')
    data=bytearray(base64.urlsafe_b64decode(payload+'===' ))
    if field=='era':data[2]|=7
    if field=='sun':struct.pack_into('>h',data,7,8901)
    if field=='d':struct.pack_into('>d',data,38,-13)
    if field=='nan':struct.pack_into('>d',data,14,math.nan)
    if field=='x':struct.pack_into('>d',data,14,1e9)
    if field=='fov':struct.pack_into('>i',data,54,200000000)
    if field=='unknown':data.extend(b'constructor')
    return head+'c1-'+base64.urlsafe_b64encode(data).decode().rstrip('=')

def test(p):
    p.add_init_script("""Object.defineProperty(navigator,'clipboard',{value:{
        writeText:async s=>{if(window.denied)throw Error('denied');window.sent=s}}})""")
    prepare(p)
    E=p.evaluate
    E('inspect3D.drag(41,23)')
    normal=trial(p,'normal')
    view(p,500)
    E('inspect3D.style({gold:true,clay:false,night:false,sunAz:111,lowEl:9,sunEl:42})')
    check('AUTO is enabled',after(p)['mode']['era']==185)
    auto=trial(p,'old sign + low sun')
    view(p,389)
    E("""()=>{const e=inspect3D,f=e.frame();e.aperture(f.width/2,f.height/2);e.zoom(.64);e.style({night:true,gold:false})}""")
    trial(p,'night macro')
    view(p,2)
    E("inspect3D.style({clay:true,night:false,gold:false})")
    trial(p,'orthographic clay')
    view(p,323)
    trial(p,'old garden')
    p.goto(url+'#space/w901')
    p.wait_for_function("inspect3D.mode.grounded&&inspect3D.mode.inside")
    after(p)
    E('inspect3D.move(0,1,0,.3)')
    E('window.denied=true')
    trial(p,'grounded',True)
    p.goto(auto)
    p.wait_for_function("inspect3D.mode.era===185")
    after(p)
    p.reload()
    p.wait_for_selector('#spacePage[data-loaded=yes]')
    p.wait_for_function('inspect3D.mode.era===185')
    check('cold restoration',after(p)['mode']['gold'] and p.url==auto)
    for field in ('era','sun','d','nan','x','fov','unknown','truncated','suffix'):
        link=normal[:-2] if field=='truncated' else normal+'/extra' if field=='suffix' else corrupt(normal,field)
        p.goto(link)
        p.wait_for_function("location.hash==='#space'")
        f=after(p)
        check('safe fallback '+field,f['cursor']['d']>400 and not f['mode']['grounded'] and f['mode']['era']==0,f['cursor']['d'])
    p.goto(url+'#space/26')
    p.wait_for_function("inspect3D.mode.key==='26'")
    check('legacy site link',after(p)['mode']['key']=='26')
    check('healthy GPU',E('inspect3D.renderer.getContext().getError()')==0)

if __name__=='__main__':
    try:
        with sync_playwright() as pw:
            b=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
            test(b.new_page(offline=True,reduced_motion='reduce',viewport={'width':1344,'height':800}))
            b.close()
    finally:
        (work/'share_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
        print('CHECKS',len(report['checks']),report['issues'])
    sys.exit(bool(report['issues']))
