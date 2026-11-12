(function () {
  var $ = function (id) { return document.getElementById(id); };
  function n(id) { var v = parseFloat($(id).value); return isFinite(v) && v > 0 ? v : 0; }
  function fmt(v, dp) { return v.toLocaleString('en-US', { maximumFractionDigits: dp || 0, minimumFractionDigits: dp || 0 }); }
  function calc() {
    var cur = $('roi-cur').value, budget = n('roi-budget'), cpc = n('roi-cpc');
    var clicks = cpc ? budget / cpc : 0, leads = clicks * n('roi-lead') / 100, cust = leads * n('roi-close') / 100, rev = cust * n('roi-value');
    $('roi-clicks').textContent = fmt(clicks);
    $('roi-leads').textContent = fmt(leads, leads < 10 ? 1 : 0);
    $('roi-cpl').textContent = leads ? cur + ' ' + fmt(budget / leads) : 'n/a';
    $('roi-cust').textContent = fmt(cust, cust < 10 ? 1 : 0);
    $('roi-rev').textContent = cur + ' ' + fmt(rev);
    var roas = budget ? rev / budget : 0;
    $('roi-roas').textContent = budget ? fmt(roas, 2) + '×' : 'n/a';
    var v = $('roi-verdict');
    if (!budget || !cpc) v.textContent = 'Enter a budget and a cost per click to see results.';
    else if (roas < 1) v.textContent = 'At these numbers the ads cost more than they bring in (' + cur + ' ' + fmt(budget - rev) + ' short). Improve the enquiry rate or sale value before scaling.';
    else v.textContent = 'At these numbers every ' + cur + ' 1 spent brings back ' + cur + ' ' + fmt(roas, 2) + ', a gain of ' + cur + ' ' + fmt(rev - budget) + ' before your other costs.';
  }
  document.querySelectorAll('#roi-cur, #roi-budget, #roi-cpc, #roi-lead, #roi-close, #roi-value').forEach(function (el) { el.addEventListener('input', calc); });
  calc();
})();
