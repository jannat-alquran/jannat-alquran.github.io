/* جنة القرءان — service worker إيقاف نهائي (kill switch)
   الموقع انتقل إلى https://samisaleh875-ai.github.io/
   هذا الملف: يمسح كاش الموقع فقط، ويلغي تسجيل نفسه، ويحوّل النوافذ المفتوحة للعنوان الجديد.
   لا يمس أي بيانات مستخدم (لا localStorage ولا IndexedDB ولا أي تخزين شخصي). */
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      var cs = await self.clients.matchAll({ type: 'window' });
      cs.forEach(function (c) {
        try { c.navigate('https://samisaleh875-ai.github.io/'); } catch (err) {}
      });
    } catch (err) {}
  })());
});
