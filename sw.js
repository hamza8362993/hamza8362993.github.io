self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  await self.registration.unregister();
  const ks=await caches.keys(); await Promise.all(ks.map(k=>caches.delete(k)));
})());});
