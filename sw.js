// Chess Game Coach service worker: caches the app so it works offline.
// VERSION is the one place the app's version lives: tools/version.mjs bumps it and the build copies it
// into the page footer. A new VERSION gives a new cache name, so phones pick up the update.
const VERSION = "chess-coach-v6";
const CACHE_VERSION = VERSION;
/* All the Parden Web Apps share one address (woodenbehere.github.io), so they share one set of caches:
   clear only this app's own old caches, never another app's (or a compendium's). */
const OWN_CACHE = k => k.startsWith('chess-coach-v');
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => OWN_CACHE(k) && k !== CACHE_VERSION).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

// Network first for the page (so updates show up), cache first for everything else.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // The Code Compendium next door (compendium/) has its own service worker: leave its requests alone.
  if (new URL(req.url).href.startsWith(new URL('compendium/', self.registration.scope).href)) return;
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then(c => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
