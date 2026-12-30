"""建置最後一步：把線條圖示換成 assets/paint 的手繪圖。"""
import re,base64,pathlib
P=pathlib.Path(__file__).resolve().parent.parent/'assets'/'paint'
uri=lambda n:'data:image/webp;base64,'+base64.b64encode((P/f'{n}.webp').read_bytes()).decode()
def apply(h):
    h=re.sub(r'@@([a-z-]+)@@',lambda m:uri(m.group(1)),h)
    names={f.stem for f in P.glob('*.webp') if not f.stem.startswith(('h-','b-'))};done=set()
    def rep(m):
        n=m.group(2)
        if n not in names:return m.group(0)
        done.add(n);x,y,w,k=re.search(r'viewBox="([^"]+)"',m.group(1)).group(1).split()
        return f'{m.group(1)}<image href="{uri(n)}" x="{x}" y="{y}" width="{w}" height="{k}"/></symbol>'
    head,script=h.split('<header',1)
    head=re.sub(r'(<symbol[^>]*id="([a-z-]+)"[^>]*>).*?</symbol>',rep,head,flags=re.S)
    more=''.join(f'<symbol id="{n}" viewBox="0 0 100 100"><image href="{uri(n)}" width="100" height="100"/></symbol>' for n in sorted(names-done))
    i=head.rindex('</defs>');head=head[:i]+more+head[i:]
    css='<style>html body .itinerary-primary h2:before{background-image:url(%s)!important;background-repeat:no-repeat!important;background-position:center!important}</style>'%uri('i-train')
    U='.departure-countdown-units>div:nth-of-type(%d){background-image:url(%s)!important}'
    css=css.replace('</style>',''.join('html body '+U%(i,uri(f'b-t{i}')) for i in (1,2,3,4))+'html body .departure-countdown{background-image:url(%s)!important}html body .hero .hero-dates span{background-image:url(%s)!important}</style>'%(uri('b-card'),uri('b-chip')))
    return head.replace('</head>',css+'</head>',1)+'<header'+script
