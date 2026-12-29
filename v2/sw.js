// Con internet usa siempre la versión más nueva; sin internet, la última guardada.
const N='mesa-dtf-v2',F=['./','index.html','manifest.webmanifest','fuentes/anton.woff2','fuentes/bebas.woff2','fuentes/graduate.woff2','fuentes/oswald.woff2','fuentes/stencil.woff2','fuentes/blackops.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(a=>{if(a.ok){const c=a.clone();e.waitUntil(caches.open(N).then(k=>k.put(r,c)))}return a}).catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||Response.error())))});
