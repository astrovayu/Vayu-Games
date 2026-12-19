/* Vayu Games service worker: keeps the page available when the phone is offline. It always asks the network first,
   so a new version of the game shows up as soon as you are online. Nothing else is stored. */
const CACHE = 'vayu-games-v2';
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

/* Reminder notifications (Firebase Cloud Messaging). Only used after a player turns reminders on in Settings. */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { try { d = { notification: { body: e.data.text() } }; } catch (y) {} }
  const n = d.notification || {}, x = d.data || {};
  const title = String(n.title || x.title || 'Vayu Games').slice(0, 80), body = String(n.body || x.body || '').slice(0, 200);
  const link = (d.fcmOptions && d.fcmOptions.link) || x.link || n.click_action || './';
  e.waitUntil(self.registration.showNotification(title, { body, icon: 'icon-192.png', badge: 'icon-192.png', tag: String(x.tag || 'vayu'), data: { link } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  let url = self.registration.scope;
  try { const u = new URL((e.notification.data && e.notification.data.link) || './', self.registration.scope); if (u.origin === location.origin) url = u.href; } catch (x) {}
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
