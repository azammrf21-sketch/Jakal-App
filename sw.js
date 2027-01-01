/* Service worker Jakal Member App: cache halaman agar cepat & bisa dibuka saat sinyal lemah */
const CACHE = "jakal-app-v21";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./favicon.png", "./jaki.png", "./soal/a1.js", "./soal/a2.js", "./soal/b1.js", "./soal/b2.js", "./soal/c1.js", "./ielts/reading1.html", "./snbt/latihan.html"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return; // Supabase & CDN tidak di-cache
  const u = new URL(req.url);
  if (u.pathname.includes("/toefl/") || req.headers.has("range")) return; // file TOEFL besar & streaming audio tidak di-cache
  e.respondWith(fetch(req).then(res => { if (res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); } return res; }).catch(() => caches.match(req).then(r => r || caches.match("./index.html"))));
});
