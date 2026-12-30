// Ouverture rapide : on affiche la copie gardée, puis on la met à jour en arrière-plan.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url);
  var lib = /(^|\.)(cdnjs\.cloudflare\.com|unpkg\.com|www\.gstatic\.com)$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== location.origin && !lib) || u.pathname.endsWith('.apk')) return;
  e.respondWith(caches.open('tv3').then(function(c){
    return c.match(e.request).then(function(old){
      if (old && lib) return old;
      var net = fetch(e.request, lib ? {} : {cache:'no-cache'}).then(function(r){
        if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
        return r;
      });
      if (!old) return net;
      e.waitUntil(net.catch(function(){}));
      return old;
    });
  }));
});
