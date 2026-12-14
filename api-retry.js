/* © سامي صالح — حماية من التحميل المعلق:
   1) أي fetch بياخد مهلة ٩ ثواني وبعدها بيفشل بدل ما يفضل معلّق.
   2) أي مكان لسه مكتوب فيه «جارٍ التحميل» بعد ١٢ ثانية بيظهر تحته زرار «إعادة المحاولة».
   مفيش أي طلبات شبكة من الملف ده. */
(function () {
  if (window.__jqGuard) return;
  window.__jqGuard = 1;
  var TIMEOUT = 9000;
  var origFetch = window.fetch ? window.fetch.bind(window) : null;

  window.jqFail = function (el, msg, retry) {
    if (!el) return;
    var wrap = document.createElement('div');
    wrap.style.cssText = 'background:#fff8e6;border:1px solid #e6cf94;border-radius:12px;padding:10px 12px;margin-top:8px;text-align:right;font-size:17px;color:#6b5312';
    wrap.textContent = msg || 'تعذر التحميل. اتأكد من الاتصال وجرّب تاني.';
    if (typeof retry === 'function') {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'إعادة المحاولة';
      b.style.cssText = 'display:block;margin-top:8px;font:inherit;font-size:17px;font-weight:800;padding:8px 16px;border-radius:12px;border:2px solid #0e7490;background:#fff;color:#0a5b73;cursor:pointer';
      b.addEventListener('click', function () { wrap.remove(); retry(); });
      wrap.appendChild(b);
    }
    el.innerHTML = '';
    el.appendChild(wrap);
  };

  if (origFetch) {
    window.fetch = function (input, init) {
      init = init || {};
      if (init.signal) return origFetch(input, init);
      var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
      if (!ctrl) return origFetch(input, init);
      init.signal = ctrl.signal;
      var t = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, TIMEOUT);
      return origFetch(input, init).then(function (r) {
        clearTimeout(t);
        return r;
      }, function (e) {
        clearTimeout(t);
        throw e;
      });
    };
  }

  function scan() {
    var nodes = document.querySelectorAll('div,p,span,section');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.__jqRetry) continue;
      var txt = (el.textContent || '').trim();
      if (txt.length > 40) continue;
      if (txt.indexOf('جارٍ التحميل') !== 0 && txt.indexOf('جاري التحميل') !== 0) continue;
      if (el.querySelector && el.querySelector('button')) continue;
      el.__jqRetry = 1;
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = 'إعادة المحاولة';
      b.style.cssText = 'display:block;margin-top:8px;font:inherit;font-size:17px;font-weight:800;padding:8px 16px;border-radius:12px;border:2px solid #0e7490;background:#fff;color:#0a5b73;cursor:pointer';
      b.addEventListener('click', function () { location.reload(); });
      var note = document.createElement('div');
      note.style.cssText = 'background:#fff8e6;border:1px solid #e6cf94;border-radius:12px;padding:10px 12px;margin-top:8px;font-size:17px;color:#6b5312;text-align:right';
      note.textContent = 'التحميل واقف. اتأكد من الاتصال وجرّب تاني.';
      note.appendChild(b);
      el.parentNode && el.parentNode.insertBefore(note, el.nextSibling);
    }
  }

  function start() {
    setTimeout(scan, 12000);
    setInterval(scan, 15000);
  }
  if (document.readyState === 'complete' || document.readyState === 'interactive') start();
  else document.addEventListener('DOMContentLoaded', start);
})();
