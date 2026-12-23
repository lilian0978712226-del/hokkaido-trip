<script>
/* 必買清單：資料在這裡改。d＝對應第幾天（0 起算，-1＝不分天） */
(function(){
const G=[
 [
  "2/12 小樽",
  "",
  [
   {
    "id": "miel",
    "n": "LeTAO 蜂蜜瑪德蓮",
    "j": "ロン ドゥミエル",
    "y": 1080,
    "q": "3 個",
    "w": "LeTAO 小樽本店，蒸汽鐘旁邊",
    "m": "小樽洋菓子舗ルタオ 本店",
    "t": "只有這間有，每天限量。先來買，再去看蒸汽鐘"
   }
  ],
  2
 ],
 [
  "2/13 狸小路",
  "都先去唐吉訶德找，24 小時開。藥妝要退稅，布丁會先吃掉，所以分開結帳",
  [
   {
    "id": "tsume",
    "n": "小林 指緣硬皮軟膏",
    "j": "チュメキュア",
    "y": 1100,
    "q": "5g",
    "w": "唐吉訶德，沒有就去松本清",
    "m": "ドン・キホーテ 狸小路本店",
    "t": "這是藥品，照說明書用，別碰到眼睛。每人帶回台灣最多 12 條"
   },
   {
    "id": "drop",
    "n": "小林 一滴消臭元",
    "j": "1滴消臭元",
    "y": 349,
    "q": "20ml",
    "w": "唐吉訶德，藥妝店都有",
    "m": "ドン・キホーテ 狸小路本店",
    "t": "粉紅是玫瑰香。液體放託運"
   },
   {
    "id": "foot",
    "n": "Nature Conc 足部去角質",
    "j": "ネイチャーコンク 薬用 フットケアローション",
    "y": 968,
    "q": "40ml",
    "w": "唐吉訶德，沒有就去松本清",
    "m": "ドン・キホーテ 狸小路本店",
    "t": "唐吉訶德還有限定的桃子香"
   },
   {
    "id": "cplip",
    "n": "Cp-Lip 護唇精華",
    "j": "CPリップ リップエッセンス",
    "y": 1980,
    "q": "6ml",
    "w": "唐吉訶德，沒有就去松本清",
    "m": "ドン・キホーテ 狸小路本店",
    "t": "藍色是護唇精華，粉紅是有顏色的唇蜜，別拿錯"
   },
   {
    "id": "royal",
    "n": "黑盒焦糖布丁",
    "j": "神戸シェフクラブ ロイヤルカスタードプリン",
    "y": 192,
    "q": "1 個",
    "w": "唐吉訶德，沒有就找 AEON",
    "m": "ドン・キホーテ 狸小路本店",
    "t": "附焦糖醬。不是每間都有，看到就拿，回飯店冰著吃"
   },
   {
    "id": "brulee",
    "n": "金盒烤布蕾",
    "j": "トーラク Brulee クレームブリュレ",
    "y": 216,
    "q": "1 個",
    "w": "唐吉訶德、超市、便利商店",
    "m": "ドン・キホーテ 狸小路本店",
    "t": "附焦糖脆粒。布丁想帶回台灣，2/17 晚上在千歲超市再買，加冰塊放託運"
   }
  ],
  3
 ],
 [
  "2/18 機場",
  "全部在國內線 2 樓，照順序買。逛完走 2 樓連絡通道去國際線，14:00 前報到",
  [
   {
    "id": "cheese",
    "n": "金色水玉起司甜筒",
    "j": "スノーホワイトチーズ",
    "y": 1296,
    "q": "8 個",
    "w": "SNOW CHEESE",
    "m": "SNOW CHEESE 新千歳空港店",
    "t": "最難買，先排這個。8:00 開賣，想穩 7:30 到。每人限購約 3 盒"
   },
   {
    "id": "corn",
    "n": "美瑛玉米麵包",
    "j": "びえいのコーンぱん",
    "y": 1800,
    "q": "5 個",
    "w": "美瑛選果",
    "m": "美瑛選果 新千歳空港店",
    "t": "只有機場有。8:20 開賣，一天出爐好幾次，每人 2 盒。隔天要吃完"
   },
   {
    "id": "pie",
    "n": "現烤蘋果塔",
    "j": "焼きたて北海道アップルパイ",
    "y": 480,
    "q": "1 個",
    "w": "札幌農學校 Factory 店",
    "m": "札幌農学校 新千歳空港ファクトリー店",
    "t": "9:00 開門，買了現場吃"
   },
   {
    "id": "cookie",
    "n": "札幌農學校 牛奶餅乾",
    "j": "札幌農学校 北海道ミルククッキー",
    "y": 729,
    "q": "12 片",
    "w": "同一間，跟蘋果塔一起買",
    "m": "札幌農学校 新千歳空港ファクトリー店"
   },
   {
    "id": "snows",
    "n": "SNOWS 生巧克力夾心",
    "j": "スノーサンド 白と黒 空港パッケージ",
    "y": 1674,
    "q": "8 個",
    "w": "ANA FESTA 千歲大廳店",
    "m": "ANA FESTA 千歳ロビー店",
    "t": "冬天才有，可能限購。賣完的話，JAL PLAZA、小笠原、Snow Shop 也有"
   },
   {
    "id": "ferme",
    "n": "美瑛奶油起司夾心餅",
    "j": "バターチーズサンド プチ ダブルクリーム",
    "y": 1458,
    "q": "5 個",
    "w": "ANA FESTA，沒有就去小笠原",
    "m": "スカイショップ小笠原 新千歳空港",
    "t": "找白色盒子、上面有粉紅小屋的"
   },
   {
    "id": "yoshimi",
    "n": "YOSHIMI 烤玉米米菓",
    "j": "札幌おかき Oh!焼とうきび",
    "y": 997,
    "q": "6 包",
    "w": "ANA FESTA",
    "m": "ANA FESTA 千歳ロビー店",
    "t": "含雞肉來源調味，入境台灣不確定就先問檢疫櫃檯"
   },
   {
    "id": "potato",
    "n": "YOSHIMI 馬鈴薯米菓",
    "j": "札幌おかき Oh!じゃがいも",
    "y": 1050,
    "q": "6 包",
    "w": "跟玉米口味放一起",
    "m": "ANA FESTA 千歳ロビー店",
    "t": "一樣含雞肉來源調味"
   },
   {
    "id": "thenoir",
    "n": "LeTAO 紅茶巧克力餅",
    "j": "テノワール",
    "y": 1296,
    "q": "9 片",
    "w": "Nouvelle Vague LeTAO",
    "m": "ヌーベルバーグ ルタオ ショコラティエ 新千歳空港店"
   },
   {
    "id": "butter",
    "n": "六花亭 葡萄奶油夾心餅",
    "j": "マルセイバターサンド",
    "y": 870,
    "q": "5 個",
    "w": "機場土產店",
    "m": "六花亭 新千歳空港",
    "t": "只能放 10 天左右，要送人的這天再買。2/12 小樽六花亭先買來吃"
   }
  ],
  8
 ],
 [
  "路上看到就買",
  "",
  [
   {
    "id": "chips",
    "n": "烤玉米洋芋片",
    "j": "北海道ポテトチップス 焼とうもろこし味",
    "y": 184,
    "q": "1 包",
    "w": "便利商店、休息站",
    "m": "セブンイレブン 札幌",
    "t": "沒有固定哪間賣，看到就拿。含雞、豬來源調味，入境台灣不確定就先問檢疫櫃檯"
   }
  ],
  -1
 ]
];
const IC={
 "miel": "<path d=\"M12 30q-2-4 2-6 0-5 5-5 2-5 7-3 6-4 11 0 6-2 8 3 5 0 5 5 4 2 2 6z\" fill=\"#EDB05C\"/><path d=\"M12 30h40l-6 20H18z\" fill=\"#FFF1C9\"/><path d=\"M22 30l2 20M32 30v20M42 30l-2 20\" fill=\"none\"/>",
 "tsume": "<path d=\"M14 14h18v30H14z\" fill=\"#fff\"/><path d=\"M14 22h18v12H14z\" fill=\"#E58AB0\"/><path d=\"M19 44h8l-1 8h-6z\" fill=\"#F6D3E0\"/><path d=\"M12 10h22v4H12z\" fill=\"#F6D3E0\"/><path d=\"M40 52V34q0-6 6-6t6 6v18\" fill=\"#FBD9C3\"/><path d=\"M42.500 38v-3q0-4 3.500-4t3.500 4v3z\" fill=\"#FFF3EE\"/>",
 "drop": "<path d=\"M22 30h20q4 4 4 12 0 12-14 12T18 42q0-8 4-12z\" fill=\"#F6A9BF\"/><path d=\"M26 30V16q0-7 6-7t6 7v14z\" fill=\"#FBDCE5\"/><path d=\"M52 14q4 6 0 9-4-3 0-9z\" fill=\"#A9D0EC\"/>",
 "foot": "<path d=\"M14 10h36v44H14z\" fill=\"#DB6A60\"/><path d=\"M14 16h36\" fill=\"none\"/><path d=\"M27 22h10v14q0 5 5 7 4 2 3 6H27z\" fill=\"#FBD9C3\"/>",
 "cplip": "<path d=\"M25 30h14v24H25z\" fill=\"#5F7FC4\"/><path d=\"M27 10h10v20H27z\" fill=\"#EDEBEA\"/><path d=\"M29 38h6\" fill=\"none\" stroke=\"#fff\"/><path d=\"M44 18q3-4 5 0 3-4 5 0 1 4-5 5-6-1-5-5z\" fill=\"#EE8E93\"/>",
 "royal": "<path d=\"M12 24h40l-5 28H17z\" fill=\"#FFF0BE\"/><ellipse cx=\"32\" cy=\"24\" rx=\"20\" ry=\"7\" fill=\"#6B4433\"/><path d=\"M26 22q6 7 13 1 3 6-3 8-9 1-10-9z\" fill=\"#C9763B\"/>",
 "brulee": "<path d=\"M12 26h40l-4 22H16z\" fill=\"#FBE08E\"/><ellipse cx=\"32\" cy=\"26\" rx=\"20\" ry=\"7\" fill=\"#D98B3A\"/><path d=\"M24 24l3 3M32 22l2 4M40 25l-3 2M22 12l2 4M32 8v5M42 12l-2 4\" fill=\"none\"/>",
 "cheese": "<path d=\"M14 22h36L32 56z\" fill=\"#E9B968\"/><path d=\"M14 22q0-10 18-10t18 10q-18 7-36 0z\" fill=\"#FFF8E4\"/><circle cx=\"26\" cy=\"18\" r=\"2.500\" fill=\"#F0D588\"/><circle cx=\"37\" cy=\"17\" r=\"2\" fill=\"#F0D588\"/><path d=\"M22 28l14 20M42 28L28 46\" fill=\"none\"/>",
 "corn": "<path d=\"M10 30q0-12 22-12t22 12v18H10z\" fill=\"#EBA94F\"/><path d=\"M14 34h36v14H14z\" fill=\"#FFF2C8\"/><g fill=\"#FFD13F\"><circle cx=\"21\" cy=\"40\" r=\"3\"/><circle cx=\"30\" cy=\"43\" r=\"3\"/><circle cx=\"38\" cy=\"39\" r=\"3\"/><circle cx=\"45\" cy=\"43\" r=\"2.500\"/></g>",
 "pie": "<path d=\"M8 32h48l-7 16H15z\" fill=\"#DDA052\"/><ellipse cx=\"32\" cy=\"32\" rx=\"24\" ry=\"10\" fill=\"#EFC076\"/><ellipse cx=\"32\" cy=\"31\" rx=\"17\" ry=\"6.500\" fill=\"#FFE896\"/><path d=\"M24 29h6v4h-6zM35 31h6v4h-6z\" fill=\"#F6C65A\"/>",
 "cookie": "<rect x=\"9\" y=\"14\" width=\"24\" height=\"38\" rx=\"6\" fill=\"#F5D79B\"/><rect x=\"31\" y=\"12\" width=\"24\" height=\"38\" rx=\"6\" fill=\"#FBE6B8\"/><path d=\"M37 21h12M37 27h12M37 33h12M37 39h8\" fill=\"none\"/>",
 "snows": "<rect x=\"8\" y=\"16\" width=\"30\" height=\"8\" rx=\"3\" fill=\"#5D4A5C\"/><rect x=\"10\" y=\"24\" width=\"26\" height=\"6\" fill=\"#fff\"/><rect x=\"8\" y=\"30\" width=\"30\" height=\"8\" rx=\"3\" fill=\"#5D4A5C\"/><rect x=\"26\" y=\"34\" width=\"30\" height=\"7\" rx=\"3\" fill=\"#F0D29C\"/><rect x=\"28\" y=\"41\" width=\"26\" height=\"6\" fill=\"#fff\"/><rect x=\"26\" y=\"47\" width=\"30\" height=\"7\" rx=\"3\" fill=\"#F0D29C\"/>",
 "ferme": "<rect x=\"12\" y=\"12\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#CF8C48\"/><rect x=\"15\" y=\"20\" width=\"34\" height=\"7\" fill=\"#FFF6DD\"/><rect x=\"12\" y=\"27\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#CF8C48\"/><rect x=\"15\" y=\"35\" width=\"34\" height=\"7\" fill=\"#FFF6DD\"/><rect x=\"12\" y=\"42\" width=\"40\" height=\"8\" rx=\"4\" fill=\"#CF8C48\"/>",
 "yoshimi": "<path d=\"M22 50Q14 30 32 8q18 22 10 42z\" fill=\"#FFD75A\"/><path d=\"M27 18v32M32 10v42M37 18v32M21 26h22M19 34h26M20 42h24\" fill=\"none\" stroke-width=\"1.300\"/><path d=\"M24 30h4v4h-4zM35 38h4v4h-4zM34 22h3v4h-3z\" fill=\"#8A5630\" stroke=\"none\"/><path d=\"M22 50q10 8 20 0l-4 7H26z\" fill=\"#F3E3A4\"/>",
 "potato": "<path d=\"M12 36q-3-14 12-18 14-5 24 5 8 10 1 21-8 10-21 7-14-3-16-15z\" fill=\"#D9A862\"/><path d=\"M24 28q9-5 17 1 5 7-1 12-9 5-16-1-5-6 0-12z\" fill=\"#FFE99B\"/>",
 "thenoir": "<rect x=\"8\" y=\"12\" width=\"30\" height=\"8\" rx=\"3\" fill=\"#7A4B3A\"/><rect x=\"10\" y=\"20\" width=\"26\" height=\"5\" fill=\"#C99A7A\"/><rect x=\"8\" y=\"25\" width=\"30\" height=\"8\" rx=\"3\" fill=\"#7A4B3A\"/><path d=\"M28 38h20v8q0 8-10 8t-10-8z\" fill=\"#fff\"/><path d=\"M48 41q7 0 5 5t-6 3\" fill=\"none\"/><path d=\"M31 41h14\" stroke=\"#C9763B\" fill=\"none\"/>",
 "butter": "<rect x=\"9\" y=\"16\" width=\"46\" height=\"9\" rx=\"4\" fill=\"#E3B36C\"/><rect x=\"12\" y=\"25\" width=\"40\" height=\"14\" fill=\"#FFF8E2\"/><rect x=\"9\" y=\"39\" width=\"46\" height=\"9\" rx=\"4\" fill=\"#E3B36C\"/><g fill=\"#6A3F4A\"><ellipse cx=\"21\" cy=\"31\" rx=\"3.500\" ry=\"2.500\"/><ellipse cx=\"33\" cy=\"34\" rx=\"3.500\" ry=\"2.500\"/><ellipse cx=\"44\" cy=\"30\" rx=\"3.500\" ry=\"2.500\"/></g>",
 "chips": "<path d=\"M14 8h36l-2 6v36l2 6H14l2-6V14z\" fill=\"#F4C95B\"/><path d=\"M16 14h32M16 50h32\" fill=\"none\"/><ellipse cx=\"32\" cy=\"34\" rx=\"11\" ry=\"8\" fill=\"#FFF0B8\"/><path d=\"M26 33q6-5 12 0\" fill=\"none\"/>"
};
const A=G.flatMap(g=>g[2]),K='hk-buy-v1';let S={};try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
const pic=(id,c)=>'<svg class="'+(c||'')+'" viewBox="0 0 64 64" aria-hidden="true"><g stroke="#5B4B43" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+IC[id]+'</g></svg>';
const f=n=>n.toLocaleString('en-US'),left=g=>g[2].filter(i=>!S[i.id]).length;
const sec=document.createElement('section');sec.className='section';sec.id='buy-list';
sec.innerHTML='<h2><svg class="h-ic" aria-hidden="true" viewBox="0 0 64 64"><use href="#i-check"></use></svg>必買清單</h2>'+G.map((g,n)=>'<details class="bl-g" data-g="'+n+'"><summary>'+g[0]+'<em></em></summary>'+(g[1]?'<p class="bl-tip">'+g[1]+'</p>':'')+g[2].map(i=>'<div class="bl-r" data-r="'+i.id+'"><button type="button" class="bl-o" data-bo="'+i.id+'" aria-label="'+i.n+'，看日文名和地圖">'+pic(i.id)+'<span><b>'+i.n+'</b><small>¥'+f(i.y)+'・'+i.w+'</small></span></button><button type="button" class="bl-c" data-bc="'+i.id+'" aria-label="'+i.n+' 買到了">✓</button></div>').join('')+'</details>').join('');
const v=document.createElement('div');v.id='blView';v.hidden=true;v.setAttribute('role','dialog');v.setAttribute('aria-label','給店員看');document.body.appendChild(v);
function draw(){G.forEach((g,n)=>{const e=sec.querySelector('[data-g="'+n+'"] em'),l=left(g);e.textContent=l?'還有 '+l+' 樣':'買齊了';e.className=l?'':'ok'});A.forEach(i=>{const on=!!S[i.id];sec.querySelector('[data-r="'+i.id+'"]').classList.toggle('got',on);sec.querySelector('[data-bc="'+i.id+'"]').setAttribute('aria-pressed',on)});chip()}
/* 當天行程上的「今天要買」 */
function chip(){const c=document.getElementById('dayCard');if(!c)return;const ev=c.querySelector('.event[data-k]');const d=ev?+ev.dataset.k.split('-')[0]:-9,n=G.findIndex(g=>g[3]===d);let b=c.querySelector('.bl-day');if(n<0){if(b)b.remove();return}
 if(!b){b=document.createElement('button');b.type='button';b.className='bl-day';const t=c.querySelector('.day-theme');t?t.after(b):c.prepend(b)}
 const l=left(G[n]),h='今天要買<span>'+(l?l+' 樣 ›':'買齊了 ›')+'</span>';b.dataset.go=n;if(b.innerHTML!==h)b.innerHTML=h}
const cl=document.getElementById('checklists');cl.before(sec);
const put=()=>{if(cl.previousElementSibling!==sec)cl.before(sec);const nav=document.querySelector('.top-nav'),a=nav&&nav.querySelector('a[href="#checklists"]');if(a&&!nav.querySelector('a[href="#buy-list"]')){const x=a.cloneNode(false);x.href='#buy-list';x.textContent='必買';x.className='';a.before(x)}};
put();setTimeout(put,800);setTimeout(put,2500);
draw();const dc=document.getElementById('dayCard');if(dc)new MutationObserver(chip).observe(dc,{childList:true});
function shut(){v.hidden=true;document.body.style.overflow=''}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let t;
 if(t=q('[data-bc]')){const id=t.dataset.bc;S[id]=!S[id];try{localStorage.setItem(K,JSON.stringify(S))}catch(x){}draw();return}
 if(t=q('[data-bo]')){const i=A.find(x=>x.id===t.dataset.bo);v.innerHTML='<button type="button" class="x" aria-label="關閉">✕</button><div>'+pic(i.id,'pic')+'<div class="ja" lang="ja">'+i.j+'</div><p class="ask" lang="ja">これはありますか？</p><div class="nt"><b>'+i.n+'・'+i.q+' ¥'+f(i.y)+'</b><br>'+i.w+(i.t?'<br>'+i.t:'')+'</div><a class="go" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(i.m)+'">地圖</a></div>';v.hidden=false;v.scrollTop=0;document.body.style.overflow='hidden';return}
 if(q('#blView .x')){shut();return}
 if(t=q('.bl-day')){const g=sec.querySelector('[data-g="'+t.dataset.go+'"]');sec.querySelectorAll('.bl-g').forEach(x=>x.open=x===g);const y=()=>window.scrollTo({top:g.getBoundingClientRect().top+window.scrollY-90});y();setTimeout(y,350)}});
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
})();
</script>
