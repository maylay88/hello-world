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

  /* hero brief picker */
  var chips = document.querySelectorAll('#brief-chips .chip');
  var briefGo = document.getElementById('brief-go');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
      document.getElementById('brief-line').textContent = chip.getAttribute('data-line');
      briefGo.href = briefGo.href.split('?')[0] + '?service=' + encodeURIComponent(chip.getAttribute('data-service'));
    });
  });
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
