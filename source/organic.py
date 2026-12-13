"""Smooth unions for the bird and figure meshes, in metres.
We blend analytic ellipsoid fields then create one vertex per crossed cell.
A quad follows each grid edge crossing zero. Wind out of the negative region.
"""
import numpy as np
def skin(b,lumps,pitch,material):
    loci=np.array([l[:3] for l in lumps])
    radii=np.array([l[3:6] for l in lumps])
    origin=np.min(loci-radii,axis=0)-pitch*4
    shape=np.ceil((np.max(loci+radii,axis=0)-origin)/pitch).astype(int)+5
    field=np.ones(shape,dtype=np.float32)*2
    for l,c,r in zip(lumps,loci,radii):
        k=l[6]
        extent=r*(1+k/min(r))+pitch*2
        lo=np.maximum(np.floor((c-extent-origin)/pitch).astype(int),0)
        hi=np.minimum(np.ceil((c+extent-origin)/pitch).astype(int),shape)
        i=tuple(slice(m,n) for m,n in zip(lo,hi))
        x,y,z=[((np.arange(m,n)*pitch+o-t)/w).astype(np.float32)**2
            for m,n,o,t,w in zip(lo,hi,origin,c,r)]
        new=(np.sqrt(x[:,None,None]+y[None,:,None]+z[None,None,:])-1.)*min(r)
        v=field[i]
        h=np.maximum(k-np.abs(new-v),0.)
        v[:]=np.minimum(new,v)-h*h*(.25/k)
    return field_mesh(b,field,origin,pitch,material)

def field_mesh(b,field,origin,pitch,material):
    """Surface nets for a bounded negative-inside scalar field."""
    shape=field.shape
    assert all(np.all(field.take([0,n-1],axis=k)>0) for k,n in enumerate(shape))
    count=np.zeros(shape,dtype=np.int32)
    pos=np.zeros((*shape,3),dtype=np.float32)
    axes=np.eye(3,dtype=int)
    faces=[]
    for ax in range(3):
        d,u,v=axes[ax],axes[(ax+1)%3],axes[(ax+2)%3]
        a=field.take(np.arange(shape[ax]-1),axis=ax)
        end=field.take(np.arange(1,shape[ax]),axis=ax)
        e=np.transpose(np.where((a<0)!=(end<0)))
        here=a[tuple(e.T)]
        f=here/(here-end[tuple(e.T)])
        points=e+d[None,:]*f[:,None]
        side=np.stack((e,e-u,e-u-v,e-v),axis=1)
        for j in range(4):
            cell=tuple(side[:,j,:].T)
            count[cell]+=1
            pos[cell]+=points
        side[here>=0]=side[here>=0,::-1]
        faces.append(side)
    used=count>0
    verts=origin+(pos[used]/count[used][:,None])*pitch
    ids=np.full(shape,-1,dtype=int);ids[used]=np.arange(len(verts))
    quads=ids[tuple(np.concatenate(faces,axis=0).transpose(2,0,1))]
    assert quads.min()>=0
    b.smooth.extend(range(len(b.f),len(b.f)+len(quads)))
    b.batch(verts.tolist(),quads.tolist(),material)
