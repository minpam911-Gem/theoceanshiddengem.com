// Gem works without internet too. The newest files are used whenever there is a connection.
const CACHE = 'silentworld-3', FILES = ['./', './gem_sw.js?v=2', './gem_v2.webp?v=1', './qr.webp', '../gem_house_back_pearl.webp', '../gem_house_front_pearl.webp', '../gem_house_lid.webp', '../rewards/coral.webp', '../rewards/coral2.webp'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('silentworld-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((s) => s.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
