const CACHE = "farmlink-v7";
const FILES = ["./", "customer.html", "farmer.html", "index.html", "products.html", "shopkeeper.html", "manifest.json", "logo.png", "developer.jpg", "tomato.jpg", "potato.jpg", "cabbage.jpg"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
// Network first, so updates show; cache when offline
self.addEventListener("fetch", e => {
    if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
    e.respondWith(fetch(e.request).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
