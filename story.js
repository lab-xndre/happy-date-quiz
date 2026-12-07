const OPTS=[
 ['Написал Анеле, что вечером хочу обсудить дату вместе.',0,'msg'],
 ['Записался в ЗАГС на 26 июня раньше, чем поговорил с Анелей.',1,'zags'],
 ['Заплатил нумерологу за расчёт самой счастливой даты.',1,'num'],
 ['Узнал в ЗАГСе, можно ли перенести запись.',0,'swap'],
 ['Проверил нас с Анелей в приложении по гороскопам.',1,'stars'],
 ['Выяснил, кого из родных удастся собрать в июне.',0,'guests'],
 ['Спросил в зале про августовские даты.',0,'hall'],
 ['Внёс в зале невозвратную предоплату за 26 июня.',1,'money']
];
const STEPS=[['msg','Написал Анеле, что хочу обсудить дату вместе'],['zags','Записался в ЗАГС на 26 июня'],['num','Заплатил нумерологу за расчёт даты'],['swap','Узнал в ЗАГСе про перенос записи'],['stars','Проверил нас с Анелей в гороскопе'],['guests','Выяснил, кого из родных удастся собрать в июне'],['hall','Спросил в зале про августовские даты'],['money','Внёс в зале предоплату за 26 июня']];
const $=s=>document.querySelector(s);
function titleCard(h,p){const t=$('#title');t.style.display='flex';t.innerHTML=`<h1>${[...h].map((c,i)=>`<span style="animation-delay:${i*.05}s">${c==' '?'&nbsp;':c}</span>`).join('')}</h1><p>${p||''}</p>`}
async function hideTitle(){const t=$('#title');t.style.transition='opacity .6s';t.style.opacity=0;await wait(600);t.style.display='none';t.style.opacity=1}

async function intro(){
 $('#end').style.display='none';skipFlag=false;
 buildRoom('start');camTo(640,360,1280,true,300);
 const as=mkAsqar(300);as.pose('phone');as.face(1);
 titleCard('Красивая дата','');await waitT(2600);await hideTitle();
 await narr('Мы с Анелей решили расписаться летом.');
 camTo(430,330,820,false,300);
 const t=think(as,'ring','Свадьба летом');await wait(3600);t.close();
 toast('Ержан','26 июня! Такая дата бывает раз в жизни. Места разберут.','#3d8bd4',6500);as.lookAt(-6);await wait(3200);
 camTo(450,320,760,false,300);
 await narr('В ЗАГСе остались два времени: 11:00 и 15:00.');
 await thinkWait(as,'clock','В ЗАГСе свободно 11:00 или 15:00',4000);
 toast('Мама','Вот телефон нумеролога. Он всё посчитает.','#d4673d',6500);await wait(3400);
 await thinkWait(as,'numcard','Телефон нумеролога',4200);
 const th=think(as,'exam','У Анели в этот день последний экзамен');await wait(4200);th.close();
 as.lookAt(0);camTo(430,330,820,false,300);
 await narr('Мне хотелось быть уверенным, что мы не ошибёмся. За неделю я сделал восемь шагов.',3400);
 // восемь шагов по очереди, каждый можно прочитать
 const poses=['phone','hips','think','point','phone','wave','think','hips'];
 for(let i=0;i<STEPS.length;i++){as.pose(poses[i]);const el=think(as,STEPS[i][0],STEPS[i][1]);
  await wait(4300);el.close();await wait(500)}
 as.pose('idle');await wait(400);
 // затухание и экран вопроса
 const fd=$('#fade')||Object.assign(document.createElement('div'),{id:'fade'});if(!fd.parentNode)wrap.appendChild(fd);
 fd.innerHTML='<h1>Итак, вопрос</h1>';void fd.offsetWidth;snd.swell(4);fd.classList.add('on');await waitT(4200);fd.querySelector('h1').classList.add('on');snd.boom();await waitT(2600);await wait(2000);
}
const POSES={msg:['phone','happy'],zags:['point','n'],num:['think','wow'],swap:['hips','n'],stars:['phone','wow'],guests:['wave','happy'],hall:['point','n'],money:['phone','sad']};
function pick(){return new Promise(res=>{
 const port=wrap.clientWidth<wrap.clientHeight;
 buildRoom('start');const dk=stage.querySelector('defs');
 const gl=E('radialGradient',{id:'glow'},dk);E('stop',{offset:0,'stop-color':'#ffd89a','stop-opacity':.55},gl);E('stop',{offset:1,'stop-color':'#ffd89a','stop-opacity':0},gl);
 E('rect',{width:W,height:H,fill:'#17121f'},world);
 const ax=port?360:300;E('ellipse',{cx:ax,cy:port?250:400,rx:port?190:260,ry:port?210:330,fill:'url(#glow)'},world);
 E('ellipse',{cx:ax,cy:port?340:612,rx:170,ry:22,fill:'#ffd89a',opacity:.28},world);
 const as=mkAsqar(ax);if(port){as.y=300;as.s=.5}as.face(1);
 camTo(port?360:480,360,port?720:960,true,360);
 const fd=$('#fade');
 const c=$('#choice');c.style.display='flex';c.innerHTML='<h2>Какие четыре шага Асқара были попыткой получить гарантию от цифр и чужих слов?</h2><small>Наведите на карточку, чтобы увидеть шаг. Выберите до четырёх.</small><div id="grid"></div>';
 const grid=c.querySelector('#grid'),sel=new Set(),go=document.createElement('button');go.id='go';go.textContent='Показать, что получилось';go.disabled=true;
 const scan=$('#scan')||Object.assign(document.createElement('div'),{id:'scan'});if(!scan.parentNode)wrap.appendChild(scan);
 let cur=null,badges={};
 const show=i=>{if(cur&&cur.i===i)return;hide();const o=OPTS[i];snd.swish();scan.classList.remove('on');void scan.offsetWidth;scan.classList.add('on');
  const [ps,md]=POSES[o[2]];as.pose(ps);as.setMood(md);cur={i,t:think(as,o[2],'',port?0:-70)}};
 const hide=()=>{if(cur){cur.t.close();cur=null}as.pose('idle');as.setMood('n')};
 const layout=()=>{const p=toScreen(as.x,as.y-250*as.s),R=wrap.clientHeight*(port?.1:.15);const off=port?[[-1.3,.2],[-1.3,1.4],[1.3,.2],[1.3,1.4]]:[[-1.5,-.4],[-1.5,.8],[-1.5,2],[-1.5,3.2]];Object.keys(badges).forEach((k,n)=>{const b=badges[k];b.style.left=(p.x+off[n%4][0]*R)+'px';b.style.top=(p.y+off[n%4][1]*R)+'px'})};
 const lt=setInterval(()=>{if(c.style.display=='none')clearInterval(lt);else layout()},60);
 OPTS.forEach((o,i)=>{const b=document.createElement('button');b.className='opt';b.innerHTML=ICON[o[2]]+'<span>'+o[0]+'</span>';
  b.onmouseenter=()=>show(i);b.onmouseleave=()=>hide();
  b.onclick=()=>{if(sel.has(i)){sel.delete(i);snd.unselect();b.classList.remove('sel');badges[i]&&badges[i].remove();delete badges[i];hide()}else if(sel.size<4){sel.add(i);snd.select();b.classList.add('sel');const bd=document.createElement('div');bd.className='badge';bd.innerHTML=ICON[o[2]];wrap.appendChild(bd);badges[i]=bd;show(i)}go.disabled=!sel.size};grid.appendChild(b)});
 const rp=document.createElement('button');rp.id='replay';rp.innerHTML='↺ Посмотреть историю заново';wrap.appendChild(rp);
 const done=v=>{clearInterval(lt);Object.values(badges).forEach(b=>b.remove());hide();rp.remove();c.style.display='none';res(v)};
 rp.onclick=()=>{snd.select();done('replay')};
 go.onclick=()=>{snd.chime();done([...sel].filter(i=>OPTS[i][1]).length)};c.appendChild(go);
 setTimeout(()=>{fd.classList.remove('on');fd.querySelector('h1').classList.remove('on')},50)})}

async function consequence(n){
 const md=n<=1?'bad':n<=3?'mid':'good';
 const tt={bad:['Анеля узнала последней','Запись и предоплата были сделаны раньше разговора. Теперь решение нельзя быстро изменить.'],
  mid:['Согласие без разговора','Часть шагов уже сделана, предоплаты нет. Анеля согласилась, но узнала о решении поздно.'],
  good:['Дата по нашим условиям','Я не платил за гарантию и сначала поговорил с Анелей. Теперь мы выбираем вместе.']}[md];
 // переход: вспышка лепестков
 const flash=document.createElement('div');flash.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;z-index:8;transition:opacity 1s ease-in-out;pointer-events:none';wrap.appendChild(flash);void flash.offsetWidth;flash.style.opacity=1;snd.whoosh();await wait(1100);
 buildRoom(md);camTo(640,360,1280,true,470);
 const as=mkAsqar(470);as.face(1);as.setMood(md=='bad'?'sad':md=='good'?'happy':'n');
 const an=mkAnelya(1500);
 flash.style.opacity=0;setTimeout(()=>flash.remove(),1200);md=='bad'?snd.sad():md=='good'?snd.good():snd.mid();
 await narr(tt[0],3200);
 if(md=='good'){as.pose('phone');toast('Асқар','Анеля, давай вечером обсудим дату вместе?','#3d8bd4',5200);await wait(3200);toast('Анеля','Да! Давай.','#e07a9a',4000);await wait(3000);as.pose('idle')}
 camTo(760,360,900,false,600);an.pose('idle');an.setMood(md=='bad'?'sad':md=='good'?'happy':'n');
 await an.walkTo(720,2600);an.face(-1);as.lookAt(-4);an.lookAt(4);camTo(640,360,820,false,595);await wait(500);
 if(md=='bad'){
  an.pose('cross');
  await say(an,'В ЗАГСе нас уже записали. А меня спросить забыли.');
  as.setMood('sad');await say(as,'Я хотел как лучше…');
  const th=think(as,'money','Предоплата не возвращается');await wait(4200);th.close();
  an.setMood('mad');await say(an,'У меня 26 июня последний экзамен.');
  const t2=think(an,'exam','Ведомости до 27 июня');await wait(4200);t2.close();
  await narr('Анеля узнала последней.',2600);
 }else if(md=='mid'){
  an.pose('hips');
  await say(an,'Запись уже есть. Хорошо, я согласна.');
  await say(an,'Но хотела узнать об этом первой.');
  as.pose('think');const th=think(as,'q','Предоплаты нет. Что ещё можно изменить?');await wait(4200);th.close();as.pose('idle');
  await narr('Часть шагов сделана, но обсудить всё ещё можно.',2800);
 }else{
  an.pose('think');
  await say(an,'У меня 26 июня последний экзамен.');
  const t1=think(an,'grandma','Бабушка приедет с 5 по 20 августа');await wait(4200);t1.close();
  as.pose('wave');
  await say(as,'Тогда 15 августа. И ЗАГС свободен, и зал.');
  an.setMood('happy');const t3=think(as,'heart','Дата, которую выбрали вместе');await wait(4200);t3.close();as.pose('idle');
  await narr('Уверенность строят вдвоём, а не берут у даты.',2800);
 }
 camTo(640,360,1280,false,595);
 const e=$('#end');e.style.display='flex';e.innerHTML=`<h3>${tt[0]}</h3><p>${tt[1]}</p><button id="again">Сыграть ещё раз</button>`;$('#again').onclick=run;
}
async function run(){let n;for(;;){await intro();n=await pick();if(n!=='replay')break}await consequence(n)}
if(!window.NO_AUTORUN)run();