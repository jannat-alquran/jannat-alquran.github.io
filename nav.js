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

/* ===== v277: قسم «أسئلة وأجوبة» — بنك أسئلة موثّق، يتوسّع على دفعات =====
   البيانات في qa.json بجوار الصفحة. كل عنصر: {t: الموضوع, q/a: السؤال والجواب بالعربية,
   qe/ae: بالإنجليزية, s/se: سطر المصدر, u: رابط المصدر الذي يُفتح}.
   قواعد الإدخال: لا سؤال بلا مصدر (آية بسورتها ورقمها، أو حديث بكتابه ورقمه ودرجته،
   أو فتوى معتمدة). ما لا يُوثَّق يُحذف ولا يُلطَّف.
   المصادر: https://quran.com — https://sunnah.com — https://dorar.net — https://islamqa.info */
(function(){
 if(window.__jqMsq2)return; window.__jqMsq2=1;
 var NAME_AR='أسئلة وأجوبة', NAME_EN='Questions & Answers';
 var SRC='qa.json?v=20261208a', PAGE=20, TESTN=10;
 var DATA=[], state={cat:'all', q:'', shown:PAGE, mode:'bank'}, loadState='loading';
 var CAT_ORDER=['العقيدة','الطهارة','الصلاة','الزكاة','الصوم','الحج','الأيمان والنذور','الأسرة','المعاملات','الأخلاق','القرآن والتفسير','الحديث','السيرة','الدعاء والذكر','الأنبياء','الصحابة','الملائكة','يوم القيامة','العبادات','الكعبة والحرم'];
 var CAT_EN={'العقيدة':'Creed','الطهارة':'Purification','الصلاة':'Prayer','الزكاة':'Zakat','الصوم':'Fasting','الحج':'Hajj','الأيمان والنذور':'Oaths and vows','الأسرة':'Family','المعاملات':'Dealings','الأخلاق':'Manners','القرآن والتفسير':'Quran and tafsir','الحديث':'Hadith','السيرة':'Seerah','الدعاء والذكر':'Supplication and dhikr','الأنبياء':'Prophets','الصحابة':'The Companions','الملائكة':'The Angels','يوم القيامة':'The Day of Resurrection','العبادات':'Worship','الكعبة والحرم':'The Kaaba and the Sanctuary'};
 var ICON='<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.3 14.3-4-4 1.4-1.4 2.6 2.6 5.4-5.4 1.4 1.4z"/></svg>';

 function en(){try{var l=(document.documentElement.lang||'').toLowerCase();if(l)return l.indexOf('en')===0;return window.jqLang==='en'}catch(e){return false}}
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null){var s=String(txt);e.textContent=(/^(button|b|a|h3)$/i.test(tag)&&s.length<=42)?s+'\u200B':s}
  return e}
 function T(ar,enTxt){return en()?enTxt:ar}
 function num(n){try{return (en()||typeof window.mbAr!=='function')?String(n):window.mbAr(n)}catch(e){return String(n)}}

 function css(){
  if(document.getElementById('msq_css'))return;
  var st2=document.createElement('style');st2.id='msq_css';
  st2.textContent=[
   '#msq{text-align:right;direction:rtl}',
   '#msq .msq_top{background:linear-gradient(135deg,#0e7490,#12a3b8);color:#fff;border-radius:22px;padding:18px 20px;margin:0 0 16px}',
   '#msq .msq_top h3{margin:0 0 8px !important;font-size:25px !important;line-height:1.5 !important;color:#fff !important}',
   '#msq .msq_top p{margin:0 !important;font-size:16.5px !important;line-height:1.85 !important;color:#eafcff !important}',
   '#msq .msq_mode{display:flex;gap:10px;margin:0 0 12px;flex-wrap:wrap}',
   '#msq .msq_mode button{font:inherit;font-size:19px;font-weight:800;padding:12px 20px;border-radius:16px;border:2px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_mode button.on{background:#0e7490;color:#fff}',
   '#msq .msq_search{display:flex;gap:8px;align-items:center;margin:0 0 12px}',
   '#msq .msq_search input{flex:1;font:inherit;font-size:18px;padding:12px 16px;border-radius:14px;border:1.5px solid #bfe6ef;background:#fff;color:#0b3f4a}',
   '#msq .msq_count{font-size:16px;font-weight:700;color:#0d4f5c;background:#e7f7fb;border:1.5px solid #bfe6ef;border-radius:14px;padding:8px 12px;display:inline-block;margin:0 0 12px}',
   '#msq .msq_f{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin:0 0 14px}',
   '#msq .msq_f button{font:inherit;font-size:17px;padding:9px 14px;border-radius:14px;border:1.5px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_f button.on{background:#0e7490;color:#fff;font-weight:700}',
   '#msq .msq_i{background:#fff;border:1px solid #d6ecf3;border-radius:18px;padding:16px 18px;margin:0 0 14px;box-shadow:0 3px 10px rgba(13,79,92,.06)}',
   '#msq .msq_q{font-size:21px;line-height:1.9;color:#0b3f4a;font-weight:700;text-align:right}',
   '#msq .msq_b{font:inherit;font-size:19px;margin-top:12px;padding:12px 22px;border-radius:14px;border:0;background:#0e7490;color:#fff;font-weight:700;cursor:pointer}',
   '#msq .msq_a{display:none;margin-top:12px;font-size:21px;line-height:1.95;color:#0b3f4a;text-align:right}',
   '#msq .msq_a.on{display:block}',
   '#msq .msq_a b{color:#0e7490 !important}',
   '#msq .msq_s{font-size:16px;line-height:1.85;color:#4a6b74;margin-top:10px;padding-top:8px;border-top:1px dashed #d6ecf3}',
   '#msq .msq_s a{color:#0e7490;font-weight:700}',
   '#msq .msq_more{display:block;width:100%;font:inherit;font-size:19px;font-weight:800;padding:14px;border-radius:16px;border:2px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer;margin:6px 0 4px}',
   '#msq .msq_mk{display:none;gap:8px;margin-top:10px}',
   '#msq .msq_mk.on{display:flex}',
   '#msq .msq_mk button{font:inherit;font-size:17px;padding:10px 16px;border-radius:12px;border:1.5px solid #0e7490;background:#fff;color:#0d4f5c;cursor:pointer}',
   '#msq .msq_mk button.yes{background:#0e7490;color:#fff}',
   '#msq .msq_g{font-size:21px;font-weight:800;color:#0e7490;margin:20px 0 10px;padding-bottom:6px;border-bottom:2px solid #cfe9f0}',
   'html[lang="en"] #msq{direction:ltr;text-align:left}',
   'html[lang="en"] #msq .msq_q,html[lang="en"] #msq .msq_a{text-align:left !important}',
   'html[lang="en"] #msq .msq_f{justify-content:flex-start}',
   '@media(max-width:600px){#msq .msq_q,#msq .msq_a{font-size:20px}#msq .msq_b{width:100%}#msq .msq_top h3{font-size:23px}}'
  ].join('');
  document.head.appendChild(st2);
 }

 function cats(){
  var seen={},out=[];
  DATA.forEach(function(d){if(!seen[d.t]){seen[d.t]=1;out.push(d.t)}});
  out.sort(function(a,b){var ia=CAT_ORDER.indexOf(a),ib=CAT_ORDER.indexOf(b);if(ia<0)ia=99;if(ib<0)ib=99;return ia-ib});
  return out;
 }
 function catName(c){return en()?(CAT_EN[c]||c):c}
 function filtered(){
  var q=state.q.trim().toLowerCase();
  return DATA.filter(function(d){
   if(state.cat!=='all'&&d.t!==state.cat)return false;
   if(!q)return true;
   return (d.q+' '+d.a+' '+(d.qe||'')+' '+(d.ae||'')).toLowerCase().indexOf(q)>-1;
  });
 }

 function load(){
  if(loadState!=='loading')return;
  loadState='loading';
  fetch(SRC,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){
   DATA=Array.isArray(j)?j:(j.items||[]);
   loadState='ready'; render();
  }).catch(function(){loadState='error';render()});
 }

 function render(){
  var box=document.getElementById('msq_in'); if(!box)return;
  var E=en();
  var keepFocus=false;try{keepFocus=!!(document.activeElement&&document.activeElement.tagName==='INPUT'&&document.activeElement.closest&&document.activeElement.closest('#msq_in'))}catch(e){}
  var sec=document.getElementById('msq'); if(sec)sec.className=E?'en':'';
  box.innerHTML=''; box.setAttribute('data-l',E?'en':'ar'); box.className=E?'en':'';
  var top=el('div','msq_top');
  top.appendChild(el('h3',null,T(NAME_AR+': سؤال وجواب موثّق',NAME_EN+': questions with sources')));
  top.appendChild(el('p',null,T('كل سؤال هنا متحقَّق من القرآن أو من حديث ثابت، ومصدره مكتوب تحت كل إجابة.',
   'Every question is checked against the Quran or an authentic hadith, and the source is written under each answer.')));
  box.appendChild(top);
  if(loadState==='loading'){box.appendChild(el('p','msq_count',T('جارٍ التحميل…','Loading…')));return}
  if(loadState==='error'){box.appendChild(el('p','msq_count',T('تعذّر تحميل الأسئلة. حدّث الصفحة.','Could not load the questions. Please reload.')));return}

  var modebar=el('div','msq_mode');
  var bBank=el('button',null,T('بنك الأسئلة','Question bank')), bTest=el('button',null,T('اختبر نفسك','Test yourself'));
  bBank.type='button';bTest.type='button';
  bBank.classList.toggle('on',state.mode==='bank'); bTest.classList.toggle('on',state.mode==='test');
  modebar.appendChild(bBank);modebar.appendChild(bTest);box.appendChild(modebar);
  bBank.addEventListener('click',function(){if(state.mode!=='bank'){state.mode='bank';render()}});
  bTest.addEventListener('click',function(){if(state.mode!=='test'){state.mode='test';render()}});

  if(state.mode==='test'){renderTest(box);return}

  var srch=el('div','msq_search');
  var inp=document.createElement('input'); inp.type='search'; inp.value=state.q;
  inp.placeholder=T('ابحث في الأسئلة والأجوبة…','Search the questions…');
  inp.setAttribute('aria-label',T('بحث في الأسئلة','Search the questions'));
  var tmo=null;
  inp.addEventListener('input',function(){clearTimeout(tmo);tmo=setTimeout(function(){state.q=inp.value;state.shown=PAGE;render()},220)});
  srch.appendChild(inp);box.appendChild(srch);
  if(keepFocus){try{inp.focus();inp.setSelectionRange(inp.value.length,inp.value.length)}catch(e){}}

  var f=el('div','msq_f');
  var allBtn=el('button',state.cat==='all'?'on':null,T('كل الموضوعات','All topics'));
  allBtn.type='button';
  allBtn.addEventListener('click',function(){state.cat='all';state.shown=PAGE;render()});
  f.appendChild(allBtn);
  cats().forEach(function(c){
   var b=el('button',state.cat===c?'on':null,catName(c)); b.type='button';
   b.addEventListener('click',function(){state.cat=c;state.shown=PAGE;render()});
   f.appendChild(b);
  });
  box.appendChild(f);

  var list=filtered();
  box.appendChild(el('div','msq_count',T('عرض '+num(Math.min(state.shown,list.length))+' من '+num(list.length)+' سؤالاً','Showing '+Math.min(state.shown,list.length)+' of '+list.length)));
  list.slice(0,state.shown).forEach(function(d){box.appendChild(item(d))});
  if(list.length>state.shown){
   var more=el('button','msq_more',T('المزيد ('+num(list.length-state.shown)+')','Show more ('+(list.length-state.shown)+')'));
   more.type='button';
   more.addEventListener('click',function(){state.shown+=PAGE;render()});
   box.appendChild(more);
  }
  if(!list.length)box.appendChild(el('p','msq_count',T('لا يوجد سؤال مطابق.','No matching question.')));
 }

 function item(d){
  var E=en();
  var it=el('div','msq_i');
  it.appendChild(el('div','msq_q',(E?(d.qe||d.q):d.q)));
  var b=el('button','msq_b',T('اعرف الإجابة','Show the answer')); b.type='button';
  var a=el('div','msq_a');
  a.appendChild(el('b',null,T('الإجابة: ','Answer: '))); a.appendChild(document.createTextNode(E?(d.ae||d.a):d.a));
  var s2=el('div','msq_s');
  s2.appendChild(document.createTextNode(T('المصدر: ','Source: ')+(E?(d.se||d.s):d.s)+' — '));
  var lk=el('a',null,T('افتح','Open')); lk.href=d.u; lk.target='_blank'; lk.rel='noopener';
  s2.appendChild(lk); a.appendChild(s2);
  b.addEventListener('click',function(){a.classList.add('on');b.style.display='none'});
  it.appendChild(b); it.appendChild(a);
  return it;
 }

 function renderTest(box){
  var pool=filtered().slice();
  for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=pool[i];pool[i]=pool[j];pool[j]=t}
  var qs=pool.slice(0,TESTN);
  var idx=0,right=0;
  var wrap=el('div','msq_test');
  box.appendChild(el('div','msq_count',T('اختبار من '+num(qs.length)+' أسئلة عشوائية','A quiz of '+qs.length+' random questions')));
  box.appendChild(wrap);
  function step(){
   wrap.innerHTML='';
   if(idx>=qs.length){
    wrap.appendChild(el('div','msq_g',T('نتيجتك: '+num(right)+' من '+num(qs.length),'Your score: '+right+' of '+qs.length)));
    var ag=el('button','msq_b',T('أعد المحاولة','Try again')); ag.type='button';
    ag.addEventListener('click',function(){render()});
    wrap.appendChild(ag); return;
   }
   var d=qs[idx];
   wrap.appendChild(el('div','msq_g',T('السؤال '+num(idx+1)+' من '+num(qs.length),'Question '+(idx+1)+' of '+qs.length)));
   var it=el('div','msq_i');
   it.appendChild(el('div','msq_q',(en()?(d.qe||d.q):d.q)));
   var b=el('button','msq_b',T('اعرف الإجابة','Show the answer')); b.type='button';
   var a=el('div','msq_a');
   a.appendChild(el('b',null,T('الإجابة: ','Answer: '))); a.appendChild(document.createTextNode(en()?(d.ae||d.a):d.a));
   var s2=el('div','msq_s');
   s2.appendChild(document.createTextNode(T('المصدر: ','Source: ')+(en()?(d.se||d.s):d.s)+' — '));
   var lk=el('a',null,T('افتح','Open')); lk.href=d.u; lk.target='_blank'; lk.rel='noopener';
   s2.appendChild(lk); a.appendChild(s2);
   var mk=el('div','msq_mk');
   var y=el('button','yes',T('أجبت صح','I got it right')), nn=el('button',null,T('أجبت خطأ','I missed it'));
   y.type='button';nn.type='button';
   y.addEventListener('click',function(){right++;idx++;step()});
   nn.addEventListener('click',function(){idx++;step()});
   mk.appendChild(y);mk.appendChild(nn);a.appendChild(mk);
   b.addEventListener('click',function(){a.classList.add('on');b.style.display='none';mk.classList.add('on')});
   it.appendChild(b);it.appendChild(a);wrap.appendChild(it);
  }
  step();
 }

 function mount(){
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
   css(); load();
  }catch(e){}
 }
 function navAdd(){
  try{
   var d=document.getElementById('dnav'); if(!d)return;
   var b=d.querySelector('button[data-id="msq"]');
   if(!b){
    b=document.createElement('button'); b.setAttribute('data-id','msq'); b.setAttribute('onclick',"show('msq')");
    var q=d.querySelector('button[data-id="quiz"]');
    if(q&&q.parentNode)q.parentNode.insertBefore(b,q.nextSibling); else d.appendChild(b);
   }
   b.innerHTML=ICON+' '+T(NAME_AR,NAME_EN)+'\u200B';
  }catch(e){}
 }
 function homeAdd(){
  try{
   var chips=document.getElementById('mxchips');
   if(chips){
    var c=chips.querySelector('[data-sec="msq"]');
    if(!c){c=document.createElement('button');c.type='button';c.setAttribute('data-sec','msq');chips.appendChild(c)}
    c.textContent=T(NAME_AR,NAME_EN)+'\u200B';
   }
   var row=document.querySelector('.shelf-row');
   if(row){
    var card=document.getElementById('msq_home');
    if(!card){card=document.createElement('div');card.className='card';card.id='msq_home';row.appendChild(card)}
    card.innerHTML='<h2>'+ICON+' '+T(NAME_AR,NAME_EN)+'\u200B</h2><p class="src" style="text-align:right;font-size:16px;line-height:1.7">'+
     T('أسئلة متحقَّق منها من القرآن والحديث الثابت، والمصدر مكتوب تحت كل إجابة.','Questions checked against the Quran and authentic hadith, with the source under every answer.')+
     '</p><button class="b bprimary" onclick="show(\'msq\')">'+T('افتح الأسئلة','Open the questions')+'\u200B</button>';
   }
  }catch(e){}
 }
 function openIfAsked(){
  try{
   if(location.hash!=='#msq')return;
   [250,700,1400,2400,3600].forEach(function(t){setTimeout(function(){
    try{var sec=document.getElementById('msq');if(sec&&!sec.classList.contains('on'))show('msq')}catch(e){}
   },t)});
  }catch(e){}
 }
 function boot(){
  mount(); navAdd(); homeAdd(); openIfAsked();
  setTimeout(function(){mount();navAdd();homeAdd()},1200);
  setTimeout(function(){mount();navAdd();homeAdd()},3000);
 }
 var _lang=null;
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
 try{window.addEventListener('hashchange',function(){if(location.hash==='#msq'){try{show('msq')}catch(e){}}})}catch(e){}
 setInterval(function(){try{
  if(!document.getElementById('msq_in')){mount()}
  if(!document.querySelector('#dnav button[data-id="msq"]')){navAdd();homeAdd()}
  var want=en()?'en':'ar', inn=document.getElementById('msq_in');
  if(inn&&inn.getAttribute('data-l')!==want){_lang=en();navAdd();homeAdd();render()}
 }catch(e){}},1500);
})();

/* ===== v279: بحث سريع في أقسام الموقع + سطر «إعداد: سامي صالح» ===== */
(function () {
  var Q = '';
  function isEN() {
    try { var l = (document.documentElement.lang || '').toLowerCase(); if (l) return l.indexOf('en') === 0; return window.jqLang === 'en'; } catch (e) { return false; }
  }
  function T(ar, en) { return isEN() ? en : ar; }

  /* every section is searchable by its Arabic AND English name, whatever
     language the menu itself happens to be drawn in */
  var NAMES = {};
  function indexNames() {
    try {
      var tabs = window.tabs || [];
      for (var i = 0; i < tabs.length; i++) {
        var t = tabs[i];
        if (!t || !t[0]) continue;
        var s = [t[0], t[1], t[2], t[3]].filter(function (x) { return typeof x === 'string'; }).join(' ');
        NAMES[t[0]] = s;
      }
    } catch (e) {}
  }

  function css() {
    if (document.getElementById('snf_css')) return;
    var s = document.createElement('style');
    s.id = 'snf_css';
    s.textContent = [
      '#dnav .snf_wrap{padding:8px 6px 6px;margin:0 0 8px;border-bottom:1px solid rgba(14,116,144,.25)}',
      '#dnav .snf_in{display:block;width:100%;box-sizing:border-box;font:inherit;font-size:19px !important;font-weight:700;padding:12px 14px;border-radius:14px;border:2px solid #0e7490 !important;background:#fff !important;color:#0b3f4a !important;min-height:52px}',
      '#dnav .snf_in::placeholder{color:#5b7d86;font-weight:600}',
      '#dnav .snf_n{display:block;font-size:15px;font-weight:700;color:#0d4f5c;margin:6px 2px 0;min-height:18px}',
      '#dnav .snf_none{font-size:17px;font-weight:700;color:#8a2b2b;background:#fff3f3;border:1.5px solid #f0c9c9;border-radius:12px;padding:10px 12px;margin:8px 2px}',
      '#snf_credit{text-align:center;font-size:16px;font-weight:700;color:#0d4f5c;padding:10px 12px 16px;direction:rtl}',
      '#snf_credit span{opacity:.85;font-weight:600}'
    ].join('');
    document.head.appendChild(s);
  }

  function apply() {
    var d = document.getElementById('dnav');
    if (!d) return;
    var q = Q.trim();
    var btns = [].slice.call(d.querySelectorAll('button[data-id]'));
    var shown = 0;
    btns.forEach(function (b) {
      var id = b.getAttribute('data-id') || '';
      var hay = ((b.textContent || '') + ' ' + (NAMES[id] || '')).replace(/\u200B/g, '');
      var ok = !q || hay.indexOf(q) !== -1;
      b.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    [].slice.call(d.querySelectorAll('.navg')).forEach(function (g) {
      var any = false, n = g.nextElementSibling;
      while (n && !n.classList.contains('navg')) {
        if (n.tagName === 'BUTTON' && n.style.display !== 'none') { any = true; break; }
        n = n.nextElementSibling;
      }
      g.style.display = any ? '' : 'none';
    });
    var cnt = document.getElementById('snf_n');
    if (cnt) cnt.textContent = q ? T(shown + ' قسم مطابق', shown + ' matching sections') : '';
    var none = document.getElementById('snf_none');
    if (none) none.style.display = (q && !shown) ? 'block' : 'none';
  }

  function inject() {
    var d = document.getElementById('dnav');
    if (!d) return;
    if (!d.querySelector('.snf_wrap')) {
      var w = document.createElement('div');
      w.className = 'snf_wrap';
      var inp = document.createElement('input');
      inp.className = 'snf_in';
      inp.type = 'search';
      inp.id = 'snf_in';
      inp.value = Q;
      inp.setAttribute('placeholder', T('ابحث عن قسم في الموقع…', 'Find a section…'));
      inp.setAttribute('aria-label', T('بحث في أقسام الموقع', 'Search the site sections'));
      inp.addEventListener('input', function () { Q = inp.value; apply(); });
      var n = document.createElement('span');
      n.className = 'snf_n';
      n.id = 'snf_n';
      var none = document.createElement('div');
      none.className = 'snf_none';
      none.id = 'snf_none';
      none.style.display = 'none';
      none.textContent = T('لا يوجد قسم بهذا الاسم. جرّب كلمة أقصر.', 'No section by that name. Try a shorter word.');
      w.appendChild(inp); w.appendChild(n); w.appendChild(none);
      d.insertBefore(w, d.firstChild);
    }
    apply();
  }

  function credit() {
    var f = document.getElementById('foot');
    if (!f || document.getElementById('snf_credit')) return;
    var d = document.createElement('div');
    d.id = 'snf_credit';
    d.innerHTML = '<span>' + T('إعداد', 'Prepared by') + ':</span> سامي صالح';
    f.parentNode.insertBefore(d, f.nextSibling);
  }

  function tick() { try { css(); indexNames(); inject(); credit(); } catch (e) {} }
  if (document.body) tick(); else document.addEventListener('DOMContentLoaded', tick);
  setInterval(tick, 1200);
})();
