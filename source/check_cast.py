"""Read the two dominant circumferential frequencies on G1/30. No output images.
Use the same four corners as the reconstructed square, on the 1080 by 608 reference.
"""
from geo import *
import cv2,numpy as np,math

im=cv2.imdecode(np.fromfile(ROOT/'ref/photos/real_30.jpg',dtype='uint8'),0).astype(np.float32)
cp=np.float32([[281,123],[735,121],[923,503],[134,540]])
H=cv2.getPerspectiveTransform(np.float32([[-1,1],[1,1],[1,-1],[-1,-1]]),cp)
def loc(xy):
 xy=np.array(xy)
 v=(H@np.stack([xy[...,0],xy[...,1],np.ones(xy.shape[:-1])]).reshape(3,-1));return (v[:2]/v[2:3]).T.reshape(xy.shape)
def fx(xy):
 p=loc(xy).astype(np.float32)
 return cv2.remap(im,p[...,0].copy(),p[...,1].copy(),cv2.INTER_LINEAR)
a=np.arange(1800)*np.pi/900
rs=np.linspace(.002,1.,500)
xy=rs.reshape(-1,1,1)*np.stack([np.cos(a),np.sin(a)],axis=-1)
g=fx(xy);mag=abs(np.fft.rfft(g,axis=1))/len(a)

for r in [.76,.875]:
    h=mag[int(r*500)]
    k=40+np.argmax(h[40:100])
    print('Relative radius %.3f: peak k=%d, brightness amplitude=%.3f'% (r,k,h[k]))
