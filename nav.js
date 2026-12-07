/* أزرار تنقل ثابتة: رجوع، تقدم، أعلى، أسفل — تعمل في كل صفحات جنة القرءان */
(function(){
 if(window.__nav4)return; window.__nav4=1;
 var css='.nav4{position:fixed;left:12px;bottom:12px;z-index:45;display:flex;flex-direction:column;gap:8px;direction:ltr}'
 +'.nav4 button{width:46px;height:46px;min-width:44px;min-height:44px;border-radius:14px;border:2px solid #0e7490;background:#fff;color:#0e7490;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 8px #0002;touch-action:manipulation}'
 +'.nav4 button svg{width:24px;height:24px;display:block;fill:currentColor}'
 +'.nav4 button:active{transform:scale(.96)}'
 +'.nav4 button[disabled]{opacity:.38;cursor:default;box-shadow:none}'
 +'body.dark .nav4 button{background:#12303f;color:#8fe3c9;border-color:#2f7d68;box-shadow:0 2px 8px #0006}'
 +'body.hc .nav4 button{background:#000;color:#fff;border-color:#fff}'
 +'@media(max-width:400px){.nav4{left:8px;bottom:8px;gap:6px}.nav4 button{width:44px;height:44px;border-radius:12px}.nav4 button svg{width:22px;height:22px}}'
 +'@media print{.nav4{display:none}}';
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 var SVG={
  back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 16 12l-7.5 7.5-1.7-1.7L12.6 12 6.8 6.2z"/></svg>',
  fwd:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 8 12l7.5 7.5 1.7-1.7L11.4 12l5.8-5.8z"/></svg>',
  up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5 4.5 13l1.7 1.7L11 9.9V19h2V9.9l4.8 4.8L19.5 13z"/></svg>',
  down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 18.5 19.5 11l-1.7-1.7L13 14.1V5h-2v9.1L6.2 9.3 4.5 11z"/></svg>'
 };
 var w=document.createElement('div');w.className='nav4';w.setAttribute('role','group');w.setAttribute('aria-label','أزرار التنقل');
 w.innerHTML='<button type="button" data-k="up" aria-label="أعلى الصفحة" title="أعلى الصفحة">'+SVG.up+'</button>'
  +'<button type="button" data-k="back" aria-label="رجوع" title="رجوع">'+SVG.back+'</button>'
  +'<button type="button" data-k="fwd" aria-label="تقدم" title="تقدم">'+SVG.fwd+'</button>'
  +'<button type="button" data-k="down" aria-label="أسفل الصفحة" title="أسفل الصفحة">'+SVG.down+'</button>';
 document.body.appendChild(w);
 var b=w.querySelector('[data-k=back]'),f=w.querySelector('[data-k=fwd]'),u=w.querySelector('[data-k=up]'),d=w.querySelector('[data-k=down]');
 var canFwd=false;
 function sync(){b.disabled=!(history.length>1);f.disabled=!canFwd}
 b.addEventListener('click',function(){canFwd=true;history.back();setTimeout(sync,400)});
 f.addEventListener('click',function(){history.forward();setTimeout(sync,400)});
 u.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
 d.addEventListener('click',function(){window.scrollTo({top:document.documentElement.scrollHeight,behavior:'smooth'})});
 window.addEventListener('popstate',sync);
 sync();
})();

/* إخفاء اللغات التي ليس لها نصوص فعلية في الموقع */
(function(){var KEEP=['ar','en','fr','ur','id','tr'];var s=document.getElementById('lang');if(!s)return;[].slice.call(s.options).forEach(function(o){if(KEEP.indexOf(o.value)===-1)o.remove()});try{var l=localStorage.getItem('lg');if(l&&KEEP.indexOf(l)===-1){localStorage.setItem('lg','en');s.value='en'}}catch(e){}})();

/* ===== التفسير: الميسر والسعدي — بيانات مركز تفسير للدراسات القرآنية (CC BY 4.0) ===== */
(function(){
 if(window.__jqTafMod)return; window.__jqTafMod=1;
 function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
 function en(){try{return (window.jqLang||document.documentElement.lang)==='en'}catch(e){return false}}
 var L={ar:{t:'التفسير',m:'الميسر',s:'السعدي',more:'اقرأ المزيد',less:'اقصر',close:'إغلاق',
   att:'المصدر: مركز تفسير للدراسات القرآنية (<a href="https://tafsir.net" target="_blank" rel="noopener">tafsir.net</a>) — النص منقول كما هو دون تعديل. الرخصة: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>',
   hint:'اضغط على أي آية لتقرأ تفسيرها',ay:'الآية'},
  en:{t:'Tafsir',m:'Al-Muyassar',s:'As-Saadi',more:'Read more',less:'Show less',close:'Close',
   att:'Source: Tafsir Center for Quranic Studies (<a href="https://tafsir.net" target="_blank" rel="noopener">tafsir.net</a>) — reproduced verbatim, without modification. Licence: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>',
   hint:'Tap any verse to read its tafsir',ay:'Verse'}};
 var LIM=600, ed='m', curS=0, curA=0, cache={}, expanded=false, shown=false;
 function t(){return en()?L.en:L.ar}
 function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n}
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
 var card,hd,sub,tb,tx,more,att,close,hint;
 function build(){
  var reader=document.getElementById('reader'), text=document.getElementById('text');
  if(!reader||!text||document.getElementById('jqtaf'))return false;
  var st=document.createElement('style');
  st.textContent='#jqtaf{display:none}#jqtaf.on{display:block!important;background:#fff;border-radius:16px;padding:16px 14px;box-shadow:0 2px 10px #0002;margin:10px 0 4px}#jqtaf h2{font-size:20px;margin:0 0 2px;color:#0e7490}'
   +'#jqtaf .jqsub{font-size:16px;color:#31555f;margin:0 0 10px}'
   +'#jqtaf .jqtb{display:flex;gap:8px;flex-wrap:nowrap;overflow-x:auto;margin:0 0 10px;padding-bottom:2px}'
   +'#jqtaf .jqtb button{flex:0 0 auto;min-height:44px;padding:8px 14px;border:2px solid #0e7490;border-radius:12px;background:#fff;color:#0e7490;font:inherit;font-size:17px;font-weight:800;cursor:pointer}'
   +'#jqtaf .jqtb button[aria-pressed="true"]{background:#0e7490;color:#fff}'
   +'#jqtaf .jqtx{font-size:19px;line-height:2;color:#12303a;white-space:pre-wrap}'
   +'#jqtaf .jqmore,#jqtaf .jqclose{min-height:44px;padding:8px 16px;border:2px solid #0e7490;border-radius:12px;background:#fff;color:#0e7490;font:inherit;font-size:17px;font-weight:800;cursor:pointer;margin-top:10px}'
   +'#jqtaf .jqclose{border-color:#7a8f96;color:#31555f;margin-inline-start:8px}'
   +'#jqtaf .jqatt{margin-top:12px;padding-top:10px;border-top:1px solid #cfe3ea;font-size:16px;line-height:1.9;color:#1d3f47}'
   +'#jqtaf .jqatt a{color:#0b6b86}'
   +'#jqhint{font-size:16px;color:#31555f;margin:6px 0 0;text-align:center}'
   +'body.dark #jqtaf .jqtx{color:#e6f1f5}body.dark #jqtaf .jqatt{color:#b9d6de}body.dark #jqtaf h2{color:#8fe3c9}';
  document.head.appendChild(st);
  card=el('div','jqcard'); card.id='jqtaf';
  hd=el('h2'); sub=el('p','jqsub'); tb=el('div','jqtb'); tx=el('div','jqtx'); more=el('button','jqmore'); close=el('button','jqclose'); att=el('p','jqatt');
  tb.setAttribute('role','group');
  ['m','s'].forEach(function(k){var b=el('button');b.type='button';b.setAttribute('data-e',k);b.addEventListener('click',function(){ed=k;expanded=false;paint();load()});tb.appendChild(b)});
  more.type='button'; close.type='button';
  more.addEventListener('click',function(){expanded=!expanded;paint()});
  close.addEventListener('click',function(){card.classList.remove('on');shown=false;var s=document.querySelectorAll('#text .v.sel');[].forEach.call(s,function(x){x.classList.remove('sel')})});
  card.appendChild(hd);card.appendChild(sub);card.appendChild(tb);card.appendChild(tx);card.appendChild(more);card.appendChild(close);card.appendChild(att);
  reader.appendChild(card);
  hint=el('p','jqhint'); hint.id='jqhint'; text.parentNode.insertBefore(hint,text);
  text.addEventListener('click',function(ev){var v=ev.target;while(v&&v!==text&&!(v.classList&&v.classList.contains('v')))v=v.parentNode;if(!v||v===text)return;
    var n=null,m=/pick\((\d+)/.exec(v.getAttribute('onclick')||'');if(m)n=+m[1];
    setTimeout(function(){open(n)},30)},true);
  return true;
 }
 function sname(){try{var e=document.getElementById('sname');return (e&&e.textContent||'').trim()}catch(e){return ''}}
 function label(){
  var x=t();var sn=sname();hd.textContent=(sn?sn+' — ':'')+x.ay+' '+num(curA);sub.textContent=x[ed];more.textContent=expanded?x.less:x.more;close.textContent=x.close;att.innerHTML=x.att;hint.textContent=x.hint;
  [].forEach.call(tb.querySelectorAll('button'),function(b){var k=b.getAttribute('data-e');b.textContent=x[k];b.setAttribute('aria-pressed',k===ed?'true':'false')});
 }
 function num(n){try{return (en()?String(n):(window.mbAr?mbAr(n):String(n)))}catch(e){return String(n)}}
 function paint(){
  label();
  var d=cache[curS];var s=d?(d[String(curA)]||''):null;
  if(s===null){tx.textContent='…';return}
  if(!s){tx.textContent=en()?'(no tafsir for this verse)':'(لا يوجد تفسير لهذه الآية)';more.style.display='none';return}
  if(expanded||s.length<=LIM){tx.textContent=s;more.style.display=s.length>LIM?'inline-block':'none'}
  else{tx.textContent=s.slice(0,LIM).replace(/\s+\S*$/,'')+'…';more.style.display='inline-block'}
 }
 function surahNo(){
  try{if(typeof window.cur==='number'&&window.cur)return window.cur}catch(e){}
  var p=null;try{p=JSON.parse(localStorage.getItem('jq_pos')||'null')}catch(e){}
  if(p&&p.s)return p.s;
  try{var l=JSON.parse(localStorage.getItem('jq_last')||'null');if(l&&l.s)return l.s}catch(e){}
  return 1;
 }
 function load(){
  var s=curS||surahNo();
  if(cache[s]){paint();return}
  tx.textContent='…';
  fetch('tafsir/'+(ed==='s'?'s':'m')+'/'+pad3(s)+'.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(d){cache[s]=d;paint()}).catch(function(){tx.textContent=en()?'Could not load the tafsir':'تعذر تحميل التفسير';more.style.display='none'})
 }
 function open(a){
  var s=surahNo();
  if(!a){var m=/pick\((\d+)/;a=curA}
  curS=s;curA=a;shown=true;card.classList.add('on');paint();load();
  try{card.scrollIntoView({block:'nearest'})}catch(e){}
 }
 ready(function(){
  if(!build())return;
  var _o=window.openS;if(typeof _o==='function'){window.openS=function(n){var r=_o.apply(this,arguments);curS=n;cache[n]=cache[n]||null;if(shown){curA=1;paint();load()}return r}}
  var _p=window.pick;if(typeof _p==='function'){window.pick=function(a,e){var r=_p.apply(this,arguments);try{open(a)}catch(x){}return r}}
  label();
 });
})();

/* إخفاء أسهم التنقل العائمة على الشاشات الصغيرة (الموبايل) */
(function(){var st=document.createElement('style');st.textContent='@media(max-width:600px){.nav4{display:none!important}}';document.head.appendChild(st)})();

/* التفسير: الميسر والسعدي من مركز تفسير للدراسات القرآنية.
   المصدر: https://github.com/tafsircenter/tafsir-mcp (ملف LICENSE-DATA) وصفحة البيانات https://huggingface.co/datasets/tafsircenter/tafsir-mcp-data
   نص الترخيص: «The Quranic content database accompanying this software (quran.db) is the intellectual property of Tafsir Center for Quranic Studies (مركز تفسير للدراسات القرآنية), licensed under Creative Commons Attribution 4.0 International (CC BY 4.0). ... Attribution — You must give appropriate credit to: "Tafsir Center for Quranic Studies (https://tafsir.net)". Provide a link to the license, and indicate if changes were made.»
   النص يُعرض كما هو دون تعديل. */
/* ===== التفسير: الميسر والسعدي — بيانات مركز تفسير للدراسات القرآنية (CC BY 4.0) ===== */
(function(){
 if(window.__jqTafMod)return; window.__jqTafMod=1;
 function ready(f){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()}
 function en(){try{return (window.jqLang||document.documentElement.lang)==='en'}catch(e){return false}}
 var L={ar:{t:'التفسير',m:'الميسر',s:'السعدي',more:'اقرأ المزيد',less:'اقصر',close:'إغلاق',
   att:'المصدر: مركز تفسير للدراسات القرآنية (<a href="https://tafsir.net" target="_blank" rel="noopener">tafsir.net</a>) — النص منقول كما هو دون تعديل. الرخصة: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>',
   hint:'اضغط على أي آية لتقرأ تفسيرها',ay:'الآية'},
  en:{t:'Tafsir',m:'Al-Muyassar',s:'As-Saadi',more:'Read more',less:'Show less',close:'Close',
   att:'Source: Tafsir Center for Quranic Studies (<a href="https://tafsir.net" target="_blank" rel="noopener">tafsir.net</a>) — reproduced verbatim, without modification. Licence: <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>',
   hint:'Tap any verse to read its tafsir',ay:'Verse'}};
 var LIM=600, ed='m', curS=0, curA=0, cache={}, expanded=false, shown=false;
 function t(){return en()?L.en:L.ar}
 function pad3(n){n=String(n);while(n.length<3)n='0'+n;return n}
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
 var card,hd,sub,tb,tx,more,att,close,hint;
 function build(){
  var reader=document.getElementById('reader'), text=document.getElementById('text');
  if(!reader||!text||document.getElementById('jqtaf'))return false;
  var st=document.createElement('style');
  st.textContent='#jqtaf{display:none}#jqtaf.on{display:block!important;background:#fff;border-radius:16px;padding:16px 14px;box-shadow:0 2px 10px #0002;margin:10px 0 4px}#jqtaf h2{font-size:20px;margin:0 0 2px;color:#0e7490}'
   +'#jqtaf .jqsub{font-size:16px;color:#31555f;margin:0 0 10px}'
   +'#jqtaf .jqtb{display:flex;gap:8px;flex-wrap:nowrap;overflow-x:auto;margin:0 0 10px;padding-bottom:2px}'
   +'#jqtaf .jqtb button{flex:0 0 auto;min-height:44px;padding:8px 14px;border:2px solid #0e7490;border-radius:12px;background:#fff;color:#0e7490;font:inherit;font-size:17px;font-weight:800;cursor:pointer}'
   +'#jqtaf .jqtb button[aria-pressed="true"]{background:#0e7490;color:#fff}'
   +'#jqtaf .jqtx{font-size:19px;line-height:2;color:#12303a;white-space:pre-wrap}'
   +'#jqtaf .jqmore,#jqtaf .jqclose{min-height:44px;padding:8px 16px;border:2px solid #0e7490;border-radius:12px;background:#fff;color:#0e7490;font:inherit;font-size:17px;font-weight:800;cursor:pointer;margin-top:10px}'
   +'#jqtaf .jqclose{border-color:#7a8f96;color:#31555f;margin-inline-start:8px}'
   +'#jqtaf .jqatt{margin-top:12px;padding-top:10px;border-top:1px solid #cfe3ea;font-size:16px;line-height:1.9;color:#1d3f47}'
   +'#jqtaf .jqatt a{color:#0b6b86}'
   +'#jqhint{font-size:16px;color:#31555f;margin:6px 0 0;text-align:center}'
   +'body.dark #jqtaf .jqtx{color:#e6f1f5}body.dark #jqtaf .jqatt{color:#b9d6de}body.dark #jqtaf h2{color:#8fe3c9}';
  document.head.appendChild(st);
  card=el('div','jqcard'); card.id='jqtaf';
  hd=el('h2'); sub=el('p','jqsub'); tb=el('div','jqtb'); tx=el('div','jqtx'); more=el('button','jqmore'); close=el('button','jqclose'); att=el('p','jqatt');
  tb.setAttribute('role','group');
  ['m','s'].forEach(function(k){var b=el('button');b.type='button';b.setAttribute('data-e',k);b.addEventListener('click',function(){ed=k;expanded=false;paint();load()});tb.appendChild(b)});
  more.type='button'; close.type='button';
  more.addEventListener('click',function(){expanded=!expanded;paint()});
  close.addEventListener('click',function(){card.classList.remove('on');shown=false;var s=document.querySelectorAll('#text .v.sel');[].forEach.call(s,function(x){x.classList.remove('sel')})});
  card.appendChild(hd);card.appendChild(sub);card.appendChild(tb);card.appendChild(tx);card.appendChild(more);card.appendChild(close);card.appendChild(att);
  reader.appendChild(card);
  hint=el('p','jqhint'); hint.id='jqhint'; text.parentNode.insertBefore(hint,text);
  text.addEventListener('click',function(ev){var v=ev.target;while(v&&v!==text&&!(v.classList&&v.classList.contains('v')))v=v.parentNode;if(!v||v===text)return;
    var n=null,m=/pick\((\d+)/.exec(v.getAttribute('onclick')||'');if(m)n=+m[1];
    setTimeout(function(){open(n)},30)},true);
  return true;
 }
 function sname(){try{var e=document.getElementById('sname');return (e&&e.textContent||'').trim()}catch(e){return ''}}
 function label(){
  var x=t();var sn=sname();hd.textContent=(sn?sn+' — ':'')+x.ay+' '+num(curA);sub.textContent=x[ed];more.textContent=expanded?x.less:x.more;close.textContent=x.close;att.innerHTML=x.att;hint.textContent=x.hint;
  [].forEach.call(tb.querySelectorAll('button'),function(b){var k=b.getAttribute('data-e');b.textContent=x[k];b.setAttribute('aria-pressed',k===ed?'true':'false')});
 }
 function num(n){try{return (en()?String(n):(window.mbAr?mbAr(n):String(n)))}catch(e){return String(n)}}
 function paint(){
  label();
  var d=cache[curS];var s=d?(d[String(curA)]||''):null;
  if(s===null){tx.textContent='…';return}
  if(!s){tx.textContent=en()?'(no tafsir for this verse)':'(لا يوجد تفسير لهذه الآية)';more.style.display='none';return}
  if(expanded||s.length<=LIM){tx.textContent=s;more.style.display=s.length>LIM?'inline-block':'none'}
  else{tx.textContent=s.slice(0,LIM).replace(/\s+\S*$/,'')+'…';more.style.display='inline-block'}
 }
 function surahNo(){
  try{if(typeof window.cur==='number'&&window.cur)return window.cur}catch(e){}
  var p=null;try{p=JSON.parse(localStorage.getItem('jq_pos')||'null')}catch(e){}
  if(p&&p.s)return p.s;
  try{var l=JSON.parse(localStorage.getItem('jq_last')||'null');if(l&&l.s)return l.s}catch(e){}
  return 1;
 }
 function load(){
  var s=curS||surahNo();
  if(cache[s]){paint();return}
  tx.textContent='…';
  fetch('tafsir/'+(ed==='s'?'s':'m')+'/'+pad3(s)+'.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(d){cache[s]=d;paint()}).catch(function(){tx.textContent=en()?'Could not load the tafsir':'تعذر تحميل التفسير';more.style.display='none'})
 }
 function open(a){
  var s=surahNo();
  if(!a){var m=/pick\((\d+)/;a=curA}
  curS=s;curA=a;shown=true;card.classList.add('on');paint();load();
  try{card.scrollIntoView({block:'nearest'})}catch(e){}
 }
 ready(function(){
  if(!build())return;
  var _o=window.openS;if(typeof _o==='function'){window.openS=function(n){var r=_o.apply(this,arguments);curS=n;cache[n]=cache[n]||null;if(shown){curA=1;paint();load()}return r}}
  var _p=window.pick;if(typeof _p==='function'){window.pick=function(a,e){var r=_p.apply(this,arguments);try{open(a)}catch(x){}return r}}
  label();
 });
})();

/* إخفاء بقايا الصوت: زر «آية بآية» وأي سطر إسناد لصوت Quran Foundation أو mp3quran */
(function(){
 if(window.__jqNoAudio)return; window.__jqNoAudio=1;
 function hide(){
  try{
   var btns=document.querySelectorAll('#reader button, #reader .b');
   for(var i=0;i<btns.length;i++){
    var t=(btns[i].textContent||'').trim();
    if(t==='آية بآية'||t==='استمع للآية'||t==='▶ استمع'||t==='استمع')btns[i].style.display='none';
   }
   var divs=document.querySelectorAll('div');
   for(var j=0;j<divs.length;j++){
    var d=divs[j];
    if(d.childElementCount>6)continue;
    var tx=d.textContent||'';
    if(tx.indexOf('api.quran.com')!==-1||tx.indexOf('mp3quran.net')!==-1||tx.indexOf('Quran Foundation')!==-1)d.style.display='none';
   }
   var vb=document.getElementById('vbar'); if(vb)vb.style.display='none';
  }catch(e){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hide);else hide();
 setTimeout(hide,1500);setTimeout(hide,4000);
})();
