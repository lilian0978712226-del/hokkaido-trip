/* 北海道大暴吃｜離線快取 */
const V='hokkaido-2027-fca5b806';
const PRE=V.replace(/-[^-]*$/,'-'),KEEP=PRE+'keep'; // KEEP：字型等外部檔案，換版本也留著
const CORE=['./manifest.webmanifest','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./favicon-32.png','./bill/manifest.webmanifest','./bill/icon-180.png'];
const PAGES=['./index.html','./bill/index.html']; // 兩個網頁都先存好，沒開過也能離線用
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>null)).concat(PAGES.map(u=>fetch(u,{cache:'no-store'}).then(r=>r.ok?c.put(u,r):null).catch(()=>null))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k!==V&&k!==KEEP&&(k.startsWith(PRE)||/^hk-trip/.test(k))),c=await caches.open(V),keep=await caches.open(KEEP);
 for(const k of old){const o=await caches.open(k);for(const r of await o.keys()){const same=new URL(r.url).origin===location.origin,to=same?c:keep;if(!await to.match(r))await to.put(r,await o.match(r));}await caches.delete(k);} // 新版沒下載到的，先沿用舊的
 await self.clients.claim();if(old.length)(await self.clients.matchAll({type:'window'})).forEach(w=>w.postMessage('hk-new'));
})());});
const timeout=(p,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);p.then(r=>{clearTimeout(t);res(r)},err=>{clearTimeout(t);rej(err)});});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(/\.ics$/.test(u.pathname))return; // 行事曆檔直接下載，不當成網頁
 if(/open-meteo|api\./.test(u.hostname))return; // 天氣即時資料不快取
 const isPage=r.mode==='navigate'||(u.origin===location.origin&&/\.html?$|\/$/.test(u.pathname));
 if(isPage){ // 先用網路拿最新版，沒網路就用上次存的
  const key=u.origin===location.origin&&/\/lite\//.test(u.pathname)?'./lite/index.html':u.origin===location.origin&&/\/bill\//.test(u.pathname)?'./bill/index.html':u.origin===location.origin&&/\/kitchen\//.test(u.pathname)?'./kitchen/index.html':'./index.html'; // 精簡版、帳單偵探跟主站分開存
  const net=fetch(r.url,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();return caches.open(V).then(c=>c.put(key,cp)).then(()=>res,()=>res);}return res;});
  e.waitUntil(net.catch(()=>null));
  e.respondWith(caches.match(key).then(hit=>hit?timeout(net,2500).then(res=>res.ok?res:hit,()=>hit):net)); // 2.5 秒沒回來就先看存好的，新版在背景下載
  return;
 }
 if((u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net/.test(u.hostname))&&!/currency-api/.test(u.pathname)){
  e.respondWith(caches.open(u.origin===location.origin?V:KEEP).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;}).catch(()=>hit);return hit||net;})));
 }
});
