const CACHE_NAME='fh-lite-v101635-match-top-tutorial';
const ASSETS=['./','./index.html','./sw.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(res=>res||fetch(e.request).then(net=>{const clone=net.clone();caches.open(CACHE_NAME).then(c=>c.put(e.request,clone)).catch(()=>{});return net;}).catch(()=>caches.match('./index.html'))));});
