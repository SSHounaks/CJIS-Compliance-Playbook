/*
 * Offline support.
 *
 * This gets read in restricted facilities, on planes and on networks that do
 * not reach le.fbi.gov, so the site and the source PDF are both cached.
 *
 * Strategy is stale-while-revalidate for same-origin GETs: serve the cached
 * copy immediately, refresh it in the background. A compliance reference that
 * silently serves a stale build is a real hazard, so the cache name carries a
 * version and old caches are deleted on activate.
 */

const VERSION = 'cjis-v1';
const CACHE = `${VERSION}`;

// Everything else is cached on first visit. These are worth having up front.
const PRECACHE = ['', 'index.html'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(PRECACHE.map((p) => new URL(p, self.registration.scope).href)))
      .catch(() => undefined)
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(request, { ignoreSearch: true });

      const network = fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            cache.put(request, response.clone()).catch(() => undefined);
          }
          return response;
        })
        .catch(() => null);

      if (cached) {
        // Refresh in the background; do not make the reader wait for it.
        event.waitUntil(network);
        return cached;
      }

      const fresh = await network;
      if (fresh) return fresh;

      // Offline and never cached. Fall back to the shell for a navigation so
      // the reader gets the site rather than a browser error page.
      if (request.mode === 'navigate') {
        const shell = await cache.match(new URL('', self.registration.scope).href);
        if (shell) return shell;
      }
      return new Response('Offline and this page has not been cached yet.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain' },
      });
    }),
  );
});
