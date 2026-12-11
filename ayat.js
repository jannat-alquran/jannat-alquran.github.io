/* جنة القرءان — باب الآيات: آيات الصلاة والحفظ
   آيات مختارة + آيات مشهورة + آيات الصلاة بالأحاديث
   البيانات في ayat.json والنص من alquran.cloud (حفص) */
(function(){
'use strict';
var API2='https://api.alquran.cloud/v1/';
function j2(u){return fetch(u).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})}
function clean2(t){return String(t||'').replace(/^\uFEFF/,'')}
var SAC={},SAAU=null,SAREP=0,SAMI=[],MASH=[],SAMI_SRC='ayat.json';
var SA=[
 {s:50,a1:1,a2:1,n:'سورة ق',pos:'الفجر',
  t:'«إن النبي ﷺ كان يقرأ في الفجر بـ﴿ق والقرآن المجيد﴾، وكانت صلاته بعدُ تخفيفًا»',
  r:'جابر بن سمرة',g:'صحيح',num:'مسلم ٤٥٨',src:'https://sunnah.com/muslim:458a'},
 {s:52,a1:35,a2:37,n:'سورة الطور (الآيات ٣٥-٣٧)',pos:'المغرب',
  t:'«سمعتُ النبي ﷺ يقرأ في المغرب بالطور، فلما بلغ ﴿أم خُلقوا من غير شيء أم هم الخالقون﴾ كاد قلبي يطير»',
  r:'جبير بن مطعم',g:'صحيح',num:'البخاري ٤٨٥٤',src:'https://sunnah.com/bukhari:4854'},
 {s:87,a1:1,a2:1,n:'سورة الأعلى',pos:'الجمعة والعيدين',
  t:'«كان يقرأ في العيدين وفي الجمعة بـ﴿سبح اسم ربك الأعلى﴾ و﴿هل أتاك حديث الغاشية﴾»',
  r:'النعمان بن بشير',g:'صحيح',num:'مسلم ٨٧٨',src:'https://sunnah.com/muslim:878a'},
 {s:88,a1:1,a2:1,n:'سورة الغاشية',pos:'الجمعة والعيدين',
  t:'«كان يقرأ في العيدين وفي الجمعة بـ﴿سبح اسم ربك الأعلى﴾ و﴿هل أتاك حديث الغاشية﴾»',
  r:'النعمان بن بشير',g:'صحيح',num:'مسلم ٨٧٨',src:'https://sunnah.com/muslim:878a'},
 {s:54,a1:1,a2:1,n:'سورة القمر',pos:'العيدين',
  t:'سأل عمرُ أبا واقد الليثي: ما كان يقرأ به النبي ﷺ في العيدين؟ قال: «كان يقرأ بـ﴿ق والقرآن المجيد﴾ و﴿اقتربت الساعة وانشق القمر﴾»',
  r:'أبو واقد الليثي',g:'صحيح',num:'مسلم ٨٩١',src:'https://sunnah.com/muslim:891a'},
 {s:109,a1:1,a2:6,n:'سورة الكافرون',pos:'ركعتا سنة الفجر',
  t:'«كان يقرأ في ركعتي الفجر ﴿قل يا أيها الكافرون﴾ و﴿قل هو الله أحد﴾»',
  r:'أبو هريرة',g:'صحيح',num:'مسلم ٧٢٦',src:'https://sunnah.com/muslim:726'},
 {s:112,a1:1,a2:4,n:'سورة الإخلاص',pos:'ركعتا سنة الفجر',
  t:'«كان يقرأ في ركعتي الفجر ﴿قل يا أيها الكافرون﴾ و﴿قل هو الله أحد﴾»',
  r:'أبو هريرة',g:'صحيح',num:'مسلم ٧٢٦',src:'https://sunnah.com/muslim:726'},
 {s:95,a1:1,a2:8,n:'سورة التين',pos:'العشاء في السفر',
  t:'«سمعت البراء يحدث عن النبي ﷺ أنه كان في سفر فصلى العشاء فقرأ في إحدى الركعتين بـ﴿والتين والزيتون﴾»',
  r:'البراء بن عازب',g:'صحيح',num:'مسلم ٤٦٤',src:'https://sunnah.com/muslim:464a'}
];

async function samiLoad(){
 try{
  var r=await fetch(SAMI_SRC,{cache:'no-store'});
  var d=await r.json();
  SAMI=(d.ayat||[]).filter(function(x){return x.group==='sami'});
  MASH=(d.ayat||[]).filter(function(x){return x.group==='mashhura'}).sort(function(a,b){return a.surah-b.surah||a.from-b.from});
  samiRender();mashRender();
 }catch(e){}
}

function samiRender(){
 var box=document.getElementById('sami_list');if(!box)return;
 var html='';
 SAMI.forEach(function(e,i){
  html+='<div style="border:1px solid #cfe3ec;border-radius:14px;padding:12px;margin:10px 0;background:#fff;text-align:right">'+
   '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'+
   '<div style="font-size:19px;font-weight:800;color:#0d4f5c">سورة '+e.surah_name+' — من الآية '+e.from+' إلى '+e.to+'</div>'+
   (e.rakah?('<div style="font-size:15px;font-weight:700;color:#0e7490;background:#e8f6fb;border-radius:20px;padding:4px 12px">الركعة '+e.rakah+'</div>'):'')+
   '</div>'+
   '<div class="src" style="font-size:16px;line-height:1.9;margin-top:8px">'+(e.note||'')+'</div>'+
   '<div id="sami_t'+i+'" style="margin-top:10px"></div>'+
   '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">'+
   '<button class="b" type="button" onclick="samiShow('+i+')">اعرض الآيات</button>'+
   '<button class="b" type="button" onclick="openTaf('+e.surah+','+e.from+')">التفسير</button>'+
   '<button class="b" type="button" onclick="srOpen('+e.surah+','+e.from+')">في المصحف</button></div></div>';
 });
 box.innerHTML=html;
}

function stripBasmala(t){
 var strip=function(x){return x.replace(/[\u0610-\u061A\u064B-\u0652\u0670\u06D6-\u06ED\u0640\u200f\u200e]/g,'')};
 var norm=function(x){return strip(x).replace(/[\u0671\u0623\u0625\u0622]/g,'\u0627').replace(/\s+/g,' ').trim()};
 var target='بسم الله الرحمن الرحيم';
 if(norm(t).indexOf(target)!==0) return t;
 var need=target.replace(/ /g,'').length;
 var count=0,i=0;
 for(;i<t.length;i++){
  var c=strip(t[i]);
  if(!c||/\s/.test(c))continue;
  count++;
  if(count>=need){i++;break}
 }
 return t.slice(i).replace(/^[\s\u200f\u200e\u0610-\u061A\u064B-\u0652\u0670\u06D6-\u06ED]+/,'');
}

function mashRender(){
 var box=document.getElementById('mash_list');if(!box)return;
 var html='';
 MASH.forEach(function(e,i){
  html+='<div style="border:1px solid #cfe3ec;border-radius:14px;padding:12px;margin:10px 0;background:#fff;text-align:right">'+
   '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'+
   '<div style="font-size:19px;font-weight:800;color:#0d4f5c">سورة '+e.surah_name+' — '+(e.from===e.to?('الآية '+e.from):('الآيات من '+e.from+' إلى '+e.to))+'</div>'+
   '<div style="font-size:15px;font-weight:700;color:#0e7490;background:#e8f6fb;border-radius:20px;padding:4px 12px">'+e.topic+'</div></div>'+
   '<div class="src" style="font-size:15px;color:#2c4a58;margin-top:6px;line-height:1.8">المعيار: '+e.criterion+'</div>'+
   '<div id="mash_t'+i+'" style="margin-top:10px"></div>'+
   '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">'+
   '<button class="b" type="button" onclick="mashShow('+i+')">اعرض الآيات</button>'+
   '<button class="b" type="button" onclick="openTaf('+e.surah+','+e.from+')">التفسير</button>'+
   '<button class="b" type="button" onclick="srOpen('+e.surah+','+e.from+')">في المصحف</button></div></div>';
 });
 box.innerHTML=html;
}

async function mashShow(i){
 var e=MASH[i],box=document.getElementById('mash_t'+i);if(!box)return;
 if(box.getAttribute('data-on')==='1'){box.innerHTML='';box.setAttribute('data-on','0');return}
 box.innerHTML='<div class="src" style="font-size:16px">جارٍ تحميل نص الآيات...</div>';
 try{
  var vs=await saText({s:e.surah,a1:e.from,a2:e.to});
  var hh='';
  vs.forEach(function(v){
   var tx=(e.surah===1&&v.a===1)?v.t:stripBasmala(v.t);
   hh+='<div class="mus" style="font-size:26px;line-height:2.2;margin:6px 0;padding:10px;border-radius:12px;background:#f6fbfd">'+tx+' <span style="color:#0e7490">﴿'+e.surah+':'+v.a+'﴾</span></div>'});
  box.innerHTML=hh;box.setAttribute('data-on','1');
 }catch(err){box.innerHTML='<div class="src">تعذر تحميل النص الآن.</div>'}
}

async function samiShow(i){
 var e=SAMI[i],box=document.getElementById('sami_t'+i);if(!box)return;
 if(box.getAttribute('data-on')==='1'){box.innerHTML='';box.setAttribute('data-on','0');return}
 box.innerHTML='<div class="src" style="font-size:16px">جارٍ تحميل نص الآيات...</div>';
 try{
  var vs=await saText({s:e.surah,a1:e.from,a2:e.to});
  var hh='';
  vs.forEach(function(v){hh+='<div class="mus" style="font-size:26px;line-height:2.2;margin:6px 0;padding:10px;border-radius:12px;background:#f6fbfd">'+v.t+' <span style="color:#0e7490">﴿'+e.surah+':'+v.a+'﴾</span></div>'});
  box.innerHTML=hh;box.setAttribute('data-on','1');
 }catch(err){box.innerHTML='<div class="src">تعذر تحميل النص الآن.</div>'}
}

function saRender(){
 var box=document.getElementById('sa_list');if(!box)return;
 var html='';
 SA.forEach(function(e,i){
  html+='<div style="border:1px solid #cfe3ec;border-radius:14px;padding:12px;margin:10px 0;background:#fff;text-align:right">'+
   '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">'+
   '<div style="font-size:19px;font-weight:800;color:#0d4f5c">'+e.n+'</div>'+
   '<div style="font-size:15px;font-weight:700;color:#0e7490;background:#e8f6fb;border-radius:20px;padding:4px 12px">'+e.pos+'</div></div>'+
   '<div class="src" style="font-size:16px;line-height:1.9;margin-top:8px">'+e.t+'</div>'+
   '<div style="font-size:15px;color:#2c4a58;margin-top:8px;line-height:1.8">الراوي: '+e.r+' &nbsp;•&nbsp; الدرجة: <b>'+e.g+'</b> &nbsp;•&nbsp; '+e.num+'</div>'+
   '<div style="margin-top:8px;font-size:15px"><a href="'+e.src+'" target="_blank" rel="noopener" style="color:#0e7490;text-decoration:underline">صفحة الحديث والمصدر</a></div>'+
   '<div id="sa_t'+i+'" style="margin-top:10px"></div>'+
   '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px">'+
   '<button class="b" type="button" onclick="saShow('+i+')">اعرض الآية</button>'+
   '<button class="b" type="button" onclick="openTaf('+e.s+','+e.a1+')">التفسير</button>'+
   '<button class="b" type="button" onclick="srOpen('+e.s+','+e.a1+')">في المصحف</button></div></div>';
 });
 box.innerHTML=html;
}

async function saText(e){
 var k=e.s+':'+e.a1+'-'+e.a2;
 if(SAC[k])return SAC[k];
 var d=(await j2(API2+'surah/'+e.s+'/quran-uthmani')).data;
 var out=[];
 for(var a=e.a1;a<=e.a2;a++){var v=d.ayahs[a-1];if(v)out.push({a:a,t:clean2(v.text)})}
 SAC[k]=out;return out;
}

async function saShow(i){
 var e=SA[i],box=document.getElementById('sa_t'+i);
 if(!box)return;
 if(box.getAttribute('data-on')==='1'){box.innerHTML='';box.setAttribute('data-on','0');return}
 box.innerHTML='<div class="src" style="font-size:16px">جارٍ تحميل نص الآية...</div>';
 try{
  var vs=await saText(e);
  var hh='';
  vs.forEach(function(v){
      var tx=(e.s===1&&v.a===1)?v.t:stripBasmala(v.t);
   hh+='<div class="mus" data-v="'+v.a+'" style="font-size:26px;line-height:2.2;margin:6px 0;padding:10px;border-radius:12px;background:#f6fbfd">'+tx+' <span style="color:#0e7490">﴿'+e.s+':'+v.a+'﴾</span></div>';
  });
  hh+='<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">'+
      '<button class="b" type="button" onclick="saPlay('+i+',3)">تكرار ٣</button>'+
      '<button class="b" type="button" onclick="saPlay('+i+',5)">تكرار ٥</button>'+
      '<button class="b" type="button" onclick="saPlay('+i+',10)">تكرار ١٠</button>'+
      '<button class="b" type="button" onclick="saStop()">إيقاف</button>'+
      '<button class="b" type="button" onclick="saHide('+i+')">اختبار: أخفِ الآية</button></div>'+
      '<div id="sa_msg'+i+'" class="src" style="font-size:15px;margin-top:6px"></div>';
  box.innerHTML=hh;box.setAttribute('data-on','1');
 }catch(err){box.innerHTML='<div class="src" style="font-size:16px">تعذر تحميل الآية، تحقق من الاتصال.</div>'}
}

function saHide(i){
 var box=document.getElementById('sa_t'+i);if(!box)return;
 var vs=box.querySelectorAll('[data-v]');
 var hidden=vs.length&&vs[0].style.visibility==='hidden';
 [].forEach.call(vs,function(v){v.style.visibility=hidden?'visible':'hidden'});
 var b=box.querySelector('button[onclick^="saHide"]');
 if(b)b.textContent=hidden?'اختبار: أخفِ الآية':'أظهر الآية';
}

async function saPlay(i,times){
 saStop();
 var e=SA[i],msg=document.getElementById('sa_msg'+i);
 try{
  var d=(await j2(API2+'ayah/'+e.s+':'+e.a1+'/ar.alafasy')).data;
  if(!d||!d.audio)throw 0;
  SAAU=new Audio(d.audio);SAREP=times;
  var done=function(){SAREP--;if(SAREP>0){if(msg)msg.textContent='باقي '+SAREP+' مرة';SAAU.currentTime=0;SAAU.play()}else if(msg)msg.textContent='خلص التكرار'};
  SAAU.addEventListener('ended',done);
  if(msg)msg.textContent='باقي '+SAREP+' مرة';
  SAAU.play();
 }catch(err){if(msg)msg.textContent='تعذر تشغيل الصوت الآن.'}
}

function saStop(){try{if(SAAU){SAAU.pause();SAAU=null}}catch(e){}SAREP=0}

window.samiShow=samiShow;window.mashShow=mashShow;window.saShow=saShow;
window.saPlay=saPlay;window.saStop=saStop;window.saHide=saHide;
window.jannatAyatLoad=samiLoad;

var loaded=false;
function ayatInit(){
  try{saRender()}catch(e){}
  if(loaded)return;
  loaded=true;
  samiLoad();
}

/* الزرار في الرئيسية وشريط الأقسام */
function addEntry(){
  try{
    var sc=document.getElementById('shortcuts');
    if(sc&&!document.getElementById('sc_salahayat')){
      var b=document.createElement('button');
      b.id='sc_salahayat';b.type='button';
      b.textContent='🕌 آيات الصلاة والحفظ';
      b.onclick=function(){show('salahayat')};
      sc.insertBefore(b,sc.firstChild);
    }
    var nav=document.getElementById('dnav');
    if(nav&&!document.getElementById('nav_salahayat')){
      var g=document.createElement('div');g.className='navg';g.textContent='آيات الصلاة والحفظ';
      var bb=document.createElement('button');
      bb.id='nav_salahayat';bb.type='button';bb.setAttribute('data-id','salahayat');
      bb.textContent='🕌 آيات الصلاة والحفظ';
      bb.onclick=function(){show('salahayat')};
      nav.appendChild(g);nav.appendChild(bb);
    }
  }catch(e){}
}

if(typeof window.show==='function'){
  var _show=window.show;
  window.show=function(id,pop){
    var r=_show(id,pop);
    if(id==='salahayat'){try{ayatInit()}catch(e){}}
    try{addEntry()}catch(e){}
    return r;
  };
}
if(typeof window.buildNav==='function'){
  var _bn=window.buildNav;
  window.buildNav=function(){var r=_bn.apply(null,arguments);try{addEntry()}catch(e){}return r};
}

function boot(){
  addEntry();
  try{if(String(location.hash||'').replace('#','')==='salahayat'){window.show('salahayat')}}catch(e){}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
else boot();
setTimeout(boot,600);
setTimeout(boot,1800);
})();
