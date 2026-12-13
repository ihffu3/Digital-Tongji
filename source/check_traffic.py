"""Evaluate analytical camera/animated-passerby clearances over every edit."""
from pathlib import Path
import bpy,numpy as np,sys,json
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from motion import *
from trip import *
def main(sc):
    objects=[o for o in sc.objects if o.type=='MESH' and o.animation_data and o.users_collection[0].name in ('步行','田径场')]
    paths=[]
    for o in objects:
        seq=sorted((fc for fc in curves(o)if fc.data_path=='location'),key=lambda fc:fc.array_index)
        paths.append(seq)
    c=cameras(sc)
    print('actors',len(objects),flush=True)
    rows=[]
    for q in SHOTS:
        a,b=q.first,q.last
        timing=range(a,b+1)
        cameras_q=[travel(q,c[q.view],frame)for frame in timing]
        eye=np.array([p for p,r,l in cameras_q])
        inv=np.array([r.inverted().to_matrix() for p,r,l in cameras_q])
        pts=np.array([[[fc.evaluate(f)for fc in seq]for f in timing]for seq in paths])
        d=pts-eye
        d[:,:,2]+=.883
        pos=np.einsum('fij,nfj->nfi',inv,d)
        depth=-pos[:,:,2]
        width=(18./q.lens)*depth
        radii=np.linalg.norm(d,axis=2)
        clearance=radii.min()
        col,frame=np.unravel_index(np.argmin(radii),radii.shape)
        inview=(np.abs(pos[:,:,0])<width+.32)&(np.abs(pos[:,:,1])<width*9/16+.94)&(depth>.01)
        screen=np.where(inview,1.72/np.maximum(.05,width*2*9/16),0.)
        lead,peak=np.unravel_index(np.argmax(screen),screen.shape)
        rec=dict(view=q.view,title=q.label,closest=float(clearance),nearest=objects[col].name,at=int(a+frame),
                 max_h=float(screen.max()),actor=objects[lead].name,shot_frame=int(peak+a))
        if clearance<6 or screen.max()>.6:
            print(q.view,q.label,round(clearance,2),objects[col].name,frame+a,round(screen.max(),3),peak+a,flush=True)
        rows.append(rec)
    (root/'work/actor-clearance.json').write_text(json.dumps(rows,indent=1,ensure_ascii=False),encoding='utf8')
if __name__=='__main__':main(bpy.context.scene)
