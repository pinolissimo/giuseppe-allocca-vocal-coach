/* SW v5 audit: network-first navigazioni (mai contenuti congelati),
   stale-while-revalidate asset, solo risposte OK same-origin in cache.
   CORE senza PNG: le icone PNG non sono nel repo (connettore testuale)
   e un 404 in addAll faceva fallire l'intera installazione. */
const CACHE="vocal-coach-v5-audit";
const CORE=[".","index.html","css/style.css","js/app.js","manifest.webmanifest","assets/hero-pino-960.svg","assets/icon-192.svg","assets/icon-512.svg","assets/check-vocale.txt"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||new URL(req.url).origin!==location.origin)return;
  if(req.mode==="navigate"){
    e.respondWith(fetch(req).then(res=>{const c=res.clone();caches.open(CACHE).then(k=>k.put("index.html",c));return res;})
      .catch(()=>caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit=>{
    const net=fetch(req).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(k=>k.put(req,c));}return res;}).catch(()=>hit);
    return hit||net;
  }));
});
