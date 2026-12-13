"""Fabric profiles for the wind across the lawn in references G4/00/02.
Cloth position is parameterised by arc length with a light sag. Keyframed shape
keys can move without scripts or external dependencies in the saved file.
"""
from catalog import *
palette("silkblue=1d4080 silkwhite=f0eee5 silkred=dc1c20 silkgold=ffdf46")
def fabric(u,v,phase,s,L):
    # u=0 at sleeve, v=0 at top. Elastic deflection increases away from pole.
    h=L*2/3
    k=phase+.48*s
    beta=1.86+.073*cos(k)+.31*s
    d=0.;r=0.
    for j in range(12):
        x=u*(j+.5)/12
        twist=.313*sin(x*10.12-2*k+v*.41)+.143*cos(6.19*x-3*k+1.6*v)+.091*sin(17*x+.86*v-k)
        d+=cos(beta+twist)*u*L/12
        r+=sin(beta+twist)*u*L/12
    z=-v*h-(.111+.073*sin(5.7*u+v*1.68-k*2.))*u*L+.021*sin(31*v-k)*u
    return (d,r,z)
def banner(pos,s):
    size=2.858 if s==0 else 2.513
    name='嘉园 · '+{0:'国旗',1:'校旗白',-1:'校旗蓝'}[s]
    b=Body(name,STREET+'/嘉园广场 · 旗台')
    coords=[];faces=[]
    ny=18;nx=36
    for j in range(ny+1):
        for i in range(nx+1):
            coords.append((i/nx,j/ny,0.))
            if i and j:
                n=j*(nx+1)+i
                faces.append((n,n-nx-1,n-nx-2,n-1))
    b.batch([fabric(u,v,0,s,size) for u,v,h in coords],faces,{0:'silkred',1:'silkwhite',-1:'silkblue'}[s])
    b.smooth.extend(range(len(faces)))
    def pattern(uv,col):
        for facing in [-1,1]:
            xyz=[]
            for u,v in uv:
                p=fabric(u,v,0,s,size)
                coords.append((u,v,.009*facing));xyz.append((p[0]+.009*facing,p[1],p[2]))
            b.face(xyz,col,True)
    if s==0:
        for x,y,r,rot in [(5,5,3,-pi/2)]+[(x,y,1,atan2(5-y,5-x)) for x,y in [(10,2),(12,4),(12,7),(10,9)]]:
            pts=[((x+cos(rot+i*pi/5)*r*(.381966 if i%2 else 1))/30,
                  (y+sin(rot+i*pi/5)*r*(.381966 if i%2 else 1))/20) for i in range(10)]
            for j in range(10):pattern([(x/30,y/20),pts[j],pts[(j+1)%10]],'silkgold')
    else:
        col='silkblue' if s>0 else 'silkwhite'
        for rad in [3.3,2.9]:
            for j in range(36):
                points=[]
                for k,q in [(j,rad),(j+1,rad),(j+1,rad-.25),(j,rad-.25)]:
                    points.append(((15+q*cos(2*pi*k/36))/30,(10+q*sin(2*pi*k/36))/20))
                pattern(points,col)
    b.rod((0,0,.024),(0,0,-size*2/3-.055),.044,'silver',8)
    ob=b.save((0,0,0))
    if not ob:return
    ob.location=pos
    ob['参照']='G4 • 两侧旗面图案示意'
    # A short cycle with a closed phase, an editable form per time step.
    if HI:
        ob.shape_key_add(name='静帧')
        for j in range(1,13):
            k=ob.shape_key_add(name='微风 '+str(j))
            f=1+j*5
            for v,(u,w,o) in zip(k.data,coords):
                x,y,z=fabric(u,w,2*pi*j/13,s,size)
                v.co=(x+o,y,z)
            for frame,val in [(1,0.),(f-5,0.),(f,1.),(f+5,0.),(66,0.)]:
                k.value=val;k.keyframe_insert('value',frame=frame)
        action=ob.data.shape_keys.animation_data.action
        for curve in action.fcurves:
            curve.modifiers.new('CYCLES')
