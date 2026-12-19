"""Eastern return of the NW service court. No separate name or public function inferred."""
from kit import Axis,Polygon,angle,cos,sin,dist,lerp,HI

# Roof-centre line through the bend. Outer corners are partly screened by trees.
A=(-470.05,666.12)
B=(-454.23,677.88)
C=(-455.92,695.16)
half=3.31
t1=angle(A,B);t2=angle(B,C)
a=Axis(A,t1);c=Axis(C,t2)
m=Axis(B,(t1+t2)/2)
def bend(y):
    return m(0.,y/cos((t2-t1)/2))
def corners(w):
    return [a(0.,-w),bend(-w),c(0.,-w),c(0.,w),bend(w),a(0.,w)]

shape=Polygon(corners(half))

def attach(b):
    from yard_annex import _entry,_window,_drain
    base=.152;eave=3.619;top=4.712
    b.solid(shape.buffer(-.115,join_style=2),-.018,base+.018,'concrete')
    b.solid(shape.buffer(-.312,join_style=2),base,.388,'ydskirt')
    outline=shape.buffer(-.368,join_style=2)
    b.solid(outline,.525,eave-.648,'ydplaster')
    b.solid(shape.buffer(-.247,join_style=2),eave-.289,.162,'ydtrim')
    for j,p in enumerate(corners(half-.368)):
        q=corners(half-.368)[(j+1)%6]
        edge=Axis(p,angle(p,q))
        length=dist(p,q);count=round(length/3.47)
        for i in range(count):
            x=length*(i+.5)/count
            if j in (3,4) and i==1:_entry(b,edge,x,1.602,base,False)
            else:_window(b,edge,x,min(1.81,length/count-.69),1.018,1.49,False)
        if length>11:
            for x in (.484,length-.484):_drain(b,edge,x,eave)
    # The two ridge lines meet over the joint. Inner valley and outer hip
    # terminate at that common point without intersecting roof slabs.
    b.solid(shape,eave-.134,.134,'ydflashing')
    low=corners(half)
    peaks=[a(half,0.),B,c(-half,0.),c(-half,0.),B,a(half,0.)]
    for j,p in enumerate(low):
        k=(j+1)%6;q=low[k];u=peaks[j];v=peaks[k]
        face=[(*p,eave),(*q,eave),(*v,top)]
        if u!=v:face.append((*u,top))
        b.face(face,'ydred2' if j<3 else 'ydred')
        b.rod((*p,eave),(*u,top),.071,'ydhip' if j!=4 else 'ydrim',8)
        b.band(p,q,.099,eave-.126,.137,'ydhip')
        if HI:
            for row in range(1,10):
                f=row/10.;z=eave+(top-eave)*f+.004
                b.rod((*lerp(p,u,f),z),(*lerp(q,v,f),z),.014,'ydrim',4)
            if u!=v:
                n=max(2,round(dist(p,q)/1.053))
                for col in range(1,n):
                    f=col/n
                    b.rod((*lerp(p,q,f),eave+.008),(*lerp(u,v,f),top+.009),.013,'ydflashing',4)
    for end in (peaks[0],peaks[2]):
        b.rod((*B,top),(*end,top),.088,'ydhip',8)
