/* Vayu Games service worker: keeps the page available when the phone is offline. It always asks the network first,
   so a new version of the game shows up as soon as you are online. Nothing else is stored. */
const CACHE = 'vayu-games-v1';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;          // other sites (fonts, sign-in, WhatsApp) go straight to the network
  e.respondWith((async () => {
    try { const res = await fetch(r); if (res && res.ok) { const c = await caches.open(CACHE); c.put(r, res.clone()); } return res; }
    catch (err) { const hit = await caches.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' ? await caches.match('./') || await caches.match('index.html') : null); if (hit) return hit; throw err; }
  })());
});
