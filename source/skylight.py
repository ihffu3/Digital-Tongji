"""Pack the two upper light hemispheres for the offline WebGL renderer."""
import base64,gzip
from pathlib import Path
import bpy
import numpy as np

SOURCES=('kloofendal_38d_partly_cloudy_puresky','wasteland_clouds_puresky')

def radiance(root,key,div):
    # Blender reads Radiance in scene-linear Rec.709, starting at the lower
    # left. The shader uses y=0 for the horizon and y=1 for the zenith.
    path=Path(root)/'ref'/'cc0'/(key+'_4k.hdr')
    source=bpy.data.images.load(str(path),check_existing=False)
    try:
        w,h=source.size
        assert (w,h,source.channels)==(4096,2048,4)
        buf=np.empty(w*h*4,np.float32)
        source.pixels.foreach_get(buf)
    finally:
        bpy.data.images.remove(source)
    rgb=buf.reshape(h,w,4)[h//2:,:,:3]
    if div>1:rgb=rgb.reshape(h//2//div,div,w//div,div,3).mean(axis=(1,3))
    # A logarithmic encoding keeps low light and cloud detail in the
    # same 8-bit texture. The light disk is evaluated analytically.
    q=np.log2(1+np.clip(rgb,0,7.875)*8)*(255/6)
    values=np.rint(q).astype('u1').transpose(2,0,1).copy()
    values[:,:,1:]-=values[:,:,:-1]
    return values.tobytes()

def export(root,out,div=2):
    streams=[]
    for key in SOURCES:
        stream=gzip.compress(radiance(root,key,div),compresslevel=6,mtime=0)
        streams.append(base64.b64encode(stream).decode('ascii'))
    src='/* Poly Haven · CC0 */\nwindow.JD_SKIES('+str(4096//div)+',["'+'","'.join(streams)+'"]);\n'
    path=Path(out)/'sky.js'
    path.write_bytes(src.encode('utf8'))
    print('Sky',4096//div,len(src))
