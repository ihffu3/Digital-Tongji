"""Bundle an offline guide from the campus register and the actual Blender cameras.
All spatial layers in this file are map derivatives © OpenStreetMap contributors (ODbL).
Run source/camera_data.py in Blender first when camera geometry changes.
"""
from catalog import REG,ROOT,RING_BASE
from day_angles import viewer_light
from atlas_places import SITE_IDS,PLACES,ROUTES,PRIMARY,ids
from atlas_search import search_index
from trip import SHOTS,FPS,TOTAL
from shapely.affinity import affine_transform,translate
from shapely import Polygon,unary_union
from kit import polygons
import csv,json,re,math
OUT=ROOT/'output'
ASSETS=OUT/'导览资源'
ASSETS.mkdir(parents=True,exist_ok=True)
def read(p):return json.loads(p.read_text(encoding='utf8'))
def qnum(x):return round(x,2)
REGISTER={r['id']:r for r in read(ROOT/'work/register.json')}
SHAPES={str(i):r['g']for i,r in REG.items()}
CAM={v['id']:v for v in read(ROOT/'work/camera_data.json')}
assert set(SITE_IDS)==set(REGISTER)==set(SHAPES)
assert sorted(CAM)==sorted(PRIMARY)==list(range(1,len(CAM)+1))
def project(cam,r):
    c=CAM[cam];sx=10000/c['ortho'];sy=-sx
    width=10000;h=round(width*round(3024*c['aspect'])/3024)
    x,y,z=r;d=[u-v for u,v in zip((x,y,z),c['eye'])]
    dot=lambda a,b:sum(u*v for u,v in zip(a,b))
    return [round(width/2+sx*dot(c['right'],d),2),round(h/2+sy*dot(c['up'],d),2)]
def outline(g,camera,H,z0=0.):
    near=project(camera,(0,0,z0))
    dx,dy=[round(b-a,2) for a,b in zip(near,project(camera,(0,0,H)))]
    c=CAM[camera];r=c['right'];v=c['up'];s=10000/c['ortho']
    flat=affine_transform(g.simplify(.116),[s*r[0],s*r[1],-s*v[0],-s*v[1],*near])
    if camera==2:body=flat
    else:
        # Convex quadrilaterals are swept along every exterior and courtyard edge.
        walls=[flat,translate(flat,dx,dy)]
        for p in polygons(flat):
            for ring in [p.exterior,*p.interiors]:
                for (x,y),(u,v)in zip(ring.coords,ring.coords[1:]):
                    w=Polygon([(x,y),(u,v),(u+dx,v+dy),(x+dx,y+dy)])
                    if w.is_valid and w.area>.0001:walls.append(w)
        body=unary_union(walls,grid_size=.01)
    def path(g):
        return ''.join('M'+' '.join(f'{x:.1f},{y:.1f}' for x,y in r.coords[:-1])+'Z' for p in polygons(g.simplify(.44))for r in[p.exterior,*p.interiors])
    return path(body)
def source_index():
    with (ROOT/'source/references.tsv').open(encoding='utf-8-sig',newline='')as fp:
        rows=list(csv.reader(fp,delimiter='\t'))[1:]
    assert all(len(v)==4 for v in rows)
    assert len({v[0]for v in rows})==len(rows)
    return {i:dict(name=t,note=u,url=url)for i,t,u,url in rows}
SOURCES=source_index()
def links(r):
    a=[]
    for id,prefix,n,stop in re.findall(r'((?:([A-Z]+)([0-9]+[a-z]?)(?:[–-][A-Z]*([0-9]+))?)|OSM)',r):
        keys=[prefix+n if prefix else id] if not stop or not n.isdigit() else [prefix+str(k)for k in range(int(n),int(stop)+1)]
        a.extend([k for k in keys if k in SOURCES])
    return list(dict.fromkeys(a))
def records():
    spots={}
    for k,item in PLACES.items():
        p=item.copy();p['id']=str(k)
        if isinstance(k,int):
            sid=SITE_IDS[k]
            r=REGISTER[sid]
            g=SHAPES[sid]
            H=r['height_m']
            # Interior courtyard centres are intentional. Tiny pieces use a point inside.
            C=g.centroid if g.geom_type=='Polygon' and g.area>300. else g.representative_point()
            p.update(reg=sid,name=r['name'],group=r['group'].split('  ')[-1],floor=r['floors'],
                     height=H,basis=r['basis'],remark=r['remarks'],sources=r['sources'],
                     xy=[qnum(C.x),qnum(C.y),H],area=round(g.area,1))
            z0=RING_BASE if sid=='7099861' else RING_BASE-.174 if sid in ('384792927','384792928','384792929','384792930')else 0.
            p['shape']={cam:outline(g,cam,H,z0)for cam in(1,2)}
        p['refs']=links(p.get('sources',''))
        p['at']={cam:project(cam,p['xy']) for cam in(1,2)}
        for i in p['views']+p['near']:assert i in CAM
        spots[str(k)]=p
    return spots
def manifest(result=None,*,viewer_files=None):
    if viewer_files is None:
        viewer_files=[ASSETS/n for n in ('model/core.js','model/manifest.js','space.js','space.css')]
    P=records()
    views={}
    for i,v in CAM.items():
        hi=OUT/('精选/%03d.jpg'%i)
        ref=str(PRIMARY[i])
        assert i in P[ref]['views'],(i,ref)
        views[str(i)]=dict(id=i,title=v['name'],site=ref,ratio=round(1/v['aspect'],5),
                           eye=[round(x,5)for x in v['eye']],direction=[round(x,6)for x in v['dir']],
                           target=[round(x,5)for x in v['target']],up=[round(x,6)for x in v['up']],
                           sun=viewer_light(i),focal=v['lens'] if v['ortho']==0 else 0,shift=v['shift'],near=v['near'],
                           ortho=qnum(v['ortho']),hi=hi.is_file()and hi.stat().st_size>20000)
        # Surface the same provenance in the 3D card and the photo viewer.
        if i in (48,559,560,561,562):views[str(i)]['note']='济忆广场据多期实景推绘'
        elif i in (39,241) or 553<=i<=555:views[str(i)]['note']='据主题邮局开业照片复原'
        elif 556<=i<=558:views[str(i)]['note']='店内进深和陈设推绘'
        elif 549<=i<=552:views[str(i)]['note']='据卫星图推绘屋面，立面与高度估算'
        elif i in (40,107,544):views[str(i)]['note']='启后门门洞据三组照片推绘'
        elif i in (46,545,546,547):views[str(i)]['note']='《山影》据两张实景与卫星图推绘'
        elif i==548:views[str(i)]['note']='大道侧望，转到 46 号看正面'
        elif i==537:views[str(i)]['note']='按学院横幅构图，院名石保留照片中的题字'
        elif i==538:views[str(i)]['note']='按印象同济照片取景，院名为拍摄时状态'
        elif 539<=i<=543:views[str(i)]['note']='济事楼西立面据公开照片推绘'
        elif 529<=i<=536:views[str(i)]['note']='X 媒体实验室筹建方案推绘'
        elif i==523:views[str(i)]['note']='按友园启动仪式照片取景'
        elif i==528:views[str(i)]['note']='屋面退距推测'
        elif i in (518,519):views[str(i)]['note']='岸线与水位推绘'
        elif i==433:views[str(i)]['note']='按迎新照片取景'
    layers={}
    for cam in (1,2):
        c=CAM[cam]
        layers[cam]=dict(h=round(10000*round(3024*c['aspect'])/3024),width=c['ortho'],
                         angle=round(math.degrees(math.atan2(c['right'][1],c['up'][1])),2),
                         order=sorted((k for k in P if 'reg' in P[k]),key=lambda k:P[k]['at'][cam][1]))
    tags=[dict(id=k,name=n,views=ids(kv))for k,n,kv in ROUTES]
    assert set(sum((k['views']for k in tags),[]))==set(CAM)
    clips=[dict(view=q.view,label=q.label,start=(q.first-1)/FPS,end=q.last/FPS)for q in SHOTS]
    film='嘉定校区漫游.mp4'
    panos=read(ASSETS/'panoramas.json')if (ASSETS/'panoramas.json').exists()else[]
    thumbs=all((ASSETS/'thumb'/f'{i:03d}.jpg').is_file() for i in CAM)
    d=dict(places=P,views=views,intents=search_index(P,views),thumbs=thumbs,layers=layers,routes=tags,sources=SOURCES,clips=clips,duration=TOTAL/FPS,
        film=film if (OUT/film).is_file() else '',panos=panos,web3d=all(p.is_file() for p in viewer_files))
    result=result or ASSETS/'campus.js'
    tmp=result.with_suffix('.js.next')
    tmp.write_text('window.CAMPUS='+json.dumps(d,separators=(',',':'),ensure_ascii=False)+';\n',encoding='utf8')
    tmp.replace(result)
    print(len(P),'places',len(views),'views',len(SOURCES),'sources',len(clips),'clips',sum(v['hi'] for v in views.values()),'large',round(result.stat().st_size/1024),'KiB')
    print('Without ref',[(k,p['name'])for k,p in P.items() if not p['refs']][:20])
    print('View box',[(c,[min(p['at'][c][j]for p in P.values()) for j in(0,1)],[max(p['at'][c][j]for p in P.values()) for j in(0,1)])for c in(1,2)])
if __name__=='__main__':manifest()
