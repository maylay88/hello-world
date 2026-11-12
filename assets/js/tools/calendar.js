(function () {
  var $ = function (id) { return document.getElementById(id); };
  var FORMATS = {
    Instagram: ['Carousel', 'Reel', 'Single image', 'Story'],
    LinkedIn: ['Text post', 'Document carousel', 'Single image', 'Short video'],
    TikTok: ['Short video', 'Short video', 'Photo slideshow'],
    X: ['Text post', 'Thread', 'Image post'],
    Facebook: ['Single image', 'Short video', 'Album'],
    Snapchat: ['Story', 'Spotlight video']
  };
  var IDEAS = {
    educate: ['Answer the question customers ask you most', 'Three mistakes people make before buying', 'Explain one term from your industry in plain words', 'A step-by-step guide to choosing the right option', 'Myth versus fact about your service', 'A checklist people can save'],
    proof: ['Share a customer result with a number', 'Before and after of a recent job', 'Quote from a happy customer', 'Show a review screenshot and say thank you', 'A short case story: problem, what you did, outcome', 'Awards, certificates or milestones'],
    'behind the scenes': ['Introduce a team member', 'A day at work in five clips', 'How a product or order is prepared', 'Your workspace, tools or process', 'Why the business was started', 'Something that went wrong and what you learned'],
    offer: ['This month\'s offer with a clear deadline', 'A bundle or package and who it suits', 'Limited slots: how to book', 'New product or service announcement', 'Free consultation or sample invitation', 'Reminder: offer ends soon'],
    _default: ['A tip your audience can use today', 'A question to start a conversation', 'A recent piece of work', 'A common customer question, answered', 'Something new in your business', 'A useful fact about your field']
  };
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var rows = [];

  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  // spread n posts across the allowed weekdays as evenly as possible
  function pickDays(allowed, n, shift) {
    n = Math.min(n, allowed.length);
    var picked = [];
    for (var i = 0; i < n; i++) picked.push(allowed[(Math.floor(i * allowed.length / n) + shift) % allowed.length]);
    return picked;
  }
  function generate() {
    var channels = Array.prototype.map.call(document.querySelectorAll('#cal-channels input:checked'), function (c) { return c.value; });
    var freq = +$('cal-freq').value;
    var skip = $('cal-weekend').value ? $('cal-weekend').value.split(',').map(Number) : [];
    var pillars = $('cal-pillars').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!pillars.length) pillars = ['General'];
    var biz = $('cal-business').value.trim();
    var start = $('cal-start').value ? new Date($('cal-start').value + 'T00:00:00') : new Date();
    var allowed = [0, 1, 2, 3, 4, 5, 6].filter(function (d) { return skip.indexOf(d) < 0; });
    rows = [];
    var counters = {};
    channels.forEach(function (ch, ci) {
      var days = pickDays(allowed, freq, ci);
      var pi = ci, fi = 0;
      for (var i = 0; i < 30; i++) {
        var d = new Date(start); d.setDate(start.getDate() + i);
        if (days.indexOf(d.getDay()) < 0) continue;
        var pillar = pillars[pi++ % pillars.length];
        var list = IDEAS[pillar.toLowerCase()] || IDEAS._default;
        var k = pillar.toLowerCase(); counters[k] = (counters[k] || 0);
        var idea = list[counters[k]++ % list.length];
        var fmts = FORMATS[ch];
        rows.push({ t: d.getTime(), date: iso(d), label: DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()], channel: ch, pillar: pillar, format: fmts[fi++ % fmts.length], idea: idea + (biz ? ' (' + biz + ')' : '') });
      }
    });
    rows.sort(function (a, b) { return a.t - b.t || a.channel.localeCompare(b.channel); });
    var body = $('cal-body'); body.textContent = '';
    if (!rows.length) {
      var tr = body.insertRow(), td = tr.insertCell(); td.colSpan = 5; td.textContent = 'Pick at least one channel to build a plan.';
    }
    rows.forEach(function (r) {
      var tr = body.insertRow();
      [r.label, r.channel, r.pillar, r.format, r.idea].forEach(function (v) { tr.insertCell().textContent = v; });
    });
    $('cal-title').textContent = 'Your 30-day plan: ' + rows.length + ' posts';
  }
  function csv() {
    var esc = function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; };
    var lines = [['Date', 'Day', 'Channel', 'Theme', 'Format', 'Post idea', 'Caption', 'Status'].map(esc).join(',')];
    rows.forEach(function (r) { lines.push([r.date, r.label.split(' ')[0], r.channel, r.pillar, r.format, r.idea, '', 'To do'].map(esc).join(',')); });
    window.MAYLAYS_DOWNLOAD(new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), 'content-calendar.csv');
  }
  $('cal-start').value = iso(new Date());
  $('cal-make').addEventListener('click', generate);
  $('cal-csv').addEventListener('click', function () { generate(); csv(); });
  $('cal-print').addEventListener('click', function () { window.print(); });
  document.querySelectorAll('#cal-channels input, #cal-freq, #cal-weekend, #cal-start').forEach(function (el) { el.addEventListener('change', generate); });
  generate();
})();
