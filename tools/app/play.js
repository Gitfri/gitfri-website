/* the real editor, from the app's own play page (app.gitfri.com/play, app/play in canvas-code): no account, and nothing leaves the browser.
   phones, and a visit where the app can't be reached, get the small canvas in try.js */
(()=>{
const AT=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?'http://localhost:3100/play':'https://app.gitfri.com/play',FROM=new URL(AT).origin;
/* the frame lives beside the page, over the pane, and is never taken out again: what's drawn stays, and coming back is instant */
let f=null,host=null,box=null,cb={},ready=false,late=0,dead=false;
const say=m=>f&&f.contentWindow&&f.contentWindow.postMessage(m,FROM);
const look=()=>{const s=__set.get();return{theme:s.theme,look:s.look,grey:s.grey}};
const boot=(view,tpl)=>{
 host?.remove();ready=false;
 const q=new URLSearchParams({...look(),view});if(tpl)q.set('template',tpl);
 host=document.createElement('div');host.className='zpf';host.inert=true;
 f=document.createElement('iframe');f.src=AT+'?'+q;f.title='gitfri, the real editor';f.allow='clipboard-write; fullscreen';
  /* refused or broken: the frame has loaded, and nothing in it says a word */
 const me=f;f.onload=()=>setTimeout(()=>{if(f===me&&!ready){dead=true;cb.fail?.()}},6000);
 host.append(f);document.body.append(host);place()};
/* under 640 wide the app shows its phone view: an upright tablet gets the editor a little smaller instead */
const place=()=>{if(!host)return;const r=box?box.getBoundingClientRect():{left:240,top:100,width:Math.max(700,innerWidth-240),height:Math.max(400,innerHeight-100)};if(!r.width)return;
 host.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;const z=Math.min(1,r.width/680);f.style.cssText=z===1?'':`width:680px;height:${r.height/z}px;transform:scale(${z});transform-origin:0 0`};
const show=()=>{if(!box||!ready)return;clearTimeout(late);place();host.inert=false;host.classList.add('on');box.classList.add('on');f.focus()};
addEventListener('message',e=>{
 if(!f||e.source!==f.contentWindow||e.origin!==FROM||!e.data||!/^(ready|view)$/.test(e.data.gitfri))return;
 if(!ready){ready=true;if(owed()){owe(0);say({gitfri:'wipe'})}if(box)say({gitfri:'view',view:cb.view});show()}
 if(e.data.gitfri==='view'&&box&&e.data.view!==cb.view){cb.view=e.data.view;cb.moved(e.data.view)}});
addEventListener('gfset',()=>say({gitfri:'look',...look()}));
const fit=new ResizeObserver(()=>place());addEventListener('resize',()=>place());
window.__play=(b,view,other,moved)=>{
 box=b;cb={view,moved};if(dead&&!window.__tpl){dead=false;host?.remove();host=f=null;other();return()=>{box=null}}b.classList.add('live');b.innerHTML=__nudge('opening the canvas');fit.observe(b);
 if(window.__tpl||!f){const t=window.__tpl&&'landing';window.__tpl=0;boot(view,t)}else if(ready){say({gitfri:'view',view});show()}
 const off=()=>{fit.disconnect();clearTimeout(late);box=null;cb={};if(host){host.classList.remove('on');host.inert=true}};
 cb.fail=()=>{off();host?.remove();host=f=null;dead=false;b.classList.remove('live');other()};
 if(!ready)late=setTimeout(()=>cb.fail?.(),15000);
 return off};
window.__play.warm=()=>{if(!f)boot('canvas')};
/* cleared in settings while the canvas is closed: it's cleared the next time it opens */
const K='gf.play.wipe',owed=()=>{try{return localStorage.getItem(K)}catch{return null}},owe=on=>{try{on?localStorage.setItem(K,'1'):localStorage.setItem(K,'')}catch{}};
addEventListener('gfwipe',()=>{if(ready)say({gitfri:'wipe'});else owe(1)});
window.__play.go=view=>{cb.view=view;say({gitfri:'view',view})};
})();
