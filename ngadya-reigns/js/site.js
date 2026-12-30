/* ==========================================================================
   Ngadya Reigns Investments: site behaviour
   Plain JavaScript, no dependencies. Every feature checks that its elements
   exist, so one file serves every page. There are no scroll effects.
   ========================================================================== */
(function () {
  'use strict';

  var NR = window.NR || { site: {}, places: [], sectors: [], opportunities: [], insights: [] };
  var doc = document;
  var body = doc.body;
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  var ARROW = '<svg class="arrow" height="10" aria-hidden="true" focusable="false"><line x1="0" y1="5" x2="100%" y2="5" stroke="currentColor" stroke-width="1"/><svg x="100%" y="0" overflow="visible"><path d="M-4.5 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1"/></svg></svg>';
  var DIAG = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M1.5 10.5l9-9M3.5 1.5h7v7" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';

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

  /* Current page in navigation */
  var page = body.getAttribute('data-page');
  $$('[data-nav]').forEach(function (a) {
    if (a.getAttribute('data-nav') === page) a.setAttribute('aria-current', 'page');
  });

  /* ------------------------------------------------------------------------
     Menu: a panel that drops from the top, centred under the Menu button
     ------------------------------------------------------------------------ */
  var toggle = $('.menu-toggle');
  var menu = $('#site-menu');
  if (toggle && menu) {
    var outside = [$('main'), $('.site-footer'), $('.site-header')];
    var lastFocus = null, focusTimer = 0;
    var setMenu = function (open) {
      clearTimeout(focusTimer);
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      outside.forEach(function (el) { if (el) { if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert'); } });
      if (open) {
        lastFocus = doc.activeElement;
        var first = $('.menu__close', menu);
        focusTimer = setTimeout(function () { if (first) first.focus(); }, 50);
      } else if (lastFocus && lastFocus.focus) {
        lastFocus.focus();
      }
    };
    toggle.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('[data-menu-close]') || e.target.closest('a')) setMenu(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     Logo: a gold glint crosses the crown on load and on hover
     ------------------------------------------------------------------------ */
  var glint = function () {
    $$('.brand').forEach(function (b) { b.classList.remove('is-glinting'); void b.getBoundingClientRect(); b.classList.add('is-glinting'); });
  };
  $$('.brand').forEach(function (b) { b.addEventListener('mouseenter', glint); b.addEventListener('focus', glint); });
  var html = doc.documentElement;
  if (!reduceMotion) setTimeout(glint, html.classList.contains('nr-intro') ? 3500 : html.classList.contains('nr-arrive') ? 1000 : 700);

  /* ------------------------------------------------------------------------
     Intro (first page of a session): a click or any key lifts it early
     ------------------------------------------------------------------------ */
  if (html.classList.contains('nr-intro')) {
    var skipIntro = function () {
      html.classList.add('nr-intro-out');
      doc.removeEventListener('keydown', skipIntro);
    };
    var introEl = $('.nr-cover');
    if (introEl) introEl.addEventListener('click', skipIntro);
    doc.addEventListener('keydown', skipIntro);
  }

  /* ------------------------------------------------------------------------
     Page curtain: links to other pages of the site rise a curtain first;
     the next page lifts it off (classes set in <head>)
     ------------------------------------------------------------------------ */
  if (!reduceMotion) {
    doc.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      var url;
      try { url = new URL(a.getAttribute('href'), location.href); } catch (err) { return; }
      if (url.origin !== location.origin || !/(\.html|\/)$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // a jump within this page
      e.preventDefault();
      try { sessionStorage.setItem('nr-nav', '1'); } catch (err) {}
      html.classList.remove('nr-arrive');
      html.classList.add('nr-leave');
      setTimeout(function () { location.href = url.href; }, 480);
      // If the browser stays on this page (blocked or very slow), give the page back
      setTimeout(function () { html.classList.remove('nr-leave'); }, 6000);
    });
    // Back/forward cache: a restored page must not stay covered
    window.addEventListener('pageshow', function (e) { if (e.persisted) html.classList.remove('nr-leave', 'nr-arrive', 'nr-intro'); });
  }

  /* ------------------------------------------------------------------------
     Content fades up as it comes into view, once
     ------------------------------------------------------------------------ */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting || en.boundingClientRect.bottom <= 0) reveal(en.target); });
    }, { rootMargin: '0px 0px -8% 0px' });
    var pending = [];
    var reveal = function (el) {
      var k = pending.indexOf(el); if (k === -1) return;
      pending.splice(k, 1); revealIO.unobserve(el);
      el.classList.add('is-in');
      // Once in, hand the element back its own transitions (hover states and so on)
      setTimeout(function () { el.classList.remove('sr', 'is-in'); el.style.removeProperty('--i'); }, 2200);
    };
    var mark = function (el, i) { el.classList.add('sr'); el.style.setProperty('--i', i); pending.push(el); revealIO.observe(el); };
    // A fast jump (End key, a link to #leadership) can pass content without it ever being in view:
    // show anything that is already above the bottom of the screen
    var sweepQueued = false;
    window.addEventListener('scroll', function () {
      if (sweepQueued || !pending.length) return;
      sweepQueued = true;
      requestAnimationFrame(function () {
        sweepQueued = false;
        pending.slice().forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight) reveal(el); });
      });
    }, { passive: true });
    $$('main > section:not(.hero):not(.page-title) > .container').forEach(function (c) {
      Array.prototype.forEach.call(c.children, function (el, i) {
        var d = getComputedStyle(el).display;
        // Lists of cards or columns reveal one item after another
        if (el.children.length >= 2 && el.children.length <= 12 && /grid|flex/.test(d) && !el.querySelector('canvas, .particle-media')) {
          Array.prototype.forEach.call(el.children, function (k, j) { mark(k, Math.min(i + j, 6)); });
        } else mark(el, Math.min(i, 3));
      });
    });
    $$('.footer-tagline, .footer-mark').forEach(function (el) { mark(el, 0); });
  }

  /* ------------------------------------------------------------------------
     Particle images. Each .particle-media holds plain <img> fallbacks; when
     WebGL2 is available (and motion is allowed) a canvas draws the active
     image as particles on top of them.
     ------------------------------------------------------------------------ */
  function particleMedia(media, sources, alts, active) {
    var imgs = $$('img', media);
    if (!imgs.length) {
      media.insertAdjacentHTML('beforeend', sources.map(function (src, i) {
        return '<img src="' + esc(src) + '" alt="" decoding="async"' + (i === active ? ' class="is-active"' : ' loading="lazy"') + '>';
      }).join(''));
      imgs = $$('img', media);
    }
    var label = function (i) { var l = alts[i] || media.getAttribute('data-label') || ''; if (l) { media.setAttribute('role', 'img'); media.setAttribute('aria-label', l); } };
    label(active);
    var show = function (i) { imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === i); }); label(i); };
    var ctl = { setActive: show };
    if (reduceMotion || !window.NRParticles) return ctl;
    var canvas = doc.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    media.appendChild(canvas);
    var fallBack = function () { if (api) api.destroy(); api = null; canvas.remove(); media.classList.remove('is-live'); };
    var api = NRParticles.create(canvas, { sources: sources, active: active, onLost: function () { fallBack(); } });
    if (!api) { canvas.remove(); return ctl; }
    api.ready.then(function () { if (api) media.classList.add('is-live'); }, fallBack);
    ctl.setActive = function (i) { show(i); if (api) api.setActive(i); };
    return ctl;
  }

  /* Home hero: the crown */
  $$('.hero__media[data-particles]').forEach(function (media) {
    particleMedia(media, (media.getAttribute('data-sources') || '').split(',').filter(Boolean), [], 0);
  });

  /* "Where we work": the particle image follows the selected place */
  $$('[data-places]').forEach(function (root) {
    var places = NR.places || [];
    var list = $('.places__list', root), media = $('.places__media', root);
    if (!places.length || !list || !media) return;
    list.innerHTML = places.map(function (p, i) {
      return '<li class="place' + (i ? '' : ' is-active') + '"><span class="place__bar place__bar--top" aria-hidden="true"></span>' +
        '<button class="place__trigger" type="button" aria-pressed="' + (i === 0) + '" data-i="' + i + '">' + esc(p.name) + '</button>' +
        '<p class="place__body">' + esc(p.text) + '</p><span class="place__bar place__bar--bottom" aria-hidden="true"></span></li>';
    }).join('');
    var ctl = particleMedia(media, places.map(function (p) { return p.image; }), places.map(function (p) { return p.alt || p.name; }), 0);
    var current = 0;
    var select = function (i) {
      if (i === current) return;
      current = i;
      $$('.place', list).forEach(function (li, k) {
        li.classList.toggle('is-active', k === i);
        $('.place__trigger', li).setAttribute('aria-pressed', String(k === i));
      });
      ctl.setActive(i);
    };
    list.addEventListener('click', function (e) { var b = e.target.closest('.place__trigger'); if (b) select(+b.getAttribute('data-i')); });
    list.addEventListener('focusin', function (e) { var b = e.target.closest('.place__trigger'); if (b) select(+b.getAttribute('data-i')); });
    var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fine) list.addEventListener('mouseover', function (e) { var li = e.target.closest('.place'); if (li) select($$('.place', list).indexOf(li)); });
  });

  /* ------------------------------------------------------------------------
     Tiles: generated monochrome line artwork (after the chevron coursing of
     Great Zimbabwe), or a photo when one is configured
     ------------------------------------------------------------------------ */
  var tileCount = 0;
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
  function tileSVG(seed, variant) {
    var r = rng(seed), W = 800, H = 600, out = [];
    tileCount++;
    var v = variant || ['coursing', 'converge', 'peaks', 'coursing', 'arcs'][Math.floor(r() * 5)];
    out.push('<svg class="plate-art" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" fill="none" stroke="currentColor">');
    var rot = (r() * 24 - 12).toFixed(1);
    if (v === 'coursing') {
      out.push('<g transform="rotate(' + rot + ' 400 300)">');
      var step = 18 + r() * 14;
      for (var y = -200; y < H + 200; y += step) out.push('<line x1="-200" x2="1000" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke-opacity=".07"/>');
      var bands = 2 + Math.floor(r() * 3);
      for (var b = 0; b < bands; b++) {
        var by = 80 + r() * 440, amp = 8 + r() * 16, per = 30 + r() * 40;
        out.push('<polyline points="' + zigzag(by, amp, per, -200, 1000) + '" stroke-width="' + (1 + r() * 1.2).toFixed(2) + '" stroke-opacity="' + (.35 + r() * .4).toFixed(2) + '"/>');
        if (r() > .5) out.push('<polyline points="' + zigzag(by + amp * 2.6, amp, per, -200, 1000) + '" stroke-opacity=".18"/>');
      }
      out.push('</g>');
    } else if (v === 'converge') {
      var fx = 480 + r() * 200, fy = 200 + r() * 200, n = 26 + Math.floor(r() * 16);
      for (var i = 0; i < n; i++) {
        var sy = -80 + (i / (n - 1)) * 760, ey = fy + (r() - .5) * 20;
        out.push('<path d="M-20 ' + sy.toFixed(1) + ' C ' + (fx * .45).toFixed(1) + ' ' + sy.toFixed(1) + ', ' + (fx * .7).toFixed(1) + ' ' + ey.toFixed(1) + ', ' + fx.toFixed(1) + ' ' + ey.toFixed(1) + ' S ' + (W + 40) + ' ' + (fy + (i - n / 2) * 6).toFixed(1) + ', ' + (W + 60) + ' ' + (fy + (i - n / 2) * 9).toFixed(1) + '" stroke-width=".9" stroke-opacity="' + (.08 + r() * .35).toFixed(2) + '"/>');
      }
      out.push('<circle cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="3" fill="currentColor" stroke="none"/><circle cx="' + fx.toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="22" stroke-opacity=".3"/>');
    } else if (v === 'peaks') {
      var cx = 300 + r() * 200, base = 470 + r() * 80, k = 9 + Math.floor(r() * 6);
      for (var j = 0; j < k; j++) {
        var s = 1 + j * .32, w = 90 * s, h = 120 * s;
        var d = 'M' + (cx - w) + ' ' + base + ' L' + (cx - w) + ' ' + (base - h * .62) + ' L' + (cx - w * .4) + ' ' + (base - h * .3) + ' L' + cx + ' ' + (base - h) + ' L' + (cx + w * .4) + ' ' + (base - h * .3) + ' L' + (cx + w) + ' ' + (base - h * .62) + ' L' + (cx + w) + ' ' + base;
        out.push('<path d="' + d + '" stroke-width="' + (j === 0 ? 1.6 : 1) + '" stroke-opacity="' + (j === 0 ? .8 : Math.max(.05, .4 - j * .035)).toFixed(2) + '"/>');
      }
      out.push('<line x1="0" x2="800" y1="' + (base + 18) + '" y2="' + (base + 18) + '" stroke-opacity=".25"/>');
    } else {
      var ax = 200 + r() * 400, ay = 250 + r() * 250;
      for (var q = 1; q < 16; q++) {
        var rad = q * (26 + r() * 8);
        out.push('<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="' + rad.toFixed(1) + '" stroke-width="' + (q === 4 ? 1.4 : 1) + '" stroke-opacity="' + (q === 4 ? .7 : (.26 - q * .012)).toFixed(2) + '"' + (q % 3 === 0 ? ' stroke-dasharray="2 6"' : '') + '/>');
      }
      out.push('<circle cx="' + ax.toFixed(1) + '" cy="' + ay.toFixed(1) + '" r="4" fill="currentColor" stroke="none"/>');
    }
    out.push('</svg>');
    return out.join('');
  }
  function tileHTML(opts) {
    var html = opts.image
      ? '<img src="' + esc(opts.image) + '" alt="' + esc(opts.alt || '') + '" loading="lazy" decoding="async">'
      : tileSVG(opts.seed || 'nr', opts.variant);
    if (opts.numeral) html += '<span class="tile__num" aria-hidden="true">' + esc(opts.numeral) + '</span>';
    if (opts.caption) html += '<span class="tile__caption">' + esc(opts.caption) + '</span>';
    if (opts.image && opts.credit) html += '<span class="tile__credit">' + esc(opts.credit) + '</span>';
    return html;
  }

  /* ------------------------------------------------------------------------
     Sector index (home and What We Do)
     ------------------------------------------------------------------------ */
  var sectorRoot = $('#sector-index');
  if (sectorRoot && NR.sectors.length) {
    var list = $('.sector-list', sectorRoot);
    var preview = $('.sector-preview', sectorRoot);
    var pTile = preview && $('.tile', preview);
    var pBody = preview && $('.sector-preview__body', preview);
    var tagsHTML = function (s) { return '<ul class="tags">' + s.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; };
    list.innerHTML = NR.sectors.map(function (s, i) {
      return '<li class="sector-item">' +
        '<button class="sector-btn" type="button" aria-pressed="false" aria-controls="sd-' + s.id + '" data-i="' + i + '">' +
        '<span class="n">' + pad2(i + 1) + '</span><span class="t">' + esc(s.name) + '</span><span class="plus" aria-hidden="true"></span></button>' +
        '<div class="sector-detail" id="sd-' + s.id + '">' + (s.image ? '<div class="tile">' + tileHTML({ image: s.image, alt: s.alt, credit: s.credit }) + '</div>' : '') + '<p>' + esc(s.summary) + '</p>' + tagsHTML(s) + '</div></li>';
    }).join('');

    var current = -1, shown = -1, swapTimer;
    var activate = function (i, fromClick) {
      var btns = $$('.sector-btn', list);
      if (fromClick && i === current && window.innerWidth <= 980) { btns[i].setAttribute('aria-pressed', 'false'); current = -1; return; }
      if (i === current && shown === i) return;
      current = i;
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      if (!preview || window.innerWidth <= 980) return;
      shown = i;
      var s = NR.sectors[i], n = pad2(i + 1);
      pTile.classList.add('is-swapping'); pBody.classList.add('is-swapping');
      clearTimeout(swapTimer);
      swapTimer = setTimeout(function () {
        pTile.innerHTML = tileHTML({ seed: s.id, numeral: n, image: s.image, alt: s.alt, credit: s.credit });
        pBody.innerHTML = '<div class="sector-preview__num">' + n + ' / ' + pad2(NR.sectors.length) + '</div>' +
          '<h3 class="sector-preview__title">' + esc(s.name) + '</h3>' +
          '<p class="sector-preview__text">' + esc(s.summary) + '</p>' + tagsHTML(s);
        pTile.classList.remove('is-swapping'); pBody.classList.remove('is-swapping');
      }, reduceMotion ? 0 : 200);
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
    var href = 'contact.html?route=investor&ref=' + encodeURIComponent(o.ref);
    return '<li class="card">' +
      '<div class="tile">' + tileHTML({ seed: o.ref + s.id, image: o.image, alt: o.alt, credit: o.credit, numeral: n, caption: o.country }) + '</div>' +
      '<div class="card__body">' +
      '<div class="card__meta"><span>' + esc(s.name) + '</span>' + (o.sample ? '<span class="sample-badge">Sample</span>' : '') + '</div>' +
      '<h3 class="card__title">' + esc(o.name) + '</h3>' +
      '<p class="card__text">' + esc(o.summary) + '</p>' +
      '<dl class="card__facts">' +
      '<div><dt>Location</dt><dd>' + esc(o.region ? o.region + ', ' + o.country : o.country) + '</dd></div>' +
      '<div><dt>Type</dt><dd>' + esc(o.type) + '</dd></div>' +
      '<div><dt>Indicative capital</dt><dd>' + esc(o.capital || 'Disclosed on enquiry') + '</dd></div>' +
      '<div><dt>Reference</dt><dd>' + esc(o.ref) + '</dd></div>' +
      '</dl>' +
      '<div class="card__foot"><a class="more card__link" href="' + href + '">Enquire about this opportunity ' + ARROW + '</a></div>' +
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
        $('#opp-count').textContent = items.length + (items.length === 1 ? ' opportunity' : ' opportunities');
      }
      if (limit) items = items.slice(0, limit);
      oppGrid.innerHTML = items.length ? items.map(oppCard).join('') : '';
      var empty = $('#opp-empty'); if (empty) empty.hidden = items.length > 0;
    };
    if (oppFilters) {
      var uniq = function (k) { var seen = {}; return NR.opportunities.map(function (o) { return o[k]; }).filter(function (v) { if (seen[v]) return false; seen[v] = 1; return true; }).sort(); };
      $('#f-sector').innerHTML = '<option value="">All sectors</option>' + NR.sectors.map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
      $('#f-country').innerHTML = '<option value="">All countries</option>' + uniq('country').map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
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
    return '<li class="card">' +
      '<div class="tile">' + tileHTML({ seed: a.id + a.category, image: a.image, alt: a.alt, credit: a.credit }) + '</div>' +
      '<div class="card__body">' +
      '<div class="card__meta"><span>' + esc(a.category) + '</span>' + (a.sample ? '<span class="sample-badge">Sample</span>' : '') + '</div>' +
      '<h3 class="card__title">' + esc(a.title) + '</h3>' +
      '<p class="card__text">' + esc(a.excerpt) + '</p>' +
      '<div class="card__foot"><span class="t-label muted">' + esc(a.date) + ' · ' + esc(a.read) + '</span></div>' +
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
    };
    if (feat) {
      var f = NR.insights.filter(function (a) { return a.featured; })[0];
      if (f) {
        feat.innerHTML = '<div class="tile">' + tileHTML({ seed: f.id + 'feature', variant: 'converge', image: f.image, alt: f.alt, credit: f.credit }) + '</div>' +
          '<div class="feature__body"><div class="card__meta" style="justify-content:flex-start;gap:16px"><span>' + esc(f.category) + '</span>' + (f.sample ? '<span class="sample-badge">Sample</span>' : '') + '</div>' +
          '<h2 class="t-display-sm">' + esc(f.title) + '</h2><p class="muted">' + esc(f.excerpt) + '</p>' +
          '<p class="t-label muted">' + esc(f.date) + ' · ' + esc(f.read) + '</p></div>';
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
     Contact: four enquiry routes, generated from one schema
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
    var MESSAGE = { n: 'message', l: 'Anything else we should know', t: 'textarea', opt: true, full: true };
    var ROUTES = {
      investor: {
        tab: 'Investors', no: '01',
        title: 'Register investor interest',
        intro: 'Tell us what you look for. We use this only to judge whether an opportunity may be relevant to you, and we will contact you before sharing anything.',
        fields: COMMON_A.concat([
          { n: 'organisation', l: 'Organisation', t: 'text', opt: true, ac: 'organization' },
          { n: 'investorType', l: 'Investor type', t: 'select', req: true, o: ['Private investor', 'High-net-worth individual', 'Family office', 'Institutional investor', 'Diaspora investor', 'International investment partner', 'Other'] },
          { n: 'sectors', l: 'Sectors of interest', t: 'chips', o: sectorOptions, opt: true, full: true },
          { n: 'geography', l: 'Geographic focus', t: 'select', opt: true, o: ['Zimbabwe', 'Southern Africa (SADC)', 'Pan-African', 'Open to all'] },
          { n: 'ticket', l: 'Indicative ticket size (USD)', t: 'select', opt: true, o: ['Prefer to discuss', 'Under 50,000', '50,000 to 250,000', '250,000 to 1 million', '1 million to 5 million', 'Over 5 million'] },
          { n: 'horizon', l: 'Investment horizon', t: 'select', opt: true, o: ['Prefer to discuss', 'Under 2 years', '2 to 5 years', 'Over 5 years'] },
          { n: 'ref', l: 'Opportunity reference', t: 'text', opt: true, hint: 'If you are enquiring about a specific listing.' },
          MESSAGE
        ])
      },
      business: {
        tab: 'Businesses', no: '02',
        title: 'Submit your opportunity',
        intro: 'Introduce your business and what you are looking for. Submitting does not guarantee an introduction or funding. We will review it and reply either way.',
        fields: COMMON_A.concat([
          { n: 'company', l: 'Company name', t: 'text', req: true, ac: 'organization' },
          { n: 'role', l: 'Your role', t: 'text', opt: true, ac: 'organization-title' },
          { n: 'sector', l: 'Sector', t: 'select', req: true, o: sectorOptions.map(function (s) { return s.l; }).concat(['Other']) },
          { n: 'stage', l: 'Business stage', t: 'select', req: true, o: ['Start-up', 'Early revenue', 'Established', 'Expansion', 'Mature'] },
          { n: 'seeking', l: 'What are you seeking?', t: 'chips', o: ['Equity partner', 'Debt or finance introduction', 'Strategic partner', 'Joint venture', 'Buyer or exit', 'Advisers'].map(function (x) { return { v: x, l: x }; }), opt: true, full: true },
          { n: 'amount', l: 'Capital sought (USD)', t: 'select', opt: true, o: ['Prefer to discuss', 'Under 50,000', '50,000 to 250,000', '250,000 to 1 million', '1 million to 5 million', 'Over 5 million'] },
          { n: 'website', l: 'Website', t: 'url', opt: true, ac: 'url' },
          { n: 'message', l: 'Describe the business and the opportunity', t: 'textarea', req: true, full: true }
        ])
      },
      project: {
        tab: 'Project owners', no: '03',
        title: 'Introduce a project',
        intro: 'For developers and owners of projects such as construction, property, mining, agriculture and logistics. Tell us where the project stands today.',
        fields: COMMON_A.concat([
          { n: 'project', l: 'Project name', t: 'text', req: true },
          { n: 'sector', l: 'Project sector', t: 'select', req: true, o: sectorOptions.map(function (s) { return s.l; }).concat(['Other']) },
          { n: 'location', l: 'Project location', t: 'text', req: true, hint: 'Town or region and country.' },
          { n: 'stage', l: 'Project stage', t: 'select', req: true, o: ['Concept', 'Feasibility', 'Permitting and approvals', 'Ready to build', 'Under construction', 'Operating'] },
          { n: 'size', l: 'Estimated project size (USD)', t: 'select', opt: true, o: ['Prefer to discuss', 'Under 250,000', '250,000 to 1 million', '1 million to 10 million', 'Over 10 million'] },
          { n: 'message', l: 'Project summary', t: 'textarea', req: true, full: true }
        ])
      },
      partner: {
        tab: 'Strategic partners', no: '04',
        title: 'Partner with us',
        intro: 'For co-investors, financial institutions, professional advisers, industry specialists and business development partners.',
        fields: COMMON_A.concat([
          { n: 'organisation', l: 'Organisation', t: 'text', req: true, ac: 'organization' },
          { n: 'partnerType', l: 'Partner type', t: 'select', req: true, o: ['Co-investor', 'Financial institution', 'Professional adviser', 'Industry specialist', 'Business development partner', 'Other'] },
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
        '<div class="field full"><label class="consent"><input type="checkbox" name="consent" required aria-required="true" aria-describedby="' + k + '-consent-err"><span>I understand that Ngadya Reigns Investments facilitates introductions and does not provide investment advice or guarantee funding, returns or any outcome. I agree to be contacted about this enquiry.</span></label><p class="err" id="' + k + '-consent-err" aria-live="polite"></p></div>' +
        '<div class="form-foot full"><p>Fields without “optional” are required.</p><button class="wipe-btn" type="submit"><span>Send enquiry</span></button></div>' +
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

    // Prefill from URL, e.g. contact.html?route=investor&ref=SAMPLE-001
    var params = new URLSearchParams(location.search);
    var routeParam = params.get('route');
    if (routeParam && keys.indexOf(routeParam) !== -1) selectTab(routeParam);
    var refParam = params.get('ref');
    if (refParam) { var refInput = $('#investor-ref'); if (refInput) refInput.value = refParam.slice(0, 40); }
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
        status.innerHTML = '<h3>Thank you' + (who ? ', ' + esc(who) : '') + '.</h3><p>Your email app should now open with this enquiry ready to send to the Ngadya Reigns Investments team. Your enquiry has not been sent until you press send there.</p><p><a class="more" href="' + href + '">Open it again ' + ARROW + '</a></p><details><summary>Show enquiry summary</summary><pre>' + esc(text) + '</pre></details>';
        window.location.href = href;
      } else {
        status.innerHTML = '<h3>Preview mode: nothing was sent</h3><p>The form works, but no recipient email address has been set yet. To go live, add one as <code>site.email</code> in <code>js/content.js</code>, or connect a form service.</p><details open><summary>What would have been sent</summary><pre>' + esc(text) + '</pre></details>';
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
