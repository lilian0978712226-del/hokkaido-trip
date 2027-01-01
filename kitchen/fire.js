/* 把網頁接到自己的 Firebase：資料、照片都存在那裡，兩個人共用一組密碼 */
(()=>{
const V='https://www.gstatic.com/firebasejs/13.5.1/firebase-',MAIL='kitchen@example.com',cfg=window.KITCHEN_FB;
const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#';
const pause=ms=>new Promise(f=>setTimeout(f,ms)),clean=v=>JSON.parse(JSON.stringify(v));
let F,A,store,auth,ready;const login=new Promise(f=>ready=f);
const $=i=>document.getElementById(i);
const fix=e=>({code:({'permission-denied':'invalid_argument','unauthenticated':'invalid_argument','not-found':'invalid_argument','invalid-argument':'invalid_argument','resource-exhausted':'resource_exhausted'})[String(e?.code||'').replace('firestore/','')]||'unavailable',message:String(e?.message||e)});
/* 沒網路時 Firebase 會先記在手機、連上再送，所以等 6 秒就先放行 */
const ack=p=>{p.catch(()=>{});return Promise.race([p.catch(e=>{throw fix(e)}),pause(6000)])};
const flat=(o,path=[],out=[])=>{for(const k in o){const v=o[k];if(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length)flat(v,[...path,k],out);else out.push(new F.FieldPath(...path,k),v)}return out};
const snap=s=>({metadata:s.metadata,docs:s.docs.map(d=>({id:d.id,exists:true,data:()=>d.data()}))});
const q=(name,o=[])=>({orderBy:(f,d)=>q(name,[...o,F.orderBy(f,d)]),limit:n=>q(name,[...o,F.limit(n)]),
 onSnapshot:(f,bad)=>F.onSnapshot(F.query(F.collection(store,name),...o),{includeMetadataChanges:true},s=>f(snap(s)),e=>bad&&bad(fix(e))),
 add:d=>ack(F.addDoc(F.collection(store,name),clean(d)))});
const db={collection:q,doc:p=>{const r=()=>F.doc(store,p);return{set:d=>ack(F.setDoc(r(),clean(d))),update:d=>{const a=flat(clean(d));return a.length?ack(F.updateDoc(r(),...a)):Promise.resolve()},delete:()=>ack(F.deleteDoc(r()))}}};
/* 照片：一張一份文件，每份上限 1MB，太大就再壓小 */
async function small(b){if(b.size<9e5)return b;const im=await createImageBitmap(b),c=document.createElement('canvas');for(const[k,z]of[[1,.75],[.8,.72],[.6,.7]]){c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);const o=await new Promise(r=>c.toBlob(r,'image/jpeg',z));if(o.size<9e5)return o}throw Error('big')}
const urls={},busy={};
async function keep(id,b){await ack(F.setDoc(F.doc(store,'photos/'+id),{b:F.Bytes.fromUint8Array(new Uint8Array(await b.arrayBuffer()))}));urls[id]=URL.createObjectURL(b)}
const assets={upload:async b=>{b=await small(b);const id=[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join('');await keep(id,b);return{id}}};
async function load(id){await login;const r=F.doc(store,'photos/'+id);let d=await F.getDocFromCache(r).catch(()=>null);if(!d?.exists())d=await F.getDoc(r);if(!d.exists())throw Error('none');return URL.createObjectURL(new Blob([d.data().b.toUint8Array()],{type:'image/jpeg'}))}
window.kPhoto=id=>{if(urls[id])return urls[id];busy[id]??=load(id).then(u=>{urls[id]=u;for(const i of document.querySelectorAll('img[src$="#'+id+'"]'))i.src=u},()=>{for(const i of document.querySelectorAll('img[src$="#'+id+'"]'))i.dispatchEvent(new Event('error'));setTimeout(()=>delete busy[id],15000)});return BLANK+id};
window.claude={use:async n=>n==='db'?(await login,db):n==='assets'?(await login,assets):null};

/* 輸入密碼的畫面 */
const css=document.createElement('style');css.textContent=`#kl{position:fixed;inset:0;z-index:50;background:#ffd5e0;display:grid;place-items:center;padding:24px}#kl form{width:100%;max-width:340px;background:#fff;border-radius:30px;padding:26px 22px 24px;display:grid;gap:14px;text-align:center;box-shadow:0 8px 26px #46344c26}#kl img{width:150px;margin:-96px auto 0}#kl b{font-weight:400;font-size:24px}#kl input[type=password]{width:100%;min-height:54px;font:inherit;font-size:18px;text-align:center;border:2.5px solid #b79dbd;border-radius:18px;background:#fff;color:inherit}#kl button,#kl label{display:block;min-height:54px;line-height:50px;font:inherit;line-height:49px;font-size:19px;border:2.5px solid #46344c;border-radius:18px;background:#fff0b3;color:#46344c;cursor:pointer}#kl button:disabled{opacity:.5}#kl p{margin:0;color:#c7376b;min-height:1.5em}#kl .sk{background:#fff;border-color:#b79dbd;font-size:16px}#kl .u{position:absolute;opacity:0;pointer-events:none;width:1px;height:1px}`;document.head.append(css);
const card=h=>{let k=$('kl');if(!k){k=document.createElement('div');k.id='kl';document.body.append(k)}k.innerHTML='<form novalidate><img src="img/pig-cook.webp" alt="">'+h+'</form>';k.querySelector('form').onsubmit=e=>e.preventDefault();return k};
const WHY={'auth/too-many-requests':'試太多次了，等幾分鐘再試','auth/network-request-failed':'沒有網路，連上再試'};
function ask(){const k=card('<b>輸入小廚房密碼</b><input class="u" type="email" autocomplete="username" value="'+MAIL+'" tabindex="-1" aria-hidden="true" readonly><input type="password" autocomplete="current-password" aria-label="密碼" required><button>打開小廚房</button><p role="alert"></p>'),f=k.querySelector('form'),b=k.querySelector('button'),p=k.querySelector('p');
 f.onsubmit=async e=>{e.preventDefault();const v=k.querySelector('[type=password]').value;if(!v)return;b.disabled=true;p.textContent='';try{await A.signInWithEmailAndPassword(auth,MAIL,v)}catch(x){b.disabled=false;p.textContent=WHY[x?.code]||'密碼不對，再打一次'}}}
/* 第一次打開還沒有資料，或網址加 #restore：放入備份檔 */
async function restore(){const k=card('<b>把原本的菜單搬進來</b><label>選備份檔<input type="file" accept=".json,application/json" hidden></label><button type="button" class="sk">先不用</button><p role="alert"></p>'),p=k.querySelector('p');
 k.querySelector('.sk').onclick=()=>k.remove();
 k.querySelector('[type=file]').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text());if(j.app!=='kitchen')throw 0;const ph=Object.entries(j.photos||{}).filter(([i])=>/^[\w-]{6,80}$/.test(i)),ds=Object.entries(j.docs||{}).filter(([i,d])=>/^(dishes|orders|shop)\/[\w-]{1,80}$/.test(i)&&d&&typeof d==='object');
  k.querySelector('label').hidden=k.querySelector('.sk').hidden=true;p.style.color='inherit';let n=0;const t=ph.length+ds.length,step=()=>p.textContent='搬家中 '+ ++n+' / '+t;
  for(const[i,b]of ph){const u=Uint8Array.from(atob(b),c=>c.charCodeAt(0));await F.setDoc(F.doc(store,'photos/'+i),{b:F.Bytes.fromUint8Array(u)});step()}
  for(let i=0;i<ds.length;i+=100){const w=F.writeBatch(store);for(const[x,d]of ds.slice(i,i+100)){w.set(F.doc(store,x),clean(d));step()}await w.commit()}
  if(location.hash==='#restore')history.replaceState(null,'',location.pathname);location.reload()}catch(x){k.querySelector('label').hidden=k.querySelector('.sk').hidden=false;p.style.color='';p.textContent=x?.code?'沒搬完，連上網路再選一次':'這不是小廚房的備份檔'}}}
(async()=>{
 if(!cfg?.apiKey){card('<b>小廚房還在準備</b><p>資料庫還沒接好</p>');return}
 try{const[a,u,f]=await Promise.all(['app','auth','firestore'].map(n=>import(V+n+'.js')));A=u;F=f;const app=a.initializeApp(cfg);auth=u.getAuth(app);
  try{store=f.initializeFirestore(app,{localCache:f.persistentLocalCache({tabManager:f.persistentMultipleTabManager()})})}catch{store=f.getFirestore(app)}
 }catch{card('<b>打不開</b><p>沒有網路，連上再試</p><button type="button">再試一次</button>').querySelector('button').onclick=()=>location.reload();return}
 let first=true;A.onAuthStateChanged(auth,async u=>{if(!u){first=false;ask();return}$('kl')?.remove();ready();
  if(location.hash==='#restore'){restore();return}
  try{const e=await Promise.all(['dishes','orders'].map(c=>F.getDocsFromServer(F.query(F.collection(store,c),F.limit(1)))));if(e.every(s=>s.empty))restore()}catch{}})
})();
})();
