/* мини-сцены внутри облачков мыслей: у каждой своя анимация и печатающийся текст */
const K='#2a1a16';
const sv=b=>`<svg viewBox="0 0 240 150" fill="none" stroke="${K}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
const tx=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||11}" font-weight="800" text-anchor="${o.a||'start'}" fill="${o.c||K}" stroke="none" font-family="Nunito" data-type="${t}" data-delay="${o.d||0}" data-ms="${o.ms||55}"></text>`;
const st=(x,y,t,o={})=>`<text x="${x}" y="${y}" font-size="${o.s||11}" font-weight="800" text-anchor="${o.a||'start'}" fill="${o.c||K}" stroke="none" font-family="Nunito" ${o.d!=null?`class="pop" style="animation-delay:${o.d}s"`:''}>${t}</text>`;
const P=(d,s)=>`class="pop" style="animation-delay:${d}s"`;

const THOUGHT={
 /* написал Анеле: телефон, печатается сообщение */
 msg:sv(`<rect x="62" y="4" width="116" height="142" rx="16" fill="#2a2f3a"/><rect x="68" y="14" width="104" height="122" rx="8" fill="#eef5ff" stroke-width="1.5"/>
  <rect x="68" y="14" width="104" height="20" rx="8" fill="#6fa8e8" stroke-width="1.5"/>${st(120,28,'Анеля',{s:10,a:'middle',c:'#fff'})}
  <rect x="74" y="44" width="96" height="46" rx="10" fill="#cfe8ff" ${P(.3)} stroke-width="1.8"/>
  ${tx(80,63,'Давай обсудим',{s:10.5,d:700})}${tx(80,79,'дату вечером',{s:10.5,d:1600})}
  ${st(160,102,'✓✓',{s:11,c:'#2e9b5a',d:3.1,a:'end'})}
  <circle cx="86" cy="118" r="3" fill="#9bb" stroke="none"/><circle cx="96" cy="118" r="3" fill="#9bb" stroke="none"/><circle cx="106" cy="118" r="3" fill="#9bb" stroke="none"/>`),
 /* записался в ЗАГС: бланк заявления и печать */
 zags:sv(`<rect x="36" y="6" width="168" height="138" rx="6" fill="#fffdf4"/><path d="M36 30H204" stroke-width="1.5"/>
  ${st(120,22,'ЗАЯВЛЕНИЕ · ЗАГС',{s:11,a:'middle'})}
  ${tx(50,52,'Дата: 26 июня',{s:12,d:500})}${tx(50,76,'Время: 11:00',{s:12,d:1400})}
  <path d="M50 120H120" stroke-width="1.5"/>${st(50,134,'подпись',{s:8,c:'#8a7f78'})}<path d="M54 114C58 98 64 98 62 112C60 124 70 100 74 104C78 108 72 118 82 106C88 100 90 112 96 108C100 104 104 112 112 104" stroke="#2b3a8a" stroke-width="2.2" pathLength="1" class="draw" style="animation-delay:2.4s;animation-duration:1s"/>
  <g class="stamp" style="animation-delay:3.7s"><circle cx="164" cy="104" r="28" stroke="#d6453d" stroke-width="3.2" fill="#d6453d22"/><circle cx="164" cy="104" r="21" stroke="#d6453d" stroke-width="1.5"/>${st(164,108,'ЗАГС',{s:13,a:'middle',c:'#d6453d'})}</g>`),
 /* заплатил нумерологу: монеты летят к хрустальному шару */
 num:sv(`<ellipse cx="190" cy="120" rx="28" ry="7" fill="#7a5a3a"/><circle cx="190" cy="80" r="36" fill="#8d6be0"/><circle cx="190" cy="80" r="36" fill="#ffffff" opacity=".15"/><path d="M168 70Q176 56 192 54" stroke="#fff" stroke-width="3" opacity=".7"/>
  <path d="m190 74 3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#ffe27c" stroke-width="1.4" class="tw"/>
  <rect x="10" y="92" width="52" height="40" rx="9" fill="#b9854e"/><path d="M10 104H62" stroke-width="1.6"/><circle cx="52" cy="116" r="5" fill="#ffd35c"/>
  ${[0,1,2].map(i=>`<g transform="translate(40 96)"><g class="fly" style="--dx:${112+i*6}px;--dy:${-18-i*4}px;animation-delay:${.5+i*.45}s"><circle r="11" fill="#ffd35c"/>${st(0,4,'₸',{s:12,a:'middle'})}</g></g>`).join('')}
  ${tx(92,22,'10 000 ₸',{s:16,d:500,a:'middle',c:'#b0351e'}).replace('x="92"','x="85"')}${st(190,148,'Нумеролог',{s:10,a:'middle',d:.2})}
  <g class="tw2"><path d="M142 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe27c" stroke-width="1"/></g>`),
 /* спросил в ЗАГСе про перенос: окошко, сотрудница, реплики */
 swap:sv(`<rect x="140" y="62" width="96" height="84" rx="4" fill="#e9dccb"/><rect x="132" y="108" width="108" height="14" fill="#b88a5a"/>
  <circle cx="188" cy="76" r="20" fill="#f2c9a5"/><path d="M168 74Q168 50 190 52Q210 54 208 74Q198 62 188 64Q176 62 168 74Z" fill="#6a4030"/><circle cx="188" cy="48" r="8" fill="#6a4030"/><circle cx="181" cy="78" r="1.8" fill="${K}" stroke="none"/><circle cx="195" cy="78" r="1.8" fill="${K}" stroke="none"/><path d="M183 86Q188 90 193 86" stroke-width="1.8"/>
  <path d="M162 100Q170 94 188 96Q206 94 214 100V108H162Z" fill="#7b8fb0"/>
  <rect x="6" y="6" width="124" height="52" rx="12" fill="#fff" ${P(.2)}/>${tx(16,26,'Можно перенести',{s:11,d:500})}${tx(16,44,'запись?',{s:11,d:1300})}
  <rect x="38" y="76" width="122" height="52" rx="12" fill="#d9f4e0" ${P(2.2)}/>${tx(48,96,'Да, один раз',{s:11,d:2600,c:'#1f6b3c'})}${tx(48,114,'бесплатно',{s:11,d:3500,c:'#1f6b3c'})}`),
 /* гороскоп: двое, сердце, растущий процент */
 stars:sv(`${st(120,15,'СОВМЕСТИМОСТЬ',{s:12,a:'middle'})}<circle cx="46" cy="52" r="22" fill="#bcd6ff"/>${st(46,61,'А',{s:24,a:'middle'})}<circle cx="194" cy="52" r="22" fill="#ffc4d6"/>${st(194,61,'А',{s:24,a:'middle'})}
  ${st(46,86,'Асқар',{s:10,a:'middle'})}${st(194,86,'Анеля',{s:10,a:'middle'})}
  <path d="M76 52H164" stroke-dasharray="3 6" stroke-width="2"/><path d="m120 62-14-14a8 8 0 0 1 14-9 8 8 0 0 1 14 9z" fill="#ff7f9c" class="beat"/>
  <rect x="30" y="112" width="180" height="14" rx="7" fill="#fff"/><rect x="30" y="112" width="180" height="14" rx="7" fill="#ff8fa6" class="grow" style="--k:.62"/>
  <text x="120" y="108" font-size="16" font-weight="800" text-anchor="middle" fill="${K}" stroke="none" font-family="Nunito" data-count="62" data-delay="400">0%</text>
  ${st(120,144,'по гороскопу',{s:10.5,a:'middle',c:'#6b5f8a'})}`),
 /* обзвон родных: список, кто придёт */
 guests:sv(`<rect x="36" y="4" width="168" height="142" rx="10" fill="#fff"/><path d="M36 28H204" stroke-width="1.5"/>${st(120,21,'Кто приедет в июне?',{s:11,a:'middle'})}
  ${[['Мама','✓','#2e9b5a'],['Тётя','✕','#d6453d'],['Дедушка','✓','#2e9b5a'],['Друзья','✓','#2e9b5a']].map((r,i)=>`<circle cx="58" cy="${50+i*28}" r="9" fill="${['#ffd9a8','#cfe0ff','#e0d0ff','#cdeccd'][i]}" ${P(.2+i*.7)}/>${st(74,`${54+i*28}`,r[0],{s:12,d:.3+i*.7})}${st(184,`${56+i*28}`,r[1],{s:17,a:'end',c:r[2],d:.8+i*.7})}`).join('')}`),
 /* август: календарь, обводим 15 */
 hall:sv(`<rect x="8" y="6" width="136" height="138" rx="8" fill="#fffdf4"/><path d="M8 14a8 8 0 0 1 8-8h120a8 8 0 0 1 8 8v20H8z" fill="#f06d6d"/>${st(76,26,'АВГУСТ',{s:12,a:'middle',c:'#fff'})}
  ${Array.from({length:31},(_,i)=>{const n=i+1,p=i+5,c=p%7,r=Math.floor(p/7);return st(20+c*18,52+r*22,n,{s:9,a:'middle',c:n==15?'#d6453d':'#6b5f5a'})}).join('')}
  <ellipse cx="${20+5*18}" cy="${52+2*22-4}" rx="12" ry="11" stroke="#d6453d" stroke-width="2.8" pathLength="1" class="draw" style="animation-delay:.6s"/>
  <rect x="152" y="40" width="84" height="64" rx="12" fill="#d9f4e0" ${P(1.6)}/>${tx(194,64,'Зал',{s:11,a:'middle',d:2000,c:'#1f6b3c'})}${tx(194,82,'свободен',{s:11,a:'middle',d:2400,c:'#1f6b3c'})}${st(194,98,'15 августа',{s:9,a:'middle',c:'#1f6b3c',d:3.2})}`),
 /* предоплата: деньги летят, печать «не возвращается» */
 money:sv(`<rect x="156" y="52" width="76" height="60" rx="8" fill="#e9dccb"/><path d="M156 66H232" stroke-width="1.6"/>${st(194,82,'Зал',{s:11,a:'middle'})}${tx(194,102,'30%',{s:15,a:'middle',d:500,c:'#b0351e'})}
  ${[0,1,2].map(i=>`<g transform="translate(22 ${60+i*4})"><g class="fly" style="--dx:${124}px;--dy:${-6+i*3}px;animation-delay:${.3+i*.4}s"><rect x="-17" y="-10" width="34" height="20" rx="3" fill="#a8dca0"/><circle r="5" fill="#7fc277" stroke-width="1.4"/></g></g>`).join('')}
  <rect x="6" y="90" width="48" height="30" rx="6" fill="#b9854e"/>
  <g class="stamp" style="animation-delay:2.2s"><rect x="40" y="116" width="160" height="26" rx="5" stroke="#d6453d" stroke-width="3.2" fill="#fff"/>${st(120,134,'НЕ ВОЗВРАЩАЕТСЯ',{s:12.5,a:'middle',c:'#d6453d'})}</g>`),
 /* Анеля на экзамене, вид сзади */
 exam:sv(`<rect x="0" y="0" width="240" height="0"/><circle cx="196" cy="34" r="20" fill="#fff"/><path d="M196 34V22M196 34l9 5" stroke-width="2.2" class="hand"/>
  ${tx(8,18,'26 июня · экзамен',{s:11,d:400})}
  <path d="M80 112Q86 96 120 94Q154 96 160 112L164 134H76Z" fill="#f0a3b6"/>
  <path d="M82 66C78 30 162 30 158 66C164 90 162 112 150 124L140 110Q146 82 138 62Q120 66 102 62Q94 82 100 110L90 124C78 112 76 90 82 66Z" fill="#2b1c1c"/>
  <g transform="translate(142 56)"><circle r="4" cx="-5" fill="#fff" stroke="none"/><circle r="4" cx="5" fill="#fff" stroke="none"/><circle r="4" cy="-5" fill="#fff" stroke="none"/><circle r="4" cy="5" fill="#fff" stroke="none"/><circle r="3.4" fill="#ffd35c" stroke="none"/></g>
  <rect x="52" y="130" width="136" height="16" rx="4" fill="#b88a5a"/><path d="M84 130L92 112H148L156 130Z" fill="#fffdf4" stroke-width="1.8"/>
  <path d="M100 124H138M104 118H144" stroke="#7a8aa8" stroke-width="1.6" pathLength="1" class="draw" style="animation-delay:.8s;animation-duration:2.4s"/>`),
 /* телефон нумеролога: визитка */
 numcard:sv(`<rect x="22" y="22" width="196" height="106" rx="12" fill="#fff8e6" transform="rotate(-4 120 75)"/>
  <g transform="rotate(-4 120 75)"><circle cx="62" cy="64" r="22" fill="#8d6be0"/><path d="m62 52 3 8 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#ffe27c" stroke-width="1.3" class="tw"/>
  ${tx(96,50,'Нумеролог',{s:14,d:300})}${tx(96,76,'+7 701 555 26 06',{s:12,d:900,ms:70})}${st(40,112,'«Он всё посчитает»',{s:11,c:'#8a5a20',d:2.8})}</g>`),
 /* свободное время в ЗАГСе */
 clock:sv(`${[[64,'11:00',-30],[176,'15:00',90]].map((c,i)=>`<circle cx="${c[0]}" cy="62" r="40" fill="#fff"/>${Array.from({length:12},(_,k)=>`<path d="M${c[0]} 26V30" transform="rotate(${k*30} ${c[0]} 62)" stroke-width="1.6"/>`).join('')}<path d="M${c[0]} 62V40" transform="rotate(${c[2]} ${c[0]} 62)" stroke-width="3.2"/><path d="M${c[0]} 62V32" stroke-width="2"/><circle cx="${c[0]}" cy="62" r="3" fill="${K}"/>${st(c[0],126,c[1],{s:14,a:'middle',d:.4+i*.6})}${st(c[0],142,'свободно',{s:9.5,a:'middle',c:'#1f6b3c',d:.9+i*.6})}`).join('')}`)
};
function runScene(el){
 el.querySelectorAll('[data-type]').forEach(t=>{const s=t.dataset.type,d=+t.dataset.delay||0,ms=+t.dataset.ms||55;let i=0;
  setTimeout(()=>{const id=setInterval(()=>{if(!t.isConnected){clearInterval(id);return}i++;t.textContent=s.slice(0,i);if(i>=s.length)clearInterval(id)},ms)},d)});
 el.querySelectorAll('[data-count]').forEach(t=>{const n=+t.dataset.count,d=+t.dataset.delay||0;let v=0;
  setTimeout(()=>{const id=setInterval(()=>{if(!t.isConnected){clearInterval(id);return}v+=2;if(v>=n){v=n;clearInterval(id)}t.textContent=v+'%'},35)},d)});
}

const keys=(t,n,ms=55,fn='key')=>Array.from({length:n},(_,i)=>[t+i*ms,fn]);
const SCENE_SND={
 ring:[[0,'chime']],
 heart:[[0,'heartb'],[700,'heartb']],
 msg:[...keys(700,13),...keys(1600,12),[2800,'sent'],[3150,'delivered']],
 zags:[[500,'pen',.75],[1400,'pen',.8],[2400,'pen',1],[3700,'stamp']],
 num:[...keys(500,8),[500,'rustle'],[1500,'coin'],[1950,'coin'],[2400,'coin'],[2750,'cash'],[2800,'magic']],
 swap:[...keys(500,15,55,'blip'),...keys(1300,7,55,'blip'),[2200,'pop'],...keys(2600,12,55,'blip'),...keys(3500,9,55,'blip')],
 stars:[[0,'pop'],[300,'heartb'],...Array.from({length:15},(_,i)=>[400+i*70,'tick']),[1500,'chime'],[1500,'heartb']],
 guests:[[0,'ring'],[200,'pop'],[900,'pop'],[1600,'pop'],[2300,'pop'],[800,'yes'],[1500,'no'],[2200,'yes'],[2900,'yes']],
 hall:[[600,'pen',1.1],[1600,'pop'],...keys(2000,3,55,'blip'),...keys(2400,8,55,'blip'),[3200,'chime']],
 money:[...keys(500,3),[300,'rustle'],[700,'rustle'],[1100,'rustle'],[1300,'coin'],[1700,'coin'],[2100,'coin'],[2200,'stamp']],
 exam:[...keys(400,17,55,'blip'),[0,'tick'],[1000,'tock'],[2000,'tick'],[3000,'tock'],[4000,'tick'],[5000,'tock'],[800,'pen',2.6],[3700,'bell']],
 numcard:[...keys(300,9,60),...Array.from({length:16},(_,i)=>[900+i*70,'dtmf',i]),[2800,'magic']],
 clock:[[0,'tick'],[500,'tock'],[900,'yes'],[1500,'yes']]
};
function sceneSound(el,key){(SCENE_SND[key]||[]).forEach(([t,fn,a])=>setTimeout(()=>{if(el.isConnected)snd[fn]&&snd[fn](a)},t))}
