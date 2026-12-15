"""Bundle the release viewer into a movable, offline HTML file.

Run with the system Python (3.10+) or Blender's Python. No external packages.
The complete edition keeps gallery JPEGs unchanged. The compact edition uses
the shipped previews except for the two full-size maps. Model data and all
viewpoints are identical in both.
"""
import argparse
import base64
import json
from pathlib import Path
import re
import tempfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
WEB = ROOT / 'output'
ASSETS = WEB / '导览资源'
MODEL = ASSETS / 'model'


def assigned(path, prefix):
    doc = path.read_text(encoding='utf-8-sig').strip()
    if not doc.startswith(prefix):
        raise ValueError(f'Unexpected catalogue format in {path.name}')
    return json.loads(doc[len(prefix):].removesuffix(';'))


def js(data):
    if b'</script' in data.lower() or b'<!--' in data:
        raise ValueError('Unexpected HTML in a bundled script.')
    return data


def once(text, before, after):
    if text.count(before) != 1:
        raise ValueError(f'Expected one {before!r} in release HTML')
    return text.replace(before, after)


def pack_assets(compact):
    catalogue = assigned(ASSETS/'campus.js', 'window.CAMPUS=')
    if not catalogue['web3d'] or catalogue['panos'] or catalogue['film']:
        raise ValueError('Build the offline 3D edition without external media first.')
    ids = sorted(int(i) for i in catalogue['views'])
    if ids != list(range(1,len(ids)+1)):
        raise ValueError('Incomplete view catalogue')
    # Include only named public assets. In particular the neighbouring master
    # blend, build directories, reference photos and session files stay local.
    yield 'index', 'text/csv;charset=UTF-8', WEB/'楼宇索引.csv'
    credits = ('项目、地图数据和可重建源码\nhttps://github.com/ihffu3/Digital-Tongji\n\n'
               + (ROOT/'THIRD_PARTY.md').read_text(encoding='utf-8-sig')
               + '\n\n' + (ASSETS/'three-LICENSE.txt').read_text(encoding='utf-8-sig'))
    yield 'credits', 'text/plain;charset=UTF-8', credits.encode('utf-8-sig')
    yield 'space.js', 'text/javascript', ASSETS/'space.js'
    groups = assigned(MODEL/'manifest.js','window.JD_MANIFEST=')['groups']
    for name in ['manifest','surface','sky',*sorted(groups)]:
        if not re.fullmatch('[A-Za-z0-9_-]+',name):
            raise ValueError(name)
        yield 'model/'+name+'.js', 'text/javascript', MODEL/(name+'.js')
    for n in ids:
        name = f'{n:03}.jpg'
        yield 'thumb/'+name, 'image/jpeg', ASSETS/'thumb'/name
    for file in sorted((ASSETS/'walk').glob('[0-9][0-9][0-9].jpg')):
        yield 'walk/'+file.name, 'image/jpeg', file
    for n in ids[:2] if compact else ids:
        name = f'{n:03}.jpg'
        yield 'gallery/'+name, 'image/jpeg', WEB/'图集'/name


def shell(compact, count):
    html = (WEB/'嘉定校区导览.html').read_text(encoding='utf-8-sig')
    html = once(html, '<html lang="zh-CN">', '<html lang="zh-CN" class="offline-starting">')
    label = '轻量图集' if compact else '完整图集'
    html = once(html, '三维导览</title>', '离线沙盘 · '+label+'</title>')
    icon = base64.b64encode((ASSETS/'mark.svg').read_bytes()).decode('ascii')
    html = html.replace('导览资源/mark.svg','data:image/svg+xml;base64,'+icon)
    for stem in ('guide','space'):
        css = (ASSETS/(stem+'.css')).read_text(encoding='utf-8')
        if '</style' in css.lower():
            raise ValueError('Unexpected HTML in stylesheet')
        html = once(html,f'<link rel="stylesheet" href="导览资源/{stem}.css">','<style>'+css+'</style>')
    for stem in ('campus','guide'):
        html = once(html,f'<script defer src="导览资源/{stem}.js"></script>','')
    html = once(html, 'href="楼宇索引.csv" download', 'data-campus-index download="楼宇索引.csv"')
    html = once(html, 'src="图集/001.jpg" fetchpriority="high"', 'fetchpriority="high"')
    html = once(html, '也可直接查看同目录的图集、楼宇索引与 Blender 文件。', '')
    # Display a short local progress indicator while the file itself streams in.
    html = once(html, '</head>', '''<style>
      .offline-starting body>*:not(#offline-status):not(noscript){display:none!important}
      #offline-status{position:fixed;inset:0;display:grid;place-content:center;gap:14px;
        color:#10394b;background:#f5f8f6;padding:24px;font-family:system-ui,sans-serif}
      #offline-status strong{font-size:clamp(21px,4vw,30px);letter-spacing:.04em}
      #offline-status small{color:#475d68;font-size:14px}
      #offline-status progress{width:100%;height:9px;accent-color:#006a5b}
      #offline-count{font-variant-numeric:tabular-nums;margin-left:10px}
    </style><noscript><style>#offline-status{display:none!important}</style></noscript></head>''')
    html = once(html, '<body>',f'''<body>
      <div id="offline-status" role="status">
        <strong>同济大学嘉定校区</strong>
        <small><span id="offline-label">正在读取离线模型和{label}</span>
        <span id="offline-count">0%</span></small>
        <progress id="offline-progress" aria-label="载入进度" max="{count}" value="0"></progress>
      </div>''')
    return once(html, '</body>\n</html>', '').encode('utf-8')


def build(compact, dest):
    parts = list(pack_assets(compact))
    if len({k for k,_,_ in parts}) != len(parts):
        raise ValueError('Duplicate assets')
    dest.parent.mkdir(parents=True, exist_ok=True)
    # Use a same-volume temporary file so a failed build leaves the last
    # verified copy intact. Do not stage a second copy on the system drive.
    with tempfile.NamedTemporaryFile(dir=dest.parent,delete=False) as f:
        temporary = Path(f.name)
    try:
        with temporary.open('wb') as out:
            out.write(shell(compact,len(parts)))
            for path in (ASSETS/'campus.js',HERE/'portable.js'):
                out.write(b'<script>'+js(path.read_bytes())+b'</script>\n')
            for key,mime,src in parts:
                data = src.read_bytes() if isinstance(src,Path) else src
                if not data or mime=='image/jpeg' and not (data.startswith(b'\xff\xd8') and data.endswith(b'\xff\xd9')):
                    raise ValueError('Invalid asset '+key)
                out.write(b'<script type="application/octet-stream">')
                out.write(js(data) if mime=='text/javascript' else base64.b64encode(data))
                out.write(b'</script><script>receiveCampus(')
                out.write((json.dumps(key)+','+json.dumps(mime)).encode('ascii'))
                out.write(b')</script>\n')
            out.write(b'<script>finishCampus('+json.dumps(compact).encode('ascii')+b')</script>\n')
            out.write(b'<script>'+js((ASSETS/'guide.js').read_bytes())+b'</script></body></html>\n')
        temporary.replace(dest)
    finally:
        temporary.unlink(missing_ok=True)
    print(dest.name,len(parts),'assets',f'{dest.stat().st_size/2**20:.1f} MiB')


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--compact',action='store_true',help='Use previews in the gallery, keeping both large maps.')
    args=parser.parse_args()
    filename='数字同济·嘉定校区'+('·轻量图集' if args.compact else '')+'.html'
    build(args.compact, ROOT/'release'/filename)
