/* ==========================================================================
   Ngadya Reigns Investments: ambient scroll background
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
    W = window.innerWidth; H = window.innerHeight; small = W < 760;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var r = rng(91), n = small ? 30 : 54;
    threads = [];
    for (var i = 0; i < n; i++) {
      threads.push({ sy: -H * 0.25 + (i / (n - 1)) * H * 1.5, ey: H * 0.05 + r() * H * 0.95, off: r() - 0.5, a: 0.06 + Math.pow(r(), 2) * 0.42, w: 0.5 + r() * 0.9, ph: r() * 6.283, sp: 0.15 + r() * 0.35 });
    }
    sparks = [];
    for (var k = 0; k < (small ? 6 : 12); k++) sparks.push({ th: Math.floor(r() * n), t: r(), v: 0.0006 + r() * 0.0011 });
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
  function focal(p) { return small ? { x: W * 0.74, y: H * 0.24 } : { x: W * 0.7 + mx * 16, y: H * (0.4 - p * 0.12) + my * 12 }; }
  var SCENES = {
    threads: function (t, p, y, tone) {
      var F = focal(p), spread = 0.035 + p * 0.22;
      ctx.lineCap = 'round';
      for (var i = 0; i < threads.length; i++) {
        var th = threads[i], wob = Math.sin(t * th.sp + th.ph) * H * 0.018, fy = F.y + th.off * H * spread;
        ctx.strokeStyle = th[tone]; ctx.lineWidth = th.w;
        ctx.beginPath(); ctx.moveTo(-40, th.sy + wob);
        ctx.bezierCurveTo(F.x * 0.42, th.sy + wob * 0.5, F.x * 0.72, fy + th.off * H * 0.09, F.x, fy);
        ctx.bezierCurveTo(F.x + (W - F.x) * 0.28, fy - th.off * H * 0.09, F.x + (W - F.x) * 0.62, th.ey - wob, W + 40, th.ey - wob);
        ctx.stroke();
      }
      var R = Math.max(W, H) * 0.17, rg = ctx.createRadialGradient(F.x, F.y, 0, F.x, F.y, R);
      rg.addColorStop(0, col(tone, tone === 'dark' ? 0.2 : 0.1, true)); rg.addColorStop(1, col(tone, 0, true));
      ctx.fillStyle = rg; ctx.fillRect(F.x - R, F.y - R, R * 2, R * 2);
      for (var k = 0; k < sparks.length; k++) {
        var s = sparks[k]; s.t += s.v; if (s.t > 1) { s.t = 0; s.th = (s.th + 7) % threads.length; }
        var q = threadPoint(threads[s.th], s.t, t, F, spread), al = Math.sin(s.t * Math.PI);
        ctx.fillStyle = col(tone, 0.85 * al, true); ctx.beginPath(); ctx.arc(q[0], q[1], 1.5, 0, 6.283); ctx.fill();
        ctx.fillStyle = col(tone, 0.1 * al, true); ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, 6.283); ctx.fill();
      }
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
  function threadPoint(th, u, t, F, spread) {
    var wob = Math.sin(t * th.sp + th.ph) * H * 0.018, fy = F.y + th.off * H * spread, p0, p1, p2, p3, v;
    if (u < 0.6) { v = u / 0.6; p0 = [-40, th.sy + wob]; p1 = [F.x * 0.42, th.sy + wob * 0.5]; p2 = [F.x * 0.72, fy + th.off * H * 0.09]; p3 = [F.x, fy]; }
    else { v = (u - 0.6) / 0.4; p0 = [F.x, fy]; p1 = [F.x + (W - F.x) * 0.28, fy - th.off * H * 0.09]; p2 = [F.x + (W - F.x) * 0.62, th.ey - wob]; p3 = [W + 40, th.ey - wob]; }
    var a = 1 - v;
    return [a * a * a * p0[0] + 3 * a * a * v * p1[0] + 3 * a * v * v * p2[0] + v * v * v * p3[0], a * a * a * p0[1] + 3 * a * a * v * p1[1] + 3 * a * v * v * p2[1] + v * v * v * p3[1]];
  }

  /* ------------------------------------------------------- scene switching */
  var FADE = 1400;
  function blend(now) { var k = Math.min(1, Math.max(0, (now - cur.start) / FADE)); return k * k * (3 - 2 * k); }
  var cur = null, prev = null, gA = 1, mx = 0, my = 0, tmx = 0, tmy = 0, progress = 0, t0 = performance.now();
  function activeSection() {
    var mid = H * 0.5;
    for (var i = 0; i < sections.length; i++) {
      var r = sections[i].getBoundingClientRect();
      if (r.top <= mid && r.bottom > mid) return { el: sections[i], p: Math.min(1, Math.max(0, (mid - r.top) / r.height)) };
    }
    return null;
  }
  function update(now) {
    var a = activeSection();
    if (a) {
      progress = a.p;
      if (!cur || cur.el !== a.el) {
        var name = a.el.getAttribute('data-scene');
        if (!cur || name !== cur.name || a.el._tone !== cur.tone) {
          var next = { el: a.el, name: name, tone: a.el._tone, start: now };
          var kk = cur ? blend(now) : 1;
          if (prev && kk < 1) {
            // Mid-fade: continue from what is on screen instead of jumping.
            // smoothstep is symmetric, so reversing at raw time r resumes at 1 - r
            if (prev.name === name && prev.tone === next.tone) { var r = Math.min(1, (now - cur.start) / FADE); next.start = now - (1 - r) * FADE; prev = cur; }
            else { prev = kk >= 0.5 ? cur : prev; }
          } else prev = cur;
          cur = next;
        }
        else cur.el = a.el;
        body.style.backgroundColor = a.el._bg;
      }
    }
  }

  var running = true;
  function frame(now) {
    requestAnimationFrame(frame);
    if (!running || doc.hidden) return;
    update(now);
    mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
    var t = (now - t0) / 1000, y = window.scrollY;
    ctx.clearRect(0, 0, W, H);
    if (!cur) return;
    var k = blend(now);
    if (prev && k < 1) { gA = 1 - k; ctx.globalAlpha = gA; (SCENES[prev.name] || SCENES.none)(t, progress, y, prev.tone); }
    else prev = null;
    gA = k; ctx.globalAlpha = gA; (SCENES[cur.name] || SCENES.none)(t, progress, y, cur.tone);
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
  function start() { update(performance.now()); if (cur) cur.start -= FADE; requestAnimationFrame(frame); }
  if (root.classList.contains('intro')) doc.addEventListener('nr:intro-done', start, { once: true });
  else start();
})();
