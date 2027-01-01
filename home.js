{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=t=>new Promise(r=>setTimeout(r,calm?0:t));
const once=(el,fn,th=.4)=>{const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();fn()}},{threshold:th});o.observe(el)};

/* merrowby's home page: one drawing, used in the demo, the comparison and the how-it-works page */
const BASE={text:'One calm plan for the whole team.',tc:'#111111',ts:68,bc:'#111111',br:20,pr:14,warm:false};
const WEEK=[['Mon 8','#e3a33b',['Pricing page copy','Noor','Website','#fbecd2'],['Call with Atlas','Jo','Sales','#e8defa'],['Plan the offsite','Lina','Team','#dff0e0']],['Tue 9','#2b6fd6',['Launch checklist','Everyone','Launch','#d5e5fb','on'],['Write the update','Noor','Launch','#d5e5fb']],['Wed 10','#c75b7a',['Onboarding emails','Jo','Website','#fbecd2'],['Fix invoice export','Lina','Product','#fadfe6'],['Test on a phone','Noor','Website','#fbecd2']],['Thu 11','#5a9a62',['Team review','Lina','Team','#dff0e0'],['Update the roadmap','Jo','Product','#fadfe6']],['Fri 12','#9a9a94',['Nothing planned','Keep it that way','Rest','#eeeeec']]];
/* its week, in a window of its own. everything inside follows the font size. `side`: with the workspace on the left */
const week=(days=5,at='',side)=>`<div class="mwk ${side?'sd':''}" ${at}>${side?`<div class="was"><div class="wdt"><i></i><i></i><i></i></div><span class="wsr">Search or ask</span><b>Home</b><small>Shared</small>${[['This week','#e3a33b',1],['Launch room','#2b6fd6'],['Who has room','#5a9a62'],['Meeting notes','#c75b7a']].map(([n,c,o])=>`<u class="${o?'on':''}" style="--t:${c}">${n}</u>`).join('')}<small>Helpers</small><u class="rd" style="--t:#8b6fd0">Monday sorter</u><u class="rd" style="--t:#5f95a8">Notes writer</u></div>`:''}<div class="wmn"><div class="wkh"><b>This week</b><s></s><i style="--c:#f3c9a5">N</i><i style="--c:#b9d3ee">J</i><i style="--c:#cfe3b4">L</i></div><div class="wkv"><u class="on">Board</u><u>Timeline</u><u>By person</u></div><div class="wkg">${WEEK.slice(0,days).map(([d,t,...c])=>`<div><small style="--t:${t}">${d}</small>${c.map(x=>`<p class="${x[4]||''}" style="--d:${x[3]}">${x[0]}<span>${x[1]}</span><em>${x[2]}</em></p>`).join('')}</div>`).join('')}</div></div></div>`;
const TPL=`<div class="pg" aria-hidden="true"><div class="bar"><b>merrowby</b><span>Product</span><span>Teams</span><span>Helpers</span><span>Pricing</span><em>Try merrowby</em></div><div class="hr"><h4 data-el="title"></h4><p>Merrowby turns scattered to-dos into one week everyone can see.</p><div class="bts"><span class="bt" data-el="button">Plan this week</span><span class="bt3">See a real week</span></div></div><div class="ph" data-el="photo">${week(5,'',1)}</div></div>`;
const mk=box=>{box.innerHTML=TPL;return s=>{const p=$('.pg',box),h=$('h4',box);for(const k of['tc','ts','bc','br','pr'])p.style.setProperty('--'+k,s[k]);p.classList.toggle('warm',s.warm);if(h.textContent!==s.text)h.textContent=s.text}};

document.documentElement.classList.add('js');


window.__page={mk,BASE,week};
const span=(c,t)=>{const e=document.createElement('span');if(c)e.className=c;e.textContent=t;return e};

/* film */
if($('#vid')){const V=$('#vid video'),C=[[0,'open the real site','this is a real website, opened from its github repo.'],[3,'click anything','click the headline. now you can change its words, font or size.'],[8.4,'see the code behind it','split view shows the exact line you’re changing.'],[13,'add a new page','need something new? it goes right next to the real pages.'],[20,'ask claude to build it','claude builds the page while you watch.'],[31.4,'go live','happy? go live. until now, visitors saw nothing.']];
 const box=$('#chap'),cap=$('#cap');C.forEach(([t,l])=>{const b=document.createElement('button');b.append(span('','0:'+String(Math.floor(t)).padStart(2,'0')),l);b.onclick=async()=>{await load();if(V.readyState<1)await new Promise(r=>V.addEventListener('loadedmetadata',r,{once:true}));V.currentTime=t+.05;V.play()};box.append(b)});
 const upd=()=>{let k=0;C.forEach((c,i)=>{if(V.currentTime>=c[0])k=i});[...box.children].forEach((b,i)=>b.classList.toggle('on',i===k));cap.textContent=C[k][2]};
 V.ontimeupdate=upd;V.onplay=()=>{$('#playbig').hidden=true;cap.hidden=false;V.controls=false;upd()};V.onended=()=>$('#playbig').hidden=false;const load=async()=>{V.preload='auto';if(!V.src)V.src='/video/hero.mp4'};
 once($('#vid'),load,.01);$('#playbig').onclick=async()=>{await load();V.play()};V.onclick=()=>V.paused?V.play():V.pause();upd()}

/* follow one change */
/* how it works: one page on the left, and what each step does to it on the right */
if($('#follow')){const F=$('#follow'),S=$('#hwst'),[pc,pl]=$$('.pgc',F).map(mk),b=$$('[data-h]',F),W=$$('.hww>div',F),PL=$('#hwpl'),NEW='Your week, sorted by Monday.',ASK='make the headline shorter and friendlier',on={...BASE,text:NEW,tc:'#2b6fd6',ts:56};
 $$('[data-ic]',F).forEach(s=>{s.setAttribute('viewBox','0 0 256 256');s.innerHTML=`<path d="${(window.__ic||{})[s.dataset.ic]||''}"/>`});$('[data-o]',F).textContent=BASE.text;$('[data-n]',F).textContent=NEW;
 let at=0,run=!calm,who='hand',k=0,tm=0;const seen=()=>F.offsetParent&&!document.hidden;
 const where=(a,c,l)=>[a,c,l].forEach((v,i)=>{W[i].classList.toggle('on',!!v);$('b',W[i]).textContent=v?NEW:BASE.text});
 const side=s=>{$('#hwtx').textContent=s.text;$('#hwsz').textContent=s.ts;$('#hwco').style.background=s.tc};
 const live=()=>{S.classList.add('went');pl(on);where(1,1,1)};
 const type=async(t,set,me,d=45)=>{for(let n=1;n<=t.length;n++){if(me!==k)return;set(t.slice(0,n));await wait(d)}};
 const go=async(n,w)=>{const me=++k;clearTimeout(tm);at=n;if(w)who=w;S.dataset.s=n;S.classList.remove('went','busy');b.forEach((x,i)=>{x.classList.toggle('on',i===n);x.classList.toggle('done',i<n);i===n?x.setAttribute('aria-current','step'):x.removeAttribute('aria-current')});
  pc(n>1?on:BASE);side(n>1?on:BASE);pl(BASE);where(n>1,n>2,0);F.classList.toggle('run',run);
  $$('[data-w]',F).forEach(x=>x.setAttribute('aria-pressed',x.dataset.w===who));$('.hwhd',F).hidden=who!=='hand';$('.hwag',F).hidden=who==='hand';
  if(n===1){const a=$('#hwa'),q=$('#hwq'),s=$('span',a);q.textContent='';a.hidden=true;await wait(700);if(me!==k)return;
   if(who==='hand'){await type(NEW,t=>{pc({...BASE,text:t});side({...BASE,text:t})},me);await wait(350);if(me!==k)return;pc(on);side(on)}
   else{await type(ASK,t=>q.textContent=t,me,32);await wait(300);if(me!==k)return;a.hidden=false;s.textContent='Claude is on it';S.classList.add('busy');await wait(1600);if(me!==k)return;S.classList.remove('busy');pc(on);s.textContent='Done. Keep it, or undo it'}where(1,0,0)}
  if(n===4){if(calm)live();else if(run){await wait(2200);if(me!==k)return;live()}}
  if(run&&me===k)tm=setTimeout(function f(){if(me!==k)return;if(!seen())return tm=setTimeout(f,800);if(n===1&&who==='hand')return go(1,'agent');if(n===4)who='hand';go((n+1)%5)},n===1?1800:n===4?4200:4600)};
 const play=v=>{run=v;PL.setAttribute('aria-pressed',v);$('span',PL).textContent=v?'pause':'play';$('path',PL).setAttribute('d',v?'M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z':'M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z')};
 PL.onclick=()=>{play(!run);go(at)};b.forEach(x=>x.onclick=()=>{play(false);go(+x.dataset.h)});$$('[data-w]',F).forEach(x=>x.onclick=()=>{play(false);go(1,x.dataset.w)});$('#hwgo').onclick=()=>{play(false);go(4);live()};
 play(run);go(0)}

/* the lessons on how it works: steps come from the app's own guides, shortened */
if($('#pick')){
const L={
 connect:['bring your site','3 min','l-repo','your real pages, on the canvas.',[['press new, then connect a github repo','keep the name or type your own, then press next.'],['choose what gitfri may open','the first time, github asks which repos gitfri can use. one is plenty.'],['open your repo','pick it from the list and press open this repo.'],['look around','every page is there, running. your live site stays as it is.']]],
 edit:['change something real','3 min','l-edit','a headline fixed, and the line of code that moved.',[['click the headline','a blue box means it’s selected.'],['type new words','then try the panel for font, size and colour.'],['open split','the page is on one side, its code on the other. your line is marked.'],['press ⌘Z if you regret it','no hard feelings.']]],
 live:['put it live','3 min','l-live','your change, on your real site.',[['press go live','it shows each page that would change.'],['press preview','click through a copy of exactly what would go live.'],['untick what isn’t ready','it waits for next time.'],['put it live','now visitors can see it. not a second before.']]],
 frame:['make a page to draw on','2 min','learn-frames','a frame in the right size.',[['press F','the panel lists iphone, ipad, desktop and more.'],['click a size','it lands next to your work. or drag to draw your own.'],['try a template','sign-in, dashboard, pricing. change everything.']]],
 draw:['design it, then turn it into code','3 min','l-draw','a drawing that became a page.',[['add text and shapes','T for text, R for a rectangle. things snap into place.'],['add a phone version','pick phone in the panel and adjust what looks cramped.'],['press turn into code','your agent writes it as a real page.']]],
 play:['play it','2 min','l-sizes','your pages, working on a phone.',[['press ▶ in the top bar','your screens open in the frame that fits.'],['click through it','links and buttons work once the page is code.'],['switch the frame','phone, tablet, laptop or a browser window.'],['send a view link','testers can comment without an account.']]],
 hook:['connect your agent','2 min','l-connect','claude, codex or gemini, able to see your canvas.',[['open settings, then agents','press ⌘, and pick the one you use.'],['follow its steps','claude’s desktop app takes one download. others take a line or an address to paste.'],['allow it','gitfri asks once. then you’re connected.']]],
 askit:['point and ask','2 min','l-takes','three versions of one card, and you drew none of them.',[['press M and drag a box','that’s the part you’re talking about.'],['say what you want','“three takes of this card” is plenty.'],['watch it work','your agent shows up on the canvas in its own colour.'],['keep the one you like','the others are put away. ⌘Z takes it all back.']]],
 term:['work in the mac app','2 min','terminal','your agent, next to the canvas.',[['open the terminal','press ⌃` in a project.'],['select something','the agent knows what’s selected.'],['type what should change','it happens on the canvas, not in a chat.']]],
 studio:['build from things you like','3 min','l-studio','that layout, those buttons, your colours.',[['open studio','it’s a tab at the top.'],['add pictures or pages you like','say what to take from each one.'],['connect them to a build','add a few words about what it is.'],['press build','your agent makes it on the canvas.']]]};
const P={site:['i have a website',['connect','edit','live']],new:['i’m starting from nothing',['frame','draw','play']],agent:['i want my agent to design',['hook','askit','term','studio']]};
const ICON={play:'<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48.24-94.78-64-40A8,8,0,0,0,100,88v80a8,8,0,0,0,12.24,6.78l64-40a8,8,0,0,0,0-13.56ZM116,153.57V102.43L156.91,128Z"/></svg>',read:'<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64ZM160,88h40a8,8,0,0,1,0,16H160a8,8,0,0,1,0-16Zm48,40a8,8,0,0,1-8,8H160a8,8,0,0,1,0-16h40A8,8,0,0,1,208,128Zm0,32a8,8,0,0,1-8,8H160a8,8,0,0,1,0-16h40A8,8,0,0,1,208,160Z"/></svg>',done:'<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>'};
const film=l=>l[2]&&l[2][0]!=='!';
let path='tour',at=0;const done=new Set();
function learn(){
  $('#pick').innerHTML=[['tour',['the whole thing, once']],...Object.entries(P)].map(([k,v])=>`<button data-p="${k}" aria-pressed="${k===path}">${v[0]}</button>`).join('');
  $('#follow').hidden=path!=='tour';$('#lessons').hidden=path==='tour';if(path==='tour'){$('#lesson video').pause();return}
  const ids=P[path][1];$('#les').innerHTML=`<p>${ids.length} lessons. ${ids.reduce((n,i)=>n+parseInt(L[i][1]),0)} minutes or so.</p>`+ids.map((i,n)=>`<button data-n="${n}" class="${n===at?'on':''} ${done.has(i)?'done':''}" ${n===at?'aria-current="true"':''}>${done.has(i)?ICON.done:film(L[i])?ICON.play:ICON.read}<span>${L[i][0]}<small>${film(L[i])?'watch and try':'read and try'}, ${L[i][1]}</small></span></button>`).join('');
  const l=L[ids[at]],A=$('#lesson'),V=$('video',A);const f=film(l),N=$('.nofilm',A);V.hidden=!f;N.hidden=f;N.style.backgroundImage=!f&&l[2]?`url(${l[2].slice(1)})`:'';if(f){V.poster=`/video/${l[2]}.jpg`;V.src=`/video/${l[2]}.mp4`}else V.pause();
  $('h2',A).textContent=l[0];$('.lt>p',A).textContent='you’ll end up with: '+l[3];$('.steps',A).innerHTML=l[4].map((x,i)=>`<li><span>${i+1}</span><div><b>${x[0]}</b><p>${x[1]}</p></div></li>`).join('');
  $('#next').textContent=at<ids.length-1?'done, next lesson':'done, that’s the path'}
$('#pick').onclick=e=>{const b=e.target.closest('button');if(b){path=b.dataset.p;at=0;learn()}};
$('#les').onclick=e=>{const b=e.target.closest('button');if(b&&P[path]){at=+b.dataset.n;learn()}};
$('#next').onclick=()=>{if(!P[path])return;const ids=P[path][1];done.add(ids[at]);if(at<ids.length-1)at++;learn();$('.school').scrollIntoView()};
$$('[data-path]').forEach(a=>a.addEventListener('click',()=>{path=a.dataset.path;at=0;learn();const z=a.closest('.zpane');if(z)z.scrollTop=0}));window.__lessons=p=>{path=p;at=0;learn()};learn()}

/* the closing ask box types what people really ask for */
{const W=['make the logo bigger. no, bigger','fix the typo nobody has fixed since march','make the button stop shouting','a phone version that isn’t squashed'];
 $$('.final').forEach(f=>{const t=$('.typed',f);t.textContent=W[0];if(calm)return;once(f,async()=>{for(let i=0;;i=(i+1)%W.length){for(let n=0;n<=W[i].length;n++){t.textContent=W[i].slice(0,n);await wait(70)}await wait(4200)}})})}
$$('[data-bill]').forEach(b=>b.onclick=()=>{$$('[data-bill]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-m]').forEach(e=>e.textContent=b.dataset.bill==='monthly'?e.dataset.m:e.dataset.y)});
}
