/* look.js: the moving parts of the gitfri.com look.
   1. the globe: a wire globe with agents travelling along its lines. Any [data-globe] element gets one; the page heads,
      the pricing head and the closing cards get one by themselves. data-globe="dome" (default) or "planet".
   2. the light that follows the pointer over glass cards (--mx / --my in kit.css).
   It draws one still frame for people who prefer less motion, and stops while off screen. */
(function () {
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D = Math.PI / 180;
  var AGENTS = [
    { n: 'claude', c: '224,133,100', lat: 38, dir: 1, sp: 7, at: -52 },
    { n: 'codex', c: '236,236,232', lat: 62, dir: -1, sp: 9, at: 40 },
    { n: 'gemini', c: '122,166,255', lon: 34, dir: 1, sp: 6, at: 12 },
    { n: '', c: '224,133,100', lon: -46, dir: -1, sp: 8, at: 70 },
    { n: '', c: '122,166,255', lat: 22, dir: -1, sp: 8, at: 64 },
    { n: '', c: '236,236,232', lat: 48, dir: 1, sp: 5, at: 8 }
  ];
  // where the globe sits in its box: centre, half width, half height (the dome is a little flat, like a horizon)
  var PLACES = {
    dome: function (w, h) { var r = Math.max(w * .54, 520); return [w / 2, r * .62 + h * .09, r, r * .62]; },
    hero: function (w, h) { var r = Math.max(w * .58, 640); return [w / 2, r * .7 + h * .07, r, r * .7]; },
    side: function (w, h) { var r = w > 820 ? Math.min(w * .36, h * .74) : 300; return [w > 820 ? w * .81 : w * .92, h * .6, r, r]; },
    planet: function (w, h) { var r = Math.min(w, h) * .44; return [w / 2, h / 2, r, r]; }
  };

  function globe(box) {
    var kind = box.dataset.globe || 'dome', cv = document.createElement('canvas'), g = cv.getContext('2d');
    if (!g) return;
    cv.className = 'globe'; cv.setAttribute('aria-hidden', 'true');
    box.classList.add('has-globe'); box.insertBefore(cv, box.firstChild);
    var W = 0, H = 0, X = 0, Y = 0, R = 0, V = 0, k = 1, t0 = 0, on = false, raf = 0, last = 0;
    var tilt = (kind === 'planet' || kind === 'side' ? 20 : 7) * D, st = Math.sin(tilt), ct = Math.cos(tilt);
    // on phones and tablets a long title block (demos has its film list inside) keeps the globe near the top
    function tall() { return box.dataset.globe === 'side' && innerWidth < 900 ? Math.min(box.clientHeight, 640) : box.clientHeight; }
    function size() {
      W = box.clientWidth; H = tall(); k = Math.min(devicePixelRatio || 1, 2);
      cv.width = W * k; cv.height = H * k;
      var p = (PLACES[kind] || PLACES.dome)(W, H); X = p[0]; Y = p[1]; R = p[2]; V = p[3];
    }
    // a place on the globe: screen x, screen y, and how much it faces us (1 the middle, 0 the edge, below 0 behind)
    function put(lat, lon) {
      var a = lat * D, b = lon * D, c = Math.cos(a), x = c * Math.sin(b), y = Math.sin(a), z = c * Math.cos(b);
      return [X + x * R, Y - (y * ct - z * st) * V, y * st + z * ct];
    }
    function draw(t) {
      var spin = t * 1.6, i, j, p, q, b, B = [[], [], [], [], []];
      g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H);
      // the light along the edge, warm on one side and cool on the other
      var lit = g.createLinearGradient(X - R, 0, X + R, 0);
      lit.addColorStop(.08, 'rgb(224,120,84)'); lit.addColorStop(.42, 'rgb(236,214,200)'); lit.addColorStop(.6, 'rgb(214,220,240)'); lit.addColorStop(.94, 'rgb(96,140,255)');
      g.strokeStyle = lit;
      for (i = 0; i < 18; i++) { g.lineWidth = 170 * Math.pow(1 - i / 18, 1.8) + 2; g.globalAlpha = .012 + .0011 * i; rim(); }
      g.lineWidth = 1.6; g.globalAlpha = .55; rim();
      g.globalAlpha = 1;
      function rim() { g.beginPath(); g.ellipse(X, Y, R, V, 0, Math.PI, Math.PI * (V === R ? 3 : 2)); g.stroke(); }
      function seg(a, b) {
        var z = Math.min(a[2], b[2]); if (z < 0) return;
        if ((a[1] < -20 && b[1] < -20) || (a[1] > H + 20 && b[1] > H + 20)) return;
        B[Math.min(4, z * 7 | 0)].push(a[0], a[1], b[0], b[1]);
      }
      for (i = 0; i < 360; i += 10) for (p = null, j = -80; j <= 80; j += 5) { q = put(j, i + spin); if (p) seg(p, q); p = q; }
      for (j = -80; j <= 80; j += 10) for (p = null, i = 0; i <= 360; i += 5) { q = put(j, i + spin); if (p) seg(p, q); p = q; }
      g.lineWidth = 1.2;
      for (b = 0; b < 5; b++) {
        g.strokeStyle = 'rgba(222,212,196,' + [.42, .34, .28, .23, .19][b] + ')'; g.beginPath();
        for (i = 0; i < B[b].length; i += 4) { g.moveTo(B[b][i], B[b][i + 1]); g.lineTo(B[b][i + 2], B[b][i + 3]); }
        g.stroke();
      }
      AGENTS.forEach(function (a) {
        var span = a.lat !== undefined ? 150 : 110, u = ((a.at + a.dir * t * a.sp + 1e4 * span) % span) - span / 2, n = 22, prev = null, s, e, al;
        var at = function (v) { return a.lat !== undefined ? put(a.lat, v) : put(v + 36, a.lon + spin % 10); };
        var fade = Math.min(1, (span / 2 - Math.abs(u)) / 14); if (fade <= 0) return;
        for (s = n; s >= 0; s--) {
          e = at(u - a.dir * s * 1.25);
          if (prev && e[2] > 0) { al = Math.pow(1 - s / n, 1.7) * .95 * fade; g.strokeStyle = 'rgba(' + a.c + ',' + al + ')'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(e[0], e[1]); g.stroke(); }
          prev = e;
        }
        if (e[2] <= 0 || e[1] < -10 || e[1] > H + 10) return;
        var glow = g.createRadialGradient(e[0], e[1], 0, e[0], e[1], 22);
        glow.addColorStop(0, 'rgba(' + a.c + ',' + .55 * fade + ')'); glow.addColorStop(1, 'rgba(' + a.c + ',0)');
        g.fillStyle = glow; g.fillRect(e[0] - 22, e[1] - 22, 44, 44);
        g.fillStyle = 'rgba(' + a.c + ',' + fade + ')'; g.beginPath(); g.arc(e[0], e[1], 2.6, 0, 7); g.fill();
        if (!a.n || W < 700) return;
        g.font = '500 12px Inter, system-ui, sans-serif'; var tw = g.measureText(a.n).width, lx = e[0] + 12, ly = e[1] + 10;
        g.globalAlpha = fade; g.fillStyle = 'rgba(41,41,41,.86)'; g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 1;
        g.beginPath(); if (g.roundRect) g.roundRect(lx, ly, tw + 28, 24, 8); else g.rect(lx, ly, tw + 28, 24); g.fill(); g.stroke();
        g.fillStyle = 'rgb(' + a.c + ')'; g.beginPath(); g.arc(lx + 11, ly + 12, 3, 0, 7); g.fill();
        g.fillStyle = '#f2f2f2'; g.fillText(a.n, lx + 19, ly + 16.2); g.globalAlpha = 1;
      });
    }
    function tick(now) {
      raf = 0; if (!on) return;
      if (now - last > 30) { last = now; draw((now - t0) / 1000); }
      raf = requestAnimationFrame(tick);
    }
    function go(v) { on = v; if (v && !raf && !still) raf = requestAnimationFrame(tick); }
    size(); draw(0);
    if ('ResizeObserver' in window) new ResizeObserver(function () { if (W !== box.clientWidth || H !== tall()) { size(); draw(still ? 0 : (performance.now() - t0) / 1000); } }).observe(box);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { go(es[es.length - 1].isIntersecting); }).observe(box); else go(true);
    document.addEventListener('visibilitychange', function () { if (document.hidden) on = false; else if (cv.getBoundingClientRect().bottom > 0) go(true); });
  }

  function start() {
    // plain pages (help, mcp, support): a globe of their own behind the title
    [].forEach.call(document.querySelectorAll('main[data-planet]'), function (m) {
      var d = document.createElement('div'); d.className = 'page-globe'; d.dataset.globe = 'side'; d.setAttribute('aria-hidden', 'true'); m.prepend(d);
    });
    [].forEach.call(document.querySelectorAll('[data-globe],.cmp-hero,.pr-hero,.pr-end,.why-card'), function (el) {
      if (!el.dataset.globe) el.dataset.globe = el.classList.contains('cmp-hero') ? 'side' : 'dome';
      globe(el);
    });
    if (matchMedia('(hover:hover)').matches) document.addEventListener('pointermove', function (e) {
      var c = e.target.closest && e.target.closest('.tile,.card,.hcard,.pr-plan,.pr-seat,.glass'); if (!c) return;
      var r = c.getBoundingClientRect(), z = r.width / c.offsetWidth || 1;
      c.style.setProperty('--mx', (e.clientX - r.left) / z + 'px'); c.style.setProperty('--my', (e.clientY - r.top) / z + 'px');
    }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
