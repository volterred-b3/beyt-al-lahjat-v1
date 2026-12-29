// Beyt Al-Lahjat service worker: makes the app installable, keeps it opening when the signal is weak, and shows notifications.
const CACHE = 'beyt-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Newest version first; the saved copy is only used when there is no connection. The server (/api) is never cached.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api')) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res && res.ok) { const c = await caches.open(CACHE); c.put(req, res.clone()); }
      return res;
    } catch (err) {
      const hit = await caches.match(req);
      if (hit) return hit;
      if (req.mode === 'navigate') { const home = await caches.match('/'); if (home) return home; }
      throw err;
    }
  })());
});

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: 'Beyt Al-Lahjat', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Beyt Al-Lahjat', {
    body: d.body || '',
    icon: '/logo192.png',
    badge: '/logo192.png',
    tag: d.tag || 'beyt',
    data: { url: d.url || '/' }
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || '/';
  let kind = '';
  try { kind = new URL(target, self.location.origin).searchParams.get('n') || ''; } catch (err) { /* ignore */ }
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if ('focus' in c) {
        if (kind) { try { c.postMessage({ type: 'notif', kind }); } catch (err) { /* ignore */ } }
        return c.focus();
      }
    }
    return self.clients.openWindow(target);
  })());
});
