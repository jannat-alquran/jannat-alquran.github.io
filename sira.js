/* جنة القرءان — تقويم السيرة: أحداث السيرة بالهجري والميلادي، وكل حدث مربوط بالآية اللي نزلت فيه من تفسير السعدي */
(function(){
'use strict';
var EV=[
 {h:'قبل الهجرة بنحو 13 سنة', hy:0, hm:0, hd:0, g:'نحو 610 م', sort:0, place:'مكة', t:'نزول الوحي أول مرة', d:'نزل الوحي على النبي ﷺ بأول القرآن في غار حراء، وهو ابن أربعين سنة.', s:96, a:1},
 {h:'قبل الهجرة بنحو سنة', hy:0, hm:0, hd:0, g:'نحو 621 م', sort:1, place:'مكة', t:'الإسراء والمعراج', d:'أُسري بالنبي ﷺ من المسجد الحرام إلى المسجد الأقصى، ثم عُرج به إلى السماء.', s:17, a:1},
 {h:'ربيع الأول 1 هـ', hy:1, hm:3, hd:0, g:'622 م', sort:2, place:'المدينة', t:'الهجرة إلى المدينة', d:'خرج النبي ﷺ من مكة مهاجراً إلى المدينة، ومعه أبو بكر الصديق، واختفيا في الغار.', s:9, a:40},
 {h:'السنة الثانية للهجرة', hy:2, hm:0, hd:0, g:'نحو 624 م', sort:3, place:'المدينة', t:'تحويل القبلة', d:'تحوّلت قبلة المسلمين من بيت المقدس إلى الكعبة.', s:2, a:144},
 {h:'17 رمضان 2 هـ', hy:2, hm:9, hd:17, g:'13 مارس 624 م', sort:4, place:'المدينة', t:'غزوة بدر الكبرى', d:'أول معركة فاصلة بين المسلمين وقريش، ونصر الله فيها المسلمين وهم قلة.', s:3, a:123},
 {h:'7 شوال 3 هـ', hy:3, hm:10, hd:7, g:'625 م', sort:5, place:'المدينة', t:'غزوة أحد', d:'خالف الرماة أمر النبي ﷺ فانقلب النصر، وابتُلي المسلمون.', s:3, a:121},
 {h:'شوال 5 هـ', hy:5, hm:10, hd:0, g:'مارس 627 م', sort:6, place:'المدينة', t:'غزوة الخندق (الأحزاب)', d:'حصار الأحزاب للمدينة، وحُفر حولها خندق، فرد الله الأحزاب.', s:33, a:9},
 {h:'ذو القعدة 6 هـ', hy:6, hm:11, hd:0, g:'628 م', sort:7, place:'مكة', t:'صلح الحديبية', d:'صلح بين النبي ﷺ وقريش، وسماه الله فتحاً مبيناً.', s:48, a:1},
 {h:'رمضان 8 هـ', hy:8, hm:9, hd:0, g:'يناير 630 م', sort:8, place:'مكة', t:'فتح مكة', d:'دخل النبي ﷺ مكة فاتحاً.', s:110, a:1},
 {h:'10 شوال 8 هـ', hy:8, hm:10, hd:10, g:'يناير 630 م', sort:9, place:'مكة', t:'غزوة حنين', d:'بعد فتح مكة؛ انكشف المسلمون في أول الأمر ثم أنزل الله نصره.', s:9, a:25},
 {h:'رجب 9 هـ', hy:9, hm:7, hd:0, g:'630 م', sort:10, place:'المدينة', t:'غزوة تبوك', d:'آخر غزوة خرج فيها النبي ﷺ بنفسه، ولم يكن فيها قتال.', s:9, a:38}
];
var SURAHS=[[1, "الفاتحة", 7], [2, "البقرة", 286], [3, "آل عمران", 200], [4, "النساء", 176], [5, "المائدة", 120], [6, "الأنعام", 165], [7, "الأعراف", 206], [8, "الأنفال", 75], [9, "التوبة", 129], [10, "يونس", 109], [11, "هود", 123], [12, "يوسف", 111], [13, "الرعد", 43], [14, "ابراهيم", 52], [15, "الحجر", 99], [16, "النحل", 128], [17, "الإسراء", 111], [18, "الكهف", 110], [19, "مريم", 98], [20, "طه", 135], [21, "الأنبياء", 112], [22, "الحج", 78], [23, "المؤمنون", 118], [24, "النور", 64], [25, "الفرقان", 77], [26, "الشعراء", 227], [27, "النمل", 93], [28, "القصص", 88], [29, "العنكبوت", 69], [30, "الروم", 60], [31, "لقمان", 34], [32, "السجدة", 30], [33, "الأحزاب", 73], [34, "سبإ", 54], [35, "فاطر", 45], [36, "يس", 83], [37, "الصافات", 182], [38, "ص", 88], [39, "الزمر", 75], [40, "غافر", 85], [41, "فصلت", 54], [42, "الشورى", 53], [43, "الزخرف", 89], [44, "الدخان", 59], [45, "الجاثية", 37], [46, "الأحقاف", 35], [47, "محمد", 38], [48, "الفتح", 29], [49, "الحجرات", 18], [50, "ق", 45], [51, "الذاريات", 60], [52, "الطور", 49], [53, "النجم", 62], [54, "القمر", 55], [55, "الرحمن", 78], [56, "الواقعة", 96], [57, "الحديد", 29], [58, "المجادلة", 22], [59, "الحشر", 24], [60, "الممتحنة", 13], [61, "الصف", 14], [62, "الجمعة", 11], [63, "المنافقون", 11], [64, "التغابن", 18], [65, "الطلاق", 12], [66, "التحريم", 12], [67, "الملك", 30], [68, "القلم", 52], [69, "الحاقة", 52], [70, "المعارج", 44], [71, "نوح", 28], [72, "الجن", 28], [73, "المزمل", 20], [74, "المدثر", 56], [75, "القيامة", 40], [76, "الانسان", 31], [77, "المرسلات", 50], [78, "النبإ", 40], [79, "النازعات", 46], [80, "عبس", 42], [81, "التكوير", 29], [82, "الإنفطار", 19], [83, "المطففين", 36], [84, "الإنشقاق", 25], [85, "البروج", 22], [86, "الطارق", 17], [87, "الأعلى", 19], [88, "الغاشية", 26], [89, "الفجر", 30], [90, "البلد", 20], [91, "الشمس", 15], [92, "الليل", 21], [93, "الضحى", 11], [94, "الشرح", 8], [95, "التين", 8], [96, "العلق", 19], [97, "القدر", 5], [98, "البينة", 8], [99, "الزلزلة", 8], [100, "العاديات", 11], [101, "القارعة", 11], [102, "التكاثر", 8], [103, "العصر", 3], [104, "الهمزة", 9], [105, "الفيل", 5], [106, "قريش", 4], [107, "الماعون", 7], [108, "الكوثر", 3], [109, "الكافرون", 6], [110, "النصر", 3], [111, "المسد", 5], [112, "الإخلاص", 4], [113, "الفلق", 5], [114, "الناس", 6]];
function suraName(n){for(var i=0;i<SURAHS.length;i++){if(SURAHS[i][0]===n)return SURAHS[i][1]}return 'سورة '+n}
function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
var FILTER='all';
function render(){
 var box=document.getElementById('sr_out');
 if(!box)return;
 var list=EV.filter(function(e){return FILTER==='all'||e.place===FILTER});
 var h='';
 list.forEach(function(e){
  h+='<div style="border:1px solid #cfe3ec;border-radius:14px;padding:12px;margin:10px 0;background:#fff">'+
   '<div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap">'+
    '<div style="font-size:19px;font-weight:800;color:#0d4f5c;text-align:right;flex:1;min-width:0">'+esc(e.t)+'</div>'+
    '<span style="font-size:14px;background:#e8f6fb;color:#0d4f5c;border-radius:8px;padding:3px 8px;white-space:nowrap">'+esc(e.place)+'</span>'+
   '</div>'+
   '<div style="font-size:17px;font-weight:700;color:#0e7490;margin-top:8px;text-align:right">'+esc(e.h)+' &nbsp;—&nbsp; '+esc(e.g)+'</div>'+
   '<div style="font-size:17px;line-height:1.9;margin-top:8px;text-align:right">'+esc(e.d)+'</div>'+
   '<div class="src" style="font-size:16px;margin-top:10px;text-align:right">الآية المرتبطة: <b>سورة '+esc(suraName(e.s))+' — الآية '+e.a+'</b> — <a href="https://quran.com/'+e.s+'/'+e.a+'" target="_blank" rel="noopener" style="color:#0e7490;font-weight:700">اقرأها في المصحف</a></div>'+
   '<div class="src" style="font-size:15px;margin-top:4px;text-align:right">الربط من تفسير السعدي للآية نفسها.</div>'+
  '</div>';
 });
 box.innerHTML=h||'<div class="src" style="font-size:17px;text-align:right">مفيش أحداث في التصنيف ده.</div>';
}
function bind(){
 var chips=document.getElementById('sr_chips');
 if(chips&&!chips.getAttribute('data-done')){
  chips.setAttribute('data-done','1');
  [['all','كل الأحداث'],['مكة','مكة'],['المدينة','المدينة']].forEach(function(p){
   var b=document.createElement('button');b.type='button';b.textContent=p[1];
   b.style.cssText='font-size:16px;padding:8px 12px;border:1px solid #cfe3ec;background:#fff;color:#0d4f5c;border-radius:20px;font-weight:700;margin:0 4px 6px 0';
   b.onclick=function(){FILTER=p[0];render()};
   chips.appendChild(b);
  });
 }
 render();
}
function addEntry(){
 try{
  var sc=document.getElementById('shortcuts');
  if(sc&&!document.getElementById('sc_sr')){
   var b=document.createElement('button');b.id='sc_sr';b.type='button';b.textContent='🗓️ تقويم السيرة';
   b.onclick=function(){show('sira')};
   sc.appendChild(b);
  }
  var nav=document.getElementById('dnav');
  if(nav&&!document.getElementById('nav_sr')){
   var g=document.createElement('div');g.className='navg';g.textContent='تقويم السيرة';
   var bb=document.createElement('button');bb.id='nav_sr';bb.type='button';bb.setAttribute('data-id','sira');
   bb.textContent='🗓️ تقويم السيرة';bb.onclick=function(){show('sira')};
   nav.appendChild(g);nav.appendChild(bb);
  }
 }catch(e){}
}
if(typeof window.show==='function'){
 var _s=window.show;
 window.show=function(id,pop){var r=_s(id,pop);if(id==='sira'){try{bind()}catch(e){}}try{addEntry()}catch(e){}return r};
}
if(typeof window.buildNav==='function'){
 var _b=window.buildNav;
 window.buildNav=function(){var r=_b.apply(null,arguments);try{addEntry()}catch(e){}return r};
}
function boot(){addEntry();try{bind()}catch(e){}try{if(String(location.hash||'').replace('#','')==='sira'){window.show('sira')}}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
setTimeout(boot,700);
})();
