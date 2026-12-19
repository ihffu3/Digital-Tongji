"""Teaching cluster, lab halls, sports hall, communities and support buildings."""
from facade import *
from roofs import rooftop_grid,teaching_roof,abc_end,west_end,louvres,vent
from housing import dorm_roof, building_entry,air_conditioner,rooftop_panel,AC_POINTS
from teaching import teach,teaching_links
from media_house import weixin
def faculties(i):
    if i in (1459780531,1459780532):
        from engineering import practice,mdr
        return practice() if i==1459780531 else mdr()
    from schools import colleges
    return colleges(i)

def labs(i):
    from institutes import laboratories
    laboratories(i)

def towers(i):
    from pengyuan import tower
    tower(i)

def pitched(b,g,z,t,col='tile',rise=2.5):
    # Restrict the sloped roof to the registered irregular dormitory outline.
    c,l,w,theta=extent(g)
    ax=Axis(c,t)
    g=g.buffer(.36,join_style=2)
    for si in (-1,1):
        p=g.intersection(ax.r(0,si*(w+4)*.5,l+10,w+4))
        def height(v):
            dy=(v[1]-c[1])*ax.u-(v[0]-c[0])*ax.v
            return z+max(.12,rise*(1-abs(dy)/(w*.52+.45)))
        for gg in polygons(p):
            for q in shp.constrained_delaunay_triangles(gg).geoms:
                b.face([(*v,height(v)) for v in orient(q).exterior.coords[:-1]],col)
        for v,u in edges(p,.3):
            if height(v)>z+rise-.02 and height(u)>z+rise-.02:
                b.band(u,v,.23,z+rise-.05,.23,'oldbrick')
                continue
            b.face([(*v,z-.1),(*u,z-.1),(*u,height(u)),(*v,height(v))],'limestone')
            b.rod((*v,height(v)),(*u,height(u)),.119,'slate',5)
        if HI:
            for j in range(-int(l*.5)+2,int(l*.5),4):
                line=LineString([ax(j,si*.25),ax(j,si*w)]).intersection(p)
                for e in lines(line):
                    u,v=e.coords[0],e.coords[-1]
                    b.rod((*u,height(u)+.02),(*v,height(v)+.02),.042,'umber',5)
def residence(i):
    if i in (697909731,697909733,697909732,697909730,697909729):
        from oldpeng import oldpeng
        return oldpeng(i)
    if '友园' in REG[i]['name']:
        from youyuan import dormitory
        return dormitory(i)
    r=REG[i];n=r['levels'];h=r['h'];b=body(i)
    g=r['g'].simplify(.6);c,l,w,t=extent(g)
    you='友园' in r['name'];num=int(re.search(r'\d+',r['name'])[0])
    brick=not you
    col='brick' if brick else 'ivory' if num in [1,2,3,8,10,12,13,15,16,17,18] else 'chalk'
    shell(b,g,.11,h-.42,n,col,'peng' if brick else 'dorm',3.68,i)
    cap(b,g,h,.33,.27,'stone' if brick else 'cement','tar' if not you or num not in (4,5,6) else 'concrete',False)
    dorm_roof(b,i,g,c,l,w,t,num,h,you)
    building_entry(b,g,h,i,num)
    b.save()
from athletics import gym
def other(i):
    b=body(i);r=REG[i];g=r['g'].simplify(.25)
    h=r['h'];n=r['levels'];c,l,w,t=extent(g);a=Axis(c,t)
    if i in ('X10','X11','X12','X15'):
        from yard_annex import build
        return build(b,i)
    if i==1456414426:
        from mailhall import mail
        return mail()
    if i in ('X17','X18','X34','X44','X45','X46','X47'):
        from lakeside import construction
        return construction(i)
    if i in ('X41','X03'):
        from rowing import shed
        return shed(i)
    if i=='X21':
        from pengyuan import annex
        return annex()
    if i=='X20':
        from media_house import landing
        return landing()
    if i in (1456440748,1456440749,1456440747,1456440746):
        from history_houses import house
        return house(i)
    elif i in ('X04','X05','X06','X24','X25','X26','X27','X28','X29','X42','X43'):
        from orchard import gardenhouse
        return gardenhouse(i)
    elif i in ('X36','X37'):
        b.block(c,l,w,.098,.26,'plinth',t)
        for k in np.linspace(-l/2+.2,l/2-.2,round(l/5)):
            for s in (-1,1):b.block(a(k,s*(w/2-.24)),.22,.22,.355,h-.35,'metal',t)
        gable(b,c,l,w,t,h-.42,.735,'chalk','metal')
    elif i=='X22':
        if HI:
            from cafe_annex import wing
            wing(b,g,h)
        else:west_end(b,g,h,c,l,w,t)
    elif i in ('X01','X02','X23'):
        from clinic import infirmary
        return infirmary(i)
    else:
        wall='stone' if n>1 else 'cement'
        ty='band' if n>1 else 'shed' if g.area>300 else 'clinic'
        shell(b,g,.1,h-.47,n,wall,ty,3.48,str(i))
        cap(b,g,h,.39,.29,'silver','roof' if i!='X13' else 'chalk')
        if g.area>320:rooftop(b,g,h,str(i))
    b.save()
def buildings():
    done={628240638,263913988,263925946,263926505,135405204,263926504,135405205,7099861,384792927,384792928,384792929,384792930,1456310339}
    for i,r in REG.items():
        if i in done:continue
        if i==263927461:weixin()
        elif i==1456432428:gym()
        elif i in (266167562,263922904,263922903,266160342,266169310,368398620,263922908,263922907):teach(i)
        elif i in (263927458,266205932,384612822,384612823,384612824,1459780531,1459780532):faculties(i)
        elif i in (266345018,266345019,303455672,266170483,303454714):labs(i)
        elif i in (1540669968,1540669969,1540669970):towers(i)
        elif i in (266233207,266233212,266233208,266233209,1560972528,263927455):
            from market import canteen
            canteen(i)
        elif i in ('X38','X39','X40'):
            from community import kiosk
            kiosk(i)
        elif i in YU_COURTS or i in YU_LINKS:
            from youth import service
            service(i)
        elif re.match(r'^[友朋]园[0-9]',r['name']):residence(i)
        else:other(i)
    teaching_links()
    if HI:air_conditioner()
if __name__=='__main__':
    buildings()
    print(stats)
