"""批量渲染全部机位或选定编号，已存在的有效 JPEG 默认跳过。
blender -b output/同济大学嘉定校区.blend -P source/gallery.py -- 1600 20 all
blender -b output/同济大学嘉定校区.blend -P source/gallery.py -- 4096 72 17 26 30 --replace --folder 精选
"""
from pathlib import Path
import sys,bpy,time,argparse,json,os,traceback
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from lens import select,optix
def complete(path):
    if not path.exists() or path.stat().st_size<2600:return False
    with path.open('rb') as f:
        f.seek(-2,2)
        return f.read()==b'\xff\xd9'
def camera_numbers(sc):
    return sorted({int(s.name.split(' ',1)[0]) for s in sc.objects if s.type=='CAMERA' and s.name.split(' ',1)[0].isdigit() and int(s.name.split(' ',1)[0])>0})
def render(sc,args):
    res=args.width
    s=args.samples
    folder=root/'output'/args.folder
    folder.mkdir(parents=True,exist_ok=True)
    numbers=camera_numbers(sc)
    ids=[]
    for item in args.views:
        if item=='all':ids+=numbers
        elif '-' in item:
            p,q=map(int,item.split('-'));ids+=list(range(p,q+1))
        else:ids.append(int(item))
    ids=list(dict.fromkeys(ids))
    if set(ids)-set(numbers):raise ValueError('未找到相机 '+str(set(ids)-set(numbers)))
    optix(sc)
    sc.render.resolution_percentage=100
    sc.cycles.samples=s
    sc.cycles.adaptive_threshold=.029 if s>=60 else .041 if s>=32 else .058
    sc.cycles.use_auto_tile=False
    sc.cycles.use_denoising=True
    sc.cycles.denoising_use_gpu=sc.cycles.device=='GPU'
    sc.cycles.denoising_quality='HIGH'
    sc.render.image_settings.file_format='JPEG'
    sc.render.image_settings.quality=97 if s>=40 else 94
    sc.render.image_settings.color_mode='RGB'
    sc.render.use_persistent_data=True
    sc.frame_set(1)
    log=root/'work'/('gallery_'+args.folder+'.txt')
    log.parent.mkdir(parents=True,exist_ok=True)
    with log.open('a',encoding='utf8') as f:
        def status(*cols):
            row=' '.join(map(str,cols))
            print(row,flush=True);print(row,file=f,flush=True)
        status('PASS',time.strftime('%F %T'),res,s,len(ids),sc.cycles.device)
        for j,num in enumerate(ids):
            file=folder/('%03d.jpg'%num)
            if not args.replace and complete(file):continue
            cam=select(sc,num,res)
            if num in (1,2) and res<2400:
                cam=select(sc,num,3024)
            target=file.with_suffix('.render.jpg')
            sc.render.filepath=str(target)
            t=time.time()
            status('RENDER',j+1,cam.name,sc.render.resolution_x)
            try:
                bpy.ops.render.render(write_still=True)
                if not complete(target):raise RuntimeError('写入失败 '+str(target))
                os.replace(target,file)
            except Exception as e:
                status('FAILED',cam.name,str(e));traceback.print_exc();raise
            status('DONE',cam.name,round(time.time()-t,2),file.stat().st_size)
        status('FINISHED',time.strftime('%F %T'),len(ids))
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('width',type=int)
    p.add_argument('samples',type=int)
    p.add_argument('views',nargs='+')
    p.add_argument('--folder',default='图集')
    p.add_argument('--replace',action='store_true')
    render(bpy.context.scene,p.parse_args(sys.argv[sys.argv.index('--')+1:]))
