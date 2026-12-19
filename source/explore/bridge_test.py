"""The Blender loopback server must serve one-copy JS packs as raw gzip too."""
from pathlib import Path
from http.client import HTTPConnection
from threading import Thread
from urllib.parse import quote
import json, hashlib, secrets, sys

sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from live import Local, Page, OUT

def run():
    model=OUT/'导览资源/model'
    groups=json.loads((model/'manifest.js').read_text('utf8').split('=',1)[1].strip(';\n '))['groups']
    with Local(('127.0.0.1',0),Page) as server:
        server.host='127.0.0.1:'+str(server.server_port)
        server.origin='http://'+server.host
        server.prefix='/'+secrets.token_urlsafe(27)+'/'
        thread=Thread(target=server.serve_forever,daemon=True)
        thread.start()
        try:
            for key,row in groups.items():
                path=server.prefix+quote('导览资源/model/'+key+'.bin.gz')+'?v='+row['sha']
                for method in ('HEAD','GET'):
                    client=HTTPConnection('127.0.0.1',server.server_port,timeout=20)
                    try:
                        client.request(method,path)
                        reply=client.getresponse()
                        assert reply.status==200 and reply.getheader('Content-Type')=='application/gzip',key
                        assert int(reply.getheader('Content-Length'))==row['binary'],key
                        data=reply.read()
                        if method=='HEAD':assert not data
                        else:assert hashlib.sha256(data).hexdigest()[:16]==row['sha'],key
                    finally:
                        client.close()
                print('PASS',key,row['binary'],'on disk' if (model/(key+'.bin.gz')).exists() else 'from script')
        finally:
            server.shutdown()
            thread.join()
    print('CHECKS',len(groups),[])

if __name__=='__main__':run()
