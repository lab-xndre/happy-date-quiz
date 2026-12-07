/* ===== плоский стиль: большие головы, чистые формы ===== */
const INK='#4a3340';
function Char(o){
 const c={name:o.name,x:o.x,y:FLOOR+16,s:o.s||1.18,dir:o.dir||1,walking:false,talking:false,mood:'n',ph:Math.random()*9,pose_:'idle',look:0};
 const root=E('g',{},world);E('ellipse',{cx:0,cy:2,rx:62,ry:10,fill:'#0003'},root);
 const body=E('g',{},root),H=(p,s)=>p.insertAdjacentHTML('beforeend',s);
 const sh=(d,op=.14)=>`<path d="${d}" fill="#2a1030" opacity="${op}"/>`;
 // ноги
 const mkLeg=x=>{const hip=E('g',{transform:`translate(${x} -108)`},body);H(hip,`<path d="M-15 0L15 0L13 56L-13 56Z" fill="${o.pants}" stroke="${o.pants}" stroke-width="8" stroke-linejoin="round"/>${sh('M2 0L15 0L13 56L4 56Z')}`);
  const kn=E('g',{transform:'translate(0 56)'},hip);H(kn,`<path d="M-13 0L13 0L11 46L-11 46Z" fill="${o.pants}" stroke="${o.pants}" stroke-width="8" stroke-linejoin="round"/>${sh('M2 0L13 0L11 46L4 46Z')}<rect x="-13" y="38" width="26" height="9" rx="3" fill="${o.pantsD}"/>`);
  const an=E('g',{transform:'translate(0 48)'},kn);H(an,`<path d="M-15 -2L8 -2Q26 -1 33 11Q36 17 31 19L-15 19Z" fill="${o.shoe}"/><path d="M-15 12L34 12Q36 19 30 20L-15 20Z" fill="${o.sole}"/><path d="M14 -1Q24 2 28 9" stroke="#0002" stroke-width="3" fill="none" stroke-linecap="round"/>`);return {hip,kn}};
 const legL=mkLeg(-17),legR=mkLeg(17);
 // торс
 const hairB=E('g',{transform:'translate(0 -196)'},body);if(o.long)H(hairB,`<path d="M-58-84C-86-20-80 44-56 76L56 76C80 44 86-20 58-84Z" fill="${o.hair}"/>`);
 const torso=E('g',{},body);
 H(torso,`<rect x="-34" y="-130" width="68" height="28" rx="8" fill="${o.pants}"/>`);
 if(o.sweater){H(torso,`<path d="M-42-198Q-50-160-40-122L40-122Q50-160 42-198Q0-212-42-198Z" fill="${o.top}"/>${sh('M12-206Q46-198 42-198Q50-160 40-122L18-122Q30-160 12-206Z',.12)}<rect x="-41" y="-134" width="82" height="16" rx="6" fill="${o.rib}"/><path d="M-22-202Q0-182 22-202Q0-212-22-202Z" fill="${o.rib}"/><path d="M-22-202Q0-190 22-202" stroke="${o.skin}" stroke-width="0" fill="none"/><ellipse cx="0" cy="-200" rx="15" ry="6" fill="${o.skin}"/><path d="M-18-160Q-14-150-18-140M0-164V-136M18-160Q14-150 18-140" stroke="#fff" opacity=".22" stroke-width="3" stroke-linecap="round" fill="none"/>`)}
 else{H(torso,`<path d="M-42-198Q-50-160-38-122L38-122Q50-160 42-198Q0-212-42-198Z" fill="${o.top}"/>${sh('M12-206Q46-198 42-198Q50-160 38-122L18-122Q30-160 12-206Z',.13)}<path d="M-12-203L-28-190L-6-176Z M12-203L28-190L6-176Z" fill="${o.collar}"/><path d="M0-176V-124" stroke="#0002" stroke-width="3"/><circle cx="0" cy="-164" r="2.6" fill="#0003"/><circle cx="0" cy="-148" r="2.6" fill="#0003"/><circle cx="0" cy="-132" r="2.6" fill="#0003"/><rect x="-32" y="-170" width="18" height="20" rx="3" fill="#0002" opacity=".18"/>`)}
 H(torso,`<rect x="-37" y="-128" width="74" height="12" rx="4" fill="${o.belt}"/>${o.buckle?`<rect x="-9" y="-131" width="18" height="18" rx="4" fill="${o.buckle}"/><rect x="-4" y="-126" width="8" height="8" rx="2" fill="${o.belt}"/>`:''}`);
 // руки
 const mkArm=side=>{const g=E('g',{transform:'translate(0 0)'},body);
  H(g,o.sweater?`<path d="M-13-4L13-4L11 44L-11 44Z" fill="${o.sleeve}" stroke="${o.sleeve}" stroke-width="8" stroke-linejoin="round"/>`:`<path d="M-8 28L8 28L7 48L-7 48Z" fill="${o.skin}" stroke="${o.skin}" stroke-width="6" stroke-linejoin="round"/><path d="M-14-4L14-4L12 36L-12 36Z" fill="${o.sleeve}" stroke="${o.sleeve}" stroke-width="8" stroke-linejoin="round"/><rect x="-14" y="30" width="28" height="9" rx="4" fill="${o.cuff}"/>`);
  const el=E('g',{transform:'translate(0 46)'},g);
  H(el,o.sweater?`<path d="M-11 0L11 0L9 40L-9 40Z" fill="${o.sleeve}" stroke="${o.sleeve}" stroke-width="7" stroke-linejoin="round"/><rect x="-11" y="34" width="22" height="9" rx="4" fill="${o.rib}"/>`:`<path d="M-9 0L9 0L7 38L-7 38Z" fill="${o.skin}" stroke="${o.skin}" stroke-width="7" stroke-linejoin="round"/>`);
  H(el,`<g transform="translate(0 44)"><ellipse rx="10.5" ry="11" fill="${o.skin}"/><ellipse cx="${side=='R'?-9:9}" cy="-2" rx="4" ry="6.5" fill="${o.skin}" transform="rotate(${side=='R'?30:-30} 0 0)"/></g>`);return {g,el}};
 const armL=mkArm('L'),armR=mkArm('R');
 const phone=E('g',{transform:'translate(0 38)',opacity:0},armR.el);H(phone,`<rect x="-10" y="-30" width="20" height="32" rx="5" fill="#2a2a38"/><rect x="-7.5" y="-27" width="15" height="24" rx="3" fill="#9fe0ff"/>`);
 // шея и голова
 const neck=E('g',{transform:'translate(0 -196)'},body);
 H(neck,`<rect x="-12" y="-16" width="24" height="26" rx="8" fill="${o.skin}"/><path d="M-12-6Q0 6 12-6L12 4L-12 4Z" fill="#2a1030" opacity=".12"/>`);
 const head=E('g',{},neck);
 H(head,`<ellipse cx="-52" cy="-66" rx="8" ry="12" fill="${o.skin}"/><ellipse cx="52" cy="-66" rx="8" ry="12" fill="${o.skin}"/><path d="M-53-72C-55-114-26-124 0-124C26-124 55-114 53-72C53-32 30-8 0-8C-30-8-53-32-53-72Z" fill="${o.skin}"/><path d="M-53-70C-53-30-30-8 0-8C30-8 53-30 53-70C44-30 20-16 0-16C-20-16-44-30-53-70Z" fill="#2a1030" opacity=".08"/>`);
 const face=E('g',{},head);
 const eyes=[-22,22].map((dx,i)=>{const g=E('g',{transform:`translate(${dx} -64)`},face);const eg=E('g',{},g);
  H(eg,`<ellipse rx="13" ry="15" fill="#fff"/>`);const pu=E('g',{},eg);H(pu,`<ellipse rx="9.5" ry="11.5" fill="${o.eye}"/><ellipse rx="5" ry="6.5" fill="#1d1013"/><circle cx="-3.5" cy="-4.5" r="3.4" fill="#fff"/><circle cx="3.5" cy="4" r="1.7" fill="#fff" opacity=".8"/>`);
  const lid=E('path',{fill:o.skin},g);const arc=E('path',{d:'M-13 4Q0-14 13 4',fill:'none',stroke:INK,'stroke-width':4.5,'stroke-linecap':'round',opacity:0},g);
  const lash=o.lash?E('path',{d:`M${i?12:-12} -9q${i?7:-7} -2 ${i?9:-9} -9`,stroke:INK,'stroke-width':3,fill:'none','stroke-linecap':'round'},g):null;
  return {g,eg,pu,lid,arc}});
 const brows=[-22,22].map(dx=>E('path',{d:'',fill:'none',stroke:o.browc,'stroke-width':6.5,'stroke-linecap':'round',transform:`translate(${dx} -90)`},face));
 H(face,`<path d="M-3-44Q4-38-2-34" fill="none" stroke="#c08a6a" stroke-width="3" stroke-linecap="round"/>`);
 const cheeks=[-34,34].map(x=>E('ellipse',{cx:x,cy:-38,rx:10,ry:6,fill:'#ff7f8f',opacity:.3},face));
 const mteeth=E('path',{d:'',fill:'#fff'},face),mouth=E('path',{d:'',fill:'none',stroke:'#7a2b2f','stroke-width':3.4,'stroke-linecap':'round','stroke-linejoin':'round'},face);
 // волосы спереди
 if(o.long){H(head,`<path d="M-56-76C-66-156 66-156 56-76C50-108 32-118 8-116C10-100-12-92-30-96C-44-94-52-86-56-76Z" fill="${o.hair}"/><path d="M-56-76C-64-40-62-6-52 16L-42 16C-48-12-46-44-44-72Z M56-76C64-40 62-6 52 16L42 16C48-12 46-44 44-72Z" fill="${o.hair}"/><path d="M-30-112Q-8-122 14-112" stroke="#fff" opacity=".22" stroke-width="6" fill="none" stroke-linecap="round"/><g transform="translate(34 -108)"><circle r="6" cx="-8" fill="#fff" opacity=".95"/><circle r="6" cx="8" fill="#fff" opacity=".95"/><circle r="6" cy="-8" fill="#fff" opacity=".95"/><circle r="6" cy="8" fill="#fff" opacity=".95"/><circle r="5" fill="#ffd35c"/></g>`)}
 else H(head,`<path d="M-57-74C-66-158 66-158 57-74C54-96 44-110 24-114C24-104 4-98-14-104C-34-104-50-92-57-74Z" fill="${o.hair}"/><path d="M-40-116C-24-130 8-130 30-118" stroke="#fff" opacity=".18" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-57-74C-58-60-56-52-52-46L-48-70Z M57-74C58-60 56-52 52-46L48-70Z" fill="${o.hair}"/>`);
 // состояния
 const MS={n:{lid:.12,slant:0,sq:0,sm:.18,op:0,w:15,br:[0,0,0,0,0]},happy:{lid:0,slant:0,sq:1,sm:1,op:.35,w:19,br:[-6,-4,-6,-4,-4]},sad:{lid:.32,slant:-9,sq:0,sm:-.7,op:0,w:13,br:[4,-5,4,-5,3]},mad:{lid:.4,slant:10,sq:0,sm:-.15,op:0,w:15,br:[-6,5,-6,5,5]},wow:{lid:0,slant:0,sq:0,sm:0,op:.9,w:9,br:[-8,-8,-8,-8,-8]}};
 const S={lid:.12,slant:0,sq:0,sm:.18,op:0,w:15,bh:0,bi:0,bt:0};
 c.setMood=m=>{c.mood=m;c.M=MS[m]||MS.n};c.setMood('n');
 const POSE={idle:[8,12,8,12],phone:[10,14,26,112],hips:[34,100,34,100],wave:[8,14,130,-22],think:[10,100,32,145],down:[4,6,4,6],cross:[-18,128,-18,128],point:[8,12,80,6]};
 c.A={L:{a:8,e:12},R:{a:8,e:12}};c.T={L:{a:8,e:12},R:{a:8,e:12}};
 c.pose=n=>{const p=POSE[n]||POSE.idle;c.T.L={a:p[0],e:p[1]};c.T.R={a:p[2],e:p[3]};phone.setAttribute('opacity',n=='phone'?1:0);c.pose_=n};
 c.setScreen=()=>{};c.lookAt=a=>{c.look=a};c.face=d=>{c.dir=d};
 c.walkTo=(x,ms=2200)=>new Promise(res=>{c.walking=true;const si=setInterval(()=>snd.step(),300);const x0=c.x,t0=performance.now();c.face(x>x0?1:-1);const st=()=>{let p=Math.min(1,(performance.now()-t0)/ms);if(skipFlag)p=1;const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;c.x=x0+(x-x0)*e;if(p<1)requestAnimationFrame(st);else{c.walking=false;clearInterval(si);res()}};st()});
 let last=performance.now(),wph=0,headA=0,openS=0;
 c.update=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;const k=1-Math.exp(-dt*9),kf=1-Math.exp(-dt*14),ti=t/1000+c.ph;
  let bob=Math.sin(ti*2)*2,lean=Math.sin(ti*.7)*.6+(c.mood=='sad'?3:0),hl=0,hr=0,kl=0,kr=0,sw=0;
  if(c.walking){wph+=dt*8.5;sw=Math.sin(wph);hl=sw*26;hr=-sw*26;kl=Math.max(0,-sw)*34;kr=Math.max(0,sw)*34;bob=-Math.abs(sw)*7;lean=2}
  legL.hip.setAttribute('transform',`translate(-17 -108) rotate(${hl})`);legR.hip.setAttribute('transform',`translate(17 -108) rotate(${hr})`);
  legL.kn.setAttribute('transform',`translate(0 56) rotate(${-kl})`);legR.kn.setAttribute('transform',`translate(0 56) rotate(${-kr})`);
  for(const s of ['L','R']){const A=c.A[s],T=c.T[s],sg=s=='R'?1:-1;let ta=T.a,te=T.e;
   if(c.walking){ta=sw*(s=='R'?1:-1)*-22;te=14}else if(c.talking&&s=='R'&&c.pose_=='idle'){ta=40+Math.sin(ti*3.4)*14;te=55+Math.sin(ti*4.1)*22}else{ta+=Math.sin(ti*1.3+(s=='R'?1:0))*2;te+=Math.sin(ti*1.1)*3}
   A.a+=(ta-A.a)*k;A.e+=(te-A.e)*k;const ar=s=='R'?armR:armL;ar.g.setAttribute('transform',`translate(${sg*40} -186) rotate(${-sg*A.a})`);ar.el.setAttribute('transform',`translate(0 46) rotate(${sg*A.e})`)}
  body.setAttribute('transform',`translate(0 ${bob}) rotate(${lean*.4} 0 -110)`);
  headA+=(((c.mood=='sad'?7:c.mood=='happy'?-3:0)+c.look*2+(c.talking?Math.sin(ti*5)*2.5:0)+Math.sin(ti*1.2)*1.2)-headA)*k;head.setAttribute('transform',`rotate(${headA} 0 -4)`);hairB.setAttribute('transform',`translate(0 -196) rotate(${headA*.8} 0 -4)`);
  const M=c.M;for(const key of ['lid','slant','sq','sm','op','w']){S[key]+=(M[key]-S[key])*kf}
  const tb=M.br;S.bh+=(tb[0]-S.bh)*kf;S.bi+=(tb[1]-S.bi)*kf;S.bt+=(tb[4]-S.bt)*kf;
  const bl=(ti%4.2)>4.07?.08:1,opn=c.talking?(.45+.45*Math.sin(ti*13)):0;openS+=((Math.max(S.op,opn))-openS)*.5;
  eyes.forEach((e,i)=>{const sd=i?1:-1;e.eg.setAttribute('transform',`scale(1 ${Math.max(.05,bl*(1-S.sq))})`);e.pu.setAttribute('transform',`translate(${c.look*1.6+Math.sin(ti*.6)*1.3} ${Math.cos(ti*.8)*1})`);
   const top=-16+S.lid*34;e.lid.setAttribute('d',`M-15 -18L15 -18L15 ${top+(i?-S.slant:S.slant)*.5*-1}L-15 ${top+(i?S.slant:-S.slant)*.5*-1}Z`);e.arc.setAttribute('opacity',Math.max(S.sq,(1-bl)*.9));});
  brows.forEach((b,i)=>{const inner=S.bi*(1),outer=S.bh,m=S.bt;const L=i?[ -12,outer+m*0, 12,inner ]:[-12,inner,12,outer];b.setAttribute('d',`M${i?-12:-13} ${i?S.bh:S.bi}Q0 ${(S.bh+S.bi)/2-4+(M.sq?-3:0)} ${i?13:12} ${i?S.bi:S.bh}`)});
  const w=S.w,sm=S.sm,o2=Math.min(1,openS),y0=-24;
  const top=`M${-w} ${y0}Q0 ${y0+sm*13-o2*2} ${w} ${y0}`;
  if(o2>.08){const hOpen=4+o2*20;mouth.setAttribute('d',`M${-w} ${y0}Q0 ${y0+sm*13-o2*2} ${w} ${y0}Q0 ${y0+sm*13+hOpen*1.6} ${-w} ${y0}Z`);mouth.setAttribute('fill','#8e2f36');mteeth.setAttribute('d',sm>.4?`M${-w+3} ${y0+1}Q0 ${y0+sm*13-o2*2+1} ${w-3} ${y0+1}L${w-4} ${y0+5}Q0 ${y0+sm*13+4} ${-w+4} ${y0+5}Z`:'')}
  else{mouth.setAttribute('d',top);mouth.setAttribute('fill','none');mteeth.setAttribute('d','')}
  cheeks.forEach(x=>x.setAttribute('opacity',.22+.35*Math.max(0,S.sm)));
  face.setAttribute('transform',`translate(${c.look*2.5} 0)`);
  root.setAttribute('transform',`translate(${c.x} ${c.y}) scale(${c.s*c.dir} ${c.s})`)};
 chars.push(c);c.pose('idle');return c;
}
const mkAsqar=x=>Char({name:'Асқар',x,hair:'#2a1d1a',skin:'#e3a97f',top:'#6f93bd',sleeve:'#6f93bd',cuff:'#557aa6',collar:'#557aa6',pants:'#3a4058',pantsD:'#2f3448',belt:'#7a4a2a',buckle:'#e3b84a',shoe:'#f6f1ea',sole:'#4a3b36',eye:'#5a3420',browc:'#2a1d1a'});
const mkAnelya=x=>Char({name:'Анеля',x,dir:-1,long:1,lash:1,sweater:1,hair:'#2b1c1c',skin:'#ebb890',top:'#f0a3b6',sleeve:'#f0a3b6',rib:'#dd8aa0',pants:'#5b5680',pantsD:'#4b4670',belt:'#dd8aa0',buckle:'#fff',shoe:'#f7f0ea',sole:'#4a3b36',eye:'#5a3420',browc:'#2b1c1c'});

/* ----- комната в стиле комикса ----- */
function buildRoom(name){
 mood=name;const m=MOODS[name];stage.innerHTML='';chars=[];tickers=[];snd.ambient(m.fx=='rain'?'rain':m.fx=='sparkle'?'sparkle':null);
 const d=E('defs',{},stage);
 const lg=(id,c)=>{const l=E('linearGradient',{id,x1:0,y1:0,x2:0,y2:1},d);c.forEach((cc,i)=>E('stop',{offset:i/(c.length-1),'stop-color':cc},l))};
 lg('sky',m.sky);lg('wall',m.wall);lg('floor',m.floor);
 E('filter',{id:'b8',x:'-50%',y:'-50%',width:'200%',height:'200%'},d).innerHTML='<feGaussianBlur stdDeviation="9"/>';
 const dots=E('pattern',{id:'dots',width:9,height:9,patternUnits:'userSpaceOnUse'},d);E('circle',{cx:4.5,cy:4.5,r:1.6,fill:'#00000026'},dots);
 const g=E('g',{},stage);world=g;const ST=(a={})=>({stroke:'#7a5560','stroke-width':Math.min(a['stroke-width']||3.6,2.6),'stroke-linejoin':'round'});
 E('rect',{width:W,height:H,fill:'url(#wall)'},g);
 for(let i=0;i<22;i++)E('rect',{x:i*60,y:0,width:30,height:FLOOR,fill:'#ffffff',opacity:.06},g);
 E('rect',{y:420,width:W,height:200,fill:'url(#dots)',opacity:.7},g);
 // окно
 E('rect',{x:80,y:70,width:420,height:370,fill:'url(#sky)',...ST({'stroke-width':8})},g);
 const city=E('g',{},g);
 for(let i=0;i<20;i++){const w=18+(i*9)%22,h=60+(i*41)%140;E('rect',{x:84+i*20,y:436-h,width:w,height:h,fill:name=='bad'?'#6c7391':'#8f7aa6',opacity:.9,stroke:'#7a5560','stroke-width':1},city);
  if(name!='bad')for(let k=0;k<3;k++)E('rect',{x:88+i*20,y:436-h+10+k*18,width:4,height:6,fill:'#ffe9b0'},city)}
 [[110,130,38],[160,165,30],[92,205,26],[210,112,22],[150,100,20],[250,100,14]].forEach(([x,y,r])=>E('circle',{cx:x,cy:y,r,fill:m.petal,stroke:'#7a5560','stroke-width':1.5},g));
 E('path',{d:'M80 104Q160 126 260 94',stroke:INK,'stroke-width':5,fill:'none'},g);
 E('line',{x1:290,y1:70,x2:290,y2:440,...ST({'stroke-width':8})},g);E('line',{x1:80,y1:255,x2:500,y2:255,...ST({'stroke-width':8})},g);
 E('rect',{x:70,y:440,width:440,height:16,fill:'#f7e9d6',...ST()},g);
 // шторы
 E('path',{d:'M50 50C80 150 20 300 56 470L120 470C96 300 130 150 96 50Z',fill:name=='bad'?'#8a7f93':'#e58f9a',...ST()},g);
 E('path',{d:'M530 50C500 150 560 300 524 470L460 470C484 300 450 150 484 50Z',fill:name=='bad'?'#8a7f93':'#e58f9a',...ST()},g);
 E('path',{d:'M70 70C86 180 60 320 84 460M100 60C112 180 94 320 110 460',stroke:'#0003','stroke-width':3,fill:'none'},g);
 // лучи
 const r=E('g',{},g);tickers.push(t=>r.setAttribute('opacity',Math.min(1,m.ray*(1.8+.5*Math.sin(t/1600)))));
 E('polygon',{points:'90,80 500,80 760,650 260,650',fill:'#fff6d8',opacity:.3,filter:'url(#b8)'},r);
 // пол
 E('rect',{y:FLOOR-20,width:W,height:H-FLOOR+20,fill:'url(#floor)',stroke:INK,'stroke-width':4},g);
 for(let i=0;i<5;i++)E('line',{x1:0,y1:FLOOR+i*24,x2:W,y2:FLOOR+i*24,stroke:'#0004','stroke-width':2},g);
 E('rect',{y:FLOOR-20,width:W,height:H-FLOOR+20,fill:'url(#dots)',opacity:.5},g);
 E('ellipse',{cx:560,cy:FLOOR+60,rx:300,ry:44,fill:name=='bad'?'#6e6a85':'#d96b6b',...ST({'stroke-width':3})},g);E('ellipse',{cx:560,cy:FLOOR+60,rx:230,ry:30,fill:'none',stroke:'#ffffff66','stroke-width':3},g);
 // календарь
 const k0=E('g',{transform:'translate(590,120)'},g),k=E('g',{},k0);
 E('rect',{width:134,height:156,rx:8,fill:'#fff9ef',...ST()},k);
 E('path',{d:'M0 8a8 8 0 0 1 8-8h118a8 8 0 0 1 8 8v28H0z',fill:name=='bad'?'#8d8aa0':'#f06d6d',...ST()},k);
 E('text',{x:67,y:27,'text-anchor':'middle','font-size':20,'font-weight':800,fill:'#fff','font-family':'Comfortaa'},k,'ИЮНЬ');
 const big=E('text',{x:67,y:95,'text-anchor':'middle','font-size':58,'font-weight':800,fill:INK,'font-family':'Comfortaa'},k,'26');
 E('text',{x:67,y:134,'text-anchor':'middle','font-size':20,fill:INK,'font-family':'Nunito','font-weight':800},k,'26.06.26');
 if(name=='start')tickers.push(t=>{const s=1+.04*Math.sin(t/300);big.setAttribute('transform',`translate(67 72) scale(${s}) translate(-67 -72)`)});
 tickers.push(t=>k.setAttribute('transform',`rotate(${Math.sin(t/1700)*1.4} 67 0)`));
 if(name=='bad')E('polyline',{points:'30,44 72,104 54,126 100,156',fill:'none',stroke:'#7a5560','stroke-width':3},k);
 if(name=='good')E('path',{d:'m114 -6 6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z',fill:'#ffd35c',...ST({'stroke-width':2.4})},k);
 // полка
 E('rect',{x:780,y:200,width:260,height:12,rx:3,fill:'#8c5a3c',...ST()},g);
 [['#d86b6b',30],['#6b9bd8',22],['#e2c25a',26],['#7ec28b',24]].reduce((x,[c,w])=>{E('rect',{x,y:158,width:w,height:42,fill:c,...ST({'stroke-width':2.6})},g);return x+w+3},800);
 E('rect',{x:930,y:140,width:60,height:60,fill:'#fff',...ST({'stroke-width':3})},g);E('circle',{cx:960,cy:170,r:16,fill:name=='bad'?'#b9b5c7':'#f2b3c6'},g);
 // стол, ноутбук, лампа
 E('rect',{x:860,y:430,width:340,height:18,rx:5,fill:'#8c5a3c',...ST()},g);E('rect',{x:876,y:448,width:14,height:152,fill:'#6e452d',...ST({'stroke-width':3})},g);E('rect',{x:1170,y:448,width:14,height:152,fill:'#6e452d',...ST({'stroke-width':3})},g);
 E('path',{d:'M910 430L930 340H1040L1060 430Z',fill:'#2c2530',...ST()},g);E('path',{d:'M928 424L944 352H1026L1042 424Z',fill:name=='bad'?'#52617a':'#8ccbe8',stroke:'#7a5560','stroke-width':1.5},g);
 E('path',{d:'M1100 430V370L1130 330',stroke:INK,'stroke-width':8,fill:'none','stroke-linecap':'round'},g);E('path',{d:'M1110 330L1150 330L1136 356Z',fill:'#f0c24d',...ST({'stroke-width':3})},g);
 E('rect',{x:1060,y:404,width:22,height:26,rx:4,fill:'#fff',...ST({'stroke-width':2.6})},g);
 // растение
 E('path',{d:'M1214 600L1198 548H1260L1244 600Z',fill:'#b36a45',...ST()},g);
 [[-34,-62],[-6,-96],[28,-72],[12,-46],[-22,-34]].forEach(([dx,dy])=>E('ellipse',{cx:1230+dx,cy:548+dy,rx:13,ry:36,fill:name=='bad'?'#5c7a62':'#4fa05f',...ST({'stroke-width':2.6}),transform:`rotate(${dx} ${1230+dx} ${548+dy})`},g));
 // погода и лепестки
 if(m.fx=='rain'){for(let i=0;i<46;i++){const l=E('line',{x1:0,y1:0,x2:-9,y2:30,stroke:'#dfe8ff','stroke-width':2.4,opacity:.7},g);const x0=90+(i*37)%400,ph=(i*131)%100/100;tickers.push(t=>{const p=((t/650+ph)%1);l.setAttribute('transform',`translate(${x0-p*40},${80+p*350})`);l.setAttribute('opacity',p<.05||p>.95?0:.7)})}}
 const pg=E('g',{},g);for(let i=0;i<22;i++){const e=E('ellipse',{rx:6,ry:3.4,fill:m.petal,opacity:.95},pg);const x0=(i*131)%1280,sp=.55+(i%5)*.12,ph=(i*47)%100/100;tickers.push(t=>{const p=((t/9000*sp+ph)%1);e.setAttribute('transform',`translate(${x0-p*220+Math.sin(p*14+i)*26},${-20+p*720}) rotate(${p*540})`)})}
 if(m.fx=='sparkle'){for(let i=0;i<22;i++){const s=E('path',{d:'M0-10 2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5z',fill:'#fff3a8',stroke:INK,'stroke-width':1},g);const x=80+(i*173)%1100,y=80+(i*89)%460,ph=i*.7;tickers.push(t=>{const v=Math.max(0,Math.sin(t/500+ph));s.setAttribute('transform',`translate(${x},${y}) scale(${v*1.3})`);s.setAttribute('opacity',v)})}}
 E('rect',{width:W,height:H,fill:'none',stroke:'#0005','stroke-width':50,filter:'url(#b8)'},stage);
}
