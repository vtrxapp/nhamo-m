/* ==========================================================================
   Ngadya Reigns Group: ambient scroll background
   --------------------------------------------------------------------------
   One fixed canvas sits behind the page. Each section names a scene with
   data-scene="threads|coursing|rings|peaks|aurora". As a section reaches
   the middle of the screen, the canvas cross-fades to its scene and the
   page colour eases to that section's own background colour. Scroll
   position also drives each scene, so the artwork keeps moving as you read.
   Turned off for visitors who prefer reduced motion, and paused when the
   tab is hidden. Without it, every section keeps its solid background.
   ========================================================================== */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement, body = doc.body;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var sections = Array.prototype.slice.call(doc.querySelectorAll('[data-scene]'));
  if (!sections.length || !doc.createElement('canvas').getContext) return;

  /* Record each section's own colour and tone, then let the canvas show through */
  function lum(rgb) {
    var m = rgb.match(/\d+(\.\d+)?/g); if (!m) return 1;
    return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
  }
  sections.forEach(function (s) {
    var bg = getComputedStyle(s).backgroundColor;
    if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = 'rgb(8, 22, 36)';
    s._bg = bg; s._tone = lum(bg) < 0.5 ? 'dark' : 'light';
  });
  body.style.backgroundColor = sections[0]._bg;
  root.classList.add('ambient');

  var cv = doc.createElement('canvas');
  cv.className = 'ambient-canvas'; cv.setAttribute('aria-hidden', 'true');
  body.insertBefore(cv, body.firstChild);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, small = false;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.75);

  /* Deterministic random numbers, so the artwork is the same on every visit */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  var GOLD = [212, 175, 94], GOLD_HI = [236, 208, 140], BRONZE = [126, 97, 41];
  function col(tone, a, hi) { var c = tone === 'dark' ? (hi ? GOLD_HI : GOLD) : BRONZE; return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  var threads = [], sparks = [], fade = {};
  function build() {
    // 100vh is the tallest the screen gets on a phone, so the artwork does not
    // jump or redraw when the address bar slides in and out
    cv.style.height = '100vh';
    var w = window.innerWidth, h = Math.max(window.innerHeight, cv.offsetHeight);
    if (w === W && h === H) { cv.style.height = H + 'px'; return; }
    W = w; H = h; small = W < 760;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var r = rng(91), n = small ? 22 : 40;
    threads = [];
    for (var i = 0; i < n; i++) {
      // `off` is the line's fixed place across the ribbon, so lines stay in order
      var off = i / (n - 1) - 0.5 + (r() - 0.5) * 0.5 / n;
      threads.push({ off: off, a: (i % 6 === 2 ? 0.5 : 0.07 + r() * 0.17) * (small ? 0.62 : 1), w: i % 6 === 2 ? 1.1 : 0.6 + r() * 0.4, d: r() * 0.7 });
    }
    sparks = [];
    for (var k = 0; k < (small ? 4 : 7); k++) sparks.push({ th: (2 + k * 6) % n, t: r(), v: 0.05 + r() * 0.05 });
    // Gradients that fade artwork out on the left, where the text sits
    ['dark', 'light'].forEach(function (tone) {
      var g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, col(tone, 0)); g.addColorStop(small ? 0.2 : 0.38, col(tone, 0.08));
      g.addColorStop(0.7, col(tone, 1)); g.addColorStop(1, col(tone, 0.7));
      fade[tone] = g;
      threads.forEach(function (th) {
        var tg = ctx.createLinearGradient(0, 0, W, 0);
        tg.addColorStop(0, col(tone, 0)); tg.addColorStop(0.45, col(tone, th.a));
        tg.addColorStop(0.72, col(tone, Math.min(0.9, th.a * 1.6), true)); tg.addColorStop(1, col(tone, th.a * 0.5));
        th[tone] = tg;
      });
    });
  }

  /* ---------------------------------------------------------------- scenes
     Each scene draws at the current globalAlpha.
     t: seconds, p: progress through the active section (0 to 1), y: scrollY */
  /* The ribbon: a wide band of lines that flows from the lower left to the
     upper right. It narrows a little in the middle but never gathers to a
     point, and neighbouring lines share almost the same wave, so they drift
     together like silk. u runs from 0 (left edge) to 1 (right edge). */
  function ribbonY(off, u, p) {
    var rise = u * u * (3 - 2 * u), edge = 2 * u - 1;
    var centre = small ? 0.92 - rise * 0.62 : 0.80 - rise * 0.42;
    var band = (small ? 0.40 : 0.46) + 0.26 * edge * edge + p * 0.14;
    var wave = Math.sin(u * 4.2 + flow * 0.32 + off * 1.9) * 0.050 + Math.sin(u * 7.4 - flow * 0.21 + off * 3.1) * 0.018;
    var twist = 1 + Math.sin(u * 3.4 + flow * 0.17) * 0.22;
    return H * (centre - p * 0.10 + off * band * twist + wave * (1 + push * 0.9)) + my * 14 * u;
  }
  var SCENES = {
    threads: function (t, p, y, tone) {
      var steps = small ? 52 : 64, X0 = -20, span = W + 40, i, j, u;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (i = 0; i < threads.length; i++) {
        var th = threads[i];
        // Each line draws itself in from the left when the page opens
        var k = Math.min(1, Math.max(0, (t - th.d) / 2.6)), upto = 1 - Math.pow(1 - k, 3);
        if (upto <= 0) continue;
        ctx.strokeStyle = th[tone]; ctx.lineWidth = th.w;
        ctx.beginPath();
        for (j = 0; j <= steps; j++) { u = upto * j / steps; if (j) ctx.lineTo(X0 + span * u, ribbonY(th.off, u, p)); else ctx.moveTo(X0, ribbonY(th.off, 0, p)); }
        ctx.stroke();
      }
      // Points of light that travel the brighter lines, each with a fading tail
      var a0 = ctx.globalAlpha, show = Math.min(1, Math.max(0, (t - 2.2) / 1.5));
      if (!show) return;
      for (i = 0; i < sparks.length; i++) {
        var s = sparks[i]; s.t += s.v * dt * (1 + push); if (s.t > 1.15) { s.t = 0; s.th = (s.th + 6) % threads.length; }
        var line = threads[s.th], glow = show * Math.sin(Math.min(1, s.t) * Math.PI), px = 0, py = 0;
        for (j = 0; j <= 12; j++) {
          u = s.t - 0.13 * (1 - j / 12); if (u < 0) continue;
          var x = X0 + span * u, yy = ribbonY(line.off, u, p);
          if (px || py) { ctx.strokeStyle = col(tone, 0.8 * glow * j / 12, true); ctx.lineWidth = 0.6 + j / 12; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, yy); ctx.stroke(); }
          px = x; py = yy;
        }
        ctx.fillStyle = col(tone, 0.95 * glow, true); ctx.beginPath(); ctx.arc(px, py, 1.7, 0, 6.283); ctx.fill();
        ctx.fillStyle = col(tone, 0.12 * glow, true); ctx.beginPath(); ctx.arc(px, py, 8, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = a0;
    },
    coursing: function (t, p, y, tone) {
      // Chevron courses after the dry-stone walls of Great Zimbabwe
      var rows = small ? 4 : 6, per = small ? 34 : 46;
      ctx.strokeStyle = fade[tone]; ctx.lineJoin = 'miter';
      for (var i = 0; i < rows; i++) {
        var by = H * (0.12 + i * (0.8 / (rows - 1))) + Math.sin(t * 0.25 + i) * 6;
        var amp = (i % 2 ? 7 : 11) + Math.sin(t * 0.4 + i * 1.7) * 2.5;
        var shift = ((t * 9 + y * 0.12) * (i % 2 ? 1 : -1)) % per;
        ctx.globalAlpha = gA * (i % 3 === 1 ? (tone === 'dark' ? 0.55 : 0.32) : (tone === 'dark' ? 0.22 : 0.14));
        ctx.lineWidth = i % 3 === 1 ? 1.2 : 1;
        ctx.beginPath();
        var up = true;
        for (var x = -per * 2 + shift; x <= W + per; x += per / 2) { var yy = by + (up ? -amp : amp); if (x === -per * 2 + shift) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); up = !up; }
        ctx.stroke();
        ctx.globalAlpha = gA * (tone === 'dark' ? 0.09 : 0.06);
        ctx.beginPath(); ctx.moveTo(0, by + 26); ctx.lineTo(W, by + 26); ctx.moveTo(0, by - 26); ctx.lineTo(W, by - 26); ctx.stroke();
      }
      ctx.globalAlpha = gA;
    },
    rings: function (t, p, y, tone) {
      var cx = small ? W * 0.85 : W * 0.8, cy = H * (0.62 - p * 0.18), grow = 1 + p * 0.35;
      ctx.strokeStyle = fade[tone];
      for (var i = 1; i <= 13; i++) {
        var r = (34 + i * (small ? 30 : 52)) * grow;
        ctx.globalAlpha = gA * (i === 4 ? (tone === 'dark' ? 0.9 : 0.5) : Math.max(0.05, (tone === 'dark' ? 0.34 : 0.2) - i * 0.016));
        ctx.lineWidth = i === 4 ? 1.4 : 1;
        if (i % 3 === 0) { ctx.setLineDash([2, 7]); ctx.lineDashOffset = t * 6 * (i % 2 ? 1 : -1); } else ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.283); ctx.stroke();
      }
      ctx.setLineDash([]);
      // a single point travelling the highlighted ring
      var a = t * 0.18 + y * 0.0015, r4 = (34 + 4 * (small ? 30 : 52)) * grow;
      ctx.globalAlpha = gA; ctx.fillStyle = col(tone, 0.9, true);
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r4, cy + Math.sin(a) * r4, 2.4, 0, 6.283); ctx.fill();
    },
    peaks: function (t, p, y, tone) {
      // Nested crown outlines rising from the bottom of the screen
      var cx = small ? W * 0.7 : W * 0.76, base = H * (1.04 - p * 0.22), breathe = 1 + Math.sin(t * 0.35) * 0.015;
      ctx.strokeStyle = fade[tone];
      for (var j = 0; j < 12; j++) {
        var s = (1 + j * 0.34) * breathe * (small ? 0.7 : 1), w = 92 * s, h = 124 * s;
        ctx.globalAlpha = gA * (j === 0 ? (tone === 'dark' ? 1 : 0.6) : Math.max(0.05, (tone === 'dark' ? 0.5 : 0.28) - j * 0.035));
        ctx.lineWidth = j === 0 ? 1.6 : 1;
        ctx.beginPath();
        ctx.moveTo(cx - w, base); ctx.lineTo(cx - w, base - h * 0.62); ctx.lineTo(cx - w * 0.4, base - h * 0.3);
        ctx.lineTo(cx, base - h); ctx.lineTo(cx + w * 0.4, base - h * 0.3); ctx.lineTo(cx + w, base - h * 0.62); ctx.lineTo(cx + w, base);
        ctx.stroke();
      }
      ctx.globalAlpha = gA;
    },
    aurora: function (t, p, y, tone) {
      // Soft streaks of gold light that drift with time and scroll
      ctx.save(); ctx.globalCompositeOperation = tone === 'dark' ? 'lighter' : 'source-over';
      for (var i = 0; i < 3; i++) {
        var ph = t * (0.08 + i * 0.03) + i * 2.1 + y * 0.0009;
        var y0 = H * (0.15 + i * 0.3) + Math.sin(ph) * H * 0.12, y1 = H * (0.75 - i * 0.22) + Math.cos(ph * 1.3) * H * 0.14;
        var path = function () { ctx.beginPath(); ctx.moveTo(W * 0.15, y0); ctx.bezierCurveTo(W * 0.45, y0 - H * 0.35, W * 0.7, y1 + H * 0.3, W * 1.1, y1); };
        ctx.strokeStyle = fade[tone];
        ctx.globalAlpha = gA * (tone === 'dark' ? 0.05 : 0.04); ctx.lineWidth = small ? 60 : 130; path(); ctx.stroke();
        ctx.globalAlpha = gA * (tone === 'dark' ? 0.08 : 0.05); ctx.lineWidth = small ? 18 : 36; path(); ctx.stroke();
        ctx.globalAlpha = gA * (tone === 'dark' ? 0.55 : 0.3); ctx.lineWidth = 1; path(); ctx.stroke();
      }
      ctx.restore();
    },
    none: function () {}
  };

  /* ------------------------------------------------------- scene switching
     Every scene on screen is a layer with its own weight. Each frame, the
     active scene's weight rises toward 1 and every other weight falls toward
     0 at the same rate, so a change of direction or a jump to a third scene
     continues smoothly from whatever blend is showing. */
  var FADE = 1400;
  var layers = [], curKey = null, curEl = null, last = 0;
  var gA = 1, mx = 0, my = 0, tmx = 0, tmy = 0, progress = 0, t0 = 0;
  // flow: the ribbon's own clock. push: 0 to 1, rises while the visitor scrolls
  var flow = 0, push = 0, dt = 0, lastScroll = window.scrollY;
  function ease(w) { return w * w * (3 - 2 * w); }
  function activeSection() {
    var mid = H * 0.5;
    for (var i = 0; i < sections.length; i++) {
      var r = sections[i].getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) return { el: sections[i], p: Math.min(1, Math.max(0, (mid - r.top) / r.height)) };
    }
    return null;
  }
  function update(instant) {
    var a = activeSection();
    if (!a) return;
    progress = a.p;
    if (a.el === curEl) return;
    curEl = a.el;
    body.style.backgroundColor = a.el._bg;
    var name = a.el.getAttribute('data-scene'), key = name + '|' + a.el._tone;
    curKey = key;
    var found = layers.some(function (l) { return l.key === key; });
    if (!found) layers.push({ key: key, name: name, tone: a.el._tone, w: 0 });
    if (instant) layers.forEach(function (l) { l.w = l.key === key ? 1 : 0; });
  }

  var running = true;
  function frame(now) {
    requestAnimationFrame(frame);
    if (!running || doc.hidden) { last = now; return; }
    if (!t0) t0 = now;
    dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    var step = last ? Math.min(1, (now - last) / FADE) : 0; last = now;
    update(false);
    mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
    var t = (now - t0) / 1000, y = window.scrollY;
    push += (Math.min(1, Math.abs(y - lastScroll) / 60) - push) * 0.05; lastScroll = y;
    flow += dt * (1 + push * 2.5);
    ctx.clearRect(0, 0, W, H);
    layers = layers.filter(function (l) {
      l.w = l.key === curKey ? Math.min(1, l.w + step) : Math.max(0, l.w - step);
      return l.w > 0 || l.key === curKey;
    });
    layers.forEach(function (l) {
      if (!l.w) return;
      gA = ease(l.w); ctx.globalAlpha = gA;
      (SCENES[l.name] || SCENES.none)(t, progress, y, l.tone);
    });
    ctx.globalAlpha = 1;
  }

  build();
  window.addEventListener('resize', build);
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var stop = function () {
    running = false; cv.remove(); root.classList.remove('ambient'); body.style.backgroundColor = '';
  };
  if (rm) { if (rm.addEventListener) rm.addEventListener('change', function (e) { if (e.matches) stop(); }); else if (rm.addListener) rm.addListener(function (e) { if (e.matches) stop(); }); }
  window.addEventListener('pointermove', function (e) { tmx = e.clientX / W - 0.5; tmy = e.clientY / H - 0.5; }, { passive: true });
  // Wait for the opening logo animation, if it is playing, before drawing.
  function start() { update(true); requestAnimationFrame(frame); }
  if (root.classList.contains('intro')) doc.addEventListener('nr:intro-done', start, { once: true });
  else start();
})();
