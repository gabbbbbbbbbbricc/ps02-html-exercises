// Service worker for exercise 15 (PWA): cache-first for the app shell.
const CACHE = "ps02-pwa-v1";
const APP_SHELL = [
  "./15-pwa.html",
  "./manifest.webmanifest",
  "../css/style.css",
  "../assets/img/icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request).catch(() =>
          event.request.mode === "navigate" ? caches.match("./15-pwa.html") : Response.error()
        )
    )
  );
});
