// Guarda la app en el teléfono para que abra sin internet.
const CACHE='mi-hucha-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','icono.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Primero internet (para recibir cambios); si no hay, la copia guardada.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copia=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copia))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
});
