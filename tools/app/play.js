/* the real editor, from the app's own play page (app.gitfri.com/play, app/play in canvas-code): no account, and nothing leaves the browser.
   phones, and a visit where the app can't be reached, get the small canvas in try.js */
(()=>{
const AT=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?'http://localhost:3100/play':'https://app.gitfri.com/play',FROM=new URL(AT).origin;
let f=null;
const say=m=>f&&f.contentWindow&&f.contentWindow.postMessage(m,FROM);
const look=()=>{const s=__set.get();return{theme:s.theme,look:s.look,grey:s.grey}};
window.__play=(box,view,other,moved)=>{
 const q=new URLSearchParams({...look(),view});
 if(window.__tpl){q.set('template','landing');window.__tpl=0}
 box.innerHTML='<p role="status">opening the canvas…</p>';
 const me=f=document.createElement('iframe');
 me.src=AT+'?'+q;me.title='gitfri, the real editor';me.allow='clipboard-write; fullscreen';
 const set=()=>say({gitfri:'look',...look()}),wipe=()=>say({gitfri:'wipe'});
 const heard=e=>{
  if(e.source!==me.contentWindow||e.origin!==FROM||!e.data||!/^(ready|view)$/.test(e.data.gitfri))return;
  if(!box.classList.contains('on')){clearTimeout(late);box.classList.add('on');me.focus();if(owed()){owe(0);wipe()}}
  if(e.data.gitfri==='view')moved(e.data.view)};
 const off=()=>{fit.disconnect();clearTimeout(late);removeEventListener('message',heard);removeEventListener('gfset',set);removeEventListener('gfwipe',wipe);if(f===me)f=null};
 const late=setTimeout(()=>{off();other()},15000);
 addEventListener('message',heard);addEventListener('gfset',set);addEventListener('gfwipe',wipe);
 box.append(me);
 /* under 640 wide the app shows its phone view: an upright tablet gets the editor a little smaller instead */
 const fit=new ResizeObserver(()=>{const w=box.clientWidth,z=Math.min(1,w/680);me.style.cssText=!w||z===1?'':`width:680px;height:${box.clientHeight/z}px;transform:scale(${z});transform-origin:0 0`});fit.observe(box);
 return off};
/* cleared in settings while the canvas is closed: it's cleared the next time it opens */
const K='gf.play.wipe',owed=()=>{try{return localStorage.getItem(K)}catch{return null}},owe=on=>{try{on?localStorage.setItem(K,'1'):localStorage.setItem(K,'')}catch{}};
addEventListener('gfwipe',()=>{if(!f)owe(1)});
window.__play.go=view=>say({gitfri:'view',view});
})();
