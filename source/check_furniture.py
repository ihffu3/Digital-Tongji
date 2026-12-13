"""Geometric sanity test for the library. The Python version needs no Blender installation.
Tests horizontal clearances using metric furniture proxies and vertical interval overlap.
"""
from reading import *
def main():
    entries=collections.defaultdict(lambda:collections.defaultdict(list))
    pos=[];span=[];typ=[];shapes=[]
    for n in range(1,15):
        Study(n,entries).build()
    for tag,items in entries.items():
        for kind,seq in items.items():
            if kind=='终端':continue
            length,width,h={'长桌':(2.51,1.45,1.466),'席位':(.447,.462,.829)}.get(kind,(1.076,.624,2.26))
            for pt,t,sz in seq:
                shapes.append(rect(pt[:2],length,width,t))
                pos.append([round(float(v),3) for v in pt])
                span.append((pt[2],pt[2]+h));typ.append(kind)
    for x in [-20.843,-10.465,10.465,20.843]:
        for y in [-20.789,-10.453,10.453,20.789]:
            shapes.append(circ(A(x,y),.447))
            span.append((Z0,level(14) if x>0 and y<0 else 64.7))
            pos.append(A(x,y,Z0));typ.append('主柱')
    tree=shp.STRtree(shapes)
    overlaps=[]
    for i,k in tree.query(shapes,predicate='intersects').T:
        if i>=k or min(span[i][1],span[k][1])<max(span[i][0],span[k][0]):continue
        area=shapes[i].intersection(shapes[k]).area
        if area>.008:overlaps.append([typ[i],pos[i],typ[k],pos[k],round(area,4)])
    report={'适用范围':'检查地上室内模型桌、椅、书架、圆柱几何包络。仅筛选竖向区间相交并且投影重叠超过 0.008 平方米的组合。非实测。','数量':dict(collections.Counter(typ)),'重叠数':len(overlaps),'位置':overlaps,'电子阅览区电脑':len(entries[names[7]]['终端'])}
    print(str(report)[:328])
    (ROOT/'work/reading_check.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
if __name__=='__main__':main()
