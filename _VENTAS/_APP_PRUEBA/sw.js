const C='plf-app-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const q=e.request; if(q.method!=='GET'||/\.mp4/i.test(q.url)||q.headers.has('range'))return;
  const k=q.url.split('?')[0];
  e.respondWith(fetch(q).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(k,cp))}return r}).catch(()=>caches.match(k)));
});
