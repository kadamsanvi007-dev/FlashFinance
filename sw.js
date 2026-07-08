// JA Finance Park — service worker for offline support
const CACHE = 'jafp-v2';
const ASSETS = [
  './',
  './index.html',
  './cards.csv',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k!==CACHE; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(function(cached){
      if(cached) return cached;
      return fetch(e.request).then(function(resp){
        // cache same-origin successful responses for next time
        try{
          var url = new URL(e.request.url);
          if(url.origin === self.location.origin && resp && resp.status===200){
            var clone = resp.clone();
            caches.open(CACHE).then(function(c){ c.put(e.request, clone); });
          }
        }catch(err){}
        return resp;
      }).catch(function(){ return caches.match('./index.html'); });
    })
  );
});
