"""手繪插圖：改 art.py 後執行 python3 template/paint/render.py，會重畫到 template/assets/paint/"""
import sys,io,pathlib
HERE=pathlib.Path(__file__).resolve().parent;sys.path.insert(0,str(HERE));sys.dont_write_bytecode=True
import art
from playwright.sync_api import sync_playwright
from PIL import Image
OUT=HERE.parent/'assets'/'paint';OUT.mkdir(parents=True,exist_ok=True)
for f in OUT.glob('*.webp'):f.unlink()
BIG={'w-bearfish','i-enaga','i-maru'}
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(device_scale_factor=2)
    def shot(name,body,vb,w,h,q=74,kind='ic'):
        w,h=round(w),round(h);pg.set_viewport_size({'width':w,'height':h})
        pg.set_content(f'<style>body{{margin:0}}svg{{display:block}}</style>{art.svg(body,vb,w,h,kind)}')
        Image.open(io.BytesIO(pg.screenshot(omit_background=True))).save(OUT/f'{name}.webp',quality=q,method=6)
    for k,v in art.IC.items():
        n=150 if k in BIG else 96;shot(k,v,'-2 -2 104 104',n,n)
    K=2
    for t,n in(('d',False),('n',True)):
        shot('h-back-'+t,art.h_back(n),'0 0 360 270',360*K,270*K,86,'hero')
    for k,(v,f) in art.ACT.items():shot('h-'+k,f(),' '.join(map(str,v)),v[2]*K,v[3]*K,90,'hero')
    for k,(f,(w,h),kind) in art.BG.items():
        z=1.4 if kind=='hero' else 1;shot(k,f(),f'0 0 {w} {h}',w*z,h*z,84,kind)
    b.close()
print(sum(f.stat().st_size for f in OUT.glob('*.webp'))//1024,'KB',len(list(OUT.glob('*.webp'))))
