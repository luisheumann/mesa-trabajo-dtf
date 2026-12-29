// Con internet usa siempre la versión más nueva; sin internet, la última guardada.
const N='mesa-dtf-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok){const c=a.clone();e.waitUntil(caches.open(N).then(k=>k.put(r,c)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||Response.error())))});
