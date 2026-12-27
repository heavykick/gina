// Erst Netz, sonst Cache: Updates kommen sofort an, offline läuft die letzte Version.
const CACHE = 'gina-brew';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await fetch(e.request, {cache: 'no-cache', signal: AbortSignal.timeout(4000)});
      if (r.ok) await cache.put(e.request, r.clone());
      return r;
    } catch {
      return (await cache.match(e.request, {ignoreSearch: true})) || (await cache.match('./')) || Response.error();
    }
  })());
});
