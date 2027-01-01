// Ocean Math Games offline (Daddy 12/31: Josephine plays on the plane to Vietnam). Opened once with internet, then everything works in Airplane Mode.
// Shown from this device right away; newer files are fetched quietly and used the next time. Raise V when files change together.
const V = 'ocean-games-1';
const R = ['coral', 'coral2', 'mush', 'scallop', 'shells', 'snail', 'star', 'star2', 'diamond_clear'].map((n) => '../rewards/' + n + '.webp');
const FILES = ['./', './boat.html', './voice.js?v=2', './voice_vi.json?v=1', './voice_vi.mp3?v=1', './voice_en.json?v=1', './voice_en.mp3?v=1', './kid_yeah.mp3?v=1', './kid_job.mp3?v=1', './kid_oops.mp3?v=1', './gem.webp', './rua.webp', './manifest.webmanifest', '../favicon.ico', '../apple-touch-icon.png', '../icon-192.png'].concat(R);
self.addEventListener('install', (e) => { e.waitUntil(caches.open(V).then((c) => Promise.all(FILES.map((f) => fetch(new Request(f, { cache: 'reload' })).then((r) => { if (!r.ok) throw new Error(f); return c.put(f, r); })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('ocean-games-') && x !== V).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const page = e.request.mode === 'navigate', key = page ? u.origin + u.pathname.replace(/index\.html$/, '') : e.request;      // ?han and #game open the same saved page
  e.respondWith(caches.open(V).then((c) => c.match(key).then((hit) => {
    const net = fetch(page ? key : e.request, page ? { cache: 'no-cache' } : undefined).then((r) => { if (r.ok && r.status === 200 && (hit || page)) c.put(key, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => 0)); return hit; }
    return net;
  })));
});
