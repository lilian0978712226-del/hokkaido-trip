/* 兩人小廚房的畫圖工具：把「配方」畫成色鉛筆手繪風的圖
   配方 spec = {v:容器, rim:邊色, pat:花樣, base:湯汁/底色, items:[{s:食材形狀, c:顏色, c2:第二色, n:數量, z:大小}]} */
window.Art=(()=>{
const hx=c=>{c=String(c).replace('#','');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))},hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{a=hx(a);b=hx(b);return hex(a.map((v,i)=>v*(1-t)+b[i]*t))},lt=(c,t=.4)=>mix(c,'#fffaf0',t),dk=(c,t=.3)=>{const a=hx(c),m=(Math.max(...a)+Math.min(...a))/2;return hex(a.map(v=>((v-m)*1.06+m)*(1-t)))};
const f1=v=>v.toFixed(1);
function kit(seed){
 let q=seed>>>0||7;const rnd=()=>{q=q+0x6D2B79F5|0;let t=Math.imul(q^q>>>15,1|q);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},u=(a,b)=>a+(b-a)*rnd();
 const line=(p,c,w,o=1)=>{let d=`M${f1(p[0][0])} ${f1(p[0][1])}`;if(p.length===2)d+=`L${f1(p[1][0])} ${f1(p[1][1])}`;else if(p.length===3)d+=`Q${f1(p[1][0])} ${f1(p[1][1])} ${f1(p[2][0])} ${f1(p[2][1])}`;else for(let i=1;i<p.length-1;i++){const m=i<p.length-2?[(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2]:p[i+1];d+=`Q${f1(p[i][0])} ${f1(p[i][1])} ${f1(m[0])} ${f1(m[1])}`}return`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`};
 const poly=(p,c,ed,w=1.8)=>{const n=p.length;let d=`M${f1((p[n-1][0]+p[0][0])/2)} ${f1((p[n-1][1]+p[0][1])/2)}`;for(let i=0;i<n;i++){const z=p[(i+1)%n];d+=`Q${f1(p[i][0])} ${f1(p[i][1])} ${f1((p[i][0]+z[0])/2)} ${f1((p[i][1]+z[1])/2)}`}return`<path d="${d}z" fill="${c}" stroke="${ed||dk(c,.28)}" stroke-width="${w}" stroke-linejoin="round"/>`};
 const sharp=(p,c,ed,w)=>poly(p.flatMap(x=>[x,x]),c,ed,w);
 const blob=(a,b,c,wob=.07,n=12,ed,w=1.8,x=0,y=0,sq=1)=>{const P=[];for(let i=0;i<n;i++){const t=6.2832*i/n,k=1+u(-wob,wob);let ct=Math.cos(t),st=Math.sin(t);if(sq!==1){ct=Math.sign(ct)*Math.abs(ct)**sq;st=Math.sign(st)*Math.abs(st)**sq}P.push([x+a*1.04*k*ct,y+b*1.04*k*st])}return poly(P,c,ed,w)};
 const hatch=(a,b,c,n=4,w=1.6,o=.55)=>{let s='';for(let i=0;i<n;i++){const t=(i+.5)/n*2-1,x=t*a*.62+u(-.05,.05)*a,l=b*.62*Math.sqrt(Math.max(.1,1-t*t))*u(.6,1);s+=line([[x-l*.5,-l],[x+l*.5,l*u(.3,1)]],c,w,o)}return s};
 const at=(x,y,r,g,s=1)=>`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${Math.round(r)}) scale(${s.toFixed(2)})">${g}</g>`,el=(x,y,a,b,c)=>`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${a}" ry="${b}" fill="${c}"/>`;
 return{rnd,u,line,poly,sharp,blob,hatch,at,el}}
/* 食材形狀：回傳以 (0,0) 為中心的圖；c 主色、e 第二色 */
const S={
cube:[(k,c)=>k.blob(14,12,c,.08,12,null,1.8,0,0,.55)+k.poly([[-11,-10],[10,-10],[8,-3],[-10,-2]],lt(c,.32),lt(c,.2),.6)+k.hatch(14,12,dk(c,.22),4,1.5,.5),'#9a5a34'],
slice:[(k,c,e)=>k.poly([[-25,-6],[-12,-13],[0,-10],[12,-14],[25,-6],[25.5,5],[12,11],[0,13],[-12,10],[-25.5,7]],c)+k.line([[-22,-5],[-10,-10],[0,-7],[12,-11],[22,-4]],e||lt(c,.7),5)+k.line([[-21,3],[-8,6],[8,7],[22,2]],e||lt(c,.7),2.4,.9)+k.hatch(24,12,dk(c,.22),6,1.4,.45),'#a5552c'],
coin:[(k,c,e)=>k.blob(11,9.5,c,.05)+k.blob(6.4,5,e||lt(c,.4),.08,9,lt(c,.15),1)+k.hatch(10,8,dk(c,.15),3,1.2,.5),'#f58a35'],
ring:[(k,c)=>k.blob(4.8,4,'#f3fadb',.06,9,c,2.8),'#5aa845'],
strip:[(k,c)=>k.line([[-15,2],[0,-5],[15,2]],dk(c,.2),7.6)+k.line([[-15,2],[0,-5],[15,2]],c,5.8)+k.line([[-10,-1],[0,-6],[8,-1.500]],lt(c,.5),1.5,.8),'#5fae4a'],
shred:[(k,c)=>k.line([[-12,2],[0,-3],[12,1]],c,2.8),'#f0d27a'],
leaf:[(k,c)=>k.poly([[-22,0],[-11,-10],[7,-9.5],[22,0],[8,9.5],[-10,10]],c,dk(c,.25))+k.line([[-25,1],[0,-1],[16,0]],lt(c,.6),2.2)+[-10,-2,6].map(x=>[-1,1].map(q=>k.line([[x,0],[x+5,q*6]],lt(c,.45),1.3,.85)).join('')).join(''),'#4f9f45'],
cabbage:[(k,c)=>{const P=[];for(let i=0;i<14;i++)P.push([24*k.u(.88,1.14)*Math.cos(i*.4488),17*k.u(.86,1.14)*Math.sin(i*.4488)]);return k.poly(P,c,dk(c,.22),2)+k.line([[-19,6],[0,1],[15,-6]],'#fbfbe6',5)+[[-8,-9],[1,-11],[-4,10],[6,8]].map(p=>k.line([[p[0],1],[p[0]+7,p[1]]],'#fbfbe6',1.6,.9)).join('')},'#c9e08c'],
mushroom:[(k,c)=>k.blob(16,13,c,.03,16,dk(c,.3),2)+k.hatch(15,12,dk(c,.22),6,1.6,.5)+k.line([[-9,-1],[9,1]],'#f8e4bf',3.4)+k.line([[0,-8],[0,8]],'#f8e4bf',3.4),'#8a5a38'],
clam:[(k,c)=>k.blob(17,8,dk(c,.12),.03,14,dk(c,.35),1.8,0,8)+k.blob(12,5.4,'#ffc678',.08,11,'#ee9a49',1.6,0,7)+k.poly([[-17,3],[-14,-10],[0,-15],[14,-10],[17,3],[0,9]],c,dk(c,.32),2)+[-13,-7,0,7,13].map(x=>k.line([[0,6],[x*.6,-4],[x,-9+Math.abs(x)*.25]],dk(c,.25),1.7,.8)).join(''),'#c79a76'],
shrimp:[(k,c)=>k.line([[-10,8],[-13,-7],[2,-11],[11,-1],[8,9]],dk(c,.16),11.4)+k.line([[-10,8],[-13,-7],[2,-11],[11,-1],[8,9]],c,8.6)+[[[-14,3],[-7,3]],[[-11,-8],[-6,-3]],[[-2,-13],[-1,-6]],[[8,-9],[4,-4]]].map(p=>k.line(p,'#fff0e4',2)).join('')+k.poly([[4,9],[13,9],[12,17],[8,13],[3,17]],'#e2543a'),'#ffa782'],
drumstick:[(k,c)=>k.line([[12,-7],[27,-15]],'#cdbb9c',8)+k.line([[12,-7],[27,-15]],'#fffaf0',5.6)+k.blob(4,3.6,'#fffaf0',.05,8,'#cdbb9c',1.4,28,-18)+k.blob(4,3.6,'#fffaf0',.05,8,'#cdbb9c',1.4,31,-12)+k.at(-2,0,-22,k.blob(21,15,c,.06,13,dk(c,.28),2)+k.hatch(19,13,dk(c,.2),6,1.8,.5)+k.line([[-10,-7],[-2,-10],[7,-8]],lt(c,.6),3,.85)),'#dc9a4c'],
radish:[(k,c)=>`<path d="M-20 0V9C-20 22 20 22 20 9V0z" fill="${dk(c,.12)}" stroke="${dk(c,.3)}" stroke-width="1.8"/>`+k.blob(20,14,c,.02,16,dk(c,.25))+k.blob(13,8.5,lt(c,.4),.04,12,dk(c,.1),1.4),'#f3e2b8'],
tofu:[(k,c)=>k.sharp([[-19,-9],[9,-12],[19,-3],[-8,2]],c,'#cdbd98',1.6)+k.sharp([[-19,-9],[-8,2],[-8,14],[-19,3]],dk(c,.06),'#cdbd98',1.6)+k.sharp([[-8,2],[19,-3],[19,9],[-8,14]],dk(c,.03),'#cdbd98',1.6),'#fffdf4'],
corn:[(k,c)=>k.blob(4.8,4.4,c,.1,8,dk(c,.18),1.3)+k.el(-1.2,-1.2,1.2,1.2,lt(c,.7)),'#ffc02e'],
pea:[(k,c)=>k.blob(4.6,4.4,c,.05,9,dk(c,.25),1.4)+k.el(-1.2,-1.2,1.1,1.1,lt(c,.7)),'#6db348'],
berry:[(k,c)=>k.blob(6,5.4,c,.05,10,dk(c,.3),1.5)+k.el(-1.8,-1.8,1.4,1.4,lt(c,.65)),'#cf3226'],
onion:[k=>k.line([[-13,5],[0,-9],[13,5]],'#d9c7a0',5.6)+k.line([[-13,5],[0,-9],[13,5]],'#fffaf0',3.8)+k.line([[-8,7],[0,-2],[8,7]],'#fffaf0',2.6),'#fffaf0'],
bamboo:[(k,c)=>k.poly([[-11,14],[0,-20],[11,14],[0,17]],c,dk(c,.25),2.2)+[[7,8],[5,1],[3,-6]].map(p=>k.line([[-p[0],p[1]],[0,p[1]+2],[p[0],p[1]]],dk(c,.15),1.8)).join(''),'#f5d57c'],
ball:[(k,c)=>k.blob(13,12.4,c,.03,14,dk(c,.28),1.9)+k.hatch(13,13,dk(c,.18),5,1.5,.5)+k.line([[-6.500,-4],[-1.300,-8]],lt(c,.6),2.8),'#b98a70'],
chili:[(k,c)=>k.blob(5.6,4.4,'#ffe3cf',.05,9,c,2.6),'#d8321f'],
friedegg:[k=>k.blob(27,23,'#fffdf6',.11,14,'#d79a47',2.6)+k.blob(9.5,8.6,'#ffb01f',.03,14,'#e8890f',1.8)+k.line([[-4.500,-3],[-1,-5]],'#fff0b5',2.6),'#ffb01f'],
halfegg:[(k,c)=>k.blob(14,12,'#fffdf4',.03,14,'#d6c29c',2)+k.blob(7.4,6.5,c,.04,12,dk(c,.18),1.6),'#ffab1f'],
scramble:[(k,c)=>k.blob(20,14,c,.15,11,dk(c,.16))+k.blob(11,6,lt(c,.45),.2,9,lt(c,.35),1,-3,-3)+k.hatch(18,12,dk(c,.14),4,1.6,.55),'#ffd24a'],
tomato:[(k,c)=>k.poly([[-17,-6],[0,-11],[17,-6],[13,8],[0,14],[-13,8]],c,dk(c,.25),1.9)+k.poly([[-12,-4],[0,-7],[12,-4],[9,5],[0,9],[-9,5]],lt(c,.35),lt(c,.35),.5)+k.line([[0,-6],[0,8]],c,2.4)+[[-6,0],[-4,4],[6,0],[4,4]].map(p=>k.el(p[0],p[1],1.5,2.4,'#ffe9a8')).join(''),'#e2412f'],
cucumber:[(k,c)=>k.blob(15,13,c,.03,14,dk(c,.25),1.6)+k.blob(12,10.2,'#e2f1b5',.03,14,'#b9d987',1.4)+[0,1,2,3,4,5].map(i=>k.el(5.4*Math.cos(i*1.047),4.6*Math.sin(i*1.047),1.8,1.300,'#a9cb74')).join(''),'#4f9a3f'],
lemon:[(k,c)=>k.blob(17,16,c,.02,16,dk(c,.14))+k.blob(13.5,12.7,lt(c,.6),.02,16,'#fff9d8',1.6)+[0,1,2,3,4,5,6,7].map(i=>k.line([[0,0],[12*Math.cos(i*.785),11.4*Math.sin(i*.785)]],c,1.8)).join(''),'#ffd83b'],
broccoli:[(k,c)=>{let o=k.poly([[-5,4],[5,4],[7,17],[0,19],[-7,17]],'#b9d987','#8caf5a',1.6);for(const[x,y,a]of[[-10,0,8.5],[10,0,8.5],[0,-8,10],[0,2,8.5]])o+=k.blob(a,a*.88,c,.12,9,dk(c,.25),1.7,x,y);for(let i=0;i<9;i++)o+=k.el(k.u(-13,13),k.u(-13,5),1.5,1.5,lt(c,.5));return o},'#4f9f45'],
sausage:[(k,c)=>k.line([[-26,5],[0,-6],[26,5]],dk(c,.35),18)+k.line([[-26,5],[0,-6],[26,5]],c,14.5)+k.line([[-24,1],[0,-9],[20,0]],lt(c,.45),3)+[-18,-6,6,18].map(x=>k.line([[x-3,-5+Math.abs(x)*.2],[x+3,6+Math.abs(x)*.2]],dk(c,.45),2.8,.85)).join(''),'#c4472e'],
roll:[(k,c,e)=>{let o=k.poly([[-32,-10],[-10,-13],[14,-12],[32,-9],[34,2],[32,11],[8,13],[-16,13],[-33,10]],c,dk(c,.28),2.2)+k.blob(6.5,10.5,e||'#ffc9a8',.05,12,dk(c,.2),1.8,32,1);for(let i=0;i<24;i++){const x=k.u(-28,22),y=k.u(-9,9);o+=k.line([[x,y],[x+k.u(-3,3),y+k.u(-3,3)]],i%2?lt(c,.45):dk(c,.2),2.2,.8)}return o},'#e3a03f'],
bun:[(k,c)=>{let o=k.poly([[-26,11],[-25,-4],[-13,-19],[0,-24],[13,-19],[25,-4],[26,11],[13,20],[-13,20]],c,dk(c,.2),2.2);for(let i=0;i<8;i++){const t=i*.785;o+=k.line([[Math.cos(t)*4,-13+Math.sin(t)*2.5],[Math.cos(t+.35)*10,-9+Math.sin(t+.35)*8],[Math.cos(t+.5)*18,-5+Math.sin(t+.5)*13]],dk(c,.12),1.9)}return o},'#fffcf2'],
dumpling:[(k,c)=>k.poly([[-26,8],[-20,-8],[-8,-15],[8,-15],[20,-8],[26,8],[12,14],[-12,14]],c,dk(c,.25),2.2)+[-16,-9,-2,5,12].map(x=>k.line([[x,-11+Math.abs(x)*.25],[x+3,-3]],dk(c,.15),2)).join('')+k.line([[-22,8],[0,12],[22,8]],'#dc9a42',4,.85),'#fff3d4'],
oyster:[(k,c)=>k.blob(15,11,c,.14,12,dk(c,.45),2.4)+k.blob(8,5.4,lt(c,.6),.12,9,dk(c,.15),1.2,-2,-2)+k.line([[-11,6],[-3,9],[5,7],[12,3]],dk(c,.55),2.6),'#cfc8bb'],
garlic:[k=>k.poly([[-7,5],[-4,-6],[2,-9],[6,-3],[7,5],[0,8]],'#fffaf0','#cdb98f',1.7)+k.line([[-2,-3],[-1,5]],'#dccaa0',1.3),'#fffaf0'],
sesame:[(k,c)=>k.line([[-1.300,0],[1.300,0]],c,2.2),'#fff3d0'],
pepper:[(k,c)=>k.el(0,0,1.4,1.4,c),'#3a2a28'],
boba:[(k,c)=>k.blob(6,5.7,c,.04,10,dk(c,.4),1.4)+k.el(-1.7,-1.7,1.5,1.5,lt(c,.45)),'#4a2c22'],
strawberry:[(k,c)=>k.poly([[-12,-8],[0,-12],[12,-8],[11,4],[0,17],[-11,4]],c,dk(c,.28),2)+[[-5,-2],[4,-3],[0,4],[-4,7],[5,5]].map(p=>k.el(p[0],p[1],1,1.500,'#ffe9a8')).join('')+k.poly([[-9,-9],[-3,-16],[0,-10],[4,-16],[9,-9],[0,-6]],'#4f9f45','#2f6f2c',1.4),'#e2412f'],
cake:[(k,c,e)=>k.sharp([[-34,4],[30,-12],[34,-4],[34,20],[-30,26],[-34,22]],e||'#f6d9a4','#b57f45',2)+k.line([[-32,15],[33,8]],'#fffaf0',5)+k.sharp([[-34,4],[4,-22],[34,-8],[34,-1],[-34,9]],c,dk(c,.2),2)+k.hatch(28,8,dk(c,.12),6,1.500,.4),'#fffaf0'],
toast:[(k,c,e)=>k.poly([[-24,-20],[0,-24],[24,-20],[24,-4],[20,2],[20,22],[-20,22],[-20,2],[-24,-4]],dk(c,.25),dk(c,.45),2.2)+k.poly([[-19,-15],[0,-18],[19,-15],[18,-5],[15,2],[15,17],[-15,17],[-15,2],[-18,-5]],e||c,lt(c,.2),1),'#f3cf8c'],
burger:[(k,c)=>k.poly([[-34,12],[34,12],[31,25],[-31,25]],c,dk(c,.3),2.2)+k.line([[-34,10],[-20,14],[-7,9],[7,14],[20,9],[34,11]],'#7cc05a',7)+k.line([[-31,4],[31,4]],'#7a4326',10)+k.line([[-31,-3],[31,-3]],'#ffcf45',5)+k.poly([[-34,-6],[-31,-22],[-14,-32],[14,-32],[31,-22],[34,-6]],c,dk(c,.3),2.2)+[[-14,-22],[0,-26],[14,-21],[-5,-16],[8,-15]].map(p=>k.line([[p[0]-1.500,p[1]],[p[0]+1.500,p[1]]],'#fff3d0',2.6)).join(''),'#dc9a45'],
wedge:[(k,c,e)=>k.sharp([[-26,-16],[26,-16],[0,32]],e||'#ffd257',dk(c,.2),2)+k.line([[-27,-17],[0,-21],[27,-17]],c,9)+k.blob(5,4.6,'#d0402e',.04,10,'#8f1c18',1.4,-7,-5)+k.blob(5,4.6,'#d0402e',.04,10,'#8f1c18',1.4,7,1),'#d08a3c'],
cream:[(k,c)=>k.blob(20,13,c,.05,14,dk(c,.16),1.8,0,8)+k.blob(14,9.500,c,.05,14,dk(c,.16),1.8,1,-3)+k.blob(7.500,6.500,c,.05,12,dk(c,.16),1.8,0,-13)+k.hatch(17,10,dk(c,.08),4,1.500,.5),'#fffaf0'],
skewer:[(k,c)=>k.line([[-46,0],[46,0]],'#c98a3f',3.4)+[-24,-4,16].map(x=>k.at(x,0,k.u(-8,8),S.cube[0](k,c),.86)).join(''),'#a5552c'],
steak:[(k,c)=>k.poly([[-42,-6],[-28,-26],[4,-28],[34,-20],[44,2],[30,22],[-4,24],[-34,16]],c,dk(c,.4),2.6)+[-24,-6,12,28].map(x=>k.line([[x-8,-17+Math.abs(x)*.2],[x+7,15-Math.abs(x)*.2]],dk(c,.45),4.2,.8)).join('')+k.line([[-34,-8],[-22,-20],[4,-22]],lt(c,.35),3,.8),'#8a4a2c'],
donut:[(k,c,e)=>{let o=k.blob(33,30,'#cf8436',.03,20,'#8f5218',2.400,0,2)+k.blob(30,26,c,.05,16,dk(c,.18),2,0,-1)+k.blob(9.500,8,'#fff5f8',.04,12,'#a8651f',2.200);for(let i=0;i<22;i++){const t=i*2.4,r=14+k.u(0,10);o+=k.line([[r*1.05*Math.cos(t)-1.500,r*.9*Math.sin(t)],[r*1.05*Math.cos(t)+1.500,r*.9*Math.sin(t)+1]],e||'#fffaf0',2.6)}return o},'#e3a04e'],
wheel:[(k,c)=>`<path d="M-30 -2V12C-30 30 30 30 30 12V-2z" fill="${lt(c,.45)}" stroke="${dk(c,.3)}" stroke-width="2.2"/>`+k.blob(30,18,c,.015,18,dk(c,.28),2.2,0,-3)+k.blob(22,12.500,lt(c,.22),.03,16,dk(c,.1),1.6,0,-4),'#d98f3c'],
log:[(k,c,e)=>k.poly([[-40,-10],[0,-14],[40,-10],[43,2],[40,12],[0,15],[-40,12],[-43,2]],c,dk(c,.3),2.4)+[-24,-6,12,28].map(x=>k.line([[x-6,-9],[x+3,6]],e||dk(c,.25),3,.75)).join(''),'#dc9a45']};
const FISH=(k,c,belly,char)=>{let o=k.poly([[48,0],[60,-5],[82,-25],[77,0],[83,24],[60,6]],dk(c,.08),dk(c,.35),2.2)+k.poly([[-10,-24],[8,-37],[27,-29],[26,-16]],dk(c,.12),dk(c,.35),2)+k.poly([[-76,2],[-60,-19],[-30,-28],[8,-26],[38,-14],[58,-2],[38,13],[6,25],[-32,25],[-62,17]],c,dk(c,.35),2.6)+k.poly([[-68,8],[-30,8],[10,7],[48,2],[30,14],[4,22],[-32,22],[-58,16]],belly,belly,.5);
 if(char)o+=[-22,-4,14,31].map(x=>k.line([[x-5,-17+Math.abs(x)*.12],[x+4,13-Math.abs(x)*.12]],dk(c,.55),4.6,.85)).join('');
 return o+k.line([[-44,-19],[-38,0],[-45,17]],dk(c,.35),2.4)+k.poly([[-34,2],[-20,-1],[-18,10],[-32,12]],dk(c,.1),dk(c,.35),1.6)+k.el(-57,-5,5.4,5.4,'#fffdf6')+k.el(-57,-5,3,3,'#2b2226')+k.line([[-74,5],[-68,7],[-64,6]],dk(c,.4),2)};
const NOROT={bun:15,dumpling:18,clam:50,broccoli:25,mushroom:30,cake:6,burger:0,toast:14,tofu:12,radish:12,cream:0,wheel:6,friedegg:20,halfegg:20,strawberry:25,wedge:40,steak:14,skewer:14,log:14,roll:16,sausage:16,donut:30,bamboo:50,cube:35};
const OK=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c.toLowerCase():null,RIMS=['#5d8fd1','#d9534a','#58a07a','#e8a23a','#8f7fd6','#e0785a','#4f83c4','#8a5a38'];
const clamp=(v,a,b,d)=>{v=+v;return v>=a?Math.min(v,b):v<a?a:d};
/* 配方檢查：只收認得的東西 */
function clean(s){if(!s||typeof s!=='object')return null;const V=['plate','oval','bowl','pot','pan','cup','steamer','ricebowl','board'],items=(Array.isArray(s.items)?s.items:[]).slice(0,9).map(i=>{if(!i||typeof i!=='object')return null;
  if(i.s==='path'){const d=String(i.d||'');return d.length<700&&/^[MmLlQqCcHhVvSsTtAaZz0-9 ,.\-]+$/.test(d)&&/^\s*M/.test(d)?{s:'path',d,c:OK(i.c)||'#e0b070'}:null}
  if(!S[i.s]&&!['fish','noodles','rice'].includes(i.s))return null;const o={s:i.s,n:Math.round(clamp(i.n,1,40,5)),z:clamp(i.z,.4,2,1)};if(OK(i.c))o.c=OK(i.c);if(OK(i.c2))o.c2=OK(i.c2);return o}).filter(Boolean);
 if(!items.length&&s.v!=='cup')return null;return{v:V.includes(s.v)?s.v:'plate',rim:OK(s.rim)||'#5d8fd1',pat:['line','flower','dash','dot','stripe','wave'].includes(s.pat)?s.pat:'line',...(OK(s.base)?{base:OK(s.base)}:{}),items}}
function svg(sp,seed){
 const k=kit(seed),{u,line,poly,blob,hatch,at,el}=k,o=[],add=x=>o.push(x),rim=sp.rim,pat=sp.pat;let g=[100,101,60,53],K=1.12,Z=.98,after='';
 const pattern=(c2)=>{if(pat==='wave'||pat==='line')for(const[y,q]of[[124,.9],[142,.72]])add(line([...Array(13)].map((_,i)=>[100+(i-6)*q*13,y+(i%2?4:-4)-Math.abs(i-6)*1.6]),c2,3.6));
  else if(pat==='flower')for(const[x,y]of[[56,128],[100,140],[144,128]])add([0,1,2,3,4].map(i=>el(x+6*Math.cos(i*1.2566),y+6*Math.sin(i*1.2566),4.8,4.8,c2)).join('')+el(x,y,3.6,3.6,'#ffcf4a'));
  else if(pat==='dot')for(const[x,y]of[[40,116],[66,126],[100,131],[134,126],[160,116],[56,144],[84,150],[116,150],[144,144]])add(el(x,y,4.2,4.2,c2));
  else for(let i=0;i<9;i++){const t=(i-4)/4,a=Math.abs(t);add(line([[100+t*73,118-a*11],[100+t*61,136-a*12],[100+t*42,158-a*12]],c2,4))}};
 const plate=oval=>{const rx=oval?92:86,ry=oval?62:79;add(`<ellipse cx="103" cy="110" rx="${rx}" ry="${ry}" fill="#5a4a55" opacity=".13"/>`+blob(rx,ry,'#fffdf8',.008,28,mix(rim,'#8a8a90',.35),2.6,100,102));
  if(pat==='flower')for(let i=0;i<9;i++){const t=i/9*6.283+.2,x=100+rx*.86*Math.cos(t),y=102+ry*.86*Math.sin(t);add([[3.2,0],[-3.2,0],[0,3.2],[0,-3.2]].map(p=>el(x+p[0],y+p[1],2.5,2.5,rim)).join('')+el(x,y,1.7,1.7,'#ffd34d'))}
  else if(pat==='dash')for(let i=0;i<26;i++){const t=i/26*6.283;add(line([[100+rx*.83*Math.cos(t),102+ry*.83*Math.sin(t)],[100+rx*.93*Math.cos(t),102+ry*.93*Math.sin(t)]],rim,3))}
  else if(pat==='dot')for(let i=0;i<18;i++){const t=i/18*6.283;add(el(100+rx*.88*Math.cos(t),102+ry*.88*Math.sin(t),2.6,2.6,rim))}
  else add(`<ellipse cx="100" cy="102" rx="${rx*.9}" ry="${ry*.9}" fill="none" stroke="${rim}" stroke-width="3.6"/>`);
  if(sp.base)add(blob(oval?72:62,oval?42:54,sp.base,.05,16,dk(sp.base,.12),1.5,100,102)+at(100,102,0,hatch(60,50,dk(sp.base,.14),9,2.6,.4)));g=oval?[100,101,64,40]:[100,101,60,53]};
 const soup=(b,y)=>add(blob(75,34,b,.015,24,dk(b,.16),2,100,y)+at(100,y,0,hatch(75,34,dk(b,.12),11,2.4,.38)+hatch(75,34,lt(b,.5),7,2,.4)));
 const foot=`<path d="M74 160L78 174Q100 180 122 174L126 160z" fill="${dk(rim,.15)}"/>`,sh='<ellipse cx="104" cy="172" rx="60" ry="10" fill="#5a4a55" opacity=".14"/>';
 const c2=mix(rim,'#ffffff',.92);
 if(sp.v==='plate'||sp.v==='oval')plate(sp.v==='oval');
 else if(sp.v==='board'){add(`<rect x="16" y="50" width="172" height="112" rx="16" fill="#5a4a55" opacity=".13"/><rect x="12" y="44" width="176" height="112" rx="16" fill="#d9a666" stroke="#9a6a30" stroke-width="3"/>`+[62,84,106,128].map(y=>line([[22,y],[80,y+3],[130,y-3],[178,y]],'#c08a48',2,.6)).join(''));g=[100,98,66,40]}
 else if(sp.v==='bowl'){add(sh+foot+`<path d="M14 78C16 126 44 166 100 167 156 166 184 126 186 78z" fill="${rim}" stroke="${dk(rim,.25)}" stroke-width="2.4"/>`);pattern(c2);add(`<ellipse cx="100" cy="78" rx="86" ry="42" fill="#fffaf0" stroke="${dk(rim,.12)}" stroke-width="3.4"/>`);soup(sp.base||'#f3e0a8',80);g=[100,75,58,24];K=1.26}
 else if(sp.v==='ricebowl'){const b=sp.base||'#fffef9';add(sh+`<path d="M16 86C14 50 48 38 100 38 152 38 186 50 184 86 170 118 30 118 16 86z" fill="${b}" stroke="${dk(b,.18)}" stroke-width="2.4"/>`);for(let i=0;i<130;i++){const x=u(24,176),q=(x-100)/84;add(at(x,u(46+q*q*44,112-q*q*20),u(-80,80),line([[-3,.5],[3,-.5]],dk(b,.16),4.8)+line([[-2.800,.4],[2.800,-.6]],lt(b,.3),3.4)))}
  after=foot+`<path d="M12 84C40 114 160 114 188 84 184 128 156 166 100 167 44 166 16 128 12 84z" fill="${rim}" stroke="${dk(rim,.25)}" stroke-width="2.4"/>`+line([[13,85],[56,106],[100,107],[144,106],[187,85]],dk(rim,.12),4);g=[100,70,56,20];K=1.15}
 else if(sp.v==='pot'){for(const q of[-1,1])add(line([[100+q*80,82],[100+q*104,78],[100+q*98,106],[100+q*76,108]],dk(rim,.12),10));add(sh+`<path d="M18 80C18 134 34 164 100 165 166 164 182 134 182 80z" fill="${rim}" stroke="${dk(rim,.25)}" stroke-width="2.4"/>`+line([[30,122],[60,136],[100,140],[140,136],[170,122]],lt(rim,.45),4,.8)+`<ellipse cx="100" cy="80" rx="84" ry="42" fill="${lt(rim,.55)}" stroke="${dk(rim,.12)}" stroke-width="4"/>`);soup(sp.base||'#a5602c',82);g=[100,77,58,25];K=1.22;Z=.88}
 else if(sp.v==='pan'){add('<path d="M150 150L186 188" stroke="#3b3a40" stroke-width="19" stroke-linecap="round"/>'+blob(84,80,'#4a4950',.008,28,'#333238',3,94,96)+blob(71,67,'#5b5a62',.01,28,'#3f3e45',2,94,96)+at(94,96,0,hatch(70,66,'#7a7982',9,1.8,.4)));if(sp.base)add(blob(60,56,sp.base,.05,16,dk(sp.base,.12),1.5,94,96));g=[94,96,52,48]}
 else if(sp.v==='steamer'){add('<ellipse cx="104" cy="164" rx="80" ry="14" fill="#5a4a55" opacity=".14"/><path d="M14 92V136C14 174 186 174 186 136V92z" fill="#e6b468" stroke="#a8702a" stroke-width="2.6"/>'+line([[15,112],[60,138],[140,138],[185,112]],'#a8702a',3)+blob(86,48,'#f0cb8a',.01,28,'#a8702a',3,100,92)+blob(74,39,'#fff3d6',.01,28,'#c99a52',2,100,92));g=[100,90,52,24]}
 else{/* cup */const b=sp.base||'#d9a566',top=OK(sp.items[0]?.c2)&&sp.items[0].s==='boba'?b:b;Z=.98;add('<ellipse cx="104" cy="184" rx="44" ry="7" fill="#5a4a55" opacity=".14"/>'+line([[108,44],[116,6]],dk(rim,.2),11)+line([[108,44],[116,6]],rim,8)+`<path d="M56 46L66 178Q100 186 134 178L144 46z" fill="#f2fafc" stroke="#8fb0c4" stroke-width="3"/>`+k.sharp([[59,66],[141,66],[132,174],[100,179],[68,174]],b,dk(b,.06),1)+at(100,118,0,hatch(34,52,dk(b,.12),8,2.4,.4)));
  for(const[x,y]of[[82,78],[112,84],[96,100]])add(at(x,y,u(-25,25),S.cube[0](k,'#eaf7fb'),.85));
  after=`<path d="M50 34C50 30 54 28 58 28L142 28C146 28 150 30 150 34L150 46C116 52 84 52 50 46z" fill="#ffffff" stroke="#8fb0c4" stroke-width="3"/>`+line([[68,62],[76,162]],'#ffffff',4,.75);g=[100,144,26,24];K=.95}
 const spots=(n,f)=>{const ph=u(0,6.28),r=[];for(let i=0;i<n;i++){const q=Math.sqrt((i+.55)/n)*f,t=ph+i*2.39996+u(-.2,.2);r.push([g[0]+g[2]*q*Math.cos(t),g[1]+g[3]*q*Math.sin(t)])}return r.sort((a,b)=>a[1]-b[1])};
 const small=['ring','sesame','pepper','corn','pea','berry','chili','garlic','shred'];
 const big=sp.items.filter(i=>i.s!=='path'&&!['fish','noodles','rice',...small].includes(i.s)&&!(i.n===1&&i.z>=1.200)),slots=[];if(big.length>1){const t=Math.min(22,big.reduce((a,i)=>a+i.n,0)),P=spots(t,.84),L=[];const left=big.map(i=>i.n);while(L.length<t&&left.some(v=>v>0))big.forEach((b,j)=>{if(left[j]-->0&&L.length<t)L.push(b)});for(let i=L.length-1;i>0;i--){const j=Math.floor(k.rnd()*(i+1));[L[i],L[j]]=[L[j],L[i]]}L.forEach((b,i)=>slots.push([b,P[i]]))}let mixed=false;
 for(const it of sp.items){
  if(slots.length&&big.includes(it)){if(mixed)continue;mixed=true;for(const[b,p]of slots){const[fn,dc]=S[b.s],R=NOROT[b.s]??180;add(at(p[0],p[1],u(-R,R),fn(k,b.c||dc,b.c2),K*b.z*u(.93,1.08)))}continue}
  if(it.s==='path'){add(`<path d="${it.d}" fill="${it.c}" stroke="${dk(it.c,.3)}" stroke-width="2.2" stroke-linejoin="round"/>`);continue}
  if(it.s==='fish'){const c=it.c||'#8fa3b0',b=it.c2||lt(c,.7),z=(sp.v==='oval'?1.02:sp.v==='plate'?.86:.8)*Math.min(1.1,it.z);add(at(g[0]-2,g[1],-7,FISH(k,c,b,!sp.base&&sp.v!=='bowl'&&sp.v!=='pot'),z));continue}
  if(it.s==='noodles'){const c=it.c||'#f2cf7a',n=12;for(let i=0;i<n;i++){const e=(i-(n-1)/2)/(n/2),y=e*(g[3]*.84),a=g[2]*.88*Math.sqrt(Math.max(.12,1-e*e*.85)),h=g[3]*.25,p=[[-a,y],[-a*.6,y-h],[-a*.2,y+h*.9],[a*.2,y-h],[a*.6,y+h*.9],[a,y]].map(q=>[g[0]+q[0],g[1]+q[1]+u(-2,2)]);add(line(p,dk(c,.2),6.6*it.z)+line(p,c,4.8*it.z)+line(p,lt(c,.5),1.2,.8))}continue}
  if(it.s==='rice'){const c=it.c||'#fff5d8';add(blob(g[2],g[3],dk(c,.08),.04,16,dk(c,.2),1.6,g[0],g[1]));for(const[x,y]of spots(200,.98))add(at(x,y,u(-80,80),line([[-3.200,.6],[3.200,-.6]],dk(c,.2),5)+line([[-3,.6],[3,-.6]],lt(c,.35),3.4)));continue}
  const[fn,dc]=S[it.s],c=it.c||dc,R=NOROT[it.s]??180,n=it.n,ksz=sp.v==='cup'?K:K*(sp.v==='steamer'?.95:1),far=n===1?0:small.includes(it.s)?.92:.82;
  const ps=n===1?[[g[0],g[1]]]:n===2?[[g[0]-g[2]*.42,g[1]-g[3]*.1],[g[0]+g[2]*.42,g[1]+g[3]*.12]]:n===3?[[g[0]-g[2]*.46,g[1]-g[3]*.36],[g[0]+g[2]*.46,g[1]-g[3]*.24],[g[0],g[1]+g[3]*.48]]:spots(n,far);
  for(const[x,y]of ps)add(at(x,y,u(-R,R),fn(k,c,it.c2),ksz*it.z*u(.93,1.08)))}
 return`<svg xmlns="http://www.w3.org/2000/svg" width="528" height="528" viewBox="0 0 200 200"><g transform="translate(${f1(100-100*Z)} ${f1(100-100*Z)}) scale(${Z})">${o.join('')}${after}</g></svg>`}
/* 色鉛筆質感：邊緣微微抖動＋斜向筆觸＋紙紋 */
async function paint(sp,bg,seed){
 const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg(sp,seed));await im.decode();
 const W=440,cv=document.createElement('canvas');cv.width=cv.height=W;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,W);const src=x.getImageData(0,0,W,W).data,out=x.createImageData(W,W),d=out.data,r=kit(seed+99).rnd,N=W*W,n=new Float32Array(N);for(let i=0;i<N;i++)n[i]=r()+r()-1;
 const G=28,gr=[0,1].map(()=>Float32Array.from({length:(G+2)**2},()=>r()*2-1)),sm=(a,px,py)=>{const fx=px/W*G,fy=py/W*G,i=fx|0,j=fy|0,s=fx-i,t=fy-j,p=j*(G+2)+i,q=s*s*(3-2*s),w=t*t*(3-2*t);return(a[p]*(1-q)+a[p+1]*q)*(1-w)+(a[p+G+2]*(1-q)+a[p+G+3]*q)*w};
 const b=hx(bg);for(let y=0;y<W;y++)for(let X=0;X<W;X++){const i=y*W+X;let s=0;for(let k=-6;k<=6;k++){const a=X+k,c=y-k;if(a>=0&&a<W&&c>=0&&c<W)s+=n[c*W+a]}
  const fine=(n[i]+(n[i+1]||0)+(n[i+W]||0))/3,e=s/13*4.6+fine*1.7,sx=Math.max(0,Math.min(W-1,Math.round(X+sm(gr[0],X,y)*2.200))),sy=Math.max(0,Math.min(W-1,Math.round(y+sm(gr[1],X,y)*2.200))),j=(sy*W+sx)*4,al=src[j+3]/255,g=1+.055*e,gap=Math.max(0,Math.min(.4,(e-1.300)*.42)),pg=1+.011*e;
  for(let c=0;c<3;c++){const v=Math.min(255,src[j+c]*g)*(1-gap)+gap*[255,251,242][c];d[i*4+c]=v*al+Math.min(255,b[c]*pg)*(1-al)}d[i*4+3]=255}
 x.putImageData(out,0,0);const bl=await new Promise(z=>cv.toBlob(z,'image/jpeg',.88));return URL.createObjectURL(bl)}
/* 照菜名和材料自動配：不用連線也畫得出來 */
const W=[[/蝦|海鮮|三鮮/,'shrimp',6],[/海鮮|三鮮/,'clam',4],[/蛤|貝/,'clam',7],[/蚵|牡蠣/,'oyster',7],[/雞腿|雞翅|雞湯|棒棒腿/,'drumstick',3],[/香腸|熱狗/,'sausage',3],[/丸/,'ball',6],[/豆腐/,'tofu',5],[/香菇|蘑菇|菇/,'mushroom',4],[/花椰/,'broccoli',6],[/高麗菜|白菜|生菜|大陸妹|娃娃菜/,'cabbage',6],[/番茄/,'tomato',5],[/小黃瓜|黃瓜/,'cucumber',8],[/筍/,'bamboo',5],[/蘿蔔(?!絲)/,'coin',5],[/玉米/,'corn',22],[/蛋(?!糕|塔|捲)/,'scramble',7],[/洋蔥/,'onion',4],[/菠菜|空心菜|地瓜葉|青江菜|九層塔|A菜|菜(?!市)/,'leaf',8,'#4f9f45'],[/青椒|四季豆|蘆筍|芹菜/,'strip',7,'#5fae4a'],[/彩椒|甜椒|辣椒/,'strip',5,'#e2452f'],[/馬鈴薯|地瓜|南瓜|芋/,'cube',5,'#f3cf67'],[/牛排|豬排|雞排/,'steak',1],[/肉片|五花|梅花|松阪|松板|培根|牛肉|羊肉|豬肉|鴨|燒肉/,'slice',6],[/肉|排骨|雞|牛|豬|兔/,'cube',6,'#a5602f'],[/草莓/,'strawberry',4],[/檸檬/,'lemon',2],[/蒜/,'garlic',5]];
function guess(name,ing,cat,seed){const t=name,all=name+' '+(ing||[]).join(' '),k=kit(seed),pick=a=>a[Math.floor(k.rnd()*a.length)],rim=pick(RIMS),P=pick(['line','flower','dash','dot']),B=pick(['stripe','wave','flower','dot']);
 const it=[];for(const[r,s,n,c]of W)if((r.test(t)||it.length<3&&r.test(all))&&!it.some(x=>x.s===s&&x.c===c)&&it.length<4)it.push({s,n,...(c?{c}:{})});if(it.some(x=>['drumstick','slice','sausage','ball','steak'].includes(x.s))){const i=it.findIndex(x=>x.c==='#a5602f');if(i>=0)it.splice(i,1)}const top=[{s:'ring',n:7}],sp=(v,base,items,pat)=>clean({v,rim,pat:pat||P,base,items});
 if(cat==='飲料'||/茶$|奶茶|咖啡|拿鐵|果汁/.test(t)){const b=/芒果|橙|柳/.test(t)?'#ffb42e':/草莓|莓|西瓜/.test(t)?'#f58a96':/抹茶/.test(t)?'#9cc06a':/巧克力|可可|咖啡|美式/.test(t)?'#8a5a3c':/奶|拿鐵/.test(t)?'#d9ab7c':/綠|青|清|檸檬/.test(t)?'#d6e084':/紅茶|烏龍|冬瓜/.test(t)?'#cf8436':'#e3b46a';const i=[];if(/珍|波霸|粉圓/.test(t))i.push({s:'boba',n:14});if(/檸檬|柚|橙/.test(t))i.push({s:'lemon',n:2});if(/莓/.test(t))i.push({s:'strawberry',n:3,z:.8});if(/芒果/.test(t))i.push({s:'cube',c:'#ff9a1f',n:6,z:.7});return clean({v:'cup',rim,pat:'line',base:b,items:i})}
 if(/蛋糕|慕斯|千層|提拉/.test(t))return sp('plate',null,[{s:'cake',c:/巧克力|提拉/.test(t)?'#7a4a30':/抹茶/.test(t)?'#9cc06a':/草莓/.test(t)?'#f9b3c3':'#fffaf0',n:1,z:1.6},{s:'strawberry',n:2,z:.8}]);
 if(/漢堡(排|肉)/.test(t))return sp('plate','#7a4022',[{s:'steak',c:'#8a4a2c',n:1,z:1.3},...(/起司/.test(t)?[{s:'tofu',c:'#ffcf45',n:1,z:1}]:[]),...(/菇/.test(t)?[{s:'mushroom',n:4,z:.8}]:[]),{s:'broccoli',n:2,z:.7},...top]);if(/漢堡/.test(t))return sp('board',null,[{s:'burger',n:1,z:1.7}]);if(/披薩|pizza/i.test(t))return sp('board',null,[{s:'wedge',n:3,z:1.200}]);if(/吐司|三明治/.test(t))return sp('plate',null,[{s:'toast',n:2,z:1.3},...it.slice(0,1).map(x=>({...x,n:3}))]);
 if(/水餃|煎餃|鍋貼|餛飩|抄手/.test(t))return sp(/湯/.test(t)?'bowl':/煎|鍋貼/.test(t)?'pan':'plate',/湯/.test(t)?'#f1e2a8':null,[{s:'dumpling',n:7},{s:'ring',n:6}]);if(/包子|小籠|湯包|饅頭|燒賣|包$/.test(t))return sp('steamer',null,[{s:'bun',n:/小籠|湯包/.test(t)?5:3,z:/小籠|湯包/.test(t)?.75:1.05}]);
 if(/甜甜圈/.test(t))return sp('plate',null,[{s:'donut',n:3}]);if(/餅|鬆餅/.test(t))return sp('plate',null,[{s:'wheel',n:3,z:1.050}]);if(/捲/.test(t))return sp('plate',null,[{s:'roll',n:3,z:1.1},{s:'leaf',n:2}]);if(/串/.test(t))return sp('plate',null,[{s:'skewer',n:3,z:1.1},{s:'lemon',n:1,z:.8}]);
 if(/炒飯|燴飯|燉飯/.test(t))return sp('plate',null,[{s:'rice',c:/醬油|滷/.test(t)?'#dcae72':/番茄|泡菜/.test(t)?'#ffb27a':'#fff3d0'},...it.slice(0,3).map(x=>({...x,n:Math.min(x.n,8),z:.72})),...top]);if(/焗|起司|芝士/.test(t))return sp('pot','#ffd46a',[...it.slice(0,3),{s:'leaf',n:3,z:.6}]);if(/丼|蓋飯|油飯|飯/.test(t))return sp('ricebowl',/油飯/.test(t)?'#d29a5a':null,[...it.slice(0,3),...top],B);
 if(/湯麵|拉麵|牛肉麵|麵線|湯.*粉|米粉湯/.test(t))return sp('bowl',/牛肉|紅燒|味噌/.test(t)?'#c98a45':'#f1dfa8',[{s:'noodles'},...it.slice(0,3).map(x=>({...x,n:Math.min(x.n,4)})),...top],B);if(/麵|粉|粿條/.test(t))return sp('plate',/番茄|肉醬/.test(t)?'#e0683a':null,[{s:'noodles',c:/墨魚/.test(t)?'#4a4650':'#f2cf7a'},...it.slice(0,3).map(x=>({...x,n:Math.min(x.n,5),z:.8})),...top]);
 if(/魚(?!丸|板|卵|子|香)/.test(t)){const soup=cat==='湯品'||/湯/.test(t),f={s:'fish',n:1,...(/鮭/.test(t)?{c:'#f0936a',c2:'#ffe0cc'}:/紅燒|糖醋|豆瓣/.test(t)?{c:'#c9774a',c2:'#f0c090'}:{c:'#8fa3b0',c2:'#f1ecdc'})};return sp(soup?'bowl':'oval',soup?'#f1e9cd':/紅燒|糖醋|豆瓣/.test(t)?'#b04a20':/蒸|破布子|樹子|豆豉/.test(t)?'#d8b878':null,[f,...(/破布子|樹子|豆豉/.test(t)?[{s:'berry',c:/豆豉/.test(t)?'#3a2a28':'#b8a24a',n:9,z:.8}]:[]),{s:'shred',n:7},...top],soup?B:P)}
 if(!it.length)it.push({s:cat==='青菜'||cat==='小菜'?'leaf':'cube',n:7});
 if(cat==='湯品'||/湯|羹|粥/.test(t))return sp(/鍋|補/.test(t)?'pot':'bowl',/麻辣|番茄|泡菜|羅宋/.test(t)?'#dd5a34':/味噌|補|麻油/.test(t)?'#b98246':/濃湯|南瓜|玉米/.test(t)?'#ffdc6b':'#efdfa6',[...it,...top],B);if(/鍋|燉|滷|三杯|咖[哩喱]/.test(t))return sp('pot',/麻辣/.test(t)?'#b02a1c':/咖/.test(t)?'#c98a2e':'#7a4022',[...it,...top]);
 return sp('plate',/紅燒|醬|蔥爆|宮保|黑胡椒/.test(t)?'#8a4c26':/糖醋|番茄/.test(t)?'#ea5a30':/咖/.test(t)?'#c98a2e':null,[...it,...top])}
/* 請 Claude 設計配方時的說明 */
const PROMPT=(name,ing,cat)=>`你在幫一個家常菜點餐網頁設計菜的插圖。畫圖程式會照你的「配方」畫成色鉛筆手繪風。請讓人一眼認得出這道菜。
菜名：${name}
分類：${cat}
材料：${(ing||[]).join('、')||'沒有寫'}

只回傳 JSON：{"v":容器,"rim":"#六位色碼","pat":花樣,"base":"#六位色碼或省略","items":[{"s":形狀,"c":"#主色","c2":"#第二色","n":數量,"z":大小}]}
v：plate 圓盤、oval 長盤(整條魚)、bowl 湯碗、ricebowl 尖尖一碗飯(配料鋪上面)、pot 有把手的鍋、pan 平底鍋、cup 手搖飲杯、steamer 蒸籠、board 木板
pat：line flower dash dot stripe wave
base：湯、醬汁、飲料或飯的顏色；乾的菜省略
items 依先後往上疊，2 到 6 種，主角放前面、數量多；z 0.5 到 1.8，單一大主角可以 n=1 z=1.5
s：${Object.keys(S).join(' ')} fish noodles rice
（slice 有油花的肉片、cube 肉塊或塊狀、coin 圓片、strip 粗絲、shred 細絲、ring 蔥花、chili 辣椒圈、scramble 炒蛋、halfegg 溏心蛋、cake 切片蛋糕、wedge 披薩片、log 長條如油條蛋捲、wheel 圓餅、cream 鮮奶油或冰淇淋）
現成形狀真的畫不出主角時，才加 {"s":"path","d":"SVG 路徑，畫布 200x200、中心在 100,100，只用 M L Q C Z","c":"#色碼"}，最多 4 個。
顏色要像真的食物，飽和、溫暖，跟白色盤子和其他食材分得開。`;
return{svg,paint,guess,clean,PROMPT,shapes:Object.keys(S)}})();
