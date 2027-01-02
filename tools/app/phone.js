/* gitfri.com on a phone: look, ask, comment. drawing waits for a bigger screen, like the app itself. */
(()=>{
const I=window.__ic,i=n=>`<svg class="k" viewBox="0 0 256 256" aria-hidden="true"><path d="${I[n]}"/></svg>`,$=(s,r=document)=>r.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=t=>new Promise(r=>setTimeout(r,calm?Math.min(t,250):t)),APP='https://app.gitfri.com/login',SITE='https://www.gitfri.com';
const AG={claude:['Claude','/img/agents/claude-color.svg','#d97757'],codex:['Codex','/img/home/codex-color.svg','#8f8cff'],gemini:['Gemini','/img/agents/gemini-color.svg','#4f8df7']};
const ASK=[
 {q:'Make it feel like morning',k:/morn|warm|sun|orange|yellow|cos|colou?r/i,d:'Warming up the colours',s:'It feels like morning now.',o:{warm:1}},
 {q:'Write a friendlier headline',k:/head|title|word|write|text|copy|friend/i,d:'Trying a few headlines',s:'Shorter, and a bit kinder.',o:{text:'Your week, sorted by Monday.'}},
 {q:'Give it sharper corners',k:/sharp|square|corner|round|shape/i,d:'Straightening the corners',s:'Crisp all the way round.',o:{sharp:1}}];
const BASE={warm:0,sharp:0,text:'One calm plan for the whole team.'};
/* try it, over the whole screen: the page at its phone size, and one place under it that changes. first you ask, then you watch,
   then you keep it or undo it. that place is always as tall, so the page never moves and nothing sits on top of it */
function hero(root){let s={...BASE},prev=null,who='claude',busy=false;const on=()=>E.isConnected,logo=()=>`<img src="${AG[who][1]}" alt="">`;
 const E=document.createElement('div');E.className='zmo';E.innerHTML=`<header><a href="#home" aria-label="Close">${i('x')}</a><h1>Merrowby</h1></header><div class="zmpg"><div class="zmnav"><b>Merrowby</b><span>Try Merrowby</span></div><h3></h3><small>One week everyone can see.</small><em>Plan this week</em><div class="zmph">${window.__page.week(2)}</div></div>
<div class="zmbt"><form class="zmask" autocomplete="off"><div class="zmch"></div><div class="zmin"><button type="button" data-w></button><input placeholder="What should change?" aria-label="What should change?" maxlength="80" enterkeyhint="send"><button class="s" aria-label="Ask">${i('send')}</button></div></form><div class="zmsay" tabindex="-1" role="status"></div></div>`;
 root.append(E);const P=$('.zmpg',E),T=$('h3',E),F=$('form',E),say=$('.zmsay',E),inp=$('input',E);
 const draw=()=>{P.classList.toggle('warm',!!s.warm);P.classList.toggle('sharp',!!s.sharp);T.textContent=s.text};
 const ask=()=>{F.hidden=false;say.hidden=true;say.innerHTML='';$('.zmch',E).innerHTML=ASK.map((a,n)=>a.o.warm&&s.warm||a.o.sharp&&s.sharp?'':`<button type="button" data-n="${n}">${a.q}</button>`).join('');const b=$('[data-w]',E);b.innerHTML=logo();b.setAttribute('aria-label',`${AG[who][0]} answers. Change agent`)};
 const tell=(h,c='')=>{F.hidden=true;say.hidden=false;say.className='zmsay '+c;say.innerHTML=h;say.focus({preventScroll:true})};
 const work=m=>tell(`<i>${logo()}</i><span><b>${AG[who][0]} is on it</b><small>${m}</small></span>`,'w');
 const end=(ic,t,b)=>tell(`<p><i>${ic}</i><span>${t}</span></p><div>${b}</div>`);
 async function run(a){if(busy)return;busy=true;inp.value='';E.style.setProperty('--ag',AG[who][2]);P.classList.add('work');work('Looking at your page');await wait(1100);if(!on())return;
  const o=a&&{...a.o};if(o&&o.text===s.text)o.text='Less chasing. More doing.';const news=o&&Object.keys(o).some(k=>o[k]!==s[k]);
  if(news){work(a.d);await wait(1300);if(!on())return;prev=s;s={...s,...o};draw();P.classList.add('land');setTimeout(()=>P.classList.remove('land'),900)}
  busy=false;P.classList.remove('work');
  if(news)end(logo(),'Done. '+a.s,`<button data-u>Undo</button><button data-g class="g">${i('rocket')}Go live</button>`);
  else end(logo(),a?'It already looks like that.':'This demo knows three changes. The real one takes anything.','<button data-b>Try something else</button>')}
 E.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.n)run(ASK[d.n]);else if('w'in d){const k=Object.keys(AG);who=k[(k.indexOf(who)+1)%k.length];ask()}else if('u'in d){s=prev;draw();ask()}else if('g'in d)end(i('check'),'It’s live. Visitors see your version now.','<button data-b>Change something else</button>');else if('b'in d)ask()};
 F.onsubmit=e=>{e.preventDefault();const v=inp.value.trim();if(v){inp.blur();run(ASK.find(a=>a.k.test(v)))}};draw();ask()}
/* a link to yourself, for later */
function send(){if($('.zmsh'))return;const from=document.activeElement,d=document.createElement('div');d.className='zmsh';d.innerHTML=`<div role="dialog" aria-label="Open it on your computer"><b>Open it on your computer</b><p>Send yourself the link. It’ll be there when you sit down.</p>${navigator.share?`<button data-s>${i('up')}Share the link</button>`:''}<button data-l>${i('link')}<span>Copy the link</span></button><a href="mailto:?subject=${encodeURIComponent('Try gitfri on my computer')}&body=${encodeURIComponent('Open this at my desk: '+SITE)}">${i('mail')}Email it to myself</a><a href="${APP}">${i('user')}Use it in this browser</a><button data-x class="x">Not now</button></div>`;
 const no=()=>{d.remove();removeEventListener('keydown',k);from?.focus?.({preventScroll:true})},k=e=>e.key==='Escape'&&no();addEventListener('keydown',k);
 const cp=()=>{const t=$('[data-l] span',d);(navigator.clipboard?navigator.clipboard.writeText(SITE):Promise.reject()).then(()=>t.textContent='Copied').catch(()=>t.textContent=SITE.slice(8))};
 d.onclick=e=>{if(e.target===d||e.target.closest('[data-x]'))no();else if(e.target.closest('[data-l]'))cp();else if(e.target.closest('[data-s]'))navigator.share({title:'gitfri',url:SITE}).catch(x=>x.name!=='AbortError'&&cp())};document.body.append(d);$('button',d).focus()}
/* canvas and studio: show them, then hand over to a bigger screen */
function gate(root,k,open){const c=k==='canvas';root.innerHTML=`<div class="zmgt"><nav class="zseg" aria-label="Try it"><a href="#try-canvas" ${c?'aria-current="page"':''}>Canvas</a><a href="#try-studio" ${c?'':'aria-current="page"'}>Studio</a><a href="#try-board">Board</a></nav><h1>${c?'The canvas likes a bigger screen.':'Studio needs some elbow room.'}</h1><p>${c?'Drawing wants a mouse and a bit of space. Open gitfri on your computer and this is waiting for you.':'You wire up the things you like, then your agent builds from them. It’s happiest on a computer.'}</p><video muted playsinline loop ${calm?'':'autoplay'} poster="/app/th/${c?'draw':'studio'}.webp" src="/app/th/${c?'draw':'studio'}.mp4"></video><button class="zb w" data-send>${i('mail')}Send it to my computer</button><button class="zb" data-any>Have a poke around anyway</button></div>`;$('[data-any]',root).onclick=open}
document.addEventListener('click',e=>{if(e.target.closest('[data-send]'))send()});
window.__phone={hero,gate,send,is:()=>innerWidth<=700};
})();
