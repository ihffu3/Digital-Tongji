"""Build offline explorer. Without --release write isolated local QA shell and bundle."""
import subprocess,os,sys,json,re
from pathlib import Path

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
DEV=ROOT/'tools/guide-dev/node_modules'
WEB=ROOT/'output'
OUT=WEB/'导览资源'
TEST=ROOT/'work'
rel='--release'in sys.argv
def save(path,src):
    if path.is_file()and path.read_text('utf-8')==src:return
    path.write_text(src,'utf-8')
def get(name):return(HERE/name).read_text('utf8')
def main():
    os.environ['NODE_PATH']=str(DEV)
    pkg=OUT/'space.js'if rel else TEST/'pilot.js'
    model='导览资源/model/'
    if '--model'in sys.argv and not rel:
        name=sys.argv[sys.argv.index('--model')+1]
        assert re.fullmatch('[a-zA-Z0-9_]+',name)
        model='../work/'+name+'_model/'
    subprocess.run([str(DEV/'.bin/esbuild.cmd'),'source/explore/index.js','--bundle','--format=iife','--target=chrome112,edge112','--minify','--legal-comments=none','--define:__BUCKET__='+json.dumps(model),'--define:__QA__='+('false'if rel else'true'),'--outfile='+str(pkg.relative_to(ROOT))],cwd=ROOT,check=True)
    g=get('guide.js')
    doc=get('guide.html')
    if not rel and '--model' in sys.argv:
        sys.path.insert(0,str(ROOT/'source'))
        from atlas import manifest
        staged=TEST/(name+'_catalogue.js')
        # Test against the staged assets even in a fresh build which has no release yet.
        folder=TEST/(name+'_model')
        manifest(staged,viewer_files=[folder/'core.js',folder/'manifest.js',pkg,HERE/'space.css'])
        doc=doc.replace('导览资源/campus.js','../work/'+staged.name)
    if rel:
        save(OUT/'guide.js',g)
        save(WEB/'嘉定校区导览.html',doc)
        for name in('space.css','guide.css'):save(OUT/name,get(name))
    else:
        save(TEST/'pilot-guide.js',g.replace('s.src='+'`导览资源/${name}.js`',"s.src=name==='space'?'../work/pilot.js':`导览资源/${name}.js`"))
        save(WEB/'本机测试页.html',doc.replace('导览资源/guide.js','../work/pilot-guide.js').replace('导览资源/guide.css','../source/explore/guide.css').replace('导览资源/space.css','../source/explore/space.css'))
if __name__=='__main__':main()
