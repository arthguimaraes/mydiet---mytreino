const CACHE = "mydiet-v41";
const ARQ = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "agua.png", "comi.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQ))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("mydiet") && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// rede primeiro (pega a versão nova), cache se estiver offline
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/treino")) return;
  e.respondWith(fetch(e.request).then(r => { if (!r.ok) return r; const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});

self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(clients.matchAll({type:"window", includeUncontrolled:true}).then(cs => { const c = cs.find(x => x.url.includes("treino.html")) || cs[0]; return c ? c.focus() : clients.openWindow("/treino.html"); })); });
