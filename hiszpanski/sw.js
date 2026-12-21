// Podbij numer przy każdej zmianie plików apki. Ten sam numer wpisz w WERSJA_APKI w index.html.
const CACHE = 'hiszpanski-a1-v7';
const PLIKI = ['./', './index.html', './baza.js', './baza_a1.js', './tlumacz_kroki.js', './tlumacz_extra.js', './lektor.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PLIKI.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Najpierw sieć (świeża wersja), bez sieci kopia z pamięci
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // nagrania lektora idą prosto z sieci: Safari pobiera audio kawałkami (Range), cache by je psuł
  if (url.pathname.includes('/lektor/')) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => {
        const kopia = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, kopia));
        return r;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
