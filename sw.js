// Service worker mínimo: permite instalar la app y abrirla aunque no haya red.
// Los ficheros propios se piden primero a la red (así siempre ves la última versión) y, si falla, se usa la copia guardada.
const C="acx-v5";
self.addEventListener("install",e=>{self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!="GET"||u.origin!=location.origin)return;
  e.respondWith(fetch(r.url,{cache:"no-store",credentials:"same-origin"}).then(x=>{const c=x.clone();caches.open(C).then(k=>k.put(r,c));return x}).catch(()=>caches.match(r).then(m=>m||caches.match("./"))));
});
