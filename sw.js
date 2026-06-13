// sw.js — Service Worker with precache strategy
const CACHE_NAME = 'nde-v1';

const PRECACHE_URLS = [
    './',
    './index.html',
    './manifest.json',
    './css/variables.css',
    './css/reset.css',
    './css/layout.css',
    './css/components.css',
    './js/app.js',
    './js/data/db.js',
    './js/data/event-store.js',
    './js/data/event-validator.js',
    './js/data/csv-parser.js',
    './js/data/seed.js',
    './js/ui/router.js',
    './js/ui/views/event-list.js',
    './js/ui/views/event-detail.js',
    './js/ui/views/event-form.js',
    './js/ui/views/settings.js',
    './js/ui/components/event-card.js',
    './js/ui/components/filter-panel.js',
    './js/ui/components/modal.js',
    './js/ui/components/toast.js',
    './js/lib/dexie.min.mjs',
    './data/eventos.csv',
    './assets/fonts/inter-regular.woff2',
    './assets/fonts/inter-semibold.woff2',
    './assets/fonts/inter-bold.woff2',
    './assets/fonts/pirata-one-regular.ttf',
    './assets/icons/icon-192.svg',
    './assets/icons/icon-512.svg'
];

// Install: precache all static assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(PRECACHE_URLS))
            .then(() => self.skipWaiting())
    );
});

// Activate: clean old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

// Fetch: cache-first strategy
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then(cached => cached || fetch(event.request))
    );
});
