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
