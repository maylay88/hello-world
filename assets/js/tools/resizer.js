(function () {
  var $ = function (id) { return document.getElementById(id); };
  var PRESETS = [
    ['Instagram', 'Square post', 1080, 1080], ['Instagram', 'Portrait post', 1080, 1350], ['Instagram', 'Story / Reel', 1080, 1920],
    ['TikTok', 'Video cover', 1080, 1920], ['LinkedIn', 'Link / image post', 1200, 627], ['LinkedIn', 'Square post', 1200, 1200],
    ['LinkedIn', 'Company cover', 1128, 191], ['X', 'Image post', 1600, 900], ['Facebook', 'Post', 1200, 630], ['Facebook', 'Cover', 1640, 624],
    ['YouTube', 'Thumbnail', 1280, 720], ['WhatsApp', 'Status', 1080, 1920], ['Snapchat', 'Story', 1080, 1920]
  ];
  var canvas = $('rs-canvas'), ctx = canvas.getContext('2d'), sel = $('rs-preset'), img = null, name = 'image';
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  PRESETS.forEach(function (p, i) {
    var o = document.createElement('option'); o.value = i; o.textContent = p[0] + ' · ' + p[1] + ' (' + p[2] + ' × ' + p[3] + ')'; sel.appendChild(o);
    var tr = $('rs-guide').insertRow(), g = gcd(p[2], p[3]);
    var ratio = (p[2] / g > 40) ? (p[2] / p[3]).toFixed(2) + ':1' : p[2] / g + ':' + p[3] / g;
    [p[0], p[1], p[2] + ' × ' + p[3], ratio].forEach(function (v, j) { var td = tr.insertCell(); td.textContent = v; if (j > 1) td.className = 'num'; });
  });
  function sample() {
    // a neutral sample so the tool shows a result before any upload
    var c = document.createElement('canvas'); c.width = 1600; c.height = 1200; var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 1600, 1200); g.addColorStop(0, '#7b1e2e'); g.addColorStop(1, '#26272b');
    x.fillStyle = g; x.fillRect(0, 0, 1600, 1200);
    x.fillStyle = 'rgba(243,240,234,.12)';
    for (var i = 0; i < 7; i++) { x.beginPath(); x.arc(800, 600, 90 + i * 85, 0, Math.PI * 2); x.lineWidth = 2; x.strokeStyle = 'rgba(243,240,234,.18)'; x.stroke(); }
    x.fillStyle = '#f3f0ea'; x.font = '600 96px Georgia, serif'; x.textAlign = 'center'; x.fillText('Sample image', 800, 590);
    x.font = '500 40px system-ui, sans-serif'; x.fillText('Upload yours to replace it', 800, 660);
    return c;
  }
  function draw() {
    var p = PRESETS[+sel.value], W = p[2], H = p[3];
    canvas.width = W; canvas.height = H;
    var src = img || sample(), sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height;
    var scale = Math.max(W / sw, H / sh) * (+$('rs-zoom').value / 100);
    var dw = sw * scale, dh = sh * scale;
    var dx = (W - dw) * (+$('rs-x').value / 100), dy = (H - dh) * (+$('rs-y').value / 100);
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, dx, dy, dw, dh);
    $('rs-title').textContent = 'Preview: ' + p[0] + ' ' + p[1].toLowerCase() + ', ' + W + ' × ' + H + ' px';
  }
  $('rs-file').addEventListener('change', function () {
    var f = this.files && this.files[0]; if (!f) return;
    name = f.name.replace(/\.[^.]+$/, '');
    var im = new Image();
    im.onload = function () { img = im; draw(); };
    im.src = URL.createObjectURL(f);
  });
  ['rs-preset', 'rs-zoom', 'rs-x', 'rs-y'].forEach(function (id) { $(id).addEventListener('input', draw); });
  $('rs-dl').addEventListener('click', function () {
    var type = $('rs-type').value, p = PRESETS[+sel.value];
    canvas.toBlob(function (b) {
      window.MAYLAYS_DOWNLOAD(b, name + '-' + p[0].toLowerCase() + '-' + p[2] + 'x' + p[3] + (type === 'image/png' ? '.png' : '.jpg'));
    }, type, 0.92);
  });
  draw();
})();
