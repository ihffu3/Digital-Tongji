"""Render selected built-in cameras in a fresh Blender process."""
import sys,bpy,time
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sc=bpy.context.scene
argv=sys.argv[sys.argv.index('--')+1:]
prefix=argv[0];w=int(argv[1]);s=int(argv[2]);views=argv[3:]
sys.path.insert(0,str(root/'source'))
from lens import select,optix
optix(sc)
sc.render.resolution_percentage=100
sc.cycles.samples=s
sc.cycles.adaptive_threshold=.034 if s>=24 else .077
sc.cycles.use_denoising=True
sc.cycles.denoising_use_gpu=sc.cycles.device=='GPU'
sc.render.image_settings.compression=15
sc.render.use_persistent_data=True
sc.render.image_settings.file_format='PNG'
for view in views:
    cam=select(sc,view,w)
    outfile=root/(prefix+view.zfill(2)+'.png')
    sc.render.filepath=str(outfile)
    t=time.time();print('RENDER',cam.name,w,sc.cycles.device,flush=True)
    bpy.ops.render.render(write_still=True)
    print('DONE',cam.name,round(time.time()-t,1),flush=True)
