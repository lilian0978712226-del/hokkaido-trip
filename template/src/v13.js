/* ===== v13：旅途小遊戲（御神籤、拍照任務扭蛋、雪景搖搖、今日全破＋地區章） ===== */
(function(){
 const $=s=>document.querySelector(s);
 const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}};
 const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
 const toast=m=>{if(window.toast)window.toast(m)};
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const D=(typeof days!=='undefined'&&days)||[];
 const jpDate=()=>{const n=new Date(Date.now()+9*3600e3);return n.toISOString().slice(0,10);};
 const tripIdx=()=>{const t=jpDate();const i=D.findIndex(d=>d.date===t);if(i>=0)return i;if(D.length&&t<D[0].date)return -1;return D.length?99:-1;};
 const seeded=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return((h>>>0)%100000)/100000;};};
 const sym=id=>document.getElementById(id)?id:'i-maru';

 /* ---------- 共用：彈出視窗 ---------- */
 const sh=document.createElement('div');sh.className='cs-sheet g-sheet';sh.hidden=true;document.body.appendChild(sh);
 const open=html=>{sh.innerHTML=html;sh.hidden=false;document.body.classList.add('cs-open');};
 const close=()=>{sh.hidden=true;document.body.classList.remove('cs-open');sh.innerHTML='';};
 sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('.g-close'))close();});

 /* ---------- 共用：搖手機 ---------- */
 let motionOK=false;const shakeFns=new Set();let lastShake=0;
 let motionAsked=false,lastA=null;
 function onMotion(e){const a=e.accelerationIncludingGravity||e.acceleration;if(!a)return;const v=[a.x||0,a.y||0,a.z||0];
  if(lastA){const d=Math.abs(v[0]-lastA[0])+Math.abs(v[1]-lastA[1])+Math.abs(v[2]-lastA[2]);if(d>22&&Date.now()-lastShake>700){lastShake=Date.now();shakeFns.forEach(f=>f());}}lastA=v;}
 function askMotion(){return Promise.resolve(false);if(motionOK)return Promise.resolve(true);
  const DM=window.DeviceMotionEvent;if(!DM)return Promise.resolve(false);
  if(typeof DM.requestPermission!=='function'){motionOK=true;window.addEventListener('devicemotion',onMotion);return Promise.resolve(true);}
  if(motionAsked&&!motionOK)return Promise.resolve(false);motionAsked=true;
  return DM.requestPermission().then(r=>{if(r==='granted'){motionOK=true;window.addEventListener('devicemotion',onMotion);document.querySelectorAll('.shake-on').forEach(x=>x.remove());toast('開好了！搖一搖手機試試看');return true;}toast('沒有開啟動作感應，可以用手指點雪景');return false;}).catch(()=>false);}
 

 /* ---------- 入口：旅途小遊戲 ---------- */
 function funRow(){const fp=document.getElementById('footprints');if(!fp)return;if(fp.querySelector('.fun-row'))return;
  const h=fp.querySelector('h2');if(h)[...h.childNodes].forEach(n=>{if(n.nodeType===3&&/點亮北海道/.test(n.textContent))n.textContent='北海道遊樂園';});
  const row=document.createElement('div');row.className='fun-row';
  const B=(g,ic,t,bg,id)=>`<button type="button" class="fun-b" data-g="${g}" style="--bg:${bg}"><span class="fun-c">${ic}<em class="fun-badge" id="${id}" hidden></em></span><b>${t}</b></button>`;
  row.innerHTML=`<p class="fun-t">✦ 點一下玩玩看 ✦</p><div class="fun-btns">${B('omi',OMI_IC(),'御神籤','#FDE3E3','gOmiSub')}${B('gacha',GACHA_IC(),'拍照扭蛋','#E4F0FA','gGachaSub')}${B('album',ALB_IC(),'旅途相冊','#E6F3E2','gAlbumSub')}${B('book',BOOK_IC(),'蓋章簿','#FFF1C9','gBookSub')}</div>`;
  const card=fp.querySelector('.fp-card');(card||h).after(row);
  row.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const k=b.dataset.g;
   if(!RM){b.classList.remove('boing');void b.offsetWidth;b.classList.add('boing');}
   ({omi:omikuji,album:album,gacha:gacha,book:stampBook})[k]();});}
 const badge=(id,t)=>{const e=document.getElementById(id);if(!e)return;e.hidden=!t;e.textContent=t||'';};
 function BOOK_IC(){return '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#p-book"></use></svg>';}
 function OMI_IC(){return '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#p-omi"></use></svg>';}
 function ALB_IC(){return '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#p-album"></use></svg>';}
 function GACHA_IC(){return '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#p-gacha"></use></svg>';}

 /* ---------- 1. 今日御神籤（每支手機抽到不一樣、可分享、大吉有動畫） ---------- */
 const OD={
  pre:{yi:['準備發熱衣和暖暖包','去監理站辦駕照日文譯本','每天想一次北海道','把螃蟹的日文「カニ」練到很標準','先練習在冷凍庫前面站五分鐘','把行李箱擦乾淨迎接戰利品','偷看一次網站倒數'],ji:['先買太多衣服（北海道 UNIQLO 比較便宜）','出發前一天才開始收行李','現在就開始減肥（沒用的，會吃回來）','把護照放在「很安全的地方」然後忘記在哪'],lu:['暖暖包','日文譯本','護照','行李箱']},
  post:{yi:['整理旅行照片','偷偷計畫下一次旅行','把伴手禮分完再偷吃一個','對著照片說「好想回去」'],ji:['打開行李箱發現白色戀人被壓扁','量體重','看自己的信用卡帳單','跟沒去的朋友說「其實也還好啦」'],lu:['旅途相冊','剩下的日圓硬幣','白色戀人','行李箱']},
  d:[
   {yi:['在飛機上先想好宵夜拉麵要加什麼','踏出機場第一口冷空氣大喊「好冷！」','在 UNIQLO 買發熱衣當場穿上','到飯店先在床上滾一圈','對著第一片雪花許願','跟陳肥肥說「我們到北海道了耶」十次'],ji:['拉麵吃到忘記今天才剛到','在機場就把行李箱塞滿','取車時太興奮忘記拍車子原本的刮痕','把第一天的力氣全部用完'],lu:['大炸蝦','剛拆封的發熱衣','租車鑰匙','機場的熱咖啡']},
   {yi:['在雪地上躺下來畫雪天使','坐雪盆滑下去，尖叫音量不限','搭纜車看百萬夜景偷偷許願','夜聖代先拍照再吃','在雪裡用手指寫兩人的名字','烤羊肉吃到全身都是羊肉味'],ji:['嘴巴張開滑雪盆（會吃到雪）','烤羊肉聊到忘記翻面','在夜景前說「台北也差不多」','忘記擦掉眼鏡上的霧氣就拍照'],lu:['雪盆','暖暖包','纜車票','夜聖代']},
   {yi:['在市場跟螃蟹對看三秒再決定','等蒸汽鐘「嗚～」那一刻一起錄影','甜點吃第二輪（有另一個胃）','在運河邊假裝在拍電影','在八音盒堂挑一首當今天的主題曲','海鮮丼先拍照再吃（但不要拍太久）'],ji:['在玻璃店轉身太大力','運河邊拍照後退一步（後面是河）','跟海鷗搶食物','看到第五家甜點店還說「最後一家」'],lu:['海膽','八音盒','玻璃小杯','蒸汽鐘的蒸氣']},
   {yi:['在神宮抽到大吉就收好','在展望台假裝自己是跳台滑雪選手','在白色戀人公園吃餅乾吃到笑','狸小路逛到腳痠再多逛一條','可麗餅點最貴的那個','對神社的鴿子說早安'],ji:['在狸小路說「最後一家」超過三次','可麗餅邊走邊吃，奶油掉到外套上','在展望台往下看太久（腳會軟）','在神社大聲喧嘩'],lu:['御守','可麗餅','白色戀人','狸小路的燈']},
   {yi:['在白鬚瀑布前拍一張明信片構圖','情人節跟陳肥肥說一句平常不好意思說的話','在牧場喝牛奶喝出白鬍子','在青池前安靜三秒','雪地開車開得比蝸牛還穩','跟美瑛的樹說「你好上相」'],ji:['在青池前說「好像也還好」','雪地開快車（美瑛的路很會滑）','情人節忘記是情人節','在青池旁邊走太快滑倒'],lu:['鮮奶','愛心形狀的雪','聖誕樹','巧克力']},
   {yi:['跟企鵝用一樣的姿勢走路','找出最胖的企鵝幫牠取名字','晚上吃天金比較誰點的菜比較好吃','對北極熊揮手（牠可能不會理你）','買一個企鵝周邊當作今天的紀念','在動物園門口拍「我們來了」的照片'],ji:['跟北極熊比賽誰比較耐冷','企鵝散步時擋在牠們前面（牠們有行程）','把企鵝的屁股照片設成手機桌布（其實可以）','在動物園講「好想吃烤肉」'],lu:['企鵝玩偶','毛帽','動物園門票','旭川拉麵']},
   {yi:['在牧場吃冰淇淋就算零下也要吃','看湖景發呆十分鐘什麼都不想','泡溫泉泡到變成紅通通的章魚','穿浴衣在旅館裡走來走去','溫泉後喝一瓶冰牛奶（傳統）','在湖邊對遠方大喊一個願望'],ji:['泡完溫泉馬上去外面拍照（會秒結冰）','浴衣穿反（右邊先包，左邊蓋在上面才對）','在溫泉裡游泳','吃太飽才去泡溫泉'],lu:['溫泉蛋','浴衣','瓶裝牛奶','湖邊的風']},
   {yi:['在地獄谷找小鬼合照比誰比較兇','還車前幫車子拍一張謝謝它的照片','最後一晚把行李箱好好整理一次','海鮮午餐點最想吃的那個，不要省','跟小鬼說「謝謝你沒有抓我」','在千歲找一家便利商店買宵夜'],ji:['在地獄谷說「好香喔」（是硫磺味）','還車前忘記加滿油','把行李箱塞到關不起來','在地獄谷亂丟垃圾（小鬼會生氣）'],lu:['小鬼吊飾','加滿油的車','空的行李箱角落','還車收據']},
   {yi:['在新千歲機場掃最後一輪伴手禮','先辦退稅再託運（綠燈綠燈綠燈）','在飛機上一起看這趟的照片','吃最後一碗拉麵當作告別','撕票根撕得很漂亮','跟北海道說「我還會再來」'],ji:['把免稅品塞進託運行李','說「我不想回家」超過五次（四次可以）','在機場買到超重','睡過頭錯過飛機（不要！）'],lu:['白色戀人','登機證票根','退稅綠燈','剩下的日圓']}
  ],
  any:{yi:['對路邊的雪人說早安','今天多喝一杯熱可可','找一個長得像臉的東西','在便利商店買一個沒吃過的東西','幫對方拍一張很美的照片','在車上一起大聲唱歌'],ji:['手機電量低於 20% 還不充電','在結冰路上邊走邊滑手機','出門忘記帶暖暖包','穿太少逞強說不冷','吃太飽錯過下一攤']}
 };
 const LV=[['大吉',22,['今天會好運到發光！','運氣滿點，螃蟹都會自己跳進碗裡','神明今天特別罩你','今天做什麼都會順順的','好運多到可以分給陳肥肥']],
  ['中吉',24,['好事會一件一件來','今天適合多吃一點','小小的驚喜在轉角等你','運氣不錯，可以大膽一點']],
  ['小吉',20,['小小的幸運藏在路邊','平凡的一天也會有好吃的','今天適合慢慢來','好運正在加熱中']],
  ['吉',16,['平平順順就是福','普通的好運，最穩','今天不會出包，很棒']],
  ['末吉',13,['先慢後好，越晚越開心','早上普通，晚餐會很好吃','好運塞車中，晚點到']],
  ['凶',5,['別擔心！把籤綁起來就沒事了','凶到底就會轉運，明天一定大吉','今天的壞運氣會被燒肉吃掉']]];
 const devId=(()=>{let d=get('hk-dev-id','');if(!d){d=Math.random().toString(36).slice(2,10);put('hk-dev-id',d);}return d;})();
 const OK='hk-omi-v2';
 function fortune(){const t=jpDate();const saved=get(OK,{})[t];if(saved)return saved;
  const r=seeded(devId+'omi'+t),i=tripIdx(),pk=a=>a[Math.floor(r()*a.length)];
  let x=r()*100,lv=LV[0];for(const l of LV){if(x<l[1]){lv=l;break;}x-=l[1];}
  const base=i>=0&&i<OD.d.length?OD.d[i]:(i<0?OD.pre:OD.post);
  const yiPool=[...base.yi,...base.yi,...OD.any.yi],jiPool=[...base.ji,...base.ji,...OD.any.ji];
  const yi1=pk(yiPool);let yi2=pk(yiPool),k=0;while(yi2===yi1&&k++<9)yi2=pk(yiPool);
  return {t,no:1+Math.floor(r()*99),lv:lv[0],msg:pk(lv[2]),yi:[yi1,yi2],ji:pk(jiPool),lu:pk(base.lu||OD.d[0].lu),day:i};}
 const NUM='〇一二三四五六七八九';const kanji=n=>n<10?NUM[n]:(n<20?'十'+(n%10?NUM[n%10]:''):NUM[Math.floor(n/10)]+'十'+(n%10?NUM[n%10]:''));
 function omiSub(){const o=get(OK,{})[jpDate()];badge('gOmiSub',o?(o.tied?'綁好':o.lv):'NEW');}
 /* 籤紙：紅色版畫風（雪丸＋格紋＋運勢直書＋五格小籤） */
 const POEM={'大吉':[['雪落北國福滿門','蟹肥湯暖好時辰','今朝萬事皆如意','吃到撐也不心疼'],['白雪紛飛映笑顏','企鵝列隊來相迎','一路順風皆大吉','好運滿滿到天明']],
  '中吉':[['慢行雪路莫心急','轉角自有好風景','熱湯一碗暖心頭','小小幸福隨身行'],['市場海鮮正當時','運河燈影映雙人','莫問前路有多遠','有吃有玩就是福']],
  '小吉':[['天寒記得多加衣','小確幸在路邊棲','抬頭看看雪中景','慢慢走也很美麗']],
  '吉':[['平平安安出門去','開開心心回家來','不求大富與大貴','只求今晚吃得好']],
  '末吉':[['早上睡眼還矇矓','午後漸漸好運來','晚餐一口好滋味','先苦後甜最開懷']],
  '凶':[['風雪雖大莫驚慌','綁好籤紙轉運忙','今日小凶明日吉','燒肉一吃全忘光']]};
 const FOOD=['吃到第三碗才算數','甜點有另一個胃','排隊的店今天很快','海鮮會特別鮮甜','宵夜才是今天重點','大方點第二份吧','熱湯先喝一口再說','便利商店有驚喜'];
 const SHOT=['逆光拍會很美','跟雪人合照大吉','今天特別上相','抓到企鵝回頭','自拍角度往上抬','背影照很有故事','雪花入鏡加分','兩人比愛心必拍'];
 const VMAP={'（':'︵','）':'︶','(':'︵',')':'︶','「':'﹁','」':'﹂','…':'︙','ー':'｜','—':'｜','-':'｜','~':'≀','～':'≀'};
 const vch=c=>VMAP[c]||c;
 /* 籤紙變化：顏色 × 花紋 × 主角，版面不變 */
 const PAL=[['#D9474F','#F9D5D6','#FFF6F4'],['#E0739A','#FBDCE7','#FFF6F9'],['#4F8DC2','#D6E7F5','#F6FAFD'],['#3F9A86','#D3EDE6','#F5FBF9'],['#8A6CC0','#E5DCF4','#FAF7FE'],['#E08A3A','#FBE3C9','#FFF9F2'],['#C9A23A','#F5E8B8','#FFFBEE']];
 const PATS=[
  (I,L,P,id)=>`<pattern id="${id}" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="36" height="36" fill="${P}"/><rect width="18" height="18" fill="${L}"/><rect x="18" y="18" width="18" height="18" fill="${L}"/></pattern>`,
  (I,L,P,id)=>`<pattern id="${id}" width="32" height="20" patternUnits="userSpaceOnUse"><rect width="32" height="20" fill="${P}"/><g fill="none" stroke="${L}" stroke-width="2.4"><path d="M-16 20a16 16 0 0 1 32 0M16 20a16 16 0 0 1 32 0M0 10a16 16 0 0 1 32 0"/><path d="M-10 20a10 10 0 0 1 20 0M22 20a10 10 0 0 1 20 0M6 10a10 10 0 0 1 20 0"/></g></pattern>`,
  (I,L,P,id)=>`<pattern id="${id}" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="${P}"/><circle cx="6.5" cy="6.5" r="4.2" fill="${L}"/><circle cx="19.5" cy="19.5" r="4.2" fill="${L}"/></pattern>`,
  (I,L,P,id)=>`<pattern id="${id}" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="${P}"/><g stroke="${L}" stroke-width="2.2" stroke-linecap="round"><path d="M15 6v18M7 10.5l16 9M7 19.5l16-9"/></g><circle cx="0" cy="0" r="2" fill="${L}"/><circle cx="30" cy="30" r="2" fill="${L}"/></pattern>`,
  (I,L,P,id)=>`<pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="24" height="24" fill="${P}"/><rect width="10" height="24" fill="${L}"/></pattern>`,
  (I,L,P,id)=>`<pattern id="${id}" width="28" height="48" patternUnits="userSpaceOnUse"><rect width="28" height="48" fill="${P}"/><g fill="none" stroke="${L}" stroke-width="2.2"><path d="M0 12L14 0 28 12M0 12L14 24 28 12M0 36L14 24 28 36M0 36L14 48 28 36"/><path d="M14 0v48M0 12h28M0 36h28"/></g></pattern>`,
  (I,L,P,id)=>`<pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${P}"/><g fill="${L}">${[0,72,144,216,288].map(a=>`<circle cx="${(10+Math.sin(a*Math.PI/180)*4.4).toFixed(1)}" cy="${(10-Math.cos(a*Math.PI/180)*4.4).toFixed(1)}" r="3.6"/>`).join('')}${[0,72,144,216,288].map(a=>`<circle cx="${(30+Math.sin(a*Math.PI/180)*4.4).toFixed(1)}" cy="${(30-Math.cos(a*Math.PI/180)*4.4).toFixed(1)}" r="3.6"/>`).join('')}</g></pattern>`];
 const W='#fff';
 const CHARS=[
  I=>`<path d="M28 18c26 6 54 20 70 36" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M28 18c26 6 54 20 70 36" stroke="${I}" stroke-width="9" stroke-linecap="round" fill="none"/><ellipse rx="62" ry="56" fill="#fff"/><ellipse rx="56" ry="50" fill="${I}"/><path d="M-52 2c-18 4-26 18-22 30 12-4 22-14 24-26Z M52 2c18 4 26 18 22 30-12-4-22-14-24-26Z" fill="${I}" stroke="#fff" stroke-width="4" paint-order="stroke"/><circle cx="-18" cy="-6" r="8" fill="#fff"/><circle cx="18" cy="-6" r="8" fill="#fff"/><circle cx="-18" cy="-6" r="3.4" fill="${I}"/><circle cx="18" cy="-6" r="3.4" fill="${I}"/><path d="M-7 6h14L0 15Z" fill="#fff"/><ellipse cx="-34" cy="12" rx="8" ry="4.5" fill="#fff" opacity=".55"/><ellipse cx="34" cy="12" rx="8" ry="4.5" fill="#fff" opacity=".55"/><path d="M-16 -50c4-12 14-14 16-4 4-10 14-8 14 4" fill="${I}" stroke="#fff" stroke-width="3" paint-order="stroke"/>`,
  I=>`<ellipse cy="4" rx="54" ry="62" fill="#fff"/><ellipse cy="4" rx="48" ry="56" fill="${I}"/><ellipse cy="16" rx="32" ry="38" fill="#fff"/><path d="M-48 0c-16 10-20 26-14 36 10-6 16-18 16-30Z M48 0c16 10 20 26 14 36-10-6-16-18-16-30Z" fill="${I}" stroke="#fff" stroke-width="4" paint-order="stroke"/><circle cx="-15" cy="-18" r="6" fill="#fff"/><circle cx="15" cy="-18" r="6" fill="#fff"/><circle cx="-15" cy="-18" r="2.8" fill="${I}"/><circle cx="15" cy="-18" r="2.8" fill="${I}"/><path d="M-8 -8h16L0 2Z" fill="${I}"/><ellipse cx="-24" cy="2" rx="6" ry="3.5" fill="${I}" opacity=".35"/><ellipse cx="24" cy="2" rx="6" ry="3.5" fill="${I}" opacity=".35"/>`,
  I=>`<g stroke="#fff" stroke-width="4" paint-order="stroke"><path d="M-46 -6c-22-10-32-34-22-46 6 10 18 10 22 2 4 14-2 30 0 44Z M46 -6c22-10 32-34 22-46-6 10-18 10-22 2-4 14 2 30 0 44Z" fill="${I}"/><path d="M-40 34l-24 18M-34 42l-18 22M40 34l24 18M34 42l18 22" stroke="${I}" stroke-width="7" stroke-linecap="round"/></g><ellipse cy="10" rx="56" ry="42" fill="#fff"/><ellipse cy="10" rx="50" ry="36" fill="${I}"/><circle cx="-16" cy="-36" r="11" fill="#fff" stroke="${I}" stroke-width="5"/><circle cx="16" cy="-36" r="11" fill="#fff" stroke="${I}" stroke-width="5"/><circle cx="-16" cy="-36" r="4" fill="${I}"/><circle cx="16" cy="-36" r="4" fill="${I}"/><path d="M-16 -25v10M16 -25v10" stroke="${I}" stroke-width="5"/><path d="M-16 14q16 12 32 0" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="-30" cy="6" rx="7" ry="4" fill="#fff" opacity=".5"/><ellipse cx="30" cy="6" rx="7" ry="4" fill="#fff" opacity=".5"/>`,
  I=>`<circle cy="24" r="44" fill="#fff"/><circle cy="24" r="38" fill="${I}"/><circle cy="-26" r="31" fill="#fff"/><circle cy="-26" r="26" fill="${I}"/><path d="M-26 -36c0-22 12-32 26-32s26 10 26 32Z" fill="#fff"/><path d="M-21 -38c0-18 9-26 21-26s21 8 21 26Z" fill="${I}"/><path d="M-27 -40h54" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M-12 -48v-8M-4 -50v-10M4 -50v-10M12 -48v-8" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/><circle cy="-70" r="9" fill="${I}" stroke="#fff" stroke-width="3.5"/><circle cx="-9" cy="-24" r="3.6" fill="#fff"/><circle cx="9" cy="-24" r="3.6" fill="#fff"/><path d="M-6 -14q6 5 12 0" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/><ellipse cx="-17" cy="-16" rx="5" ry="3" fill="#fff" opacity=".5"/><ellipse cx="17" cy="-16" rx="5" ry="3" fill="#fff" opacity=".5"/><path d="M-26 0q26 10 52 0" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M18 2l6 18" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cy="20" r="4" fill="#fff"/><circle cy="36" r="4" fill="#fff"/><path d="M-38 16l-22-12M38 16l22-12" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-38 16l-22-12M38 16l22-12" stroke="${I}" stroke-width="4.5" stroke-linecap="round"/>`,
  I=>`<path d="M44 40c26 4 34-20 22-30" stroke="#fff" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M44 40c26 4 34-20 22-30" stroke="${I}" stroke-width="9" stroke-linecap="round" fill="none"/>
   <path d="M-52 -14L-46 -64-12 -44Z M52 -14L46 -64 12 -44Z" fill="${I}" stroke="#fff" stroke-width="8" stroke-linejoin="round" paint-order="stroke"/>
   <path d="M-42 -26L-40 -52-22 -42Z M42 -26L40 -52 22 -42Z" fill="#fff" opacity=".75"/>
   <ellipse cy="8" rx="62" ry="52" fill="#fff"/><ellipse cy="8" rx="56" ry="46" fill="${I}"/>
   <path d="M-30 -2q8-9 16 0M14 -2q8-9 16 0" stroke="#fff" stroke-width="4.5" stroke-linecap="round" fill="none"/>
   <path d="M-5 12h10L0 18Z" fill="#fff"/><path d="M0 18v4M-8 24q4 4 8 0 4 4 8 0" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/>
   <path d="M-22 14h-26M-22 20l-24 6M22 14h26M22 20l24 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
   <ellipse cx="-32" cy="22" rx="7" ry="4" fill="#F6B9C4"/><ellipse cx="32" cy="22" rx="7" ry="4" fill="#F6B9C4"/>
   <path d="M-12 -34l4 8M0 -36v9M12 -34l-4 8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>`,
  I=>`<circle cx="-40" cy="-38" r="18" fill="#fff"/><circle cx="40" cy="-38" r="18" fill="#fff"/><circle cx="-40" cy="-38" r="13" fill="${I}"/><circle cx="40" cy="-38" r="13" fill="${I}"/><circle cx="-40" cy="-38" r="5" fill="#fff" opacity=".6"/><circle cx="40" cy="-38" r="5" fill="#fff" opacity=".6"/><circle cy="4" r="56" fill="#fff"/><circle cy="4" r="50" fill="${I}"/><ellipse cy="22" rx="20" ry="15" fill="#fff"/><ellipse cy="15" rx="7" ry="5" fill="${I}"/><path d="M0 20v7M-8 30q8 6 16 0" stroke="${I}" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="-20" cy="-8" r="5.5" fill="#fff"/><circle cx="20" cy="-8" r="5.5" fill="#fff"/><ellipse cx="-34" cy="12" rx="7" ry="4" fill="#fff" opacity=".5"/><ellipse cx="34" cy="12" rx="7" ry="4" fill="#fff" opacity=".5"/>`,
  I=>`<g stroke="#fff" stroke-width="4" paint-order="stroke"><path d="M-44 -30c-18-2-28-12-26-20 12 0 22 6 28 12Z M44 -30c18-2 28-12 26-20-12 0-22 6-28 12Z" fill="${I}"/><path d="M-28 -46c-4-12 0-20 6-22 2 8 0 16-2 22Z M28 -46c4-12 0-20-6-22-2 8 0 16 2 22Z" fill="#fff" stroke="${I}" stroke-width="3"/></g><ellipse cy="0" rx="52" ry="50" fill="#fff"/><ellipse cy="0" rx="46" ry="44" fill="#fff" stroke="${I}" stroke-width="4"/><path d="M-30 -34c10-6 20-2 22 8-8 8-20 6-26 0Z M22 -12c8-6 18-2 20 6-6 6-16 6-20-6Z" fill="${I}"/><circle cx="-16" cy="-4" r="5" fill="${I}"/><circle cx="16" cy="-4" r="5" fill="${I}"/><ellipse cy="26" rx="30" ry="18" fill="${I}"/><ellipse cx="-10" cy="26" rx="4" ry="5" fill="#fff"/><ellipse cx="10" cy="26" rx="4" ry="5" fill="#fff"/><ellipse cx="-34" cy="8" rx="6" ry="3.5" fill="${I}" opacity=".35"/><ellipse cx="34" cy="8" rx="6" ry="3.5" fill="${I}" opacity=".35"/>`,
  I=>`<path d="M-64 26c-10 4-14 14-10 20 10-2 18-10 18-18Z M64 26c10 4 14 14 10 20-10-2-18-10-18-18Z" fill="${I}" stroke="#fff" stroke-width="4" paint-order="stroke"/><ellipse cy="8" rx="66" ry="50" fill="#fff"/><ellipse cy="8" rx="60" ry="44" fill="${I}"/><circle cx="-20" cy="-4" r="7" fill="#fff"/><circle cx="20" cy="-4" r="7" fill="#fff"/><circle cx="-19" cy="-3" r="3.4" fill="${I}"/><circle cx="21" cy="-3" r="3.4" fill="${I}"/><ellipse cy="14" rx="15" ry="10" fill="#fff"/><ellipse cy="9" rx="5" ry="3.4" fill="${I}"/><path d="M-6 16q6 5 12 0" stroke="${I}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M-14 14h-16M-14 18l-14 4M14 14h16M14 18l14 4" stroke="#fff" stroke-width="2" stroke-linecap="round"/><ellipse cx="-38" cy="14" rx="7" ry="4" fill="#fff" opacity=".5"/><ellipse cx="38" cy="14" rx="7" ry="4" fill="#fff" opacity=".5"/>`
 ];
 const varOf=f=>{const n=f.no;return {pal:f.lv==='凶'?['#6E86A3','#DCE6F0','#F6F9FC']:PAL[(n*3)%PAL.length],pat:(n*5+1)%PATS.length,ch:(n*3+Math.floor(n/8))%CHARS.length};};
 function slipSVG(f){
  const VV=varOf(f),[ink,inkL,paper]=VV.pal;
  const P=(POEM[f.lv]||POEM['吉']),poem=P[f.no%P.length];
  const cats=[['宜',f.yi[0]],['忌',f.ji],['食運',FOOD[f.no%FOOD.length]],['拍照',SHOT[(f.no*7+3)%SHOT.length]],['幸運',f.lu]];
  const V=(t,x,y,fs,step,max,colGap,anchorFill)=>{
   /* 直書不放括號和逗號（直排時位置會歪）：括號拿掉，逗號變成空一格 */
   const ch=[...String(t).replace(/\s/g,'').replace(/[）)」]/g,'').replace(/[（(「]/g,'，').replace(/[，、。,]+$/,'').replace(/^[，、。,]+/,'').replace(/[，、。,]+/g,'　')].map(vch);let o='';
   ch.forEach((c,i)=>{if(c==='　')return;const col=Math.floor(i/max),row=i%max;o+=`<text x="${x-col*colGap}" y="${y+row*step}" font-size="${fs}" text-anchor="middle" fill="${anchorFill}">${esc(c)}</text>`;});return o;};
  const poemSvg=poem.map((ln,i)=>V(ln,252-i*46,322,22,25.5,7,0,ink)).join('');
  const catSvg=cats.map(([k,v],i)=>{const x=316-i*68;const lab=k.length>1?`<text x="${x}" y="${541}" font-size="12.5" font-weight="900" text-anchor="middle" fill="#fff" letter-spacing="-.5">${k}</text>`:`<text x="${x}" y="${543}" font-size="16" font-weight="900" text-anchor="middle" fill="#fff">${k}</text>`;
   return `<path d="M${x} ${512}c-3 6-16 9-16 22a16 14 0 0 0 32 0c0-13-13-16-16-22Z" fill="${ink}"/><path d="M${x-9} ${526}q9-5 18 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>${lab}${V(v,x+8,570,14,15.2,8,16,ink)}`;}).join('');
  const plum=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" stroke="${ink}" stroke-width="1.6">${[0,72,144,216,288].map(a=>`<circle cx="${(Math.sin(a*Math.PI/180)*7).toFixed(1)}" cy="${(-Math.cos(a*Math.PI/180)*7).toFixed(1)}" r="6"/>`).join('')}<circle r="3.4" fill="${inkL}"/><path d="M0 0l0-4M0 0l3.5 2M0 0l-3.5 2" stroke="${ink}" stroke-width="1"/></g>`;
  const rays=[-62,-40,-18,18,40,62].map(a=>{const r=a*Math.PI/180;return `<path d="M${(180+Math.sin(r)*88).toFixed(1)} ${(122-Math.cos(r)*88).toFixed(1)}L${(180+Math.sin(r)*104).toFixed(1)} ${(122-Math.cos(r)*104).toFixed(1)}" stroke="${ink}" stroke-width="7" stroke-linecap="round"/>`;}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 720" font-family="'Huninn','PingFang TC','Noto Sans TC','Hiragino Sans',sans-serif" font-weight="900">
   <defs>${PATS[VV.pat](ink,inkL,paper,'ckr'+f.no)}
   <filter id="grn${f.no}"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.45 1.1"/><feComposite in="SourceGraphic" operator="in"/></filter>
   <clipPath id="hdr${f.no}"><rect x="26" y="40" width="308" height="160"/></clipPath></defs>
   <rect width="360" height="720" rx="18" fill="${paper}"/>
   <g filter="url(#grn${f.no})">
   <rect x="9" y="9" width="342" height="702" rx="12" fill="none" stroke="${ink}" stroke-width="5"/><rect x="18" y="18" width="324" height="684" rx="6" fill="none" stroke="${ink}" stroke-width="1.6"/>
   <circle cx="180" cy="28" r="6" fill="#fff" stroke="${ink}" stroke-width="1.6"/>
   <g clip-path="url(#hdr${f.no})"><rect x="26" y="40" width="308" height="160" fill="url(#ckr${f.no})" opacity=".85"/></g>
   ${rays}
   <g transform="translate(180 128)">${CHARS[VV.ch](ink)}</g>
   <g transform="translate(272 50)"><rect width="54" height="54" rx="8" fill="${ink}" stroke="#fff" stroke-width="3"/><rect x="5" y="5" width="44" height="44" rx="4" fill="none" stroke="#fff" stroke-width="1.4"/><text x="27" y="25" font-size="15" text-anchor="middle" fill="#fff">北海</text><text x="27" y="43" font-size="15" text-anchor="middle" fill="#fff">道籤</text></g>
   <rect x="26" y="206" width="308" height="74" fill="${ink}"/>
   <g stroke="#fff" stroke-width="1" opacity=".22" fill="none">${Array.from({length:9},(_,k)=>`<path d="M${30+k*36} 280a18 18 0 0 1 36 0M${30+k*36} 268a18 18 0 0 1 36 0"/>`).join('')}</g>
   ${plum(52,226,1)}${plum(74,256,.85)}${plum(308,238,1)}
   <text x="180" y="263" font-size="${f.lv.length>1?54:62}" text-anchor="middle" fill="#fff" letter-spacing="6">${f.lv}</text>
   <g transform="translate(312 330)"><path d="M0 -26L24 0 0 26-24 0Z" fill="${ink}" stroke="#fff" stroke-width="2.5"/><text x="0" y="8" font-size="22" text-anchor="middle" fill="#fff">運</text></g>
   <g transform="translate(312 384)"><path d="M0 -26L24 0 0 26-24 0Z" fill="${ink}" stroke="#fff" stroke-width="2.5"/><text x="0" y="8" font-size="22" text-anchor="middle" fill="#fff">勢</text></g>
   <path d="M36 494H324" stroke="${ink}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray=".1 9"/>
   </g>
   <g text-rendering="geometricPrecision">
   ${poemSvg}
   ${V(`第${kanji(f.no)}番`,48,320,15,19,9,0,ink)}
   ${catSvg}
   <text x="180" y="696" font-size="11.5" text-anchor="middle" fill="${ink}" opacity=".8" letter-spacing="2">北海道雪日記・${f.t.slice(5).replace('-','/')}・明天再來抽</text>
   </g></svg>`;}
 function slip(f){return `<div class="omi-slip omi-slip2 lv-${f.lv}" role="img" aria-label="${esc(`第${f.no}番 ${f.lv}：${f.msg}。宜：${f.yi[0]}；忌：${f.ji}；幸運小物：${f.lu}`)}">${slipSVG(f)}<p class="omi-msg2">${esc(f.msg)}</p></div>`;}
 function after(f){return f.lv==='凶'?`<div class="omi-acts"><button type="button" class="omi-tie">把籤綁起來</button></div>`:'';}
 function party(st){if(RM)return;const fx=document.createElement('div');fx.className='omi-fx';fx.setAttribute('aria-hidden','true');
  fx.innerHTML='<i class="ray"></i>'+Array.from({length:26},(_,k)=>`<span class="pt" style="left:${(k*37)%100}%;--d:${(k%7)*.12}s;--x:${(k%5-2)*24}px;--s:${.7+(k%4)*.15}"></span>`).join('')+Array.from({length:10},(_,k)=>`<em style="left:${8+k*9}%;top:${18+(k*23)%50}%;--d:${(k%5)*.18}s">✦</em>`).join('');
  st.appendChild(fx);setTimeout(()=>fx.remove(),4200);
  try{const C=window.AudioContext||window.webkitAudioContext;const c=new C();[1047,1319,1568,2093].forEach((h,k)=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=h;const t0=c.currentTime+k*.11;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.1,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+.5);o.connect(g).connect(c.destination);o.start(t0);o.stop(t0+.55);});}catch(e){}
  if(navigator.vibrate)navigator.vibrate([30,40,30]);}
 function show(f,anim){const st=sh.querySelector('.omi-stage');if(!st)return;st.innerHTML=slip(f)+after(f);const s=st.querySelector('.omi-slip');
  if(anim){s.classList.add('unfold');if(f.lv==='大吉'){s.classList.add('gold');party(st);}}
  const _sb=st.querySelector('.omi-share');if(_sb)_sb.addEventListener('click',()=>shareOmi(f));
  const tie=st.querySelector('.omi-tie');
  const tiedView=animT=>{const w=document.createElement('div');w.className='omi-rope'+(animT&&!RM?' anim':'');w.innerHTML='<svg viewBox="0 0 300 120" aria-hidden="true"><path d="M6 30Q150 60 294 30" fill="none" stroke="#B98A5A" stroke-width="4" stroke-linecap="round"/><path d="M8 34Q150 64 292 34" fill="none" stroke="#D9B98A" stroke-width="1.5" stroke-dasharray="4 5"/><g class="knot" transform="translate(150 45)"><path d="M-7 -6c5 4 9 4 14 0M-7 6c5-4 9-4 14 0" stroke="#5B4B43" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="-6" y="0" width="12" height="62" rx="2.5" fill="#FFFDF6" stroke="#5B4B43" stroke-width="2.2"/><text x="0" y="22" text-anchor="middle" font-size="11" font-weight="900" fill="#7E8FA3">凶</text><path d="M-3 30h6M-3 38h6M-3 46h6" stroke="#D8CBC0" stroke-width="1.4"/></g><g fill="#F7B6C6"><circle cx="70" cy="44" r="4"/><circle cx="230" cy="44" r="4"/></g></svg><p>籤綁好了，厄運退散！明天一定大吉 ✨</p>';s.replaceWith(w);if(tie)tie.remove();};
  if(f.tied){tiedView(false);return;}
  if(tie)tie.addEventListener('click',()=>{const o=get(OK,{});if(o[f.t]){o[f.t].tied=1;put(OK,o);}f.tied=1;
   if(RM){tiedView(true);return;}s.classList.add('tied');tie.disabled=true;setTimeout(()=>tiedView(true),700);toast('綁起來了，明天一定大吉！');});}
 function omikuji(){
  const f=fortune(),drawn=!!get(OK,{})[f.t];
  open(`<div class="cs-panel g-panel" role="dialog" aria-modal="true" aria-label="今日御神籤"><h3>今日御神籤</h3>
   <div class="omi-stage">${drawn?'':`<div class="omi-box" id="omiBox"><svg viewBox="0 0 120 150" aria-hidden="true"><image href="@@b-omi@@" width="120" height="150"/><text x="60" y="80" text-anchor="middle" font-size="12" font-weight="900" fill="#C0675B">御</text><text x="60" y="97" text-anchor="middle" font-size="12" font-weight="900" fill="#C0675B">神籤</text></svg><i class="omi-stick" hidden></i></div>
   <p class="g-hint">點下面按鈕抽籤</p><button type="button" class="cs-save g-go" id="omiGo">抽籤</button>`}</div>
   <div class="cs-btns"><button type="button" class="g-close g-x">關閉</button></div></div>`);
  if(drawn){show(f,false);return;}
  const go=()=>{const b=$('#omiBox');if(!b||b.dataset.busy)return;b.dataset.busy=1;shakeFns.delete(go);
   const fin=()=>{const o=get(OK,{});o[f.t]=f;put(OK,o);omiSub();show(f,true);};
   if(RM){fin();return;}b.classList.add('shaking');setTimeout(()=>{b.classList.remove('shaking');const s=b.querySelector('.omi-stick');s.hidden=false;s.textContent=f.no;s.classList.add('pop');setTimeout(fin,900);},1300);};
  shakeFns.add(go);
  $('#omiGo').addEventListener('click',()=>{askMotion();go();});
 }
 async function shareOmi(f){
  try{const svg=slipSVG(f).replace('<svg ','<svg width="1080" height="2160" ');const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const img=new Image();img.src=url;await img.decode();
   const c=document.createElement('canvas');c.width=1080;c.height=2160;const x=c.getContext('2d');x.drawImage(img,0,0,1080,2160);await new Promise(r=>setTimeout(r,250));x.clearRect(0,0,1080,2160);x.drawImage(img,0,0,1080,2160);URL.revokeObjectURL(url);
   const blob=await new Promise(r=>c.toBlob(r,'image/png'));const file=new File([blob],`omikuji-${f.t}.png`,{type:'image/png'});
   try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'今日御神籤',text:`我今天抽到「${f.lv}」！`});return;}}catch(e){return;}
   const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('已存成圖片');
  }catch(e){toast('這支手機無法直接存圖，請用截圖分享');}}
 window.hkPreviewOmi=(lv,no)=>{const f=Object.assign({},fortune());if(no)f.no=no;f.lv=lv||'大吉';f.msg=(LV.find(l=>l[0]===f.lv)||LV[0])[2][0];open('<div class="cs-panel g-panel"><h3>今日御神籤</h3><div class="omi-stage"></div><div class="cs-btns"><button type="button" class="g-close g-x">關閉</button></div></div>');show(f,true);};
 omiSub();

 /* ---------- 2. 拍照扭蛋（任務＋搞笑姿勢）＋旅途相冊 ---------- */
 const MIS=['和路邊的雪人合照','拍兩個人在雪地上的腳印','拍蒸汽鐘冒煙的瞬間','在運河邊拍兩人背影','找一個可愛的人孔蓋','拍企鵝走路的屁股','找一隻雪地裡的小鳥','拍一張車窗外的雪景','自拍時呼出白色霧氣','拍雪中的自動販賣機','拍一棵掛滿雪的樹','自己堆一個迷你雪人合照','找一個「北海道限定」的招牌','拍下今天最漂亮的天空','兩人在地標前比同一個手勢','拍溫泉冒出來的熱氣','拍一根亮晶晶的冰柱','找一個北海道形狀的東西','幫租來的車拍雪中英姿','拍一張可愛的車站站名牌','找一個寫著「熊」或「鹿」的標誌','在纜車上拍窗外夜景','戴手套跟對方擊掌拍下來','拍一張兩人的影子',
  '拍燒肉在烤網上滋滋叫','把螃蟹舉到臉旁邊比大小','拍一碗湯咖哩的正上方','拍冰淇淋在雪地背景前','找一個寫錯的中文標示','拍便利商店的熱食櫃','拍一杯熱飲冒煙','找一個長得像臉的東西','拍一張狸小路的燈海','和一個招財貓合照','拍一隻會動的動物（不是企鵝）','拍雪地裡的一串動物腳印','在白鬚瀑布前拍一張明信片構圖','拍青池的顏色','拍一張「好冷」的表情','拍兩個人的手套疊在一起','拍兩杯飲料乾杯','拍飯店房間窗外的景色','拍浴衣穿好的樣子','和地獄谷的小鬼像合照','拍溫泉蛋剝開的瞬間','找一台雪中的郵筒','拍一張只有雪和天空的照片','拍屋頂上厚厚的積雪','拍一個超大的冰柱或雪牆','偷拍對方在認真吃東西','拍一張兩人在車裡的自拍','拍伴手禮堆成一座小山','拍機場的「Welcome to Hokkaido」','拍最後一張北海道的天空'];
 const POSE=['兩人假裝被雪球打中倒地','學企鵝雙手貼身走路','假裝在雪地裡游泳','一個人抬、一個人假裝被冰凍住','比出「北海道很冷」的發抖姿勢','對著螃蟹做出驚恐表情','假裝用筷子夾起整座山','把雪人當成第三個人勾肩','一起跳起來、在半空中拍到','假裝被風吹到快飛走','背對背、兩人都比愛心的一半','假裝在蒸汽鐘旁邊被蒸氣燙到','學雪丸鼓起臉頰','兩人一起做出吶喊的表情','用手比框框把風景框起來','假裝自己是雪地裡的雕像','一個人跪下獻上伴手禮','假裝在運河上划船','學北極熊站起來的樣子','用雪做兩個愛心放在眼睛前','假裝喝溫泉水喝到很滿足','兩人同時咬一支冰淇淋','假裝打翻一碗拉麵（不要真的打翻）','模仿路邊標誌上的人','把帽子蓋在對方臉上','假裝被企鵝追著跑','一個人躺雪地、一個人假裝在畫輪廓','做出超誇張的「好吃！」表情','學電視廣告舉著伴手禮微笑','假裝在雪地裡滑倒（安全第一）'];
 const PK=p=>p==='p'?POSE:MIS;
 const title=id=>{const k=id[0],i=+id.slice(1);return (PK(k)[i])||'';};
 const COL=['#F6B9C4','#FFE39A','#BFE0C8','#BFD9F2','#E3C9F0','#FFD1A8'];
 const GK='hk-gacha-v2';
 const gs=()=>{let g=get(GK,null);if(!g){g={done:{},last:{}};const o=get('hk-gacha-v1',null);if(o&&o.done)Object.keys(o.done).forEach(i=>g.done['m'+i]=o.done[i]);put(GK,g);}g.done=g.done||{};g.last=g.last||{};return g;};
 /* 照片存在手機的 IndexedDB（每個任務一張） */
 const DB=()=>new Promise((res,rej)=>{if(!window.indexedDB){rej('no idb');return;}const r=indexedDB.open('hk-album',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
 const tx=(mode,fn)=>DB().then(db=>new Promise((res,rej)=>{const t=db.transaction('photos',mode),s=t.objectStore('photos');const out=fn(s);t.oncomplete=()=>res(out&&out.result!==undefined?out.result:out);t.onerror=()=>rej(t.error);}));
 const pGet=id=>tx('readonly',s=>s.get(id));
 const pPut=(id,v)=>tx('readwrite',s=>s.put(v,id));
 const pDel=id=>tx('readwrite',s=>s.delete(id));
 const pAll=()=>DB().then(db=>new Promise((res,rej)=>{const t=db.transaction('photos','readonly'),s=t.objectStore('photos'),out={};const c=s.openCursor();c.onsuccess=()=>{const cur=c.result;if(cur){out[cur.key]=cur.value;cur.continue();}else res(out);};c.onerror=()=>rej(c.error);}));
 function shrink(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const m=1280,k=Math.min(1,m/Math.max(img.width,img.height)),w=Math.round(img.width*k),h=Math.round(img.height*k);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(url);c.toBlob(b=>b?res(b):rej('blob'),'image/jpeg',.82);};img.onerror=()=>{URL.revokeObjectURL(url);rej('img');};img.src=url;});}
 const picker=document.createElement('input');picker.type='file';picker.accept='image/*';picker.hidden=true;document.body.appendChild(picker);
 function addPhoto(id,after){picker.value='';picker.onchange=async()=>{const f=picker.files&&picker.files[0];if(!f)return;try{const b=await shrink(f);await pPut(id,{blob:b,t:Date.now()});const g=gs();g.done[id]=g.done[id]||Date.now();put(GK,g);gachaSub();toast('放進相冊了 📷');after&&after();}catch(e){toast('這張照片存不進去，換一張試試');}};picker.click();}
 const urls=[];const objURL=b=>{const u=URL.createObjectURL(b);urls.push(u);return u;};const freeURLs=()=>{while(urls.length)URL.revokeObjectURL(urls.pop());};
 function gachaSub(){const g=gs();const n=Object.keys(g.done).length;badge('gGachaSub',n?String(n):'');pAll().then(o=>badge('gAlbumSub',Object.keys(o).length?String(Object.keys(o).length):'')).catch(()=>{});}
 function pick(k){const g=gs(),L=PK(k);const all=L.map((_,i)=>k+i);const left=all.filter(id=>!g.done[id]&&id!==g.last[k]);const pool=left.length?left:all.filter(id=>id!==g.last[k]);const id=pool[Math.floor(Math.random()*pool.length)];g.last[k]=id;put(GK,g);return id;}
 /* 扭蛋機：玻璃大肚＋北海道小物扭蛋，要先投 ¥100 */
 const IT={
  penguin:'<ellipse cx="0" cy="1" rx="6.5" ry="8" fill="#4A4E63"/><ellipse cx="0" cy="3" rx="4.2" ry="5.5" fill="#fff"/><circle cx="-1.8" cy="-2.5" r=".9" fill="#fff"/><circle cx="1.8" cy="-2.5" r=".9" fill="#fff"/><path d="M-1.2 -.8h2.4L0 .8Z" fill="#F2B544"/>',
  crab:'<ellipse cx="0" cy="2" rx="7" ry="4.6" fill="#E9806C"/><circle cx="-2.5" cy="-2.6" r="1.6" fill="#fff" stroke="#5B4B43" stroke-width=".6"/><circle cx="2.5" cy="-2.6" r="1.6" fill="#fff" stroke="#5B4B43" stroke-width=".6"/><path d="M-7 0l-2.5-3M7 0l2.5-3" stroke="#E9806C" stroke-width="2" stroke-linecap="round"/>',
  snowman:'<circle cx="0" cy="3.5" r="5" fill="#fff" stroke="#9BB3C8" stroke-width=".7"/><circle cx="0" cy="-3.3" r="3.6" fill="#fff" stroke="#9BB3C8" stroke-width=".7"/><path d="M-3.4 -.5h6.8" stroke="#E07B6E" stroke-width="1.4"/><path d="M-3 -6.2h6l-1-3h-4Z" fill="#7FA6D6"/>',
  fox:'<path d="M-6.5 -5l2.5 7h8l2.5-7-4.5 2.5h-4Z" fill="#F0B27A"/><path d="M-4 2l4 4.5L4 2Z" fill="#fff"/><circle cx="-2" cy="0" r=".8" fill="#5B4B43"/><circle cx="2" cy="0" r=".8" fill="#5B4B43"/>',
  icecream:'<path d="M-3.5 0h7L0 8.5Z" fill="#E8B97A"/><path d="M-4 1C-6 -1-4-4-1.5-4 0-7.5 3.5-6.5 3-3.5 5.5-3 5.5 0 4 1Z" fill="#FFFDF6" stroke="#E3D6C9" stroke-width=".6"/>',
  ramen:'<path d="M-7 -1h14a7 6.5 0 0 1-14 0Z" fill="#E9806C"/><path d="M-5 -1.5q2.5-3 5 0t5 0" stroke="#F6D98B" stroke-width="1.4" fill="none"/><path d="M1 -2l4-6M3 -2l4-6" stroke="#B98A5A" stroke-width=".9"/>',
  melon:'<path d="M-7 0a7 7 0 0 0 14 0Z" fill="#9CCB86"/><path d="M-5.6 0a5.6 5.6 0 0 0 11.2 0Z" fill="#F7B06A"/><path d="M-2 2.4h.1M1 3.5h.1M2.8 1.6h.1" stroke="#5B4B43" stroke-width="1" stroke-linecap="round"/>',
  daruma:'<ellipse cx="0" cy="1" rx="6" ry="7" fill="#E07B6E"/><ellipse cx="0" cy="-.5" rx="3.6" ry="3.2" fill="#FFF3E8"/><circle cx="-1.3" cy="-.8" r=".7" fill="#5B4B43"/><circle cx="1.3" cy="-.8" r=".7" fill="#5B4B43"/><path d="M-2 5h4" stroke="#F6D98B" stroke-width="1"/>',
  tower:'<path d="M-4 8V-1l4-6 4 6v9Z" fill="#C97D6A"/><path d="M-4.5 -1h9" stroke="#fff" stroke-width="1.2"/><circle cx="0" cy="2" r="2.2" fill="#fff"/><path d="M-1-4.5L0-8 1-4.5" fill="#8CC7A6"/>',
  corn:'<ellipse cx="0" cy="0" rx="3.4" ry="6.8" fill="#F6D06A"/><path d="M-3.4 4c-2 2-1 4 1 4.5L0 5M3.4 4c2 2 1 4-1 4.5L0 5" fill="#9CCB86"/>',
  bear:'<circle cx="-4.2" cy="-4.5" r="2" fill="#B98A5A"/><circle cx="4.2" cy="-4.5" r="2" fill="#B98A5A"/><circle cx="0" cy="0" r="6" fill="#B98A5A"/><ellipse cx="0" cy="2" rx="2.6" ry="2" fill="#EBD3B5"/><circle cx="-2" cy="-1.2" r=".8" fill="#5B4B43"/><circle cx="2" cy="-1.2" r=".8" fill="#5B4B43"/>',
  bird:'<ellipse cx="0" cy="1" rx="6" ry="5.2" fill="#fff" stroke="#C9BDB2" stroke-width=".6"/><path d="M5 2l6 1-6 1.4" fill="#8E7A6C"/><circle cx="-1.5" cy="0" r=".7" fill="#5B4B43"/><circle cx="1.5" cy="0" r=".7" fill="#5B4B43"/><ellipse cx="-3" cy="1.8" rx="1" ry=".6" fill="#F6B9C4"/>'};
 const ITK=Object.keys(IT);
 const ICP={penguin:'i-penguin',crab:'f-crab',snowman:'i-snowcap',fox:'s-fox',icecream:'f-softcream',ramen:'f-ramen',melon:'p-berry',daruma:'d-daruma',tower:'i-clock',corn:'d-onigiri',bear:'w-bearfish',bird:'i-enaga'};
 const capSVG=(x,y,c,it,r=15,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><use href="#p-cap-${'abcdef'[Math.max(0,COL.indexOf(c))%6]}" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}"/><use href="#${ICP[it]}" x="${-r*.62}" y="${-r*.5}" width="${r*1.24}" height="${r*1.24}"/></g>`;
 function machine(){
  const rows=[[134,[34,61,88,115,142,169,192]],[111,[47,74,101,128,155,182]],[88,[60,87,114,141,168]],[66,[86,113,140]]];
  let j=0;const caps=rows.map(([y,xs])=>xs.map(x=>{const k=j++;return capSVG(x+(k%3-1)*1.5,y+(k%2)*1.5,COL[(k*5)%6],ITK[(k*7)%ITK.length],13,(k*37)%50-25);}).join('')).join('');
  const bowl='M20 38h180c6 0 10 18 10 52s-6 56-14 58H24c-8-2-14-24-14-58s4-52 10-52Z';
  return `<div class="gm" id="gaMachine"><svg class="gm-svg" viewBox="0 0 220 256" aria-hidden="true">
   <image href="@@b-gmb@@" width="220" height="256"/>
   <g class="ga-caps">${caps}</g>
   <image href="@@b-gmf@@" width="220" height="256"/>
   <text x="62" y="169" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFDF7">ほっかい</text><text x="62" y="179.5" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFDF7">ガチャ</text>
   <g class="gm-knob"><image href="@@b-gmk@@" width="220" height="256"/></g>
   <text x="168" y="199" text-anchor="middle" font-size="8" font-weight="900" fill="#5B4B43">¥</text><text x="168" y="210" text-anchor="middle" font-size="7" font-weight="900" fill="#5B4B43">100</text>
  </svg>
  <button type="button" class="gm-coin" id="gmCoin" aria-label="撿起 100 日圓投進去"><span>¥100</span></button>
  <button type="button" class="gm-knob-hit" id="gmKnob" aria-label="轉轉鈕"></button>
  <div class="gm-drop" id="gmDrop"></div></div>`;}
 let paid=false;
 function knobTo(a){const k=document.querySelector('#gaMachine .gm-knob');if(k)k.setAttribute('transform',`rotate(${a.toFixed(1)} 110 198)`);}
 function knobAnim(from,to,ms,ease,done){const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/ms);knobTo(from+(to-from)*ease(p));if(p<1)requestAnimationFrame(f);else done&&done();};requestAnimationFrame(f);}
 const easeIO=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
 const wobble=p=>Math.sin(p*Math.PI*4)*(1-p);
 function chink(){try{const C=window.AudioContext||window.webkitAudioContext;const c=chink.c||(chink.c=new C());[2637,3520].forEach((h,k)=>{const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=h;const t=c.currentTime+k*.07;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.09,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.25);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.3);});}catch(e){}}
 function clicks(){try{const C=window.AudioContext||window.webkitAudioContext;const c=chink.c||(chink.c=new C());for(let k=0;k<5;k++){const o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=180;const t=c.currentTime+k*.16;g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.04);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.05);}}catch(e){}}
 function gacha(){paid=false;
  open(`<div class="cs-panel g-panel" role="dialog" aria-modal="true" aria-label="拍照扭蛋"><h3>北海道拍照扭蛋</h3>
   <div class="ga-stage">${machine()}</div>
   <p class="g-hint" id="gaHint">① 地上有一枚 ¥100，撿起來拖進投幣口</p><div id="gaCard"></div>
   <button type="button" class="ga-alb" id="gaAlb">打開旅途相冊</button>
   <div class="cs-btns"><button type="button" class="g-close g-x">關閉</button></div></div>`);
  $('#gaAlb').addEventListener('click',album);
  setupCoin();$('#gmKnob').addEventListener('click',spin);
 }
 function slotPos(){const m=$('#gaMachine'),r=m.getBoundingClientRect(),k=r.width/220;return {x:r.left+168*k,y:r.top+166*k,k};}
 function setupCoin(){const coin=$('#gmCoin');if(!coin)return;let sx=0,sy=0,drag=false,moved=0;
  const insert=()=>{if(paid)return;paid=true;const m=$('#gaMachine'),s=slotPos(),r=coin.getBoundingClientRect(),mr=m.getBoundingClientRect();
   coin.style.transition='transform .35s cubic-bezier(.5,0,.7,1), opacity .2s .3s';coin.style.transform=`translate(${s.x-(r.left+r.width/2)+(parseFloat(coin.dataset.dx||0))}px,${s.y-(r.top+r.height/2)+(parseFloat(coin.dataset.dy||0))}px) rotateY(80deg) scale(.6)`;coin.style.opacity='0';
   setTimeout(()=>{chink();m.classList.add('paid');$('#gaHint').textContent='② 轉一下轉鈕！';if(navigator.vibrate)navigator.vibrate(15);},RM?0:340);};
  coin.addEventListener('pointerdown',e=>{if(paid)return;drag=true;moved=0;sx=e.clientX;sy=e.clientY;coin.setPointerCapture&&coin.setPointerCapture(e.pointerId);coin.style.transition='none';coin.classList.add('lift');coin.classList.remove('fall');});
  coin.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-sx,dy=e.clientY-sy;moved=Math.abs(dx)+Math.abs(dy);coin.dataset.dx=dx;coin.dataset.dy=dy;coin.style.transform=`translate(${dx}px,${dy}px) scale(1.08)`;});
  const end=e=>{if(!drag)return;drag=false;const s=slotPos(),r=coin.getBoundingClientRect(),d=Math.hypot(r.left+r.width/2-s.x,r.top+r.height/2-s.y);
   if(moved<6||d<60*s.k+20){coin.dataset.dx=0;coin.dataset.dy=0;coin.style.transform='';requestAnimationFrame(insert);}else{coin.classList.remove('lift');coin.style.transition='transform .3s';coin.style.transform='';coin.dataset.dx=0;coin.dataset.dy=0;}};
  coin.addEventListener('pointerup',end);coin.addEventListener('pointercancel',end);
  coin.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();insert();}});}
 function spin(){const m=$('#gaMachine');if(!m||m.dataset.busy)return;
  if(!paid){if(!RM)knobAnim(0,1,500,p=>wobble(p)*14,()=>knobTo(0));const c=$('#gmCoin');if(c&&!RM){c.classList.remove('nudge');void c.offsetWidth;c.classList.add('nudge');}$('#gaHint').textContent='要先投 ¥100 喔！地上的硬幣撿起來投進去';return;}
  m.dataset.busy=1;$('#gaCard').innerHTML='';const id=pick(Math.random()<MIS.length/(MIS.length+POSE.length)?'m':'p'),c=COL[(+id.slice(1))%6],it=ITK[Math.floor(Math.random()*ITK.length)];
  const drop=()=>{const d=$('#gmDrop');d.innerHTML=`<button type="button" class="ga-cap2" aria-label="打開扭蛋"><svg viewBox="-18 -18 36 36" aria-hidden="true">${capSVG(0,0,c,it,16)}</svg></button>`;$('#gaHint').textContent='③ 點扭蛋打開！';
   d.querySelector('.ga-cap2').addEventListener('click',e=>{const b=e.currentTarget;b.classList.add('open');setTimeout(()=>{reveal(id);m.classList.remove('paid');paid=false;delete m.dataset.busy;const cn=$('#gmCoin');if(cn){cn.style.transition='none';cn.style.transform='';cn.style.opacity='';cn.classList.remove('lift');void cn.offsetWidth;cn.classList.add('fall');}
    $('#gaHint').textContent='地上又掉了一枚 ¥100，可以再轉一次';b.closest('.gm-drop').innerHTML='';},RM?0:450);},{once:true});};
  if(RM){drop();return;}clicks();m.classList.add('turn');knobAnim(0,360,950,easeIO,()=>{knobTo(0);m.classList.remove('turn');drop();});}
 function reveal(id){const g=gs(),done=!!g.done[id];
  $('#gaCard').innerHTML=`<div class="ga-card ${id[0]==='p'?'pose':''}"><small>${id[0]==='p'?'這次的搞笑姿勢':'這次的拍照任務'}</small><b>${esc(title(id))}</b><div class="ga-acts"><button type="button" class="ga-did on2" data-act="photo">📷 拍到了！放進相冊</button><button type="button" class="ga-did" data-act="done">${done?'已完成 ✓':'完成，不放照片'}</button></div></div>`;
  $('#gaCard').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;
   if(b.dataset.act==='photo')addPhoto(id,()=>{b.textContent='已放進相冊 ✓';});
   else{const g=gs();if(g.done[id])delete g.done[id];else g.done[id]=Date.now();put(GK,g);b.textContent=g.done[id]?'已完成 ✓':'完成，不放照片';gachaSub();}});}
 /* 相冊 */
 async function album(){freeURLs();let P={};try{P=await pAll();}catch(e){}
  const g=gs();const ids=[...new Set([...Object.keys(P),...Object.keys(g.done)])].sort((a,b)=>((P[a]&&P[a].t)||g.done[a]||0)-((P[b]&&P[b].t)||g.done[b]||0));
  const nM=ids.filter(i=>i[0]==='m').length,nP=ids.filter(i=>i[0]==='p').length;
  const cell=id=>{const p=P[id],d=new Date((p&&p.t)||g.done[id]||Date.now()),md=`${d.getMonth()+1}/${d.getDate()}`;
   return `<button type="button" class="al-pc ${id[0]==='p'?'pose':''}" data-id="${id}" style="--r:${((id.charCodeAt(1)*7+id.length*3)%7)-3}deg">${p?`<img src="${objURL(p.blob)}" alt="">`:`<span class="al-empty">＋<br>補一張照片</span>`}<b>${esc(title(id))}</b><small>${id[0]==='p'?'🤪 ':'📷 '}${md}</small></button>`;};
  open(`<div class="cs-panel g-panel al-panel" role="dialog" aria-modal="true" aria-label="旅途相冊"><h3>旅途相冊</h3>
   <p class="al-sum">拍照任務 ${nM}/${MIS.length}・搞笑姿勢 ${nP}/${POSE.length}・照片 ${Object.keys(P).length} 張</p>
   ${ids.length?`<div class="al-grid">${ids.map(cell).join('')}</div>`:'<p class="g-hint">還沒有照片，先去轉扭蛋吧！</p>'}
   <p class="al-note">照片只存在這支手機、不會上傳；清除 Safari 資料會一起刪掉。</p>
   <div class="cs-btns"><button type="button" class="g-close g-x">關閉</button></div></div>`);
  sh.querySelector('.al-grid')?.addEventListener('click',e=>{const c=e.target.closest('.al-pc');if(!c)return;const id=c.dataset.id;P[id]?viewer(id,P[id]):addPhoto(id,album);});
 }
 function viewer(id,p){const u=objURL(p.blob);
  open(`<div class="cs-panel g-panel al-view" role="dialog" aria-modal="true" aria-label="照片"><div class="al-big"><img src="${u}" alt="${esc(title(id))}"><b>${esc(title(id))}</b><small>${new Date(p.t).toLocaleDateString('zh-TW')}</small></div>
   <div class="al-acts"><button type="button" data-v="save">存到手機／分享</button><button type="button" data-v="swap">換一張</button><button type="button" data-v="del">刪除照片</button></div>
   <div class="cs-btns"><button type="button" class="g-x" data-v="back">回相冊</button></div></div>`);
  sh.querySelector('.al-view').addEventListener('click',async e=>{const b=e.target.closest('[data-v]');if(!b)return;const v=b.dataset.v;
   if(v==='back')album();
   if(v==='swap')addPhoto(id,album);
   if(v==='del'){if(confirm('確定刪除這張照片？（任務仍算完成）')){await pDel(id);gachaSub();album();}}
   if(v==='save'){const f=new File([p.blob],`hokkaido-${id}.jpg`,{type:'image/jpeg'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:title(id)});return;}}catch(err){return;}const a=document.createElement('a');a.href=u;a.download=f.name;a.click();}});
 }
 gachaSub();

 /* ---------- 3. 雪景搖搖 ---------- */
 const hero=document.getElementById('heroArt');
 if(hero){const wrap=hero;wrap.classList.add('snow-host');const lay=document.createElement('div');lay.className='snow-burst';lay.setAttribute('aria-hidden','true');wrap.appendChild(lay);
  let n=0;const flake=(x,big)=>{if(n>90)return;n++;const f=document.createElement('i');const s=(big?5:3)+Math.random()*6;f.style.cssText=`left:${x}%;width:${s}px;height:${s}px;--dx:${(Math.random()*40-20).toFixed(0)}px;animation-duration:${(2.2+Math.random()*2.2).toFixed(2)}s;animation-delay:${(Math.random()*.5).toFixed(2)}s`;lay.appendChild(f);f.addEventListener('animationend',()=>{f.remove();n--;});};
  const burst=(cx,k)=>{if(RM)return;for(let j=0;j<k;j++)flake(Math.max(0,Math.min(100,cx+(Math.random()*60-30))),j%4===0);};
  let lx=null,acc=0;
  wrap.addEventListener('click',()=>{askMotion();});
  wrap.addEventListener('pointerdown',e=>{lx=e.clientX;acc=0;const r=wrap.getBoundingClientRect();burst((e.clientX-r.left)/r.width*100,10);});
  wrap.addEventListener('pointermove',e=>{if(lx==null)return;acc+=Math.abs(e.clientX-lx);lx=e.clientX;if(acc>40){acc=0;const r=wrap.getBoundingClientRect();burst((e.clientX-r.left)/r.width*100,8);}});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>wrap.addEventListener(t,()=>{lx=null;}));
  shakeFns.add(()=>{const r=wrap.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)burst(50,40);});
  if(!get('hk-snowhint-v1',0)){const h=document.createElement('span');h.className='snow-hint';h.textContent='摸一下雪景，雪會下更大';wrap.appendChild(h);setTimeout(()=>h.remove(),6000);put('hk-snowhint-v1',1);}
 }

 function ding(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=ding.c||(ding.c=new C());const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(1568,c.currentTime);o.frequency.setValueAtTime(2093,c.currentTime+.08);g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.12,c.currentTime+.01);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.35);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.4);}catch(e){}}

 /* ---------- 5. 今日全破＋地區章 ---------- */
 const REG=[['i-clock','札幌','#E7A391'],['i-snowcap','滝野','#7FA6D6'],['i-lamp','小樽','#D9A75F'],['i-torii','神社','#E07B6E'],['i-tree','美瑛','#8CC7A6'],['i-penguin','旭山','#7FA6D6'],['i-onsen','溫泉鄉','#E39494'],['i-car','千歲','#A9B79A'],['i-plane','平安回家','#E7A391']];
 if(!document.getElementById('i-torii')){const d=document.createElement('div');d.hidden=true;d.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0"><symbol id="i-snowcap" viewBox="0 0 64 64"><g stroke="#4A3B33" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><circle cx="32" cy="45" r="14" fill="#fff"/><circle cx="32" cy="24" r="10.5" fill="#fff"/><path d="M21.5 21c0-9 4.5-13 10.5-13s10.5 4 10.5 13Z" fill="#7FA6D6"/><rect x="20" y="19" width="24" height="5" rx="2.5" fill="#BFD9F2"/><circle cx="32" cy="7" r="3.4" fill="#F6B9C4"/><path d="M27 12v5M32 11v6M37 12v5" stroke="#BFD9F2" stroke-width="1.6"/><circle cx="28.3" cy="27" r="1.3" fill="#4A3B33" stroke="none"/><circle cx="35.7" cy="27" r="1.3" fill="#4A3B33" stroke="none"/><path d="M32 29l4 1.4-4 1" fill="#F2A65A" stroke-width="1.2"/><path d="M22 33.5q10 4 20 0" stroke="#E07B6E" stroke-width="3.4"/><path d="M38 34l2 6" stroke="#E07B6E" stroke-width="3.4"/><circle cx="32" cy="42" r="1.4" fill="#4A3B33" stroke="none"/><circle cx="32" cy="48" r="1.4" fill="#4A3B33" stroke="none"/><path d="M18 41l-8-5M46 41l8-5" stroke="#9C7A5C"/><ellipse cx="25.5" cy="30" rx="2" ry="1.2" fill="#F6B9C4" stroke="none"/><ellipse cx="38.5" cy="30" rx="2" ry="1.2" fill="#F6B9C4" stroke="none"/></g></symbol><symbol id="i-torii" viewBox="0 0 64 64"><g stroke="#4A3B33" stroke-width="2.6" stroke-linejoin="round"><path d="M6 14c14 4 38 4 52 0l-2 7c-14 3-34 3-48 0Z" fill="#E07B6E"/><rect x="12" y="25" width="40" height="5" rx="1.5" fill="#E07B6E"/><path d="M17 21v35M47 21v35" stroke-width="7" stroke="#4A3B33"/><path d="M17 21v35M47 21v35" stroke-width="3.4" stroke="#E07B6E"/><path d="M29 30v-9h6v9" fill="#FFF3E8"/></g></symbol></svg>';document.body.appendChild(d.firstChild);}
 const AK='hk-allclear-v1';
 function stampSVG(i,on){const r=REG[i]||REG[0],d=D[i],md=d?`${+d.date.slice(5,7)}/${+d.date.slice(8,10)}`:'';const c=on?r[2]:'#D8CBC0';
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="rgArc${i}${on?1:0}" d="M22 52a28 28 0 0 0 56 0"/></defs><circle cx="50" cy="50" r="45" fill="${on?'#FFFDF9':'none'}" stroke="${c}" stroke-width="${on?4:2.5}" ${on?'':'stroke-dasharray="5 5"'}/><circle cx="50" cy="50" r="38" fill="none" stroke="${c}" stroke-width="1.4" ${on?'':'opacity=".5"'}/>${on?`<text x="50" y="27" text-anchor="middle" font-size="8.5" font-weight="900" fill="${c}">D${i+1}・${md}</text><use href="#${sym(r[0])}" x="34" y="30" width="32" height="32"/><text font-size="11" font-weight="900" fill="${c}" text-anchor="middle"><textPath href="#rgArc${i}1" startOffset="50%">${r[1]}</textPath></text>`:`<text x="50" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#C9BDB2">D${i+1}</text><text x="50" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#C9BDB2">${r[1]}</text>`}</svg>`;}
 function stampRow(){const A=get(AK,{}),n=REG.filter((_,i)=>A[i]).length;badge('gBookSub',n?`${n}/${REG.length}`:'');}
 function stampBook(){const A=get(AK,{}),n=REG.filter((_,i)=>A[i]).length;
  open(`<div class="cs-panel g-panel" role="dialog" aria-modal="true" aria-label="蓋章簿"><div class="sb-book"><div class="sb-cover"><b>北海道 蓋章簿</b><span>一天的行程全部完成，就會蓋上那天的章</span><em>${n} / ${REG.length}</em></div>
   <div class="rg-grid">${REG.map((_,i)=>`<div class="rg-s${A[i]?' on':''}" style="--r:${((i*37)%15)-7}deg">${stampSVG(i,!!A[i])}</div>`).join('')}</div></div>
   <div class="cs-btns"><button type="button" class="g-close g-x">關閉</button></div></div>`);}
 function curDay(){const tabs=[...document.querySelectorAll('.daytab')];const a=tabs.findIndex(t=>t.classList.contains('active'));return a;}
 function celebrate(i){const r=REG[i]||REG[0];
  const ov=document.createElement('div');ov.className='ac-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label',`D${i+1} 今日全破`);
  ov.innerHTML=`<div class="ac-fw">${Array.from({length:14},(_,k)=>`<i class="cb-fall${k%4===0?' st':k%4===2?' fi':''}" style="left:${(k*37+5)%94}%;--z:${16+(k*7)%14}px;animation-delay:${-(k*.83%6).toFixed(2)}s;animation-duration:${5+(k%4)}s"></i>`).join('')}</div>
   <div class="ac-card"><svg class="ac-bird" viewBox="0 0 100 100" aria-hidden="true"><use href="#w-bearfish"/></svg><p class="ac-t">D${i+1} 今日全破！</p><div class="ac-stamp">${stampSVG(i,true)}</div><p class="ac-s">今天的行程全部完成，蓋上「${r[1]}」地區章</p><button type="button" class="cs-save ac-ok">好耶！</button></div>`;
  document.body.appendChild(ov);ov.querySelector('.ac-ok').addEventListener('click',()=>ov.remove());ov.addEventListener('click',e=>{if(e.target===ov)ov.remove();});ding();}
 function checkAll(){const dc=document.getElementById('dayCard');if(!dc)return;const i=curDay();if(i<0||i>=REG.length)return;
  const box=[...dc.querySelectorAll('input[data-check],input[data-ccheck],[data-ccheck] input')];if(!box.length)return;
  const all=box.every(x=>x.checked);const A=get(AK,{});
  if(all&&!A[i]){A[i]=Date.now();put(AK,A);stampRow();celebrate(i);}
  else if(!all&&A[i]){delete A[i];put(AK,A);stampRow();}}
 document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#dayCard')&&e.target.matches('input[type=checkbox]'))setTimeout(checkAll,60);});
 stampRow();
 if(typeof showDay==='function'){const p=showDay;window.showDay=showDay=function(i){const r=p.apply(this,arguments);try{stampRow()}catch(e){}return r;};}
 window.hkPreviewAllClear=i=>celebrate(i||0);
 funRow();omiSub();gachaSub();stampRow();
})();

/* 角色對話框 */
window.hkSay=function(el,text,ms){if(!el)return;document.querySelectorAll('.say-bubble').forEach(b=>{if(b._for===el)b.remove();});
 const r=el.getBoundingClientRect();if(!r.width)return;const b=document.createElement('div');b.className='say-bubble';b._for=el;b.textContent=text;b.setAttribute('role','status');document.body.appendChild(b);
 const bw=b.offsetWidth,bh=b.offsetHeight,vw=document.documentElement.clientWidth;let x=r.left+r.width/2-bw/2;x=Math.max(8,Math.min(vw-bw-8,x));let y=r.top-bh-10;let below=false;if(y<64){y=r.bottom+10;below=true;}
 b.style.left=x+'px';b.style.top=(y+window.scrollY)+'px';b.style.setProperty('--ax',(r.left+r.width/2-x)+'px');if(below)b.classList.add('below');
 setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),300);},ms||1900);};
/* 大畫面的角色：點了會跳一下、說一句話 */
(function(){const T={bear:['歡迎光臨！','今天的湯頭很濃喔！','外面冷，快進來！'],crab:['不要吃我！','我不好吃啦～','夾你喔！'],maru:['肚子餓了～','聞到香味了！','出發大暴吃！'],bag:['還塞得下！','拉麵快涼了！','回程會變很重'],man:['快融化了～','今天剛剛好冷','幫我戴手套！']},n={};
 document.querySelectorAll('#heroArt .hp-who').forEach(g=>{const k=g.dataset.who;g.addEventListener('click',()=>{n[k]=(n[k]||0);g.classList.remove('hop');void g.getBBox();g.classList.add('hop');if(navigator.vibrate)navigator.vibrate(20);window.hkSay(g,T[k][n[k]++%3]);});g.addEventListener('animationend',()=>g.classList.remove('hop'));});})();

/* ---------- 🍓 住宿附近的草莓超市 ---------- */
(function(){
 const h=document.querySelector('#stay h2');if(!h)return;
 const G=pid=>'https://www.google.com/maps/search/?api=1&query=%E3%82%B9%E3%83%BC%E3%83%91%E3%83%BC&query_place_id='+pid;
 const BERRY='<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#p-berry"></use></svg>';
 const L=[
  {hotel:'Hotel Vista 札幌',when:'D1–D5（2/10–2/14）',shops:[
   ['Daiichi すすきの店','COCONO SUSUKINO 地下 2 樓','走路約 3 分','10:00–21:00','水果區很大，首選','ChIJvWHaNecpC18R8GTqg_86Ggg'],
   ['Dinner Bell 南7条店','24 小時超市','走路約 10 分','24 小時','晚上 21:00 以後來這家','ChIJxWYoxIgpC18R_7st2JpY6fo']]},
  {hotel:'Hotel Amanek 旭川',when:'D5–D7（2/14–2/16）',shops:[
   ['北のエース フィール旭川店','フィール旭川 地下 1 樓','就在飯店隔壁','10:00–19:30','北海道水果、生鮮','ChIJMw17mRHmDF8R7f-OY7_LYHY'],
   ['AEON 旭川站前','AEON MALL 1 樓','走路約 5 分','8:00–22:00','晚一點去這家','ChIJY-alVxDmDF8RzMwKG3gc9BM']]},
  {hotel:'第一瀧本館（登別）',when:'D7（2/16）',note:'溫泉街上沒有超市，要在上山前先買',shops:[
   ['MaxValu 登別店','登別市區','開車約 15–20 分','8:00–23:00','2 月放車上不會壞','ChIJKbu1bE7Yn18RMGaSZhI1t0U']]},
  {hotel:'KOKO STAY 千歲',when:'D8（2/17）',shops:[
   ['AEON 千歲店','千歲站旁','走路約 7–8 分','8:00–21:45','從千歲站走回飯店會經過','ChIJy8G2GKogdV8R5Hwe5rBX1r8']]}];
 const b=document.createElement('button');b.type='button';b.className='berry-btn';b.setAttribute('aria-label','住宿附近的草莓超市');b.innerHTML=BERRY;h.appendChild(b);
 const sh=document.createElement('div');sh.className='cs-sheet g-sheet';sh.hidden=true;document.body.appendChild(sh);
 const close=()=>{sh.hidden=true;document.body.classList.remove('cs-open');};
 sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('.g-close'))close();});
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 b.addEventListener('click',()=>{
  sh.innerHTML=`<div class="cs-panel g-panel berry-panel" role="dialog" aria-modal="true" aria-label="住宿附近的草莓超市"><h3><span class="bp-ic">${BERRY}</span>住宿附近的草莓超市</h3><p class="bp-tip">標籤寫「いちご」就是草莓。2 月是日本草莓季，超市都買得到。吃之前用水沖一下；新鮮水果不能帶回台灣。</p>${L.map(x=>`<section class="bp-hotel"><h4>${esc(x.hotel)}<small>${esc(x.when)}</small></h4>${x.note?`<p class="bp-note">${esc(x.note)}</p>`:''}${x.shops.map(s=>`<div class="bp-shop"><div><b>${esc(s[0])}</b><span>${esc(s[1])}</span><span class="bp-meta">${esc(s[2])}・${esc(s[3])}</span><span class="bp-why">${esc(s[4])}</span></div><a class="smallbtn" href="${G(s[5])}" target="_blank" rel="noopener">導航</a></div>`).join('')}</section>`).join('')}<div class="cs-btns"><button type="button" class="g-close g-x">關閉</button></div></div>`;
  sh.hidden=false;document.body.classList.add('cs-open');});
})();
/* ===== 日文溝通卡：六格選單（點一格，下面打開那一類） ===== */
(function(){
 function build(){
  const sec=document.getElementById('phrases');if(!sec||sec.querySelector('.ph-grid'))return;
  const cats=[...sec.querySelectorAll('details.ph-cat')];if(cats.length<2)return;
  const grid=document.createElement('div');grid.className='ph-grid';
  const panel=document.createElement('div');panel.className='ph-panel';
  cats[0].before(grid);grid.after(panel);
  const short=t=>/訂餐廳/.test(t)?'請飯店訂餐廳':t.replace(/（.*?）/g,'').trim();
  cats.forEach((d,i)=>{
   const sp=d.querySelector('summary span');const ic=sp.querySelector('img,svg,.cute-ic-wrap');
   const txt=short(sp.textContent.replace(/^[^一-鿿]+/,''));
   const b=document.createElement('button');b.type='button';b.className='ph-tile';
   b.innerHTML=`<span class="ph-tile-ic"></span><b>${txt}</b>`;
   if(ic)b.querySelector('.ph-tile-ic').appendChild(ic.cloneNode(true));else b.querySelector('.ph-tile-ic').textContent=(sp.textContent.match(/^\S+/)||[''])[0];
   grid.appendChild(b);panel.appendChild(d);d.open=false;d.hidden=true;
   b.addEventListener('click',()=>{const on=!b.classList.contains('on');
    grid.querySelectorAll('.ph-tile').forEach(x=>x.classList.remove('on'));cats.forEach(x=>{x.hidden=true;x.open=false;});
    if(on){b.classList.add('on');d.hidden=false;d.open=true;}});
  });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(build,50));else setTimeout(build,50);
})();
/* ===== 停車場：開車到的站多一個 P 標籤，點開看 1–3 個停車選擇 ===== */
(function(){
 if(typeof parking==='undefined'||typeof days==='undefined')return;
 const esc=x=>String(x||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const url=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
 const isWarn=l=>/⚠️/.test(l[0].n);
 function open(name){
  const L=parking[name];if(!L)return;
  let sh=document.getElementById('pkSheet');if(!sh){sh=document.createElement('div');sh.id='pkSheet';sh.className='cs-sheet';document.body.appendChild(sh);
   sh.addEventListener('click',e=>{if(e.target===sh||e.target.closest('.g-x')){sh.hidden=true;document.body.classList.remove('cs-open');}});}
  sh.innerHTML=`<div class="cs-panel g-panel pk-panel" role="dialog" aria-modal="true" aria-label="停車場"><h3>停車場</h3><p class="pk-for">${esc(name)}</p>
   ${L.map((o,k)=>`<div class="pk-opt${/⚠️/.test(o.n)?' warn':''}"><div class="pk-l"><span class="pk-no">${/⚠️/.test(o.n)?'!':k===0&&L.length>1?'推薦':k+1}</span><b>${esc(o.n)}</b>${o.t?`<small>${esc(o.t)}</small>`:''}</div><a class="smallbtn" href="${url(o.q)}" target="_blank" rel="noopener">導航</a></div>`).join('')}
   ${L.some(o=>/附近/.test(o.n))?'':`<a class="pk-more" href="${url(name.replace(/（.*?）/g,'')+' 駐車場')}" target="_blank" rel="noopener">都滿了？看附近其他停車場 ›</a>`}
   <div class="cs-btns"><button type="button" class="g-close g-x">關閉</button></div></div>`;
  sh.hidden=false;document.body.classList.add('cs-open');
 }
 let add=function(){
  document.querySelectorAll('.event[data-k]:not(.custom-ev)').forEach(ev=>{
   if(ev.querySelector('.pk-chip'))return;
   const [d,j]=ev.dataset.k.split('-').map(Number);const day=days[d];if(!day||!day.events[j]||!j)return;
   const name=day.events[j][1],prev=day.events[j-1][1],L=parking[name];if(!L||prev===name)return;
   if((day.walkLegs||[]).includes(j-1))return;
   const tags=ev.querySelector('.tags')||ev.querySelector('h4');if(!tags)return;
   const b=document.createElement('button');b.type='button';b.className='pk-chip'+(isWarn(L)?' warn':'');b.dataset.pk=name;
   b.innerHTML='<b>P</b><span>停車</span>';b.classList.add('smallbtn');b.setAttribute('aria-label',(isWarn(L)?'不能停車：':'停車場：')+L[0].n);b.title=L[0].n;
   const acts=ev.querySelector('.event-actions');const nav=acts&&acts.querySelector('[data-map-place]');if(nav)nav.after(b);else if(acts)acts.prepend(b);else tags.appendChild(b);
  });
 }
 /* 每張卡的按鈕固定順序：導航｜停車｜複製｜備註｜完成，有幾顆就平均分滿一整排 */
 function tidy(){
  document.querySelectorAll('#dayCard .event-actions').forEach(a=>{
   if(a.dataset.tidy==='1')return;
   const pick=sel=>a.querySelector(':scope > '+sel);
   const slots=[pick('[data-map-place]'),pick('.pk-chip'),pick('[data-copy-place]'),pick('.note'),pick('label')];
   a.querySelectorAll(':scope > .act-ph').forEach(x=>x.remove());
   slots.forEach(el=>{if(el)a.appendChild(el);});
   a.querySelectorAll(':scope > *').forEach(el=>{if(!el.classList.contains('act-ph')&&!slots.includes(el))a.appendChild(el);});
   a.dataset.tidy='1';
  });
 }
 const _add=add;add=function(){_add();tidy();};
 document.addEventListener('click',e=>{const c=e.target.closest('.pk-chip');if(c){e.preventDefault();e.stopPropagation();open(c.dataset.pk);}},true);
 if(typeof showDay==='function'){const p=showDay;window.showDay=showDay=function(i){const r=p.apply(this,arguments);try{add()}catch(e){}return r;};}
 const mo=new MutationObserver(()=>{clearTimeout(mo.t);mo.t=setTimeout(()=>{try{add()}catch(e){}},60);});
 const it=document.getElementById('itinerary');if(it)mo.observe(it,{childList:true,subtree:true});
 setTimeout(add,300);
})();

/* ===== v13：備註可以自己修改 ===== */
(function(){
 const K='hk-note-edit-v1';
 const get=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')}catch(e){return{}}};
 const put=v=>{try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}};
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let key=null,title='';
 document.addEventListener('click',e=>{const b=e.target.closest('[data-note-key]');if(b)key=b.dataset.noteKey;},true);
 const modal=document.querySelector('#noteModal .modal');if(!modal||typeof openNote!=='function')return;
 const bar=document.createElement('div');bar.className='ne-bar';modal.appendChild(bar);
 function view(){
  const body=document.getElementById('modalBody');const E=get();
  if(key&&E[key]){body.classList.remove('rich');body.textContent=E[key];}
  if(key&&!body.classList.contains('rich')){const f=document.querySelector('#care-note-'+key+' figure');if(f)body.insertAdjacentHTML('beforeend','<div class="ne-photo">'+f.outerHTML+'</div>');}
  bar.innerHTML=key&&userNotes[key]!=null?`<button type="button" class="ne-edit">✏️ 修改備註</button>`:'';
 }
 const o=openNote;
 window.openNote=openNote=function(t,enc){title=t;o(t,enc);view();};
 const oc=window.closeNote;if(typeof oc==='function')window.closeNote=closeNote=function(){key=null;oc();};
 bar.addEventListener('click',e=>{
  const body=document.getElementById('modalBody');
  if(e.target.closest('.ne-edit')){
   body.classList.remove('rich');
   body.innerHTML=`<textarea class="ne-ta" aria-label="修改備註">${esc(userNotes[key]||'')}</textarea>`;
   bar.innerHTML=`<div class="ne-btns"><button type="button" class="ne-cancel">取消</button><button type="button" class="ne-save">儲存 ✓</button></div>${get()[key]?'<button type="button" class="ne-reset">改回原本的備註</button>':''}`;
   const ta=body.querySelector('textarea');ta.focus();return;
  }
  const done=txt=>{const E=get();
   if(txt==null||!txt.trim()||txt===window.hkNoteOrig[key]){delete E[key];userNotes[key]=window.hkNoteOrig[key];}
   else{E[key]=txt;userNotes[key]=txt;}
   put(E);
   try{if(typeof showDay==='function'&&typeof current!=='undefined')showDay(current);}catch(x){}
   try{if(typeof renderCareNotes==='function')renderCareNotes();}catch(x){}
   o(title,encodeURIComponent(userNotes[key]));view();if(window.toast)toast('備註存好了 ✓');};
  if(e.target.closest('.ne-save')){done(body.querySelector('textarea').value);return;}
  if(e.target.closest('.ne-reset')){done(null);return;}
  if(e.target.closest('.ne-cancel')){o(title,encodeURIComponent(userNotes[key]));view();}
 });
})();

/* 「回到今天」只在看的不是今天時才出現（打開網站時不會閃一下） */
(function(){const b=document.getElementById('todayBtn');if(!b||typeof showDay!=='function')return;
 const up=()=>{try{b.hidden=!(typeof current==='number'&&typeof todayDayIndex==='function'&&current!==todayDayIndex());}catch(e){b.hidden=true;}};
 const p=showDay;window.showDay=showDay=function(){const r=p.apply(this,arguments);up();return r;};up();})();

/* ===== 日期加上星期幾 ===== */
(function(){
 if(typeof showDay!=='function'||typeof days==='undefined')return;
 const W='日一二三四五六';
 const wd=ds=>{const [y,m,d]=ds.split('-').map(Number);return W[new Date(Date.UTC(y,m-1,d)).getUTCDay()];};
 const run=()=>{
  document.querySelectorAll('.daytab').forEach(t=>{const i=+(t.dataset.day!=null?t.dataset.day:t.dataset.bday),s=t.querySelector('small');if(!s||!days[i]||s.dataset.wd)return;s.dataset.wd='1';s.textContent=days[i].date.slice(5).replace('-','/')+' '+wd(days[i].date);});
  ['dayCard','weather'].forEach(id=>{const root=document.getElementById(id);if(!root)return;const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const hit=[];
   while(n=tw.nextNode()){if(/\d{4}-\d{2}-\d{2}/.test(n.textContent)&&!/（週/.test(n.textContent)&&!(n.nextSibling&&/週/.test(n.nextSibling.textContent||'')))hit.push(n);}
   hit.forEach(n=>{n.textContent=n.textContent.replace(/(\d{4}-\d{2}-\d{2})(?!（)/g,(m)=>m+'（週'+wd(m)+'）');});});
 };
 const p=showDay;window.showDay=showDay=function(){const r=p.apply(this,arguments);try{run()}catch(e){}return r;};
 run();setTimeout(run,600);
 if('MutationObserver' in window){let busy=false;const mo=new MutationObserver(()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{try{run()}catch(e){}busy=false;});});['tabs','tabsBottom'].forEach(id=>{const el=document.getElementById(id);if(el)mo.observe(el,{childList:true,subtree:true});});setTimeout(()=>{const el=document.getElementById('tabsBottom');if(el)mo.observe(el,{childList:true,subtree:true});run();},1200);}
})();

/* 租車預約編號：只存在手機 */
(function(){const el=document.getElementById('rentNo');if(!el)return;const K='hk-rent-no-v1';try{el.value=localStorage.getItem(K)||''}catch(e){}
el.addEventListener('input',()=>{try{localStorage.setItem(K,el.value.trim())}catch(e){}});})();

/* 版面順序：旅途中最常用的放上面，出發前／偶爾用的放下面 */
(function(){
 const ORDER=['home','weather','itinerary','ledger','stay','essentials','phrases','emergency','arrival-tax','food-book','checklists','trip-tools','footprints'];
 const main=document.querySelector('main');if(!main)return;
 const foot=main.querySelector('.footer')||null;
 ORDER.forEach(id=>{const s=document.getElementById(id);if(s&&s.parentNode===main)main.insertBefore(s,foot);});
 const NAV=['#itinerary','#weather','#ledger','#stay','#essentials','#phrases','#emergency','#arrival-tax','#flights','#food-book','#checklists','#footprints'];
 const nav=document.querySelector('.top-nav');if(nav){NAV.forEach(h=>{const a=nav.querySelector('a[href="'+h+'"]');if(a)nav.appendChild(a);});}
})();

/* 「這天要注意」移到今日行程上面；備份移到清單；拿掉旅行小幫手 */
(function(){
 const ir=document.getElementById('importantReminders');const panel=ir&&ir.closest('.alert-panel');
 const dc=document.getElementById('dayCard');
 if(panel&&dc){panel.classList.add('imp-panel');dc.parentNode.insertBefore(panel,dc);
  const sm=panel.querySelector('summary');if(sm){const w=document.createTreeWalker(sm,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(/今天的重要事項/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace('今天的重要事項','這天要注意');}
  const upd=()=>{const real=[...ir.querySelectorAll('li')].filter(li=>!li.classList.contains('ra-h'));panel.style.display=real.length?'':'none';
   /* 旅行當天自動打開，不用點才看得到 */
   const dt=panel.querySelector('details');if(dt)dt.open=!!real.length&&days[current].date===japanDateKey();};
  upd();new MutationObserver(upd).observe(ir,{childList:true,subtree:true});}
 const bk=document.querySelector('#trip-tools .bk-box');const cl=document.getElementById('checklists');
 if(bk&&cl){bk.classList.add('bk-moved');cl.appendChild(bk);}
 const tt=document.getElementById('trip-tools');if(tt)tt.style.display='none';
})();

/* 最下面的小雪人：點一下會跳 */
(function(){const f=document.querySelector('.footer');if(!f)return;f.addEventListener('click',()=>{f.classList.remove('jump');void f.offsetWidth;f.classList.add('jump');setTimeout(()=>f.classList.remove('jump'),650);});})();

/* 停留時間：點一下自己改，後面行程自動往後推 */
(function(){
 const OPTS=[10,20,30,45,60,90,120,150,180,240];
 const lab=m=>m<60?m+' 分':(m%60?(m/60).toFixed(1):m/60)+' 小時';
 let sh=null;
 function close(){if(sh){sh.remove();sh=null;}}
 document.addEventListener('click',e=>{
  const c=e.target.closest&&e.target.closest('#dayCard .stay-chip[data-stay]');
  if(!c)return;e.preventDefault();e.stopPropagation();
  const [i,j]=c.dataset.stay.split('-').map(Number),cur=+c.dataset.cur||0,ov=window.hkStayGet(i,j);
  const name=(days[i].events[j][1]||'').replace(/（.*?）/g,'');
  close();sh=document.createElement('div');sh.className='st-sheet';
  sh.innerHTML=`<div class="st-panel" role="dialog" aria-modal="true" aria-label="改停留時間"><h3>${name.replace(/[&<>"]/g,'')}</h3><p class="st-sub">要停留多久？後面的行程會自動往後排</p><div class="st-grid">${OPTS.map(m=>`<button type="button" data-m="${m}" class="${Math.abs(m-cur)<5?'on':''}">${lab(m)}</button>`).join('')}</div><div class="st-foot">${ov!=null?'<button type="button" class="st-reset">恢復原本</button>':'<span></span>'}<button type="button" class="st-close">取消</button></div></div>`;
  document.body.appendChild(sh);
  sh.addEventListener('click',ev=>{
   if(ev.target===sh||ev.target.closest('.st-close'))return close();
   if(ev.target.closest('.st-reset')){window.hkStaySet(i,j,null);return close();}
   const b=ev.target.closest('[data-m]');if(b){window.hkStaySet(i,j,+b.dataset.m);close();}
  });
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
})();

/* ---------- 車機導航：電話／Mapcode／地址（已對照官方或多個來源） ---------- */
(function(){
 const H='011-233-3151',HA='札幌市中央区南3条西5-16';
 const CN=[
  [/Nippon 租車/,{t:'050-1712-2970',m:'113 774 638',a:'千歳市美々758-136',n:'租車公司建議車機用 Mapcode（還車也一樣）'}],
  [/UNIQLO/,{a:'札幌市中央区南1条西1丁目（まるいパーキングB）',n:'目的地設「まるいパーキングB」（三越官方停車場，24 小時，走到 UNIQLO 約 4 分）。不要停一銀ビル三越駐車場，19:10 就不能進'}],
  [/Hotel Vista/,{t:H,a:HA,n:'停飯店對面的 3・5狸パーキング，停車券拿去櫃台'}],
  [/Snow World/,{t:'011-592-3333',a:'札幌市南区滝野247',n:'電話會導到公園，冬天停「東口駐車場」最近'}],
  [/藻岩山だんご/,{t:'011-556-2439',a:'札幌市中央区南24条西15-1-11',n:'店前有約 4 個車位'}],
  [/藻岩山纜車/,{t:'011-561-8177',a:'札幌市中央区伏見5-3-7',n:'停山麓站 Times 停車場：下層免費，滿了停上層（1 天 ¥1,000）'}],
  [/鱗友朝市/,{t:'0134-22-0257',a:'小樽市色内3-10-15'}],
  [/小樽水族館/,{t:'0134-33-1400',a:'小樽市祝津3-303'}],
  [/茶和/,{a:'小樽市港町5-3',n:'目的地設「小樽運河 觀光駐車場 第1」（沒有電話，用地址），停好走到茶和'}],
  [/cafe BaaL/,{t:'0134-22-2282',a:'小樽市稲穂3-8-10'}],
  [/札幌諏訪神社/,{t:'011-711-0960',a:'札幌市東区北12条東1-1-10',n:'神社有免費車位約 10 台'}],
  [/北海道神宮/,{t:'011-611-0261',a:'札幌市中央区宮ケ丘474',n:'停「北一条駐車場」（2 小時 ¥500），走到神宮約 3 分'}],
  [/奧芝商店/,{t:'011-688-6454',a:'札幌市中央区宮の森1条10丁目7-20'}],
  [/大倉山/,{t:'011-641-8585',a:'札幌市中央区宮の森1274',n:'免費停車場'}],
  [/白色戀人/,{t:'011-666-1481',a:'札幌市西区宮の沢2条2-11-36',n:'停車收費（買館內門票：3 小時 ¥300）'}],
  [/Enikaitamochi/,{a:'札幌市中央区南11条西8丁目3-19',n:'查不到電話，請用地址；店前約 2 個車位'}],
  [/美瑛放牧酪農場/,{t:'0166-68-6777',a:'上川郡美瑛町新星平和5235'}],
  [/美瑛聖誕樹/,{a:'上川郡美瑛町美馬牛',n:'⚠️ 冬天 9:00–16:00 樹前道路只准行人，沒有停車場也不能路邊停：不能開車去'}],
  [/白鬚瀑布/,{m:'796 182 513*65',a:'上川郡美瑛町白金',n:'停白金觀光中心前的公共停車場（免費），走 2 分'}],
  [/青池/,{m:'349 568 808*01',a:'上川郡美瑛町白金',n:'青池停車場 ¥1,000；停車場前的路口不能右轉進場'}],
  [/麵包超人/,{t:'0167-29-2233',m:'550 802 276*32',a:'富良野市東麓郷3',n:'電話是同一園區的「果醬園」'}],
  [/森林精靈/,{t:'0167-22-1111',a:'富良野市中御料',n:'電話是新富良野王子飯店，停飯店停車場走 2 分'}],
  [/Amanek/,{t:'0166-76-5430',m:'79 343 439*23',a:'旭川市1条通8丁目218',n:'停隔壁 D-Parking，3F 直通飯店（24 小時 ¥1,000）'}],
  [/旭山動物園/,{t:'0166-36-1104',a:'旭川市東旭川町倉沼',n:'快到時跟著「正門駐車場」路標走（免費，離企鵝散步近）；正門滿了才去東門'}],
  [/クラークホースガーデン/,{t:'0166-36-5963',a:'旭川市東旭川町桜岡160-4'}],
  [/白老牛/,{t:'0144-82-5493',a:'白老郡白老町白老766-126'}],
  [/洞爺湖（Toyako/,{t:'0142-73-2600',a:'虻田郡洞爺湖町洞爺湖温泉142-5',n:'電話是溫泉街的洞爺湖遊客中心，從附近走到湖邊'}],
  [/Lake Hill/,{t:'0142-83-3376',a:'虻田郡洞爺湖町花和127',n:'免費停車場'}],
  [/SAIRO/,{t:'0142-87-2221',a:'虻田郡洞爺湖町成香3-5',n:'免費停車場'}],
  [/第一瀧本館/,{t:'0143-84-2111',a:'登別市登別温泉町55',n:'到了櫃台會帶你去停車場（免費）'}],
  [/地獄谷/,{t:'0143-84-2111',a:'登別市登別温泉町',n:'先問瀧本館櫃台退房後能不能把車留著走過去；不行再跟著「地獄谷駐車場」路標（¥500）'}],
  [/Maruhira/,{t:'0143-84-4577',a:'登別市登別東町4-15-2',n:'店家有停車場'}],
  [/山線鐵橋|冰濤祭/,{t:'0123-25-2404',a:'千歳市支笏湖温泉',n:'電話是支笏湖遊客中心；停支笏湖溫泉停車場（冬天免費），走路就到'}],
  [/KOKO STAY/,{t:'0123-24-2111',a:'千歳市千代田町2-2-10',n:'免費停車（先到先停）'}]
 ];
 const find=n=>{for(const [r,v] of CN)if(r.test(n))return v;return null;};
 const ICON='<span class="cute-ic-wrap lead"><svg class="cute-ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.2 12.6V10l1.7-3.6c.3-.7 1-1.1 1.8-1.1h6.6c.8 0 1.5.4 1.8 1.1L16.8 10v2.6c0 .5-.4.9-.9.9H4.1c-.5 0-.9-.4-.9-.9Z" fill="#CFE6F5" stroke="#5B4B43" stroke-width="1.5" stroke-linejoin="round"/><circle cx="6.3" cy="13.6" r="1.6" fill="#fff" stroke="#5B4B43" stroke-width="1.4"/><circle cx="13.7" cy="13.6" r="1.6" fill="#fff" stroke="#5B4B43" stroke-width="1.4"/><path d="M5.6 9.6h8.8" stroke="#5B4B43" stroke-width="1.4" stroke-linecap="round"/></svg></span>';
 function deco(root){
  (root||document).querySelectorAll('.event-actions [data-map-place]').forEach(b=>{
   const box=b.parentElement;if(box.querySelector('.cn-btn'))return;
   const n=b.getAttribute('data-map-place');if(!find(n))return;
   const c=document.createElement('button');c.type='button';c.className='smallbtn cn-btn';c.dataset.cn=n;c.innerHTML=ICON+'車機';
   b.insertAdjacentElement('afterend',c);
  });
 }
 const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
 function open(n){
  const v=find(n);if(!v)return;
  const row=(lb,val,big)=>val?`<div class="cn-row"><span class="cn-lb">${lb}</span><b class="${big?'cn-big':''}">${esc(val)}</b></div>`:'';
  const sh=document.createElement('div');sh.className='st-sheet cn-sheet';
  sh.innerHTML=`<div class="st-panel" role="dialog" aria-label="車機導航"><h3>車機導航</h3><p class="st-sub">${esc(n.replace(/（.*?）/g,''))}</p>${row('電話',v.t,1)}${row('Mapcode',v.m,1)}${row('地址',v.a)}${v.n?`<p class="cn-note">${esc(v.n)}</p>`:''}<p class="cn-how">車機：目的地 →「電話番号」或「マップコード」輸入。設好先看地圖位置對不對。</p><div class="st-foot"><span></span><button type="button" class="st-close">關閉</button></div></div>`;
  document.body.appendChild(sh);
  sh.addEventListener('click',ev=>{
   if(ev.target===sh||ev.target.closest('.st-close'))return sh.remove();
  });
 }
 document.addEventListener('click',ev=>{const b=ev.target.closest('.cn-btn');if(!b)return;ev.preventDefault();ev.stopPropagation();open(b.dataset.cn);},true);
 const go=()=>{try{deco()}catch(e){}};
 const mo=new MutationObserver(()=>{mo.disconnect();go();mo.observe(document.body,{childList:true,subtree:true});});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{go();mo.observe(document.body,{childList:true,subtree:true});});else{go();mo.observe(document.body,{childList:true,subtree:true});}
 window.hkCarNav=find;
})();

/* 回程日（和旅行結束後）機票先顯示回程那張 */
(function(){const g=document.querySelector('.flightgrid.boarding');if(!g||typeof japanDateKey!=='function')return;let did='';
 const go=()=>{const k=japanDateKey(),last=days[days.length-1].date;if(k<last||did===k)return;const p=g.querySelectorAll('article.pass');const b=p[p.length-1];if(!b||!g.clientWidth)return;did=k;g.scrollLeft=b.offsetLeft-p[0].offsetLeft;};
 setTimeout(go,700);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(go,300);});})();

/* 網站有新版：剛打開、沒在打字也沒開視窗時才重新整理 */
(function(){if(!('serviceWorker' in navigator))return;const t0=Date.now();
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data!=='hk-new')return;const a=document.activeElement;
  if(Date.now()-t0<20000&&scrollY<200&&!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))&&!document.querySelector('#noteModal.open,.cs-sheet:not([hidden]),.st-sheet:not([hidden])'))location.reload();});})();

/* 站序排好後再標「現在這站」 */
(function(){if(typeof showDay!=='function'||!window.hkMarkNow)return;const p=showDay;window.showDay=showDay=function(i){const r=p.apply(this,arguments);try{hkMarkNow(i)}catch(e){}return r;};hkMarkNow(current);})();

/* ===== 最晚幾點要走：有約的行程倒推出發時間；可一次加進手機行事曆，到時會跳通知 ===== */
(function(){
 if(typeof days==='undefined')return;
 const EV=d=>window.hkEvents?window.hkEvents(d):days[d].events,pad=n=>String(n).padStart(2,'0'),mm=s=>{const [h,m]=s.split(':').map(Number);return h*60+m;},hm=m=>pad(Math.floor((m%1440)/60))+':'+pad(m%60);
 const booked=id=>{try{const o=JSON.parse(localStorage.getItem('hk-booked-v2')||'{}')[id];return !!(o&&!o.off);}catch(e){return false;}};
 /* due：最晚要到的時間；不寫就用行程上的時間 */
 const HARD=[
  {d:0,r:/台中國際機場/,due:'08:20',at:'07:20',n:'台中機場',fix:'該出門去機場了',tw:1},
  {d:0,r:/はなれ/,n:'天婦羅（風土.はなれ）'},{d:2,r:/運河遊船/,due:'15:45',n:'小樽遊船（16:00 開）'},{d:2,r:/Shinobure/,n:'爐端燒 Shinobure'},
  {d:3,r:/禪|禅/,n:'壽喜燒 禪'},{d:5,r:/ホースガーデン/,due:'12:50',n:'騎馬（帶現金 ¥22,000）'},
  {d:6,r:/白老牛/,n:'白老牛',if:()=>booked('amano')},
  {d:7,r:/第一瀧本館/,due:'10:00',at:'09:45',n:'退房',fix:'10:00 前要退房'},{d:7,r:/Maruhira/,n:'海膽丼 Maruhira'},{d:7,r:/租車/,due:'19:00',n:'還車（先加滿油）',ex:20,cal:'還沒還車就要出發了：19:00 前還，先加滿油'},
  {d:8,r:/新千歲機場/,due:'14:00',at:'13:30',n:'機場報到',fix:'14:00 前要報到'}];
 /* 隔天一早要開遠路或附近沒東西吃：吃完晚餐先買早餐。從晚餐開始顯示，到回飯店後 1 小時 */
 const SHOP=[{d:3,r:/Hotel Vista/,cal:'22:30'},{d:4,r:/Amanek/,cal:'19:20'}];
 const shopNow=(d,n)=>SHOP.some(h=>{if(h.d!==d)return false;const ev=EV(d);let j=-1;ev.forEach((e,i)=>{if(h.r.test(e[1]))j=i;});return j>0&&n>=mm(ev[j-1][0])&&n<mm(ev[j][0])+60;});
 function list(){
  const o=[];
  HARD.forEach(h=>{if(h.if&&!h.if())return;const ev=EV(h.d),j=ev.findIndex(e=>h.r.test(e[1]));if(j<0)return;
   const due=mm(h.due||ev[j][0]);let go,lg=0;
   if(h.at)go=mm(h.at);
   else{const a=j?ev[j-1][1]:'',b=ev[j][1],L=typeof legMin!=='undefined'?legMin:{};lg=a&&a!==b?(L[a+'→'+b]||L[b+'→'+a]||20):0;go=due-lg-(lg>=20?10:5)-(h.ex||0);} /* 多留 5～10 分：雪地走慢、停車 */
   o.push({d:h.d,j,at:mm(ev[j][0]),cal:h.cal||'',due,go,lg,n:h.n,fix:h.fix||'',tw:!!h.tw});});
  return o.sort((a,b)=>a.d-b.d||a.go-b.go);
 }
 window.hkLeave=list;
 window.hkLeaveIcs=function(){
  const ut=(date,m,off)=>{const [y,mo,dd]=date.split('-').map(Number),x=new Date(Date.UTC(y,mo-1,dd,0,m)-off*36e5);return x.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');},f=s=>s.replace(/,/g,'\\,').replace(/;/g,'\\;');
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//hk-trip//leave//ZH','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  list().forEach(x=>{const off=x.tw?8:9,t=x.cal?`⏰ ${x.cal}`:x.fix?`⏰ ${x.fix}`:`⏰ 該出發了：${hm(x.due)} ${x.n}`;
   L.push('BEGIN:VEVENT','UID:hk-leave-'+x.d+'-'+x.n.length+'-'+x.due+'@snowmaru','DTSTAMP:20270101T000000Z','DTSTART:'+ut(days[x.d].date,x.go,off),'DTEND:'+ut(days[x.d].date,x.go+15,off),'SUMMARY:'+f(t),
    'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+f(x.fix||'再 15 分鐘要出發：'+x.n),'TRIGGER:-PT15M','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+f(t),'TRIGGER:PT0M','END:VALARM','END:VEVENT');});
  SHOP.forEach(h=>{const t='🍙 先去便利商店買明天早餐，再回飯店';L.push('BEGIN:VEVENT','UID:hk-shop-'+h.d+'@snowmaru','DTSTAMP:20270101T000000Z','DTSTART:'+ut(days[h.d].date,mm(h.cal),9),'DTEND:'+ut(days[h.d].date,mm(h.cal)+15,9),'SUMMARY:'+f(t),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+f(t),'TRIGGER:PT0M','END:VALARM','END:VEVENT');});
  L.push('END:VCALENDAR');return L.join('\r\n')+'\r\n';
 };
 const nx=document.getElementById('whereNow');if(!nx)return;
 const nowMin=()=>{const s=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Tokyo',hour:'2-digit',minute:'2-digit',hour12:false});const m=mm(s);return m>=1440?m-1440:m;};
 function paint(){
  const st=typeof japanDateKey==='function'&&japanDateKey()<days[0].date?'before':'',box=nx.querySelector('.ns-in');if(!box)return;
  let el=nx.querySelector('.ns-leave');let html='',cls='';
  if(st==='before'){html='<button type="button" class="ns-bell">🔔 出發時間提醒，加到手機</button>';cls='bell';}
  else if(typeof todayDayIndex==='function'&&typeof japanDateKey==='function'){
   const d=todayDayIndex();if(days[d]&&days[d].date===japanDateKey()){let n=nowMin();if(n<300)n+=1440;/* 半夜還算前一天 */const x=list().map(y=>y.tw?{...y,due:y.due+60,go:y.go+60}:y).filter(y=>y.d===d&&y.due>=n&&(y.fix||n<y.at)/* 行程上已經到了就不催 */&&y.go-n<=300)[0];
    if(x){const l=x.go-n;cls=l<=0?'late':l<=15?'soon':'';html=x.tw?`<span>最晚 07:20 出門</span><b>08:20 台中機場</b>`:x.fix?`<span>${x.fix}</span>`:`<span>${l<=0?'現在就要出發':'最晚 '+hm(x.go)+' 出發'}</span><b>${hm(x.due)} ${x.n}</b>`;}
    else if(shopNow(d,n)){cls='shop';html='<span>🍙 先買明天早餐</span><a href="https://www.google.com/maps/search/?api=1&query=%E3%82%B3%E3%83%B3%E3%83%93%E3%83%8B" target="_blank" rel="noopener">找便利商店</a>';}}
  }
  if(!html){if(el)el.remove();return;}
  const sig=cls+html;if(el&&el.dataset.s===sig)return;
  if(!el){el=document.createElement('div');box.insertAdjacentElement('afterend',el);}
  el.className='ns-leave '+cls;el.dataset.s=sig;el.innerHTML=html;
 }
 nx.addEventListener('click',e=>{if(!e.target.closest('.ns-bell'))return;
  const u=new URL('remind.ics',location.href.split(/[?#]/)[0]).href,app=navigator.standalone===true;
  if(app)location.href='x-safari-'+u;else location.href=u;
  if(window.toast)toast('在行事曆按「加入全部」');});
 new MutationObserver(paint).observe(nx,{childList:true});paint();setInterval(paint,30000);
})();

/* ===== 我的車：車牌＋停在哪（只存在手機） ===== */
(function(){
 const K='hk-car-v1';let C={};try{C=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){C={}}
 const save=()=>{try{localStorage.setItem(K,JSON.stringify(C));return true}catch(e){return false}};
 const say=m=>{if(window.toast)toast(m)},esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const num=n=>{n=String(n||'').replace(/\D/g,'').slice(0,4);return n.length===4?n.slice(0,2)+'-'+n.slice(2):n.padStart(4,'・').replace(/^(..)(..)$/,'$1 $2');};
 const plate=big=>C.no?`<span class="cp${big?' big':''}"><small>${esc(C.area||'札幌')} ${esc(C.cls||'')}</small><b><i>${esc(C.kana||'わ')}</i>${num(C.no)}</b></span>`:`<span class="cp none">＋ 輸入車牌</span>`;
 const card=document.createElement('div');card.className='mycar';card.id='myCar';
 function draw(){
  const p=C.p;
  card.innerHTML=`<div class="mc-top"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#i-car"></use></svg><div><b>我的車</b><span>${p?`${p.k&&p.k!==japanDateKey()?p.k.slice(5).replace('-','/').replace(/^0/,'').replace('/0','/')+' ':''}${esc(p.t)} 停在${p.n?'「'+esc(p.n)+'」附近':'這裡'}`:'停好車按一下，回來不怕找不到'}</span></div><button type="button" class="mc-plate" aria-label="車牌">${plate()}</button></div>`
   +(p&&p.img?`<button type="button" class="mc-img" aria-label="放大照片"><img src="${p.img}" alt="停車位置照片"></button>`:'')
   +(p?`<div class="mc-btns"><button type="button" class="mc-go">🚶 帶我回車上</button><label class="mc-cam">📷 ${p.img?'重拍':'拍照'}<input type="file" accept="image/*" capture="environment" hidden></label><button type="button" class="mc-new">重記</button></div>`
     :`<div class="mc-btns one"><button type="button" class="mc-save">🅿️ 停好了，記住位置</button></div>`);
 }
 function place(){ /* 取車後到還車前放首頁；其他時候放在租車區 */
  const k=typeof japanDateKey==='function'?japanDateKey():'',on=typeof days!=='undefined'&&k>=days[0].date&&k<=days[7].date;
  const nx=document.getElementById('whereNow'),ess=document.querySelector('#essentials .info-grid');
  if(on&&nx){if(nx.nextElementSibling!==card)nx.insertAdjacentElement('afterend',card);}else if(ess&&ess.nextElementSibling!==card)ess.insertAdjacentElement('afterend',card);
 }
 function near(){try{const d=todayDayIndex();if(days[d].date!==japanDateKey())return '';const n=document.querySelector('#whereNow small'),b=document.querySelector('#whereNow .ns-in b');return n&&b&&/現在在|下一站/.test(n.textContent)&&!/明天/.test(n.textContent)?b.textContent.replace(/（.*?）|\(.*?\)/g,'').trim().slice(0,14):'';}catch(e){return ''}}
 function locate(btn){
  if(!navigator.geolocation)return say('這支手機不能定位');
  const old=btn.textContent;btn.disabled=true;btn.textContent='定位中…';let best=null,id=0,done=false;
  const end=()=>{if(done)return;done=true;navigator.geolocation.clearWatch(id);
   if(!best){btn.disabled=false;btn.textContent=old;return say('抓不到位置，走到戶外再按一次');}
   const t=new Date();C.p={la:+best.latitude.toFixed(6),lo:+best.longitude.toFixed(6),ac:Math.round(best.accuracy),t:String(t.getHours()).padStart(2,'0')+':'+String(t.getMinutes()).padStart(2,'0'),n:near(),k:japanDateKey()};
   save();draw();say(C.p.ac>50?`記住了，可能差 ${C.p.ac} 公尺，建議再拍張照`:'記住了！');};
  id=navigator.geolocation.watchPosition(g=>{if(!best)setTimeout(end,7000);if(!best||g.coords.accuracy<best.accuracy)best=g.coords;if(best.accuracy<=12)end();},e=>{if(e.code===1){done=true;navigator.geolocation.clearWatch(id);btn.disabled=false;btn.textContent=old;say('請到「設定」打開這個網站的定位');}else if(!best)end();},{enableHighAccuracy:true,maximumAge:0,timeout:12000});
  setTimeout(end,60000); /* 第一次會跳權限詢問，等她按完才開始算時間 */
 }
 function sheet(html,label){const s=document.createElement('div');s.className='st-sheet';s.innerHTML=`<div class="st-panel mc-sheet" role="dialog" aria-label="${label}"><button type="button" class="mc-x" aria-label="關閉">✕</button>${html}</div>`;document.body.appendChild(s);s.addEventListener('click',e=>{if(e.target===s||e.target.closest('.mc-x'))s.remove();});return s;}
 function edit(){
  const s=sheet(`<h3>車牌</h3><div class="mc-big">${plate(1)}</div><div class="mc-f"><label>地區<input name="area" value="${esc(C.area||'札幌')}" maxlength="4"></label><label>小字<input name="cls" inputmode="numeric" maxlength="3" placeholder="500" value="${esc(C.cls)}"></label><label>假名<select name="kana">${['わ','れ'].map(k=>`<option${k===(C.kana||'わ')?' selected':''}>${k}</option>`).join('')}</select></label><label class="w">大字<input name="no" inputmode="numeric" maxlength="5" placeholder="1234" value="${esc(C.no)}"></label></div><p class="mc-tip">自動儲存。停車場繳費機問車號，按大字那 4 碼</p>`,'車牌');
  s.addEventListener('input',e=>{const i=e.target;if(!i.name)return;C[i.name]=i.name==='no'?i.value.replace(/\D/g,'').slice(0,4):i.name==='cls'?i.value.replace(/\D/g,''):i.value.trim();save();draw();s.querySelector('.mc-big').innerHTML=plate(1);});
  if(!C.no)setTimeout(()=>{const n=s.querySelector('[name=cls]');n&&n.focus()},60);
 }
 card.addEventListener('click',e=>{const q=x=>e.target.closest(x);
  if(q('.mc-plate'))return edit();
  if(q('.mc-save'))return locate(q('.mc-save'));
  if(q('.mc-new'))return locate(q('.mc-new')); /* 抓到新位置才取代舊的 */
  if(q('.mc-go'))return window.hkOpen(`https://www.google.com/maps/dir/?api=1&destination=${C.p.la},${C.p.lo}&travelmode=walking`);
  if(q('.mc-img')){sheet(`<h3>停車位置</h3><img class="mc-full" src="${C.p.img}" alt="停車位置照片">`,'停車位置照片');}
 });
 card.addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f||!C.p)return;const u=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);C.p.img=c.toDataURL('image/jpeg',.6);if(!save()){delete C.p.img;save();say('手機空間不夠，照片沒存到');}else say('照片存好了');draw();};
  im.onerror=()=>say('這張照片讀不到');im.src=u;});
 draw();place();setInterval(place,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)place();});
})();
