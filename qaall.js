/* جنة القرءان — «أسئلة وأجوبة»: بنك الأسئلة كامل مرتّب بالمواضيع، وكل إجابة بمصدرها */
(function () {
  'use strict';
  var DATA = null, TOPIC = 'all', Q = '';
  var chips = document.getElementById('qaa_chips');
  var out = document.getElementById('qaa_out');
  var box = document.getElementById('qaa_q');
  var count = document.getElementById('qaa_count');
  if (!chips || !out) return;
  var AR = '٠١٢٣٤٥٦٧٨٩';

  function num(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  function renderChips() {
    var topics = [];
    DATA.forEach(function (it) { if (topics.indexOf(it.t) < 0) topics.push(it.t); });
    var html = '<button type="button" class="qaa_chip on" data-t="all">كل المواضيع</button>';
    topics.forEach(function (t) {
      html += '<button type="button" class="qaa_chip" data-t="' + esc(t) + '">' + esc(t) + '</button>';
    });
    chips.innerHTML = html;
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('.qaa_chip');
      if (!b) return;
      TOPIC = b.getAttribute('data-t');
      [].forEach.call(chips.children, function (c) { c.classList.toggle('on', c === b); });
      render();
    });
  }

  function matches(it) {
    if (TOPIC !== 'all' && it.t !== TOPIC) return false;
    if (!Q) return true;
    var hay = (it.q + ' ' + it.a + ' ' + (it.qe || '') + ' ' + (it.ae || '') + ' ' + it.t).toLowerCase();
    return hay.indexOf(Q.toLowerCase()) >= 0;
  }

  function render() {
    if (!DATA) return;
    var list = DATA.filter(matches);
    if (count) count.textContent = num(list.length) + ' سؤال';
    if (!list.length) { out.innerHTML = '<p class="src" style="text-align:center;padding:14px">مفيش سؤال بالكلمة دي. جرّب كلمة تانية.</p>'; return; }
    var html = '';
    list.forEach(function (it, i) {
      html += '<div class="qaa_item"><div class="qaa_q"><span class="qaa_n">' + num(i + 1) + '.</span> ' + esc(it.q) + '</div>' +
        '<div class="qaa_a">' + esc(it.a) + '</div>' +
        (it.qe ? '<div class="qaa_en">' + esc(it.qe) + '</div><div class="qaa_en">' + esc(it.ae) + '</div>' : '') +
        '<div class="qaa_src">المصدر: ' + esc(it.s) + (it.u ? ' — <a href="' + esc(it.u) + '" target="_blank" rel="noopener">الرابط</a>' : '') + '</div></div>';
    });
    out.innerHTML = html;
    var a = out.querySelector('.qaa_a');
    if (a) a.classList.add('qf');
  }

  function init() {
    (window.__qaP || (window.__qaP = fetch('/qa.json?v=20261208a').then(function (r) { return r.json(); }).catch(function (e) { window.__qaP = null; throw e; }))).then(function (d) {
      DATA = d;
      renderChips();
      render();
    }).catch(function () {
      out.innerHTML = '<p class="src" style="text-align:center;padding:14px">مش قادر أحمّل الأسئلة دلوقتي. جرّب تحديث الصفحة.</p>';
    });
    if (box) box.addEventListener('input', function () { Q = box.value.trim(); render(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
