/* © سامي صالح. وضع كبير ومريح — زر واحد في أعلى كل صفحة. لا طلبات شبكة. */
(function () {
  'use strict';
  var KEY = 'sami.bigmode';
  var root = document.documentElement;
  var CSS = [
    'html.bm{-webkit-text-size-adjust:100%}',
    'html.bm body{background:#ffffff !important;color:#0b1b22 !important;font-size:24px !important;line-height:2.05 !important}',
    'html.bm p,html.bm li,html.bm dd,html.bm td,html.bm .ayah,html.bm .dhikr,html.bm .src,html.bm .cnt,html.bm .lead{font-size:25px !important;line-height:2.05 !important;color:#0b1b22 !important}',
    'html.bm .src,html.bm .cnt,html.bm small,html.bm .ref{font-size:19px !important;color:#26424e !important}',
    'html.bm h1{font-size:38px !important;line-height:1.5 !important}',
    'html.bm h2{font-size:31px !important;line-height:1.6 !important}',
    'html.bm h3{font-size:26px !important;line-height:1.7 !important}',
    'html.bm button,html.bm .b,html.bm a.btn,html.bm input,html.bm select{font-size:21px !important;min-height:58px !important;padding:12px 20px !important}',
    'html.bm .card,html.bm .tj-card,html.bm section.card{background:#ffffff !important;border:2px solid #86b7c9 !important;box-shadow:none !important}',
    'html.bm a{color:#075a72 !important;text-decoration:underline}',
    'html.bm .ayah{font-size:29px !important;line-height:2.35 !important}',
    'html.bm .sami-headbar a,html.bm .sami-headbar button{padding:0 !important;min-height:46px !important;min-width:46px !important;font-size:0 !important}',
    'html.bm .sami-headbar svg{width:26px !important;height:26px !important;min-width:26px !important;flex:0 0 auto !important}',
    'html.bm svg.ic{width:22px !important;height:22px !important;min-width:22px !important;flex:0 0 auto !important}',
    'html.bm button:has(> svg:only-child){padding:8px 10px !important;min-width:46px !important}',
    'html.bm header{flex-wrap:wrap !important;row-gap:8px !important;height:auto !important;align-items:center !important}',
    'html.bm header h1{font-size:24px !important;line-height:1.4 !important;flex:0 1 auto !important;min-width:0 !important;white-space:nowrap !important;overflow:visible !important}',
    'html.bm header>button{flex:0 0 auto !important;padding:6px 10px !important;min-height:44px !important;min-width:44px !important}',
    'html.bm #hdr{flex:1 1 100% !important;order:9 !important;margin-top:4px !important}',
    'html.bm .deco{display:none !important}',
    'html.bm *{box-shadow:none !important;text-shadow:none !important}',
    '.bm-bar{position:relative;z-index:2147482500;display:flex;justify-content:center;padding:10px 12px 4px;background:transparent}',
    '.bm-btn{font-family:inherit;font-size:18px;font-weight:800;line-height:1.2;padding:12px 22px;border-radius:999px;border:3px solid #0e7490;background:#ffffff;color:#075a72;cursor:pointer;min-height:52px;box-shadow:0 2px 8px rgba(0,0,0,.12)}',
    '.bm-btn:active{transform:scale(.98)}',
    'html.bm .bm-btn{background:#0e7490;color:#ffffff;border-color:#0a5b73;font-size:21px;min-height:58px}',
    '@media(max-width:420px){.bm-btn{font-size:17px;padding:11px 16px}}',
    '@media print{.bm-bar{display:none}}'
  ].join('\n');

  function store(v) { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {} }
  function saved() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }

  function apply(on) {
    if (on) root.classList.add('bm'); else root.classList.remove('bm');
    var b = document.getElementById('bm-btn');
    if (b) {
      b.textContent = on ? 'رجوع للوضع العادي' : 'وضع كبير ومريح';
      b.setAttribute('aria-label', on ? 'رجوع للوضع العادي' : 'تشغيل وضع كبير ومريح للقراءة');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.title = on ? 'إرجاع الخط والألوان لحجمها الطبيعي' : 'تكبير الخط وتقوية التباين وتكبير الأزرار';
    }
  }

  function build() {
    if (document.getElementById('bm-bar')) return;
    var st = document.createElement('style');
    st.id = 'bm-css';
    st.textContent = CSS;
    document.head.appendChild(st);
    var bar = document.createElement('div');
    bar.className = 'bm-bar';
    bar.id = 'bm-bar';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'bm-btn';
    btn.className = 'bm-btn';
    btn.addEventListener('click', function () {
      var on = !root.classList.contains('bm');
      apply(on);
      store(on);
    });
    bar.appendChild(btn);
    var body = document.body;
    if (body.firstChild) body.insertBefore(bar, body.firstChild); else body.appendChild(bar);
    apply(saved());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
