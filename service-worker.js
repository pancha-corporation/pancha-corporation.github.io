const CACHE_NAME = 'pancha-offline-v8';
const ASSETS = ['error/index.html', 'siteicon.webp', 'avatar2.webp'];
const NAV_TIMEOUT_MS = 4000;

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return Promise.all(
                ASSETS.map(url =>
                    cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
                )
            );
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
            );
        }).then(() => self.clients.claim())
    );
});

function fetchWithTimeout(req, ms) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    return fetch(req, { signal: controller.signal }).then(
        r => { clearTimeout(timer); return r; },
        e => { clearTimeout(timer); throw e; }
    );
}

function offlineFallback() {
    return caches.match('error/index.html').then(r => {
        return r || new Response('Offline', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
    });
}

self.addEventListener('fetch', (event) => {
    const req = event.request;
    const url = new URL(req.url);

    if (req.method !== 'GET') return;

    if (req.mode === 'navigate' && url.pathname === '/robots.txt') {
        event.respondWith(Response.redirect('/', 302));
        return;
    }

    if (req.mode === 'navigate') {
        event.respondWith(
            fetchWithTimeout(req, NAV_TIMEOUT_MS).catch(offlineFallback)
        );
        return;
    }

    event.respondWith(
        caches.match(req).then(cached => cached || fetch(req))
    );
});