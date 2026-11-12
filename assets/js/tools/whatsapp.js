(function () {
  var cc = document.getElementById('wa-cc'), num = document.getElementById('wa-num'), msg = document.getElementById('wa-msg');
  var out = document.getElementById('wa-out'), test = document.getElementById('wa-test'), canvas = document.getElementById('wa-qr');
  var link = '';
  function build() {
    var digits = num.value.replace(/\D/g, '').replace(/^0+/, '');
    link = 'https://wa.me/' + cc.value + digits + (msg.value.trim() ? '?text=' + encodeURIComponent(msg.value.trim()) : '');
    out.textContent = digits ? link : 'Enter your WhatsApp number to create the link.';
    test.href = digits ? link : '#';
    drawQR(digits ? link : 'https://wa.me/');
  }
  function drawQR(text) {
    var qr = qrcode(0, 'M');
    qr.addData(text); qr.make();
    var n = qr.getModuleCount(), quiet = 4, size = canvas.width, cell = Math.floor(size / (n + quiet * 2));
    var off = Math.floor((size - cell * n) / 2), ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#141416';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect(off + c * cell, off + r * cell, cell, cell);
  }
  [cc, num, msg].forEach(function (el) { el.addEventListener('input', build); });
  document.getElementById('wa-copy').addEventListener('click', function () { window.MAYLAYS_COPY(link, this); });
  document.getElementById('wa-dl').addEventListener('click', function () {
    canvas.toBlob(function (b) { window.MAYLAYS_DOWNLOAD(b, 'whatsapp-qr.png'); }, 'image/png');
  });
  build();
})();
