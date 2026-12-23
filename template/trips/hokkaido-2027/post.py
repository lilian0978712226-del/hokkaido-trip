"""北海道這趟專用：記帳搬到帳單偵探（/bill/）。make.py 建好網頁後呼叫 patch(h)。
必買清單：shop_list.js（資料、圖示）＋ shop_list.css。"""
import pathlib
D = pathlib.Path(__file__).resolve().parent
R = lambda n: (D/n).read_text(encoding='utf-8')
def rep(h, a, b):
    assert h.count(a) == 1, a[:60]
    return h.replace(a, b)
def patch(h):
    i = h.rindex('</style>\n</head>')
    h = h[:i] + R('ledger_move.css') + R('shop_list.css') + '</style>\n<style>#ledger{display:none!important}</style>\n</head>' + h[i+len('</style>\n</head>'):]
    h = rep(h, '<a href="#ledger">記帳</a>', '')
    s = h.index('<a href="#ledger"><span>'); e = h.index('</a>', s) + 4
    h = h[:s] + h[e:]
    s = h.index('<section class="section" id="ledger">'); e = h.index('</section>', s) + len('</section>')
    h = h[:s] + R('ledger_move.html') + h[e:]
    h = rep(h, "<button onclick=\"document.getElementById('ledger').scrollIntoView()\">💰 記帳</button>", '')
    h = rep(h, "['00'],['=','yk-eq'],['go','yk-go']", "['00'],['.'],['=','yk-eq']")
    i = h.rindex('</body></html>')
    h = h[:i] + R('ledger_move.js') + R('shop_list.js') + h[i:]
    return h
