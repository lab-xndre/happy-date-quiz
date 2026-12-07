/* звуки: всё синтезируется в браузере (WebAudio), файлов не нужно */
const snd=(()=>{
 let ctx=null,master=null,on=true,amb=null,ambT=null;
 const init=()=>{if(ctx){if(ctx.state=='suspended')ctx.resume();return}
  try{ctx=new(window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.75;master.connect(ctx.destination)}catch(e){}};
 ['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,init,{passive:true}));
 const ok=()=>on&&ctx&&ctx.state=='running';
 const R=(a,b)=>a+Math.random()*(b-a);
 function tone(f,d=.15,type='sine',v=.2,o={}){if(!ok())return;const t=ctx.currentTime+(o.at||0),g=ctx.createGain(),os=ctx.createOscillator();
  os.type=type;os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.006));g.gain.exponentialRampToValueAtTime(.0001,t+d);
  os.connect(g);g.connect(master);os.start(t);os.stop(t+d+.05)}
 function noise(d=.1,f=3000,v=.2,o={}){if(!ok())return;const t=ctx.currentTime+(o.at||0),n=Math.floor(ctx.sampleRate*d),b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);
  for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=ctx.createBufferSource();s.buffer=b;const fl=ctx.createBiquadFilter();fl.type=o.ft||'bandpass';fl.frequency.value=f;fl.Q.value=o.q||1;
  const g=ctx.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(master);s.start(t)}
 const S={
  key(){noise(.035,R(2200,3800),.22,{q:2});tone(R(150,210),.05,'square',.04)},
  blip(p=1){tone(R(330,470)*p,.06,'triangle',.07)},
  pop(){tone(280,.13,'sine',.2,{to:760})},
  notify(){tone(988,.3,'sine',.26);tone(1319,.5,'sine',.22,{at:.13});tone(1976,.3,'sine',.06,{at:.13})},
  sent(){noise(.3,2200,.16,{ft:'highpass'});tone(500,.25,'sine',.08,{to:1400})},
  delivered(){tone(1568,.2,'sine',.15);tone(2093,.35,'sine',.13,{at:.1})},
  pen(d=.8){const n=Math.round(d*13);for(let i=0;i<n;i++)noise(.05,R(1800,4200),.1,{at:i*.075,q:3})},
  stamp(){tone(95,.3,'sine',.55,{to:38});noise(.14,500,.4,{ft:'lowpass'});tone(220,.07,'square',.09)},
  coin(){const f=R(2300,3000);tone(f,.28,'triangle',.13);tone(f*1.5,.22,'sine',.06,{at:.03})},
  rustle(){noise(.18,3500,.13,{q:.6});noise(.12,2200,.1,{at:.07,q:.6})},
  cash(){noise(.07,4500,.2);tone(1760,.55,'triangle',.17,{at:.07});tone(2349,.7,'triangle',.13,{at:.12});tone(2794,.5,'sine',.06,{at:.15})},
  tick(){noise(.018,4200,.25,{ft:'highpass'});tone(1300,.025,'square',.05)},
  tock(){noise(.02,2800,.25,{ft:'highpass'});tone(900,.03,'square',.05)},
  bell(){for(let i=0;i<14;i++){tone(2050,.07,'square',.05,{at:i*.065});tone(2650,.07,'square',.03,{at:i*.065})}},
  ring(){for(let k=0;k<2;k++){tone(440,.35,'sine',.07,{at:k*.55});tone(480,.35,'sine',.07,{at:k*.55})}},
  dtmf(i=0){const a=[697,770,852,941][i%4],b=[1209,1336,1477][i%3];tone(a,.09,'sine',.07);tone(b,.09,'sine',.07)},
  chime(){[784,988,1319].forEach((f,i)=>tone(f,.5,'sine',.15,{at:i*.11}))},
  magic(){for(let i=0;i<6;i++)tone(R(2200,4200),.3,'sine',.06,{at:i*.07})},
  heartb(){tone(70,.14,'sine',.35,{to:42});tone(64,.16,'sine',.28,{to:40,at:.2})},
  yes(){tone(660,.1,'triangle',.14);tone(990,.18,'triangle',.14,{at:.09})},
  no(){tone(220,.22,'sawtooth',.08,{to:150})},
  select(){tone(520,.07,'triangle',.14);tone(780,.11,'triangle',.12,{at:.06})},
  unselect(){tone(500,.1,'triangle',.1,{to:300})},
  swish(){noise(.22,1500,.1,{ft:'highpass'});tone(300,.2,'sine',.04,{to:900})},
  whoosh(){noise(.9,900,.1,{q:.4});tone(120,.9,'sine',.12,{to:300,a:.4})},
  boom(){tone(58,1.6,'sine',.5,{to:36,a:.02});noise(.6,200,.4,{ft:'lowpass'})},
  swell(d=3){tone(90,d,'sine',.0001);if(!ok())return;const t=ctx.currentTime,o1=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();
   o1.type='sine';o2.type='triangle';o1.frequency.value=82;o2.frequency.value=123;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16,t+d*.8);g.gain.exponentialRampToValueAtTime(.0001,t+d+1.2);
   o1.connect(g);o2.connect(g);g.connect(master);o1.start(t);o2.start(t);o1.stop(t+d+1.3);o2.stop(t+d+1.3)},
  step(){noise(.06,260,.18,{ft:'lowpass'})},
  sad(){[392,349,311,262].forEach((f,i)=>tone(f,.55,'triangle',.14,{at:i*.38,to:f*.97}))},
  mid(){tone(440,.4,'sine',.13);tone(494,.5,'sine',.12,{at:.3})},
  good(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,.55,'sine',.14,{at:i*.1}));S.magic()},
  sparkle(){S.magic()}
 };
 function ambient(kind){if(amb){try{amb.g.gain.linearRampToValueAtTime(.0001,ctx.currentTime+.8);amb.s.stop(ctx.currentTime+.9)}catch(e){}amb=null}clearInterval(ambT);
  if(!kind||!ok())return;
  if(kind=='rain'){const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;
   const s=ctx.createBufferSource();s.buffer=b;s.loop=true;const fl=ctx.createBiquadFilter();fl.type='bandpass';fl.frequency.value=3200;fl.Q.value=.5;const g=ctx.createGain();g.gain.value=.0001;g.gain.linearRampToValueAtTime(.05,ctx.currentTime+1.2);
   s.connect(fl);fl.connect(g);g.connect(master);s.start();amb={s,g}}
  else if(kind=='sparkle'){ambT=setInterval(()=>S.sparkle(),1700)}}
 return {...S,ambient,tone,noise,init,toggle(){on=!on;if(!on)ambient(null);return on},get on(){return on}};
})();
