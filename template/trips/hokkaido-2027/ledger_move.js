<script>/* ===== 記帳總額（讀帳單偵探） ===== */
(function(){const el=document.getElementById('hkTot');if(!el)return;
 const n=v=>{const x=typeof v==='number'?v:parseFloat(String(v??'').replace(/[^\d.\-]/g,''));return isFinite(x)?x:null};
 const DEF={JPY:.21,KRW:.023,USD:32,EUR:35,THB:.95,HKD:4.1,TWD:1};
 function calc(){let S=null,tot=0,food=0,shop=0,oth=0,cnt=0;const by={};
  try{S=JSON.parse(localStorage.getItem('bill-detective-v1')||'null')}catch(e){}
  if(S&&Array.isArray(S.receipts)&&S.receipts.length){S.receipts.forEach(r=>{const c=r.cur||'JPY';const rate=c==='TWD'?1:((S.rates||{})[c]||DEF[c]||0);
    let paid=n(r.printedTotal);if(paid==null)paid=(r.items||[]).reduce((a,x)=>a+(n(x.total)??(n(x.unit)||0)*(n(x.qty)||1)),0);
    const t=paid*rate;tot+=t;cnt++;const k=r.kind==='shop'?'購物':r.kind==='other'?({move:'交通',stay:'住宿',ticket:'門票'}[r.cat]||'其他'):'餐飲';by[k]=(by[k]||0)+t})}
  else{let L=[],St={};try{L=JSON.parse(localStorage.getItem('hk-ledger-v1')||'[]');St=JSON.parse(localStorage.getItem('hk-ledger-set-v1')||'{}')}catch(e){}
   L.forEach(e=>{const t=e.cur==='TWD'?e.amt:e.amt*(St.rate||.21);tot+=t;cnt++;const k={food:'餐飲',shop:'購物',move:'交通',stay:'住宿',ticket:'門票'}[e.cat]||'其他';by[k]=(by[k]||0)+t})}
  const f=x=>'NT$'+Math.round(x).toLocaleString('zh-TW');
  el.textContent=f(tot);
  document.getElementById('hkTotSub').textContent=cnt?Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]+' '+f(x[1])).join('・'):'還沒有記帳';}
 calc();addEventListener('pageshow',calc);document.addEventListener('visibilitychange',()=>{if(!document.hidden)calc()});
})();</script>
