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
  curS=s;curA=a;shown=true;try{var _rd=document.getElementById('reader');if(_rd&&card.parentNode!==_rd)_rd.appendChild(card)}catch(e){}card.classList.add('on');paint();load();
  try{card.scrollIntoView({block:'nearest'})}catch(e){}
 }
 ready(function(){
  if(!build())return;
  var _o=window.openS;if(typeof _o==='function'){window.openS=function(n){var r=_o.apply(this,arguments);curS=n;cache[n]=cache[n]||null;if(shown){curA=1;paint();load()}return r}}
  var _p=window.pick;if(typeof _p==='function'){window.pick=function(a,e){var r=_p.apply(this,arguments);try{show('quran')}catch(x){}try{open(a)}catch(x){}return r}}
  label();
 });
})();

/* إخفاء أسهم التنقل العائمة على الشاشات الصغيرة (الموبايل) */
(function(){var st=document.createElement('style');st.textContent='@media(max-width:600px){.nav4{display:none!important}}';document.head.appendChild(st)})();

/* استكمال إزالة الصوت: إخفاء أسطر الإسناد الصوتية فقط (أعمق عنصر يحتوي النص) */
(function(){
 if(window.__jqNoAudio2)return; window.__jqNoAudio2=1;
 function leaf(txt){
  var d=document.querySelectorAll('div, p'), hit=[];
  for(var i=0;i<d.length;i++){
   var t=d[i].textContent||'';
   if(t.indexOf(txt)===-1)continue;
   var sub=d[i].querySelectorAll('div, p'), deeper=false;
   for(var j=0;j<sub.length;j++){if((sub[j].textContent||'').indexOf(txt)!==-1){deeper=true;break}}
   if(!deeper)hit.push(d[i]);
  }
  return hit;
 }
 function hide(){
  try{
   ['api.quran.com','verses.quran.com'].forEach(function(k){
    leaf(k).forEach(function(e){e.style.display='none'});
   });
  }catch(e){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hide);else hide();
 setTimeout(hide,1500);setTimeout(hide,4000);
})();

/* ===== v262: مسافة أسفل كارت التفسير + إيقاف صوت quran.com نهائيًا =====
   سبب إيقاف الصوت: شروط موقع quran.com تمنع الاستخدام غير الشخصي/غير التجاري ونشر المحتوى
   https://quran.com/terms-and-conditions  §1.4 «...FOR YOUR PERSONAL, NON-COMMERCIAL USE ONLY...»
   §2.3 «...you will not copy, reproduce, alter, modify, create derivative works from, rent, lease,
   loan, sell, distribute or publicly display any of the Content (except for your own personal,
   non commercial use) accessed by the Service without the prior written consent of Quran.com.»
   أُلغي طلب api.quran.com وأُخفي زر «استمع للآية» وأُبقيت تلاوات mp3quran كما هي بإسنادها. */
(function(){
 function addCss(){try{var st=document.createElement('style');
  st.textContent='#jqtaf.on{margin-bottom:96px!important}#reader{padding-bottom:6px}';
  document.head.appendChild(st);}catch(e){}}
 function hideListen(){try{[].forEach.call(document.querySelectorAll('button'),function(b){
  var t=(b.textContent||'').trim();if(/استمع للآية|Listen to the verse|Listen to verse/.test(t))b.style.display='none';});}catch(e){}}
 function init(){addCss();hideListen();setTimeout(hideListen,1500);setTimeout(hideListen,4000);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
 setTimeout(init,2000);
 try{Object.defineProperty(window,'jqAyahs',{configurable:true,get:function(){return function(){}},set:function(){}});}catch(e){window.jqAyahs=function(){};}
})();

/* ===== v264: إرجاع مشغّل تلاوة السورة (mp3quran.net) بعد التحقق من ترخيصه =====
   المصدر: https://www.mp3quran.net/ar/privacy — «الحقوق: جميع الحقوق متاحة للجميع و يحق لأي زائر أو مطور استخدام اي مادة أو رابط من الموقع»
   النسخة الإنجليزية: https://www.mp3quran.net/privacy-en.html — «Copyrights: All rights are available to everyone, and we allow any visitor or developer to copy any material or use any link on the website.»
   بناءً على ذلك: يُعرض مشغّل التلاوة وسطر المصدر mp3quran.net كما في باقي الأقسام.
   ملاحظة: صوت quran.com (api.quran.com / verses.quran.com) يظل ملغيًا لعدم السماح به في شروطه. */
(function(){
 if(window.__jqAudioBack)return; window.__jqAudioBack=1;
 function show(el){try{if(el&&el.style.display==='none'){el.style.display='';}}catch(e){}}
 function targets(){
  var out=[],rd=document.getElementById('reader');if(!rd)return out;
  [].forEach.call(rd.children,function(c){
   if(c.children&&c.children.length&&c.querySelector&&c.querySelector('div,section,audio'))return;
   var x=c.textContent||'';
   if(c.id==='qa'||/mp3quran/i.test(x)||/القارئ|Reciter/.test(x))out.push(c);
  });
  return out;
 }
 function boot(){
  var rd=document.getElementById('reader');if(!rd)return;
  var run=function(){targets().forEach(show)};
  try{var mo=new MutationObserver(run);mo.observe(rd,{attributes:true,subtree:true,attributeFilter:['style'],childList:true});}catch(e){}
  run();setInterval(run,500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
 setTimeout(boot,2500);
})();

/* ===== v265: نص إسناد تلاوة السورة بنص ترخيص mp3quran الحرفي ===== */
(function(){
 if(window.__jqAudioTxt)return; window.__jqAudioTxt=1;
 var AR='المصدر: mp3quran.net — الموقع يذكر: «جميع الحقوق متاحة للجميع ويحق لأي زائر أو مطور استخدام أي مادة أو رابط من الموقع». روابط استماع فقط ولا نستضيف أي ملف.';
 var EN='Source: mp3quran.net — the site states: "All rights are available to everyone, and we allow any visitor or developer to copy any material or use any link on the website." Streaming links only; we host no files.';
 function fix(){try{
  var rd=document.getElementById('reader');if(!rd)return;
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  [].forEach.call(rd.children,function(c){
   if(c.children&&c.children.length)return;
   var x=(c.textContent||'').trim();
   if(/^المصدر: mp3quran/.test(x)||/^Source: mp3quran/.test(x)){
    var want=en?EN:AR; if(x!==want)c.textContent=want;
   }
  });
 }catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
 setTimeout(fix,1500);setInterval(fix,900);
})();

/* ===== v266: عنوان كارت التفسير بالإنجليزية في وضع EN (اسم السورة كما في الفهرس) ===== */
(function(){
 if(window.__jqTafEnTitle)return; window.__jqTafEnTitle=1;
 function en(){try{return window.jqLang==='en'||/^en/i.test(document.documentElement.lang||'')}catch(e){return false}}
 function idxName(n){
  try{
   var b=document.querySelector('#surahs button[onclick="openS('+n+')"]');
   if(b){var t=(b.childNodes[0]&&b.childNodes[0].nodeValue||'').trim();var m=/^\s*\d+\s*[.\u0660-\u0669]*\s*(.+)$/.exec(t);if(m&&m[1])return m[1].trim()}
  }catch(e){}
  try{if(typeof S!=='undefined'&&S[n-1]&&S[n-1].englishName)return S[n-1].englishName}catch(e){}
  return '';
 }
 function ayah(){
  try{var all=document.querySelectorAll('#text .v');for(var i=0;i<all.length;i++)if(all[i].classList.contains('sel'))return i+1}catch(e){}
  return null;
 }
 function fix(){
  try{
   if(!en())return;
   var c=document.getElementById('jqtaf');if(!c||c.className.indexOf('on')===-1)return;
   var h=c.querySelector('h2');if(!h)return;
   var n=(typeof cur!=='undefined'&&cur)?cur:null;if(!n)return;
   var a=ayah();if(!a)return;
   var nm=idxName(n);if(!nm)return;
   var want=nm+' \u2014 Verse '+a;
   if((h.textContent||'').trim()!==want)h.textContent=want;
  }catch(e){}
 }
 setTimeout(fix,1200);setInterval(fix,800);
})();

/* ===== v267: إزالة تكرار اسم الطبعة (كان يظهر مرة كسطر تحت العنوان ومرة كتبويب) ===== */
(function(){
 if(window.__jqTafSub)return; window.__jqTafSub=1;
 function add(){try{var st=document.createElement('style');
  st.textContent='#jqtaf .jqsub{display:none!important}';
  document.head.appendChild(st);}catch(e){}}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
 setTimeout(add,1500);
})();

/* ===== v268: ترجمة ملاحظة المصحف إلى الإنجليزية في وضع EN =====
   النص الأصلي في index.html: <div class="note">النص برواية حفص (alquran.cloud) والتفاسير منها أيضاً. راجع المصحف وكتب التفسير عند الحاجة.</div> */
(function(){
 if(window.__jqNoteEn)return; window.__jqNoteEn=1;
 var AR='النص برواية حفص (alquran.cloud) والتفاسير منها أيضاً. راجع المصحف وكتب التفسير عند الحاجة.';
 var EN='Quran text in the Hafs narration (alquran.cloud); the tafsirs come from the same source. Check the mushaf and printed tafsirs when needed.';
 function en(){try{return window.jqLang==='en'||/^en/i.test(document.documentElement.lang||'')}catch(e){return false}}
 function fix(){
  try{
   var want=en()?EN:AR;
   [].forEach.call(document.querySelectorAll('div.note'),function(n){
    var t=(n.textContent||'').trim();
    if(t===AR||t===EN){if(t!==want)n.textContent=want;}
   });
  }catch(e){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
 setTimeout(fix,1200);setInterval(fix,900);
})();

/* ===== v269: اسم السورة في عنوان المصحف بالإنجليزية في وضع EN ===== */
(function(){
 if(window.__jqSnameEn)return; window.__jqSnameEn=1;
 function en(){try{return window.jqLang==='en'||/^en/i.test(document.documentElement.lang||'')}catch(e){return false}}
 function idxName(n){
  try{
   var b=document.querySelector('#surahs button[onclick="openS('+n+')"]');
   if(b){var t=(b.childNodes[0]&&b.childNodes[0].nodeValue||'').trim();var m=/^\s*\d+\s*[.\u0660-\u0669]*\s*(.+)$/.exec(t);if(m&&m[1])return m[1].trim()}
  }catch(e){}
  try{if(typeof S!=='undefined'&&S[n-1]&&S[n-1].englishName)return S[n-1].englishName}catch(e){}
  return '';
 }
 function fix(){
  try{
   var n=(typeof cur!=='undefined'&&cur)?cur:null;if(!n)return;
   var el=document.getElementById('sname');if(!el)return;
   var want='';
   if(en()){var nm=idxName(n);want=nm?('Surah '+nm):''}
   else{try{if(typeof S!=='undefined'&&S[n-1]&&S[n-1].name)want=S[n-1].name}catch(e){}}
   if(want&&(el.textContent||'').trim()!==want)el.textContent=want;
  }catch(e){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
 setTimeout(fix,1500);setInterval(fix,900);
})();

/* ===== v270: قسم «مسابقات» — سؤال وجواب موثّق =====
   كل سؤال تحقّق من مصدره وفتح نصّه قبل الإدخال. المصادر:
   https://quran.com
   https://quran.com/10/98
   https://quran.com/11/42-46
   https://quran.com/11/44
   https://quran.com/15/44
   https://quran.com/19/57
   https://quran.com/2/97
   https://quran.com/23/20
   https://quran.com/28/7-9
   https://quran.com/3/37
   https://quran.com/3/46
   https://quran.com/31/12
   https://quran.com/48/29
   https://quran.com/58
   https://quran.com/66/10
   https://sunnah.com/bukhari:1041
   https://sunnah.com/bukhari:1131
   https://sunnah.com/bukhari:2010
   https://sunnah.com/bukhari:3257
   https://sunnah.com/bukhari:3329
   https://sunnah.com/bukhari:3803
   https://sunnah.com/bukhari:4712
   https://sunnah.com/bukhari:6533
   https://sunnah.com/muslim:173
   https://sunnah.com/muslim:2401
   https://sunnah.com/muslim:2940
   https://sunnah.com/muslim:384
   https://sunnah.com/muslim:809
   https://sunnah.com/muslim:81
   https://sunnah.com/tirmidhi:2545
   https://sunnah.com/tirmidhi:2891
   https://sunnah.com/tirmidhi:3333
   https://sunnah.com/tirmidhi:3791
   https://sunnah.com/tirmidhi:3878
   https://sunnah.com/tirmidhi:877
   نصوص القرآن من المصحف عبر alquran.cloud، وأرقام الآيات مذكورة مع كل سؤال.
   لا يوجد نص منقول حرفياً من موقع محمي، وإنما أرقام الأحاديث وأسماء الكتب.
   الشكل: باب مستقل (#masabqat) مع مدخل من الرئيسية، موضوعات، عدّاد نتيجة، إجابة مخفية. */
(function(){
 if(window.__jqMsq)return; window.__jqMsq=1;
 var NAME_AR='أسئلة وأجوبة', NAME_EN='Questions & Answers';
 var DATA=[{"t":"يوم القيامة","q":"ما هي أعمار أهل الجنة؟","a":"أبناء ثلاث وثلاثين سنة، ولا يزيدون على ذلك","qe":"How old will the people of Paradise be?","ae":"Thirty-three years old, and no more.","s":"جامع الترمذي ٢٥٤٥ (صحّحه الألباني)","se":"Jami' at-Tirmidhi 2545 (graded authentic)","u":"https://sunnah.com/tirmidhi:2545"},{"t":"يوم القيامة","q":"ما هو أول ما يُقضى فيه بين الناس يوم القيامة؟","a":"الدماء","qe":"What is the first matter judged among people on the Day of Resurrection?","ae":"Bloodshed.","s":"صحيح البخاري ٦٥٣٣","se":"Sahih al-Bukhari 6533","u":"https://sunnah.com/bukhari:6533"},{"t":"القرآن والسور","q":"ما هي السورة التي ذكر اسم الله في جميع آياتها؟","a":"سورة المجادلة","qe":"Which surah mentions the name of Allah in every one of its verses?","ae":"Surah Al-Mujadila.","s":"سورة المجادلة: اسم الله في كل آية من آياتها الـ٢٢","se":"Surah Al-Mujadila: the name of Allah in all 22 of its verses","u":"https://quran.com/58"},{"t":"القرآن والسور","q":"ما هي الآية التي جمعت كل حروف اللغة العربية؟","a":"آخر آية في سورة الفتح","qe":"Which verse contains all the letters of the Arabic language?","ae":"The last verse of Surah Al-Fath.","s":"سورة الفتح، الآية ٢٩: فيها حروف الهجاء كلها","se":"Surah Al-Fath, verse 29: it contains all the letters of the alphabet","u":"https://quran.com/48/29"},{"t":"القرآن والسور","q":"ما هي الآيات العشر التي تعصم الإنسأن من الدجال؟","a":"أول عشر آيات من سورة الكهف","qe":"Which verses protect a person from the Dajjal?","ae":"The first ten verses of Surah Al-Kahf.","s":"صحيح مسلم ٨٠٩","se":"Sahih Muslim 809","u":"https://sunnah.com/muslim:809"},{"t":"القرآن والسور","q":"ما هي السورة التي تسمى المنجية؟","a":"سورة الملك","qe":"Which surah is called the one that saves (Al-Munjiya)?","ae":"Surah Al-Mulk.","s":"جامع الترمذي ٢٨٩١ (حسّنه الألباني)","se":"Jami' at-Tirmidhi 2891 (graded good)","u":"https://sunnah.com/tirmidhi:2891"},{"t":"القرآن والسور","q":"ما هي السور التي قال عنها الرسول صلى الله عليه وسلم من سره أن يري القيامة رأي العين فليقرأها؟","a":"التكوير والانفطار والانشقاق","qe":"Which surahs did the Prophet (peace be upon him) name for one who longs to see the Day of Resurrection?","ae":"At-Takwir, Al-Infitar and Al-Inshiqaq.","s":"جامع الترمذي ٣٣٣٣ (حسّنه الألباني)","se":"Jami' at-Tirmidhi 3333 (graded good)","u":"https://sunnah.com/tirmidhi:3333"},{"t":"الصحابة","q":"من هو الصحابي الذي كانت تستحى منه الملائكة؟","a":"عثمان بن عفان","qe":"Which Companion were the angels shy of?","ae":"Uthman ibn Affan.","s":"صحيح مسلم ٢٤٠١","se":"Sahih Muslim 2401","u":"https://sunnah.com/muslim:2401"},{"t":"الصحابة","q":"من هو الملقب بسيد القراء؟","a":"أبي بن كعب، ووصفه النبي صلى الله عليه وسلم بأنه أقرأ الأمة","qe":"Who is described as the best reciter of this Ummah?","ae":"Ubayy ibn Ka'b, whom the Prophet (peace be upon him) described as the best reciter of the Ummah.","s":"جامع الترمذي ٣٧٩١ (وصفه النبي ﷺ بأنه أقرأ الأمة)","se":"Jami' at-Tirmidhi 3791","u":"https://sunnah.com/tirmidhi:3791"},{"t":"يوم القيامة","q":"ما هي أعلى درجات الجنة؟","a":"الوسيلة، ولا ينالها إلا رجل واحد","qe":"What is the highest degree of Paradise?","ae":"Al-Wasila, and only one man attains it.","s":"صحيح مسلم ٣٨٤","se":"Sahih Muslim 384","u":"https://sunnah.com/muslim:384"},{"t":"الصحابة","q":"من هو الذي جمع الناس في التراويح؟","a":"عمر بن الخطاب","qe":"Who gathered the people for Tarawih prayer?","ae":"Umar ibn al-Khattab.","s":"صحيح البخاري ٢٠١٠","se":"Sahih al-Bukhari 2010","u":"https://sunnah.com/bukhari:2010"},{"t":"يوم القيامة","q":"كم عدد أبواب الجنة؟","a":"ثمانية أبواب","qe":"How many gates does Paradise have?","ae":"Eight gates.","s":"صحيح البخاري ٣٢٥٧","se":"Sahih al-Bukhari 3257","u":"https://sunnah.com/bukhari:3257"},{"t":"يوم القيامة","q":"كم عدد أبواب النار؟","a":"سبعة أبواب","qe":"How many gates does the Fire have?","ae":"Seven gates.","s":"سورة الحجر، الآية ٤٤","se":"Surah Al-Hijr, verse 44","u":"https://quran.com/15/44"},{"t":"الأنبياء","q":"رجلُ أوتي الحكمة ولم يؤت النبوة؟","a":"لقمان الحكيم، كما في سورة لقمان الآية ١٢","qe":"Which man was given wisdom but not prophethood?","ae":"Luqman the Wise, as in Surah Luqman, verse 12.","s":"سورة لقمان، الآية ١٢","se":"Surah Luqman, verse 12","u":"https://quran.com/31/12"},{"t":"الأنبياء","q":"من هو النبي الذي كأن يصوم يوم ويفطر يوم؟","a":"داوود عليه السلام","qe":"Which Prophet used to fast one day and break his fast the next?","ae":"Dawud, peace be upon him.","s":"صحيح البخاري ١١٣١","se":"Sahih al-Bukhari 1131","u":"https://sunnah.com/bukhari:1131"},{"t":"الأنبياء","q":"من هو النبي الذي رباه عدوه؟","a":"موسى عليه السلام","qe":"Which Prophet was brought up by his enemy?","ae":"Musa, peace be upon him.","s":"سورة القصص، الآيات ٧-٩","se":"Surah Al-Qasas, verses 7-9","u":"https://quran.com/28/7-9"},{"t":"الأنبياء","q":"من هو النبي الذي تكلم في المهد ولا يزال حياً حتى يومنا هذا؟","a":"عيسى عليه السلام","qe":"Which Prophet spoke in the cradle and is still alive today?","ae":"Isa (Jesus), peace be upon him.","s":"سورة آل عمران، الآية ٤٦","se":"Surah Aal-Imran, verse 46","u":"https://quran.com/3/46"},{"t":"الأنبياء","q":"من هو كفيل السيدة مريم؟","a":"زكريا عليه السلام","qe":"Who was the guardian of Maryam?","ae":"Zakariyya, peace be upon him.","s":"سورة آل عمران، الآية ٣٧","se":"Surah Aal-Imran, verse 37","u":"https://quran.com/3/37"},{"t":"الأنبياء","q":"نجى الله أهل نوح عليه السلام إلا اثنين مَن هما؟","a":"ابنه وامرأته","qe":"Allah saved the household of Nuh except two. Who are they?","ae":"His son and his wife.","s":"سورة هود ٤٢-٤٦ وسورة التحريم ١٠","se":"Surah Hud, verses 42-46, and Surah At-Tahrim, verse 10","u":"https://quran.com/11/42-46"},{"t":"الأنبياء","q":"نبيأن امرأة كل واحد منهما كافرة من هما؟","a":"نوح ولوط عليهما السلام","qe":"Two Prophets had disbelieving wives. Who are they?","ae":"Nuh and Lut, peace be upon them.","s":"سورة التحريم، الآية ١٠","se":"Surah At-Tahrim, verse 10","u":"https://quran.com/66/10"},{"t":"يوم القيامة","q":"أي من الأنبياء سيقتل المسيح الدجال؟","a":"عيسى عليه السلام","qe":"Which Prophet will kill the Dajjal?","ae":"Isa, peace be upon him.","s":"صحيح مسلم ٢٩٤٠","se":"Sahih Muslim 2940","u":"https://sunnah.com/muslim:2940"},{"t":"الأنبياء","q":"أين هبطت سفينة نوح بعد الطوفان؟","a":"استوت على جبل الجودي، كما في سورة هود الآية ٤٤","qe":"Where did the ark of Nuh come to rest after the flood?","ae":"On Mount Al-Judi, as in Surah Hud, verse 44.","s":"سورة هود، الآية ٤٤ (حُذفت زيادة «يوم عاشوراء وستة أشهر» لعدم ثبوتها)","se":"Surah Hud, verse 44","u":"https://quran.com/11/44"},{"t":"يوم القيامة","q":"ماهو أول طعام أهل الجنة؟","a":"زيادة كبد الحوت","qe":"What is the first food of the people of Paradise?","ae":"The caudate lobe of the fish liver.","s":"صحيح البخاري ٣٣٢٩","se":"Sahih al-Bukhari 3329","u":"https://sunnah.com/bukhari:3329"},{"t":"يوم القيامة","q":"ما هي سدرة المنتهى؟","a":"شجرة عظيمة في السماء السابعة","qe":"What is Sidrat al-Muntaha?","ae":"A great tree in the seventh heaven.","s":"صحيح مسلم ١٧٣ وسورة النجم ١٤","se":"Sahih Muslim 173, and Surah An-Najm, verse 14","u":"https://sunnah.com/muslim:173"},{"t":"الملائكة","q":"من هو روح القدس؟","a":"جبريل عليه السلام","qe":"Who is the Holy Spirit (Ruh al-Qudus)?","ae":"Jibril (Gabriel), peace be upon him.","s":"سورة البقرة ٩٧ والنحل ١٠٢","se":"Surah Al-Baqara, verse 97, and Surah An-Nahl, verse 102","u":"https://quran.com/2/97"},{"t":"يوم القيامة","q":"من هن سيدات أهل الجنة؟","a":"مريم ابنة عمران، وخديجة بنت خويلد، وفاطمة بنت محمد صلى الله عليه وسلم، وآسية امرأة فرعون","qe":"Who are the mistresses of the people of Paradise?","ae":"Maryam bint Imran, Khadija bint Khuwaylid, Fatima bint Muhammad (peace be upon him), and Asiya the wife of Pharaoh.","s":"جامع الترمذي ٣٨٧٨ (صحّحه الألباني)","se":"Jami' at-Tirmidhi 3878 (graded authentic)","u":"https://sunnah.com/tirmidhi:3878"},{"t":"القرآن والسور","q":"ما هي الشجرة التي تم ذكرها في القرآن الكريم بقوله تعالى وشجرة تخرج من طور سيناء؟","a":"شجرة الزيتون","qe":"Which tree is meant by the verse 'a tree that grows on Mount Sinai'?","ae":"The olive tree.","s":"سورة المؤمنون، الآية ٢٠","se":"Surah Al-Muminun, verse 20","u":"https://quran.com/23/20"},{"t":"العبادات","q":"ما هي الصلاة التي يركع فيها المصلي أربع ركعات ويسجد أربع سجدات؟","a":"صلاة الخسوف والكسوف","qe":"Which prayer has four bowings and four prostrations?","ae":"The eclipse prayer.","s":"صحيح البخاري ١٠٤١","se":"Sahih al-Bukhari 1041","u":"https://sunnah.com/bukhari:1041"},{"t":"الأنبياء","q":"من هو أول رسول بعث في الارض؟","a":"نوح عليه السلام، ويلقب بشيخ المرسلين","qe":"Who was the first Messenger sent on earth?","ae":"Nuh, peace be upon him, known as the elder of the Messengers.","s":"صحيح البخاري ٤٧١٢","se":"Sahih al-Bukhari 4712","u":"https://sunnah.com/bukhari:4712"},{"t":"الكعبة والحرم","q":"قطعة من الجنة توجد على الأرض؟","a":"الحجر الأسود","qe":"What is the piece of Paradise that is found on earth?","ae":"The Black Stone.","s":"جامع الترمذي ٨٧٧ (حسّنه الألباني)","se":"Jami' at-Tirmidhi 877 (graded good)","u":"https://sunnah.com/tirmidhi:877"},{"t":"القرآن والسور","q":"كم عدد آيات القرآن الكريم؟","a":"٦٢٣٦ آية في العدّ الكوفي","qe":"How many verses are there in the Quran?","ae":"6,236 verses in the Kufi count.","s":"العدد المتعارف عليه في العدّ الكوفي: ٦٢٣٦ آية","se":"The well-known Kufi count: 6,236 verses","u":"https://quran.com"},{"t":"الأنبياء","q":"من هو النبي الذي آمن به كل قومه؟","a":"يونس عليه السلام","qe":"Which Prophet did all of his people believe in?","ae":"Yunus, peace be upon him.","s":"سورة يونس، الآية ٩٨","se":"Surah Yunus, verse 98","u":"https://quran.com/10/98"},{"t":"الصحابة","q":"من هو الصحابي الذي عند موته اهتز عرش الرحمن؟","a":"سعد بن معاذ رضي الله عنه","qe":"Whose death made the Throne of Allah shake?","ae":"Sa'd ibn Mu'adh, may Allah be pleased with him.","s":"صحيح البخاري ٣٨٠٣","se":"Sahih al-Bukhari 3803","u":"https://sunnah.com/bukhari:3803"},{"t":"الأنبياء","q":"من هو النبي الذي قبضت روحه في السماء؟","a":"إدريس عليه السلام","qe":"Which Prophet's soul was taken up in heaven?","ae":"Idris, peace be upon him.","s":"سورة مريم، الآية ٥٧","se":"Surah Maryam, verse 57","u":"https://quran.com/19/57"},{"t":"القرآن والسور","q":"ما هي السورة التي يبكي الشيطأن عند سماعها؟","a":"ليست خاصة بسورة السجدة: الشيطان يبكي إذا قرأ ابن آدم آية سجدة فسجد","qe":"Which surah makes Shaytan weep when he hears it?","ae":"Not only Surah As-Sajdah: Shaytan weeps whenever a person recites a verse of prostration and prostrates.","s":"صحيح مسلم ٨١ (عام في كل آية سجدة، وليست خاصة بسورة السجدة)","se":"Sahih Muslim 81 (general for every verse of prostration)","u":"https://sunnah.com/muslim:81"}];
 var ORDER=["الأنبياء", "يوم القيامة", "القرآن والسور", "الصحابة", "الملائكة", "العبادات", "الكعبة والحرم"];
 var TPE={"الأنبياء": "Prophets", "يوم القيامة": "The Day of Resurrection", "القرآن والسور": "The Quran and its Surahs", "الصحابة": "The Companions", "الملائكة": "The Angels", "العبادات": "Worship", "الكعبة والحرم": "The Kaaba and the Sanctuary"};
 function en(){try{return window.jqLang==='en'||/^en/i.test(document.documentElement.lang||'')}catch(e){return false}}
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
 function css(){
  if(document.getElementById('msq_css'))return;
  var st=document.createElement('style');st.id='msq_css';
  st.textContent=[
   '#msq{text-align:right;direction:rtl}',
   '#msq .msq_q,#msq .msq_a,#msq .msq_g,#msq .msq_s{text-align:right !important}',
   '#msq .msq_s a{white-space:nowrap}',
   'html[lang="en"] #msq,body.en #msq{direction:ltr;text-align:left}',
   '#msq .msq_top{background:linear-gradient(135deg,#0e7490,#12a3b8);color:#fff;border-radius:22px;padding:18px 20px;margin:0 0 16px}',
   '#msq .msq_top h3{margin:0 0 6px;font-size:26px;line-height:1.5;color:#fff}',
   '#msq .msq_top p{margin:0;font-size:16px;line-height:1.9;color:#e6fbff}',
   '#msq .msq_bar{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end;align-items:center;margin:0 0 14px}',
   '#msq .msq_f{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}',
   '#msq .msq_f button{font:inherit;font-size:17px;padding:9px 14px;border-radius:14px;border:1.5px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_f button.on{background:#0e7490;color:#fff;font-weight:700}',
   '#msq .msq_mode{display:flex;gap:10px;margin:0 0 12px;flex-wrap:wrap}',
   '#msq .msq_mode button{font:inherit;font-size:19px;font-weight:800;padding:12px 20px;border-radius:16px;border:2px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_mode button.on{background:#0e7490;color:#fff}',
   '#msq .msq_score{font-size:17px;font-weight:800;color:#0d4f5c;background:#e7f7fb;border:1.5px solid #bfe6ef;border-radius:14px;padding:9px 14px}',
   '#msq .msq_g{font-size:21px;font-weight:800;color:#0e7490;margin:24px 0 10px;padding-bottom:6px;border-bottom:2px solid #cfe9f0}',
   '#msq .msq_i{background:#fff;border:1px solid #d6ecf3;border-radius:18px;padding:16px 18px;margin:0 0 14px;box-shadow:0 3px 10px rgba(13,79,92,.06)}',
   '#msq .msq_q{font-size:21px;line-height:1.9;color:#0b3f4a;font-weight:700;text-align:right}',
   '#msq .msq_b{font:inherit;font-size:19px;margin-top:12px;padding:12px 22px;border-radius:14px;border:0;background:#0e7490;color:#fff;font-weight:700;cursor:pointer}',
   '#msq .msq_a{display:none;margin-top:12px;font-size:21px;line-height:1.95;color:#0b3f4a;text-align:right}',
   '#msq .msq_a.on{display:block}',
   '#msq .msq_a b{color:#0e7490}',
   '#msq .msq_s{font-size:16px;line-height:1.85;color:#4a6b74;margin-top:10px;padding-top:8px;border-top:1px dashed #d6ecf3}',
   '#msq .msq_s a{color:#0e7490;font-weight:700}',
   '#msq .msq_mk{display:none;gap:8px;margin-top:10px}',
   '#msq .msq_mk.on{display:flex}',
   '#msq .msq_mk button{font:inherit;font-size:17px;padding:10px 16px;border-radius:12px;border:1.5px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_mk button.yes{background:#0e7490;color:#fff}',
   '#msq.en .msq_g{text-align:left !important}',
   '#msq.en .msq_bar,#msq.en .msq_f{justify-content:flex-start}',
   '#msq.en .msq_top{text-align:left}',
   '@media(max-width:600px){#msq .msq_q,#msq .msq_a{font-size:20px}#msq .msq_b{width:100%%}#msq .msq_top h3{font-size:23px}}'
  ].join('');
  document.head.appendChild(st);
 }
 function render(){
  var box=document.getElementById('msq_in'); if(!box)return;
  var E=en(); box.innerHTML=''; box.setAttribute('data-l',E?'en':'ar'); box.className=E?'en':''; var _sec=document.getElementById('msq'); if(_sec)_sec.className=E?'en':'';
  var top=el('div','msq_top');
  top.appendChild(el('h3',null,E?(NAME_EN+': questions with sources'):(NAME_AR+': سؤال وجواب موثّق')));
  top.appendChild(el('p',null,E?
   'Every question here is checked against the Quran or an authentic hadith, and its source is written under the answer. Answer it yourself first, then reveal the answer and mark yourself honestly.':
   'كل سؤال هنا متحقَّق منه من القرآن أو من حديث ثابت، ومصدره مكتوب تحت الإجابة. أجب في نفسك أولاً، ثم اكشف الإجابة وقيّم نفسك بصدق.'));
  box.appendChild(top);
  var modebar=el('div','msq_mode');
  var bBank=el('button',null,E?'Question bank':'بنك الأسئلة'), bTest=el('button',null,E?'Test yourself':'اختبر نفسك');
  bBank.type='button'; bTest.type='button';
  modebar.appendChild(bBank); modebar.appendChild(bTest); box.appendChild(modebar);
  var score=el('div','msq_score','');
  var got=0, seen=0;
  function sc(){score.textContent=(E?('Score: '+got+' of '+seen):('نتيجتك: '+got+' من '+seen))}
  sc(); box.appendChild(score);
  var bar=el('div','msq_bar'); box.appendChild(bar);
  var f=el('div','msq_f'); bar.appendChild(f);
  var cur='all';
  function paint(){
   var old=box.querySelectorAll('.msq_g,.msq_i');[].forEach.call(old,function(x){x.parentNode.removeChild(x)});
   ORDER.forEach(function(t){
    if(cur!=='all'&&cur!==t)return;
    var rows=DATA.filter(function(d){return d.t===t}); if(!rows.length)return;
    box.appendChild(el('div','msq_g',E?(TPE[t]||t):t));
    rows.forEach(function(d){
     var it=el('div','msq_i');
     var qd=el('div','msq_q',(E?d.qe:d.q).replace(/\s+/g,' ').trim()); qd.style.setProperty('text-align',E?'left':'right','important'); it.appendChild(qd);
     var b=el('button','msq_b',E?'Show the answer':'اعرف الإجابة'); b.type='button';
     var a=el('div','msq_a'); a.style.setProperty('text-align',E?'left':'right','important');
     a.appendChild(el('b',null,E?'Answer: ':'الإجابة: '));
     a.appendChild(document.createTextNode(E?d.ae:d.a));
     var s=el('div','msq_s');
     s.appendChild(document.createTextNode((E?'Source: ':'المصدر: ')+(E?d.se:d.s)+' — '));
     var lk=el('a',null,E?'open':'افتح ↗'); lk.href=d.u; lk.target='_blank'; lk.rel='noopener';
     s.appendChild(lk); a.appendChild(s);
     var mk=el('div','msq_mk');
     var y=el('button','yes',E?'I got it right':'أجبت صح'), n=el('button',null,E?'I missed it':'أجبت خطأ');
     y.type='button'; n.type='button';
     y.addEventListener('click',function(){got++;seen++;sc();mk.classList.remove('on');it.setAttribute('data-mark','1')});
     n.addEventListener('click',function(){seen++;sc();mk.classList.remove('on');it.setAttribute('data-mark','0')});
     mk.appendChild(y); mk.appendChild(n); a.appendChild(mk);
     b.addEventListener('click',function(){
      var on=a.classList.toggle('on');
      b.textContent=on?(E?'Hide the answer':'إخفاء الإجابة'):(E?'Show the answer':'اعرف الإجابة');
      if(on&&!it.getAttribute('data-mark'))mk.classList.add('on');
     });
     it.appendChild(b); it.appendChild(a); box.appendChild(it);
    });
   });
  }
  function renderTest(){
   var pool=DATA.slice(0); for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=pool[i];pool[i]=pool[j];pool[j]=tmp}
   var qs=pool.slice(0,Math.min(10,pool.length)), idx=0, right=0;
   var wrap=el('div','msq_test'); box.appendChild(wrap);
   function step(){
    wrap.innerHTML='';
    if(idx>=qs.length){
     var done=el('div','msq_top'); done.appendChild(el('h3',null,E?'Your score':'نتيجتك'));
     var msg=(E?('You answered '+right+' of '+qs.length+' correctly.'):('أجبت '+right+' من '+qs.length+' إجابة صحيحة.'));
     done.appendChild(el('p',null,msg));
     wrap.appendChild(done);
     var ag=el('button','msq_b',E?'Try again':'أعد المحاولة'); ag.type='button';
     ag.addEventListener('click',function(){var w=wrap;renderTest();w.parentNode&&w.parentNode.removeChild(w)});
     wrap.appendChild(ag); return;
    }
    var d=qs[idx];
    wrap.appendChild(el('div','msq_g',(E?'Question ':'السؤال ')+(idx+1)+(E?' of ':' من ')+qs.length));
    var it=el('div','msq_i');
    var qd=el('div','msq_q',(E?d.qe:d.q).replace(/\s+/g,' ').trim()); qd.style.setProperty('text-align',E?'left':'right','important'); it.appendChild(qd);
    var b=el('button','msq_b',E?'Show the answer':'اعرف الإجابة'); b.type='button';
    var a=el('div','msq_a'); a.style.setProperty('text-align',E?'left':'right','important');
    a.appendChild(el('b',null,E?'Answer: ':'الإجابة: ')); a.appendChild(document.createTextNode(E?d.ae:d.a));
    var s2=el('div','msq_s'); s2.appendChild(document.createTextNode((E?'Source: ':'المصدر: ')+(E?d.se:d.s)+' — '));
    var lk=el('a',null,E?'open':'افتح ↗'); lk.href=d.u; lk.target='_blank'; lk.rel='noopener'; s2.appendChild(lk); a.appendChild(s2);
    var mk=el('div','msq_mk');
    var y=el('button','yes',E?'I got it right':'أجبت صح'), nn=el('button',null,E?'I missed it':'أجبت خطأ');
    y.type='button'; nn.type='button';
    y.addEventListener('click',function(){right++;idx++;step()});
    nn.addEventListener('click',function(){idx++;step()});
    mk.appendChild(y); mk.appendChild(nn); a.appendChild(mk);
    b.addEventListener('click',function(){a.classList.add('on');b.style.display='none';mk.classList.add('on')});
    it.appendChild(b); it.appendChild(a); wrap.appendChild(it);
   }
   step();
  }
  [['all',E?'All topics':'كل الموضوعات']].concat(ORDER.map(function(t){return [t,E?(TPE[t]||t):t]})).forEach(function(p){
   var b=el('button',p[0]==='all'?'on':null,p[1]); b.type='button';
   b.addEventListener('click',function(){cur=p[0];[].forEach.call(f.children,function(x){x.classList.remove('on')});b.classList.add('on');paint()});
   f.appendChild(b);
  });
  paint();
  function setMode(m){
   var isT=(m==='test');
   bBank.classList.toggle('on',!isT); bTest.classList.toggle('on',isT);
   bar.style.display=isT?'none':'flex';
   score.style.display=isT?'':'none';
   var old=box.querySelectorAll('.msq_g,.msq_i,.msq_test');[].forEach.call(old,function(x){x.parentNode.removeChild(x)});
   if(isT){renderTest()}else{paint()}
  }
  bBank.addEventListener('click',function(){setMode('bank')});
  bTest.addEventListener('click',function(){setMode('test')});
  bBank.classList.add('on'); score.style.display='none';
 }
 function preview(){try{return /(\?|&)msq=preview/.test(location.search)||window.__msqOn===1}catch(e){return false}}
 function overlay(){
  if(document.getElementById('msq_ov'))return;
  var ov=document.createElement('div');ov.id='msq_ov';
  ov.style.cssText='position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#cdeff7,#a5dfec 55%,#7fd1e2);overflow:auto;padding:12px;-webkit-overflow-scrolling:touch';
  var inner=document.createElement('div');inner.style.cssText='max-width:1000px;margin:0 auto;background:#fff;border-radius:20px;padding:16px 18px;box-shadow:0 6px 18px rgba(13,79,92,.12)';
  var host=document.createElement('div');host.id='masabqat_host';
  inner.appendChild(host);ov.appendChild(inner);document.body.appendChild(ov);
  var x=document.createElement('button');x.type='button';x.textContent='×';
  x.style.cssText='position:fixed;top:10px;left:10px;z-index:100000;width:44px;height:44px;border-radius:50%;border:0;background:#0e7490;color:#fff;font-size:24px;font-weight:700';
  x.addEventListener('click',function(){ov.parentNode.removeChild(ov)});document.body.appendChild(x);
 }
 var MSQ_ICON='<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.3 14.3-4-4 1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4z"/></svg>';
 function navAdd(){
  try{
   var d=document.getElementById('dnav'); if(!d)return;
   var b=d.querySelector('button[data-id="msq"]');
   if(!b){
    b=document.createElement('button'); b.setAttribute('data-id','msq'); b.setAttribute('onclick',"show('msq')");
    var q=d.querySelector('button[data-id="quiz"]');
    if(q&&q.parentNode)q.parentNode.insertBefore(b,q.nextSibling); else d.appendChild(b);
   }
   b.innerHTML=MSQ_ICON+' '+(en()?NAME_EN:NAME_AR);
  }catch(e){}
 }
 function homeAdd(){
  try{
   var chips=document.getElementById('mxchips');
   if(chips){
    var c=chips.querySelector('[data-sec="msq"]');
    if(!c){c=document.createElement('button');c.type='button';c.setAttribute('data-sec','msq');chips.appendChild(c)}
    c.textContent=(en()?NAME_EN:NAME_AR);
   }
   var row=document.querySelector('.shelf-row');
   if(row){
    var card=document.getElementById('msq_home');
    if(!card){card=document.createElement('div');card.className='card';card.id='msq_home';row.appendChild(card)}
    card.innerHTML='<h2>'+MSQ_ICON+' '+(en()?NAME_EN:NAME_AR)+'</h2><p class="src" style="text-align:right;font-size:16px;line-height:1.7">'+
     (en()?'Questions checked against the Quran and authentic hadith, with the source written under every answer.':'أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.')+
     '</p><button class="b bprimary" onclick="show(\'msq\')">'+(en()?'Open the questions':'افتح الأسئلة')+'</button>';
   }
  }catch(e){}
 }
 var _msqLang=null;

 function build(){
  try{
   if(document.getElementById('msq_in'))return;
   var sec=document.getElementById('msq');
   if(!sec){
    var anchor=document.querySelector('section#quiz')||document.querySelector('section');
    if(!anchor||!anchor.parentNode)return;
    sec=document.createElement('section'); sec.id='msq';
    var card=document.createElement('div'); card.className='card';
    var inn=document.createElement('div'); inn.id='msq_in';
    card.appendChild(inn); sec.appendChild(card);
    anchor.parentNode.insertBefore(sec, anchor.nextSibling);
   }
   css(); render(); navAdd(); homeAdd(); _msqLang=en();
   if(!window.__msqHash){window.__msqHash=1;try{window.addEventListener('hashchange',function(){if(location.hash==='#msq'){try{show('msq')}catch(e){}}})}catch(e){}}
   if(location.hash==='#msq')setTimeout(function(){try{show('msq')}catch(e){}},400);
  }catch(e){}
 }
 function boot(){build();setTimeout(build,1200);setTimeout(build,3000)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
 setInterval(function(){try{
   if(!document.getElementById('msq_in')){build();return}
   var l=document.getElementById('msq_in').getAttribute('data-l'); if(l!==(en()?'en':'ar'))render(); var _nb=document.querySelector('#dnav button[data-id="msq"]'); if(en()!==_msqLang||!_nb){_msqLang=en();navAdd();if(!_nb)homeAdd()}
 }catch(e){}},1500);
})();

