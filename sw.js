// Aplicación de Herbicida: guarda el cargador y los íconos para abrir sin conexión (los datos van siempre a Google).
const CACHE = "herbicida-v2";
const SHELL = ["/herbicida/", "/herbicida/index.html", "/herbicida/manifest.webmanifest", "/herbicida/icon-192.png", "/herbicida/icon-512.png",
  "/herbicida/favicon.png", "/herbicida/apple-touch-icon.png", "https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("google.com") || url.hostname.endsWith("googleusercontent.com")) return;
  e.respondWith(fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return res; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === "navigate" ? caches.match("/herbicida/index.html") : Response.error()))));
});
