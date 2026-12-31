// Faz o app abrir sem internet. Online, sempre confere com o servidor antes de usar a cópia guardada.
const CACHE = "nao-gosto-8";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())
));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("nao-gosto-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  const url = e.request.url;
  if (e.request.method !== "GET" || !url.startsWith(self.registration.scope) || url.includes("versao.json")) return;
  e.respondWith(
    fetch(url, { cache: "no-cache" }).then(r => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(url.split("?")[0], copy))); }
      return r;
    }).catch(() => caches.open(CACHE).then(c => c.match(url, { ignoreSearch: true })).then(r => r || Response.error()))
  );
});
