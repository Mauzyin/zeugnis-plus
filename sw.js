const CACHE="zeugnis-plus-v8";
const FILES=["./","./index.html","./style.css","./app.js","./manifest.json","./icon-192.svg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("zeugnis-plus-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==self.location.origin)return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(r=>{if(r.ok&&FILES.some(f=>new URL(f,self.location.href).pathname===u.pathname)){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}))) });
