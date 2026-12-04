// Learn tutorial overlay: a title card, a step caption and keycaps, drawn into the editor page.
const OVERLAY = `if (window.top === window) document.addEventListener('DOMContentLoaded', () => {
  const css = document.createElement('style'); css.textContent = \`
  #__tut{position:fixed;left:24px;bottom:24px;width:330px;z-index:2147483640;pointer-events:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;
    background:rgba(28,28,30,.9);backdrop-filter:blur(24px) saturate(1.6);border-radius:18px;padding:16px 18px 17px;
    box-shadow:0 0 0 .5px rgba(255,255,255,.12),0 12px 40px rgba(0,0,0,.25);opacity:0;transform:translateY(12px);transition:opacity .4s,transform .4s cubic-bezier(.2,.9,.3,1.2)}
  #__tut.on{opacity:1;transform:none}
  #__tut .n{font-size:12px;font-weight:600;color:#5AB0FF;letter-spacing:.01em;margin-bottom:5px;display:flex;align-items:center;gap:8px}
  #__tut .n i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.14);overflow:hidden;position:relative}
  #__tut .n i b{position:absolute;inset:0 auto 0 0;background:#5AB0FF;border-radius:2px;transition:width .5s}
  #__tut .t{font-size:19px;font-weight:650;color:#fff;letter-spacing:-.01em;line-height:1.25}
  #__tut .d{font-size:14px;color:rgba(255,255,255,.72);line-height:1.45;margin-top:5px}
  #__keys{position:fixed;left:50%;top:70px;transform:translateX(-50%) scale(.9);z-index:2147483641;pointer-events:none;display:flex;gap:7px;opacity:0;transition:opacity .25s,transform .25s}
  #__keys.on{opacity:1;transform:translateX(-50%) scale(1)}
  #__keys span{min-width:46px;height:46px;padding:0 12px;border-radius:11px;background:#fff;color:#1d1d1f;font:600 21px -apple-system,BlinkMacSystemFont,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 3px 0 rgba(0,0,0,.12),0 10px 30px rgba(0,0,0,.18)}
  #__title{position:fixed;inset:0;z-index:2147483642;pointer-events:none;display:flex;align-items:center;justify-content:center;background:rgba(243,242,238,.82);backdrop-filter:blur(14px);opacity:0;transition:opacity .6s;font-family:-apple-system,BlinkMacSystemFont,system-ui,sans-serif}
  #__title.on{opacity:1}
  html.dark #__title{background:rgba(24,24,23,.84)} html.dark #__title h1{color:#f5f5f2} html.dark #__title p{color:#b8b4ac}
  html.dark #__tut{background:rgba(58,58,60,.9);box-shadow:0 0 0 .5px rgba(255,255,255,.18),0 12px 40px rgba(0,0,0,.5)}
  html.dark #__keys span{background:#3a3a3c;color:#fff;box-shadow:0 0 0 .5px rgba(255,255,255,.2),0 3px 0 rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.4)}
  #__title .c{text-align:center;transform:translateY(8px);transition:transform .8s cubic-bezier(.2,.9,.3,1)}
  #__title.on .c{transform:none}
  #__title .k{font-size:15px;font-weight:600;color:#006EFF;margin-bottom:12px;display:flex;align-items:center;gap:10px;justify-content:center}
  #__title .k img{width:28px;height:28px;border-radius:7px}
  #__title h1{font-size:52px;font-weight:700;letter-spacing:-.03em;color:#1d1d1f;margin:0}
  #__title p{font-size:19px;color:#55524c;margin:14px 0 0}\`;
  document.head.append(css);
  const cap = document.createElement('div'); cap.id = '__tut';
  const keys = document.createElement('div'); keys.id = '__keys';
  const title = document.createElement('div'); title.id = '__title';
  document.body.append(cap, keys, title);
  let kt;
  window.__step = (i, n, t, d) => {
    if (!t) { cap.classList.remove('on'); return; }
    const show = () => { cap.innerHTML = '<div class="n">Step ' + i + ' of ' + n + '<i><b style="width:' + ((i - 1) / n * 100) + '%"></b></i></div><div class="t"></div><div class="d"></div>';
      cap.querySelector('.t').textContent = t; cap.querySelector('.d').textContent = d || '';
      requestAnimationFrame(() => { cap.querySelector('b').style.width = (i / n * 100) + '%'; cap.classList.add('on'); }); };
    if (cap.classList.contains('on')) { cap.classList.remove('on'); setTimeout(show, 380); } else show();
  };
  window.__keys = (list, ms = 1300) => { keys.innerHTML = ''; for (const k of list) { const s = document.createElement('span'); s.textContent = k; keys.append(s); } keys.classList.add('on'); clearTimeout(kt); kt = setTimeout(() => keys.classList.remove('on'), ms); };
  window.__title = (kicker, h, p) => { if (!h) { title.classList.remove('on'); return; }
    title.innerHTML = '<div class="c"><div class="k"><img src="data:image/svg+xml;base64,PHN2ZyByb2xlPSJpbWciIGFyaWEtbGFiZWw9ImdpdGZyaSIgd2lkdGg9IjE1MCIgaGVpZ2h0PSIxNTAiIHZpZXdCb3g9IjAgMy4yMDUyNiAxNTAgMTUwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBjbGlwLXBhdGg9InVybCgjY2xpcDBfODZfOTQxKSI+CjxyZWN0IHk9IjMuMjA1MjYiIHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiByeD0iMzcuODc4OCIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzg2Xzk0MSkiLz4KPGcgZmlsdGVyPSJ1cmwoI2ZpbHRlcjBfZl84Nl85NDEpIj4KPGNpcmNsZSBjeD0iMzUuODAzIiBjeT0iLTE1LjE5NyIgcj0iOTIuODAzIiBmaWxsPSIjRDZGMEZGIi8+CjwvZz4KPHBhdGggZD0iTTY3LjI3ODYgMzEuMjM1NkwzMi4yMDQxIDEyNS4zODNIMjAuODY0M0w1NS45Mzg3IDMxLjIzNTZINjcuMjc4NloiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik02Ny4zMDY2IDEwMC4xNTNMMTE3LjAxNyA3OS40NTE1TDY3LjMwNjYgNTUuODQ4N1Y0NS41NjM3TDEyOS40MTIgNzYuNTUwNlY4My4xNDM1TDY3LjMwNjYgMTEwLjQzOFYxMDAuMTUzWiIgZmlsbD0id2hpdGUiLz4KPC9nPgo8ZGVmcz4KPGZpbHRlciBpZD0iZmlsdGVyMF9mXzg2Xzk0MSIgeD0iLTE1OC41MTUiIHk9Ii0yMDkuNTE1IiB3aWR0aD0iMzg4LjYzNyIgaGVpZ2h0PSIzODguNjM2IiBmaWx0ZXJVbml0cz0idXNlclNwYWNlT25Vc2UiIGNvbG9yLWludGVycG9sYXRpb24tZmlsdGVycz0ic1JHQiI+CjxmZUZsb29kIGZsb29kLW9wYWNpdHk9IjAiIHJlc3VsdD0iQmFja2dyb3VuZEltYWdlRml4Ii8+CjxmZUJsZW5kIG1vZGU9Im5vcm1hbCIgaW49IlNvdXJjZUdyYXBoaWMiIGluMj0iQmFja2dyb3VuZEltYWdlRml4IiByZXN1bHQ9InNoYXBlIi8+CjxmZUdhdXNzaWFuQmx1ciBzdGREZXZpYXRpb249IjUwLjc1NzYiIHJlc3VsdD0iZWZmZWN0MV9mb3JlZ3JvdW5kQmx1cl84Nl85NDEiLz4KPC9maWx0ZXI+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQwX2xpbmVhcl84Nl85NDEiIHgxPSIzMC45MzQ5IiB5MT0iMy4yMDUyNiIgeDI9IjExOS4wNjUiIHkyPSIxNTMuMjA1IiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CjxzdG9wIHN0b3AtY29sb3I9IiMwMDZFRkYiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjMDA2OEYyIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfODZfOTQxIj4KPHJlY3QgeT0iMy4yMDUyNiIgd2lkdGg9IjE1MCIgaGVpZ2h0PSIxNTAiIHJ4PSIzNy44Nzg4IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=">' + kicker + '</div><h1></h1><p></p></div>'; title.querySelector('h1').textContent = h; title.querySelector('p').textContent = p || ''; title.classList.add('on'); };
});`;
module.exports = { OVERLAY };
