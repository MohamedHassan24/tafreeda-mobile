// Lets the page open with no internet once it has been opened once (network first, then the saved copy).
// It only caches the page's own files; the shop's data never leaves the phone's storage.
const CACHE = 'tafreeda-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    try {
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch {
      const m = await c.match(e.request);
      if (m) return m;
      throw new Error('offline');
    }
  }));
});
