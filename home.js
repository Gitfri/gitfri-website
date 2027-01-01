{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=t=>new Promise(r=>setTimeout(r,calm?0:t));
const once=(el,fn,th=.4)=>{const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){o.disconnect();fn()}},{threshold:th});o.observe(el)};

/* merrowby's home page: one drawing, used in the demo, the comparison and the how-it-works page */
const BASE={text:'One calm plan for the whole team.',tc:'#111111',ts:68,bc:'#111111',br:20,pr:14,warm:false};
const WEEK=[['Mon 8','#e3a33b',['Pricing page copy','Noor','Website','#fbecd2'],['Call with Atlas','Jo','Sales','#e8defa'],['Plan the offsite','Lina','Team','#dff0e0']],['Tue 9','#2b6fd6',['Launch checklist','Everyone','Launch','#d5e5fb','on'],['Write the update','Noor','Launch','#d5e5fb']],['Wed 10','#c75b7a',['Onboarding emails','Jo','Website','#fbecd2'],['Fix invoice export','Lina','Product','#fadfe6'],['Test on a phone','Noor','Website','#fbecd2']],['Thu 11','#5a9a62',['Team review','Lina','Team','#dff0e0'],['Update the roadmap','Jo','Product','#fadfe6']],['Fri 12','#9a9a94',['Nothing planned','Keep it that way','Rest','#eeeeec']]];
/* its week, in a window of its own. everything inside follows the font size. `side`: with the workspace on the left */
const week=(days=5,at='',side)=>`<div class="mwk ${side?'sd':''}" ${at}>${side?`<div class="was"><div class="wdt"><i></i><i></i><i></i></div><span class="wsr">Search or ask</span><b>Home</b><small>Shared</small>${[['This week','#e3a33b',1],['Launch room','#2b6fd6'],['Who has room','#5a9a62'],['Meeting notes','#c75b7a']].map(([n,c,o])=>`<u class="${o?'on':''}" style="--t:${c}">${n}</u>`).join('')}<small>Helpers</small><u class="rd" style="--t:#8b6fd0">Monday sorter</u><u class="rd" style="--t:#5f95a8">Notes writer</u></div>`:''}<div class="wmn"><div class="wkh"><b>This week</b><s></s><i style="--c:#f3c9a5">N</i><i style="--c:#b9d3ee">J</i><i style="--c:#cfe3b4">L</i></div><div class="wkv"><u class="on">Board</u><u>Timeline</u><u>By person</u></div><div class="wkg">${WEEK.slice(0,days).map(([d,t,...c])=>`<div><small style="--t:${t}">${d}</small>${c.map(x=>`<p class="${x[4]||''}" style="--d:${x[3]}">${x[0]}<span>${x[1]}</span><em>${x[2]}</em></p>`).join('')}</div>`).join('')}</div></div></div>`;
const TPL=`<div class="pg" aria-hidden="true"><div class="bar"><b>Merrowby</b><span>Product</span><span>Teams</span><span>Helpers</span><span>Pricing</span><em>Try Merrowby</em></div><div class="hr"><h4 data-el="title"></h4><p>Merrowby turns scattered to-dos into one week everyone can see.</p><div class="bts"><span class="bt" data-el="button">Plan this week</span><span class="bt3">See a real week</span></div></div><div class="ph" data-el="photo">${week(5,'',1)}</div></div>`;
const mk=box=>{box.innerHTML=TPL;return s=>{const p=$('.pg',box),h=$('h4',box);for(const k of['tc','ts','bc','br','pr'])p.style.setProperty('--'+k,s[k]);p.classList.toggle('warm',s.warm);if(h.textContent!==s.text)h.textContent=s.text}};

document.documentElement.classList.add('js');


window.__page={mk,BASE,week};
const span=(c,t)=>{const e=document.createElement('span');if(c)e.className=c;e.textContent=t;return e};

/* film */
if($('#vid')){const V=$('#vid video'),C=[[0,'Open the real site','This is a real website, opened from its GitHub repo.'],[3,'Click anything','Click the headline. Now you can change its words, font or size.'],[8.4,'See the code behind it','Split view shows the exact line you’re changing.'],[13,'Add a new page','Need something new? It goes right next to the real pages.'],[20,'Ask Claude to build it','Claude builds the page while you watch.'],[31.4,'Go live','Happy? Go live. Until now, visitors saw nothing.']];
 const box=$('#chap'),cap=$('#cap');C.forEach(([t,l])=>{const b=document.createElement('button');b.append(span('','0:'+String(Math.floor(t)).padStart(2,'0')),l);b.onclick=async()=>{await load();if(V.readyState<1)await new Promise(r=>V.addEventListener('loadedmetadata',r,{once:true}));V.currentTime=t+.05;V.play()};box.append(b)});
 const upd=()=>{let k=0;C.forEach((c,i)=>{if(V.currentTime>=c[0])k=i});[...box.children].forEach((b,i)=>b.classList.toggle('on',i===k));cap.textContent=C[k][2]};
 V.ontimeupdate=upd;V.onplay=()=>{$('#playbig').hidden=true;cap.hidden=false;V.controls=false;upd()};V.onended=()=>$('#playbig').hidden=false;const load=async()=>{V.preload='auto';if(!V.src)V.src='/video/hero.mp4'};
 once($('#vid'),load,.01);$('#playbig').onclick=async()=>{await load();V.play()};V.onclick=()=>V.paused?V.play():V.pause();upd()}

/* follow one change */
/* how it works: one page on the left, and what each step does to it on the right */
if($('#follow')){const F=$('#follow'),S=$('#hwst'),[pc,pl]=$$('.pgc',F).map(mk),b=$$('[data-h]',F),W=$$('.hww>div',F),PL=$('#hwpl'),NEW='Your week, sorted by Monday.',ASK='Make the headline shorter and friendlier',on={...BASE,text:NEW,tc:'#2b6fd6',ts:56};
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
 const play=v=>{run=v;PL.setAttribute('aria-pressed',v);$('span',PL).textContent=v?'Pause':'Play';$('path',PL).setAttribute('d',v?'M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z':'M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z')};
 PL.onclick=()=>{play(!run);go(at)};b.forEach(x=>x.onclick=()=>{play(false);go(+x.dataset.h)});$$('[data-w]',F).forEach(x=>x.onclick=()=>{play(false);go(1,x.dataset.w)});$('#hwgo').onclick=()=>{play(false);go(4);live()};
 play(run);go(0)}

/* how it works: each film plays while it is in the middle of the screen, one at a time */
{const V=$$('[data-hf]');if(V.length){const own=new WeakSet(),seen=new Map();
 const play=v=>{V.forEach(o=>o!==v&&!o.paused&&o.pause());v.play().catch(()=>{})};
 V.forEach(v=>{const b=v.parentNode.querySelector('button'),bar=v.parentNode.querySelector('.hfb'),n=v.getAttribute('aria-label').split(':')[0];
  const flip=()=>{if(v.paused){own.delete(v);play(v)}else{own.add(v);v.pause()}},ic=$('path',b),tri=ic.getAttribute('d'),ui=()=>{ic.setAttribute('d',v.paused?tri:'M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z');const w=v.paused?(v.ended?'Play again':'Play'):'Pause';$('span',b).textContent=w;b.setAttribute('aria-label',w+' '+n)};
  b.onclick=v.onclick=flip;['play','pause','ended'].forEach(e=>v.addEventListener(e,ui));const tm=v.parentNode.querySelector('.vt b');v.addEventListener('timeupdate',()=>{if(!v.duration)return;bar.style.setProperty('--p',v.currentTime/v.duration);const t=Math.floor(v.currentTime);if(tm)tm.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')});ui()});
 if(!calm){const o=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.intersectionRatio));let best=null,top=.6;V.forEach(v=>{const r=seen.get(v)||0;if(r>=top&&!own.has(v)&&!v.ended&&(!best||r>top)){best=v;top=r}});V.forEach(v=>v!==best&&!v.paused&&(seen.get(v)||0)<.6&&v.pause());best&&best.paused&&play(best)},{threshold:[0,.3,.6,.8,1]});V.forEach(v=>o.observe(v))}
 const to=id=>document.getElementById('h-'+id)?.scrollIntoView({block:'start',behavior:calm?'auto':'smooth'});
 document.addEventListener('click',e=>{const a=e.target.closest('.hfi a');if(a){e.preventDefault();to(a.hash.slice(3))}});window.__lessons=to}}

/* the closing ask box types what people really ask for */
{const W=['Make the logo bigger. No, bigger','Fix the typo nobody has fixed since March','Make the button stop shouting','A phone version that isn’t squashed'];
 $$('.final').forEach(f=>{const t=$('.typed',f);t.textContent=W[0];if(calm)return;once(f,async()=>{for(let i=0;;i=(i+1)%W.length){for(let n=0;n<=W[i].length;n++){t.textContent=W[i].slice(0,n);await wait(70)}await wait(4200)}})})}
$$('[data-bill]').forEach(b=>b.onclick=()=>{$$('[data-bill]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-m]').forEach(e=>e.textContent=b.dataset.bill==='monthly'?e.dataset.m:e.dataset.y)});
}
