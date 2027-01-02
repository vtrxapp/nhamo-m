/* ==========================================================================
   Ngadya Reigns Group: site behaviour
   Plain JavaScript, no dependencies. Every feature checks that its elements
   exist, so one file serves every page.
   ========================================================================== */
(function () {
  'use strict';

  var NR = window.NR || { site: {}, sectors: [], opportunities: [], insights: [] };
  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canObserve = !reduceMotion && 'IntersectionObserver' in window;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  var ARROW = '<span class="arrow" aria-hidden="true">&gt;</span>';
  var CROWN = '<svg viewBox="0 0 182 142" aria-hidden="true" fill="currentColor"><path d="M0 105V31l54 40L91 0l37 71 54-40v74z"/><rect y="124" width="182" height="18"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function sectorById(id) {
    for (var i = 0; i < NR.sectors.length; i++) if (NR.sectors[i].id === id) return NR.sectors[i];
    return null;
  }
  function sectorIndex(id) {
    for (var i = 0; i < NR.sectors.length; i++) if (NR.sectors[i].id === id) return i;
    return 0;
  }

  /* ------------------------------------------------------------------------
     Header: solid after scrolling, hides on scroll down, returns on scroll up
     ------------------------------------------------------------------------ */
  var header = $('.site-header');
  if (header) {
    var lastY = window.scrollY, ticking = false;
    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle('is-solid', y > 24);
      if (!body.classList.contains('menu-open')) {
        header.classList.toggle('is-hidden', y > 520 && y > lastY + 4);
        if (y < lastY - 4) header.classList.remove('is-hidden');
      }
      lastY = y; ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });
    onScroll();
    header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
  }

  /* ------------------------------------------------------------------------
     Back to top: appears after the first screen. The gold ring fills as you
     read down the page.
     ------------------------------------------------------------------------ */
  var toTop = doc.createElement('button');
  toTop.type = 'button'; toTop.className = 'to-top'; toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="23"/><circle cx="24" cy="24" r="23" pathLength="1"/></svg><span aria-hidden="true">&gt;</span>';
  body.appendChild(toTop);
  var topTick = false, drawTop = function () {
    var y = window.scrollY, max = doc.documentElement.scrollHeight - window.innerHeight;
    toTop.classList.toggle('is-on', y > window.innerHeight * 0.9);
    toTop.style.setProperty('--read', Math.min(1, Math.max(0, max > 0 ? y / max : 0)).toFixed(3));
    topTick = false;
  };
  var askTop = function () { if (!topTick) { topTick = true; requestAnimationFrame(drawTop); } };
  window.addEventListener('scroll', askTop, { passive: true });
  window.addEventListener('resize', askTop);
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    var b = $('.brand'); if (b) b.focus({ preventScroll: true });
  });
  drawTop();

  /* Current page in navigation */
  var page = body.getAttribute('data-page');
  $$('[data-nav]').forEach(function (a) {
    if (a.getAttribute('data-nav') === page) a.setAttribute('aria-current', 'page');
  });

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */
  var toggle = $('.menu-toggle');
  var menu = $('#mobile-menu');
  if (toggle && menu) {
    var main = $('main'), focusTimer = 0;
    var setMenu = function (open) {
      clearTimeout(focusTimer);
      body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.label').textContent = open ? 'Close' : 'Menu';
      menu.setAttribute('aria-hidden', String(!open));
      [main, $('.site-footer')].forEach(function (el) { if (el) { if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert'); } });
      if (open) { header.classList.remove('is-hidden'); var f = menu.querySelector('a'); if (f) focusTimer = setTimeout(function () { f.focus(); }, 300); }
    };
    toggle.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && body.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 980 && body.classList.contains('menu-open')) setMenu(false); });
  }

  /* ------------------------------------------------------------------------
     Plates: chevron artwork (Great Zimbabwe coursing motif),
     or a photo when one is configured
     ------------------------------------------------------------------------ */
  var plateCount = 0;
  function rng(seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6D2B79F5; var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function zigzag(y, amp, period, x0, x1) {
    var pts = [], up = true;
    for (var x = x0; x <= x1 + period; x += period / 2) { pts.push(x.toFixed(1) + ',' + (y + (up ? -amp : amp)).toFixed(1)); up = !up; }
    return pts.join(' ');
  }
  function plateSVG(seed, variant) {
    var r = rng(seed), id = 'pl' + (++plateCount), W = 800, H = 600, out = [];
    var v = variant || ['coursing', 'converge', 'peaks', 'coursing', 'arcs'][Math.floor(r() * 5)];
    var gx = (20 + r() * 60).toFixed(0), gy = (15 + r() * 50).toFixed(0);
    out.push('<svg class="plate-art" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">');
    out.push('<defs><radialGradient id="' + id + 'g" cx="' + gx + '%" cy="' + gy + '%" r="75%"><stop offset="0" stop-color="#1d3d57" stop-opacity=".95"/><stop offset="1" stop-color="#081624" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + id + 'l" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#E8CB86"/><stop offset=".55" stop-color="#D4AF5E"/><stop offset="1" stop-color="#8A6A2F"/></linearGradient></defs>');
    out.push('<rect width="' + W + '" height="' + H + '" fill="url(#' + id + 'g)"/>');
    var rot = (r() * 24 - 12).toFixed(1);
    if (v === 'coursing') {
      out.push('<g transform="rotate(' + rot + ' 400 300)">');
      var step = 18 + r() * 14;
      for (var y = -200; y < H + 200; y += step) out.push('<line x1="-200" x2="1000" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#C6A875" stroke-opacity=".10" stroke-width="1"/>');
      var bands = 2 + Math.floor(r() * 3);
      for (var b = 0; b < bands; b++) {
        var by = 80 + r() * 440, amp = 8 + r() * 16, per = 30 + r() * 40;
        out.push('<polyline points="' + zigzag(by, amp, per, -200, 1000) + '" fill="none" stroke="url(#' + id + 'l)" stroke-width="' + (1 + r() * 1.4).toFixed(2) + '" stroke-opacity="' + (.45 + r() * .5).toFixed(2) + '"/>');
        if (r() > .5) out.push('<polyline points="' + zigzag(by + amp * 2.6, amp, per, -200, 1000) + '" fill="none" stroke="#C6A875" stroke-width="1" stroke-opacity=".28"/>');
      }
      out.push('</g>');
    } else if (v === 'converge') {
      var fx = 480 + r() * 200, fy = 200 + r() * 200, n = 26 + Math.floor(r() * 16);
      for (var i = 0; i < n; i++) {
        var sy = -80 + (i / (n - 1)) * 760, ey = fy + (r() - .5) * 20;
        var op = (.12 + r() * .5).toFixed(2);
        out.push('<path d="M-20 ' + sy.toFixed(1) + ' C ' + (fx * .45).toFixed(1) + ' ' + sy.toFixed(1) + ', ' + (fx * .7).toFixed(1) + ' ' + ey.toFixed(1) + ', ' + fx.toFixed(1) + ' ' + ey.toFixed(1) + ' S ' + (W + 40) + ' ' + (fy + (i - n / 2) * 6).toFixed(1) + ', ' + (W + 60) + ' ' + (fy + (i - n / 2) * 9).toFixed(1) + '" fill="none" stroke="url(#' + id + 'l)" stroke-width=".9" stroke-opacity="' + op + '"/>');
      }
      out.push('<circle cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="3" fill="#E8CB86"/><circle cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="22" fill="none" stroke="#D4AF5E" stroke-opacity=".35"/>');
    } else if (v === 'peaks') {
      var cx = 300 + r() * 200, base = 470 + r() * 80, k = 9 + Math.floor(r() * 6);
      for (var j = 0; j < k; j++) {
        var s = 1 + j * .32, w = 90 * s, h = 120 * s;
        var d = 'M' + (cx - w) + ' ' + base + ' L' + (cx - w) + ' ' + (base - h * .62) + ' L' + (cx - w * .4) + ' ' + (base - h * .3) + ' L' + cx + ' ' + (base - h) + ' L' + (cx + w * .4) + ' ' + (base - h * .3) + ' L' + (cx + w) + ' ' + (base - h * .62) + ' L' + (cx + w) + ' ' + base;
        out.push('<path d="' + d + '" fill="none" stroke="' + (j === 0 ? 'url(#' + id + 'l)' : '#C6A875') + '" stroke-width="' + (j === 0 ? 2 : 1) + '" stroke-opacity="' + (j === 0 ? 1 : Math.max(.06, .5 - j * .04)).toFixed(2) + '"/>');
      }
      out.push('<line x1="0" x2="800" y1="' + (base + 18) + '" y2="' + (base + 18) + '" stroke="#C6A875" stroke-opacity=".3"/>');
    } else { /* arcs */
      var ax = 200 + r() * 400, ay = 250 + r() * 250;
      for (var q = 1; q < 16; q++) {
        var rad = q * (26 + r() * 8);
        out.push('<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="' + rad.toFixed(1) + '" fill="none" stroke="' + (q === 4 ? 'url(#' + id + 'l)' : '#C6A875') + '" stroke-width="' + (q === 4 ? 1.6 : 1) + '" stroke-opacity="' + (q === 4 ? .9 : (.32 - q * .015)).toFixed(2) + '"' + (q % 3 === 0 ? ' stroke-dasharray="2 6"' : '') + '/>');
      }
      out.push('<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="4" fill="#E8CB86"/>');
    }
    out.push('</svg>');
    return out.join('');
  }
  function plateHTML(opts) {
    var html = '';
    if (opts.image) {
      html += '<img src="' + esc(opts.image) + '" alt="' + esc(opts.alt || '') + '" loading="lazy" decoding="async">';
    } else {
      html += plateSVG(opts.seed || 'nr', opts.variant);
    }
    if (opts.numeral) html += '<span class="plate__numeral" aria-hidden="true">' + esc(opts.numeral) + '</span>';
    if (opts.caption) html += '<span class="plate__caption">' + esc(opts.caption) + '</span>';
    if (opts.image && opts.credit) html += '<span class="plate__credit">' + esc(opts.credit) + '</span>';
    return html;
  }
  function fillPlate(el) {
    var d = el.dataset;
    el.innerHTML = plateHTML({ seed: d.seed, variant: d.variant, numeral: d.numeral, caption: d.caption, image: d.image, alt: d.alt, credit: d.credit });
    if (d.image) el.classList.add('has-photo');
  }
  $$('[data-plate]').forEach(fillPlate);

  /* City slideshow: changes every five seconds while it is on screen.
     Choosing a city, or the pause button, stops it. With reduced motion it
     never moves by itself. */
  $$('[data-slides]').forEach(function (root) {
    var imgs = $$('img', root), now = 0, timer = 0, seen = false, held = false, playing = !reduceMotion;
    if (imgs.length < 2) return;
    root.insertAdjacentHTML('beforeend', '<div class="slides__bar">' + imgs.map(function (im) {
      return '<button class="slides__city" type="button"><span>' + esc(im.getAttribute('data-city')) + '</span></button>';
    }).join('') + '<button class="slides__pause" type="button"><i aria-hidden="true"></i></button></div>');
    var tabs = $$('.slides__city', root), pause = $('.slides__pause', root);
    function show(i) {
      now = i;
      imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === i); im.setAttribute('aria-hidden', String(k !== i)); });
      tabs.forEach(function (b, k) { b.classList.toggle('is-active', k === i); b.setAttribute('aria-pressed', String(k === i)); });
    }
    function run() {
      clearInterval(timer); timer = 0;
      if (playing && seen && !held && !document.hidden) timer = setInterval(function () { show((now + 1) % imgs.length); }, 5000);
      pause.classList.toggle('is-paused', !playing);
      pause.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
    }
    tabs.forEach(function (b, k) { b.addEventListener('click', function () { playing = false; show(k); run(); }); });
    pause.addEventListener('click', function () { playing = !playing; run(); });
    root.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { held = true; run(); } });
    root.addEventListener('pointerleave', function () { held = false; run(); });
    document.addEventListener('visibilitychange', run);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(); }, { threshold: .3 }).observe(root);
    else seen = true;
    show(0); run();
  });

  /* Page-hero artwork */
  $$('[data-hero-art]').forEach(function (el) { el.innerHTML = plateSVG(el.getAttribute('data-hero-art'), el.getAttribute('data-variant') || 'converge'); });

  /* ------------------------------------------------------------------------
     Sector index (home and What We Do)
     ------------------------------------------------------------------------ */
  var sectorRoot = $('#sector-index');
  if (sectorRoot && NR.sectors.length) {
    var list = $('.sector-list', sectorRoot);
    var preview = $('.sector-preview', sectorRoot);
    var pPlate = preview && $('.plate', preview);
    var pBody = preview && $('.sector-preview__body', preview);
    list.innerHTML = NR.sectors.map(function (s, i) {
      var n = pad2(i + 1);
      return '<li class="sector-item">' +
        '<button class="sector-btn" type="button" aria-pressed="false" aria-controls="sd-' + s.id + '" data-i="' + i + '">' +
        '<span class="n">' + n + '</span><span class="t">' + esc(s.name) + '</span><span class="plus" aria-hidden="true"></span></button>' +
        '<div class="sector-detail" id="sd-' + s.id + '"><div class="plate">' + plateHTML({ seed: s.id, numeral: n, image: s.image, alt: s.alt, credit: s.credit }) + '</div>' +
        '<p>' + esc(s.summary) + '</p><ul class="tags">' + s.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div></li>';
    }).join('');

    // Phones and tablets: the details slide open and closed under the button
    var slide = function (btn, open) {
      var d = btn.parentNode.querySelector('.sector-detail');
      btn.setAttribute('aria-pressed', String(open));
      if (reduceMotion || !d.animate || window.innerWidth > 980) return;
      var from = d._slide ? d.offsetHeight : open ? 0 : -1;
      if (d._slide) d._slide.cancel();
      d.classList.add('is-sliding');
      var full = d.offsetHeight, shut = { height: '0px', paddingBottom: '0px', opacity: 0 };
      var start = from > 0 ? { height: from + 'px', opacity: 1 } : open ? shut : { height: full + 'px', opacity: 1 };
      var a = d._slide = d.animate([start, open ? { height: full + 'px', opacity: 1 } : shut], { duration: 620, easing: 'cubic-bezier(.16, 1, .3, 1)' });
      a.onfinish = function () {
        d.classList.remove('is-sliding'); d._slide = null;
        // An open item above has closed, so bring the chosen one back if it moved off the top
        if (open && btn.getBoundingClientRect().top < 0) window.scrollTo({ top: window.scrollY + btn.getBoundingClientRect().top - 90, behavior: 'smooth' });
      };
    };
    var current = -1, shown = -1, swapTimer;
    var activate = function (i, fromClick) {
      var btns = $$('.sector-btn', list);
      if (fromClick && i === current && window.innerWidth <= 980) { slide(btns[i], false); current = -1; return; }
      if (i === current && shown === i) return;
      current = i;
      btns.forEach(function (b, k) { if ((b.getAttribute('aria-pressed') === 'true') !== (k === i)) slide(b, k === i); });
      if (!preview || window.innerWidth <= 980) return;
      shown = i;
      var s = NR.sectors[i], n = pad2(i + 1);
      pPlate.classList.add('is-swapping'); pBody.classList.add('is-swapping');
      clearTimeout(swapTimer);
      swapTimer = setTimeout(function () {
        pPlate.innerHTML = plateHTML({ seed: s.id, numeral: n, image: s.image, alt: s.alt, credit: s.credit });
        pPlate.classList.toggle('has-photo', !!s.image);
        pBody.innerHTML = '<div class="sector-preview__num">' + n + ' / ' + pad2(NR.sectors.length) + '</div>' +
          '<h3 class="sector-preview__title h-serif">' + esc(s.name) + '</h3>' +
          '<p class="sector-preview__text">' + esc(s.summary) + '</p>' +
          '<ul class="tags">' + s.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>';
        pPlate.classList.remove('is-swapping'); pBody.classList.remove('is-swapping');
      }, reduceMotion ? 0 : 220);
    };
    list.addEventListener('mouseover', function (e) { var b = e.target.closest('.sector-btn'); if (b && window.innerWidth > 980) activate(+b.dataset.i); });
    list.addEventListener('focusin', function (e) { var b = e.target.closest('.sector-btn'); if (b && window.innerWidth > 980) activate(+b.dataset.i); });
    list.addEventListener('click', function (e) { var b = e.target.closest('.sector-btn'); if (b) activate(+b.dataset.i, true); });
    if (window.innerWidth > 980) activate(0);
    // Crossing into the desktop layout: show the selected sector (or the first) without waiting for a hover.
    var wide = window.matchMedia && matchMedia('(min-width: 981px)');
    var onWide = function (e) { if (e.matches) activate(current >= 0 ? current : 0); };
    if (wide) { if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide); }
  }

  /* ------------------------------------------------------------------------
     Opportunities directory
     ------------------------------------------------------------------------ */
  function oppCard(o) {
    var s = sectorById(o.sector) || { name: o.sector, id: o.sector };
    var n = pad2(sectorIndex(o.sector) + 1);
    var href = 'contact.html?route=' + (o.route || 'business') + (o.ref ? '&ref=' + encodeURIComponent(o.ref) : '');
    return '<li class="card" data-reveal>' +
      '<div class="plate">' + plateHTML({ seed: (o.ref || o.name) + s.id, image: o.image, alt: o.alt, credit: o.credit, numeral: n, caption: o.country || '' }) + '</div>' +
      '<div class="card__body">' +
      '<div class="card__meta"><span>' + esc(s.name) + '</span>' + '</div>' +
      '<h3 class="card__title">' + esc(o.name) + '</h3>' +
      '<p class="card__text">' + esc(o.summary) + '</p>' +
      '<dl class="card__facts">' +
      (o.country ? '<div><dt>Location</dt><dd>' + esc(o.region ? o.region + ', ' + o.country : o.country) + '</dd></div>' : '') +
      '<div><dt>Type</dt><dd>' + esc(o.type) + '</dd></div>' +
      (o.ref ? '<div><dt>Reference</dt><dd>' + esc(o.ref) + '</dd></div>' : '') +
      '</dl>' +
      '<div class="card__foot"><a class="link-cta card__link" href="' + href + '">' + (o.ref ? 'Enquire about this opportunity ' : 'Talk to us about this ') + ARROW + '</a></div>' +
      '</div></li>';
  }
  var oppGrid = $('#opp-grid');
  if (oppGrid) {
    var limit = +oppGrid.getAttribute('data-limit') || 0;
    var oppFilters = $('#opp-filters');
    var renderOpps = function () {
      var items = NR.opportunities.slice();
      if (oppFilters) {
        var fs = $('#f-sector').value, fc = $('#f-country').value, ft = $('#f-type').value;
        items = items.filter(function (o) { return (!fs || o.sector === fs) && (!fc || o.country === fc) && (!ft || o.type === ft); });
        $('#opp-count').textContent = items.length + (items.length === 1 ? ' result' : ' results');
      }
      if (limit) items = items.slice(0, limit);
      oppGrid.innerHTML = items.length ? items.map(oppCard).join('') : '';
      var empty = $('#opp-empty'); if (empty) empty.hidden = items.length > 0;
      observeReveals(oppGrid);
    };
    if (oppFilters) {
      var uniq = function (k) { var seen = {}; return NR.opportunities.map(function (o) { return o[k]; }).filter(function (v) { if (!v || seen[v]) return false; seen[v] = 1; return true; }).sort(); };
      $('#f-sector').innerHTML = '<option value="">All sectors</option>' + NR.sectors.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
      $('#f-country').innerHTML = '<option value="">All countries</option>' + uniq('country').map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
      $('#f-country').parentNode.hidden = !uniq('country').length;
      $('#f-type').innerHTML = '<option value="">All types</option>' + uniq('type').map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
      oppFilters.addEventListener('change', renderOpps);
      var reset = $('#opp-reset');
      if (reset) reset.addEventListener('click', function () { $$('select', oppFilters).forEach(function (s) { s.value = ''; }); renderOpps(); });
    }
    renderOpps();
  }

  /* ------------------------------------------------------------------------
     Insights
     ------------------------------------------------------------------------ */
  function insightCard(a) {
    return '<li class="card" data-reveal>' +
      '<div class="plate">' + plateHTML({ seed: a.id + a.category, image: a.image, alt: a.alt, credit: a.credit }) + '</div>' +
      '<div class="card__body">' +
      '<div class="card__meta"><span>' + esc(a.category) + '</span>' + '</div>' +
      '<h3 class="card__title">' + esc(a.title) + '</h3>' +
      '<p class="card__text">' + esc(a.excerpt) + '</p>' +
      (a.date ? '<div class="card__foot" style="margin-top:24px"><span class="small muted">' + esc(a.date) + (a.read ? ', ' + esc(a.read) : '') + '</span></div>' : '') +
      '</div></li>';
  }
  var insGrid = $('#insight-grid');
  if (insGrid) {
    var insLimit = +insGrid.getAttribute('data-limit') || 0;
    var feat = $('#insight-feature');
    var chipsEl = $('#insight-filters');
    var activeCat = '';
    var renderIns = function () {
      var items = NR.insights.slice();
      if (feat && !activeCat) items = items.filter(function (a) { return !a.featured; });
      if (activeCat) items = items.filter(function (a) { return a.category === activeCat; });
      if (insLimit) items = items.slice(0, insLimit);
      insGrid.innerHTML = items.map(insightCard).join('');
      var empty = $('#insight-empty'); if (empty) empty.hidden = items.length > 0;
      observeReveals(insGrid);
    };
    if (feat) {
      var f = NR.insights.filter(function (a) { return a.featured; })[0];
      if (f) {
        feat.innerHTML = '<div class="plate mask" data-reveal>' + '<div style="position:absolute;inset:0">' + plateHTML({ seed: f.id + 'feature', variant: 'converge', image: f.image, alt: f.alt, credit: f.credit }) + '</div></div>' +
          '<div><div class="card__meta" style="justify-content:flex-start;gap:16px"><span>' + esc(f.category) + '</span>' + '</div>' +
          '<h2 class="display-3">' + esc(f.title) + '</h2><p class="lead muted">' + esc(f.excerpt) + '</p>' +
          (f.date ? '<p class="small muted" style="margin-top:20px">' + esc(f.date) + (f.read ? ', ' + esc(f.read) : '') + '</p>' : '') + '</div>';
      }
    }
    if (chipsEl) {
      var cats = [];
      NR.insights.forEach(function (a) { if (cats.indexOf(a.category) < 0) cats.push(a.category); });
      chipsEl.innerHTML = '<button class="chip" type="button" aria-pressed="true" data-cat="">All</button>' +
        cats.map(function (c) { return '<button class="chip" type="button" aria-pressed="false" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
      chipsEl.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return;
        activeCat = b.getAttribute('data-cat');
        $$('.chip', chipsEl).forEach(function (c) { c.setAttribute('aria-pressed', String(c === b)); });
        renderIns();
      });
    }
    renderIns();
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------------ */
  var io = null;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        (e.target._nrReveal || [e.target]).forEach(function (t) { t.classList.add('is-in'); });
        io.unobserve(e.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  }
  function observeReveals(scope) {
    $$('[data-reveal]:not(.is-in), [data-split]:not(.is-in)', scope).forEach(function (el, i) {
      if (!io) { if (!canObserve) el.classList.add('is-in'); return; } // observed later, once io exists
      if (el.closest('.cards') && !el.style.getPropertyValue('--d')) el.style.setProperty('--d', ((i % 3) * 0.08) + 's');
      // A fully clipped element never counts as intersecting, so masked
      // reveals are triggered by their (unclipped) parent instead.
      if (el.classList.contains('mask') && el.parentElement) {
        var p = el.parentElement;
        (p._nrReveal = p._nrReveal || []).push(el);
        io.observe(p);
        return;
      }
      io.observe(el);
    });
  }
  /* ------------------------------------------------------------------------
     Logo: opening animation (first visit in a session) and the gold glint
     ------------------------------------------------------------------------ */
  var glint = function () {
    $$('.brand').forEach(function (b) { b.classList.remove('is-glinting'); void b.offsetWidth; b.classList.add('is-glinting'); });
  };
  $$('.brand').forEach(function (b) { b.addEventListener('mouseenter', glint); b.addEventListener('focus', glint); });
  var finishIntro = function () {
    root.classList.add('intro-out');
    doc.dispatchEvent(new CustomEvent('nr:intro-done'));
    observeReveals(doc);
    setTimeout(glint, 700);
    setTimeout(function () { root.classList.remove('intro', 'intro-run', 'intro-out'); }, 1100);
    try { sessionStorage.setItem('nr-intro', '1'); } catch (e) {}
  };
  if (root.classList.contains('intro')) {
    var go = function () { requestAnimationFrame(function () { root.classList.add('intro-run'); setTimeout(finishIntro, 2300); }); };
    var started = false, once = function () { if (!started) { started = true; go(); } };
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(once);
    setTimeout(once, 900);
  } else {
    observeReveals(doc);
    setTimeout(glint, 900);
  }

  /* ------------------------------------------------------------------------
     "We connect suppliers with businesses": the two gold words take turns to
     change for as long as the section is on screen. Choosing a word below shows
     it for a little longer, then the changing carries on. With reduced motion
     the words fade instead of sliding.
     ------------------------------------------------------------------------ */
  $$('[data-connect]').forEach(function (el) {
    var slots = $$('.connect__slot', el).map(function (s) { return $$('em', s); });
    var picks = $$('.connect__pick > div', el).map(function (g) { return $$('button', g); });
    var now = [0, 0], turn = 0, timer = 0, onScreen = false;
    function set(g, i) {
      if (i === now[g]) return;
      slots[g].forEach(function (w, k) { w.className = k === i ? 'on' : k === now[g] ? 'off' : ''; });
      picks[g].forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      now[g] = i;
    }
    function next(wait) {
      clearTimeout(timer);
      timer = onScreen ? setTimeout(function () {
        set(turn, (now[turn] + 1) % slots[turn].length);
        turn = 1 - turn;
        next(2400);
      }, wait) : 0;
    }
    picks.forEach(function (group, g) {
      group.forEach(function (b, i) {
        b.addEventListener('click', function () { set(g, i); turn = 1 - g; next(4000); });
      });
    });
    if (!('IntersectionObserver' in window)) { onScreen = true; next(2400); return; }
    new IntersectionObserver(function (entries) {
      onScreen = entries[entries.length - 1].isIntersecting;
      next(1400);
    }).observe(el);
  });

  /* ------------------------------------------------------------------------
     Parallax (subtle) and process timeline progress
     ------------------------------------------------------------------------ */
  var parallax = $$('[data-parallax]');
  var process = $('.process');
  var steps = process ? $$('.step', process) : [];
  if ((parallax.length || process) && !reduceMotion) {
    var raf = null;
    var update = function () {
      raf = null;
      var vh = window.innerHeight;
      parallax.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var k = parseFloat(el.getAttribute('data-parallax')) || 0.1;
        var c = (r.top + r.height / 2 - vh / 2);
        el.style.transform = 'translate3d(0,' + (c * -k).toFixed(1) + 'px,0)';
      });
      if (process) {
        var pr = process.getBoundingClientRect();
        var p = Math.min(1, Math.max(0, (vh * 0.78 - pr.top) / (pr.height + vh * 0.2)));
        process.style.setProperty('--progress', p.toFixed(3));
        steps.forEach(function (s, i) { s.classList.toggle('is-active', p >= i / steps.length + 0.02); });
      }
    };
    var req = function () { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    update();
  } else if (process) {
    process.style.setProperty('--progress', '1');
    steps.forEach(function (s) { s.classList.add('is-active'); });
  }

  /* ------------------------------------------------------------------------
     Contact: four enquiry forms, built from one list of fields
     ------------------------------------------------------------------------ */
  var contactRoot = $('#enquiry');
  if (contactRoot) {
    var sectorOptions = NR.sectors.map(function (s) { return { v: s.name, l: s.name }; });
    var COMMON_A = [
      { n: 'name', l: 'Full name', t: 'text', req: true, ac: 'name' },
      { n: 'email', l: 'Email', t: 'email', req: true, ac: 'email' },
      { n: 'phone', l: 'Phone or WhatsApp', t: 'tel', ac: 'tel', opt: true },
      { n: 'country', l: 'Country of residence', t: 'text', req: true, ac: 'country-name' }
    ];
    var ROUTES = {
      business: {
        tab: 'Goods & services', no: '01',
        title: 'Request goods or services',
        intro: 'For individuals, businesses, organisations and institutions. Tell us what you need and we will reply with how we can help.',
        fields: COMMON_A.concat([
          { n: 'company', l: 'Company or organisation', t: 'text', opt: true, ac: 'organization' },
          { n: 'clientType', l: 'I am enquiring as', t: 'select', req: true, o: ['Individual', 'Business', 'Organisation', 'Institution'] },
          { n: 'sector', l: 'Service needed', t: 'select', req: true, o: sectorOptions.map(function (s) { return s.l; }).concat(['Other']) },
          { n: 'website', l: 'Website', t: 'url', opt: true, ac: 'url' },
          { n: 'message', l: 'What do you need?', t: 'textarea', req: true, full: true }
        ])
      },
      supplier: {
        tab: 'Suppliers', no: '02',
        title: 'Become a supplier',
        intro: 'For manufacturers, wholesalers, producers, contractors and service providers. Tell us what you supply and we will contact you when it fits what our customers need.',
        fields: COMMON_A.concat([
          { n: 'company', l: 'Company or organisation', t: 'text', req: true, ac: 'organization' },
          { n: 'supplierType', l: 'Supplier type', t: 'select', req: true, o: ['Manufacturer', 'Wholesaler or distributor', 'Importer or exporter', 'Farmer or producer', 'Contractor', 'Service provider', 'Other'] },
          { n: 'sectors', l: 'Industries you supply', t: 'chips', o: sectorOptions, opt: true, full: true },
          { n: 'area', l: 'Where can you deliver?', t: 'select', opt: true, o: ['Zimbabwe', 'South Africa', 'United Kingdom', 'Southern Africa (SADC)', 'Several regions'] },
          { n: 'website', l: 'Website', t: 'url', opt: true, ac: 'url' },
          { n: 'message', l: 'What do you supply?', t: 'textarea', req: true, full: true }
        ])
      },
      project: {
        tab: 'Businesses & projects', no: '03',
        title: 'Introduce a business or project',
        intro: 'For owners looking for suppliers, buyers, services or partners. We will review your details and reply either way. Submitting this form does not guarantee any outcome.',
        fields: COMMON_A.concat([
          { n: 'project', l: 'Business or project name', t: 'text', req: true },
          { n: 'sector', l: 'Sector', t: 'select', req: true, o: sectorOptions.map(function (s) { return s.l; }).concat(['Other']) },
          { n: 'location', l: 'Location', t: 'text', req: true, hint: 'Town or region, and country.' },
          { n: 'stage', l: 'Stage', t: 'select', req: true, o: ['Concept', 'Start-up', 'Established business', 'Expansion', 'Feasibility', 'Permitting and approvals', 'Ready to build', 'Under construction', 'Operating'] },
          { n: 'size', l: 'Estimated project value (USD)', t: 'select', opt: true, o: ['Prefer to discuss', 'Under 250,000', '250,000 to 1 million', '1 million to 10 million', 'Over 10 million'] },
          { n: 'seeking', l: 'What are you looking for?', t: 'chips', o: ['Goods or materials', 'Services or contractors', 'Buyers or customers', 'Suppliers', 'Strategic partner', 'Business advice'].map(function (x) { return { v: x, l: x }; }), opt: true, full: true },
          { n: 'message', l: 'Summary', t: 'textarea', req: true, full: true }
        ])
      },
      partner: {
        tab: 'Strategic partners', no: '04',
        title: 'Partner with us',
        intro: 'For distributors, logistics partners, professional advisers, industry specialists and business development partners.',
        fields: COMMON_A.concat([
          { n: 'organisation', l: 'Organisation', t: 'text', req: true, ac: 'organization' },
          { n: 'partnerType', l: 'Partner type', t: 'select', req: true, o: ['Distributor or reseller', 'Logistics partner', 'Professional adviser', 'Industry specialist', 'Business development partner', 'Other'] },
          { n: 'area', l: 'Area of collaboration', t: 'chips', o: sectorOptions, opt: true, full: true },
          { n: 'message', l: 'How would you like to work together?', t: 'textarea', req: true, full: true }
        ])
      }
    };

    var fieldHTML = function (route, f) {
      var id = route + '-' + f.n, cls = 'field' + (f.full || f.t === 'textarea' ? ' full' : '');
      var lab = esc(f.l) + (f.opt ? ' <span class="opt">(optional)</span>' : '');
      var req = f.req ? ' required aria-required="true"' : '';
      var hint = f.hint ? '<p class="hint" id="' + id + '-hint">' + esc(f.hint) + '</p>' : '';
      var desc = ' aria-describedby="' + id + '-err' + (f.hint ? ' ' + id + '-hint' : '') + '"';
      var err = '<p class="err" id="' + id + '-err" aria-live="polite"></p>';
      if (f.t === 'chips') {
        return '<fieldset class="' + cls + '"><legend>' + lab + '</legend><div class="check-chips">' +
          f.o.map(function (o, i) { return '<label><input type="checkbox" name="' + f.n + '" value="' + esc(o.v) + '"><span>' + esc(o.l) + '</span></label>'; }).join('') +
          '</div>' + hint + '</fieldset>';
      }
      var control;
      if (f.t === 'select') {
        control = '<select id="' + id + '" name="' + f.n + '"' + req + desc + '><option value="">Select…</option>' +
          f.o.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>';
      } else if (f.t === 'textarea') {
        control = '<textarea id="' + id + '" name="' + f.n + '" rows="5"' + req + desc + '></textarea>';
      } else {
        control = '<input id="' + id + '" name="' + f.n + '" type="' + f.t + '"' + (f.ac ? ' autocomplete="' + f.ac + '"' : '') + req + desc + '>';
      }
      return '<div class="' + cls + '"><label for="' + id + '">' + lab + '</label>' + control + hint + err + '</div>';
    };

    var keys = Object.keys(ROUTES);
    var tabsHTML = '<div class="tabs" role="tablist" aria-label="Enquiry type">' + keys.map(function (k, i) {
      return '<button class="tab" role="tab" type="button" id="tab-' + k + '" aria-controls="panel-' + k + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-route="' + k + '"><small>' + ROUTES[k].no + '</small>' + ROUTES[k].tab + '</button>';
    }).join('') + '</div>';
    var panelsHTML = keys.map(function (k, i) {
      var R = ROUTES[k];
      return '<section class="tabpanel" role="tabpanel" id="panel-' + k + '" aria-labelledby="tab-' + k + '"' + (i ? ' hidden' : '') + '>' +
        '<div class="tabpanel__intro"><h2>' + esc(R.title) + '</h2><p class="muted">' + esc(R.intro) + '</p></div>' +
        '<form class="enquiry-form form-grid" data-route="' + k + '" novalidate>' +
        R.fields.map(function (f) { return fieldHTML(k, f); }).join('') +
        '<div class="field full"><label class="consent"><input type="checkbox" name="consent" required aria-required="true" aria-describedby="' + k + '-consent-err"><span>I understand that an enquiry is not a contract and does not guarantee supply or any particular outcome. I agree to be contacted about this enquiry.</span></label><p class="err" id="' + k + '-consent-err" aria-live="polite"></p></div>' +
        '<div class="form-foot full"><p class="small muted">All fields are required unless marked optional.</p><button class="btn btn--solid" type="submit">Send enquiry ' + ARROW + '</button></div>' +
        '</form>' +
        '<div class="form-status" role="status" tabindex="-1" hidden></div>' +
        '</section>';
    }).join('');
    contactRoot.innerHTML = tabsHTML + panelsHTML;

    var tabs = $$('.tab', contactRoot);
    var selectTab = function (k, focus) {
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-route') === k;
        t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      keys.forEach(function (key) { $('#panel-' + key).hidden = key !== k; });
    };
    contactRoot.addEventListener('click', function (e) { var t = e.target.closest('.tab'); if (t) selectTab(t.getAttribute('data-route')); });
    $('.tabs', contactRoot).addEventListener('keydown', function (e) {
      var i = tabs.indexOf(doc.activeElement); if (i < 0) return;
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (n === null) return;
      e.preventDefault(); selectTab(tabs[(n + tabs.length) % tabs.length].getAttribute('data-route'), true);
    });

    // Prefill from URL, e.g. contact.html?route=business&ref=NR-001
    var params = new URLSearchParams(location.search);
    var routeParam = params.get('route');
    if (routeParam && keys.indexOf(routeParam) !== -1) selectTab(routeParam);
    var refParam = params.get('ref');
    if (refParam) { var refInput = $('.tabpanel:not([hidden]) textarea[name="message"]', contactRoot); if (refInput) refInput.value = 'Reference: ' + refParam.slice(0, 40) + '\n'; }
    $$('[data-route-link]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var k = a.getAttribute('data-route-link');
        if (keys.indexOf(k) !== -1) { e.preventDefault(); selectTab(k, true); $('#enquiry').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }
      });
    });

    var emailOK = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); };
    var urlOK = function (v) { return !v || /^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(v); };
    var setErr = function (input, msg) {
      var wrap = input.closest('.field');
      var errEl = wrap && wrap.querySelector('.err');
      if (wrap) wrap.classList.toggle('has-error', !!msg);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (errEl) errEl.textContent = msg || '';
    };
    var validate = function (form) {
      var first = null;
      $$('input, select, textarea', form).forEach(function (el) {
        if (el.type === 'checkbox' && el.name !== 'consent') return;
        var v = el.type === 'checkbox' ? el.checked : el.value.trim();
        var msg = '';
        if (el.required && !v) msg = el.name === 'consent' ? 'Please confirm you have read this.' : 'This field is required.';
        else if (el.type === 'email' && v && !emailOK(v)) msg = 'Enter a valid email address.';
        else if (el.type === 'url' && !urlOK(v)) msg = 'Enter a valid web address.';
        setErr(el, msg);
        if (msg && !first) first = el;
      });
      return first;
    };
    contactRoot.addEventListener('input', function (e) {
      var el = e.target; if (el.getAttribute('aria-invalid') === 'true') {
        var ok = el.type === 'checkbox' ? el.checked : (el.type === 'email' ? emailOK(el.value.trim()) : !!el.value.trim());
        if (ok) setErr(el, '');
      }
    });
    contactRoot.addEventListener('change', function (e) { var el = e.target; if (el.name === 'consent' && el.checked) setErr(el, ''); if (el.tagName === 'SELECT' && el.value) setErr(el, ''); });

    contactRoot.addEventListener('submit', function (e) {
      var form = e.target.closest('.enquiry-form'); if (!form) return;
      e.preventDefault();
      var bad = validate(form);
      if (bad) { bad.focus(); return; }
      var R = ROUTES[form.getAttribute('data-route')];
      var lines = ['Enquiry type: ' + R.tab, ''];
      R.fields.forEach(function (f) {
        var val;
        if (f.t === 'chips') val = $$('input[name="' + f.n + '"]:checked', form).map(function (c) { return c.value; }).join(', ');
        else val = (form.elements[f.n] && form.elements[f.n].value || '').trim();
        if (val) lines.push(f.l + ': ' + val);
      });
      var text = lines.join('\n');
      var status = form.nextElementSibling;
      var to = (NR.site && NR.site.email) || '';
      var who = (form.elements.name.value || '').trim().split(' ')[0];
      if (to) {
        var subject = 'Website enquiry: ' + R.tab + ' (' + (form.elements.name.value || '').trim() + ')';
        var href = 'mailto:' + encodeURIComponent(to) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
        status.innerHTML = '<h3>Thank you' + (who ? ', ' + esc(who) : '') + '.</h3><p>Your email app should now open with this enquiry ready to send to the Ngadya Reigns Group team. Your enquiry has not been sent until you press send there.</p><p><a class="link-cta" href="' + href + '">Open it again ' + ARROW + '</a></p><details style="margin-top:16px"><summary class="small">Show enquiry summary</summary><pre style="white-space:pre-wrap;font:14px/1.6 var(--sans);margin-top:12px">' + esc(text) + '</pre></details>';
        window.location.href = href;
      } else {
        status.innerHTML = '<h3>Your enquiry was not sent</h3><p>Please call or WhatsApp us instead.</p><details open style="margin-top:16px"><summary class="small">Show enquiry summary</summary><pre style="white-space:pre-wrap;font:14px/1.6 var(--sans);margin-top:12px">' + esc(text) + '</pre></details>';
      }
      status.hidden = false; status.focus();
    });
  }

  /* Footer year */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Contact links: the page shows labels ("Call Harare", "Email us"), and
     content.js decides where each one points. Only the link target changes. */
  var siteInfo = NR.site || {};
  $$('[data-site]').forEach(function (el) {
    var k = el.getAttribute('data-site'), v = siteInfo[k];
    if (!v) return;
    var a = el.tagName === 'A' ? el : el.querySelector('a');
    if (!a) return;
    if (k === 'email') a.href = 'mailto:' + v;
    else if (k === 'whatsapp') a.href = 'https://wa.me/' + v.replace(/\D/g, '');
    else if (k.indexOf('phone') === 0) a.href = 'tel:' + v.replace(/[^\d+]/g, '');
  });
})();
