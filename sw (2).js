const C='my-calendar-v2';
const F=['./','./index.html','./manifest.json','./my-icon-192.png','./my-icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
