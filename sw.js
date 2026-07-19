const CACHE_NAME = 'lazy-notifier-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './src/data.js',
  './src/date.js',
  './src/eventOptimization.js',
  './src/schedule.js',
  './index.js',
  './icon.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
