// Service worker minimal : l'app s'ouvre même sans réseau (hors détecteurs caméra).
// Change CACHE à chaque mise en ligne pour forcer la mise à jour.
const CACHE = 'debout-v1.0.1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icone.svg', 'favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting() });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener('fetch', e => {
  if (new URL(e.request.url).origin !== location.origin) return;   // CDN et modèles : réseau direct
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
