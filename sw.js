// Bump CACHE_NAME whenever any file below changes, so installed iPads pick up the new version.
const CACHE_NAME = 'unr-v4';
const ASSETS = [
  './', './index.html', './app.js', './manifest.json', './icon-192.png', './icon-512.png',
  './vendor/react.production.min.js',
  './vendor/react-dom.production.min.js',
  './vendor/xlsx.full.min.js'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  // Only this app's own files are cached; anything else (e.g. Microsoft sign-in later) goes straight to the network.
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(e.request).then(cached => {
    if (cached) return cached;
    return fetch(e.request).then(response => {
      if (response && response.status === 200) { const clone = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone)); }
      return response;
    }).catch(() => cached);
  }));
});
