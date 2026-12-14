// 말씀 잠금화면 PWA service worker (generated at build time by scripts/make-sw.mjs)
const CACHE = "malsseum-lock-da149e3c7dbc";
const PRECACHE = [
  "./",
  "./assets/index-DHICBFv6.js",
  "./assets/index-NuwCjkOm.css",
  "./assets/malsseum-serif-Bk_3JJg3.woff2",
  "./assets/web-0OuyOSqR.js",
  "./assets/web-BLlN8mxR.js",
  "./assets/web-D3QgkHdG.js",
  "./assets/web-D8PEfkZb.js",
  "./assets/web-DlBVFNPh.js",
  "./bg/disciples-thumb.jpg",
  "./bg/disciples.jpg",
  "./bg/jesus-thumb.jpg",
  "./bg/jesus.jpg",
  "./bg/jesus2-thumb.jpg",
  "./bg/jesus2.jpg",
  "./bg/john-thumb.jpg",
  "./bg/john.jpg",
  "./bg/mary-thumb.jpg",
  "./bg/mary.jpg",
  "./bg/mary2-thumb.jpg",
  "./bg/mary2.jpg",
  "./bg/peter-thumb.jpg",
  "./bg/peter.jpg",
  "./bg/peter2-thumb.jpg",
  "./bg/peter2.jpg",
  "./favicon.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512-maskable.png",
  "./icons/icon-512.png",
  "./index.html",
  "./manifest.webmanifest",
  "./verses.json"
];
const BASE = new URL("./", self.location.href).pathname;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE.map((p) => new Request(p, { cache: "reload" })))).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("malsseum-lock-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  // Page navigations: network first (to pick up updates), cached app shell when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(BASE, copy));
          }
          return res;
        })
        .catch(() => caches.match(BASE).then((hit) => hit || caches.match(BASE + "index.html"))),
    );
    return;
  }

  // Everything else (JS, CSS, fonts, Bible text, icons): cache first, then network.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    }),
  );
});
