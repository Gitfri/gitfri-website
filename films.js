/* the film cards on how it works and demo films (.fcd): a film plays while it is in the middle of the screen, one at a time.
   the row under it holds the time and play. a step with a data-t (seconds) is a chapter: it lights up when the film gets there,
   and pressing it takes the film there. the look is in system.css, "the film card" */
(() => {
  const films = [...document.querySelectorAll('.fcv>video')]; if (!films.length) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, own = new WeakSet(), seen = new Map();
  const PLAY = 'M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z';
  const PAUSE = 'M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z';
  const play = v => { films.forEach(o => o !== v && !o.paused && o.pause()); v.play().catch(() => {}); };
  films.forEach(v => {
    const card = v.closest('.fcd'), b = card.querySelector('.fcr button'), time = card.querySelector('.fcr b'), name = v.getAttribute('aria-label').split(':')[0];
    const steps = [...card.querySelectorAll('.fcs [data-t]')]; let to = null;
    const face = () => { const w = v.paused ? (v.ended ? 'Play again' : 'Play') : 'Pause'; b.querySelector('path').setAttribute('d', v.paused ? PLAY : PAUSE); b.querySelector('span').textContent = w; b.setAttribute('aria-label', w + ' ' + name); };
    const flip = () => { if (v.paused) { own.delete(v); play(v); } else { own.add(v); v.pause(); } };
    const where = () => {
      const at = to ?? v.currentTime, t = Math.floor(at); time.textContent = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
      const now = steps.filter(s => +s.dataset.t <= at + .05).pop() || steps[0];
      steps.forEach(s => { s.classList.toggle('on', s === now); s === now ? s.setAttribute('aria-current', 'step') : s.removeAttribute('aria-current'); });
    };
    b.onclick = v.onclick = flip;
    ['play', 'pause', 'ended'].forEach(e => v.addEventListener(e, face));
    ['timeupdate', 'seeked'].forEach(e => v.addEventListener(e, () => { if (e === 'seeked') to = null; where(); }));
    /* a film that hasn't loaded yet jumps as soon as it knows how long it is */
    v.addEventListener('loadedmetadata', () => { if (to !== null) v.currentTime = to; });
    steps.forEach(s => s.onclick = () => { to = +s.dataset.t; own.delete(v); if (v.readyState) v.currentTime = to; play(v); where(); });
    face(); where();
  });
  if (calm || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => {
    es.forEach(e => seen.set(e.target, e.intersectionRatio)); let best = null, top = .6;
    films.forEach(v => { const r = seen.get(v) || 0; if (r >= top && !own.has(v) && !v.ended && (!best || r > top)) { best = v; top = r; } });
    films.forEach(v => v !== best && !v.paused && (seen.get(v) || 0) < .6 && v.pause());
    if (best && best.paused) play(best);
  }, { threshold: [0, .3, .6, .8, 1] });
  films.forEach(v => io.observe(v));
})();
