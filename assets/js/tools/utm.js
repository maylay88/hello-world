(function () {
  var $ = function (id) { return document.getElementById(id); };
  var KEY = 'maylays-utm-history', link = '';
  var fields = { utm_source: 'utm-source', utm_medium: 'utm-medium', utm_campaign: 'utm-campaign', utm_content: 'utm-content', utm_term: 'utm-term' };
  function clean(v) { return v.trim().toLowerCase().replace(/\s+/g, '_'); }
  function build() {
    var raw = $('utm-url').value.trim(), err = $('utm-err');
    link = ''; err.hidden = true;
    if (!raw) { $('utm-out').textContent = 'Enter the page address to start.'; return; }
    if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
    var url;
    try { url = new URL(raw); } catch (e) { err.hidden = false; err.textContent = 'That page address does not look right. It should look like https://yoursite.com/page'; $('utm-out').textContent = ''; return; }
    Object.keys(fields).forEach(function (k) { var v = clean($(fields[k]).value); if (v) url.searchParams.set(k, v); else url.searchParams.delete(k); });
    var missing = ['utm_source', 'utm_medium', 'utm_campaign'].filter(function (k) { return !url.searchParams.get(k); });
    if (missing.length) { err.hidden = false; err.textContent = 'Fill in source, medium and campaign name so the link can be tracked properly.'; }
    link = url.toString();
    $('utm-out').textContent = link;
  }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function store(list) { try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {} }
  function renderHistory() {
    var list = load(), ul = $('utm-history'); ul.textContent = '';
    $('utm-empty').textContent = list.length ? 'Saved on this device only.' : 'Links you save are kept on this device only.';
    list.forEach(function (item, i) {
      var li = document.createElement('li'), code = document.createElement('code'), box = document.createElement('span');
      code.textContent = item; box.className = 'actions'; box.style.flex = 'none';
      var c = document.createElement('button'); c.type = 'button'; c.className = 'btn btn-ghost btn-sm'; c.textContent = 'Copy';
      c.addEventListener('click', function () { window.MAYLAYS_COPY(item, c); });
      var d = document.createElement('button'); d.type = 'button'; d.className = 'btn btn-ghost btn-sm'; d.textContent = 'Remove'; d.setAttribute('aria-label', 'Remove saved link');
      d.addEventListener('click', function () { var l = load(); l.splice(i, 1); store(l); renderHistory(); });
      box.appendChild(c); box.appendChild(d); li.appendChild(code); li.appendChild(box); ul.appendChild(li);
    });
  }
  Object.keys(fields).map(function (k) { return fields[k]; }).concat('utm-url').forEach(function (id) { $(id).addEventListener('input', build); });
  $('utm-copy').addEventListener('click', function () { if (link) window.MAYLAYS_COPY(link, this); });
  $('utm-save').addEventListener('click', function () {
    if (!link) return;
    var list = load().filter(function (x) { return x !== link; }); list.unshift(link); store(list.slice(0, 20)); renderHistory();
  });
  build(); renderHistory();
})();
