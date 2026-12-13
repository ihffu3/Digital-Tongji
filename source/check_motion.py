"""Sample the edited Blender timeline and compare with intended shot geometry.
Ray clearance concerns the centre 75% of the shot. It does not validate the
silhouette of individual branch tips. Always review the 3 frame contact proof.
"""
import bpy,sys,math,time,json
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'source'))
from camera_data import data
from motion import *
from trip import *
s=bpy.context.scene
bpy.context.view_layer.update()
data(s)
def inspect(sc):
    c=cameras(sc)
    cam=c[0]
    sc.camera=cam
    results=[]
    near=[];bad=[];t=time.time()
    for q in SHOTS:
        record=dict(view=q.view,title=q.label,start=q.first,end=q.last,lens=q.lens,depths=[],samples=[],pose_err_m=0.,angle_err_deg=0.)
        for f in sorted(set([q.first,q.last,q.mid]+list(range(q.first,q.last,7)))):
            aim(sc,q,cam,f,f==q.first)
            bpy.context.view_layer.update()
            dg=bpy.context.evaluated_depsgraph_get()
            eye,Q,l=travel(q,c[q.view],f)
            actual=cam.matrix_world.translation
            rot=cam.matrix_world.to_quaternion()
            diff=(eye-actual).length
            delta=min(math.pi,2*math.acos(min(1.,abs(rot.dot(Q)))))
            if abs(cam.data.lens-l)>.001:raise ValueError(('lens',f,cam.data.lens,l))
            record['pose_err_m']=max(record['pose_err_m'],diff)
            record['angle_err_deg']=max(record['angle_err_deg'],math.degrees(delta))
            if diff>.111 or delta>.008:bad.append((f,diff,delta))
            hits=[]
            for x,y in [(0,0),(-.75,.38),(.75,.38),(-.75,-.38),(.75,-.38),(-.372,.0),(.372,.0),(.0,.425),(.0,-.425)]:
                d=rot@Vector((x*18./l,y*18./l,-1.))
                h,loc,n,i,ob,_=sc.ray_cast(dg,actual,d.normalized(),distance=1531.)
                dist=(loc-actual).length if h else 1532.
                hits.append([round(dist,3),ob.name if h else '-'])
            if q.view==278:
                from sculling import PATH,boat
                ob=bpy.data.objects[PATH]
                intended=Vector(boat(-2.72*(f-1)/24.,0.,-.654))
                if (intended-ob.location).length>.01:raise AssertionError('boat jump at '+str(f))
            if hits[0][0]<.828 or min(k[0] for k in hits)<.294:near.append((q.view,f,hits[0],min(hits)))
            record['depths'].append([f,hits[0][0],min(hits)[0]])
            if f in [q.first,q.mid,q.last]:
                record['samples'].append(dict(frame=f,xyz=list(actual),q=list(rot),hits=hits))
        print(q.view,q.label,'depth',min(v[1] for v in record['depths']),min(v[2] for v in record['depths']),round(record['pose_err_m'],4),round(record['angle_err_deg'],3),flush=True)
        results.append(record)
    stats=dict(seconds=round(time.time()-t,1),frames=TOTAL,shots=results,near=near,bad=bad,markers=len(sc.timeline_markers))
    (root/'work/tour-check.json').write_text(json.dumps(stats,indent=1,ensure_ascii=False),encoding='utf8')
    print('Time',stats['seconds'],'near',len(near),'err',len(bad),flush=True)
if __name__=='__main__':inspect(s)
