{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=t=>new Promise(r=>setTimeout(r,calm?0:t));
const once=(el,fn,th=.4)=>{const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();fn()}},{threshold:th});o.observe(el)};

/* the bakery page: one drawing, used in the demo, the comparison and the how-it-works page */
const BASE={text:'A loaf every Saturday, kept for you.',tc:'#241610',ts:64,bc:'#241610',br:24,pr:20,warm:false};
const TPL='<div class="pg" aria-hidden="true"><div class="bar"><b>moonbake</b><span>Menu</span><span>Bread club</span><span>Visit us</span><em>Order ahead</em></div><div class="hr"><div><div class="eb">The bread club</div><h4 data-el="title"></h4><p>Pick a plan, choose your loaf the night before, and skip the queue. Ready by seven.</p><span class="bt" data-el="button">Join the club</span></div><img class="ph" data-el="photo" src="/img/home/mb-loaf.webp" alt="" draggable="false"></div><div class="lower"><img src="/img/home/mb-rye.webp" alt=""><img src="/img/home/mb-croissant.webp" alt=""><img src="/img/home/mb-hands.webp" alt=""></div></div>';
const mk=box=>{box.innerHTML=TPL;return s=>{const p=$('.pg',box),h=$('h4',box);for(const k of['tc','ts','bc','br','pr'])p.style.setProperty('--'+k,s[k]);p.classList.toggle('warm',s.warm);if(h.textContent!==s.text)h.textContent=s.text}};

document.documentElement.classList.add('js');


window.__page={mk,BASE};
const span=(c,t)=>{const e=document.createElement('span');if(c)e.className=c;e.textContent=t;return e};

/* drift */
if($('#drift')){const D=$('#drift'),[a,b]=$$('.pgc',D).map(mk),good={...BASE,bc:'#2d2894'};a(good);
 b({...BASE,text:'Weekly bread subscription',ts:58,bc:'#8d8178',br:2,pr:0});
 $('.b .pgc',D).insertAdjacentHTML('beforeend','<span class="pin" style="left:5%;top:14%">old headline</span><span class="pin" style="left:25%;top:60%">wrong button</span><span class="pin" style="right:8%;top:20%">square photo</span>');
 let touched=false;const go=one=>{D.classList.toggle('one',one);$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',(x.dataset.d==='1')===one));$('#da').textContent=one?'the design is the website':'the design';$('#db').textContent=one?'one page':'homepage_final_v7';$$('#say p').forEach((p,i)=>p.classList.toggle('off',(i===1)!==one))};
 $$('.seg button').forEach(x=>x.onclick=()=>{touched=true;go(x.dataset.d==='1')});
 once(D,async()=>{if(calm)return;await wait(3200);if(!touched)go(true)},.7)}

/* film */
if($('#vid')){const V=$('#vid video'),C=[[0,'open the real site','this is a real website, opened from its github repo.'],[3,'click anything','click the headline. now you can change its words, font or size.'],[8.4,'see the code behind it','split view shows the exact line you’re changing.'],[13,'add a new page','need something new? it goes right next to the real pages.'],[20,'ask claude to build it','claude builds the bread club page while you watch.'],[31.4,'go live','happy? go live. until now, visitors saw nothing.']];
 const box=$('#chap'),cap=$('#cap');C.forEach(([t,l])=>{const b=document.createElement('button');b.append(span('','0:'+String(Math.floor(t)).padStart(2,'0')),l);b.onclick=async()=>{await load();if(V.readyState<1)await new Promise(r=>V.addEventListener('loadedmetadata',r,{once:true}));V.currentTime=t+.05;V.play()};box.append(b)});
 const upd=()=>{let k=0;C.forEach((c,i)=>{if(V.currentTime>=c[0])k=i});[...box.children].forEach((b,i)=>b.classList.toggle('on',i===k));cap.textContent=C[k][2]};
 V.ontimeupdate=upd;V.onplay=()=>{$('#playbig').hidden=true;cap.hidden=false;V.controls=false;upd()};V.onended=()=>$('#playbig').hidden=false;const load=async()=>{V.preload='auto';if(!V.src)V.src='/video/hero.mp4'};
 once($('#vid'),load,.01);$('#playbig').onclick=async()=>{await load();V.play()};V.onclick=()=>V.paused?V.play():V.pause();upd()}

/* follow one change */
if($('#follow')){const F=$('#follow'),p=$$('.pgc',F).map(mk),c=$$('.c',F),ar=$$('.ar',F),b=$$('[data-f]',F),neu={...BASE,text:'Still warm. Every Saturday.',tc:'#f2502e',ts:74};
 const T=['all three match. nothing has happened yet.','only your canvas changed. your team sees it too, live. your site doesn’t know yet.','now github has a safe copy. gitfri also does this by itself after a quiet half hour. visitors still see the old headline.','that was the only step visitors can see. your host publishes it like any other update.'];
 const go=n=>{p.forEach((d,i)=>d(i<n?neu:BASE));c.forEach((x,i)=>x.classList.toggle('lit',i===n-1));ar.forEach((x,i)=>x.classList.toggle('lit',i<n-1));b.forEach(x=>{const f=+x.dataset.f;x.disabled=f?f!==n+1:!n;x.classList.toggle('main',f===n+1||(n===3&&!f));x.classList.toggle('soft',!x.classList.contains('main'))});$('#fsay').textContent=T[n]};b.forEach(x=>x.onclick=()=>go(+x.dataset.f));go(0)}

/* tutorials: steps come from the app's own guides, shortened */
if($('#pick')){
const L={
 connect:['bring your site','3 min','!/img/look/repo-canvas.webp','your real pages, on the canvas.',[['press new, then connect a github repo','keep the name or type your own, then press next.'],['choose what gitfri may open','the first time, github asks which repos gitfri can use. one is plenty.'],['open your repo','pick it from the list and press open this repo.'],['look around','every page is there, running. your live site stays as it is.']]],
 edit:['change something real','3 min','hero','a headline fixed, and the line of code that moved.',[['click the headline','a blue box means it’s selected.'],['type new words','then try the panel for font, size and colour.'],['open split','the page is on one side, its code on the other. your line is marked.'],['press ⌘Z if you regret it','no hard feelings.']]],
 live:['put it live','3 min','!/img/look/preview.webp','your change, on your real site.',[['press go live','it shows each page that would change.'],['press preview','click through a copy of exactly what would go live.'],['untick what isn’t ready','it waits for next time.'],['put it live','now visitors can see it. not a second before.']]],
 frame:['make a page to draw on','2 min','learn-frames','a frame in the right size.',[['press F','the panel lists iphone, ipad, desktop and more.'],['click a size','it lands next to your work. or drag to draw your own.'],['try a template','sign-in, dashboard, pricing. change everything.']]],
 draw:['design it, then turn it into code','3 min','design','a drawing that became a page.',[['add text and shapes','T for text, R for a rectangle. things snap into place.'],['add a phone version','pick phone in the panel and adjust what looks cramped.'],['press turn into code','your agent writes it as a real page.']]],
 play:['play it','2 min','prototype','your pages, working on a phone.',[['press ▶ in the top bar','your screens open in the frame that fits.'],['click through it','links and buttons work once the page is code.'],['switch the frame','phone, tablet, laptop or a browser window.'],['send a view link','testers can comment without an account.']]],
 hook:['connect your agent','2 min','!/img/look/agents-at-work.webp','claude, codex or gemini, able to see your canvas.',[['open settings, then agents','press ⌘, and pick the one you use.'],['follow its steps','claude’s desktop app takes one download. others take a line or an address to paste.'],['allow it','gitfri asks once. then you’re connected.']]],
 askit:['point and ask','2 min','agents','three plan cards you didn’t draw.',[['press M and drag a box','that’s the part you’re talking about.'],['say what you want','“three plans, the middle one stands out” is plenty.'],['watch it work','your agent shows up on the canvas in its own colour.'],['keep it or undo it','the agent log lists every change.']]],
 term:['work in the mac app','2 min','terminal','your agent, next to the canvas.',[['open the terminal','press ⌃` in a project.'],['select something','the agent knows what’s selected.'],['type what should change','it happens on the canvas, not in a chat.']]],
 studio:['build from things you like','3 min','studio','that layout, those buttons, your colours.',[['open studio','it’s a tab at the top.'],['add pictures or pages you like','say what to take from each one.'],['connect them to a build','add a few words about what it is.'],['press build','your agent makes it on the canvas.']]]};
const P={site:['i have a website',['connect','edit','live']],new:['i’m starting from nothing',['frame','draw','play']],agent:['i want my agent to design',['hook','askit','term','studio']]};
const ICON={play:'<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm48.24-94.78-64-40A8,8,0,0,0,100,88v80a8,8,0,0,0,12.24,6.78l64-40a8,8,0,0,0,0-13.56ZM116,153.57V102.43L156.91,128Z"/></svg>',read:'<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64ZM160,88h40a8,8,0,0,1,0,16H160a8,8,0,0,1,0-16Zm48,40a8,8,0,0,1-8,8H160a8,8,0,0,1,0-16h40A8,8,0,0,1,208,128Zm0,32a8,8,0,0,1-8,8H160a8,8,0,0,1,0-16h40A8,8,0,0,1,208,160Z"/></svg>',done:'<svg class="i" viewBox="0 0 256 256" aria-hidden="true"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>'};
const film=l=>l[2]&&l[2][0]!=='!';
let path='site',at=0;const done=new Set();
function learn(){
  $('#pick').innerHTML=Object.entries(P).map(([k,v])=>`<button data-p="${k}" aria-pressed="${k===path}">${v[0]}</button>`).join('');
  const ids=P[path][1];$('#les').innerHTML=`<p>${ids.length} lessons. ${ids.reduce((n,i)=>n+parseInt(L[i][1]),0)} minutes or so.</p>`+ids.map((i,n)=>`<button data-n="${n}" class="${n===at?'on':''} ${done.has(i)?'done':''}" ${n===at?'aria-current="true"':''}>${done.has(i)?ICON.done:film(L[i])?ICON.play:ICON.read}<span>${L[i][0]}<small>${film(L[i])?'watch and try':'read and try'}, ${L[i][1]}</small></span></button>`).join('');
  const l=L[ids[at]],A=$('#lesson'),V=$('video',A);const f=film(l),N=$('.nofilm',A);V.hidden=!f;N.hidden=f;N.style.backgroundImage=!f&&l[2]?`url(${l[2].slice(1)})`:'';if(f){V.poster=`/video/${l[2]}.jpg`;V.src=`/video/${l[2]}.mp4`}else V.pause();
  $('h2',A).textContent=l[0];$('.lt>p',A).textContent='you’ll end up with: '+l[3];$('.steps',A).innerHTML=l[4].map((x,i)=>`<li><span>${i+1}</span><div><b>${x[0]}</b><p>${x[1]}</p></div></li>`).join('');
  $('#next').textContent=at<ids.length-1?'done, next lesson':'done, that’s the path'}
$('#pick').onclick=e=>{const b=e.target.closest('button');if(b){path=b.dataset.p;at=0;learn()}};
$('#les').onclick=e=>{const b=e.target.closest('button');if(b){at=+b.dataset.n;learn()}};
$('#next').onclick=()=>{const ids=P[path][1];done.add(ids[at]);if(at<ids.length-1)at++;learn();$('.school').scrollIntoView()};
$$('[data-path]').forEach(a=>a.addEventListener('click',()=>{path=a.dataset.path;at=0;learn()}));learn()}

/* the closing ask box types what people really ask for */
{const W=['make the logo bigger. no, bigger','fix the typo nobody has fixed since march','make the button stop shouting','a phone version that isn’t squashed'];
 $$('.final').forEach(f=>{const t=$('.typed',f);t.textContent=W[0];if(calm)return;once(f,async()=>{for(let i=0;;i=(i+1)%W.length){for(let n=0;n<=W[i].length;n++){t.textContent=W[i].slice(0,n);await wait(70)}await wait(4200)}})})}
$$('[data-bill]').forEach(b=>b.onclick=()=>{$$('[data-bill]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-m]').forEach(e=>e.textContent=b.dataset.bill==='monthly'?e.dataset.m:e.dataset.y)});
}
