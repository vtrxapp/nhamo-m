/* ==========================================================================
   Ngadya Reigns Group: gold crown on the home page
   --------------------------------------------------------------------------
   Draws the crown as a field of short-lived gold particles (WebGL2, no
   dependencies). Each one is born at a random point inside the crown, drifts
   and fades, so the crown is always gently alive. The mouse or a finger stirs
   it. A click or tap scatters it, and it also scatters by itself every few seconds, then forms
   again as new particles are born. Wide screens show it to the right of the
   title, tablets beside the title and phones above it. It pauses when off screen. Visitors who
   prefer reduced motion, or have no WebGL2, see a still gold crown.
   ========================================================================== */
(function () {
  'use strict';
  var doc = document, hero = doc.querySelector('.hero');
  var title = hero && hero.querySelector('h1'), actions = hero && hero.querySelector('.hero__ctas');
  if (!title || !actions || !window.matchMedia || !window.Path2D) return;
  var wide = matchMedia('(min-width: 981px)'), phone = matchMedia('(max-width: 640px)');
  var inner = hero.querySelector('.hero__inner'), still = matchMedia('(prefers-reduced-motion: reduce)');

  var DENSITY = 2.6, LIFE = 200, EVERY = 9, BURST = 1.6;   // per pixel, frames, seconds, strength
  var STRIDE = 32;                                         // position 2, velocity 2, life 4 (floats)

  var HASH = [
    'uvec3 pcg3(uvec3 v) {',
    '  v = v * 1664525u + 1013904223u;',
    '  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;',
    '  v ^= v >> 16u;',
    '  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;',
    '  return v;',
    '}',
    'vec3 rand3(uvec3 v) { return vec3(pcg3(v)) / 4294967295.0; }'
  ].join('\n');
  var NOISE = [
    'float vnoise(vec3 p) {',
    '  vec3 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);',
    '  uvec3 c = uvec3(ivec3(i) + 32768);',
    '  float a = mix(mix(rand3(c).x, rand3(c + uvec3(1,0,0)).x, u.x), mix(rand3(c + uvec3(0,1,0)).x, rand3(c + uvec3(1,1,0)).x, u.x), u.y);',
    '  float b = mix(mix(rand3(c + uvec3(0,0,1)).x, rand3(c + uvec3(1,0,1)).x, u.x), mix(rand3(c + uvec3(0,1,1)).x, rand3(c + uvec3(1,1,1)).x, u.x), u.y);',
    '  return mix(a, b, u.z) * 2.0 - 1.0;',
    '}'
  ].join('\n');
  // The crown in its own 182 by 142 units: three peaks above a band
  var SHAPE = [
    'bool inside(vec2 p) {',
    '  if (p.y >= 124.0) return true;',
    '  if (p.y > 105.0) return false;',
    '  float x = min(p.x, 182.0 - p.x);',
    '  float top = x < 54.0 ? 31.0 + x * 40.0 / 54.0 : 71.0 * (91.0 - x) / 37.0;',
    '  return p.y >= top;',
    '}'
  ].join('\n');

  var UPDATE = [
    '#version 300 es', 'precision highp float;', 'precision highp int;',
    'in vec2 aPos; in vec2 aVel; in vec4 aLife;',
    'out vec2 vPos; out vec2 vVel; out vec4 vLife;',
    'uniform vec2 uOrigin; uniform float uScale; uniform float uTime; uniform uint uFrame; uniform float uStep;',
    'uniform vec2 uPointer; uniform vec2 uPointerVel; uniform float uBurst; uniform float uSeed; uniform float uGentle;',
    HASH, NOISE, SHAPE,
    'void main() {',
    '  vec2 pos = aPos, vel = aVel, home = aLife.zw;',
    '  float age = aLife.x + uStep, span = aLife.y;',
    '  float a = vnoise(vec3(pos * 0.0012, uTime * 0.25)) * 9.42478;',
    '  vec2 flow = vec2(cos(a), sin(a)) * 0.005 * uGentle;',
    '  vec2 off = pos - uPointer;',
    '  vec2 wake = uPointerVel * 10000.0 / (dot(off, off) + 10000.0) * 0.1;',
    '  float b = vnoise(vec3(pos * 0.006, uSeed)) * 9.42478;',
    '  vel = vel * pow(0.95, uStep) + (flow + vec2(cos(b), sin(b)) * uBurst * uGentle * uGentle) * uStep + wake;',
    '  pos += vel * uStep;',
    '  if (age >= span) {',
    '    vec3 r = vec3(0.5);',
    '    for (uint i = 0u; i < 8u; i++) {',
    '      r = rand3(uvec3(uint(gl_VertexID), uFrame, 911u + i));',
    '      home = r.xy * vec2(182.0, 142.0);',
    '      if (inside(home)) break;',
    '      home = vec2(91.0, 90.0);',
    '    }',
    '    pos = uOrigin + home * uScale; vel = vec2(0.0); age = 0.0;',
    '    span = ' + LIFE + '.0 * (0.25 + 0.75 * r.z);',
    '  }',
    '  vPos = pos; vVel = vel; vLife = vec4(age, span, home);',
    '}'
  ].join('\n');
  var DRAW = [
    '#version 300 es', 'precision highp float;',
    'in vec2 aPos; in vec4 aLife;',
    'uniform vec2 uRes; uniform float uPoint; uniform float uEdge;',
    'out vec4 vCol;',
    'void main() {',
    '  float ratio = aLife.x / max(aLife.y, 1.0);',
    '  float fade = smoothstep(0.0, 0.05, ratio) * (1.0 - smoothstep(0.85, 1.0, ratio));',
    '  float g = dot(aLife.zw, vec2(182.0, 142.0)) / 53288.0;',
    '  vec3 dark = vec3(0.64, 0.49, 0.21), gold = vec3(0.831, 0.686, 0.369), light = vec3(0.97, 0.88, 0.67);',
    '  vec3 c = mix(gold, light, 1.0 - smoothstep(0.0, 0.17, abs(g - 0.47)));',
    '  c = mix(c, dark, smoothstep(0.28, 0.0, g) * 0.6 + smoothstep(0.64, 1.0, g));',
    '  vec2 e = min(aPos, uRes - aPos);',
    '  float a = fade * 0.9 * smoothstep(0.0, uEdge, min(e.x, e.y));',
    '  vCol = vec4(c * a, a);',
    '  vec2 ndc = aPos / uRes * 2.0 - 1.0;',
    '  gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);',
    '  gl_PointSize = uPoint * (1.0 - 0.7 * smoothstep(0.5, 1.0, ratio));',
    '}'
  ].join('\n');
  var FILL = '#version 300 es\nprecision mediump float;\nin vec4 vCol; out vec4 o;\nvoid main() { o = vCol * (1.0 - smoothstep(0.3, 0.5, length(gl_PointCoord - 0.5))); }';
  var NONE = '#version 300 es\nprecision mediump float;\nout vec4 o;\nvoid main() { o = vec4(0.0); }';

  var cv, gl, upd, drw, uu, du, bufs, updVAO, drwVAO, tf, count = 0, cur = 0;
  var W, H, cw, ch, ox, oy, dpr, raf = 0, last = 0, time = 0, frame = 0, burst = 0, seed = 0, since = 0;
  var visible = true, begun = false, mouse = { x: -1e4, y: -1e4, vx: 0, vy: 0, px: null, py: null };

  function newCanvas() {
    if (cv) cv.remove();
    cv = doc.createElement('canvas');
    cv.className = 'hero-crown'; cv.setAttribute('aria-hidden', 'true');
    hero.insertBefore(cv, hero.querySelector('.hero__inner'));
  }

  /* Find the space for the crown: right of the text, beside the title, or above the text */
  function place() {
    var h = hero.getBoundingClientRect(), t = title.getBoundingClientRect(), a = actions.getBoundingClientRect();
    var x = a.left - h.left + a.width * 0.78, y = (t.top + a.bottom) / 2 - h.top;
    cw = Math.max(230, Math.min(400, h.width * 0.25));
    if (phone.matches) {
      var bar = doc.querySelector('.site-header').offsetHeight, pad = parseFloat(getComputedStyle(inner).paddingTop);
      cw = Math.min(150, h.width * 0.4); x = h.width / 2; y = inner.offsetTop + (bar + pad) / 2 - 6;
    } else if (!wide.matches) { cw = 190; y = t.bottom - h.top - 92; }
    ch = cw * 142 / 182;
    W = Math.round(cw * 1.9); H = Math.round(ch * 2.2); ox = (W - cw) / 2; oy = (H - ch) / 2;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    cv.style.left = Math.round(x - W / 2) + 'px';
    cv.style.top = Math.round(y - H / 2) + 'px';
  }

  function drawStill() {
    var g = cv.getContext('2d'), k = cw / 182 * dpr;
    if (!g) return;
    g.setTransform(k, 0, 0, k, ox * dpr, oy * dpr);
    var gold = g.createLinearGradient(0, 0, 182, 142);
    gold.addColorStop(0, '#B98F41'); gold.addColorStop(0.3, '#D4AF5E'); gold.addColorStop(0.47, '#F4DFA6');
    gold.addColorStop(0.64, '#D4AF5E'); gold.addColorStop(1, '#A37D36');
    g.fillStyle = gold;
    g.fill(new Path2D('M0 105V31l54 40L91 0l37 71 54-40v74z')); g.fillRect(0, 124, 182, 18);
  }

  function program(vs, fs, out) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (d) {
      var s = gl.createShader(d[0]); gl.shaderSource(s, d[1]); gl.compileShader(s); gl.attachShader(p, s);
    });
    if (out) gl.transformFeedbackVaryings(p, out, gl.INTERLEAVED_ATTRIBS);
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  }
  function uniforms(p, names) { var o = {}; names.forEach(function (n) { o[n] = gl.getUniformLocation(p, n); }); return o; }

  function setup() {
    gl = cv.getContext('webgl2', { alpha: true, antialias: false, depth: false, premultipliedAlpha: true });
    if (!gl) return false;
    upd = program(UPDATE, NONE, ['vPos', 'vVel', 'vLife']); drw = program(DRAW, FILL);
    if (!upd || !drw) { gl = null; return false; }
    uu = uniforms(upd, ['uOrigin', 'uScale', 'uTime', 'uFrame', 'uStep', 'uPointer', 'uPointerVel', 'uBurst', 'uSeed', 'uGentle']);
    du = uniforms(drw, ['uRes', 'uPoint', 'uEdge']);
    bufs = [gl.createBuffer(), gl.createBuffer()];
    updVAO = [gl.createVertexArray(), gl.createVertexArray()]; drwVAO = [gl.createVertexArray(), gl.createVertexArray()];
    tf = gl.createTransformFeedback();
    cv.addEventListener('webglcontextlost', function (e) { if (gl) { e.preventDefault(); gl = null; newCanvas(); place(); drawStill(); } });
    return true;
  }

  function attrs(vao, prog, buf) {
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    [['aPos', 2, 0], ['aVel', 2, 8], ['aLife', 4, 16]].forEach(function (a) {
      var loc = gl.getAttribLocation(prog, a[0]);
      if (loc < 0) return;
      gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, a[1], gl.FLOAT, false, STRIDE, a[2]);
    });
    gl.bindVertexArray(null);
  }

  /* Every particle starts unborn, so the crown builds up over the first seconds */
  function fill() {
    count = Math.min(260000, Math.round(cw * ch * 0.6 * DENSITY * (phone.matches ? 1.35 : 1)));
    var data = new Float32Array(count * 8);
    for (var i = 0; i < count; i++) {
      var span = LIFE * (0.25 + 0.75 * Math.random());
      data[i * 8] = -1e4; data[i * 8 + 1] = -1e4; data[i * 8 + 4] = span * Math.random(); data[i * 8 + 5] = span;
    }
    for (var b = 0; b < 2; b++) {
      gl.bindBuffer(gl.ARRAY_BUFFER, bufs[b]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_COPY);
      attrs(updVAO[b], upd, bufs[b]); attrs(drwVAO[b], drw, bufs[b]);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, null);
  }

  function scatter() { burst = BURST; seed = Math.random() * 100; since = 0; }

  function step(now) {
    raf = 0;
    if (!gl || still.matches) return;
    var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60, s = Math.max(0.25, dt * 60);
    last = now; time += dt; since += dt; frame++;
    if (since > EVERY) scatter();

    gl.useProgram(upd);
    gl.uniform2f(uu.uOrigin, ox, oy); gl.uniform1f(uu.uScale, cw / 182);
    gl.uniform1f(uu.uTime, time); gl.uniform1ui(uu.uFrame, frame); gl.uniform1f(uu.uStep, s);
    gl.uniform2f(uu.uPointer, mouse.x, mouse.y); gl.uniform2f(uu.uPointerVel, mouse.vx, mouse.vy);
    gl.uniform1f(uu.uBurst, burst); gl.uniform1f(uu.uSeed, seed);
    gl.uniform1f(uu.uGentle, Math.min(1, cw / 260));   // a small crown drifts less, so it keeps its shape
    gl.bindVertexArray(updVAO[cur]);
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, tf);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, bufs[1 - cur]);
    gl.enable(gl.RASTERIZER_DISCARD);
    gl.beginTransformFeedback(gl.POINTS); gl.drawArrays(gl.POINTS, 0, count); gl.endTransformFeedback();
    gl.disable(gl.RASTERIZER_DISCARD);
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
    cur = 1 - cur;

    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(drw);
    gl.uniform2f(du.uRes, W, H); gl.uniform1f(du.uPoint, Math.max(2, 1.5 * dpr)); gl.uniform1f(du.uEdge, Math.min(70, ox * 0.8));
    gl.bindVertexArray(drwVAO[cur]); gl.drawArrays(gl.POINTS, 0, count); gl.bindVertexArray(null);

    burst *= Math.pow(0.86, s); if (burst < 0.01) burst = 0;
    mouse.vx *= 0.8; mouse.vy *= 0.8;
    schedule();
  }
  function schedule() { if (!raf && gl && visible && !doc.hidden) raf = requestAnimationFrame(step); }

  /* Runs on load, and again when the window or the motion setting changes */
  function refresh() {
    if (!begun) return;
    if (still.matches || !gl) {
      var live = !still.matches && !gl && !(cv && cv.isStill);
      gl = null; newCanvas(); place();
      if (live && setup()) { fill(); last = 0; schedule(); return; }
      if (live) { newCanvas(); place(); }
      cv.isStill = !still.matches; drawStill();
      return;
    }
    place(); fill(); last = 0; schedule();
  }
  function begin() { begun = true; refresh(); }
  function go() { if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(begin); else begin(); }

  hero.addEventListener('pointermove', function (e) {
    if (!gl) return;
    var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (mouse.px !== null) { mouse.vx = x - mouse.px; mouse.vy = y - mouse.py; }
    mouse.x = mouse.px = x; mouse.y = mouse.py = y;
  }, { passive: true });
  hero.addEventListener('pointerleave', function () { mouse.x = mouse.y = -1e4; mouse.px = mouse.py = null; });
  hero.addEventListener('click', function (e) {
    if (!gl || e.target.closest('a, button')) return;
    var r = cv.getBoundingClientRect(), x = e.clientX - r.left - ox, y = e.clientY - r.top - oy;
    if (x > 0 && x < cw && y > 0 && y < ch) scatter();
  });
  // On phones the address bar slides in and out, which changes only the height: the crown carries on
  var wait, width = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === width && !wide.matches) return;
    width = window.innerWidth; clearTimeout(wait); wait = setTimeout(refresh, 150);
  });
  doc.addEventListener('visibilitychange', function () { last = 0; schedule(); });
  if (still.addEventListener) still.addEventListener('change', refresh);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; last = 0; schedule(); }).observe(hero);
  if (doc.documentElement.classList.contains('intro')) doc.addEventListener('nr:intro-done', go, { once: true });
  else go();
})();
