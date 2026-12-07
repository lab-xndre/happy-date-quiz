const NS='http://www.w3.org/2000/svg',W=1280,H=720,FLOOR=600;
const stage=document.getElementById('stage'),ui=document.getElementById('ui'),wrap=document.getElementById('wrap');
const E=(n,a={},p,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);if(t!=null)e.textContent=t;return e};
let skipFlag=false;
document.getElementById('skip').onclick=()=>{skipFlag=true};
wrap.addEventListener('click',e=>{if(!e.target.closest('#choice,#end,button'))skipFlag=true});
const waitT=async ms=>{const t=performance.now();while(performance.now()-t<ms&&!skipFlag)await new Promise(r=>setTimeout(r,30));skipFlag=false};
const tapEl=document.createElement('div');tapEl.id='tap';tapEl.textContent='нажмите, чтобы продолжить';wrap.appendChild(tapEl);
let tapDone=false;
const wait=async ms=>{if(ms<1500)return waitT(ms);const t=performance.now();while(!skipFlag){if(!tapDone&&performance.now()-t>1500)tapEl.classList.add('on');await new Promise(r=>setTimeout(r,30))}tapEl.classList.remove('on');tapDone=true;skipFlag=false};

/* ---------- камера ---------- */
const cam={x:640,y:360,w:1280,tx:640,ty:360,tw:1280};
function camTo(x,y,w,snap,fx){if(fx!=null&&wrap.clientWidth<wrap.clientHeight)x=fx;cam.tx=x;cam.ty=y;cam.tw=w;if(snap){cam.x=x;cam.y=y;cam.w=w}}
function applyCam(){
 const r=wrap.getBoundingClientRect(),asp=r.width/r.height;
 let vw=cam.w,vh=vw/asp;if(vh>H){vh=H;vw=vh*asp}if(vw>W){vw=W;vh=vw/asp}
 let x=Math.min(Math.max(cam.x-vw/2,0),W-vw),y=Math.min(Math.max(cam.y-vh/2,0),H-vh);
 stage.setAttribute('viewBox',`${x} ${y} ${vw} ${vh}`);view={x,y,vw,vh,r};
}
let view={x:0,y:0,vw:W,vh:H,r:{width:1,height:1}};
const toScreen=(wx,wy)=>({x:(wx-view.x)/view.vw*view.r.width,y:(wy-view.y)/view.vh*view.r.height});

/* ---------- настроение мира ---------- */
const MOODS={
 start:{sky:['#ffd9a0','#ff9f7a','#b88ad6'],wall:['#dcebe0','#b9d4c4'],floor:['#c98a52','#8f5a34'],ray:.34,petal:'#ffb7d0',fx:null},
 bad:{sky:['#b9c4d8','#8b93b1','#4c5472'],wall:['#cdd3de','#a5adbd'],floor:['#7b6a67','#4e4244'],ray:.06,petal:'#9fa0b8',fx:'rain'},
 mid:{sky:['#ffe2b8','#e8a98a','#8f84b8'],wall:['#e6e2cf','#c9c4a8'],floor:['#b68a60','#7d5a3f'],ray:.2,petal:'#f2b3c6',fx:null},
 good:{sky:['#ffe9a8','#ffb27a','#ff8fa6'],wall:['#f3e3f2','#e0c6e6'],floor:['#e0a063','#a96c3a'],ray:.5,petal:'#ffc0d8',fx:'sparkle'}
};
let chars=[],tickers=[],mood='start',world;
function buildRoom(name){
 mood=name;const m=MOODS[name];stage.innerHTML='';chars=[];tickers=[];
 const d=E('defs',{},stage);
 const lg=(id,c)=>{const l=E('linearGradient',{id,x1:0,y1:0,x2:0,y2:1},d);c.forEach((cc,i)=>E('stop',{offset:i/(c.length-1),'stop-color':cc},l))};
 lg('sky',m.sky);lg('wall',m.wall);lg('floor',m.floor);
 E('filter',{id:'b2',x:'-30%',y:'-30%',width:'160%',height:'160%'},d).innerHTML='<feGaussianBlur stdDeviation="2.5"/>';
 E('filter',{id:'b8',x:'-50%',y:'-50%',width:'200%',height:'200%'},d).innerHTML='<feGaussianBlur stdDeviation="9"/>';
 const g=E('g',{},stage);world=g;
 E('rect',{width:W,height:H,fill:'url(#wall)'},g);
 // окно
 E('rect',{x:70,y:70,width:400,height:360,fill:'url(#sky)',stroke:'#6a4a3a','stroke-width':9},g);
 const city=E('g',{filter:'url(#b2)'},g);
 for(let i=0;i<20;i++){const w=16+(i*9)%22,h=60+(i*41)%130;E('rect',{x:76+i*19,y:424-h,width:w,height:h,fill:name=='bad'?'#6c7391':'#9a7fa8',opacity:.75},city);
  if(name!='bad')for(let k=0;k<3;k++)E('rect',{x:80+i*19,y:424-h+10+k*16,width:4,height:5,fill:'#ffe9b0'},city)}
 const sak=E('g',{filter:'url(#b2)'},g);
 [[100,130,38],[150,160,30],[82,200,26],[200,110,22],[140,100,20],[230,100,14]].forEach(([x,y,r])=>E('circle',{cx:x,cy:y,r,fill:m.petal,opacity:.92},sak));
 E('path',{d:'M70 100Q150 120 250 90',stroke:'#5a3a30','stroke-width':6,fill:'none'},g);
 E('line',{x1:270,y1:70,x2:270,y2:430,stroke:'#6a4a3a','stroke-width':7},g);E('line',{x1:70,y1:250,x2:470,y2:250,stroke:'#6a4a3a','stroke-width':7},g);
 // лучи
 const r=E('g',{opacity:Math.min(1,m.ray*2.2)},g);r.style.animation='none';tickers.push(t=>r.setAttribute('opacity',Math.min(1,m.ray*(1.8+.5*Math.sin(t/1600)))));
 E('polygon',{points:'70,70 470,70 700,650 220,650',fill:'#fff6d8',opacity:.3,filter:'url(#b8)'},r);
 E('polygon',{points:'270,70 360,70 620,700 440,700',fill:'#fff',opacity:.2,filter:'url(#b8)'},r);
 // пол
 E('rect',{y:FLOOR-20,width:W,height:H-FLOOR+20,fill:'url(#floor)'},g);
 for(let i=0;i<6;i++)E('line',{x1:0,y1:FLOOR+i*22,x2:W,y2:FLOOR+i*22,stroke:'#0003','stroke-width':1.5},g);
 E('rect',{y:FLOOR-24,width:W,height:8,fill:'#0002'},g);
 // календарь
 const k0=E('g',{transform:'translate(560,130)'},g),k=E('g',{},k0);
 E('rect',{width:130,height:150,rx:8,fill:'#fff9ef',stroke:'#3a2a26','stroke-width':3},k);
 E('path',{d:'M0 8a8 8 0 0 1 8-8h114a8 8 0 0 1 8 8v26H0z',fill:name=='bad'?'#8d8aa0':'#f06d6d'},k);
 E('text',{x:65,y:25,'text-anchor':'middle','font-size':20,'font-weight':800,fill:'#fff','font-family':'Comfortaa'},k,'ИЮНЬ');
 const big=E('text',{x:65,y:92,'text-anchor':'middle','font-size':58,'font-weight':800,fill:'#3a2a26','font-family':'Comfortaa'},k,'26');
 E('text',{x:65,y:128,'text-anchor':'middle','font-size':20,fill:'#3a2a26','font-family':'Nunito','font-weight':800},k,'26.06.26');
 if(name=='start')tickers.push(t=>{const s=1+.04*Math.sin(t/300);big.setAttribute('transform',`translate(65 70) scale(${s}) translate(-65 -70)`)});
 tickers.push(t=>k.setAttribute('transform',`rotate(${Math.sin(t/1700)*1.4} 65 0)`));
 if(name=='bad')E('polyline',{points:'30,40 70,100 52,120 96,150',fill:'none',stroke:'#3a2a26','stroke-width':3.5},k);
 if(name=='good')E('path',{d:'m110 -6 6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z',fill:'#ffd35c',stroke:'#3a2a26','stroke-width':2},k);
 // стол и монитор
 E('rect',{x:850,y:420,width:330,height:16,rx:5,fill:'#8c5a3c',stroke:'#3a2a26','stroke-width':2.5},g);
 E('rect',{x:866,y:436,width:12,height:150,fill:'#6e452d'},g);E('rect',{x:1156,y:436,width:12,height:150,fill:'#6e452d'},g);
 E('rect',{x:920,y:330,width:140,height:90,rx:6,fill:'#241d22',stroke:'#3a2a26','stroke-width':2.5},g);E('rect',{x:928,y:338,width:124,height:70,fill:name=='bad'?'#52617a':'#8ccbe8',opacity:.85},g);
 // растение
 E('path',{d:'M1200 600l-14-46h52l-14 46z',fill:'#b36a45'},g);
 [[-30,-60],[-5,-90],[25,-70],[10,-45]].forEach(([dx,dy])=>E('ellipse',{cx:1212+dx,cy:552+dy,rx:12,ry:34,fill:name=='bad'?'#5c7a62':'#4fa05f',transform:`rotate(${dx} ${1212+dx} ${552+dy})`},g));
 // эффекты погоды
 if(m.fx=='rain'){for(let i=0;i<46;i++){const l=E('line',{x1:0,y1:0,x2:-9,y2:30,stroke:'#dfe8ff','stroke-width':2.2,opacity:.55},g);const x0=80+(i*37)%390,ph=(i*131)%100/100;tickers.push(t=>{const p=((t/700+ph)%1);l.setAttribute('transform',`translate(${x0-p*40},${70+p*350})`);l.setAttribute('opacity',p<.05||p>.95?0:.55)})}}
 // лепестки
 const pg=E('g',{},g);for(let i=0;i<22;i++){const e=E('ellipse',{rx:6,ry:3.4,fill:m.petal,opacity:.85},pg);const x0=(i*131)%1280,sp=.55+(i%5)*.12,ph=(i*47)%100/100;tickers.push(t=>{const p=((t/9000*sp+ph)%1);e.setAttribute('transform',`translate(${x0-p*220+Math.sin(p*14+i)*26},${-20+p*720}) rotate(${p*540})`)})}
 if(m.fx=='sparkle'){for(let i=0;i<20;i++){const s=E('path',{d:'M0-9 2-2 9 0 2 2 0 9-2 2-9 0-2-2z',fill:'#fff6c0'},g);const x=80+(i*173)%1100,y=80+(i*89)%460,ph=i*.7;tickers.push(t=>{const v=Math.max(0,Math.sin(t/500+ph));s.setAttribute('transform',`translate(${x},${y}) scale(${v*1.3})`);s.setAttribute('opacity',v)})}}
 E('rect',{width:W,height:H,fill:'none',stroke:'#0007','stroke-width':60,filter:'url(#b8)'},stage);
}

/* ---------- пузыри и титры ---------- */
let bubbles=[];
function type(el,text,ms=48){return new Promise(res=>{let i=0;const id=setInterval(()=>{i++;el.textContent=text.slice(0,i);if(i%3==0&&window.snd)snd.blip(.8);if(i>=text.length||skipFlag){if(skipFlag&&i<text.length)skipFlag=false;el.textContent=text;clearInterval(id);res()}},ms)})}
function place(b){const p=toScreen(b.ch.x+(b.xoff||0),b.ch.y-(b.dy||330)*b.ch.s);let x=p.x,y=p.y;const w=b.el.offsetWidth/2+8,h=b.el.offsetHeight;
 x=Math.min(Math.max(x,w),view.r.width-w);y=Math.max(y,h+10);b.el.style.left=x+'px';b.el.style.top=y+'px';
 if(b.el.classList.contains('thought')){const t=toScreen(b.ch.x,b.ch.y-300*b.ch.s),dx=t.x-x,dy=t.y-y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,W=b.el.offsetWidth,H=b.el.offsetHeight,d1=b.el.querySelector('.d1'),d2=b.el.querySelector('.d2');
  if(d1){const a=Math.min(d*.28,34),c=Math.min(d*.58,66);d1.style.left=(W/2+ux*a-8)+'px';d1.style.top=(H+uy*a-8)+'px';d2.style.left=(W/2+ux*c-5)+'px';d2.style.top=(H+uy*c-5)+'px'}}}
/* субтитры внизу: весь текст идёт сюда */
const subEl=document.createElement('div');subEl.id='sub';wrap.appendChild(subEl);let subTok=0;
async function subShow(who,text,opt={}){const tok=++subTok;subEl.className='on'+(opt.narr?' narr':'');subEl.innerHTML=(who?`<span class="who">${who}</span>`:'')+'<span class="t"></span>';
 const t=subEl.querySelector('.t');if(opt.instant){t.textContent=text;return tok}
 await type(t,text);return tok}
function subHide(tok){if(tok==null||tok===subTok)subEl.className=''}
async function say(ch,text){ch.talking=true;const tok=await subShow(ch.name,text);ch.talking=false;await wait(Math.max(2600,text.length*85));subHide(tok);await wait(300)}
function think(ch,icon,cap,xo){const el=document.createElement('div');el.className='bubble thought icon';const sc=THOUGHT[icon];el.innerHTML=`<div class="in${sc?' sc':''}">${sc||ICON[icon]||''}</div><i class="d1"></i><i class="d2"></i>`;ui.appendChild(el);if(sc)runScene(el);snd.pop();sceneSound(el,icon);
 const b={el,ch,dy:405,xoff:xo!=null?xo:(ch.x>900?-1:1)*140};bubbles.push(b);place(b);const plain=cap.replace(/<small>.*?<\/small>/,'');const tag=(cap.match(/<small>(.*?)<\/small>/)||[])[1];
 const tokP=cap?subShow('',plain,{instant:1}):Promise.resolve(null);return {close(){el.classList.add('out');setTimeout(()=>el.remove(),300);bubbles=bubbles.filter(x=>x!==b);tokP.then(subHide)}}}
async function thinkWait(ch,icon,cap,hold=4200){const t=think(ch,icon,cap);await wait(hold);t.close();await wait(200)}
function sfx(t,x,y){const pts=[];for(let i=0;i<22;i++){const a=i/22*Math.PI*2,r=i%2?62:100;pts.push((Math.cos(a)*r*1.25+(i%3-1)*4).toFixed(1)+','+(Math.sin(a)*r*.82).toFixed(1))}
 const e=document.createElement('div');e.className='sfx';e.style.left=x+'%';e.style.top=y+'%';
 e.innerHTML=`<svg viewBox="-135 -90 270 180"><polygon points="${pts.join(' ')}" fill="#ffd23f" stroke="#2b1c18" stroke-width="6" stroke-linejoin="round"/><polygon points="${pts.map(p=>p.split(',').map(v=>v*.78).join(',')).join(' ')}" fill="#ff5a3d" stroke="none"/></svg><span>${t}</span>`;
 ui.appendChild(e);setTimeout(()=>e.remove(),1900)}
function toast(name,text,color,ms=6000){sfx('ДЗЫНЬ!',66,50);snd.notify();const el=document.createElement('div');el.className='toast';el.style.top=(6+ui.querySelectorAll('.toast').length*14)+'%';el.innerHTML=`<i style="background:${color}">${name[0]}</i><div><b>${name}</b>новое сообщение</div>`;ui.appendChild(el);
 subShow(name,text,{instant:1});
 setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),350)},ms)}
async function narr(t,ms){const tok=await subShow('',t,{narr:1});await wait(ms||Math.max(3600,t.length*95));subHide(tok);await wait(350)}

/* главный цикл */
function loop(t){applyCam();const k=1-Math.pow(.0009,1/60);cam.x+=(cam.tx-cam.x)*.045;cam.y+=(cam.ty-cam.y)*.045;cam.w+=(cam.tw-cam.w)*.045;
 tickers.forEach(f=>f(t));chars.forEach(c=>c.update(t));bubbles.forEach(place);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
