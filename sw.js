const V='jannat-v385',CORE=['./','index.html','adhkar.html','adhkar.js','manifest.webmanifest','icon.svg','share.js','nav.js','i18n.js','sami-a11y.js','app_vayah.js','tasmi3.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf(V)!==0&&x.indexOf('jq-audio')!==0).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/\.mp3$/i.test(u.pathname)){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return}
 if(/\.pdf$/i.test(u.pathname)){return}
 if(/stream|radio/i.test(u.pathname+u.hostname))return;
 if(u.origin===location.origin){
  if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));return}
  e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
 if(/alquran\.cloud|jsdelivr|aladhan|open-meteo|mp3quran|quranenc|github/.test(u.hostname)){e.respondWith(caches.open(V+'-api').then(c=>c.match(r).then(m=>{const n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>m);return m||n})))}});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){c.navigate&&c.navigate('./#adhkar').catch(()=>{});return c.focus()}}return self.clients.openWindow('./#adhkar')}))});
