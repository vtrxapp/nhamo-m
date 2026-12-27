/* ==========================================================================
   Ngadya Reigns Investments: particle image
   --------------------------------------------------------------------------
   Draws a monochrome image as a field of short-lived particles (WebGL2,
   transform feedback, no dependencies). Each particle is born at a random
   point, takes the colour of the image there, drifts on a slow noise field
   and fades out, so the picture is always gently alive.

   - Clicking the canvas scatters the particles; the image then re-forms
     as new particles are born.
   - setActive(i) crossfades to another image: each particle switches at
     its own moment, with a small scatter, so the new picture assembles.

   Usage: NRParticles.create(canvas, { sources: [...urls], active: 0 })
   Returns null when WebGL2 is not available (the caller keeps its <img>).
   ========================================================================== */
(function () {
  'use strict';

  var DEFAULTS = {
    density: 1.6,          // particles per CSS pixel of frame area
    maxCount: 420000,
    minCount: 50000,
    pointSize: 2,          // device pixels
    opacity: 0.85,
    lifespan: 200,         // frames at 60 fps
    noiseScale: 0.0012,
    noiseStrength: 0.005,
    damping: 0.95,
    contrast: 1.25,
    pointerStrength: 0.1,
    pointerRadius: 100,
    burstStrength: 1.6,    // click scatter
    burstDecay: 0.86,
    kickStrength: 0.7,     // scatter when the image changes
    transition: 2.6,       // seconds for a crossfade
    dprCap: 1.5
  };

  /* Integer hash (PCG-style), shared by both programs. Returns 0..1. */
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

  /* Smooth 3D value noise, -1..1 */
  var NOISE = [
    'float vnoise(vec3 p) {',
    '  vec3 i = floor(p), f = fract(p);',
    '  vec3 u = f * f * (3.0 - 2.0 * f);',
    '  uvec3 c = uvec3(ivec3(i) + 32768);',
    '  float n000 = rand3(c).x, n100 = rand3(c + uvec3(1,0,0)).x;',
    '  float n010 = rand3(c + uvec3(0,1,0)).x, n110 = rand3(c + uvec3(1,1,0)).x;',
    '  float n001 = rand3(c + uvec3(0,0,1)).x, n101 = rand3(c + uvec3(1,0,1)).x;',
    '  float n011 = rand3(c + uvec3(0,1,1)).x, n111 = rand3(c + uvec3(1,1,1)).x;',
    '  float x00 = mix(n000, n100, u.x), x10 = mix(n010, n110, u.x);',
    '  float x01 = mix(n001, n101, u.x), x11 = mix(n011, n111, u.x);',
    '  return mix(mix(x00, x10, u.y), mix(x01, x11, u.y), u.z) * 2.0 - 1.0;',
    '}'
  ].join('\n');

  var UPDATE_VS = [
    '#version 300 es',
    'precision highp float;',
    'precision highp int;',
    'in vec2 aPos; in vec2 aVel; in vec4 aLife;',
    'out vec2 vPos; out vec2 vVel; out vec4 vLife;',
    'uniform vec2 uRes; uniform float uTime; uniform uint uFrame; uniform float uStep;',
    'uniform vec2 uPointer; uniform vec2 uPointerVel; uniform float uPointerR2; uniform float uPointerStrength;',
    'uniform float uBurst; uniform float uBurstSeed;',
    'uniform float uNoiseScale; uniform float uNoiseStrength; uniform float uDamping; uniform float uLifespan;',
    HASH,
    NOISE,
    'void main() {',
    '  vec2 pos = aPos, vel = aVel;',
    '  float age = aLife.x + uStep, span = aLife.y;',
    '  vec2 seed = aLife.zw;',
    '  float a = vnoise(vec3(pos * uNoiseScale, uTime * 0.25)) * 6.2831853 * 1.5;',
    '  vec2 flow = vec2(cos(a), sin(a)) * uNoiseStrength;',
    '  vec2 off = pos - uPointer;',
    '  float near = uPointerR2 / (dot(off, off) + uPointerR2);',
    '  vec2 wake = uPointerVel * near * uPointerStrength;',
    '  float b = vnoise(vec3(pos * 0.006, uBurstSeed)) * 6.2831853 * 1.5;',
    '  vec2 burst = vec2(cos(b), sin(b)) * uBurst;',
    '  vel = vel * pow(uDamping, uStep) + (flow + burst) * uStep + wake;',
    '  pos += vel * uStep;',
    '  if (pos.x < 0.0 || pos.x > uRes.x) { vel.x *= -0.5; pos.x = clamp(pos.x, 0.0, uRes.x); }',
    '  if (pos.y < 0.0 || pos.y > uRes.y) { vel.y *= -0.5; pos.y = clamp(pos.y, 0.0, uRes.y); }',
    '  if (age >= span) {',
    '    vec3 r = rand3(uvec3(uint(gl_VertexID), uFrame, 911u));',
    '    pos = r.xy * uRes; vel = vec2(0.0); age = 0.0;',
    '    span = uLifespan * (0.25 + 0.75 * r.z);',
    '    seed = r.xy;',
    '  }',
    '  vPos = pos; vVel = vel; vLife = vec4(age, span, seed);',
    '}'
  ].join('\n');

  var UPDATE_FS = '#version 300 es\nprecision mediump float;\nout vec4 o;\nvoid main(){ o = vec4(0.0); }';

  var DRAW_VS = [
    '#version 300 es',
    'precision highp float;',
    'precision highp int;',
    'in vec2 aPos; in vec4 aLife;',
    'uniform sampler2D uFrom; uniform sampler2D uTo;',
    'uniform float uAspectFrom; uniform float uAspectTo;',
    'uniform vec2 uRes; uniform float uMix; uniform float uPointSize; uniform float uOpacity; uniform float uContrast;',
    'out vec3 vTint; out float vAlpha;',
    HASH,
    'vec2 cover(vec2 uv, float frame, float img) {',
    '  if (img > frame) return vec2((uv.x - 0.5) * frame / img + 0.5, uv.y);',
    '  return vec2(uv.x, (uv.y - 0.5) * img / frame + 0.5);',
    '}',
    'void main() {',
    '  float ratio = aLife.x / max(aLife.y, 1.0);',
    '  float fade = smoothstep(0.0, 0.05, ratio) * (1.0 - smoothstep(0.85, 1.0, ratio));',
    '  float frame = uRes.x / uRes.y;',
    '  vec3 a = textureLod(uFrom, cover(aLife.zw, frame, uAspectFrom), 0.0).rgb;',
    '  vec3 b = textureLod(uTo, cover(aLife.zw, frame, uAspectTo), 0.0).rgb;',
    '  float flip = rand3(uvec3(uint(gl_VertexID), 17u, 3u)).x;',
    '  vec3 c = mix(a, b, step(flip, uMix));',
    '  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));',
    '  vTint = vec3(clamp((l - 0.5) * uContrast + 0.5, 0.0, 1.0));',
    '  vAlpha = fade * uOpacity;',
    '  vec2 ndc = aPos / uRes * 2.0 - 1.0;',
    '  gl_Position = vec4(ndc.x, -ndc.y, 0.0, 1.0);',
    '  gl_PointSize = uPointSize * (1.0 - smoothstep(0.5, 1.0, ratio)) * fade;',
    '}'
  ].join('\n');

  var DRAW_FS = [
    '#version 300 es',
    'precision mediump float;',
    'in vec3 vTint; in float vAlpha;',
    'out vec4 o;',
    'void main() {',
    '  float m = 1.0 - smoothstep(0.3, 0.5, length(gl_PointCoord - 0.5));',
    '  float a = vAlpha * m;\n  o = vec4(vTint * a, a);',
    '}'
  ].join('\n');

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(gl, vs, fs, varyings) {
    var p = gl.createProgram();
    gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
    gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
    if (varyings) gl.transformFeedbackVaryings(p, varyings, gl.INTERLEAVED_ATTRIBS);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    return p;
  }
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var im = new Image();
      im.decoding = 'async';
      im.onload = function () { resolve(im); };
      im.onerror = function () { reject(new Error('image failed: ' + src)); };
      im.src = src;
    });
  }

  function create(canvas, options) {
    var o = {}, k;
    for (k in DEFAULTS) o[k] = DEFAULTS[k];
    for (k in options || {}) o[k] = options[k];
    var gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl) return null;

    var upd, drw;
    try {
      upd = program(gl, UPDATE_VS, UPDATE_FS, ['vPos', 'vVel', 'vLife']);
      drw = program(gl, DRAW_VS, DRAW_FS);
    } catch (e) { return null; }

    var U = function (p, n) { return gl.getUniformLocation(p, n); };
    var uu = {}, du = {};
    ['uRes', 'uTime', 'uFrame', 'uStep', 'uPointer', 'uPointerVel', 'uPointerR2', 'uPointerStrength', 'uBurst', 'uBurstSeed', 'uNoiseScale', 'uNoiseStrength', 'uDamping', 'uLifespan']
      .forEach(function (n) { uu[n] = U(upd, n); });
    ['uFrom', 'uTo', 'uAspectFrom', 'uAspectTo', 'uRes', 'uMix', 'uPointSize', 'uOpacity', 'uContrast']
      .forEach(function (n) { du[n] = U(drw, n); });

    var STRIDE = 8 * 4;   // pos(2) vel(2) life(4)
    var bufs = [gl.createBuffer(), gl.createBuffer()];
    var updVAO = [gl.createVertexArray(), gl.createVertexArray()];
    var drwVAO = [gl.createVertexArray(), gl.createVertexArray()];
    var tf = gl.createTransformFeedback();
    var count = 0, cur = 0, W = 1, H = 1, dpr = 1;

    function bindAttrs(vao, prog, buf, names) {
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      var layout = { aPos: [2, 0], aVel: [2, 8], aLife: [4, 16] };
      names.forEach(function (n) {
        var loc = gl.getAttribLocation(prog, n);
        if (loc < 0) return;
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, layout[n][0], gl.FLOAT, false, STRIDE, layout[n][1]);
      });
      gl.bindVertexArray(null);
    }

    function seedParticles() {
      var data = new Float32Array(count * 8);
      for (var i = 0; i < count; i++) {
        var x = Math.random(), y = Math.random();
        var span = o.lifespan * (0.25 + 0.75 * Math.random());
        var j = i * 8;
        data[j] = x * W; data[j + 1] = y * H; data[j + 2] = 0; data[j + 3] = 0;
        data[j + 4] = Math.random() * span; data[j + 5] = span; data[j + 6] = x; data[j + 7] = y;
      }
      for (var b = 0; b < 2; b++) {
        gl.bindBuffer(gl.ARRAY_BUFFER, bufs[b]);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_COPY);
        bindAttrs(updVAO[b], upd, bufs[b], ['aPos', 'aVel', 'aLife']);
        bindAttrs(drwVAO[b], drw, bufs[b], ['aPos', 'aLife']);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, null);
    }

    function resize() {
      var r = canvas.getBoundingClientRect();
      var w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, o.dprCap);
      var n = Math.round(Math.min(o.maxCount, Math.max(o.minCount, w * h * o.density)));
      var changed = w !== W || h !== H;
      W = w; H = h;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      if (n !== count || changed) { count = n; seedParticles(); }
    }

    /* Textures */
    var textures = [], aspects = [];
    function upload(im) {
      var t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      return t;
    }

    /* State */
    var from = options.active || 0, to = from, mix = 1, mixStart = 0;
    var burst = 0, burstSeed = 0, frame = 0, last = 0, t0 = 0;
    var pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, px: null, py: null };
    var running = false, visible = true, raf = 0, ready = false, destroyed = false;

    function scatter(strength) {
      burst = Math.max(burst, strength);
      burstSeed = Math.random() * 100;
    }

    function step(now) {
      raf = 0;
      if (!running || destroyed) return;
      if (!t0) t0 = now;
      var dt = last ? (now - last) / 1000 : 1 / 60;
      last = now;
      var s = Math.min(3, Math.max(0.25, dt * 60));
      frame++;

      if (mix < 1) {
        mix = Math.min(1, (now - mixStart) / (o.transition * 1000));
        if (mix >= 1) from = to;
      }

      // update
      gl.useProgram(upd);
      gl.uniform2f(uu.uRes, W, H);
      gl.uniform1f(uu.uTime, (now - t0) / 1000);
      gl.uniform1ui(uu.uFrame, frame >>> 0);
      gl.uniform1f(uu.uStep, s);
      gl.uniform2f(uu.uPointer, pointer.x, pointer.y);
      gl.uniform2f(uu.uPointerVel, pointer.vx, pointer.vy);
      gl.uniform1f(uu.uPointerR2, o.pointerRadius * o.pointerRadius);
      gl.uniform1f(uu.uPointerStrength, o.pointerStrength);
      gl.uniform1f(uu.uBurst, burst);
      gl.uniform1f(uu.uBurstSeed, burstSeed);
      gl.uniform1f(uu.uNoiseScale, o.noiseScale);
      gl.uniform1f(uu.uNoiseStrength, o.noiseStrength);
      gl.uniform1f(uu.uDamping, o.damping);
      gl.uniform1f(uu.uLifespan, o.lifespan);
      gl.bindVertexArray(updVAO[cur]);
      gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, tf);
      gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, bufs[1 - cur]);
      gl.enable(gl.RASTERIZER_DISCARD);
      gl.beginTransformFeedback(gl.POINTS);
      gl.drawArrays(gl.POINTS, 0, count);
      gl.endTransformFeedback();
      gl.disable(gl.RASTERIZER_DISCARD);
      gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
      gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null);
      cur = 1 - cur;

      // draw
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);   // premultiplied
      gl.useProgram(drw);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, textures[from]);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, textures[to]);
      gl.uniform1i(du.uFrom, 0); gl.uniform1i(du.uTo, 1);
      gl.uniform1f(du.uAspectFrom, aspects[from]); gl.uniform1f(du.uAspectTo, aspects[to]);
      gl.uniform2f(du.uRes, W, H);
      gl.uniform1f(du.uMix, mix);
      gl.uniform1f(du.uPointSize, o.pointSize);
      gl.uniform1f(du.uOpacity, o.opacity);
      gl.uniform1f(du.uContrast, o.contrast);
      gl.bindVertexArray(drwVAO[cur]);
      gl.drawArrays(gl.POINTS, 0, count);
      gl.bindVertexArray(null);

      burst *= Math.pow(o.burstDecay, s);
      if (burst < 0.01) burst = 0;
      pointer.vx *= 0.8; pointer.vy *= 0.8;
      schedule();
    }
    function schedule() { if (!raf && running && visible && !document.hidden) raf = requestAnimationFrame(step); }
    function play() { running = true; last = 0; schedule(); }
    function pause() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

    /* Input */
    function local(e) { var r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    function onMove(e) {
      var p = local(e);
      if (pointer.px !== null) { pointer.vx = p.x - pointer.px; pointer.vy = p.y - pointer.py; }
      pointer.px = p.x; pointer.py = p.y; pointer.x = p.x; pointer.y = p.y;
    }
    function onLeave() { pointer.x = pointer.y = -1e4; pointer.px = pointer.py = null; }
    function onClick() { scatter(o.burstStrength); }
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('click', onClick);

    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) { last = 0; schedule(); }
    }, { rootMargin: '120px' }) : null;
    if (io) io.observe(canvas);
    var onVis = function () { if (!document.hidden) { last = 0; schedule(); } };
    document.addEventListener('visibilitychange', onVis);
    var ro = 'ResizeObserver' in window ? new ResizeObserver(function () { if (ready) resize(); }) : null;
    if (ro) ro.observe(canvas);

    /* If the browser takes the GPU context away, stop and let the page show its still image. */
    function onLost(e) {
      if (destroyed) return;
      e.preventDefault(); pause(); ready = false;
      if (typeof options.onLost === 'function') options.onLost();
    }
    canvas.addEventListener('webglcontextlost', onLost);

    var api = {
      ready: Promise.all(o.sources.map(loadImage)).then(function (ims) {
        if (destroyed) return;
        ims.forEach(function (im) { textures.push(upload(im)); aspects.push(im.naturalWidth / Math.max(1, im.naturalHeight)); });
        resize();
        ready = true;
        play();
        return api;
      }),
      setActive: function (i) {
        if (!textures.length) { from = to = i; return; }  // still loading: start on the chosen image
        if (i === to) return;
        if (mix < 1) from = to;          // finish the running change at once
        to = i; mix = 0; mixStart = performance.now();
        scatter(o.kickStrength);
      },
      scatter: function () { scatter(o.burstStrength); },
      destroy: function () {
        destroyed = true; pause();
        if (io) io.disconnect();
        if (ro) ro.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerleave', onLeave);
        canvas.removeEventListener('click', onClick);
        canvas.removeEventListener('webglcontextlost', onLost);
        var lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
      }
    };
    return api;
  }

  window.NRParticles = { create: create, defaults: DEFAULTS };
})();
