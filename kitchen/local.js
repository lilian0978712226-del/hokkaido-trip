/* 不用登入的版本：資料存在這支手機（文字在 localStorage，照片在 IndexedDB） */
{
const KEY='kitchen-db',subs=[];let mem=null;
const read=()=>{if(mem)return mem;try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}};
const save=d=>{try{localStorage.setItem(KEY,JSON.stringify(d))}catch{mem=d}subs.forEach(s=>s())};
const list=(c,sort)=>{const docs=Object.entries(read()).filter(([k])=>k.startsWith(c+'/')).map(([k,v])=>({id:k.slice(c.length+1),data:()=>v}));if(sort)docs.sort((a,b)=>(b.data()[sort]||0)-(a.data()[sort]||0));return{docs,metadata:{fromCache:false}}};
const doc=p=>({set:async v=>{const d=read();d[p]=v;save(d)},delete:async()=>{const d=read();delete d[p];save(d)}});
const col=(c,sort)=>({orderBy:f=>col(c,f),limit:()=>col(c,sort),onSnapshot:f=>{const go=()=>f(list(c,sort));subs.push(go);go()},add:async v=>doc(c+'/'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)).set(v)});
addEventListener('storage',e=>{if(e.key===KEY)subs.forEach(s=>s())});
const idb=new Promise((ok,no)=>{const r=indexedDB.open('kitchen',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const PH=window.PHOTOS={};
const load=idb.then(d=>new Promise(ok=>{const q=d.transaction('photos').objectStore('photos').openCursor();q.onsuccess=()=>{const c=q.result;if(!c)return ok();PH[c.key]=URL.createObjectURL(new Blob([c.value],{type:'image/jpeg'}));c.continue()};q.onerror=()=>ok()})).catch(()=>{});
const assets={upload:async b=>{const d=await idb,id='p'+Date.now().toString(36),buf=await b.arrayBuffer();await new Promise((ok,no)=>{const t=d.transaction('photos','readwrite');t.objectStore('photos').put(buf,id);t.oncomplete=ok;t.onerror=t.onabort=()=>no(t.error)});PH[id]=URL.createObjectURL(b);return{id}}};
window.claude={use:async n=>{await load;return n==='db'?{doc,collection:c=>col(c)}:n==='assets'?assets:null}};
navigator.storage?.persist?.().catch(()=>{});
/* 自己的 service worker，避免被北海道網站的離線快取接走 */
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
