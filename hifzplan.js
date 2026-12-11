/* جنة القرءان — خطة الحفظ: جدول يومي واقعي مع مراجعة وتثبيت وتتبع تقدم */
(function(){
'use strict';
var SURAHS=[[1, "الفاتحة", 7], [2, "البقرة", 286], [3, "آل عمران", 200], [4, "النساء", 176], [5, "المائدة", 120], [6, "الأنعام", 165], [7, "الأعراف", 206], [8, "الأنفال", 75], [9, "التوبة", 129], [10, "يونس", 109], [11, "هود", 123], [12, "يوسف", 111], [13, "الرعد", 43], [14, "ابراهيم", 52], [15, "الحجر", 99], [16, "النحل", 128], [17, "الإسراء", 111], [18, "الكهف", 110], [19, "مريم", 98], [20, "طه", 135], [21, "الأنبياء", 112], [22, "الحج", 78], [23, "المؤمنون", 118], [24, "النور", 64], [25, "الفرقان", 77], [26, "الشعراء", 227], [27, "النمل", 93], [28, "القصص", 88], [29, "العنكبوت", 69], [30, "الروم", 60], [31, "لقمان", 34], [32, "السجدة", 30], [33, "الأحزاب", 73], [34, "سبإ", 54], [35, "فاطر", 45], [36, "يس", 83], [37, "الصافات", 182], [38, "ص", 88], [39, "الزمر", 75], [40, "غافر", 85], [41, "فصلت", 54], [42, "الشورى", 53], [43, "الزخرف", 89], [44, "الدخان", 59], [45, "الجاثية", 37], [46, "الأحقاف", 35], [47, "محمد", 38], [48, "الفتح", 29], [49, "الحجرات", 18], [50, "ق", 45], [51, "الذاريات", 60], [52, "الطور", 49], [53, "النجم", 62], [54, "القمر", 55], [55, "الرحمن", 78], [56, "الواقعة", 96], [57, "الحديد", 29], [58, "المجادلة", 22], [59, "الحشر", 24], [60, "الممتحنة", 13], [61, "الصف", 14], [62, "الجمعة", 11], [63, "المنافقون", 11], [64, "التغابن", 18], [65, "الطلاق", 12], [66, "التحريم", 12], [67, "الملك", 30], [68, "القلم", 52], [69, "الحاقة", 52], [70, "المعارج", 44], [71, "نوح", 28], [72, "الجن", 28], [73, "المزمل", 20], [74, "المدثر", 56], [75, "القيامة", 40], [76, "الانسان", 31], [77, "المرسلات", 50], [78, "النبإ", 40], [79, "النازعات", 46], [80, "عبس", 42], [81, "التكوير", 29], [82, "الإنفطار", 19], [83, "المطففين", 36], [84, "الإنشقاق", 25], [85, "البروج", 22], [86, "الطارق", 17], [87, "الأعلى", 19], [88, "الغاشية", 26], [89, "الفجر", 30], [90, "البلد", 20], [91, "الشمس", 15], [92, "الليل", 21], [93, "الضحى", 11], [94, "الشرح", 8], [95, "التين", 8], [96, "العلق", 19], [97, "القدر", 5], [98, "البينة", 8], [99, "الزلزلة", 8], [100, "العاديات", 11], [101, "القارعة", 11], [102, "التكاثر", 8], [103, "العصر", 3], [104, "الهمزة", 9], [105, "الفيل", 5], [106, "قريش", 4], [107, "الماعون", 7], [108, "الكوثر", 3], [109, "الكافرون", 6], [110, "النصر", 3], [111, "المسد", 5], [112, "الإخلاص", 4], [113, "الفلق", 5], [114, "الناس", 6]];
var JUZS=[[1, 1, 1], [2, 2, 142], [3, 2, 253], [4, 3, 93], [5, 4, 24], [6, 4, 148], [7, 5, 82], [8, 6, 111], [9, 7, 88], [10, 8, 41], [11, 9, 93], [12, 11, 6], [13, 12, 53], [14, 15, 1], [15, 17, 1], [16, 18, 75], [17, 21, 1], [18, 23, 1], [19, 25, 21], [20, 27, 56], [21, 29, 46], [22, 33, 31], [23, 36, 28], [24, 39, 32], [25, 41, 47], [26, 46, 1], [27, 51, 31], [28, 58, 1], [29, 67, 1], [30, 78, 1]];
var KEY='jq_hifz_plan_v1';

function suraName(n){for(var i=0;i<SURAHS.length;i++){if(SURAHS[i][0]===n)return SURAHS[i][1]}return ''}
function suraAyas(n){for(var i=0;i<SURAHS.length;i++){if(SURAHS[i][0]===n)return SURAHS[i][2]}return 0}
function listSura(n){var out=[],t=suraAyas(n);for(var a=1;a<=t;a++)out.push({s:n,a:a});return out}
function listJuz(n){
 var st=JUZS[n-1], en=(n<30)?JUZS[n]:null, out=[];
 var s=st[1], a=st[2];
 while(true){
  if(en&&s===en[1]&&a>=en[2])break;
  out.push({s:s,a:a});
  a++;
  if(a>suraAyas(s)){s++;a=1;if(s>114)break}
 }
 return out;
}
function ranges(list){
 var out=[];
 list.forEach(function(x){
  var last=out[out.length-1];
  if(last&&last.s===x.s&&x.a===last.a2+1)last.a2=x.a;
  else out.push({s:x.s,a1:x.a,a2:x.a});
 });
 return out;
}
function rngText(r){return 'سورة '+suraName(r.s)+' — '+(r.a1===r.a2?('الآية '+r.a1):('الآيات '+r.a1+' إلى '+r.a2))}

function buildPlan(type,num,perDay){
 var list=(type==='sura')?listSura(num):listJuz(num);
 var days=[],i=0,weekBuf=[];
 while(i<list.length){
  var isFix=(days.length%7===6);
  if(isFix){
   days.push({kind:'fix',items:[],review:weekBuf.slice(),newRanges:[]});
   weekBuf=[];
   continue;
  }
  var chunk=list.slice(i,i+perDay); i+=perDay;
  var prev=days.length?days[days.length-1].items:[];
  days.push({kind:'new',items:chunk,review:prev.slice(),newRanges:ranges(chunk)});
  weekBuf=weekBuf.concat(chunk);
 }
 return days;
}
function fmtDate(d){try{return d.toLocaleDateString('ar-EG-u-nu-latn',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'})}catch(e){return ''}}
function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');return (o&&o.days)?o:null}catch(e){return null}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}

function render(){
 var box=document.getElementById('hp_out');if(!box)return;
 var st=load();
 if(!st){box.innerHTML='<div class="src" style="font-size:17px;text-align:right">اختار هدفك والآيات الجديدة في اليوم، وبعدها اضغط «اعمل الخطة».</div>';return}
 var done=st.done||{}, total=st.days.length, dcount=Object.keys(done).length, todayIdx=-1;
 for(var i=0;i<total;i++){if(!done[i]){todayIdx=i;break}}
 var h='<div style="border:1px solid #cfe3ec;border-radius:14px;padding:14px;background:#fff;text-align:right">'+
   '<div style="font-size:19px;font-weight:800;color:#0d4f5c;margin-bottom:8px">ورد النهاردة</div>';
 if(todayIdx<0){
  h+='<div style="font-size:18px;line-height:1.9">خلصت الخطة كلها. تقبّل الله. تقدر تعمل خطة جديدة من فوق.</div>';
 }else{
  var d=st.days[todayIdx];
  h+='<div class="src" style="font-size:16px;margin-bottom:6px">اليوم '+(todayIdx+1)+' من '+total+'</div>';
  if(d.kind==='fix'){
   h+='<div style="font-size:18px;line-height:1.9;margin-bottom:6px"><b>يوم تثبيت ومراجعة</b> — مفيش حفظ جديد النهاردة.</div>';
   if(d.review.length)h+='<div style="font-size:18px;line-height:1.9">راجع: '+ranges(d.review).map(rngText).join(' • ')+'</div>';
  }else{
   h+='<div style="font-size:18px;line-height:1.9">احفظ: '+d.newRanges.map(rngText).join(' • ')+'</div>';
   if(d.review.length)h+='<div class="src" style="font-size:16px;line-height:1.8;margin-top:6px">راجع الأول: '+ranges(d.review).map(rngText).join(' • ')+'</div>';
  }
  h+='<div style="margin-top:10px"><button class="b" type="button" id="hp_done">خلصت ورد النهاردة</button></div>';
 }
 h+='</div>';
 h+='<div class="src" style="font-size:16px;text-align:right;margin:12px 0 4px">التقدم: <b>'+dcount+'</b> من <b>'+total+'</b> يوم &nbsp;•&nbsp; الهدف: '+
   (st.type==='sura'?('سورة '+suraName(st.num)):('الجزء '+st.num))+'</div>'+
   '<div class="src" style="font-size:16px;text-align:right;margin:0 0 6px">'+st.perDay+' آيات جديدة في اليوم &nbsp;•&nbsp; الخلاص المتوقع: '+
   fmtDate(new Date(st.start+(total-1)*86400000))+'</div>';
 h+='<div style="height:10px;background:#e8f6fb;border-radius:10px;overflow:hidden;margin-bottom:10px"><div style="height:10px;background:#0e7490;width:'+Math.round(100*dcount/total)+'%"></div></div>';
 h+='<div style="margin-top:6px">';
 var limit=Math.min(total,120);
 for(var k=0;k<limit;k++){
  var dd=st.days[k], on=!!done[k];
  h+='<div style="display:flex;gap:10px;align-items:flex-start;border:1px solid '+(on?'#bfe3c8':'#cfe3ec')+';border-radius:12px;padding:10px;margin:8px 0;background:'+(on?'#f3fbf5':'#fff')+'">'+
    '<input type="checkbox" data-day="'+k+'" '+(on?'checked':'')+' style="width:22px;height:22px;margin-top:4px" aria-label="خلصت اليوم '+(k+1)+'">'+
    '<div style="flex:1;text-align:right"><div style="font-size:16px;font-weight:800;color:#0d4f5c">اليوم '+(k+1)+' — '+fmtDate(new Date(st.start+k*86400000))+'</div>'+
    '<div style="font-size:17px;line-height:1.8;margin-top:4px">'+(dd.kind==='fix'?('<b>تثبيت:</b> '+(dd.review.length?ranges(dd.review).map(rngText).join(' • '):'مراجعة ما حفظت')):('<b>جديد:</b> '+dd.newRanges.map(rngText).join(' • ')))+'</div>'+
    ((dd.kind==='new'&&dd.review.length)?('<div class="src" style="font-size:15px;margin-top:4px">مراجعة: '+ranges(dd.review).map(rngText).join(' • ')+'</div>'):'')+
    '</div></div>';
 }
 if(total>limit)h+='<div class="src" style="font-size:16px;text-align:right">وفيه '+(total-limit)+' يوم كمان بعد دول.</div>';
 h+='</div><div style="margin-top:12px"><button class="b" type="button" id="hp_reset">امسح الخطة وابدأ من جديد</button></div>';
 box.innerHTML=h;
 var bd=document.getElementById('hp_done');
 if(bd)bd.onclick=function(){var cur=load();if(!cur)return;cur.done=cur.done||{};cur.done[todayIdx]=1;save(cur);render()};
 [].forEach.call(box.querySelectorAll('[data-day]'),function(cb){
  cb.onchange=function(){var cur=load();if(!cur)return;cur.done=cur.done||{};if(cb.checked)cur.done[cb.getAttribute('data-day')]=1;else delete cur.done[cb.getAttribute('data-day')];save(cur);render()};
 });
 var br=document.getElementById('hp_reset');
 if(br)br.onclick=function(){if(!confirm('تمسح الخطة والتقدم كله؟'))return;try{localStorage.removeItem(KEY)}catch(e){}render()};
}

function make(){
 var t=document.getElementById('hp_type'), n=document.getElementById('hp_num'), p=document.getElementById('hp_per'), msg=document.getElementById('hp_msg');
 var type=t.value, num=parseInt(n.value,10), per=parseInt(p.value,10);
 if(!num||num<1){if(msg)msg.textContent='اختار الهدف الأول.';return}
 var days=buildPlan(type,num,per);
 var o={type:type,num:num,perDay:per,start:Date.now(),days:days,done:{}};
 save(o);
 if(msg)msg.textContent='اتعملت الخطة: '+days.length+' يوم.';
 render();
}
function fillNums(){
 var t=document.getElementById('hp_type'), n=document.getElementById('hp_num');
 if(!t||!n)return;
 var h='';
 if(t.value==='juz'){for(var i=1;i<=30;i++)h+='<option value="'+i+'">الجزء '+i+'</option>'}
 else{SURAHS.forEach(function(s){h+='<option value="'+s[0]+'">'+s[0]+' — '+s[1]+' ('+s[2]+' آية)</option>'})}
 n.innerHTML=h;
}
function addEntry(){
 try{
  var sc=document.getElementById('shortcuts');
  if(sc&&!document.getElementById('sc_hp')){
   var b=document.createElement('button');b.id='sc_hp';b.type='button';b.textContent='🎯 خطة الحفظ';
   b.onclick=function(){show('hifzplan')};
   sc.appendChild(b);
  }
  var nav=document.getElementById('dnav');
  if(nav&&!document.getElementById('nav_hp')){
   var g=document.createElement('div');g.className='navg';g.textContent='خطة الحفظ';
   var bb=document.createElement('button');bb.id='nav_hp';bb.type='button';bb.setAttribute('data-id','hifzplan');
   bb.textContent='🎯 خطة الحفظ';bb.onclick=function(){show('hifzplan')};
   nav.appendChild(g);nav.appendChild(bb);
  }
 }catch(e){}
}
function bind(){
 fillNums();
 var t=document.getElementById('hp_type');
 if(t)t.onchange=fillNums;
 var mk=document.getElementById('hp_mk');
 if(mk)mk.onclick=make;
 render();
}
if(typeof window.show==='function'){
 var _s=window.show;
 window.show=function(id,pop){var r=_s(id,pop);if(id==='hifzplan'){try{bind()}catch(e){}}try{addEntry()}catch(e){}return r};
}
if(typeof window.buildNav==='function'){
 var _b=window.buildNav;
 window.buildNav=function(){var r=_b.apply(null,arguments);try{addEntry()}catch(e){}return r};
}
function boot(){addEntry();try{bind()}catch(e){}try{if(String(location.hash||'').replace('#','')==='hifzplan'){window.show('hifzplan')}}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
setTimeout(boot,700);
})();
