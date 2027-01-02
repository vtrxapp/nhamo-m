/* THE HAVEN — site behaviour and rendering from config.js */
(function () {
  'use strict';
  var C = window.HAVEN, SC = window.HavenScenes;
  var P = !!(C.preview && C.preview.on);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = document.body.getAttribute('data-page');
  document.documentElement.classList.add('js');

  // links within the site skip the splash on the home page
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank') return;
    try { var u = new URL(a.href, location.href); if (u.origin === location.origin && /(^|\/)(index\.html)?$/.test(u.pathname)) sessionStorage.setItem('pk-nosplash', '1'); } catch (err) {}
  });

  // opening splash (home page): hold the name, then wipe up into the hero
  (function () {
    var html = document.documentElement;
    if (!html.classList.contains('splashing')) return;
    var done = false;
    function out() {
      if (done) return; done = true;
      html.classList.add('splash-out');
      setTimeout(function () { html.classList.remove('splashing', 'splash-out'); }, 1100);
    }
    setTimeout(out, 1900);
    ['click', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, out, { once: true, passive: true }); });
  })();

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function has(v) { return v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && !v.length); }
  var TBC = P ? '<span class="tbc">To confirm</span>' : '';
  var SAMPLE = P ? '<span class="sample">Sample copy</span>' : '';
  function store(k, v) { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(k) || 'null'); sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function today(add) { var d = new Date(); d.setDate(d.getDate() + (add || 0)); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parts(s) { var p = String(s).split('-').map(Number); return p.length === 3 && p.every(function (x) { return x > 0; }) ? p : null; }
  function fmtDate(s) {
    var p = parts(s); if (!p) return '';
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }
  function nights(a, b) {
    var x = parts(a), y = parts(b); if (!x || !y) return 0;
    return Math.round((Date.UTC(y[0], y[1] - 1, y[2]) - Date.UTC(x[0], x[1] - 1, x[2])) / 864e5);
  }
  function addDays(s, n) { var p = parts(s); if (!p) return ''; var d = new Date(p[0], p[1] - 1, p[2] + n); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function room(id) { return C.rooms.filter(function (r) { return r.id === id; })[0]; }
  function rate(r) {
    if (!r) return '';
    if (!has(r.rateFrom)) return 'Rate on request';
    var cur = C.stay.currency === 'USD' ? 'US$' : esc(C.stay.currency) + ' ';
    return 'From ' + cur + esc(r.rateFrom) + ' a night';
  }
  function brand() { return esc(C.brand.name); }

  /* An image: a real photo when `src` is set, otherwise a labelled concept drawing. */
  function fig(im, cls, o) {
    o = o || {};
    var concept = !im.src;
    var label = im.label || '';
    var inner = concept ? SC.draw(im.scene, im.tone)
      : '<img src="' + esc(im.src) + '"' + (im.srcset ? ' srcset="' + esc(im.srcset) + '" sizes="' + esc(o.sizes || '(max-width: 760px) 100vw, 60vw') + '"' : '') +
        ' alt="' + esc(im.alt || label) + '" loading="' + (o.eager ? 'eager' : 'lazy') + '" decoding="async"' + (o.eager ? ' fetchpriority="high"' : '') + '>';
    var tag = concept && C.preview.conceptImages ? '<b>Concept image</b>' + (label ? ' · ' : '')
      : (im.concept ? '<b>Reference photo</b>' + (label ? ' · ' : '') : ''); // stock is always labelled, even with preview off
    var cap = o.cap === false ? '' : (tag || label ? '<span class="cap">' + tag + esc(label) + '</span>' : '');
    var a11y = concept && !o.inButton ? ' role="img" aria-label="' + esc('Concept illustration: ' + label) + '"' : '';
    return '<div class="fig soften ' + (cls || '') + '"' + a11y + '><div class="px">' + inner + '</div>' + cap + '</div>';
  }
  function credit(list) {
    var seen = {}, out = [];
    list.forEach(function (im) { if (im && im.credit && !seen[im.credit]) { seen[im.credit] = 1; out.push(im.credit); } });
    return out;
  }

  var ICONS = {
    wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
    car: '<path d="M3 16v-4l2-5h14l2 5v4H3Z"/><path d="M3 12h18"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
    cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
    plate: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.5"/><path d="M2 4v6M2 10v10M22 4c-1.5 1-2 3-2 5s1 2 2 2v9"/>',
    plane: '<path d="M2 16l20-8-6 12-3-5-5-1Z"/><path d="M13 15l3-3"/>',
    bolt: '<path d="M13 2 5 14h6l-1 8 8-12h-6l1-8Z"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>',
    fan: '<rect x="3" y="5" width="18" height="8" rx="1"/><path d="M6 17c1 1 2 1 3 0M11 18c1 1 2 1 3 0M15 17c1 1 2 1 3 0M6 10h12"/>',
    family: '<circle cx="8" cy="6" r="2.5"/><circle cx="17" cy="9" r="2"/><path d="M4 21v-6a4 4 0 0 1 8 0v6M14 21v-4a3 3 0 0 1 6 0v4"/>',
    desk: '<path d="M3 10h18M5 10v10M19 10v10M8 10V5h8v5"/>',
    leaf: '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15Z"/><path d="M5 19 13 11"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="1.5"/><path d="M2 10h20M6 15h4"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || ICONS.leaf) + '</svg>'; }
  function verifiedAmenities() { return C.amenities.filter(function (a) { return a.verified; }); }

  /* ---------- shared chrome ---------- */
  function chrome() {
    $$('[data-brand]').forEach(function (e) { e.textContent = C.brand.name; });
    $$('[data-place]').forEach(function (e) { e.textContent = C.brand.place; });
    $$('[data-greeting]').forEach(function (e) { e.textContent = C.brand.greeting; });

    // letter roll on links and buttons
    $$('[data-roll]').forEach(function (el) {
      var t = el.textContent.trim();
      if (!t) return;
      el.setAttribute('aria-label', el.getAttribute('aria-label') || t);
      el.innerHTML = '<span class="roll" aria-hidden="true">' + t.split('').map(function (c, i) { return '<i style="--i:' + i + '">' + esc(c) + '</i>'; }).join('') + '</span>';
    });

    // header and mobile bar
    var head = $('.site-head'), bar = $('.mbar'), always = document.body.getAttribute('data-head') === 'solid';
    function onScroll() {
      var y = window.scrollY;
      if (head) head.classList.toggle('solid', always || y > 40);
      if (bar) bar.classList.toggle('show', always ? y > 120 : y > window.innerHeight * 0.7);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // full-screen menu
    var menu = $('#menu'), open = $('.menu-btn'), close = $('#menu .close');
    function setMenu(on) {
      if (!menu) return;
      menu.classList.toggle('open', on);
      menu.setAttribute('aria-hidden', on ? 'false' : 'true');
      if (open) open.setAttribute('aria-expanded', on ? 'true' : 'false');
      document.body.style.overflow = on ? 'hidden' : '';
      if (on) { var f = $('a, button', menu); setTimeout(function () { (close || f).focus(); }, 50); } else if (open) open.focus();
    }
    if (open) open.addEventListener('click', function () { setMenu(true); });
    if (close) close.addEventListener('click', function () { setMenu(false); });
    if (menu) {
      $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
      menu.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setMenu(false);
        if (e.key !== 'Tab') return;
        var f = $$('a, button', menu), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      });
    }

    // contact details in footer, menu and mobile bar
    var c = C.contact;
    var wa = c.whatsapp ? 'https://wa.me/' + encodeURIComponent(c.whatsapp.replace(/\D/g, '')) : '';
    $$('[data-contact]').forEach(function (el) {
      var k = el.getAttribute('data-contact'), html = '';
      if (k === 'whatsapp') html = wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp ' + esc(c.phone || '') + '</a>' : 'WhatsApp ' + TBC;
      if (k === 'phone') html = c.phone ? '<a href="tel:' + esc(c.phone.replace(/\s/g, '')) + '">' + esc(c.phone) + '</a>' : 'Phone ' + TBC;
      if (k === 'email') html = c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : 'Email ' + TBC;
      if (k === 'address') html = c.address ? esc(c.address) : (P ? 'Address ' + TBC : '');
      if (k === 'instagram') html = c.instagram ? '<a href="' + esc(c.instagram) + '" target="_blank" rel="noopener">Instagram</a>' : (P ? 'Instagram ' + TBC : '');
      if (k === 'facebook') html = c.facebook ? '<a href="' + esc(c.facebook) + '" target="_blank" rel="noopener">Facebook</a>' : (P ? 'Facebook ' + TBC : '');
      if (!html) { var li = el.closest('li'); if (li) li.remove(); else el.remove(); return; }
      el.innerHTML = html;
    });
    $$('[data-wa]').forEach(function (a) {
      if (wa) { a.href = wa; a.target = '_blank'; a.rel = 'noopener'; }
      else { a.href = 'book.html'; var r = $('.roll', a); if (!r) a.textContent = 'Enquire'; else a.setAttribute('aria-label', 'Enquire'); }
    });
    $$('[data-year]').forEach(function (e) { e.textContent = new Date().getFullYear(); });

    // photo credits for licensed stock
    var cr = credit([].concat(C.hero || [], C.gallery || [], C.experiences || [], C.philosophy || [], C.rooms.reduce(function (a, r) { return a.concat(r.images); }, [])));
    // "Name / Unsplash" credits are grouped: "Reference photos from Unsplash by A, B and others."
    var un = cr.filter(function (c) { return /(^| \/ )Unsplash$/.test(c); });
    var named = un.map(function (c) { return c.replace(/ \/ Unsplash$/, ''); }).filter(function (c) { return c !== 'Unsplash'; });
    var rest = cr.filter(function (c) { return un.indexOf(c) < 0; });
    var parts = [];
    if (un.length) parts.push('Reference photos from Unsplash' + (named.length ? ' by ' + named.map(esc).join(', ') + (named.length < un.length ? ' and others' : '') : '') + '.');
    if (rest.length) parts.push('Photography: ' + rest.map(esc).join(' · ') + '.');
    $$('[data-credits]').forEach(function (e) { if (parts.length) e.innerHTML = parts.join(' '); else e.remove(); });

    // prototype notice: switched off at the client's request (the "To confirm" tags still show)
    if (false && P && store('haven-proto') !== 'off') {
      var n = document.createElement('div');
      n.className = 'proto';
      n.setAttribute('role', 'note');
      n.innerHTML = '<span>Design prototype. Items tagged “To confirm” are placeholders.</span><button type="button" aria-label="Hide prototype notice">×</button>';
      n.querySelector('button').addEventListener('click', function () { n.hidden = true; store('haven-proto', 'off'); });
      document.body.appendChild(n);
    }

    // structured data from config (only known facts)
    var ld = { '@context': 'https://schema.org', '@type': 'LodgingBusiness', name: C.brand.name };
    if (C.brand.siteUrl) ld.url = C.brand.siteUrl;
    if (c.phone) ld.telephone = c.phone;
    if (c.email) ld.email = c.email;
    if (c.address) ld.address = { '@type': 'PostalAddress', streetAddress: c.address, addressCountry: 'ZW' };
    if (C.stay.checkIn) ld.checkinTime = C.stay.checkIn;
    if (C.stay.checkOut) ld.checkoutTime = C.stay.checkOut;
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  /* ---------- motion ---------- */
  function motion() {
    $$('[data-scene]').forEach(function (el) {
      var im = { scene: el.getAttribute('data-scene'), tone: +el.getAttribute('data-tone') || 0, label: el.getAttribute('data-label') || '' };
      var key = el.getAttribute('data-img');
      if (key) { var path = key.split('.'), v = C; path.forEach(function (k) { v = v && v[k]; }); if (v) im = v; }
      el.outerHTML = fig(im, el.className);
    });
    // statement text that lights up word by word as it scrolls through the screen
    $$('.scrub').forEach(function (el) {
      var words = el.textContent.trim().split(/\s+/);
      el.setAttribute('aria-label', el.textContent.trim());
      el.innerHTML = words.map(function (w) { return '<span aria-hidden="true">' + esc(w) + '</span>'; }).join(' ');
      if (reduce) { el.classList.add('done'); return; }
      var spans = $$('span', el), q = false;
      function paint() {
        q = false;
        var r = el.getBoundingClientRect(), vh = innerHeight;
        var p = Math.min(1, Math.max(0, (vh * .9 - r.top) / (r.height + vh * .45)));
        var lit = Math.round(p * spans.length);
        spans.forEach(function (s, i) { s.classList.toggle('on', i < lit); });
      }
      addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(paint); } }, { passive: true });
      paint();
    });
    var rv = $$('.rv, .mask, .wipe, .gd');
    if (reduce || !('IntersectionObserver' in window)) { rv.forEach(function (e) { e.classList.add('in'); }); }
    else {
      var revealer = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revealer.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      rv.forEach(function (e) { revealer.observe(e); });
    }
    if (reduce || !('IntersectionObserver' in window)) return;

    // parallax and corner softening for visible images
    var live = new Set();
    var watcher = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) live.add(e.target); else live.delete(e.target); });
      tick();
    }, { rootMargin: '10% 0px' });
    function watch() { $$('.fig').forEach(function (f) { if (!f.dataset.w) { f.dataset.w = 1; watcher.observe(f); } }); }
    watch();
    var queued = false;
    function frame() {
      queued = false;
      var vh = window.innerHeight;
      live.forEach(function (f) {
        var r = f.getBoundingClientRect();
        var px = f.firstElementChild;
        if (px && px.classList.contains('px') && !f.closest('.lb')) {
          var p = (r.top + r.height / 2 - vh / 2) / vh;
          px.style.transform = 'translate3d(0,' + (-p * r.height * 0.07).toFixed(1) + 'px,0)';
        }
        var k = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6)));
        f.style.setProperty('--rad', (k * 8).toFixed(1) + 'px');
      });
    }
    function tick() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    motion.watch = watch;
  }

  /* ---------- extra motion: titles, counters, growing photo, tour, cursor, marquees ---------- */
  function fx() {
    var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    toTop();
    // big titles rise letter by letter
    $$('h2.giant.mask > span').forEach(function (sp) {
      var t = sp.textContent.trim(), n = 0;
      sp.parentNode.setAttribute('aria-label', t);
      sp.setAttribute('aria-hidden', 'true');
      sp.innerHTML = t.split(' ').map(function (w) {
        return '<span class="wd">' + w.split('').map(function (c) { return '<i style="--c:' + (n++) + '">' + esc(c) + '</i>'; }).join('') + '</span>';
      }).join(' ');
      sp.parentNode.classList.add('letters');
    });
    if (reduce || !('IntersectionObserver' in window)) { tour(false); return; }

    // numbers count up when they come into view
    var nums = [];
    $$('.room-card .chip, .near-v small').forEach(function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), list = [], t;
      while ((t = w.nextNode())) if (/\d/.test(t.nodeValue)) list.push(t);
      list.forEach(function (tn) {
        var f = document.createElement('template');
        f.innerHTML = esc(tn.nodeValue).replace(/\d+/g, function (d) { return '<em class="count" data-to="' + d + '">' + d + '</em>'; });
        tn.parentNode.replaceChild(f.content, tn);
      });
    });
    $$('.count').forEach(function (c) { nums.push(c); });
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        var el = e.target, to = +el.dataset.to, t0 = performance.now();
        (function step(now) {
          var k = Math.min(1, (now - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
          el.textContent = v;
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (c) { c.textContent = '0'; co.observe(c); });

    // the photo after the welcome grows from a framed picture to full width
    var grow = $('.bleed.grow'), gfig = grow && $('.fig', grow);
    function growPaint() {
      if (!gfig) return;
      var r = grow.getBoundingClientRect(), vh = innerHeight;
      var p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.85)));
      var e = 1 - Math.pow(1 - p, 2);
      var ix = ((1 - e) * 14).toFixed(2), iy = ((1 - e) * 10).toFixed(2);
      gfig.style.clipPath = 'inset(' + iy + '% ' + ix + '% round ' + ((1 - e) * 14).toFixed(1) + 'px)';
      var img = $('img', gfig); if (img) img.style.transform = 'scale(' + (1.18 - e * 0.18).toFixed(3) + ')';
    }

    // scroll-driven loops
    var tourPaint = tour(true);
    var lastY = scrollY, speed = 0, q = false;
    var mq = $$('.marquee .track').map(function (t) { return t.getAnimations ? t.getAnimations()[0] : null; }).filter(Boolean);
    var gds = fine ? [] : $$('#good-list .gd'), gAct = null;
    function goodPaint() {
      if (!gds.length) return;
      var mid = innerHeight * 0.5, best = null, bd = innerHeight * 0.22;
      gds.forEach(function (g) { var r = g.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = g; } });
      if (best !== gAct) { if (gAct) gAct.classList.remove('act'); if (best) best.classList.add('act'); gAct = best; }
    }
    function loop() {
      q = false;
      growPaint();
      goodPaint();
      if (tourPaint) tourPaint();
    }
    addEventListener('scroll', function () {
      speed = Math.min(8, speed + Math.abs(scrollY - lastY) / 30); lastY = scrollY;
      if (!q) { q = true; requestAnimationFrame(loop); }
    }, { passive: true });
    var vw0 = innerWidth, vh0 = innerHeight;
    addEventListener('resize', function () {
      if (innerWidth !== vw0 || Math.abs(innerHeight - vh0) > 140) { vw0 = innerWidth; vh0 = innerHeight; if (tourPaint) tourPaint(true); }
      loop();
    });
    loop();
    // marquees speed up while scrolling, then settle
    if (mq.length) (function decay() {
      speed *= 0.92;
      var rate = 1 + speed;
      mq.forEach(function (a) { if (Math.abs(a.playbackRate - rate) > 0.02) a.playbackRate = rate; });
      requestAnimationFrame(decay);
    })();

    // a round "View" label follows the mouse over room and gallery photos
    if (fine) {
      var cur = document.createElement('div'); cur.className = 'cursor-view'; cur.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cur);
      var tx = 0, ty = 0, x = 0, y = 0, on = false, raf = 0;
      function follow() {
        x += (tx - x) * 0.2; y += (ty - y) * 0.2;
        cur.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%)';
        raf = (on || Math.abs(tx - x) > 0.5) ? requestAnimationFrame(follow) : 0;
      }
      $$('.room-card .fig-link, #grid .g').forEach(function (el) {
        el.classList.add('has-cursor');
        el.addEventListener('mouseenter', function (e) {
          cur.textContent = el.classList.contains('g') ? 'Open' : 'View room';
          tx = x = e.clientX; ty = y = e.clientY; on = true; cur.classList.add('on');
          if (!raf) raf = requestAnimationFrame(follow);
        });
        el.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; });
        el.addEventListener('mouseleave', function () { on = false; cur.classList.remove('on'); });
      });
    }
  }

  /* Back to top: appears once you have scrolled a screen down; its ring shows how far down the page you are. */
  function toTop() {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'to-top'; b.setAttribute('aria-label', 'Back to top');
    b.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle class="tt-track" cx="24" cy="24" r="22"/><circle class="tt-ring" cx="24" cy="24" r="22" pathLength="1"/><path class="tt-arrow" d="M24 31V17M18 23l6-6 6 6"/></svg>';
    document.body.appendChild(b);
    var ring = $('.tt-ring', b), q = false, mbar = $('.mbar');
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.proto')) setTimeout(paint, 50); });
    function paint() {
      q = false;
      var max = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, scrollY / max);
      ring.style.strokeDashoffset = (1 - p).toFixed(3);
      b.classList.toggle('show', scrollY > innerHeight * 0.9);
      // sit just above whatever is fixed along the bottom under it (the phone booking bar, the prototype note)
      var br = b.getBoundingClientRect(), floor = innerHeight;
      [mbar && mbar.classList.contains('show') ? mbar : null, $('.proto:not([hidden])'), $('.talk-dock.show')].forEach(function (o) {
        if (!o) return; var r = o.getBoundingClientRect();
        if (r.height && r.right > br.left && r.left < br.right && r.top < floor) floor = r.top;
      });
      b.style.bottom = floor < innerHeight ? (innerHeight - floor + 12) + 'px' : '';
    }
    addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(paint); } }, { passive: true });
    addEventListener('resize', paint);
    b.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      var f = $('.skip') || $('a, button'); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, reduce ? 0 : 700);
    });
    paint();
  }

  /* The tour: pinned and moved sideways by scrolling on wide screens, a swipe carousel on phones. */
  function tour(animate) {
    var sec = $('#tour'), track = $('#tour-track');
    if (!sec || !track) return null;
    var panels = $$('.tp', track), n = $('#tour-n'), bar = $('.tour-bar span', sec);
    function setN(i) { var v = pad(i + 1); if (n.textContent !== v) n.textContent = v; panels.forEach(function (p, k) { p.classList.toggle('on', k === i); }); }
    // carousel mode: follow the swipe
    track.addEventListener('scroll', function () {
      if (sec.classList.contains('pinned')) return;
      var c = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      panels.forEach(function (p, k) { var d = Math.abs(p.offsetLeft + p.offsetWidth / 2 - c); if (d < bd) { bd = d; best = k; } });
      setN(best);
      if (bar) bar.style.transform = 'scaleX(' + ((track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth)) || 0).toFixed(3) + ')';
    }, { passive: true });
    setN(0);
    if (!animate) return null;
    var dist = 0;
    function measure() {
      var pin = true;
      sec.classList.toggle('pinned', pin);
      track.style.transform = '';
      if (!pin) { sec.style.height = ''; return; }
      dist = Math.max(0, track.scrollWidth - innerWidth);
      sec.style.height = (innerHeight + dist) + 'px';
    }
    measure();
    return function paint(remeasure) {
      if (remeasure === true) measure();
      if (!sec.classList.contains('pinned')) return;
      var r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var p = Math.min(1, Math.max(0, -r.top / Math.max(1, dist)));
      track.style.transform = 'translate3d(' + (-p * dist).toFixed(1) + 'px,0,0)';
      if (bar) bar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
      var mid = innerWidth / 2, best = 0, bd = 1e9;
      panels.forEach(function (pn, k) {
        var b = pn.getBoundingClientRect(), c = b.left + b.width / 2, off = (c - mid) / innerWidth;
        var img = pn.firstElementChild.firstElementChild;
        img.style.transform = 'translate3d(' + (-off * 12).toFixed(2) + '%,0,0) scale(' + (1.16 - Math.max(0, 1 - Math.abs(off) * 1.6) * 0.1).toFixed(3) + ')';
        if (Math.abs(c - mid) < bd) { bd = Math.abs(c - mid); best = k; }
      });
      setN(best);
    };
  }

  /* ---------- lightbox ---------- */
  var lb, lbList = [], lbIdx = 0;
  function lightbox(list, i) {
    if (!lb) {
      lb = document.createElement('dialog');
      lb.className = 'lb';
      lb.setAttribute('aria-label', 'Photo viewer');
      lb.innerHTML = '<div class="bar"><span class="count" aria-live="polite"></span><button type="button" class="x">Close</button></div><div class="stage"></div><div class="ctl"><button type="button" class="prev" aria-label="Previous photo">←</button><button type="button" class="next" aria-label="Next photo">→</button></div>';
      document.body.appendChild(lb);
      $('.x', lb).addEventListener('click', function () { lb.close(); });
      $('.prev', lb).addEventListener('click', function () { show(lbIdx - 1); });
      $('.next', lb).addEventListener('click', function () { show(lbIdx + 1); });
      lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(lbIdx - 1); if (e.key === 'ArrowRight') show(lbIdx + 1); });
      lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('stage')) lb.close(); });
      lb.addEventListener('close', function () { document.body.style.overflow = ''; });
      var x0 = null;
      $('.stage', lb).addEventListener('pointerdown', function (e) { x0 = e.clientX; });
      $('.stage', lb).addEventListener('pointerup', function (e) { if (x0 !== null && Math.abs(e.clientX - x0) > 50) show(lbIdx + (e.clientX < x0 ? 1 : -1)); x0 = null; });
    }
    function show(n) {
      lbIdx = (n + lbList.length) % lbList.length;
      var im = lbList[lbIdx];
      $('.stage', lb).innerHTML = fig(im, im.portrait ? 'portrait' : '', { eager: true, sizes: '100vw' });
      $('.count', lb).textContent = (lbIdx + 1) + ' / ' + lbList.length + (im.label ? ' · ' + im.label : '');
    }
    lbList = list;
    show(i);
    document.body.style.overflow = 'hidden';
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  }

  /* ---------- quick booking form (home band, room panel) ---------- */
  function quickForm(form, roomId) {
    if (!form) return;
    var a = $('[name=checkin]', form), b = $('[name=checkout]', form), g = $('[name=guests]', form);
    var saved = store('haven-enquiry') || {};
    a.min = today(); b.min = today(1);
    if (saved.checkIn && saved.checkIn >= today()) a.value = saved.checkIn;
    if (saved.checkOut && saved.checkOut > a.value) b.value = saved.checkOut;
    if (g && saved.adults) g.value = String(Math.min(6, saved.adults + (saved.children || 0)));
    a.addEventListener('change', function () { b.min = a.value ? addDays(a.value, 1) : today(1); if (b.value && b.value <= a.value) b.value = addDays(a.value, 1); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = store('haven-enquiry') || {};
      s.checkIn = a.value; s.checkOut = b.value;
      if (g) { var n = parseInt(g.value, 10) || 2; s.adults = n; s.children = 0; }
      if (roomId) s.room = roomId;
      s.step = a.value && b.value ? (roomId ? 4 : 2) : 1;
      store('haven-enquiry', s);
      location.href = 'book.html' + (roomId ? '#' + roomId : '');
    });
  }

  /* ---------- home ---------- */
  function home() {
    // hero slides
    var slides = $('.hero .slides'), cap = $('.hero .cap'), dots = $('.hero .dots');
    var H = C.hero && C.hero.length ? C.hero : [{ scene: 'verandah', tone: 1, label: 'Verandah' }];
    slides.innerHTML = H.map(function (im, i) {
      var inner = im.src ? '<img src="' + esc(im.src) + '"' + (im.srcset ? ' srcset="' + esc(im.srcset) + '" sizes="100vw"' : '') + ' alt="' + esc(im.alt || im.label) + '"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '>' : SC.draw(im.scene, im.tone);
      return '<div class="slide' + (i ? '' : ' on') + '" aria-hidden="' + (i ? 'true' : 'false') + '">' + inner + '</div>';
    }).join('');
    var cur = 0, timer;
    function capFor(im) { return (!im.src && C.preview.conceptImages ? '<b>Concept image</b> · ' : (im.concept ? '<b>Reference photo</b> · ' : '')) + esc(im.label || ''); }
    function go(n) {
      var s = $$('.slide', slides);
      n = (n + s.length) % s.length;
      if (n === cur) return;
      s.forEach(function (x) { x.classList.remove('was'); });
      s[cur].classList.add('was'); s[cur].classList.remove('on'); s[cur].setAttribute('aria-hidden', 'true');
      cur = n;
      s[cur].classList.add('on'); s[cur].setAttribute('aria-hidden', 'false');
      cap.innerHTML = capFor(H[cur]);
      $$('button', dots).forEach(function (d, i) { d.setAttribute('aria-current', i === cur ? 'true' : 'false'); });
    }
    cap.innerHTML = capFor(H[0]);
    if (H.length > 1) {
      dots.innerHTML = H.map(function (im, i) { return '<button type="button" aria-label="Show photo ' + (i + 1) + ': ' + esc(im.label) + '" aria-current="' + (i ? 'false' : 'true') + '"></button>'; }).join('');
      $$('button', dots).forEach(function (d, i) { d.addEventListener('click', function () { go(i); restart(); }); });
    }
    // warm the next photo before it fades in, so it never pops in half-loaded
    function warm(n) { var im = $$('.slide', slides)[(n + H.length) % H.length]; im = im && im.querySelector('img'); if (im && im.loading === 'lazy') { im.loading = 'eager'; } }
    // the slideshow rests while the hero is off screen, so nothing changes under you as you scroll back up
    var heroOn = true;
    function restart() { clearInterval(timer); if (!reduce && H.length > 1 && heroOn) { warm(cur + 1); timer = setInterval(function () { if (!document.hidden) { go(cur + 1); warm(cur + 1); } }, 7000); } }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { var v = en[0].isIntersecting; if (v !== heroOn) { heroOn = v; restart(); } }, { threshold: 0.15 }).observe($('.hero'));
    restart();

    // rooms
    $('#room-count').textContent = C.rooms.length;
    $('#room-word').textContent = C.rooms.length === 1 ? 'Place to stay' : 'Places to stay';
    $('#stay-list').innerHTML = C.rooms.map(function (r, i) {
      var chip = function (k, v) { return '<span class="chip">' + k + ' ' + (has(v) ? '<b>' + esc(v) + '</b>' : (P ? TBC : '')) + '</span>'; };
      return '<article class="room-card rv" style="--d:' + (i % 2 ? '.1s' : '0s') + '">' +
        '<a href="room.html#' + esc(r.id) + '" class="fig-link" aria-label="View ' + esc(r.name) + '">' + fig(r.images[0], 'r54 wipe') + '<span class="go" aria-hidden="true">Room details ↗</span></a>' +
        '<div class="rc-foot"><h3><a href="room.html#' + esc(r.id) + '">' + esc(r.name) + '</a></h3>' +
        '<div class="chips">' + chip('Size', r.size) + chip('Sleeps', r.sleeps) + '<span class="chip">' + rate(r) + '</span></div></div>' +
        '<p class="rc-type">' + (r.type.toLowerCase() === r.name.toLowerCase() ? '' : '<span>' + esc(r.type) + '</span> ') + esc(r.short) + SAMPLE + '</p></article>';
    }).join('');

    // services and events
    var sv = C.services || [];
    if (sv.length) {
      $('#services-list').innerHTML = sv.map(function (x, i) { return '<li class="rv" style="--d:' + (i * .05) + 's"><span>' + (i < 9 ? '0' : '') + (i + 1) + '</span>' + esc(x) + '</li>'; }).join('');
      if (C.contact.email) $('#events-cta').href = 'mailto:' + C.contact.email + '?subject=' + encodeURIComponent('Event enquiry · ' + C.brand.name);
    } else if ($('#events')) $('#events').remove();

    // host
    var h = C.host;
    $('#host-photo').outerHTML = fig(h.portrait || { scene: 'portrait', tone: 1, label: 'Host portrait to come' }, 'r45 rv wipe');
    $('#host-text').innerHTML = h.story.length
      ? h.story.map(function (p, i) { return '<p>' + esc(p) + (h.sample && i === h.story.length - 1 ? SAMPLE : '') + '</p>'; }).join('') + (h.name || h.role ? '<p class="sig">' + esc(h.name || '') + (h.name && h.role ? ', ' : '') + esc(h.role || '') + '</p>' : '')
      : '<p class="placeholder">Your introduction goes here, in your own words: who you are, why you opened ' + brand() + ', what hospitality means to you, and how you look after guests before, during and after their stay.</p>' +
        '<p class="placeholder">A real photograph of you or your team sits beside it. Guests booking from abroad want to know who will open the door.</p>' +
        '<p class="sig">Host name ' + TBC + '</p>';

    // amenities
    var am = C.amenities.filter(function (a) { return a.verified || P; });
    if (!am.length) $('#good').remove();
    else $('#good-list').innerHTML = am.map(function (a, i) {
      return '<li class="gd" style="--d:' + (i % 4 * 0.07 + Math.floor(i / 4) * 0.05).toFixed(2) + 's"><span class="gd-ic">' + icon(a.icon).replace(/<(path|circle|rect|line|polyline|ellipse)\b/g, '<$1 pathLength="1"') + '</span>' + '<div><b>' + esc(a.label) + (a.verified ? '' : ' ' + TBC) + '</b><p>' + (a.detail ? esc(a.detail) : 'Details to confirm with the host.') + '</p></div></li>';
    }).join('');

    // photo tour
    var T = C.tour || [], tt = $('#tour-track');
    if (!T.length || !tt) { if ($('#tour')) $('#tour').remove(); }
    else {
      tt.innerHTML = T.map(function (t, i) {
        return '<figure class="tp"><div class="tp-img"><img src="' + esc(t.src) + '" srcset="' + esc(t.srcset) + '" sizes="(max-width: 760px) 86vw, 64vw" alt="' + esc(t.alt) + '" loading="lazy" decoding="async"></div>' +
          '<figcaption><span class="tp-num">' + pad(i + 1) + '</span><b>' + esc(t.label) + '</b><span class="tp-text">' + esc(t.text) + '</span></figcaption></figure>';
      }).join('');
      $('#tour-total').textContent = pad(T.length);
    }

    // gallery
    var G = $('#grid') ? (C.gallery || []) : [], cats = [];
    if (G.length) {
    G.forEach(function (g) { if (cats.indexOf(g.cat) < 0) cats.push(g.cat); });
    var sizes = ['w', 't', 's', 's', '', 't', 'w', '', 's', '', 't', 's', 'w', ''];
    $('#filters').innerHTML = ['All'].concat(cats).map(function (c, i) { return '<button type="button" aria-pressed="' + (i ? 'false' : 'true') + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>'; }).join('');
    $('#grid').innerHTML = G.map(function (g, i) {
      return '<button type="button" class="g ' + sizes[i % sizes.length] + '" data-i="' + i + '" data-cat="' + esc(g.cat) + '" aria-label="Open ' + esc(g.label) + (g.src ? '' : ' (concept image)') + '">' + fig(g, 'wipe', { inButton: true }).replace('class="fig soften ', 'style="height:100%" class="fig soften ') + '</button>';
    }).join('');
    $$('#grid .g').forEach(function (b) {
      b.addEventListener('click', function () {
        var vis = $$('#grid .g:not([hidden])'), list = vis.map(function (v) { return G[+v.dataset.i]; });
        lightbox(list, vis.indexOf(b));
      });
    });
    $$('#filters button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var c = btn.dataset.cat;
        $$('#filters button').forEach(function (x) { x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); });
        $$('#grid .g').forEach(function (g) { g.hidden = !(c === 'All' || g.dataset.cat === c); });
      });
    });
    if (!G.some(function (g) { return !g.src; })) { var gn = $('#gallery-note'); if (gn) gn.remove(); }
    }

    // location
    var c = C.contact;
    $('#map-msg').innerHTML = c.address
      ? '<p><b>' + esc(c.address) + '</b></p>' + (c.mapUrl ? '<div class="map-btns"><a class="btn book" href="' + esc(c.mapUrl) + '" target="_blank" rel="noopener">Open in maps ↗</a><a class="btn ghost" href="https://www.google.com/maps/dir/?api=1&amp;destination=' + encodeURIComponent(c.address) + '" target="_blank" rel="noopener">Directions ↗</a></div>' : '')
      : '<p><b>The map goes here</b> once the address is confirmed.</p><p class="small muted">It will show the property and the places below, with no distances until they are checked.</p>';
    var near = C.nearby.length ? C.nearby : (P ? ['Restaurants', 'Shopping', 'Business district', 'Airport', 'Nature', 'Culture'].map(function (g) { return { group: g, name: '' }; }) : []);
    if (!near.length) $('#near').remove();
    else $('#near').innerHTML = near.map(function (n) {
      return '<li><span>' + esc(n.group) + '</span>' + (n.name ? '<span class="near-v"><b>' + esc(n.name) + '</b>' + (n.note ? '<small>' + esc(n.note) + '</small>' : '') + '</span>' : TBC) + '</li>';
    }).join('');
    $('#exps').innerHTML = C.experiences.map(function (x, i) {
      return '<article class="rv" style="--d:' + (i * 0.08) + 's">' + fig(x, 'r45 wipe') + '<h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + SAMPLE + '</p></article>';
    }).join('');

    // reviews
    if (C.reviews.length) {
      $('#reviews-body').innerHTML = '<div class="revs">' + C.reviews.map(function (r, i) {
        var stars = r.rating ? '<p class="stars" aria-label="' + r.rating + ' out of 5 stars">' + '★★★★★'.slice(0, r.rating) + '<span>' + '★★★★★'.slice(r.rating) + '</span></p>' : '';
        return '<article class="rev rv" style="--d:' + (i * .08) + 's">' + stars + '<p class="quote">“' + esc(r.quote) + '”</p><p class="who"><b>' + esc(r.name) + '</b>' + (r.from ? ', ' + esc(r.from) : '') + (r.platform ? '<a href="' + esc(r.url || '#') + '" target="_blank" rel="noopener">' + esc(r.platform) + ' review ↗</a>' : '') + '</p></article>';
      }).join('') + '</div>';
    }
    var plats = C.platforms.length ? C.platforms.map(function (p) {
      var link = p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.name) + ' ↗</a>' : esc(p.name);
      if (!has(p.score)) return '<div class="plat-link"><b>' + link + '</b>' + (p.note ? '<span class="small muted">' + esc(p.note) + '</span>' : '') + '</div>';
      return '<div><b>' + esc(p.score) + (p.scale ? ' <small class="small">/ ' + esc(p.scale) + '</small>' : '') + '</b>' + (p.url ? '<a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.name) + '</a>' : esc(p.name)) + (p.count ? ' · ' + esc(p.count) + ' reviews' : '') + '</div>';
    }).join('') : (P ? [1, 2, 3].map(function () { return '<div><b>—</b>Review platform ' + TBC + '</div>'; }).join('') : '');
    if (plats) $('#plats').innerHTML = plats; else $('#plats').remove();

    // faq
    $('#faq').innerHTML = C.faq.filter(function (f) { return f.verified || P; }).map(function (f) {
      return '<details><summary>' + esc(f.q) + '</summary><div class="a">' + (f.a ? '<p>' + esc(f.a) + '</p>' : '<p class="placeholder">Answer to confirm with the host.</p>') + (f.verified ? '' : TBC) + '</div></details>';
    }).join('');

    quickForm($('#quick'));
  }

  /* ---------- room detail ---------- */
  function roomPage() {
    function render() {
      var id = location.hash.replace('#', ''), r = room(id) || C.rooms[0];
      document.title = r.name + ' · ' + C.brand.name;
      var md = $('meta[name=description]'); if (md) md.setAttribute('content', r.name + ' at ' + C.brand.name + ', ' + C.brand.place + '. ' + r.short);
      $('#r-type').textContent = r.type;
      $('#r-name').innerHTML = '<span>' + esc(r.name) + '</span>';
      $('#r-short').innerHTML = esc(r.short) + SAMPLE;
      $('#r-rate').innerHTML = rate(r);

      $('#strip').innerHTML = r.images.map(function (im, i) {
        return '<button type="button" class="g" data-i="' + i + '" aria-label="Open photo ' + (i + 1) + ': ' + esc(im.label) + '">' + fig(im, '', { inButton: true, eager: i === 0, sizes: '80vw' }).replace('class="fig soften ', 'style="height:100%" class="fig soften ') + '</button>';
      }).join('');
      $$('#strip .g').forEach(function (b, i) { b.addEventListener('click', function () { lightbox(r.images, i); }); });
      stripCount();

      $('#r-desc').innerHTML = r.description.map(function (p, i) { return '<p class="lead">' + esc(p) + (i === 0 ? SAMPLE : '') + '</p>'; }).join('');
      var amen = verifiedAmenities().filter(function (a) { return r.amenities.indexOf(a.id) >= 0; });
      var rows = [
        ['Room type', esc(r.type)],
        ['Sleeps', has(r.sleeps) ? esc(r.sleeps) : ''],
        ['Beds', has(r.beds) ? esc(r.beds) : ''],
        ['Room size', has(r.size) ? esc(r.size) : ''],
        ['Bathroom', has(r.bathroom) ? esc(r.bathroom) : ''],
        ['View', has(r.view) ? esc(r.view) : ''],
        ['Amenities', amen.length ? '<div class="chips">' + amen.map(function (a) { return '<span>' + esc(a.label) + '</span>'; }).join('') + '</div>' : ''],
        ['Check-in', C.stay.checkIn ? esc(C.stay.checkIn) : ''],
        ['Checkout', C.stay.checkOut ? esc(C.stay.checkOut) : ''],
        ['Rate', rate(r)]
      ];
      $('#r-spec').innerHTML = rows.map(function (x) {
        if (!x[1] && !P) return '';
        return '<dt>' + x[0] + '</dt><dd>' + (x[1] || TBC) + '</dd>';
      }).join('');
      var notes = C.stay.houseNotes;
      $('#r-notes').innerHTML = notes.length ? '<h3>House notes</h3><ul>' + notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '';

      $('#p-name').textContent = r.name;
      $('#p-rate').innerHTML = rate(r);
      var form = $('#panel-form');
      var clone = form.cloneNode(true); form.parentNode.replaceChild(clone, form);
      quickForm(clone, r.id);
      $$('[data-book-room]').forEach(function (a) { a.href = 'book.html#' + r.id; });

      $('#others').innerHTML = C.rooms.filter(function (x) { return x.id !== r.id; }).slice(0, 3).map(function (x) {
        return '<a href="room.html#' + esc(x.id) + '">' + fig(x.images[0], 'r43') + '<h3>' + esc(x.name) + '</h3><span class="muted">' + esc(x.type) + '</span></a>';
      }).join('');
      $$('#others a').forEach(function (a) { a.addEventListener('click', function () { window.scrollTo(0, 0); }); });
      if (motion.watch) motion.watch();
      $('#r-name').classList.add('in');
    }
    var strip = $('#strip');
    function items() { return $$('.g', strip); }
    function nearest() {
      var it = items(), x = strip.scrollLeft, best = 0, bd = Infinity;
      it.forEach(function (el, i) { var d = Math.abs(el.offsetLeft - strip.offsetLeft - x - parseFloat(getComputedStyle(strip).paddingLeft)); if (d < bd) { bd = d; best = i; } });
      return best;
    }
    function stripCount() {
      var it = items(), i = nearest(), r = room(location.hash.replace('#', '')) || C.rooms[0];
      $('#strip-count').textContent = (i + 1) + ' / ' + it.length + ' · ' + (r.images[i] ? r.images[i].label : '');
    }
    function to(i) { var it = items(); i = Math.max(0, Math.min(it.length - 1, i)); it[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'start', block: 'nearest' }); }
    $('#strip-prev').addEventListener('click', function () { to(nearest() - 1); });
    $('#strip-next').addEventListener('click', function () { to(nearest() + 1); });
    strip.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); to(nearest() - 1); } if (e.key === 'ArrowRight') { e.preventDefault(); to(nearest() + 1); } });
    var sq = false;
    strip.addEventListener('scroll', function () { if (!sq) { sq = true; requestAnimationFrame(function () { sq = false; stripCount(); }); } }, { passive: true });
    window.addEventListener('hashchange', render);
    render();
  }

  /* ---------- booking ---------- */
  function bookPage() {
    var form = $('#bk-form');
    var st = Object.assign({ step: 1, checkIn: '', checkOut: '', adults: 2, children: 0, rooms: 1, room: '', name: '', email: '', phone: '', requests: '', ref: '' }, store('haven-enquiry') || {});
    var hashRoom = location.hash.replace('#', '');
    if (room(hashRoom)) st.room = hashRoom;
    if (st.checkIn && st.checkIn < today()) { st.checkIn = ''; st.checkOut = ''; st.step = 1; }

    function save() { store('haven-enquiry', st); if (window.claude && window.claude.hot) window.claude.hot.snapshot(function () { return st; }); }

    // room options
    $('#opts').innerHTML = C.rooms.map(function (r) {
      return '<label class="opt"><input type="radio" name="room" value="' + esc(r.id) + '">' + fig(r.images[0], '', { cap: false }) +
        '<span><b>' + esc(r.name) + '</b><small>' + esc(r.type) + ' · ' + rate(r) + '</small><small>' + esc(r.short) + '</small></span></label>';
    }).join('') + '<label class="opt none"><input type="radio" name="room" value="any"><span><b>Not sure yet</b><small>Tell us who is travelling and we will suggest the best fit.</small></span></label>';

    var ci = $('#checkin'), co = $('#checkout');
    ci.min = today(); co.min = today(1);

    function fill() {
      ci.value = st.checkIn; co.value = st.checkOut;
      co.min = st.checkIn ? addDays(st.checkIn, 1) : today(1);
      $('#adults').textContent = st.adults; $('#children').textContent = st.children; $('#rooms').textContent = st.rooms;
      $$('[data-dec]').forEach(function (b) { var k = b.dataset.dec; b.disabled = st[k] <= (k === 'children' ? 0 : 1); });
      $$('[data-inc]').forEach(function (b) { var k = b.dataset.inc; b.disabled = st[k] >= (k === 'rooms' ? C.rooms.length : 12); });
      $$('input[name=room]').forEach(function (r) { r.checked = r.value === st.room; });
      ['name', 'email', 'phone', 'requests'].forEach(function (k) { $('#' + k).value = st[k]; });
      var n = nights(st.checkIn, st.checkOut);
      $('#nights').textContent = n > 0 ? n + (n === 1 ? ' night' : ' nights') : '';
    }

    function summary() {
      var r = room(st.room), n = nights(st.checkIn, st.checkOut);
      $('#sum-fig').innerHTML = r ? fig(r.images[0], '', { cap: false }) : fig((C.hero || [])[0] || { scene: 'verandah', tone: 1, label: '' }, '', { cap: false });
      var rows = [
        ['Check-in', fmtDate(st.checkIn) || '—', 1],
        ['Checkout', fmtDate(st.checkOut) || '—', 1],
        ['Nights', n > 0 ? n : '—', 1],
        ['Guests', st.adults + (st.adults === 1 ? ' adult' : ' adults') + (st.children ? ', ' + st.children + (st.children === 1 ? ' child' : ' children') : ''), 2],
        ['Rooms', st.rooms, 2],
        ['Stay', r ? r.name + ' · ' + r.type : (st.room === 'any' ? 'Suggest for us' : '—'), 3],
        ['Rate', r ? rate(r) : '—', 3]
      ];
      $('#sum').innerHTML = rows.map(function (x) {
        return '<dt>' + x[0] + '</dt><dd>' + esc(x[1]) + (st.step > x[2] && st.step < 5 ? ' <a href="#" class="small" data-goto="' + x[2] + '">Edit</a>' : '') + '</dd>';
      }).join('');
      $$('[data-goto]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(+a.dataset.goto); }); });
    }

    function message() {
      var r = room(st.room), n = nights(st.checkIn, st.checkOut);
      return [
        'Hello ' + C.brand.name + ', I would like to enquire about a stay.',
        '',
        'Check-in: ' + fmtDate(st.checkIn),
        'Checkout: ' + fmtDate(st.checkOut) + ' (' + n + (n === 1 ? ' night' : ' nights') + ')',
        'Guests: ' + st.adults + ' adult' + (st.adults === 1 ? '' : 's') + (st.children ? ', ' + st.children + ' child' + (st.children === 1 ? '' : 'ren') : ''),
        'Rooms: ' + st.rooms,
        'Accommodation: ' + (r ? r.name + ' (' + r.type + ')' : 'Please suggest'),
        '',
        'Name: ' + st.name,
        'Email: ' + st.email,
        st.phone ? 'WhatsApp / phone: ' + st.phone : '',
        st.requests ? '\nSpecial requests: ' + st.requests : '',
        '',
        'Reference: ' + st.ref
      ].filter(function (l, i, a) { return !(l === '' && a[i - 1] === ''); }).join('\n').replace(/\n{3,}/g, '\n\n');
    }

    function validate(s) {
      var err = '';
      if (s === 1) {
        if (!st.checkIn || !st.checkOut) err = 'Please choose both dates.';
        else if (st.checkIn < today()) err = 'Check-in cannot be in the past.';
        else if (nights(st.checkIn, st.checkOut) < 1) err = 'Checkout must be at least one night after check-in.';
      }
      if (s === 2 && st.rooms > st.adults + st.children) err = 'There are more rooms than guests.';
      if (s === 3 && !st.room) err = 'Please choose a place to stay, or “Not sure yet”.';
      if (s === 4) {
        if (!st.name.trim()) err = 'Please tell us your name.';
        else if (!$('#email').value || !$('#email').checkValidity()) err = 'Please enter a valid email address.';
        else if (st.phone && !/^\+?[\d\s()-]{7,}$/.test(st.phone)) err = 'Please check the phone number, including the country code.';
      }
      var box = $('#err' + s); if (box) box.textContent = err;
      return !err;
    }

    function go(s) {
      st.step = s;
      $$('.step').forEach(function (f) { f.hidden = +f.dataset.step !== s; });
      $$('.progress li').forEach(function (li, i) {
        li.classList.toggle('done', i + 1 < s);
        if (i + 1 === s) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      $('.progress').hidden = s === 5;
      if (s === 5) sendStep();
      summary(); save();
      var lg = $('.step[data-step="' + s + '"] legend, .step[data-step="' + s + '"] h2');
      if (lg) { lg.setAttribute('tabindex', '-1'); lg.focus({ preventScroll: true }); }
      var top = $('.bk-grid').getBoundingClientRect().top + window.scrollY - 100;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    }

    function sendStep() {
      if (!st.ref) {
        var d = new Date();
        st.ref = 'PKV-' + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + Math.floor(1000 + Math.random() * 9000);
      }
      var msg = message(), c = C.contact, wa = c.whatsapp ? c.whatsapp.replace(/\D/g, '') : '';
      $('#ref').textContent = st.ref;
      $('#msg').textContent = msg;
      var waBtn = $('#send-wa'), mailBtn = $('#send-mail');
      if (wa) { waBtn.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(msg); waBtn.removeAttribute('aria-disabled'); }
      else { waBtn.removeAttribute('href'); waBtn.setAttribute('aria-disabled', 'true'); }
      if (c.email) { mailBtn.href = 'mailto:' + c.email + '?subject=' + encodeURIComponent('Stay enquiry ' + st.ref) + '&body=' + encodeURIComponent(msg); mailBtn.removeAttribute('aria-disabled'); }
      else { mailBtn.removeAttribute('href'); mailBtn.setAttribute('aria-disabled', 'true'); }
      $('#send-note').innerHTML = (!wa || !c.email) && P ? 'The host’s WhatsApp number and email are added in <code>config.js</code>. ' + TBC + ' Until then, copy the message.' : (c.email ? 'Email: ' + esc(c.email) : '') + (c.phone ? (c.email ? ' · ' : '') + 'Phone: ' + esc(c.phone) : '');
      $('#reply').textContent = c.replyTime ? 'We usually reply ' + c.replyTime + '.' : '';
    }

    // events
    ci.addEventListener('change', function () { st.checkIn = ci.value; if (st.checkOut && st.checkOut <= st.checkIn) st.checkOut = addDays(st.checkIn, 1); fill(); summary(); save(); });
    co.addEventListener('change', function () { st.checkOut = co.value; fill(); summary(); save(); });
    $$('[data-inc]').forEach(function (b) { b.addEventListener('click', function () { st[b.dataset.inc]++; fill(); summary(); save(); }); });
    $$('[data-dec]').forEach(function (b) { b.addEventListener('click', function () { st[b.dataset.dec]--; fill(); summary(); save(); }); });
    $('#opts').addEventListener('change', function (e) { if (e.target.name === 'room') { st.room = e.target.value; summary(); save(); } });
    ['name', 'email', 'phone', 'requests'].forEach(function (k) { $('#' + k).addEventListener('input', function (e) { st[k] = e.target.value; st.ref = ''; save(); }); });
    $$('[data-next]').forEach(function (b) { b.addEventListener('click', function () { if (validate(st.step)) go(st.step + 1); }); });
    $$('[data-back]').forEach(function (b) { b.addEventListener('click', function () { go(st.step - 1); }); });
    form.addEventListener('submit', function (e) { e.preventDefault(); if (st.step === 4 && validate(4)) go(5); });
    $('#copy').addEventListener('click', function () {
      var t = $('#msg').textContent, btn = this;
      function ok() { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy message'; }, 2000); }
      try { navigator.clipboard.writeText(t).then(ok, sel); } catch (err) { sel(); }
      function sel() { var r = document.createRange(); r.selectNodeContents($('#msg')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = 'Selected: press copy'; }
    });
    $$('#send-wa, #send-mail').forEach(function (a) { a.addEventListener('click', function () { if (a.getAttribute('href')) $('#after').hidden = false; }); });
    $('#restart').addEventListener('click', function () { st = { step: 1, checkIn: '', checkOut: '', adults: 2, children: 0, rooms: 1, room: '', name: '', email: '', phone: '', requests: '', ref: '' }; $('#after').hidden = true; fill(); go(1); });

    function start(d) {
      if (d && typeof d === 'object' && d.step) Object.assign(st, d);
      fill();
      // never resume past a step whose earlier inputs are missing
      var s = Math.min(st.step || 1, 5);
      for (var i = 1; i < s; i++) { if (!validate(i)) { s = i; break; } }
      $$('.err').forEach(function (e) { e.textContent = ''; });
      go(s);
      window.scrollTo(0, 0);
    }
    if (window.claude && window.claude.hot && window.claude.hot.ready) window.claude.hot.ready(start); else start();
  }

  /* ---------- boot ---------- */
  chrome();
  if (page === 'home') home();
  if (page === 'room') roomPage();
  if (page === 'book') bookPage();
  // re-apply letter roll to buttons rendered from config
  $$('[data-roll]').forEach(function (el) {
    if (el.querySelector('.roll')) return;
    var t = el.textContent.trim();
    el.setAttribute('aria-label', t);
    el.innerHTML = '<span class="roll" aria-hidden="true">' + t.split('').map(function (c, i) { return '<i style="--i:' + i + '">' + esc(c) + '</i>'; }).join('') + '</span>';
  });
  motion();
  fx();
})();
