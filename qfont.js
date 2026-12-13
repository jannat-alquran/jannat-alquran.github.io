/* جنة القرءان — خط المصحف (KFGQPC Hafs) لكل نص قرآني في الموقع، والخط مستضاف جوّه الموقع */
(function () {
  'use strict';
  var FF = 'KFGQPC Hafs';
  var W2 = '/fonts/KFGQPC-Hafs-V30.woff2';
  var TTF = '/fonts/KFGQPC%20Hafs%20V30.ttf';
  var RE = /[\u06D6-\u06ED\u0670\u08F0-\u08F2]/;
  var CSS = '@font-face{font-family:"' + FF + '";src:url("' + W2 + '") format("woff2"),url("' + TTF + '") format("truetype");font-weight:400;font-style:normal;font-display:swap}' +
    '.qf,#jqHeroT,#tayt,.tayt{font-family:"' + FF + '","Amiri","Noto Naskh Arabic","Traditional Arabic",Tahoma,sans-serif!important;letter-spacing:0!important}';

  function addStyle() {
    if (document.getElementById('qfont_css')) return;
    var s = document.createElement('style');
    s.id = 'qfont_css';
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  function tag(root) {
    if (!root || root.nodeType !== 1) return;
    var cands = [], w, n;
    try { w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false); } catch (e) { return; }
    while ((n = w.nextNode())) {
      var p = n.parentNode;
      if (!p || p.nodeType !== 1) continue;
      var tn = p.nodeName;
      if (tn === 'SCRIPT' || tn === 'STYLE' || tn === 'NOSCRIPT' || tn === 'TEXTAREA' || tn === 'INPUT') continue;
      if (!RE.test(n.nodeValue)) continue;
      if (p.classList && p.classList.contains('qf')) continue;
      if (p.closest && p.closest('.qf')) continue;
      cands.push(p);
    }
    for (var i = 0; i < cands.length; i++) {
      var a = cands[i], drop = false;
      for (var j = 0; j < cands.length; j++) {
        if (i !== j && a !== cands[j] && a.contains(cands[j])) { drop = true; break; }
      }
      if (!drop) a.classList.add('qf');
    }
  }

  var timer = null, pending = [];
  function queue(node) {
    if (node && node.nodeType === 1) pending.push(node);
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      var list = pending; pending = [];
      if (!list.length) { tag(document.body); return; }
      for (var i = 0; i < list.length; i++) { if (list[i].isConnected) tag(list[i]); }
    }, 250);
  }

  function init() {
    addStyle();
    tag(document.body);
    try {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var m = muts[i];
          if (m.type === 'characterData') { queue(m.target.parentNode); continue; }
          var added = m.addedNodes;
          if (!added) continue;
          for (var k = 0; k < added.length; k++) {
            if (added[k].nodeType === 1) queue(added[k]);
          }
        }
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
