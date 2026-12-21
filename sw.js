// AdminPrep service worker: offline support for the installed app (PWA).
// Strategy: network first, cache as fallback. Online, you always get the latest
// version; offline, the last cached copy is served. Bump CACHE when the file list changes.

const CACHE = 'adminprep-v4';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/css/styles.css',
  './assets/js/app.js',
  './assets/js/i18n.js',
  './assets/js/coach-grounding.js',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './data/app-data.js',
  './data/hard-mock-data.js',
  './data/hard-mock-10-12.js',
  './data/hard-mock-13-15.js',
  './data/tool-drill-data.js',
  './data/coach-facts.js',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', event => {
  // Only the app's own files. Sync calls to GitHub (with the token) are never cached.
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true })),
  );
});
