"""Independent check on the alignment of the crossing above Central Avenue.
Orthorectify four hand-picked frame corners in the oblique photograph Y2. The axes
are along and transverse to the avenue. Do not interpret as cadastral data.
"""
from pathlib import Path
import cv2, numpy as np,json
src=Path(__file__).parent
# Pixel observations in a 1.75x display window with origin (970,218) on the 2000x1498 photograph.
observed=np.float32([(370,354),(532,317),(598,382),(439,420)])
roof=np.float32([(-22.5,-28.25),(-22.5,28.25),(22.5,28.25),(22.5,-28.25)])
homography=cv2.getPerspectiveTransform(observed,roof)
# Read the upper outside edges, not the apparent base hidden by the elevated links.
points={'B_south':(352,330),'B_north':(382,325),'C_north':(514,297),
        'F_south':(421,467),'F_link':(508,447),'F_mid':(604,424),'F_north':(654,412)}
# East is positive on the local transverse axis. Ends of adjacent wings relative to road centre.
wall={'B_south':-39.98,'B_north':-39.69,'C_north':-37.1,
      'F_south':39.44,'F_link':40.5,'F_mid':42.12,'F_north':42.86}
records=[]
for name,px in points.items():
    w=homography@np.array([*px,1])
    x,y=w[:2]/w[2]
    signed=wall[name]-x
    records.append(dict(corner=name,pixel=np.round(np.array(px)/1.75+[970,218],2).tolist(),elevated_offset_m=round(x,2),
                        expected_ground_offset_m=wall[name],difference_at_centre=round(signed,2),
                        difference_at_osm=round(signed+10.646,2)))
def rms(key):return round(np.sqrt(np.mean([p[key]**2 for p in records])),2)
if __name__=='__main__':
    doc=dict(photo='Y2 / yi_11.jpg',frame_px=(observed/1.75+[970,218]).round(2).tolist(),reference_frame=roof.tolist(),
        notes='同平面近似，教学楼檐口及连廊有高差。指标专用于两种定位假设的内部比较，不能换算为实地测量误差。',
        measurements=records,rms_centre_m=rms('difference_at_centre'),rms_osm_m=rms('difference_at_osm'))
    print(doc['rms_centre_m'],doc['rms_osm_m'])
    (src/'star.json').write_text(json.dumps(doc,ensure_ascii=False,indent=2),encoding='utf8')
