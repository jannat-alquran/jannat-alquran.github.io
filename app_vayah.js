/* جنة القرءان — صوت الآية الواحدة + التفسير الميسر جنب الآية (تحميل عند الطلب) */
(function(){
try{
if(window.__vAyah)return;window.__vAyah=1;
var C=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
var APIQ='https://api.quran.com/api/v4/recitations/9/by_chapter/';
var VQ='https://verses.quran.com/';
var RECNAME='المنشاوي';
var CH={},tok=0;
var TA='https://api.alquran.cloud/v1/ayah/';
function ar(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function curSur(){return window.__cur||1}
function gnum(s,a){var t=0;for(var i=0;i<s-1;i++)t+=(C[i]||0);return t+a}
var au=null,stEl=null,btnPlay=null,btnCont=null,mode='';
function A(){
 if(!au){
  au=document.createElement('audio');au.preload='none';au.style.display='none';document.body.appendChild(au);
  au.addEventListener('ended',function(){
   if(mode==='all'){next()}
   else{mode='';setPlay();say('خلصت الآية')}
  });
  au.addEventListener('error',function(){mode='';setPlay();say('تعذّر تشغيل الصوت — تأكد من الإنترنت')});
 }
 return au;
}
function pad(on){try{var b=document.getElementById('vbar');document.body.style.paddingBottom=on&&b?(b.offsetHeight+14)+'px':''}catch(e){}}
function say(t){if(stEl)stEl.textContent=t||''}
function setPlay(){
 if(btnPlay)btnPlay.innerHTML=mode==='one'?'⏹ إيقاف':'▶ تشغيل الآية';
 if(btnCont)btnCont.innerHTML=mode==='all'?'⏹ إيقاف':'من هنا للسورة';
}
function stopFull(){try{var q=document.getElementById('qa');if(q&&!q.paused)q.pause()}catch(e){}}
function stop(){
 mode='';tok++;try{if(au){au.pause();au.removeAttribute('src');au.load()}}catch(e){}setPlay();say('');
}
function loadCh(s){
 if(CH[s])return Promise.resolve(CH[s]);
 return fetch(APIQ+s+'?per_page=300').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  var m={};(d.audio_files||[]).forEach(function(f){m[f.verse_key]=f.url});CH[s]=m;return m;
 });
}
function playAyah(s,a,label){
 stopFull();
 var my=++tok;
 say('جاري تحضير الصوت…');
 loadCh(s).then(function(m){
  if(my!==tok)return;
  var u=m[s+':'+a];
  if(!u){mode='';setPlay();say('لا يوجد صوت لهذه الآية');return}
  A();
  au.src=u.indexOf('http')===0?u:(VQ+u);
  var r=au.play();
  if(r&&r.catch)r.catch(function(){mode='';say('المتصفح منع التشغيل — دوس تاني');setPlay()});
  setPlay();say('يُتلى الآن: '+label);
 }).catch(function(){if(my!==tok)return;mode='';setPlay();say('تعذّر تحميل الصوت — تأكد من الإنترنت')});
}
function tagAll(){
 var v=document.querySelectorAll('#text .v');
 for(var i=0;i<v.length;i++){if(!v[i].getAttribute('data-ay'))v[i].setAttribute('data-ay',i+1)}
 return v;
}
function next(){
 var s=curSur(),a=(window.__vAy||0)+1;
 if(a>(C[s-1]||0)){mode='';setPlay();say('خلصت السورة');return}
 var el=document.querySelector('#text .v[data-ay="'+a+'"]');
 if(el){
  var old=document.querySelectorAll('.v.sel');for(var i=0;i<old.length;i++)old[i].classList.remove('sel');
  el.classList.add('sel');
  window.__vAy=a;window.__vEl=el;
  try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
 }
 playAyah(s,a,'آية '+ar(a));
}
function bar(){
 if(document.getElementById('vbar'))return;
 var b=document.createElement('div');b.id='vbar';
 b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:9500;display:none;align-items:center;grid-template-columns:1fr 1fr auto;gap:8px;padding:6px 10px calc(8px + env(safe-area-inset-bottom));background:#ffffff;border-top:2px solid #9cc7dc;box-shadow:0 -6px 18px rgba(15,92,74,.14)';
 b.innerHTML='<span id="vst" style="grid-column:1 / -1;text-align:center;font-size:14px;font-weight:700;color:#0f5c4a;min-height:18px;line-height:1.5"></span>'
  +'<button type="button" id="vplay" style="font:inherit;font-size:16px;font-weight:700;border:0;border-radius:999px;padding:10px 8px;background:linear-gradient(135deg,#1a8a6c,#0f5c4a);color:#fff;white-space:nowrap">▶ تشغيل الآية</button>'
  +'<button type="button" id="vcont" style="font:inherit;font-size:16px;font-weight:700;border:2px solid #1a8a6c;border-radius:999px;padding:8px 8px;background:#fff;color:#0f5c4a;white-space:nowrap">من هنا للسورة</button>'
  +'<button type="button" id="vx" aria-label="إغلاق" style="font:inherit;font-size:18px;font-weight:700;border:0;border-radius:50%;width:40px;height:40px;background:#eef4f1;color:#17303a">✕</button>'
  +'<span style="grid-column:1 / -1;text-align:center;font-size:12px;line-height:1.6;color:#5a6b72">الصوت من Quran Foundation — القارئ '+RECNAME+'</span>';
 document.body.appendChild(b);
 stEl=document.getElementById('vst');btnPlay=document.getElementById('vplay');btnCont=document.getElementById('vcont');
 btnPlay.onclick=function(){
  if(mode==='one'){stop();return}
  mode='one';playAyah(curSur(),window.__vAy||1,'آية '+ar(window.__vAy||1));
 };
 btnCont.onclick=function(){
  if(mode==='all'){stop();return}
  mode='all';playAyah(curSur(),window.__vAy||1,'آية '+ar(window.__vAy||1)+' ثم باقي السورة');
 };
 document.getElementById('vx').onclick=function(){stop();hideTaf();b.style.display='none';pad(false)};
}
function hideTaf(){var t=document.getElementById('vtafbox');if(t&&t.parentNode)t.parentNode.removeChild(t)}
function showTaf(s,a,el){
 el=el||window.__vEl;s=s||curSur();a=a||window.__vAy||1;
 if(!el)return;
 var old=document.getElementById('vtafbox');
 if(old){var same=old.getAttribute('data-k')===s+':'+a;old.parentNode.removeChild(old);if(same)return}
 var box=document.createElement('div');box.id='vtafbox';box.setAttribute('data-k',s+':'+a);
 box.style.cssText='display:block;margin:10px 0;padding:10px 12px;background:#f4fbf8;border:2px solid #9cc7dc;border-radius:12px;font-size:17px;line-height:2;color:#17303a;text-align:right';
 box.innerHTML='<div style="font-weight:700;color:#0f5c4a;margin-bottom:4px">التفسير الميسر — آية '+ar(a)+'</div>'
  +'<div id="vtaft" style="max-height:300px;overflow:hidden">…</div>'
  +'<button type="button" id="vtmore" style="display:none;margin-top:6px;font:inherit;font-size:16px;font-weight:700;border:0;border-radius:999px;padding:8px 14px;background:#e6f4ee;color:#0f5c4a">اقرأ التفسير كاملًا</button>'
  +'<div style="margin-top:6px;font-size:13px;line-height:1.7;opacity:.8">المصدر: التفسير الميسر (مجمع الملك فهد) عبر alquran.cloud — النص كما ورد دون تعديل</div>';
 el.parentNode.insertBefore(box,el.nextSibling);
 fetch(TA+s+':'+a+'/ar.muyassar').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  var e=document.getElementById('vtaft');if(!e)return;
  var t=(d&&d.data&&d.data.text)||'';
  e.textContent=t?String(t).replace(/<[^>]*>/g,''):'لا يوجد نص لهذه الآية.';
  var m=document.getElementById('vtmore');
  if(m){
   if(e.scrollHeight>310){m.style.display='inline-block';m.onclick=function(){e.style.maxHeight='none';m.style.display='none'}}
   else{m.style.display='none'}
  }
 }).catch(function(){var e=document.getElementById('vtaft');if(e)e.textContent='تعذّر تحميل التفسير — تأكد من الإنترنت'});
}
function hook(){
 bar();
 if(typeof window.openS==='function'&&!window.openS.__v){
  var _open=window.openS;
  var w=function(n){
   stop();hideTaf();window.__cur=n;window.__vAy=0;window.__vEl=null;
   var b=document.getElementById('vbar');if(b){b.style.display='none';pad(false)}
   return _open.apply(this,arguments);
  };
  w.__v=1;window.openS=w;
 }
 if(typeof window.openTaf==='function'&&!window.openTaf.__v){
  var _ot=window.openTaf;
  var o=function(s,a){
   if(window.__vSup){showTaf(s,a,document.querySelector('#text .v.sel'));return}
   return _ot.apply(this,arguments);
  };
  o.__v=1;window.openTaf=o;
 }
 if(typeof window.pick==='function'&&!window.pick.__v){
  var _pick=window.pick;
  var p=function(a,el){
   window.__vSup=1;var r;
   try{r=_pick.apply(this,arguments)}finally{window.__vSup=0}
   try{
    tagAll();
    window.__vAy=a;window.__vEl=el;
    var b=document.getElementById('vbar');
    if(b){b.style.display='grid';pad(true)}
    say('آية '+ar(a)+' — اسمعها أو اقرأ تفسيرها');
    if(mode!=='all'){mode='';setPlay()}
    var tb=document.getElementById('vtafbox');
    if(!tb||tb.getAttribute('data-k')!==curSur()+':'+a)showTaf(curSur(),a,el);
   }catch(e){}
   return r;
  };
  p.__v=1;window.pick=p;
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hook);else hook();
var tries=0;
(function t(){tries++;if(typeof window.pick==='function'&&typeof window.openS==='function'){hook();return}if(tries<40)setTimeout(t,300)})();
}catch(e){}
})();
