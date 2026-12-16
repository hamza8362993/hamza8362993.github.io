self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.includes('hamza8362993.github.io')).map((k) => caches.delete(k)));
    await self.registration.unregister();
  })());
});
