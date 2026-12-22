// Offline-Unterstützung: Die App startet auch im Laden ohne Empfang.
// Seite: zuerst Netz (max. 2,5 s), sonst Zwischenspeicher. Übrige Dateien: Zwischenspeicher, im Hintergrund aktualisiert.
const CACHE = 'einkaufszettel-v3';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
const OPTIONAL = ['./fb/firebase-app.js', './fb/firebase-auth.js', './fb/firebase-firestore.js'];
// Nur eigene alte Zwischenspeicher löschen: Auf derselben Adresse laufen weitere Apps (z. B. Wildvorrat).
const OWN = /^(einkaufszettel|wachtelstall|jagdaufwand)-/;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => Promise.all(OPTIONAL.map(f => c.add(f).catch(() => {}))))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE && OWN.test(x)).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const font = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  // Firebase-Datenverbindungen und alles Fremde nie zwischenspeichern
  if (u.origin !== location.origin && !font) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(e.request);
    const net = fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()).catch(() => {});
      return r;
    });
    if (!hit) return net;
    net.catch(() => {});
    if (e.request.mode !== 'navigate') return hit;
    return Promise.race([net.catch(() => hit), new Promise(ok => setTimeout(() => ok(hit), 2500))]);
  })());
});
