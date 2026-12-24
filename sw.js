// Hanya menyimpan bingkai aplikasi (bukan data). Data selalu diambil langsung dari Apps Script.
var CACHE = 'bank-konten-v2';
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', function(e){ e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(x){ return x !== CACHE; }).map(function(x){ return caches.delete(x); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function(e){
  if (new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function(r){
    var salin = r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, salin); }); return r;
  }).catch(function(){ return caches.match(e.request).then(function(r){ return r || caches.match('index.html'); }); }));
});
