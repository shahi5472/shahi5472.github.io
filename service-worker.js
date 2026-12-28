const CACHE_NAME = 'flutter-app-cache-v4';
const CACHE_ASSETS = [
    '/',
    '/index.html',
    '/manifest.json',
    '/favicon.png',
    '/icons/Icon-192.png',
    '/icons/Icon-512.png',
    '/assets/assets/images/background.jpg',
    '/assets/assets/images/profile.jpeg'
];

// Install Service Worker and cache resources
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(CACHE_ASSETS);
        }).then(() => self.skipWaiting())
    );
});

// Activate Service Worker and remove old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    return self.clients.claim();
});

// Flutter reuses the same file names (main.dart.js, flutter_bootstrap.js, ...)
// in every build, so the browser's HTTP cache can keep serving an old app
// after a deploy. Everything except the precached images is revalidated with
// the server ('no-cache'), which costs a 304 when nothing changed.
const PRECACHED_STATIC = new Set(CACHE_ASSETS.filter((path) => /\.(png|jpe?g)$/.test(path)));

// Fetch: network-first for pages (so new deploys show up immediately),
// cache-first for the precached images, revalidated network for the rest.
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) return;
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request, {cache: 'no-cache'}).catch(() => caches.match('/index.html'))
        );
        return;
    }
    const path = new URL(event.request.url).pathname;
    if (PRECACHED_STATIC.has(path)) {
        event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
        return;
    }
    event.respondWith(fetch(event.request, {cache: 'no-cache'}));
});
