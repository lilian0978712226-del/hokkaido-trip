/* ===== v10：實用小圖示＋日本／北海道小擺飾 ===== */
(function(){
 const K='stroke="#5B4B43" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
 const ic=b=>`<svg class="cute-ic" viewBox="0 0 20 20" aria-hidden="true">${b}</svg>`;
 const I={
  copy:ic(`<rect x="6.5" y="6.5" width="10" height="11" rx="2.6" fill="#F7D9DF" ${K}/><rect x="3.5" y="2.8" width="10" height="11" rx="2.6" fill="#fff" ${K}/><path d="M6.4 6.6h4.2M6.4 9.4h3" ${K}/>`),
  cal:ic(`<rect x="3" y="4.5" width="14" height="12.5" rx="3" fill="#fff" ${K}/><path d="M3 8.5h14V7.5a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3Z" fill="#CFE1F2" ${K}/><path d="M7 3v3M13 3v3" ${K}/><circle cx="7.4" cy="12.2" r="1" fill="#F4A9A0"/><circle cx="10.6" cy="12.2" r="1" fill="#5B4B43"/><circle cx="13.6" cy="12.2" r="1" fill="#5B4B43"/>`),
  pin:ic(`<path d="M10 18.2C6.4 14.6 4.4 11.6 4.4 8.6A5.6 5.6 0 0 1 15.6 8.6C15.6 11.6 13.6 14.6 10 18.2Z" fill="#F4A9A0" ${K}/><path d="M10 10.6C8.4 9.4 7.7 8.6 7.7 7.7A1.15 1.15 0 0 1 10 7.3A1.15 1.15 0 0 1 12.3 7.7C12.3 8.6 11.6 9.4 10 10.6Z" fill="#fff"/>`),
  snow:ic(`<circle cx="10" cy="10" r="8" fill="#DCEBF7" ${K}/><path d="M10 4.6v10.8M5.3 7.3l9.4 5.4M14.7 7.3l-9.4 5.4" stroke="#6E8FB8" stroke-width="1.5" stroke-linecap="round"/><path d="M8.6 5.4 10 6.6l1.4-1.2M8.6 14.6 10 13.4l1.4 1.2" fill="none" stroke="#6E8FB8" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>`),
  check:ic(`<circle cx="10" cy="10" r="8" fill="#DCEBD5" ${K}/><path d="M6.4 10.2 8.9 12.6 13.8 7.4" fill="none" ${K} stroke-width="1.8"/>`),
  trash:ic(`<path d="M5 6.5h10l-.9 9.4a1.8 1.8 0 0 1-1.8 1.6H7.7a1.8 1.8 0 0 1-1.8-1.6Z" fill="#FBE3D6" ${K}/><path d="M3.8 6.5h12.4M8 6.5V4.6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.9M8.6 9.4v5M11.4 9.4v5" ${K}/>`),
  bell:ic(`<path d="M5 13.6V9.4a5 5 0 0 1 10 0v4.2l1.4 1.6H3.6Z" fill="#F6E2A6" ${K}/><path d="M8.4 16.8a1.8 1.8 0 0 0 3.2 0" ${K}/><path d="M10 3v1.4" ${K}/>`),
  list:ic(`<rect x="4" y="4" width="12" height="14" rx="2.6" fill="#fff" ${K}/><rect x="7.2" y="2.6" width="5.6" height="3" rx="1.2" fill="#F7D9DF" ${K}/><path d="M7 9.4l1 1 1.8-2M11.6 9.6h2.2M7 13.6l1 1 1.8-2M11.6 13.8h2.2" ${K} fill="none"/>`),
  bag:ic(`<rect x="4" y="6" width="12" height="11" rx="2.6" fill="#F7D9DF" ${K}/><path d="M7.6 6V4.6a1 1 0 0 1 1-1h2.8a1 1 0 0 1 1 1V6M8 6v11M12 6v11" ${K}/>`),
  car:ic(`<path d="M3 13.2v-2.4l1.6-3.6a2 2 0 0 1 1.8-1.2h7.2a2 2 0 0 1 1.8 1.2l1.6 3.6v2.4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" fill="#F7D9DF" ${K}/><path d="M5.6 10.4h8.8" ${K}/><circle cx="6.4" cy="14.6" r="1.7" fill="#5B4B43"/><circle cx="13.6" cy="14.6" r="1.7" fill="#5B4B43"/>`),
  coin:ic(`<circle cx="10" cy="10" r="7.6" fill="#F6D98B" ${K}/><circle cx="10" cy="10" r="5" fill="none" stroke="#D9A94F" stroke-width="1"/><path d="M7.6 6.8 10 10l2.4-3.2M10 10v3.6M8 10.6h4M8 12.4h4" fill="none" stroke="#8A6A3A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`),
  phone:ic(`<rect x="5.5" y="2.6" width="9" height="14.8" rx="2.4" fill="#DCEBD5" ${K}/><path d="M8.6 15h2.8" ${K}/>`),
  heart:ic(`<path d="M10 16.4C5.6 13.2 3.4 10.8 3.4 8.2A3.2 3.2 0 0 1 10 6.6A3.2 3.2 0 0 1 16.6 8.2C16.6 10.8 14.4 13.2 10 16.4Z" fill="#F4A9A0" ${K}/>`),
  share:ic(`<path d="M5.4 9.6v6.2a1.6 1.6 0 0 0 1.6 1.6h6a1.6 1.6 0 0 0 1.6-1.6V9.6" fill="#E9DDF4" ${K}/><path d="M10 12.4V3.2M7 6l3-3 3 3" fill="none" ${K}/>`)
 };
 const RULES=[
  [/^複製/,'copy'],[/^看行程$|^行程$/,'cal'],[/^導航$|^地圖導航$/,'pin'],[/重新查詢/,'snow'],
  [/^儲存設定$/,'check'],[/^清除全部紀錄$/,'trash'],[/今天的重要事項/,'bell'],[/看全部待辦|看全部確認項目/,'list'],
  [/看全部行李/,'bag'],[/取車路線|^取車 4/,'car'],[/雪地自駕提醒/,'snow'],[/退稅.*步/,'coin'],[/^傳送|^📤/,'share'],[/^打給/,'phone'],[/^保險・|^萬一出事/,'heart']
 ];
 function deco(root){
  (root||document).querySelectorAll('button, a.smallbtn, summary').forEach(el=>{
   if(el.dataset.cuteDone||el.querySelector('.cute-ic-wrap'))return;
   const span=el.matches('summary')?el.querySelector('span')||el:el;
   const txt=span.textContent.trim();if(!txt)return;
   if(/^\p{Extended_Pictographic}/u.test(txt))return;
   const r=RULES.find(([re])=>re.test(txt));if(!r)return;
   el.dataset.cuteDone=1;
   const w=document.createElement('span');w.className='cute-ic-wrap lead';w.innerHTML=I[r[1]];
   span.insertBefore(w,span.firstChild);
  });
 }
 /* 所有「📍 導航／位置」統一換成粉紅愛心地圖釘 */
 function pins(root){
  (root||document).querySelectorAll('button, a, .smallbtn').forEach(el=>{
   if(el.dataset.pinDone||el.closest('.bottomnav'))return;
   const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let t,hit=false;
   while((t=w.nextNode())){if(t.nodeValue.includes('📍')){
    const parts=t.nodeValue.split('📍');const frag=document.createDocumentFragment();
    parts.forEach((p,k)=>{if(k){const s=document.createElement('span');s.className='cute-ic-wrap lead';s.innerHTML=I.pin;frag.appendChild(s);}const v=k?p.replace(/^\s+/,''):p;if(v)frag.appendChild(document.createTextNode(v));});
    t.parentNode.replaceChild(frag,t);hit=true;break;}}
   if(hit)el.dataset.pinDone=1;
  });
 }
 pins();
 deco();let tm;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>{pins();deco();},80);}).observe(document.body,{childList:true,subtree:true});

 /* 日本／北海道小擺飾：放在每個大標題虛線的最後面 */
 const MAP={itinerary:'chochin',weather:'teru','care-notes':'tsubaki',ledger:'koban',phrases:'kokeshi',emergency:'omamori','trip-tools':'maneki',checklists:'daruma',footprints:'crane','food-book':'onigiri',stay:'kamakura',essentials:'kitsune','arrival-tax':'torii'};
 Object.entries(MAP).forEach(([id,k],n)=>{
  const h=document.querySelector(`#${CSS.escape(id)} > h2, #${CSS.escape(id)} h2`);if(!h||h.querySelector('.jp-deco'))return;
  const s=document.createElement('span');s.className='jp-deco';s.setAttribute('aria-hidden','true');s.style.animationDelay=(n*.37%3).toFixed(2)+'s';
  s.innerHTML=`<svg viewBox="0 0 100 100"><use href="#d-${k}"></use></svg>`;h.appendChild(s);
  s.addEventListener('click',()=>{s.classList.remove('hop');void s.offsetWidth;s.classList.add('hop');});
  s.style.pointerEvents='auto';
 });
})();
/* 三個重複羅盤的標題換成各自的圖示 */
(function(){
 const ART={emergency:'i-aid','trip-tools':'i-clock',footprints:'i-map'};
 Object.entries(ART).forEach(([id,a])=>{const u=document.querySelector(`#${id} h2 .h-ic use`);if(u)u.setAttribute('href','#'+a);});
})();
