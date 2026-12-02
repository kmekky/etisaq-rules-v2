// Etisaq service worker: network-first for everything, deletes every old cache on activate.
const C='etq-20261202h';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
 const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)));
 await self.clients.claim();
 const cs=await self.clients.matchAll({type:'window'});
 cs.forEach(c=>{try{c.navigate(c.url)}catch(err){}});
})())});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 e.respondWith((async()=>{
  try{const r=await fetch(e.request,{cache:'no-store'});
   if(r&&r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k)).catch(()=>{})}
   return r}
  catch(err){const m=await caches.match(e.request,{ignoreSearch:true});if(m)return m;throw err}
 })())});
