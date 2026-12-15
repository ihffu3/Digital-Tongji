"""West entrance and northern hall of Tongda, keyed to T4–T10 and S1/S11."""
from facade import *
from roofs import vent,rooftop_grid
from planted import td
from gardens import hedge

survey=json.loads((ROOT/'source/tongda_pose.json').read_bytes())
d=survey['plan']
v=Axis(td(-40.279,-1.694),td.t+atan2(-31.44,-19.752))
H=d['soffit'];crest=d['roof'];col=d['column'];th=d['pier']
left,right=d['left'],d['right']
depth=d['depth'];g0,g1=d['glassLeft'],d['glassRight']
side=d['offset'];nose=d['nose'];length=d['length']
end,slot,edge=d['end'],d['slot'],d['edge']
palette("""
tdash=888581 tdmarble=b7afa5 tdlintel=afa9a0 tdstone=d1c9bc tdjoint=777168
tdwood=675653 tdwood2=594c4a tdwood3=6d615c tdshadow=272d32 tdsill=adb0a9
tddark=26313b tdblue=355267 tdfin=465660 tdwell=182831 tdpane=416275
tdsky=7e9297 tdgray=74716b tdstrip=d9d8d1 tdbolt=514f4c tdslate=6a7173
tdmullion=454342 tdsheet=444954 tdspine=50565d
""")
def block(b,t,x,y,l,w,z,h,m):
    b.block(t(x,y),l,w,z,h,m,t.t)

def hollows():
    # A recess faces the inclined west edge, not the straight northern side.
    return v.r(2.108,4.642,28.013,16.238),v.r(7.811,18.946,16.79,13.824)

def stone(b,x0,x1,y,h,n,z=.157):
    width=x1-x0
    m=max(1,round((h-z)/.728))
    for j in range(m):
        for k in range(n):
            x=x0+(k+.5)*width/n
            zz=z+(h-z)*j/m
            block(b,v,x,y,width/n-.013,.106,zz,(h-z)/m-.014,'tdmarble' if (7*k+j*3)%9 else 'tdlintel')
            if j<9:
                for side0 in (-1,1):
                    u=x+side0*(width/n*.5-.103)
                    b.rod(v(u,y-.054,zz+.136),v(u,y-.06,zz+.136),.012,'tdbolt',7)

def canopy(hall,b,detail):
    e=H+d['band']
    block(b,v,(left+right)/2,.84,right-left,1.589,.137,H-.112,'tdjoint')
    block(b,v,col,1.147,th,2.242,.088,H-.073,'tdjoint')
    stone(detail,left,right,.056,H,2)
    stone(detail,col-th*.5,col+th*.5,.056,H,1)
    for i in range(23):
        for sign in (-1,1):
            block(detail,v,col+sign*th*.5,1.166,.044,2.236,.131+i*(H-.13)/23,(H-.13)/23-.016,'tdmarble')
    # Two inscriptions from T5 replace the low horizontal lettering in T6–7.
    def inscription(name,x,z,size):
        for j,ch in enumerate(name):
            text3('通达馆 · '+name,ch,v(x,-.044,z+((len(name)-1)/2-j)*size*1.272),v.t,size,'facsign',hall.group,.04)
    inscription('通达馆',col,4.731,.602)
    inscription('同济大学交通学院',(left+right)*.5,9.285,.96)
    # Beam grid over the open porch and a section of the upper-level link.
    soffit=v.poly((side,nose),(end,nose),(end,1.152),(16.423,1.152),(16.423,13.188),
                  (-7.346,13.188),(-4.13,7.587),(-1.532,2.572))
    b.solid(soffit,H+.422,.51,'tdlintel','tdmarble')
    b.solid(soffit.buffer(-1.06,join_style=2),e-.117,crest-e-.189,'tdwell','tar')
    for x in [1.281,4.866,8.521,12.176,15.872]:
        block(b,v,x,5.841,.304,13.664,H-.048,.566,'tdmarble')
    for y in [.758,4.392,8.426,12.344]:
        block(b,v,8.665,y,16.026,.289,H-.086,.542,'tdmarble')
    # Curtain wall above two unequal edges. The thin stone fascias deliberately
    # project beyond the vertical louvres, as on the two oblique photographs.
    p0=v(side,nose)
    q0=td(-18.611,.143)
    b.solid(Polygon([q0,p0,v(.611,7.211),v(-6.89,14.557)]),H+.382,.213,'tdlintel')
    for p,q,n in [(p0,v(length,nose),25),(q0,p0,18)]:
        c=Axis(p,angle(p,q));L=dist(p,q)
        block(b,c,L/2,.61,L+.023,1.221,H,d['band'],'tdstone')
        block(b,c,L/2,.634,L+.023,1.321,crest-.331,.333,'tdstone')
        block(b,c,L/2,.777,L,.174,e-.016,crest-e-.314,'tdblue')
        for j in range(n+1):
            x=L*j/n
            block(detail,c,x,.479,.066,.963,e,crest-e-.322,'tdfin')
            block(detail,c,x,.003,.079,.032,e,crest-e-.324,'tdash')
            block(detail,c,x,.596,.022,.024,H+.021,d['band']-.062,'tdjoint')
            if j%2==0:block(detail,c,x,-.008,.011,.02,H+.017,d['band']-.024,'tdjoint')
        for z,h in [(H+.347,.013),(e+.559,.067),(crest-1.143,.061)]:
            block(detail,c,L/2,(-.011 if z<e else .58),L,.044,z,h,'tdjoint' if z<e else 'tdmullion')
    block(b,v,side+.084,nose+.451,.218,.904,e,crest-e,'tdstone')
    # Stone return on right end, with open metal screen over a deep recess.
    block(b,v,(length+end)*.5,-.411,end-length,1.77,H-.017,crest-H+.024,'tdstone')
    block(b,v,(slot+edge)*.5,.497,edge-slot,1.026,.143,crest-.148,'tdjoint')
    stone(detail,slot,edge,-.042,crest,3)
    block(b,v,(end+slot)*.5,.244,slot-end,.314,.14,crest-.15,'tdshadow')
    for j in range(141):
        z=.216+j*.1551
        block(detail,v,(end+slot)*.5,-.041,slot-end,.259,z,.049,'tdwood2')
    for x in (end+.136,slot-.135):
        block(detail,v,x,-.044,.051,.077,.142,crest-.261,'tdwood')

def front_bays(base,top):
    """Existing T5 glazing levels extended onto the adjacent visible walls.

    T6 shows five horizontal divisions on the north red-brick wing. T10
    shows four pale spandrels under the projecting glazed gallery. These
    are facade cues, not surveyed floor slabs. The main roof stays fixed.
    """
    levels=[base]
    for j in range(5):
        z=d['rail']+j*d['pitch']
        if base<z<top:
            levels.append(z)
    levels.append(top)
    return [(z,upper-z) for z,upper in zip(levels,levels[1:])]


def panelwall(b,detail,x0,x1,y,count,tall=False):
    # Offset metal panels, pale spandrels and a few awning lights.
    m=(x1-x0)/count
    z0=1.202 if tall else .273
    bays=front_bays(z0,H)
    block(b,v,(x0+x1)*.5,y+.245,x1-x0,.284,z0,H-z0,'tdshadow')
    block(b,v,(x0+x1)*.5,y+.021,x1-x0,.164,.032,z0-.032,'tdmarble')
    for j in range(count):
        x=x0+(j+.45)*m
        for i,(z,pitch) in enumerate(bays):
            # The raised stone plinth is already present on the right.
            sill=.134 if tall and not i else .862
            block(b,v,x,y+.086,.837,.116,z,pitch,'tddark')
            block(b,v,x,y+.018,.859,.083,z,sill,'tdsill')
            block(detail,v,x,y-.013,.697,.054,z+sill+.079,pitch-sill-.225,'tdpane' if (j+i)%3 else 'tdsky')
            for k in [sill-.034,pitch-1.01]:
                block(detail,v,x,y-.043,.841,.07,z+k,.048,'tdmullion')
            if (i*3+j)%5 in (1,4) and pitch-sill>2.:
                low=max(sill+.095,pitch-2.531)
                pts=[v(x+off,y+delta,z+h)for off,delta,h in [
                    (-.337,-.413,low),(.337,-.413,low),(.337,-.092,pitch-1.027),(-.337,-.092,pitch-1.027)]]
                detail.face(pts,'facglass2')
                for r in range(4):detail.rod(pts[r-1],pts[r],.026,'tdmullion')
            lo=x0 if j==0 else x-(m-.431)
            if j==0:block(b,v,(lo+x-.414)/2,y-.089,x-.414-lo,.373,z,pitch-.022,'tdwood2')
            hi=x1 if j==count-1 else x+m-.419
            sw=(hi-x-.419)*.5
            for k in (0,1):
                block(b,v,x+.419+(k+.5)*sw,y-.068,sw-.021,.325,z,pitch-.019,('tdwood','tdwood2','tdwood3')[(i*5+j+k)%3])

def glasswall(hall,b,detail):
    w=g1-g0;x0=(g0+g1)/2
    rail=d['rail'];pitch=d['pitch']
    # A recessed copper-toned wall left of the glass, and a brick return to
    # the right. The camera at the corner can see both in the same frame.
    panelwall(b,detail,-6.522,3.829,depth,5)
    panelwall(b,detail,right,end-.23,0.,5,True)
    block(b,v,(end-.23+end)/2,.12,.26,.693,.151,crest-.169,'tdmarble')
    block(b,v,4.678,depth+.387,1.748,1.018,.198,H,'tdmarble')
    hall.redwall(v(g1,depth+.012),v(g1,.896),top=H,observed=True)
    block(b,v,x0,depth+.448,w,.421,rail,H-rail+.567,'tdwell')
    for i in range(10):
        x=g0+(i+.5)*w/10.
        for j in range(4):
            z=rail+j*pitch
            for k,(h0,h1) in enumerate([(0.,.936),(.936,2.715),(2.715,pitch)]):
                if z+h0>=H:continue
                h1=min(h1,H-z+.133)
                shade=('facglass','facglass7','tdpane','tdpane','facglass3')[(j*13+i*7+k)%5]
                if k==2:shade='facglass4'
                block(b,v,x,depth+.021,.1*w-.024,.046,z+h0,h1-h0,shade)
                block(detail,v,x,depth-.019,.1*w+.004,.119,z+h0-.015,.052,'tddark')
        if i==0 or i==9:
            block(b,v,x,depth,.1*w,.098,.214,rail-.211,'libinnerglass')
    for j in range(11):
        block(detail,v,g0+j*w/10,depth-.049,.061,.176,rail-.024,H-rail+.174,'tdshadow')
    block(b,v,x0,depth-.034,w-.033,.242,2.688,.246,'tdmullion')
    block(b,v,x0,depth+.131,w,.095,2.895,1.23,'tdshadow')
    # Hinged paired doors and a discrete illuminated strip.
    hall.lampdoor(Axis(v(x0,depth),v.t),8)
    block(b,v,x0,depth-.191,8.539,.261,2.891,.993,'tddark')
    text3('通达馆 · 门厅','同 济 大 学　交 通 学 院',v(x0,depth-.347,3.361),v.t,.429,'facled',hall.group,.01)
    block(detail,v,4.631,depth-.245,.591,.074,5.335,.244,'tdshadow')
    for i in range(4):
        block(detail,v,4.494+i*.077,depth-.301,.036,.041,5.417,.092,'tdstrip')

def entry_space(hall,b,detail):
    # Public lobby behind the glazed entrance. Layout is illustrative.
    t=v;z=.298
    block(b,t,7.851,19.035,16.733,12.96,.231,.067,'facfloor2')
    block(b,t,7.85,19.073,16.729,12.637,4.286,.242,'facwhite')
    block(b,t,7.862,25.441,16.792,.298,z,4.097,'facwhite')
    block(b,t,15.983,19.007,.291,12.876,z,4.018,'facwhite')
    block(b,t,-.288,17.039,.288,8.912,z,4.114,'facwhite')
    block(b,t,7.846,19.412,16.67,12.164,4.528,16.983,'facgray')
    text3('通达馆 · 门厅内','交 通 学 院',t(9.334,25.011,2.114),t.t,.498,'facsign',hall.group,.024)
    block(detail,t,9.451,25.237,10.683,.141,z,3.914,'facwood')
    block(detail,t,9.312,25.132,7.162,.099,1.39,1.687,'tdblue')
    for i in range(21):
        x=3.025+i*.662
        block(detail,t,x,25.139,.033,.159,z,3.866,'faclid')
    block(detail,t,9.26,22.612,4.167,1.017,z,1.033,'tdwood')
    block(detail,t,9.261,22.614,4.305,1.131,1.298,.116,'tdstone')
    for x in [7.982,10.631]:
        block(detail,t,x,22.616,.037,.117,1.412,.391,'tdgray')
        block(detail,t,x,22.674,.638,.08,1.574,.364,'tdshadow')
    for k in range(7):
        block(detail,t,.971+2.284*k,19.151,.773,10.676,4.202,.107,'facled')
    old=hall.a;hall.a=t
    hall.lamp(8.451,19.611,4.051,11.578,6.273,438)
    hall.a=old
    base=v.poly((-6.637,13.098),(-6.637,11.714),(.387,.269),(16.144,.269),(16.144,12.978))
    b.solid(base,.034,.261,'facgranite','facfloor')
    for i in range(2):
        b.band(v(-6.612-.32*i,11.78-.167*i),v(.297-.32*i,.212-.165*i),.416,.025,.182-.081*i,'facstone2',.21)
    for i in range(7):
        y=.576+i*1.861
        block(detail,v,16.082,y,.053,.077,.298,3.75,'tdjoint')
    for j in range(3):
        block(b,v,8.575,.21-j*.372,17.258,.378,.046,.249-.087*j,'facstone2')
    for j in range(9):
        for k in range(9):
            x=1.536+1.643*j;y=1.03+1.238*k
            block(detail,v,x,y,1.639,1.235,.294,.014,'facfloor2' if (j+3*k)%5 else 'facstone2')
    for i in range(3):
        y=-3.213-4.761*i
        for x in (2.385,9.235):
            block(detail,v,x,y,.111,4.753,.093,.012,'line')
        block(detail,v,5.81,y-2.356,6.962,.112,.097,.013,'line')
    plaza=v.poly((-11.,6.327),(1.171,1.02),(16.814,1.373),(16.779,-11.2),
                 (10.01,-23.657),(-6.188,-24.8),(-15.18,-5.241))
    b.solid(plaza,.033,.06,'facfloor2','apron')

def entry(hall):
    b=hall.b
    detail=Body('通达馆 · 转角横廊与开窗',hall.group,{'对照':'T5–10。主楼地上六层，门廊下五排窗，标高按门厅分格推绘。灯光与内廊为示意。'})
    canopy(hall,b,detail)
    glasswall(hall,b,detail)
    entry_space(hall,b,detail)
    block(b,td,-23.412,-3.171,9.492,2.194,.167,H,'tdmarble')
    hall.redwall(td(-18.646,-2.151),td(-28.234,-2.048),top=H,observed=True)
    for p,q in [((-65,13),(-40.778,-.4)),((-35.489,-1.),(-5.541,3.229))]:
        b.band(td(*p),td(*q),5.163,.028,.103,'paving')
    b.solid(td.poly((-63.577,-33.098),(-65.835,-23.412),(-58.027,4.311),(-35.672,6.351),(-22.229,1.777),(-22.183,-2.772),(-43.053,-2.144)),.008,.083,'apron')
    hall.sign(-10.219,-69.776,.14,4.262,1.993,'交 通 学 院','COLLEGE OF TRANSPORTATION',-.412)
    for k in (0,2):
        xx=-17.114+6.087*k
        hedge([td(xx,-67.921),td(xx+5.184,-70.642)],1.479,.451,'holly',.018)
    detail.save()

def transport_views(cam):
    from mathutils import Matrix,Vector
    for n,tag,dist in [(433,'西侧转角',28.651),(434,'端墙与遮阳板',22.712),(435,'门柱与题字',35.144)]:
        data=survey['views'][str(n)]
        eye=Vector(data['eye'])
        rot=Matrix(data['rotation'])
        obj=cam(str(n)+' 通达馆 · '+tag,eye,eye+rot@Vector((0.,0.,-dist)),0,data['lens'])
        if obj:
            obj.rotation_euler=rot.to_euler()
            obj.data.clip_start=.057
            obj.data.shift_x,obj.data.shift_y=data['shift']
            obj['对照']=data['source']
    cam('436 通达馆 · 北楼与连桥',td(61.087,13.286,85.261),td(-5.741,23.272,10.324),0,25.84)

def northern_hall(hall):
    """D6 lists a 14 m annex. The identification with the north roof is inferred.

    The smaller footprint 263927460 between the two southern wings is retained
    as a separate connector. Its use is not confirmed by the campus notices.
    """
    b=hall.b;a=td
    lab=a.poly((-40.216,9.615),(-40.216,65.814),(-20.03,65.814),(-20.03,58.577),
               (1.949,58.577),(1.949,72.541),(32.212,72.541),(32.212,9.615))
    h=13.104
    shell(b,lab,.132,h-.48,2,'facgranite','research',4.393,14761)
    cap(b,lab,h,.388,.268,'facstone','tar')
    rooftop_grid(b,lab,h+.002,a.t,4.355)
    # Running seam on the dark eastern bay. The wall on this side is divided
    # into two levels by deep spandrels and articulated by pale fins.
    block(b,a,17.533,41.337,27.46,61.913,h+.004,.721,'tdgray')
    for j in range(28):
        block(b,a,17.522,11.042+2.188*j,27.381,2.163,13.829,.171,'tdsheet')
    for x in (3.802,31.241):
        block(b,a,x,41.172,.083,61.614,13.507,.494,'tdspine')
    for j in range(14):
        y=10.152+j*4.751
        block(b,a,32.449,y,.409,.412,.172,13.493,'tdstone')
        if j%3==0:
            b.cyl(a(32.757,y),.091,.347,12.983,'tdash',10)
            for k in range(8):b.cyl(a(32.757,y),.118,.662+k*1.703,.072,'tdbolt',10)
        if j==13:continue
        for zz in [5.573,11.862]:
            block(b,a,32.681,y+2.378,.833,4.42,zz,.122,'tdash')
            for dy in (.617,2.373,4.112):
                b.rod(a(32.378,y+dy,zz-.566),a(32.906,y+dy,zz),.041,'tdgray',7)
    for z in [6.001,12.441]:
        block(b,a,32.384,41.037,.397,62.621,z,.437,'tdmarble')
    # Two bright roof monitors and the plenum between them, S1 and S11.
    for x in [-16.177,-6.551]:
        block(b,a,x,36.795,7.038,18.972,h+.029,.321,'tdash')
        for sign in [-1,1]:
            def loc(xx,y,z):return a(x+sign*xx,36.795+y,h+z)
            for k in range(12):
                y0=-9.315+k*1.5525;y1=y0+1.553
                pts=[loc(.014,y0,.871),loc(3.34,y0,.378),loc(3.34,y1,.378),loc(.014,y1,.871)]
                b.face(pts if sign>0 else pts[::-1],'facglass5')
                b.rod(loc(0.,y0,.884),loc(3.353,y0,.401),.039,'tdstrip',8)
            for j in range(4):
                xx=j*1.114
                b.rod(loc(xx,-9.372,.886-.146*xx),loc(xx,9.372,.886-.146*xx),.049,'tdstrip',8)
            for y in [-9.312,9.312]:
                b.face([loc(0,y,.88),loc(3.353,y,.351),loc(0.,y,.351)],'tdash')
                b.rod(loc(0.,y,.88),loc(3.353,y,.391),.041,'tdstrip',8)
    for j in range(5):vent(b,a(-17.298+j*4.265,50.314),a.t,h+.049,3.42,1.785)
    for j in range(6):vent(b,a(-.982,29.766+j*3.198),a.t+pi/2,h+.053,2.475,1.473)
    if not HI:return
    for j in range(42):
        x=4.306+j*.646
        block(b,a,x,41.164,.035,61.272,13.992,.023,'tdspine')
    for y in (24.961,48.102):
        for j in range(2):
            yy=y+j*.312
            b.rod(a(-20.648,yy,h+.391),a(1.628,yy,h+.391),.078,'tdash',12)
    for j in range(2):
        x=1.313+.318*j
        b.rod(a(x,24.93,h+.387),a(x,52.7,h+.387),.084,'tdash',12)
    for k in range(12):
        block(b,a,1.492,25.118+2.389*k,1.18,.202,h+.028,.301,'facgranite')
    for x in (-2.445,-20.708):balustrade(b,a(x,24.419),a(x,47.18),h+.03,.846,'tdash',2.37)
