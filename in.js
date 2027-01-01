/* a page of this site shown inside the app-like home page: no header or footer of its own, the same theme, and links stay in there */
(()=>{const D=document.documentElement;let up;try{up=window.parent!==window&&parent.location.origin===location.origin&&parent.__site}catch{}if(!up)return;
D.classList.add('in');const paint=()=>{D.dataset.th=parent.document.documentElement.dataset.th||'dark'};paint();parent.addEventListener('gfset',paint);addEventListener('pagehide',()=>parent.removeEventListener('gfset',paint));
addEventListener('DOMContentLoaded',()=>up.ready(document.title));
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target||a.hasAttribute('download'))return;const u=new URL(a.href);if(u.origin!==location.origin){if(/^http/.test(u.protocol)){a.target='_blank';a.rel='noopener'}return}if(u.pathname===location.pathname&&u.hash)return;e.preventDefault();up.open(u.pathname+u.hash)},true);
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();up.search()}})})();
