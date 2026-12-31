/* ===== v5：底部日期切換、全部完成動畫 ===== */
(function(){
 const RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* 1. 行程最下方再一排 D1–D9 */
 const dc=document.getElementById('dayCard');
 if(dc&&typeof showDay==='function'){
  const bt=document.createElement('div');bt.className='tabs tabs-bottom';bt.id='tabsBottom';bt.setAttribute('aria-label','切換旅行日期（下方）');
  dc.insertAdjacentElement('afterend',bt);
  bt.innerHTML=days.map((d,i)=>`<button type="button" class="daytab" data-bday="${i}"><b>D${i+1}</b><small>${d.date.slice(5).replace('-','/')}</small></button>`).join('');
  const btns=[...bt.children];
  const mark=()=>{btns.forEach((x,i)=>x.classList.toggle('active',i===current));const a=btns[current];if(a){const L=a.offsetLeft-bt.clientWidth/2+a.clientWidth/2;bt.scrollTo({left:L,behavior:'auto'});}};
  const root=document.documentElement;
  const jump=y=>{const old=root.style.scrollBehavior;root.style.scrollBehavior='auto';window.scrollTo(0,y);root.style.scrollBehavior=old;};
  bt.addEventListener('click',e=>{
   const b=e.target.closest('[data-bday]');if(!b)return;
   const i=+b.dataset.bday;if(i===current)return;
   const y0=bt.getBoundingClientRect().top;
   showDay(i);
   const y1=bt.getBoundingClientRect().top;   /* forces layout of the new day */
   jump(window.scrollY+(y1-y0));              /* keep this row exactly where the finger is, no smooth scrolling */
   requestAnimationFrame(()=>{const y2=bt.getBoundingClientRect().top;if(Math.abs(y2-y0)>1)jump(window.scrollY+(y2-y0));});
   b.blur();
  });
  const p=showDay;window.showDay=showDay=function(){const r=p.apply(this,arguments);try{mark()}catch(e){}return r;};
  mark();
 }
 /* 3. 清單全部完成動畫 */
 const LISTS={prepList:'出國前確認',bagList:'行李清單',entryTaxList:'出國前確認'};
 const full={};
 const isFull=id=>{const ins=[...document.querySelectorAll('#'+id+' input[type=checkbox]')];return ins.length>0&&ins.every(x=>x.checked);};
 Object.keys(LISTS).forEach(id=>full[id]=isFull(id));
 /* 手繪慶祝畫面：熊叼魚從雪堆後面蹦出來，鮭魚跳過去（清單完成、出發囉共用） */
 window.hkCheer=function(o){
  const ov=document.createElement('div');ov.className='cb'+(RM?' still':'')+(o.plane?' fly':'');ov.setAttribute('role','dialog');ov.setAttribute('aria-label',o.title.replace('<br>',''));
  const fall=RM?'':Array.from({length:16},(_,k)=>`<i class="cb-fall${k%4===0?' st':''}" style="left:${(k*37+5)%96}%;--z:${14+(k*7)%14}px;animation-delay:${-(k*.83%6).toFixed(2)}s;animation-duration:${5+(k%4)}s"></i>`).join('');
  ov.innerHTML=`${fall}${o.plane?'<svg class="cb-plane" viewBox="0 0 64 64" aria-hidden="true"><use href="#i-plane-b"></use></svg>':''}
   <div class="cb-sign"><b>${o.title}</b><span>${o.sub}</span></div>
   <div class="cb-low"><i class="cb-fish f1"></i><i class="cb-fish f2"></i><i class="cb-bear"></i><i class="cb-mound"></i><i class="cb-paws"></i>${o.tap?`<p class="cb-tap">${o.tap}</p>`:''}</div>`;
  document.body.appendChild(ov);document.body.classList.add('cs-open');
  const close=()=>{if(ov.classList.contains('out'))return;ov.classList.add('out');setTimeout(()=>{ov.remove();document.body.classList.remove('cs-open');o.done&&o.done();},400);};
  ov.addEventListener('click',close);setTimeout(close,RM?2800:o.ms||5200);
 };
 function celebrate(name){window.hkCheer({title:name+'<br>全部完成！',sub:'辛苦了，一起去北海道吧'});}
 window.hkPreviewList=()=>celebrate('行李清單');
 document.addEventListener('change',e=>{
  const id=Object.keys(LISTS).find(k=>e.target.closest&&e.target.closest('#'+k));if(!id)return;
  setTimeout(()=>{const f=isFull(id);if(f&&!full[id])celebrate(LISTS[id]);full[id]=f;},30);
 });
})();
