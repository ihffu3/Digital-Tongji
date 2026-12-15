"""Youyuan 7–8. U16 fixes overall height, U3/01 fixes the visible facade.

The roof edge visible from the gathering is the outer edge of the soffit.
The setback and the flat service roof behind it are inferred. No scale
transform is applied to the original stairs, desks, signs or seating.
"""
from pathlib import Path
import json
from facade import *
from youyuan import piece

record=json.loads(Path(__file__).with_name('youth_pose.json').read_bytes())
survey=record['facade']
H=9.45

def roof(b,u,t,w):
    # Keep the room ceiling where its lights and return walls meet it.
    # Above the plenum the parapet surrounds a walkable, drained flat roof.
    y0=record['front']+2.221
    y1=t+.106
    x=w/2+.054
    y=(y0+y1)/2
    d=y1-y0
    def p(*a):piece(b,u,*a)
    p(0,y-.219,w+.07,d+.464,7.299,.248,'yuccoal')
    p(0,y,w+.085,d,7.531,1.126,'yucwall')
    p(0,y,w-.024,d-.14,8.642,.095,'yucdeck')
    for s in (-1,1):
        p(s*(x-.091),y,.184,d,8.631,.747,'yucwarm')
        p(s*(x-.091),y,.245,d+.023,9.368,H-9.368,'yucwall')
        p(0,y+s*(d/2-.092),2*x-.35,.184,8.626,.776,'yucwarm')
        p(0,y+s*(d/2-.092),2*x-.29,.237,9.369,H-9.369,'yucwall')
    if not HI:return
    # Indicate panel joints and flashing, retaining the original footprint.
    for i in range(1,6):
        p((2*x-.389)*(i/6-.5),y,.012,d-.37,8.736,.006,'yucgrey')
    for i in range(1,10):
        p(0,y+(d-.365)*(i/10-.5),2*x-.37,.012,8.736,.006,'yucgrey')
    for s in (-1,1):
        p(s*(x-.218),y,.092,d-.42,8.737,.121,'yucsteel')
        for j in range(2):
            yy=y+(d*.5-.502)*(2*j-1)
            xx=s*(x-.471)
            p(xx,yy,.34,.347,8.738,.011,'yuciron')
            for k in range(7):p(xx+(k-3)*.045,yy,.019,.309,8.748,.009,'yucsteel')

def curtain(b,u,x,y,base,top,width,i):
    # The tie pulls the cloth toward one side. Pleats continue above and
    # below this level, so the folds also cast shadows from inside the room.
    joint=.217
    prev=None
    for j in range(10):
        f=[0,.12,.18,.206,.217,.245,.29,.46,.73,1.0][j]
        z=base+(top-base)*f
        pinch=max(0.,1-abs(f-joint)/(.245 if f<joint else .75))
        w=width*(1-.73*pinch)
        cx=x+(-1 if i%2 else 1)*.045*pinch
        line=[]
        for k in range(23):
            t=k/22
            yy=y+(.013+.017*(1-pinch))*(sin(10*pi*t+i*.41)+.34*sin(14*pi*t))
            line.append(u(cx+(t-.5)*w,yy,z+(.009*sin(9*pi*t+i) if not j else 0)))
        if prev:
            for k in range(22):
                b.face([prev[k],prev[k+1],line[k+1],line[k]],'yucwhite',True)
        if f==joint:
            piece(b,u,cx,y,w+.025,.082,z-.027,.054,'yucwarm')
        prev=line

def facade78(b,u,t,w,group):
    def p(*a):piece(b,u,*a)
    def quad(pts,mat):
        b.face([u(*v) for v in pts],mat)
    front=record['front']
    a=survey
    half=a['half'];out=w/2
    from youyuan_yard import forecourt
    forecourt(u,out,group)
    edge=front+a['pier']
    head=a['head'];sill=a['sill'];glass=a['glass']
    window=front+a['inset'];opening=a['soffit'];crown=a['crown']
    gate=front+a['depth'];gw=a['gate']
    # White angled cheeks, with the return painted in the same yellow as
    # the two interior posts. Do not carry the 7–8 profile over to 9–10.
    for sign in (-1,1):
        x=sign*out;xx=sign*half
        cheek=u.poly((x,front),(xx,edge),(xx,window+.81),(x,window+.81))
        b.solid(cheek,.176,crown-.176,'yucwarm')
        face=[(x,front-.007,.18),(xx,edge-.007,.18),
              (xx,edge-.007,opening),(x,front-.007,a['paint'])]
        quad(face if sign<0 else face[::-1],'yucsun')
        p(sign*(half+.052),(edge+window+.34)/2,.114,window+.35-edge,.18,opening-.18,'yucsun')
        if HI:
            for f in [.149,.245,.445,.59,.73,.86]:
                b.rod(u(x,front-.013,.18+f*(crown-.19)),u(xx,edge-.013,.18+f*(head-.03)),.008,'yucgrey',5)
            p(sign*(out-.32),window+1.933,.568,2.74,.18,.368,'yucwarm')
            p(sign*(out-.332),window+1.933,.648,2.771,.54,.112,'yucwood')
    if HI:
        # Covered at the opening ceremony. Indicate only the plaque, since
        # the inscription cannot be established from this view.
        for dx in (-.26,.26):
            for z in (1.697,2.083):
                k=.512+dx
                b.rod(u(-out+k*(out-half),front+k*(edge-front)-.012,z),
                      u(-out+k*(out-half),front+k*(edge-front)-.067,z),.019,'yucsteel',8)
        cx=-out+.512*(out-half);cy=front+.512*(edge-front)-.071
        plaque=Axis(u(cx,cy),u.t+atan2(edge-front,out-half))
        piece(b,plaque,0,0,.974,.037,1.648,.499,'yucbase')
        piece(b,plaque,0,-.023,.957,.012,1.659,.473,'yucash')
        for s in (-1,1):
            for z in (1.681,2.11):
                b.rod(plaque(s*.45,-.028,z),plaque(s*.45,-.037,z),.011,'yucsteel',8)
        # The two benches under the arcade.
        for s in (-1,1):
            p(s*(out-.656),window+1.934,.039,2.8,.526,.118,'yucbrown')
    # Horizontally segmented light soffit and the recessed face it meets.
    p(0,window+.884,2*half,.498,head+.152,1.508,'yucwhite')
    p(0,window+.151,2*half+.036,.308,head,1.151,'yucwarm')
    p(0,(edge+window)/2,2*half,window-edge+.021,opening,sill-opening,'yucwarm')
    p(0,edge-.028,2*half-.034,.09,opening,.104,'yucwall')
    p(0,window-.026,2*half+.021,.337,sill-.13,.132,'yucwhite')
    # Conceal the upper storey structure behind the leading soffit.
    p(0,window+.105,w, .68,7.96,.19,'yucwarm')
    for j in range(13):
        s=(j/13-.5)*2;v=((j+1)/13-.5)*2
        quad([(out*s,front,crown),(half*s,window,head+.135),
              (half*v,window,head+.135),(out*v,front,crown)],'yucwhite')
        if HI and j:b.rod(u(out*s,front,crown-.007),u(half*s,window,head+.127),.009,'yucgrey',6)
    p(0,front+.026,w+.012,.065,crown,.059,'yucwhite')
    quad([(-out,front,crown+.055),(out,front,crown+.055),(out,window+.312,8.18),(-out,window+.312,8.18)],'yucwall')
    for s in (-1,1):
        p(s*(glass+.045),window,.098,.146,sill,head-sill,'yucwall')
        quad([(s*out,front,crown),(s*out,window+.312,crown),(s*out,window+.312,8.18),(s*out,front,crown+.055)],'yucwhite')
    text3('楼号 · 底衬','友园7-8号楼',u(.006,edge-.033,opening+.476),u.t,.554,'yucsteel',group,.024)
    text3('楼号 · 友园','友园7-8号楼',u(0,edge-.076,opening+.493),u.t,.554,'yucdesk',group,.023)
    # The photo shows eight upper bays. The lower door is further back.
    from youth import glazing
    glazing(b,u,0.,window,2*glass,sill,head-sill,8)
    glazing(b,u,0.,gate,2*gw,.18,opening-.21,8,True)
    p(0,(window+gate)/2+.035,2*half,gate-window+.058,opening,.491,'yucwarm')
    p(0,gate,w,.269,opening-.062,.769,'yucwarm')
    for s in (-1,1):
        p(s*(gw+out)/2,gate,out-gw,.261,.18,opening,'yucwarm')
        p(s*(gw+.164),gate-.01,.32,.443,.18,opening,'yucwhite')
        p(s*(gw+.164),gate-.242,.319,.021,.24,.449,'yucsun')
    if not HI:return
    for i in range(8):
        x=(i-3.5)*glass*.25
        curtain(b,u,x,window+.114,sill+.028,head-.026,.335 if i in (0,7) else .367,i)
    # A pair of short lighting tracks below the sign and four spot cans.
    for s in (-1,1):
        p(s*(half-.56),edge+.146,.98,.048,opening-.038,.046,'yuciron')
        for offset in (.295,.826):
            end=u(s*(half-offset-.069),edge+.183,opening-.211)
            b.rod(u(s*(half-offset),edge+.143,opening),end,.029,'yuciron',9)
            b.rod(end,u(s*(half-offset-.082),edge+.19,opening-.241),.039,'yijlight',10)
    for i in range(1,4):
        p(0,edge+(gate-edge)*i/4,9.8,.011,opening-.007,.009,'yucfog')
    for x in (-2.864,0.,2.864):
        p(x,(gate+edge)/2,.011,gate-edge-.09,opening-.007,.009,'yucfog')

def views(camera):
    from mathutils import Matrix, Vector
    from youth import A,YU_AX
    a=YU_AX[A]
    eye=Vector(a(*record['eye']))
    rot=Matrix.Rotation(a.t,3,'Z') @ Matrix(record['axes'])
    ob=camera('523 友园 · 八格窗与斜檐',eye,eye+rot@Vector((0,0,-11.19)),0,record['lens'])
    if ob:
        ob.rotation_euler=rot.to_euler()
        ob.data.shift_x,ob.data.shift_y=record['shift']
        ob.data.sensor_fit='HORIZONTAL'
        ob.data.clip_start=.031
        ob['对照']='U3/01'
    for i,tag,p,q,lens in (
       (524,'束帘与窗格',(3.715,-15.104,5.232),(.084,-9.792,5.307),42.5),
       (525,'檐下灯轨',(-2.414,-13.754,1.507),(-4.108,-9.827,2.388),29.2),
       (526,'手作台的蜂窝格',(3.013,.588,1.742),(5.612,-.597,1.871),48),
       (527,'窗前阶梯座与帘影',(-3.741,-2.782,5.568),(1.975,-8.939,5.533),24.3),
       (528,'两座宿舍之间',(3.643,-27.398,28.482),(-1.741,-1.788,6.623),33.2)):
        obj=camera(f'{i} 友园 · '+tag,a(*p),a(*q),0,lens)
        if obj:obj.data.clip_start=.036
