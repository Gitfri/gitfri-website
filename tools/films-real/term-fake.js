// Stands in for the Mac app: window.gitfriDesktop in the page, and the terminal panel (desktop/terminal.html) in an overlay.
if (location.host === 'term.local') {
  const cbs = { data: [], state: [], toast: [] };
  window.term = { input: () => {}, size: () => {}, height: () => {}, heightNow: async () => 300, box: () => {}, boxNow: async () => ({ w: 620, h: 380, right: 24, bottom: 24 }), dock: () => {}, hide: () => {}, folder: () => {}, pasteImage: async () => null, drop: async () => null, theme: () => {}, attach: async () => null, agent: async () => null,
    onData: f => cbs.data.push(f), onState: f => { cbs.state.push(f); f({ folder: '~/gitfri/moonbake', running: true, docked: false, name: 'moonbake', theme: 'system', dark: location.search === '?dark' }); }, onToast: f => cbs.toast.push(f) };
  window.__termWrite = d => cbs.data.forEach(f => f(d));
  window.__termState = s => cbs.state.forEach(f => f(s));
} else if (window.top === window) {
  let shown = [], info = null;
  window.gitfriDesktop = { platform: 'darwin', tabs: false, terminal: true,
    openTerminal: (i) => { info = i; window.__termInfo = i; window.__termOpen && window.__termOpen(i); shown.forEach(f => f(true)); },
    hideTerminal: () => { const f = document.getElementById('__term'); if (f) f.remove(); shown.forEach(f => f(false)); },
    terminalContext: (i) => { window.__termCtx = i; },
    onTerminal: (f) => { shown.push(f); return () => {}; }, onTerminalRequest: () => () => {} };
  window.__termOpen = (i) => {
    if (document.getElementById('__term')) return;
    const f = document.createElement('iframe'); f.id = '__term'; f.src = 'http://term.local/terminal.html' + (document.documentElement.classList.contains('dark') ? '?dark' : '');
    const W = 580, H = 420; let x = innerWidth - W - 28, y = innerHeight - H - 90;
    f.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${W}px;height:${H}px;border:0;border-radius:12px;z-index:2147483000;box-shadow:0 24px 60px -12px rgba(30,20,10,.35),0 2px 8px rgba(0,0,0,.08);background:transparent;opacity:0;transform:translateY(12px) scale(.98);transition:opacity .35s, transform .35s`;
    document.body.appendChild(f); requestAnimationFrame(() => requestAnimationFrame(() => { f.style.opacity = 1; f.style.transform = 'none'; }));
  };
}
