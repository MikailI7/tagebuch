const C='tb-v4',F=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x!==C);await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
// Versionen 1 bis 3 können sich nicht selbst neu laden, deshalb einmalig von hier aus
if(old.some(x=>/^tb-v[123]$/.test(x)))(await self.clients.matchAll({type:'window'})).forEach(c=>c.navigate(c.url).catch(()=>{}))})())});
// Nur eigene Dateien, immer frisch vom Server; ohne Netz aus dem Speicher. KI-Anfragen laufen direkt
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request)))});
