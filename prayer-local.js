/* v1: مواقيت الصلاة محسوبة فلكيًا داخل الموقع — طريقة الهيئة المصرية العامة للمساحة (الفجر 19.5° والعشاء 17.5°) */
(function(){
 function R(x){return x*Math.PI/180}
 function jd(y,m,d){if(m<=2){y-=1;m+=12}var a=Math.floor(y/100),b=2-a+Math.floor(a/4);
  return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+b-1524.5}
 function sun(J){var T=(J-2451545.0)/36525.0;
  var L0=(280.46646+T*(36000.76983+T*0.0003032))%360;
  var M=357.52911+T*(35999.05029-0.0001537*T);
  var e=0.016708634-T*(0.000042037+0.0000001267*T);
  var C=Math.sin(R(M))*(1.914602-T*(0.004817+0.000014*T))+Math.sin(R(2*M))*(0.019993-0.000101*T)+Math.sin(R(3*M))*0.000289;
  var tl=L0+C, om=125.04-1934.136*T;
  var lam=tl-0.00569-0.00478*Math.sin(R(om));
  var eps0=23+(26+((21.448-T*(46.815+T*(0.00059-T*0.001813))))/60)/60;
  var eps=eps0+0.00256*Math.cos(R(om));
  var decl=Math.asin(Math.sin(R(eps))*Math.sin(R(lam)))*180/Math.PI;
  var y=Math.pow(Math.tan(R(eps/2)),2);
  var eot=4*(y*Math.sin(2*R(L0))-2*e*Math.sin(R(M))+4*e*y*Math.sin(R(M))*Math.cos(2*R(L0))-0.5*y*y*Math.sin(4*R(L0))-1.25*e*e*Math.sin(2*R(M)))*180/Math.PI;
  return {decl:decl,eot:eot}}
 function ha(lat,decl,ang){var c=(Math.sin(R(ang))-Math.sin(R(lat))*Math.sin(R(decl)))/(Math.cos(R(lat))*Math.cos(R(decl)));
  if(c>1||c<-1)return null;return Math.acos(c)*180/Math.PI/15}
 function hm(h){var t=Math.round(((h%24)+24)%24*60);t=t%1440;return ('0'+Math.floor(t/60)).slice(-2)+':'+('0'+(t%60)).slice(-2)}
 function hijri(dt){try{var f=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric',weekday:'long'});
   var p={};f.formatToParts(dt).forEach(function(x){p[x.type]=x.value});
   return {weekday:{ar:p.weekday||''},day:p.day||'',month:{ar:p.month||'',en:p.month||''},year:(p.year||'').replace(/\s*هـ/,'')}}catch(e){return {weekday:{ar:''},day:'',month:{ar:'',en:''},year:''}}}
 window.prayLocal=function(lat,lng){
  var now=new Date(),y=now.getFullYear(),m=now.getMonth()+1,d=now.getDate();
  var off=-now.getTimezoneOffset()/60;
  var s=sun(jd(y,m,d)+0.5);
  var noon=12-lng/15-s.eot/60+off;
  var hs=ha(lat,s.decl,-0.833),hf=ha(lat,s.decl,-19.5),hi=ha(lat,s.decl,-17.5);
  var alt=Math.atan(1/(1+Math.tan(R(Math.abs(lat-s.decl)))))*180/Math.PI;
  var haa=ha(lat,s.decl,alt);
  if(hs===null||hf===null||hi===null||haa===null)throw new Error('polar');
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
  var tim={Fajr:hm(noon-hf),Sunrise:hm(noon-hs),Dhuhr:hm(noon),Asr:hm(noon+haa),Maghrib:hm(noon+hs),Isha:hm(noon+hi),Sunset:hm(noon+hs),Midnight:hm(noon+12)};
  return {code:200,status:'OK',data:{timings:tim,date:{readable:now.toDateString(),hijri:hijri(now)},meta:{latitude:lat,longitude:lng,timezone:tz,method:{id:5,name:'Egyptian General Authority of Survey'}}}};
 };
})();
