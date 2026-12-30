// Only the offline page is cached. Fares, bookings and data always come from the network.
const CACHE = 'st-offline-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.add('/offline.html')));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => caches.match('/offline.html')));
});

// यात्रा रिमाइंडर
const PUSH = 'https://smarttravels-push.mds-aktar019.workers.dev';
self.addEventListener('push', e => e.waitUntil((async () => {
  let body = 'Open the app to see your upcoming journey.';
  try {
    const s = await self.registration.pushManager.getSubscription();
    const r = await fetch(PUSH + '/msg', { method: 'POST', body: JSON.stringify({ endpoint: s.endpoint }) });
    body = (await r.json()).body || body;
  } catch (_) {}
  await self.registration.showNotification('SMART TRAVELS™', { body, icon: '/icon-192.png', tag: 'journey' });
})()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('/app.html'));
});
