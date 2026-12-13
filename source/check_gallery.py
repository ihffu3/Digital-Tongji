"""File and exposure checks for model renders. This program does not write images."""
import sys,json,csv
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'tools/py'))
from PIL import Image,ImageStat
camera=json.loads((root/'work/camera_data.json').read_text(encoding='utf8'))
def inspect(folder,width,subset=False):
    dest=root/'output'/folder
    files=list(dest.glob('*.jpg'))
    print('In',folder,len(files))
    rows=[]
    failures=[]
    for r in camera:
        i=r['id']
        p=dest/f'{i:03d}.jpg'
        if not p.is_file():
            if not subset:failures.append((i,'missing'))
            continue
        w=3024 if width<2400 and i in (1,2) else width
        expected=(w,round(w*r['aspect']))
        with Image.open(p)as im:
            im.load()
            if im.size!=expected or im.mode!='RGB':failures.append((i,'dimensions',im.size,expected))
            v=np.asarray(im)[::7,::7]
            luma=v@np.array([.2126,.7152,.0722])
        low,mid,high=np.percentile(luma,[2,50,98])
        contrast=luma.std()
        dark=(luma<4).mean()
        hot=(luma>251).mean()
        if contrast<5 or low>244 or high<23:failures.append((i,'low range',low,mid,high))
        rows.append([i,r['name'],w,expected[1],p.stat().st_size,round(float(low),2),round(float(mid),2),round(float(high),2),round(float(contrast),2),round(float(dark),5),round(float(hot),5)])
    assert rows
    report=root/'work'/(folder+'_validation.csv')
    with report.open('w',encoding='utf-8-sig',newline='')as fh:
        out=csv.writer(fh)
        out.writerow(['编号','机位','宽','高','字节数','亮度P2','亮度中位数','亮度P98','标准差','过暗比例','过亮比例'])
        out.writerows(rows)
    print('Checked',len(rows),'| Size',sum(v[4]for v in rows)//1048576,'MiB | Issues',len(failures),failures[:7])
    for m in (6,8,9,10):
        print(m,[(q[0],q[m])for q in sorted(rows,key=lambda x:x[m],reverse=m>8)[:5]])
    assert not failures
if __name__=='__main__':
    inspect('图集',1920)
    if (root/'output/精选').is_dir():inspect('精选',4096,True)
