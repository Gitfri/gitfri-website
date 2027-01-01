/* merrowby: the made-up team planner's own website and its pictures.
   NODE_PATH=<playwright> node tools/home/merrowby.cjs   (writes /merrowby/index.html, /merrowby/window.css and the pictures in /img/home)
   Its window is the same one the demos draw: week() in home.js and the .mwk rules in home.css. */
const fs=require('fs'),path=require('path'),http=require('http'),R=path.resolve(__dirname,'../..'),rd=f=>fs.readFileSync(path.join(R,f),'utf8');
const js=rd('home.js'),a=js.indexOf('const WEEK='),b=js.indexOf('const TPL=');const week=new Function(js.slice(a,b)+';return week')();
fs.writeFileSync(path.join(R,'merrowby/window.css'),'/* generated from home.css by tools/home/merrowby.cjs */\n'+rd('home.css').split('\n').filter(l=>l.startsWith('.mwk')).join('\n')+'\n');
const row=(t,who,c,tag,bg,day)=>`<li><b>${t}</b><span><i style="--c:${c}">${who.slice(0,1)}</i>${who}</span><em style="--d:${bg}">${tag}</em><span>${day}</span></li>`;
const O='#f3c9a5',B='#b9d3ee',G='#cfe3b4',P='#e0c6e8';
const check=(t,who,done)=>`<li class="${done?'dn':''}"><u></u>${t}<span>${who}</span></li>`;
const side=(on,items)=>`<div class="sd2"><b>Merrowby</b>${items.map(x=>`<span class="${x===on?'on':''}">${x}</span>`).join('')}</div>`;
const launch=`<h3>Launch checklist</h3><p class="mt">4 of 6 done</p><ul class="ck">${check('Final copy','Noor',1)}${check('Press list','Jo',1)}${check('Pricing page','Lina',1)}${check('Test on a phone','Noor',1)}${check('Send the email','Jo')}${check('Cake','Everyone')}</ul>`;
const room=`<h3>Who has room</h3><p class="mt">This week</p><ul class="bars">${[['Noor',O,82,'#e3a33b'],['Jo',B,58,'#2b6fd6'],['Lina',G,40,'#5a9a62'],['Ada',P,66,'#8b6fd0']].map(([n,c,w,k])=>`<li><i style="--c:${c}">${n[0]}</i>${n}<s><u style="width:${w}%;background:${k}"></u></s></li>`).join('')}</ul>`;
const day=`<h3>Monday</h3><p class="mt">Three things, then lunch</p><ul class="ck">${check('Pricing page copy','9:30')}${check('Call with Atlas','11:00')}${check('Plan the offsite','14:00')}</ul>`;
const page=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>merrowby: one calm plan for the whole team</title>
<meta name="description" content="A made-up team planner. It exists so gitfri has a website to show things on.">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/merrowby/window.css"><link rel="stylesheet" href="/merrowby/merrowby.css">
</head>
<body>
<nav><b>Merrowby</b><a href="#week">Product</a><a href="#teams">Teams</a><a href="#helpers">Helpers</a><a href="#pricing">Pricing</a><s></s><a class="p" href="#pricing">Try Merrowby</a></nav>
<header><h1>One calm plan for the whole team.</h1><p>Merrowby turns scattered to-dos into one week everyone can see.</p><div class="bs"><a class="p" href="#pricing">Plan this week</a><a class="q" href="#week">See a real week</a></div></header>
<section class="paint sea" id="week" aria-label="An example week">${week(5,'',1)}</section>
<section class="one"><h2>Everything about the week, on one page.</h2>
<div class="doc"><div class="cov"></div><i class="ico"></i><h3>Autumn launch</h3><div class="tb"><u class="on">List</u><u>Board</u><u>Dates</u></div><ul class="tbl"><li class="h"><span>Task</span><span>Who</span><span>Area</span><span>Day</span></li>${row('Pricing page copy','Noor',O,'Website','#fbecd2','Mon 8')}${row('Call with Atlas','Jo',B,'Sales','#e8defa','Mon 8')}${row('Launch checklist','Lina',G,'Launch','#d5e5fb','Tue 9')}${row('Onboarding emails','Jo',B,'Website','#fbecd2','Wed 10')}${row('Team review','Lina',G,'Team','#dff0e0','Thu 11')}</ul></div>
<div class="three" id="teams"><div><h3>One week, one page</h3><p>Who is doing what, and when. No second tab, no status meeting.</p></div><div><h3>Plans that move together</h3><p>Push one thing to Thursday and everything waiting for it moves too.</p></div><div><h3>A quiet Friday</h3><p>On Wednesday you hear if the week is too full, while you can still fix it.</p></div></div></section>
<section class="two"><h2>It listens to the places you already talk.</h2><div class="wire" aria-hidden="true"><div class="src"><span>Inbox</span><span>Calendar</span><span>Team chat</span><span>Shared files</span></div><svg viewBox="0 0 300 300" preserveAspectRatio="none"><path d="M0 38C160 38 150 150 300 150M0 113C140 113 150 150 300 150M0 188C140 188 150 150 300 150M0 263C160 263 150 150 300 150"/></svg><div class="hub"><b>Your week</b><p></p><p></p><p></p><p></p></div></div></section>
<section class="four" id="helpers"><div class="hd"><h2>Small helpers do the chasing.</h2><a class="p" href="#pricing">Meet the helpers</a></div>
<div class="cards"><article class="paint night"><div class="win">${side('Launch room',['This week','Launch room','Who has room'])}<div>${launch}</div></div></article><article class="paint field"><div class="win">${side('Who has room',['This week','Launch room','Who has room'])}<div>${room}</div></div></article><article class="paint dawn"><div class="win">${side('This week',['This week','Launch room','Who has room'])}<div>${day}</div></div></article></div></section>
<section class="pr" id="pricing"><p><b>Just me</b>Free, for as long as you like.</p><p><b>Small team</b>€9 a person, each month.</p><p><b>Everyone</b>€14 a person, with single sign-on.</p></section>
<section class="end"><h2>Start with Monday.</h2><div class="bs"><a class="p" href="#pricing">Plan this week</a><a class="q" href="#week">See a real week</a></div></section>
<footer><b>Merrowby</b><p>Merrowby isn’t a real company. We made it up so <a href="https://www.gitfri.com">gitfri</a> has a website to show things on.</p></footer>
</body>
</html>
`;
fs.writeFileSync(path.join(R,'merrowby/index.html'),page);
(async()=>{const{chromium}=require('playwright');const T={css:'text/css',webp:'image/webp',html:'text/html',woff2:'font/woff2',svg:'image/svg+xml'};
const s=http.createServer((q,r)=>{let f=path.join(R,decodeURI(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[f.split('.').pop()]||'text/plain'});r.end(d)})}).listen(8655);
const br=await chromium.launch(),out='/tmp/merrowby';fs.mkdirSync(out,{recursive:true});
const shot=async(n,w,h,dpr,f)=>{const p=await br.newPage({viewport:{width:w,height:h},deviceScaleFactor:dpr});await p.goto('http://localhost:8655/merrowby/');if(f)await p.evaluate(f.fn,f.arg);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);await p.screenshot({path:`${out}/${n}.png`});await p.close()};
const solo={fn:([k,x])=>{document.body.innerHTML=`<div class="paint solo ${k}"><div class="win">${x}</div></div>`}};
await shot('show-home',1440,900,1);await shot('show-dawn',1440,900,1,{fn:()=>{document.body.classList.add('morning');document.querySelector('h1').textContent='Good morning. Here’s your week.'}});await shot('show-phone',390,845,2);
for(const[n,k,x]of[['mw-day','dawn',day],['mw-launch','night',launch],['mw-team','field',room],['mw-week','sea','<h3>This week</h3>'+`<ul class="wk2">${[['Pricing page copy','Mon','#fbecd2'],['Launch checklist','Tue','#d5e5fb'],['Onboarding emails','Wed','#fbecd2'],['Team review','Thu','#dff0e0'],['Nothing planned','Fri','#eeeeec']].map(([t,d,c])=>`<li>${t}<em style="--d:${c}">${d}</em></li>`).join('')}</ul>`]])await shot(n,600,600,1.5,{fn:solo.fn,arg:[k,x]});
await shot('page',1440,1000,1);const p=await br.newPage({viewport:{width:1440,height:1000}});await p.goto('http://localhost:8655/merrowby/');await p.waitForTimeout(400);await p.screenshot({path:out+'/full.png',fullPage:true});await p.setViewportSize({width:390,height:844});await p.screenshot({path:out+'/full-phone.png',fullPage:true});console.log('phone overflow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
await br.close();s.close();require('child_process').execFileSync('python3',['-c',`
from PIL import Image
for n,w in (('show-home',1100),('show-dawn',1100),('show-phone',640),('mw-day',900),('mw-launch',900),('mw-team',900),('mw-week',900)):
    i=Image.open('${out}/'+n+'.png').convert('RGB');i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).save('${R}/img/home/'+n+'.webp',quality=84,method=6)
`])})();
