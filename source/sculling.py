"""Four original generic adult rowers. Slide and torso pitch, IK knees and
elbows, fixed gates, crossing grips, pivoting shafts, feathering blades and wake.
The 48-frame cycle at 24 fps depicts a training pace. B4/06.
"""
from rowing import shell,GRP,WATER,ax
from students import *
palette("""
clubnavy=102649 clubstripe=1b4896 clubpale=e7edf2 clubstrap=f9d239 clipgreen=c8dd33
clubsilver=cdd8dc scullmist=b9cfcb scullwake=87aba9
""")
ROW=GRP+'/四人双桨 · 训练剪影'
boat=Axis((-592.382,294.002),radians(-42.993))
CENTRES=[(i-1.5)*1.679-.132 for i in range(4)]
PATH='练习艇 · 同舟河'
def smooth(u):
    x=min(1.,max(.0,u))
    return x*x*(3.-2.*x)
def sequence(u):
    # Drive and recovery. A short squared entry and a rolled-out blade.
    u%=1.
    recovery=u>=.39
    v=(u-.39)/.61 if recovery else u/.39

    if recovery:
        seat=1.-smooth((v-.318)/.682)
        trunk=1.-smooth((v-.036)/.566)
        handle=1.-smooth((v+.025)*.983)
    else:
        seat=smooth(v*1.263)
        trunk=smooth((v-.231)*1.395)
        handle=smooth(v)
    lean=.329-.584*trunk
    hip=(.246-.532*seat,0,.253)
    ang=radians(52.-86.*handle)
    depth=.269 if not recovery else .269-.147*(smooth(v*8.82)-smooth((v-.882)*8.476))
    roll=1.311*(smooth(v*6.17)-smooth((v-.764)*6.16)) if recovery else 0.
    return hip,lean,ang,depth,roll
def gate(d):return np.array([.316,.803*d,.304+d*.027])
def frame(u,d):
    hip,lean,ang,dip,roll=sequence(u)
    heel=.0 if d>0 else .006
    stick=np.array([-sin(ang)*cos(dip),d*cos(ang)*cos(dip),-sin(dip)])
    pt=gate(d)
    grip=pt-(.847-heel)*stick
    # Counterpart hands sit just apart and the port handle rides higher.
    shoulder=np.array(hip)+np.array([.462*sin(lean),d*.176,.462*cos(lean)])
    ank=np.array([.564,d*.081,.056])
    return np.array(hip),lean,shoulder,ank,grip,stick,roll
def check():
    angles=[]
    for u in np.arange(0.,1.,1/384):
        hip,tilt,sh,a,h,st,r=frame(u,1)
        angles.append((np.linalg.norm(h-sh),np.linalg.norm(a-hip),h[2],(gate(1)+1.92*st)[2],hip[0]))
    v=np.array(angles)
    print('shoulder-grip, hip-ankle, hands, blade, seat',v.min(0),v.max(0))
    for u in np.arange(0,1.,.075):print(round(u,3),np.round(angles[round(u*384)],3))



def joint(sh,grip,d):
    # A two-link arm reaching the handle, elbow directed aft and outboard.
    v=grip-sh;length=np.linalg.norm(v);direction=v/length
    reach=.318;lower=.388
    bend=np.array([-.136,.74*d,-.663])
    bend-=direction*(bend@direction);bend/=np.linalg.norm(bend)
    mid=(length*length+reach**2-lower**2)/(2*length)
    return sh+direction*mid+bend*sqrt(max(.000001,reach**2-mid**2))
def section(b,p,q,profile,material):
    v=q-p;z=v/np.linalg.norm(v)
    y=np.cross([.0,1.,.0],z);y/=np.linalg.norm(y);x=np.cross(y,z)
    pts=[];fs=[];n=12
    for j,(f,r) in enumerate(profile):
        u=p+f*v
        for k in range(n):
            h=2*pi*k/n
            pts.append(tuple(u+r*cos(h)*x+r*sin(h)*y))
            if j:
                i=(j-1)*n+k;l=(j-1)*n+(k+1)%n
                fs.append((i,l,l+n,i+n))
    b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
    b.batch(pts,fs,material)
def limb(b,u,d,top,skin,leg,index):
    h,lean,sh,ank,g,stick,roll=frame(u,d)
    hip=h+np.array([-.013,d*.097,0])
    kn=np.array(knee(hip,ank))
    shoe(b,*ank,1.04,'humlogo','humblue',d,True)
    bone(b,hip,kn,[(.42,.073),(.619,.065),(.924,.055),(1.03,.046)],skin)
    bone(b,hip,kn,[(-.18,.057),(.0,.101,.094),(.278,.094,.084),(.681,.079,.063),(.724,.075,.067),(.76,.072,.062)],
         [leg,leg,leg,'clubstripe','humlogo'],14,.911,.041)
    bone(b,kn,ank,[(-.09,.04),(.004,.054),(.217,.061),(.411,.053),(.637,.039),(.896,.029),(1.075,.032)],skin,12)
    bone(b,kn,ank,[(.774,.039),(.829,.038),(1.032,.035)],['clubstripe','clubpale'],12)
    oval(b,kn,(.056,.049,.052),skin,10,5)
    elbow=joint(sh,g,d)
    oval(b,sh,(.069,.067,.071),skin,12,6)
    oval(b,elbow,(.047,.044,.043),skin,11,5)
    section(b,sh,elbow,[(-.062,.059),(.183,.071),(.42,.057),(.671,.052),(.998,.039)],skin)
    if index==2:section(b,sh,elbow,[(-.065,.076),(.103,.082),(.371,.071),(.49,.068)],'clubstripe')
    section(b,elbow,g,[(-.014,.039),(.19,.044),(.31,.047),(.61,.033),(.84,.026),(.91,.024)],skin)
    oval(b,g,(.044,.051,.039),skin,11,6)
    for k in range(4):
        p=g+stick*(k-1.5)*.018
        b.rod(p+[.032,0,.017],p+[.042,0,-.033],.011,skin,7,.008)
    # shaft and blade share a gate and roll together about the shaft
    pivot=gate(d)
    p=lambda f:pivot+f*stick
    b.rod(p(-.917),p(1.761),.021,'barcf',10,.015)
    b.rod(p(-.939),p(-.768),.022,'oargrip',10)
    b.rod(p(-.098),p(.079),.029,'clipgreen',12)
    b.rod(p(.076),p(.146),.028,'scullblue',10)
    n=np.cross(stick,np.array([0.,0.,1.]));n/=np.linalg.norm(n)
    hvec=np.cross(n,stick)*cos(roll)+n*sin(roll)*d
    normal=np.cross(stick,hvec);normal/=np.linalg.norm(normal)
    r=lambda k,x,pitch=0.:tuple(p(k)+hvec*x+normal*pitch)
    for j,(q,rgt,dw,dw2) in enumerate([(1.596,1.71,.021,.066),(1.71,1.93,.066,.079),(1.93,1.991,.079,.061)]):
        for sign in [-1,1]:
            b.face([r(q,.0,.014),r(rgt,.0,.012),r(rgt,dw2*sign),r(q,dw*sign)],'scullwhite' if j<2 else 'scullblue',True)
def person(index,u):
    b=Body('同舟河 · 桨手 '+str(index+1),ROW,{'参照':'B4 · 四人双桨的一般姿态，虚构的成年队员。','周期':'48 帧，驱动、回桨与转桨联动。'})
    b.index=(14,17,16,13)[index]
    top='clubpale';leg='clubnavy'
    skin=['humskin','humskin2','humskin3','humskin'][index]
    hip,lean,*_=sequence(u);b.lean=lean
    b.block(hip[:2],.279,.258,.064,.076,'barcf')
    oval(b,hip,(.128,.178,.127),leg,15,8)
    k=len(b.v)
    torso(b,(top,leg,'humlogo','humink',[0,2,0,4][index],skin,0,'sport'),'crew',u)
    for s in [-1,1]:
        loft(b,[(0,s*.174,.015,.059,.018),(0,s*.148,.141,.064,.016),(0,s*.184,.354,.047,.014),(.001,s*.17,.488,.051,.009)],'clubstripe',9)
    transform(b,k,hip,lean,0.)
    for d in [-1,1]:limb(b,u,d,top,skin,leg,index)
    return b
def rigged_person(index):
    n=24
    phase=.075+.004*sin(index*1.391)
    mesh=person(index,phase)
    ob=mesh.save((0,0,0))
    if not ob:return
    ob.shape_key_add(name='出桨')
    for i in range(1,n):
        key=ob.shape_key_add(name=('推进' if i<8 else '回桨' if i<21 else '入水')+' '+str(i).zfill(2))
        vertices=person(index,phase+i/n).v
        assert len(vertices)==len(ob.data.vertices)
        key.data.foreach_set('co',np.array(vertices,np.float32).ravel())
        for j,v in [(0,.0),(i-1,0.),(i,1.),(i+1,.0),(n,.0)]:
            key.value=v;key.keyframe_insert(data_path='value',frame=j*2+1)
    for c in ob.data.shape_keys.animation_data.action.fcurves:
        for k in c.keyframe_points:k.interpolation='LINEAR'
        c.modifiers.new('CYCLES')
    return ob
def water_trails(b):
    # Thin standing ripples with a diminishing cross section behind the shell.
    for s in [-1.,1.]:
        for j in range(5):
            points=[];fs=[]
            for k in range(41):
                u=k/40.;x=-5.86+15.25*u+j*.058
                y=s*(.114+u*1.129+(.088+.371*u)*j+.063*sin(u*9.376+j))
                h=(1.-u)*.037/(1.+.48*j)
                points.extend([(x,y+s*w*(1.+u),-.066+height*h)for w,height in [(-.05,0),(-.023,.54),(0.,1.),(.035,.24),(.076,0)]])
                if k:
                    for i in range(4):
                        f=(k-1)*5+i
                        fs.append((f,f+5,f+6,f+1) if s>0 else (f+1,f+6,f+5,f))
            b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
            b.batch(points,fs,'water')
        for i in range(34):
            x=4.39+i*.118
            factor=.92*(1.-i/35)**.524 if i>14 else .883
            oval(b,(x,s*(.132+.021*sin(i)+.026*(x-4.47)),-.069),(.079*factor,.026*factor,.017*factor),'scullmist',6,3)
def blade_wake(u):
    # Deposit three impulses per blade in the stationary river frame. In boat
    # coordinates those rings drift toward +X as the hull moves to the NW.
    b=Body('同舟河 · 桨叶涟漪',ROW,{'说明':'按桨位与艇速投放波环。可视化近似，不是流体求解。'})
    water=-.066
    for j,seat in enumerate(CENTRES):
        phase=(u+.075+.004*sin(j*1.391))%1.
        for d in [-1.,1.]:
            def tip(v):
                p=gate(d)+1.879*frame(v,d)[5]
                return seat+p[0],p[1],p[2]
            for k,when in enumerate([.016,.202,.382]):
                age=((phase-when)%1.)*2.
                x,y,z=tip(when);x+=age*2.72
                for m in [0,1]:
                    age0=age-.083*m
                    amplitude=smooth(age0/.105)*smooth((1.036+.2*(k!=1)-age0)/.913)
                    height=(.033-.014*m)*amplitude
                    radius=.102+max(age0,0.)*(.75+.091*cos(.108*j+k))
                    points=[];fs=[];n=23
                    for h in range(n):
                        theta=h*2*pi/n
                        mod=1+.053*sin(3*theta+j+1.453*k)+.046*cos(7*theta+1.91*d+j)
                        for w,rise in [(-.041,0.),(-.016,.606),(.0,1.),(.039,.0)]:
                            r=(radius+w)*mod
                            points.append((x+r*cos(theta)*1.136,y+r*sin(theta)*.808,water-.005+rise*height))
                        for ii in range(3):
                            p=4*h+ii;q=(p+4)%(4*n)
                            fs.append((p,p+1,q+1,q))
                    b.smooth.extend(range(len(b.f),len(b.f)+len(fs)))
                    b.batch(points,fs,'water')
            # Local splash envelope follows blade immersion.
            x,y,z=tip(phase)
            damp=smooth((water+.064-z)*8.6)
            for k in range(5):
                dx=(k-2)*.037
                h=.021+.016*sin(phase*8*pi+1.324*(k+j))*cos(phase*2*pi)
                oval(b,(x+dx,y+d*.022*sin(k+j),water-.077+.062*damp),(.031,.036,h),'scullmist',6,4)
    return b
def wave_keys(parent):
    ob=blade_wake(0.).save((0.,0.,0.))
    ob.parent=parent;ob.shape_key_add(name='基准水纹')
    for i in range(1,24):
        sk=ob.shape_key_add(name='波环 '+str(i).zfill(2))
        p=blade_wake(i/24).v
        assert len(p)==len(ob.data.vertices)
        sk.data.foreach_set('co',np.array(p,dtype=np.float32).ravel())
        for j,v in [(0,.0),(i-1,0.),(i,1.),(i+1,.0),(24,.0)]:
            sk.value=v;sk.keyframe_insert(data_path='value',frame=j*2+1)
    for c in ob.data.shape_keys.animation_data.action.fcurves:
        for k in c.keyframe_points:k.interpolation='LINEAR'
        c.modifiers.new('CYCLES')
def crew():
    b=Body(PATH,ROW,{'参照':'B4/06 · 训练情景推绘','方向':'沿河向西北，桨手面朝艇尾','速度':2.72})
    shell(b,12.86,.478,'scullwhite',CENTRES,.259)
    for x in CENTRES:
        b.block((x+.614,0.),.122,.323,.006,.044,'barcf')
        for d in [-1,1]:
            p=gate(d);p[0]+=x
            for offset in (-.314,.491):b.rod((x+offset,.2*d,.063),p,.022,'silver',9,.015)
            b.rod(p-[0,0,.057],p+[0,0,.034],.027,'clipgreen',9)
            b.cyl(p[:2],.041,p[2]-.028,.047,'clipgreen',8)
    water_trails(b)
    ob=b.save((0,0,0))
    if bpy:
        ob.location=boat(0.,0.,WATER+.066)
        ob.rotation_euler.z=boat.t
        wave_keys(ob)
        for i in range(4):
            child=rigged_person(i);child.parent=ob
            child.location=(CENTRES[i],0.,0.)
        for frame_ in (1,481):
            ob.location=boat(-2.72*(frame_-1)/24.,0.,WATER+.066)
            ob.keyframe_insert('location',frame=frame_)
        for f in ob.animation_data.action.fcurves:
            for k in f.keyframe_points:k.interpolation='LINEAR'
            f.modifiers.new('CYCLES')
        ob.location=boat(0.,0.,WATER+.066)
def views(cam):
    cam('278 同舟河 · 赛艇训练',boat(13.206,6.128,1.174),boat(1.121,.001,-.142),0,48.56)
    cam('279 四人双桨 · 入水',boat(6.889,3.291,.564),boat(1.09,-.346,-.151),0,40.216)
    cam('280 赛艇训练河道 · 西岸',boat(-6.615,-10.423,12.537),boat(-.7,-.619,-.097),0,34.984)
if __name__=='__main__':check()
