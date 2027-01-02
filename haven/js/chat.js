/*
  PK Villa Lodge — "Talk to us" dock and site assistant.
  The assistant is automated and only repeats what js/config.js says:
  rooms and rates, location, verified amenities, events, contacts and how
  booking works. Anything else is handed over to WhatsApp, with the
  guest's question filled in.
*/
(function () {
  var C = window.HAVEN;
  if (!C) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var home = document.body.getAttribute('data-page') === 'home';
  var base = home ? '' : 'index.html';
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  var c = C.contact || {};
  var digits = String(c.whatsapp || '').replace(/\D/g, '');
  function wa(text) { return digits ? 'https://wa.me/' + digits + (text ? '?text=' + encodeURIComponent(text) : '') : (c.email ? 'mailto:' + c.email : '#'); }
  var cur = C.stay && C.stay.currency === 'USD' ? 'US$' : ((C.stay && C.stay.currency ? C.stay.currency + ' ' : ''));
  function rate(r) { return r.rateFrom != null ? 'from ' + cur + r.rateFrom + ' a night' : 'rate on request'; }
  var am = (C.amenities || []).filter(function (a) { return a.verified; });
  function amen(id) { return am.filter(function (a) { return a.id === id; })[0]; }
  function near(group) { return (C.nearby || []).filter(function (n) { return n.group === group; })[0]; }
  var portrait = C.host && C.host.portrait && C.host.portrait.src ? C.host.portrait.src.replace('-1600.', '-800.') : '';

  /* ---------- the dock ---------- */
  var dock = document.createElement('div');
  dock.className = 'talk-dock';
  dock.innerHTML =
    '<button type="button" class="td-bot" aria-haspopup="dialog" aria-expanded="false" aria-controls="pk-chat" aria-label="Ask our assistant">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A2.5 2.5 0 0 1 3 13.5"/><path d="M4 5.5v8"/><circle cx="8.5" cy="9.5" r=".9"/><circle cx="12" cy="9.5" r=".9"/><circle cx="15.5" cy="9.5" r=".9"/></svg>' +
    '</button>' +
    '<a class="td-talk" href="' + esc(wa('Hello PK Villa Lodge, ')) + '" target="_blank" rel="noopener">' +
      '<span class="td-av">' + (portrait ? '<img src="' + esc(portrait) + '" alt="">' : '<b>PK</b>') + '<i aria-hidden="true"></i></span>' +
      '<span class="td-txt"><b>Talk to us</b><small>' + (C.host && C.host.role ? esc(C.host.role) + ' · ' : '') + (digits ? 'Replies on WhatsApp' : 'Replies by email') + '</small></span>' +
    '</a>';
  document.body.appendChild(dock);

  /* ---------- the chat panel ---------- */
  var panel = document.createElement('div');
  panel.className = 'pk-chat';
  panel.id = 'pk-chat';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'PK Villa Lodge assistant');
  panel.hidden = true;
  panel.innerHTML =
    '<div class="pc-head"><span class="pc-logo" aria-hidden="true">PK</span><div><b>PK Villa assistant</b><small>Automatic answers from this website</small></div>' +
      '<button type="button" class="pc-x" aria-label="Close the assistant">×</button></div>' +
    '<div class="pc-log" role="log" aria-live="polite"></div>' +
    '<div class="pc-chips"></div>' +
    '<form class="pc-form"><label class="sr" for="pc-in">Ask a question</label><input id="pc-in" type="text" autocomplete="off" placeholder="Ask about rooms, prices, location…" maxlength="300"><button type="submit" aria-label="Send">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></button></form>';
  document.body.appendChild(panel);

  var log = $('.pc-log', panel), chips = $('.pc-chips', panel), form = $('.pc-form', panel), input = $('#pc-in', panel);
  var bot = $('.td-bot', dock), started = false;

  function scrollDown() { log.scrollTop = log.scrollHeight; }
  function add(who, html) {
    var m = document.createElement('div');
    m.className = 'pc-msg ' + who;
    m.innerHTML = html;
    log.appendChild(m);
    scrollDown();
    return m;
  }
  function say(html, next) {
    var t = add('bot typing', '<span class="dots" aria-label="Typing"><i></i><i></i><i></i></span>');
    setTimeout(function () {
      t.className = 'pc-msg bot';
      t.innerHTML = html;
      scrollDown();
      if (next) setChips(next);
    }, reduce ? 0 : 650);
  }
  function btn(href, label, ext) { return '<a class="pc-btn" href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(label) + '</a>'; }
  var MAIN = ['Rooms and prices', 'Book a stay', 'Where are you?', 'What’s included?', 'Events and conferences', 'Talk to a person'];
  function setChips(list) {
    chips.innerHTML = (list || MAIN).map(function (t) { return '<button type="button">' + esc(t) + '</button>'; }).join('');
    scrollDown();
  }

  /* ---------- answers ---------- */
  var A = {
    rooms: function () {
      return '<p>We have ' + C.rooms.length + ' room types:</p><ul>' + C.rooms.map(function (r) {
        return '<li><a href="room.html#' + esc(r.id) + '">' + esc(r.name) + '</a>, ' + esc(rate(r)) + '</li>';
      }).join('') + '</ul><p>Rates are in US dollars and are confirmed with you when we reply.</p>' + btn('book.html', 'Check dates ↗');
    },
    book: function () {
      return '<p>Choose your dates and room on the booking page and send an enquiry. We check availability and reply to confirm the room and the rate.</p><p>Nothing is booked until we confirm it with you.</p>' +
        btn('book.html', 'Start an enquiry ↗') + btn(wa('Hello, I would like to book a stay at PK Villa Lodge.'), 'Ask on WhatsApp ↗', true);
    },
    where: function () {
      return '<p>We are at <b>' + esc(c.address) + '</b>, about 5 km south of Masvingo town centre on the Beitbridge road.</p>' +
        (c.mapUrl ? btn(c.mapUrl, 'Open in maps ↗', true) : '') + btn('https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(c.address || ''), 'Directions ↗', true);
    },
    nearby: function () {
      return '<p>Approximate distances from the lodge:</p><ul>' + (C.nearby || []).map(function (n) { return '<li><b>' + esc(n.name) + '</b>' + (n.note ? ', ' + esc(n.note) : '') + '</li>'; }).join('') + '</ul>';
    },
    included: function () {
      return am.length ? '<p>At the lodge:</p><ul class="pc-am">' + am.map(function (a) { return '<li>' + esc(a.label) + '</li>'; }).join('') + '</ul>' + btn(base + '#good', 'See the details ↗') : '<p>Please ask us on WhatsApp what is included.</p>';
    },
    events: function () {
      var sv = C.services || [];
      return '<p>Besides rooms, we host ' + esc(sv.filter(function (s) { return !/bed and breakfast/i.test(s); }).map(function (s) { return s.toLowerCase(); }).join(', ')) + '.</p><p>Capacity, catering and rates are confirmed with you directly.</p>' +
        (c.email ? btn('mailto:' + c.email + '?subject=' + encodeURIComponent('Event enquiry · ' + C.brand.name), 'Email about an event ↗') : '') + btn(wa('Hello, I would like to ask about hosting an event at PK Villa Lodge.'), 'WhatsApp ↗', true);
    },
    contact: function () {
      return '<p>You can reach us on:</p><ul>' + (c.phone ? '<li>Phone and WhatsApp: <a href="tel:' + esc(c.phone.replace(/\s/g, '')) + '">' + esc(c.phone) + '</a></li>' : '') + (c.email ? '<li>Email: <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a></li>' : '') + '</ul>' + btn(wa('Hello PK Villa Lodge, '), 'Message on WhatsApp ↗', true);
    },
    times: function () {
      var s = C.stay || {};
      return s.checkIn || s.checkOut ? '<p>' + (s.checkIn ? 'Check-in: ' + esc(s.checkIn) + '. ' : '') + (s.checkOut ? 'Checkout: ' + esc(s.checkOut) + '.' : '') + '</p>'
        : '<p>We confirm check-in and checkout times when we reply to your booking. If you are arriving early or late, tell us and we will plan for it.</p>' + btn(wa('Hello, what are your check-in and checkout times?'), 'Ask on WhatsApp ↗', true);
    },
    reviews: function () {
      var r = C.reviews || [];
      return r.length ? '<p>Some of what guests have said:</p><ul>' + r.slice(0, 3).map(function (x) { return '<li>“' + esc(x.quote) + '”, ' + esc(x.name) + (x.platform ? ' on ' + esc(x.platform) : '') + '</li>'; }).join('') + '</ul>' + btn(base + '#reviews', 'All reviews ↗') : '<p>Guest reviews will appear on the site soon.</p>';
    },
    one: function (id) { var a = amen(id); return a ? '<p><b>' + esc(a.label) + '.</b> ' + esc(a.detail) + '</p>' : null; },
    human: function () {
      return '<p>Of course. Message us on WhatsApp and a person will reply.</p>' + btn(wa('Hello PK Villa Lodge, '), 'Open WhatsApp ↗', true) + (c.phone ? btn('tel:' + c.phone.replace(/\s/g, ''), 'Call ' + c.phone) : '');
    }
  };
  var RULES = [
    [/\b(wi.?fi|internet)\b/, ['one', 'wifi']],
    [/\b(park|parking)\b/, ['one', 'parking']],
    [/\b(breakfast)\b/, ['one', 'breakfast']],
    [/\b(meal|meals|food|dinner|lunch|eat|restaurant)\b/, ['one', 'meals']],
    [/\b(airport|transfer|pick.?up|flight)\b/, ['one', 'transfer']],
    [/\b(power|electricity|load.?shedding|generator|solar|zesa)\b/, ['one', 'power']],
    [/\b(water)\b/, ['one', 'water']],
    [/\b(air.?con|aircon|ac|cooling)\b/, ['one', 'aircon']],
    [/\b(kids?|child|children|family|families)\b/, ['one', 'family']],
    [/\b(pay|payment|cash|card|ecocash|swipe)\b/, ['one', 'payment']],
    [/\b(clean|cleaning|housekeeping)\b/, ['one', 'housekeeping']],
    [/\b(desk|workspace)\b/, ['one', 'workspace']],
    [/\b(event|events|conference|wedding|birthday|meeting|expo|party|venue|celebrat)/, 'events'],
    [/\b(great zimbabwe|mutirikwi|kyle|lake|distance|how far|nearby|things to do|visit)\b/, 'nearby'],
    [/\b(check.?in|check.?out|checkout|arrival time|what time)\b/, 'times'],
    [/\b(person|human|someone|agent|speak|talk to|whatsapp)\b/, 'human'],
    [/\b(email|phone|number|contact|reach|get in touch|call)\b/, 'contact'],
    [/\b(book|booking|reserve|reservation|availab|enquir|dates?)/, 'book'],
    [/(\$|\b(price|prices|rate|rates|cost|how much|cheap|usd|room|rooms|suite|presidential|executive|standard)\b)/, 'rooms'],
    [/\b(where|address|location|located|map|directions|find you)\b/, 'where'],
    [/\b(amenit|include|included|facilit|offer)/, 'included'],
    [/\b(review|reviews|rating|guests say)\b/, 'reviews'],
    [/^(hi|hello|hey|good (morning|afternoon|evening)|mhoro|makadii|sawubona)\b/, 'hello']
  ];
  var CHIP = { 'Rooms and prices': 'rooms', 'Book a stay': 'book', 'Where are you?': 'where', 'What’s included?': 'included', 'Events and conferences': 'events', 'Talk to a person': 'human', 'What’s nearby?': 'nearby', 'Check-in times': 'times', 'Guest reviews': 'reviews' };
  var FOLLOW = { rooms: ['Book a stay', 'What’s included?', 'Where are you?'], book: ['Rooms and prices', 'Check-in times', 'Talk to a person'], where: ['What’s nearby?', 'Rooms and prices', 'Book a stay'], included: ['Rooms and prices', 'Book a stay', 'Talk to a person'], events: ['Rooms and prices', 'Where are you?', 'Talk to a person'], nearby: ['Where are you?', 'Book a stay', 'Rooms and prices'], human: ['Rooms and prices', 'Book a stay', 'Where are you?'], contact: ['Book a stay', 'Rooms and prices'], times: ['Book a stay', 'Talk to a person'], reviews: ['Rooms and prices', 'Book a stay'], one: ['What’s included?', 'Book a stay', 'Talk to a person'] };

  function answer(q) {
    var t = q.toLowerCase().trim(), key = null;
    if (CHIP[q]) key = CHIP[q];
    else for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(t)) { key = RULES[i][1]; break; }
    if (key === 'hello') return say('<p>Hello, and welcome. What would you like to know?</p>', MAIN);
    if (Array.isArray(key)) { var h = A.one(key[1]); if (h) return say(h, FOLLOW.one); key = null; }
    if (key && A[key]) return say(A[key](), FOLLOW[key]);
    say('<p>I can’t answer that one from the website, but we can. Send it to us on WhatsApp and a person will reply.</p>' +
      btn(wa('Hello PK Villa Lodge, ' + q), 'Ask on WhatsApp ↗', true), MAIN);
  }
  function ask(q) {
    q = String(q || '').trim();
    if (!q) return;
    add('me', '<p>' + esc(q) + '</p>');
    chips.innerHTML = '';
    answer(q);
  }

  /* ---------- open and close ---------- */
  function open() {
    panel.hidden = false;
    requestAnimationFrame(function () { panel.classList.add('on'); });
    bot.setAttribute('aria-expanded', 'true');
    dock.classList.add('chat-open');
    if (!started) {
      started = true;
      say('<p>Hello! I’m the PK Villa assistant. I can tell you about our rooms, prices, location and what’s included, or put you in touch with the team.</p>', MAIN);
    }
    setTimeout(function () { input.focus(); }, reduce ? 0 : 250);
  }
  function close() {
    panel.classList.remove('on');
    bot.setAttribute('aria-expanded', 'false');
    dock.classList.remove('chat-open');
    setTimeout(function () { panel.hidden = true; }, reduce ? 0 : 320);
    bot.focus();
  }
  bot.addEventListener('click', function () { if (panel.hidden) open(); else close(); });
  $('.pc-x', panel).addEventListener('click', close);
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  chips.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ask(b.textContent); });
  form.addEventListener('submit', function (e) { e.preventDefault(); var q = input.value; input.value = ''; ask(q); });

  // the dock slides in shortly after the page settles, and steps up above the phone booking bar
  // the dock appears once the guest has scrolled past the hero (or a short way down pages without one)
  var hero = $('.hero'), mbar = $('.mbar'), q = false;
  function past() {
    var edge = hero ? hero.offsetTop + hero.offsetHeight * 0.8 : innerHeight * 0.5;
    return scrollY + 1 > edge - innerHeight * 0.2 || !panel.hidden;
  }
  function place() {
    q = false;
    dock.classList.toggle('show', past());
    var lift = mbar && mbar.classList.contains('show') && getComputedStyle(mbar).display !== 'none';
    var h = lift ? mbar.getBoundingClientRect().height : 0;
    dock.style.setProperty('--lift', h + 'px');
    panel.style.setProperty('--lift', h + 'px');
  }
  addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(place); } }, { passive: true });
  addEventListener('resize', place);
  place();
})();
