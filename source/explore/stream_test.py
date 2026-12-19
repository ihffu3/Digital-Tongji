"""Exercise the actual staged viewer against a loopback-only static server.
Use observe_export.py -- work/Opt_model --binary and build.py --model Opt first.
"""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import unquote, urlsplit
import json, os, re, sys, shutil
from playwright.sync_api import sync_playwright
from gestures import root,work,check,report,after

model=Path(os.environ.get('CAMPUS_MODEL','work/Opt_model'))
folder=(root/model).resolve()
manifest=json.loads((folder/'manifest.js').read_text('utf8').split('=',1)[1].strip(';\n '))['groups']
assert all((folder/(k+'.bin.gz')).is_file() for k in manifest),'Export --binary before running this test'
types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.svg':'image/svg+xml',
       '.jpg':'image/jpeg','.gz':'application/gzip'}
allowed=re.compile(r'(?:output/(?:本机测试页\.html|导览资源/(?:mark\.svg|(?:thumb|walk)/\d+\.jpg)|图集/\d+\.jpg)|'
                   r'work/(?:pilot(?:-guide)?|\w+_catalogue)\.js|source/explore/(?:guide|space)\.css)')
class Local(BaseHTTPRequestHandler):
    def log_message(self,*args):pass
    def do_GET(self):
        path=unquote(urlsplit(self.path).path).lstrip('/')
        file=(root/path).resolve()
        payload=None
        if path=='favicon.ico':
            self.send_response(204);self.end_headers();return
        if file.parent==folder and re.fullmatch(r'[\w-]+\.(?:js|bin\.gz)',file.name):
            self.server.seen.append(file.name)
            if self.server.faults and file.name=='core.bin.gz':return self.send_error(404)
            if self.server.faults and file.name=='q14.bin.gz':payload=b'invalid gzip'
        elif not allowed.fullmatch(path) or root not in file.parents:
            return self.send_error(403)
        if not file.is_file():return self.send_error(404)
        self.send_response(200)
        self.send_header('Content-Type',types[file.suffix])
        if file.name=='skin.bin.gz':self.send_header('Content-Encoding','gzip')
        self.send_header('Content-Length',str(len(payload) if payload else file.stat().st_size))
        self.send_header('Cache-Control','no-store')
        self.end_headers()
        if payload:self.wfile.write(payload)
        else:
            try:
                with file.open('rb') as stream:shutil.copyfileobj(stream,self.wfile,256*1024)
            except ConnectionError:
                # Terminating an active worker intentionally aborts its HTTP request.
                if not self.server.recover:raise

def scenario(browser,server,kind):
    base='http://127.0.0.1:'+str(server.server_port)
    server.faults=kind=='fallback'
    server.recover=kind=='recover'
    server.seen=[]
    p=browser.new_page(reduced_motion='reduce',viewport={'width':1150,'height':730})
    p.set_default_timeout(60000)
    p.on('pageerror',lambda e:report['issues'].append(str(e)[:180]))
    p.on('request',lambda r:report['issues'].append(r.url[:140]) if r.url.startswith('http') and not r.url.startswith(base+'/') else None)
    if kind=='direct':
        p.add_init_script("Object.defineProperty(window,'Worker',{value:undefined});Object.defineProperty(Uint8Array,'fromBase64',{value:undefined})")
    p.goto(base+'/output/本机测试页.html#space')
    p.wait_for_selector('#spacePage[data-loaded=yes]')
    after(p)
    results=p.evaluate("""async kind=>{
      const e=inspect3D,d=e.data,m=d.manager,start=m.pool.length;
      if(kind==='recover'){
        const load=m.load.bind(m);
        m.load=(...args)=>{const job=load(...args);for(const w of [...m.pool])w.onerror();return job};
      }
      e.shoot(CAMPUS.views[488],true,true);await e.idle();
      return {start,end:m.pool.length,tiles:[...d.loaded],failed:[...d.failures],gl:e.renderer.getContext().getError(),
        cars:d.meshes.filter(o=>o.name.includes('技术样车缩比模型')).length};
    }""",kind)
    seen=server.seen[:]
    scripts=[k for k in manifest if k+'.js' in seen]
    check(kind+' streamed every loaded group',all(k+'.bin.gz' in seen for k in results['tiles']),results['tiles'])
    check(kind+' JSONP fallback count',set(scripts)==({'core','q14'} if server.faults else set()),scripts)
    check(kind+' complete geometry',results['cars']==8 and not results['failed'] and results['gl']==0,results)
    check(kind+' worker state',results['start']==results['end']==0 if kind=='direct' else
          results['start']>0 and (results['end']==0 if kind=='recover' else results['end']>0),[results['start'],results['end']])
    p.close()
    report['data'][kind+' requests']=seen

if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),Local) as server:
        thread=Thread(target=server.serve_forever,daemon=True)
        thread.start()
        try:
            with sync_playwright() as pw:
                b=pw.chromium.launch(channel='msedge',headless=True,args=['--disable-extensions','--disk-cache-size=4194304'])
                for s in ('worker','direct','fallback','recover'):scenario(b,server,s)
                b.close()
        finally:
            server.shutdown();thread.join()
            (work/'stream_test.json').write_text(json.dumps(report,ensure_ascii=False,indent=1),'utf8')
    print('CHECKS',len(report['checks']),report['issues'])
    sys.exit(bool(report['issues']))
