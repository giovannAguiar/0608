const CACHE_NAME = 'pwa-task-list-v1';
const urlsToCache = [
    '0608/',
    '0608/index.html',
    '0608/style.css',
    '0608/manifest.json',
    '0608/icons/icon-192x192.png',
    '0608/icons/icon-512x512.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                return response || fetch(event.request);
            })
    );
});
