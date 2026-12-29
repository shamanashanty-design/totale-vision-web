self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.endsWith('.apk')) return;
  e.respondWith(fetch(e.request,{cache:'no-store'}).then(function(r){
    var copy = r.clone(); caches.open('tv2').then(function(c){ c.put(e.request, copy); }); return r;
  }).catch(function(){ return caches.match(e.request); }));
});
