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
