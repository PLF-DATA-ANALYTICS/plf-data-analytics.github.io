/* PLF APP DDA - service worker: app shell en caché; datos cifrados red primero con respaldo offline */
var V = 'plf-app-v1';
var SHELL = ['./', './index.html', './icon-192.png', './icon-512.png', './icon-180.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // Red primero (siempre lo más nuevo); si no hay señal, lo último guardado.
  e.respondWith(fetch(r).then(function (res) {
    if (res.ok) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r.url.split('?')[0], cp); }); }
    return res;
  }).catch(function () {
    return caches.match(r.url.split('?')[0]).then(function (m) { return m || caches.match('./index.html'); });
  }));
});
