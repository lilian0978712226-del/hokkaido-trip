/* ===== v7：下一站、營業時間、光景倒數、北海道足跡 ===== */
(function(){
 const $=s=>document.querySelector(s);
 const RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const toMin=t=>{const [h,m]=String(t).split(':').map(Number),v=h*60+(m||0);return v<300?v+1440:v;};/* 半夜 0–5 點算前一天的尾巴 */
 const fmt=m=>{m=Math.round(m);const s=m<0?'-':'';m=Math.abs(m);const h=Math.floor(m/60),mm=m%60;return s+(h?h+' 小時 ':'')+mm+' 分';};
 const hhmm=m=>{m=Math.round(m);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');};
 const nowJP=()=>({key:japanDateKey(),min:japanTripMin()});
 /* 台中機場的時間是台灣時間，跟日本時間比之前要加 1 小時 */
 const evMin=e=>toMin(e[0])+(/^台中國際機場/.test(e[1])?60:0);
 const nowIdx=(ev,m)=>ev.findIndex((e,k)=>m<(ev[k+1]?evMin(ev[k+1]):evMin(e)+60));
 const tripState=()=>{const k=nowJP().key;return k<'2027-02-10'?'before':k>'2027-02-18'?'after':'during';};
 const isToday=i=>tripState()==='during'&&todayDayIndex()===i;

 /* ---------- 營業時間（來源：官方／旅遊網站公開資訊，出發前請再確認） ---------- */
 const HOURS=[
  [/滝野/,'09:00','16:00','冬季 9:00–16:00'],
  [/小樽水族館/,'10:00','15:30','冬季 10:00–16:00，最後入館 15:30'],
  [/檍/,'11:00','14:30','11:00–15:00，最後點餐 14:30'],
  [/藻岩山纜車/,'11:00','21:30','冬季 11:00–22:00，上山末班 21:30'],
  [/六花亭/,'10:00','18:00','約 10:00–18:00',2],
  [/北菓樓/,'09:00','18:00','冬季約 9:00–18:00'],
  [/大倉山展望台/,'09:00','16:45','冬季約 9:00–17:00，最後入場 16:45'],
  [/白い恋人/,'10:00','16:30','10:00–18:00，有料區最後入館 16:30'],
  [/旭山動物園/,'10:30','15:00','冬季 10:30–15:30，最後入園 15:00'],
  /* 最後的 1＝平常不顯示，行程拖晚、抵達時快關門才跳出來 */
  [/UNIQLO/,'10:00','20:00','20:00 關門',null,1],
  [/美瑛放牧酪農場/,'10:00','16:00','16:00 關門',null,1],
  [/麵包超人/,'09:00','17:00','17:00 關門',null,1],
  [/森林精靈/,'12:00','20:45','20:45 關門',null,1],
  [/あさひ川井泉/,'17:00','20:30','最後點餐 20:30',null,1],
  [/天金/,'15:00','22:30','最後點餐 22:30',null,1],
  [/Amano Family/,'11:00','14:30','午餐最後點餐 14:30',null,1],
  [/Lake Hill/,'09:00','17:00','17:00 關門',null,1],
  [/SAIRO/,'08:30','17:00','17:00 關門',null,1],
  [/專門店 禪/,'17:00','22:30','最後點餐 22:30',null,1]
 ];
 const findH=(name,day)=>HOURS.find(h=>h[0].test(name)&&(h[4]==null||h[4]===day));

 /* ---------- 日落（NOAA 演算法） ---------- */
 const LOC=[[43.06,141.35,'札幌'],[43.06,141.35,'札幌'],[43.19,141.0,'小樽'],[43.06,141.35,'札幌'],[43.59,142.47,'美瑛'],[43.77,142.37,'旭川'],[42.56,140.82,'洞爺湖'],[42.77,141.40,'支笏湖'],[42.82,141.65,'千歲']];
 function sunset(lat,lon,y,mo,d){
  const rad=Math.PI/180,N=Math.floor(275*mo/9)-Math.floor((mo+9)/12)*(1+Math.floor((y-4*Math.floor(y/4)+2)/3))+d-30;
  const lngH=lon/15,t=N+((18-lngH)/24),M=0.9856*t-3.289;
  let L=(M+1.916*Math.sin(M*rad)+0.020*Math.sin(2*M*rad)+282.634+360)%360;
  let RA=(Math.atan(0.91764*Math.tan(L*rad))/rad+360)%360;RA=(RA+(Math.floor(L/90)*90-Math.floor(RA/90)*90))/15;
  const sinDec=0.39782*Math.sin(L*rad),cosDec=Math.cos(Math.asin(sinDec));
  const cosH=(Math.cos(90.833*rad)-sinDec*Math.sin(lat*rad))/(cosDec*Math.cos(lat*rad));
  const H=Math.acos(cosH)/rad/15,T=H+RA-0.06571*t-6.622;
  return (((T-lngH+9)%24+24)%24)*60;
 }
 const LIGHTS=[
  [],
  [{e:'🚠',n:'藻岩山纜車上山末班',t:'21:30'},{e:'❄️',n:'雪祭最後一天・點燈到',t:'22:00'}],
  [],
  [],[],[],[],
  [{e:'✨',n:'冰濤祭點燈（到 20:00）',t:'16:30'}],
  []
 ];
 function lightRow(i){
  if(!LOC[i])return '';
  const [la,lo,place]=LOC[i];const ss=sunset(la,lo,2027,2,10+i);
  const items=[{e:'🌅',n:place+' 日落'+(i===2?'・運河煤氣燈同步亮起':''),m:ss}].concat((LIGHTS[i]||[]).map(x=>({e:x.e,n:x.n,m:toMin(x.t)})).sort((a,b)=>a.m-b.m));
  const today=isToday(i),now=nowJP().min;
  return `<div class="lt-list">${items.map(x=>{let cd='';if(today){const left=x.m-now;cd=left>0?`<em>剩 ${fmt(left)}</em>`:`<em class="past">已過</em>`;}return `<div class="lt-item"><span class="lt-e">${x.e}</span><span class="lt-n">${x.n}${cd}</span><b>${hhmm(x.m)}</b></div>`;}).join('')}</div>`;
 }

 /* ---------- 每天卡片：營業時間＋光景倒數 ---------- */
 function decorate(i){
  const dc=$('#dayCard');if(!dc)return;
  const th=dc.querySelector('.day-theme');if(th&&!th.querySelector('.lt-list')){th.classList.add('lt-mode');th.insertAdjacentHTML('beforeend',lightRow(i));}
  const today=isToday(i),now=nowJP().min;
  hoursPass(i);
 }
 function hoursPass(i){
  const dc=$('#dayCard');if(!dc)return;
  const today=isToday(i),now=nowJP().min;
  dc.querySelectorAll('.event:not(.custom-ev)').forEach((ev,j)=>{
   let oi=i,oj=j;if(ev.dataset.k){[oi,oj]=ev.dataset.k.split('-').map(Number);}
   const e=days[oi]&&days[oi].events[oj];if(!e)return;const h=findH(e[1],oi);
   const tags=ev.querySelector('.tags');if(!tags)return;
   tags.querySelectorAll('.tag.hours').forEach(x=>x.remove());if(!h)return;
   const tt=ev.querySelector('.time');const arr=toMin(tt?tt.textContent.trim():e[0]),open=h[1]?toMin(h[1]):null,close=toMin(h[2]);
   let cls='',warn='';
   if(open!=null&&arr<open-15)warn=`・比開門早到 ${open-arr} 分`;
   if(arr>close-30)warn=arr>=close?`・抵達時已經關門`:`・抵達時已接近關門`;
   if(h[5]&&!warn)return;
   if(today&&!h[5]){const left=close-now;if(left<0)cls='closed',warn='・今天已關門';else if(left<=60)cls='soon',warn=`・剩 ${left} 分鐘`;}
   if(warn&&!cls)cls='soon';
   const html=`<span class="tag hours ${cls}">🕒 ${h[3]}${warn}</span>`;
   const adj=tags.querySelector('.tag.adj');if(adj)adj.insertAdjacentHTML('beforebegin',html);else tags.insertAdjacentHTML('beforeend',html);
   tags.style.display='flex';
  });
 }
 window.hkHours=hoursPass;

 /* ---------- 首頁：下一站 ---------- */
 const hero=$('.departure-countdown');
 const nx=document.createElement('div');nx.className='next-stop';nx.id='whereNow';
 if(hero)hero.insertAdjacentElement('afterend',nx);
 const EV=d=>window.hkEvents?window.hkEvents(d):days[d].events;
 const FLY={0:toMin('11:20'),8:toMin('16:00')};/* 起飛時間（日本時間）：去程台灣 10:20、回程 16:00 */
 function renderNext(){
  const st=tripState(),n=nowJP();let d,j,head,sub='';
  const home=()=>{nx.innerHTML=`<div class="ns-in"><span class="ns-ic">🏠</span><div><small>旅程結束</small><b>平安回家囉，北海道下次見！</b></div></div>`;};
  /* 早上在飯店是「出發」，不是「抵達」 */
  const verb=(dd,jj)=>dd>0&&jj===0&&/^(🏨|♨️)/.test(EV(dd)[jj][3]||'')?'出發':'抵達';
  if(st==='before'){d=0;j=0;head='出發第一站';sub=`${days[0].date.slice(5).replace('-','/')} ${(EV(0)[0]||[''])[0]}`;}
  else if(st==='after'){home();return;}
  else{
   d=todayDayIndex();const ev=EV(d);
   j=nowIdx(ev,n.min);
   if(j<0){if(d<8){d=d+1;j=0;head='今天行程結束 🌙 明天第一站';}else{home();return;}}
   else{const t=evMin(ev[j]),v=verb(d,j),fl=/機場/.test(ev[j][1])&&ev[j+1]&&/機場/.test(ev[j+1][1]),tk=fl&&FLY[d]?FLY[d]:null;
    if(tk&&n.min>=tk){j++;head='飛行中 ✈️ 下一站';sub=`${ev[j][0]} 抵達`;}
    else if(n.min>=t){head=d===8&&!ev[j+1]?'':'現在在';if(!head){home();return;}sub=`${ev[j][0]} ${v}・${ev[j+1]?'下一站 '+ev[j+1][0]+' '+ev[j+1][1]:'今天最後一站'}`;}
    else{head=v==='出發'?'今天從這裡出發':'下一站';sub=`${ev[j][0]} ${v}・還有 ${fmt(t-n.min)}`;}}
  }
  const e=EV(d)[j];
  nx.innerHTML=`<div class="ns-in"><span class="ns-ic">${e[3]==='✈️'?'<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#i-plane-b"></use></svg>':e[3]||'📍'}</span><div><small>${head}・D${d+1}</small><b>${esc2(e[1])}</b><span class="ns-sub">${sub||e[0]+' '+verb(d,j)}</span></div></div><div class="ns-btns"><button type="button" class="ns-go" data-nsmap="${esc2(e[1])}" data-nsday="${d}">📍 導航</button><button type="button" class="ns-see" data-nsday2="${d}" data-nsj="${j}">看行程</button></div>`;
 }
 nx.addEventListener('click',ev=>{
  const a=ev.target.closest('[data-nsmap]');if(a){maps(a.dataset.nsmap,+a.dataset.nsday);return;}
  const b=ev.target.closest('[data-nsday2]');if(b){const d=+b.dataset.nsday2;showDay(d);goStop(d,+b.dataset.nsj);}
 });

 /* 滑到某一站：滑動途中上面的內容會變高變矮，停下來後再對準一次；手指一碰就不再動 */
 function slideTo(e){
  const bar=()=>Math.max(0,...[...document.querySelectorAll('header,.top-nav')].map(x=>x.getBoundingClientRect()).filter(b=>b.height&&b.top<=5&&b.bottom<200).map(b=>b.bottom));
  /* 放在頂欄和底部按鈕之間的正中間；卡片太高才改成貼齊上面 */
  const foot=()=>{const n=document.querySelector('.bottomnav'),b=n&&n.getBoundingClientRect();return b&&b.height&&b.top>innerHeight/2?Math.min(b.top,innerHeight):innerHeight;};
  const off=()=>{const r=e.getBoundingClientRect(),t=bar(),gap=(foot()-t-r.height)/2;return r.top-t-Math.max(26,gap);};
  let stop=false,last=null,still=0,n=0;const halt=()=>{stop=true;};
  ['touchstart','wheel'].forEach(t=>addEventListener(t,halt,{once:true,passive:true}));
  scrollTo({top:scrollY+off(),behavior:'smooth'});
  const iv=setInterval(()=>{if(stop||++n>40||!e.isConnected){clearInterval(iv);return;}
   still=last===scrollY?still+1:0;last=scrollY;if(still<2)return;
   if(Math.abs(off())>4){scrollTo({top:scrollY+off(),behavior:'auto'});still=0;}else if(still>5)clearInterval(iv);},100);
 }

 /* 看行程：直接滑到卡片上寫的那一站，閃一下讓人看到 */
 function goStop(d,j){
  const pick=()=>{const L=[...document.querySelectorAll('#dayCard .event')],ev=EV(d);return L.length===ev.length?L[j]:L.find(x=>x.querySelector('h4')&&x.querySelector('h4').textContent.includes(ev[j][1]));};
  requestAnimationFrame(()=>setTimeout(()=>{const e=pick();if(!e){const t=document.getElementById('itinerary');if(t)t.scrollIntoView({block:'start'});return;}
   slideTo(e);e.classList.add('hk-hit');setTimeout(()=>e.classList.remove('hk-hit'),2600);},60));
 }

 /* ---------- 今天：標出現在這一站，按「今天」直接滑到那裡 ---------- */
 function markNow(i){
  const L=[...document.querySelectorAll('#dayCard .event')];let hit=null;
  if(isToday(i)){const m=nowJP().min,ev=EV(i),j=nowIdx(ev,m);if(j>=0&&L.length===ev.length&&m>=evMin(ev[0]))hit=L[j];}
  L.forEach(x=>{if(x.classList.contains('is-now')!==(x===hit))x.classList.toggle('is-now',x===hit);});return hit;
 }
 window.hkMarkNow=markNow;
 window.hkGoNow=i=>{const el=markNow(i);if(!el)return false;const go=()=>{const e=document.querySelector('#dayCard .event.is-now')||el;slideTo(e);};requestAnimationFrame(()=>setTimeout(go,60));return true;};
 if(typeof jumpToday==='function'){const p=jumpToday;window.jumpToday=jumpToday=function(){const d=todayDayIndex();if(!isToday(d))return p.apply(this,arguments);showDay(d);if(!window.hkGoNow(d))return p.apply(this,arguments);};
  const tb=$('#todayBtn');if(tb)tb.onclick=()=>window.jumpToday();}

 /* ---------- 掛上 showDay & 定時更新 ---------- */
 if(typeof showDay==='function'){const p=showDay;window.showDay=showDay=function(i){const r=p.apply(this,arguments);try{decorate(i)}catch(e){console.warn(e)}return r;};}
 try{decorate(current)}catch(e){}
 renderNext();window.hkRenderNext=renderNext;
 setInterval(()=>{renderNext();if(isToday(current)){const dc=$('#dayCard');dc.querySelectorAll('.tag.hours').forEach(t=>t.remove());const lr=dc.querySelector('.lt-list');if(lr)lr.remove();decorate(current);}markNow(current);},60000);

})();
