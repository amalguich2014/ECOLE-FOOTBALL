/* sw.js — Météo Maroc Pro (Final) */

const STATIC_CACHE = "meteo-pro-static-v2";
const RUNTIME_CACHE = "meteo-pro-runtime-v2";

// App shell (same-origin)
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./sw.js",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png"
];

// Install: cache app shell
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) =>
      cache.addAll(PRECACHE_URLS).catch(() => {
        // If icons not found, do not break install
      })
    )
  );
  self.skipWaiting();
});

// Activate: cleanup old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => ![STATIC_CACHE, RUNTIME_CACHE].includes(k))
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Fetch strategies:
// - HTML navigation: Network First (get updates), fallback to cache
// - Other assets (css/js/images/fonts/leaflet tiles/CDN): Stale While Revalidate
self.addEventListener("fetch", (event) => {
  const req = event.request;

  if (req.method !== "GET") return;

  // For navigations (page loads)
  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req));
    return;
  }

  // Everything else
  event.respondWith(staleWhileRevalidate(req));
});

async function networkFirst(request) {
  const cache = await caches.open(STATIC_CACHE);

  try {
    const fresh = await fetch(request);
    // cache only successful responses
    if (fresh && fresh.status === 200) {
      cache.put(request, fresh.clone());
    }
    return fresh;
  } catch (e) {
    // fallback cached page
    const cached = await cache.match(request);
    return cached || cache.match("./index.html");
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((resp) => {
      if (resp && resp.status === 200) {
        cache.put(request, resp.clone());
      }
      return resp;
    })
    .catch(() => null);

  return cached || (await networkPromise) || cached;
}
const API_KEY = "ضع_مفتاحك_هنا";