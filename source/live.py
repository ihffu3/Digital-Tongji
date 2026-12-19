"""Private browser bridge for the portable Blender scene (stdlib only).

Use python.exe -I -B -X utf8 source/live.py. The browser receives only whitelisted
guide assets. A same-origin POST can send one bounded camera to a worker. Never
opens a .blend for writing. No shared service, background installer or web API.
"""
from __future__ import annotations

import base64
import json
import math
import os
import re
import secrets
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import traceback
import webbrowser
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit,unquote

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'output'
TOOLS=ROOT/'tools/blender-4.5.17-windows-x64'
BLENDER=TOOLS/'blender.exe'
BLEND=OUT/'同济大学嘉定校区.blend'
WORKER=ROOT/'source/inspect_frame.py'
INDEX='嘉定校区导览.html'
WINDOWLESS=getattr(subprocess,'CREATE_NO_WINDOW',0)
CONTENT={'.gz':'application/gzip','.jpg':'image/jpeg','.svg':'image/svg+xml','.css':'text/css; charset=utf-8',
         '.js':'application/javascript; charset=utf-8','.html':'text/html; charset=utf-8',
         '.csv':'text/csv; charset=utf-8','.txt':'text/plain; charset=utf-8'}
ASSETS=re.compile(r'(?:嘉定校区导览\.html|楼宇索引\.csv|(?:图集|精选|导览资源/thumb|导览资源/walk)/[0-9]{3,4}\.jpg|'
                  r'导览资源/(?:(?:campus|guide|space)\.js|(?:guide|space)\.css|mark\.svg|three-LICENSE\.txt|'
                  r'model/(?:(?:manifest|surface|sky)\.js|(?:core|leaves|plants|lives|fittings|skin|city|shared|vista|microBirds|microPeak|q[0-5][0-5])\.(?:js|bin\.gz))))\Z')
ID=re.compile(r'[0-9a-f]{22}\Z')
def env_for_project():
    env=os.environ.copy()
    dirs={'TEMP':'temp','TMP':'temp','TMPDIR':'temp','CUDA_CACHE_PATH':'gpu','OPTIX_CACHE_PATH':'shader',
          'XDG_CACHE_HOME':'cache','BLENDER_USER_CONFIG':'blender/config','BLENDER_USER_SCRIPTS':'blender/scripts',
          'BLENDER_USER_DATAFILES':'blender/datafiles','BLENDER_USER_EXTENSIONS':'blender/extensions'}
    for key,sub in dirs.items():
        p=ROOT/'tmp'/sub
        p.mkdir(parents=True,exist_ok=True)
        env[key]=str(p)
    env['PYTHONDONTWRITEBYTECODE']='1'
    env['PYTHONUTF8']='1'
    env['OPENBLAS_NUM_THREADS']='1'
    return env
def checks():
    paths=[BLENDER,BLEND,WORKER,OUT/INDEX,OUT/'导览资源/space.js',OUT/'导览资源/model/core.js',OUT/'导览资源/model/sky.js',OUT/'导览资源/model/fittings.js',TOOLS/'4.5/python/bin/python.exe']
    for path in paths:
        if not path.is_file():raise FileNotFoundError(str(path))
    for asset in (OUT/'导览资源/model').glob('*.js'):
        if not ASSETS.fullmatch(asset.relative_to(OUT).as_posix()):raise RuntimeError(asset.name)
def bounded(item,low,high):
    if type(item)not in(int,float)or not math.isfinite(item)or not low<=item<=high:raise ValueError('数值不在有效范围内')
    return float(item)
def vector(data,name):
    v=data[name]
    if type(v)!=list or len(v)!=3:raise ValueError('坐标应为三维向量')
    return [bounded(n,-35000,35000)for n in v]
def camera(data):
    eye,target,up=(vector(data,k)for k in ('eye','target','up'))
    if not .06<=math.dist(eye,target)<=17100:raise ValueError('相机距离不合适')
    if not .97<=math.hypot(*up)<=1.03:raise ValueError('朝向不可用')
    vf=bounded(data['fov'],1,179)
    orth=bounded(data['ortho'],0,110000)
    sx,sy=(bounded(f,-6,6)for f in data.get('shift',[0,0]))
    w,h=(bounded(data[k],32,34000)for k in ('width','height'))
    ratio=w/h
    if not .082<ratio<12:raise ValueError('请放大窗口后再试')
    mode=data['mode']
    if not isinstance(mode,dict):raise ValueError('场景选项未知')
    if mode.get('clay')or mode.get('isolate')or mode.get('cut',165)<90:raise ValueError('请先回到完整场景')
    look={k:mode.get(k) is True for k in ('trees','people','train','night','gold','land','inside','city','recital')}
    look['sunAz']=bounded(mode.get('sunAz',-103),-370,370)
    for name in ('sunEl','lowEl'):
        if name in mode:look[name]=bounded(mode[name],3,87)
    look['roof']=bounded(mode.get('roof',0),0,1)
    look['era']=mode['era']if mode.get('era')in(38,100,185,323)else 0
    focus,blur=data.get('optics',[0,0])
    focus=bounded(focus,0,20000)
    blur=bounded(blur,0,.022)
    if focus<.02 or not mode.get('focal'):focus=blur=0
    view=int(bounded(data.get('view',0),0,2000))
    maximum=2190 if mode.get('performance')=='fine'else 1760
    # Match the actual viewport aspect. An exact reprojection needs the field
    # of view of the long *and* short axes, especially for vertical displays.
    scale=maximum/max(w,h)
    width,height=max(80,round(w*scale)),max(80,round(h*scale))
    return dict(eye=eye,target=target,up=up,fov=vf,ortho=orth,shift=[sx,sy],mode=look,view=view,width=width,height=height,
                near=bounded(data.get('near',.05),.005,410),optics=[focus,blur],
                samples=(32 if maximum>1900 else 18)+(4 if look['inside']or look['night']else 0))
def bookmark(data):
    """Only explicit camera coordinates and typed display options persist."""
    if type(data)!=dict or type(data.get('cursor'))!=dict or type(data.get('mode'))!=dict:
        raise ValueError()
    src,settings=data['cursor'],data['mode']
    c={k:bounded(src[k],-15000,15000)for k in ('x','y','z')}
    c.update(d=bounded(src['d'],.073,12000),az=bounded(src['az'],-90,90),
             tilt=bounded(src['tilt'],-1.571,1.571),fov=bounded(src['fov'],1,179),ortho=src.get('ortho')is True)
    c.update(roll=bounded(src.get('roll',0),-3.15,3.15),sx=bounded(src.get('sx',0),-4,4),
             sy=bounded(src.get('sy',0),-4,4),clip=bounded(src.get('clip',0),0,200))
    selected=data.get('chosen','overview')
    if type(selected)!=str or not re.fullmatch('[a-zA-Z0-9_-]{1,48}',selected):raise ValueError()
    m={k:settings.get(k)is True for k in ('walk','grounded','night','gold','recital','names','clay','people','trees','train','tint','inside','city','isolate')}
    m['sunAz']=bounded(settings.get('sunAz',-103),-370,370)
    for name in ('sunEl','lowEl'):
        if name in settings:m[name]=bounded(settings[name],3,87)
    m['focal']=settings.get('focal') is True
    for k in ('fx','fy','fz'):m[k]=bounded(settings.get(k,0),-18000,18000)
    m['strength']=int(bounded(settings.get('strength',48),1,100))
    m.update(era=settings['era'] if settings.get('era')in(38,100,185,323)else 0,
             key=selected if selected!='overview'else'',roof=bounded(settings.get('roof',0),0,1),
             cut=bounded(settings.get('cut',165),-8,165),performance=settings.get('performance','auto'))
    if m['performance']not in ('auto','fine','fast'):raise ValueError()
    return dict(cursor=c,mode=m,current=int(bounded(data.get('current',0),0,5000)),chosen=selected)
def saved_view(file,new=None):
    if new is None:
        try:
            if file.is_file()and file.stat().st_size<=8192:return bookmark(json.loads(file.read_bytes()))
        except (OSError,ValueError,KeyError,TypeError,OverflowError,RecursionError):pass
        return None
    data=bookmark(new)
    with tempfile.NamedTemporaryFile(mode='w',encoding='ascii',dir=file.parent,delete=False,suffix='.pending')as f:
        json.dump(data,f,separators=(',',':'))
    path=Path(f.name)
    try:path.replace(file)
    finally:path.unlink(missing_ok=True)
    return data

class Frames:
    def __init__(self,folder,env):
        self.q=folder
        self.env=env
        self.proc=None
        self.lock=threading.RLock()
        self.jobs={}
        self.current=''
        self.expire=0
        self.output=None
    def launch(self):
        if self.proc and self.proc.poll()is None:return
        self.stop()
        # The worker can only consume camera files in this private directory.
        cmd=[str(BLENDER),'--background','--factory-startup','--disable-autoexec',str(BLEND),
             '--python-exit-code','1','--python',str(WORKER),'--',str(self.q)]
        self.output=open(self.q/'blender.log','wb')
        self.proc=subprocess.Popen(cmd,cwd=ROOT,stdin=subprocess.DEVNULL,stdout=self.output,
                                   stderr=subprocess.STDOUT,env=self.env,creationflags=WINDOWLESS)
    def stop(self):
        if self.proc and self.proc.poll()is None:
            self.proc.terminate()
            try:self.proc.wait(timeout=4)
            except subprocess.TimeoutExpired:
                self.proc.kill();self.proc.wait(timeout=4)
        self.proc=None
        if self.output:self.output.close();self.output=None
    def make(self,spec):
        with self.lock:
            if self.current:self.cancel(self.current)
            self.launch()
            key=secrets.token_hex(11)
            self.current=key
            self.jobs[key]=dict(phase='loading')
            self.expire=time.monotonic()+570
            p=self.q/(key+'.part')
            p.write_text(json.dumps(spec,separators=(',',':')),encoding='ascii')
            p.replace(self.q/(key+'.json'))
            while len(self.jobs)>8:
                old=next(iter(self.jobs));self.jobs.pop(old,None)
                for f in self.q.glob(old+'.*'):f.unlink(missing_ok=True)
            return dict(id=key)
    def cancel(self,key):
        with self.lock:
            if self.current==key and key in self.jobs:
                self.current=''
                self.jobs[key]=dict(phase='canceled')
                self.stop()
                for f in self.q.glob(key+'.*'):f.unlink(missing_ok=True)
            return self.jobs.get(key,dict(phase='canceled'))
    def monitor(self):
        with self.lock:
            key=self.current
            if not key:
                if self.proc and time.monotonic()>self.expire:self.stop()
                return
            if (self.q/(key+'.jpg')).is_file():
                self.jobs[key]=dict(phase='done')
            elif (self.q/(key+'.error')).is_file()or not self.proc or self.proc.poll()!=None:
                self.jobs[key]=dict(phase='failed',message='本次光影计算中断，请关闭其他占用显存的程序后重试。')
                self.stop()
            elif time.monotonic()>self.expire:
                self.cancel(key)
                self.jobs[key]=dict(phase='failed',message='此次计算用时过长，已释放图形资源。')
            else:
                if (self.q/(key+'.working')).is_file():self.jobs[key]=dict(phase='rendering')
                return
            self.current=''
            self.expire=time.monotonic()+78
    def state(self,key):
        with self.lock:
            self.monitor()
            return self.jobs.get(key,dict(phase='canceled'))

class Local(ThreadingHTTPServer):
    daemon_threads=True
    request_queue_size=28
    allow_reuse_address=False
    def handle_error(self,*_):
        if not isinstance(sys.exc_info()[1],(BrokenPipeError,ConnectionResetError,ConnectionAbortedError,TimeoutError)):
            traceback.print_exc()
    def touch(self,seconds=210):
        self.alive_until=time.monotonic()+seconds
class Page(BaseHTTPRequestHandler):
    server_version='Jiading'
    sys_version=''
    def log_message(self,*_):pass
    def setup(self):
        super().setup()
        self.connection.settimeout(18)
    def headers_for(self,code,kind,length,static=False):
        self.send_response(code)
        self.send_header('Content-Type',kind)
        self.send_header('Content-Length',str(length))
        self.send_header('Cache-Control','private, max-age=900'if static else'no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('X-Frame-Options','DENY')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Cross-Origin-Resource-Policy','same-origin')
        self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self'; worker-src 'self' blob:; img-src 'self' blob: data:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'; connect-src 'self'")
        self.end_headers()
    def result(self,obj,code=200):
        payload=json.dumps(obj,ensure_ascii=False,separators=(',',':')).encode('utf-8')
        self.headers_for(code,'application/json; charset=utf-8',len(payload))
        if self.command!='HEAD':self.wfile.write(payload)
    def send_asset(self,f,static=False):
        if not f.is_file()or f.suffix not in CONTENT:return self.denied()
        with f.open('rb')as stream:
            self.headers_for(200,CONTENT[f.suffix],os.fstat(stream.fileno()).st_size,static)
            if self.command!='HEAD':shutil.copyfileobj(stream,self.wfile,256*1024)
    def send_packet(self,path):
        # The offline distribution deliberately ships only one copy. Serve
        # its original gzip bytes on loopback without creating a disk cache.
        key=Path(path).name.removesuffix('.bin.gz')
        source=(OUT/'导览资源/model'/(key+'.js')).resolve()
        if OUT.resolve() not in source.parents or not source.is_file():return self.denied()
        data=source.read_bytes()
        prefix=b'\nwindow.JD_BUFFER("'+key.encode('ascii')+b'","'
        start=data.find(prefix,0,200)
        end=data.rfind(b'");')
        if start<0 or end<=start+len(prefix):return self.denied()
        try:payload=base64.b64decode(memoryview(data)[start+len(prefix):end],validate=True)
        except ValueError:return self.denied()
        if not payload.startswith(b'\x1f\x8b'):return self.denied()
        self.headers_for(200,CONTENT['.gz'],len(payload),True)
        if self.command!='HEAD':self.wfile.write(payload)
    def denied(self):
        self.result({'message':'地址无效'},404)
    def route(self):
        s=self.server
        if self.headers.get('Host')!=s.host:return None
        if self.headers.get('Origin',s.origin)!=s.origin:return None
        if self.headers.get('Sec-Fetch-Site','none')not in ('none','same-origin'):return None
        path=urlsplit(self.path).path
        if not path.startswith(s.prefix):return None
        return unquote(path[len(s.prefix):])
    def do_GET(self):
        path=self.route()
        s=self.server
        if path is None:return self.denied()
        if not path:path=INDEX
        if ASSETS.fullmatch(path):
            f=(OUT/path).resolve()
            if OUT.resolve()not in f.parents:return self.denied()
            if path==INDEX:s.touch()
            if path.endswith('.bin.gz') and not f.is_file():return self.send_packet(path)
            return self.send_asset(f,path!=INDEX)
        hit=re.fullmatch(r'frame/result/([0-9a-f]{22})\.jpg',path)
        if hit and s.frames.state(hit[1])['phase']=='done':
            return self.send_asset(s.frames.q/(hit[1]+'.jpg'))
        return self.denied()
    do_HEAD=do_GET
    def do_POST(self):
        path=self.route()
        s=self.server
        if self.headers.get('X-Jiading-Viewer')!='1'or self.headers.get('Origin')!=s.origin or self.headers.get_content_type()!='application/json' or self.headers.get('Transfer-Encoding'):return self.denied()
        if path not in {'frame/alive','frame/bye','frame/make','frame/state','frame/cancel','frame/bookmark','frame/recall'}:return self.denied()
        try:
            size=int(self.headers['Content-Length'])
            if size<2 or size>8192:raise ValueError()
            data=json.loads(self.rfile.read(size))
            if type(data)!=dict:raise ValueError()
            s.touch()
            if path=='frame/alive':return self.result({'ready':True})
            if path=='frame/recall':return self.result({'camera':saved_view(s.bookmark)})
            if path=='frame/bookmark':return self.result({'camera':saved_view(s.bookmark,data)})
            if path=='frame/bye':
                s.touch(24 if not s.testing else 1)
                return self.result({'ready':False})
            if path=='frame/make':return self.result(s.frames.make(camera(data)))
            key=data['id']
            if not isinstance(key,str)or not ID.fullmatch(key):raise ValueError()
            return self.result(s.frames.cancel(key)if path=='frame/cancel'else s.frames.state(key))
        except(ValueError,KeyError,TypeError,OverflowError,RecursionError):
            self.result({'message':'这个视角的参数不完整，请先调整一下视角。'},400)
        except OSError as error:
            if isinstance(error,(BrokenPipeError,ConnectionResetError,ConnectionAbortedError,TimeoutError)):return
            self.result({'message':'本机渲染不可用，请检查项目文件夹和可用磁盘空间。'},500)
def serve(open_browser):
    env=env_for_project()
    with tempfile.TemporaryDirectory(dir=str(ROOT/'tmp'),prefix='session-',ignore_cleanup_errors=True)as folder,Local(('127.0.0.1',0),Page)as server:
        server.host='127.0.0.1:'+str(server.server_port)
        server.origin='http://'+server.host
        server.prefix='/'+secrets.token_urlsafe(27)+'/'
        server.frames=Frames(Path(folder),env)
        server.testing=not open_browser
        server.bookmark=(ROOT/'我的视角.json')if open_browser else(ROOT/'work/last_qa_view.json')
        server.touch(90)
        url=server.origin+server.prefix+'#space'
        thread=threading.Thread(target=server.serve_forever,daemon=True)
        thread.start()
        try:
            if open_browser:
                if sys.platform=='win32':os.startfile(url)
                else:webbrowser.open_new_tab(url)
            else:print(url,flush=True)
            while time.monotonic()<server.alive_until:
                server.frames.monitor()
                time.sleep(.55)
        finally:
            server.shutdown()
            with server.frames.lock:server.frames.stop()
            thread.join(timeout=2)
def main():
    checks()
    env=env_for_project()
    if '--check'in sys.argv:
        print('嘉定校区三维沙盘与 Blender 已就绪。')
    elif '--headless'in sys.argv:serve(False)
    elif '--local'in sys.argv:serve(True)
    else:
        # The user-facing launcher is free to close. This process lives only
        # while the local page is viewed; Blender starts on a separate click.
        subprocess.Popen([sys.executable,'-I','-B','-X','utf8',str(Path(__file__).resolve()),'--local'],
                         cwd=str(ROOT),env=env,stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,
                         stderr=subprocess.DEVNULL,creationflags=WINDOWLESS,close_fds=True)
if __name__=='__main__':main()
