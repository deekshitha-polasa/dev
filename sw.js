// Offline helper (service worker): saves the app's files on the device the first
// time it opens, so the app works afterwards without internet.
// When you change any app file, bump the version so phones pick up the new copy.
const CACHE = "todo-app-v2";
const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  // Remove copies saved by older versions.
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  // Use the saved copy if there is one; otherwise fetch from the internet.
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true })
      .then(saved => saved || fetch(event.request))
  );
});
