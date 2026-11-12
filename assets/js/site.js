(function () {
  var cfg = window.MAYLAYS || {};
  document.documentElement.classList.add('js');

  function wa(text) {
    return 'https://wa.me/' + (cfg.whatsapp || '') + (text ? '?text=' + encodeURIComponent(text) : '');
  }
  window.MAYLAYS_WA = wa;

  /* mobile nav */
  var header = document.getElementById('site-header');
  var toggle = document.getElementById('nav-toggle');
  if (header && toggle) {
    var setOpen = function (open) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(!header.classList.contains('is-open')); });
    header.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* scroll reveal */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* config-driven links */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    a.href = wa(a.getAttribute('data-wa'));
    a.target = '_blank'; a.rel = 'noopener noreferrer';
  });
  document.querySelectorAll('[data-book]').forEach(function (a) {
    if (cfg.bookingUrl) { a.href = cfg.bookingUrl; }
    else { a.href = wa('Hi Maylays, I would like to book an intro call. A good time for me is: '); }
    a.target = '_blank'; a.rel = 'noopener noreferrer';
  });
  var bookNote = document.getElementById('book-note');
  if (bookNote) {
    bookNote.textContent = cfg.bookingUrl
      ? 'Opens our calendar in a new tab. Pick any open slot.'
      : 'Opens WhatsApp with a call request ready to send. Tell us a time that suits you.';
  }
  function fill(id, show, fn) {
    var el = document.getElementById(id);
    if (!el) return;
    if (!show) { el.hidden = true; return; }
    el.hidden = false; fn(el);
  }
  fill('c-email', !!cfg.email, function (el) { el.href = 'mailto:' + cfg.email; el.querySelector('b').textContent = cfg.email; });
  fill('c-gulf', !!cfg.phoneGulf, function (el) { el.href = 'tel:' + cfg.phoneGulf.tel; el.querySelector('b').textContent = cfg.phoneGulf.display; });
  fill('c-us', !!cfg.phoneUS, function (el) { el.href = 'tel:' + cfg.phoneUS.tel; el.querySelector('b').textContent = cfg.phoneUS.display; });
  document.querySelectorAll('[data-socials]').forEach(function (box) {
    var any = false;
    Object.keys(cfg.socials || {}).forEach(function (name) {
      var url = cfg.socials[name];
      if (!url) return;
      any = true;
      var a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = name;
      if (box.tagName === 'UL') { var li = document.createElement('li'); li.appendChild(a); box.appendChild(li); }
      else box.appendChild(a);
    });
    var holder = box.closest('[data-socials-wrap]');
    if (holder) holder.hidden = !any;
  });

  /* work filters */
  var filters = document.querySelectorAll('.filters button');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.querySelectorAll('[data-cat]').forEach(function (card) {
        card.hidden = !(f === 'all' || card.getAttribute('data-cat') === f);
      });
    });
  });

  /* reporting chart: deterministic jagged rise */
  var rp = document.getElementById('reward');
  if (rp) {
    var seed = 11, rnd = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    var pts = [], v = 0.1, n = 120;
    for (var i = 0; i <= n; i++) {
      var t = i / n, trend = 0.1 + 0.7 * (1 - Math.exp(-2.6 * t)) + 0.06 * t;
      v += (trend - v) * 0.33 + (rnd() - 0.5) * 0.1;
      if (i % 19 === 9) v -= 0.06 * rnd();
      pts.push([52 + 456 * t, 284 - Math.max(0.03, Math.min(0.95, v)) * 250]);
    }
    rp.setAttribute('d', pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' '));
    var rd = document.getElementById('reward-dot'), lp = pts[pts.length - 1];
    rd.setAttribute('cx', lp[0]); rd.setAttribute('cy', lp[1]);
  }

  /* lab motion: headline words rise, cards rise with a 90ms stagger, strokes draw in once */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && Element.prototype.animate) {
    var ease = 'cubic-bezier(.2,.7,.2,1)';
    var hl = document.querySelector('[data-rise]');
    if (hl) {
      var words = [];
      (function wrap(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (ch) {
          if (ch.nodeType === 3) {
            var frag = document.createDocumentFragment();
            ch.textContent.split(/(\s+)/).forEach(function (part) {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
              var s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.appendChild(s);
            });
            node.replaceChild(frag, ch);
          } else if (ch.nodeType === 1 && ch.tagName !== 'BR') { ch.classList.add('w'); }
        });
      })(hl);
      words = hl.querySelectorAll('.w');
      Array.prototype.forEach.call(words, function (w, i) {
        w.animate([{ opacity: 0, transform: 'translateY(0.45em)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 60 + i * 55, easing: ease, fill: 'backwards' });
      });
    }
    var units = Array.prototype.slice.call(document.querySelectorAll('.lab, main .card, .steps, .cta-band .wrap, .tool, .tool-cta, .numbers, .quick, .tool-rows, .price-box'));
    var prep = new Map();
    units.forEach(function (u) {
      prep.set(u, Array.prototype.map.call(u.querySelectorAll('.draw'), function (p) {
        var len = p.getTotalLength ? p.getTotalLength() : 0;
        if (!len) return null;
        p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
        return { p: p, len: len };
      }).filter(Boolean));
    });
    var draw = function (u, base) {
      prep.get(u).forEach(function (o, i) {
        o.p.animate([{ strokeDashoffset: o.len }, { strokeDashoffset: 0 }], { duration: o.len > 400 ? 2200 : 900, delay: base + 250 + i * 110, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' })
          .onfinish = function () { o.p.style.strokeDasharray = ''; o.p.style.strokeDashoffset = ''; };
      });
    };
    if ('IntersectionObserver' in window) {
      var vh = window.innerHeight;
      units.forEach(function (u) { if (u.getBoundingClientRect().top > vh) u.style.opacity = '0'; });
      var labIO = new IntersectionObserver(function (entries) {
        var batch = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
        batch.sort(function (a, b) { return units.indexOf(a) - units.indexOf(b); });
        batch.forEach(function (u, i) {
          labIO.unobserve(u); u.style.opacity = '';
          u.animate([{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: 900, delay: i * 90, easing: ease, fill: 'backwards' });
          draw(u, i * 90);
        });
      }, { threshold: 0.12 });
      units.forEach(function (u) { labIO.observe(u); });
    } else { units.forEach(function (u) { draw(u, 0); }); }
  }

  /* ===== effects ===== */
  var noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = document.getElementById('scroll-bar');
  if (bar) {
    var onScroll = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest && e.target.closest('.card, .lab, .panel, .steps, .price-box');
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
  document.querySelectorAll('.marquee-track').forEach(function (t) { t.innerHTML += t.innerHTML; });

  function countUp(el) {
    var target = +el.getAttribute('data-count');
    if (noMotion || !window.requestAnimationFrame) { el.textContent = target.toLocaleString('en-US'); return; }
    var t0 = null, dur = target > 100 ? 1100 : 800;
    (function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * e).toLocaleString('en-US');
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        seen.unobserve(e.target);
        if (e.target.hasAttribute('data-count')) countUp(e.target); else e.target.classList.add('is-on');
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('.numbers [data-count], .steps li').forEach(function (el) { seen.observe(el); });
  } else { document.querySelectorAll('.steps li').forEach(function (el) { el.classList.add('is-on'); }); }

  /* pricing tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs .tab'));
  var ink = document.querySelector('.tab-ink');
  function moveInk(tab) { if (ink) { ink.style.width = tab.offsetWidth + 'px'; ink.style.transform = 'translateX(' + tab.offsetLeft + 'px)'; } }
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      if (on) {
        if (!noMotion && panel.animate) panel.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' });
        panel.querySelectorAll('[data-count]').forEach(countUp);
      }
    });
    moveInk(tab); if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') selectTab(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') selectTab(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });
  if (tabs.length) {
    var place = function () { moveInk(tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0]); };
    place(); window.addEventListener('resize', place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  }

  /* quick WhatsApp link maker on the home page */
  var qNum = document.getElementById('q-num');
  if (qNum) {
    var qCc = document.getElementById('q-cc'), qOut = document.getElementById('q-out'), qLink = '';
    var qBuild = function () {
      var d = qNum.value.replace(/\D/g, '').replace(/^0+/, '');
      qLink = d ? 'https://wa.me/' + qCc.value + d : '';
      qOut.textContent = qLink || 'Type your number to create the link.';
    };
    qNum.addEventListener('input', qBuild); qCc.addEventListener('input', qBuild); qBuild();
    document.getElementById('q-copy').addEventListener('click', function () { if (qLink) window.MAYLAYS_COPY(qLink, this); });
  }

  /* preselect the service passed from another page */
  var svcSelect = document.getElementById('cf-service');
  if (svcSelect) {
    var wanted = new URLSearchParams(location.search).get('service');
    if (wanted) Array.prototype.forEach.call(svcSelect.options, function (o) { if (o.textContent === wanted) svcSelect.value = o.value; });
  }

  /* contact form */
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('contact-status');
    var submit = document.getElementById('contact-submit');
    var note = document.getElementById('contact-note');
    if (!cfg.formEndpoint) {
      submit.textContent = 'Send via WhatsApp';
      note.textContent = 'This opens WhatsApp with your message ready. Press send there to reach us.';
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
      function say(cls, msg) { status.hidden = false; status.className = 'form-status ' + cls; status.textContent = msg; }
      if (!cfg.formEndpoint) {
        var msg = 'New enquiry from maylays.com\n\nName: ' + data.name + '\nEmail: ' + data.email +
          '\nCompany: ' + (data.company || '-') + '\nInterested in: ' + data.service +
          '\nTimeline: ' + data.timeline + '\n\n' + data.message;
        window.open(wa(msg), '_blank', 'noopener');
        say('ok', 'WhatsApp opened in a new tab with your message. Press send there and we will reply within one business day.');
        return;
      }
      submit.disabled = true; submit.textContent = 'Sending…';
      fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error('bad status'); form.reset(); say('ok', 'Message sent. We reply within one business day.'); })
        .catch(function () { say('err', 'The message did not send. Please try again, or message us on WhatsApp instead.'); })
        .then(function () { submit.disabled = false; submit.textContent = 'Send message'; });
    });
  }

  /* shared helpers for tools */
  window.MAYLAYS_COPY = function (text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = t; }, 1400); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { window.prompt('Copy this:', text); });
    } else { window.prompt('Copy this:', text); }
  };
  window.MAYLAYS_DOWNLOAD = function (blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  };
})();
