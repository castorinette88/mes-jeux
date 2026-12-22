// Garde tous les jeux dans l'appareil : ensuite, internet n'est plus nécessaire.
const CACHE = 'mes-jeux-544e8aee9d';
const FICHIERS = ["./","./cheval/","./fusee/","./memory/","./manifest.webmanifest","./lilita-one.woff2","./img/cheval.jpg","./img/fusee.jpg","./img/memory.jpg","./img/icone-180.png","./img/icone-512.png"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mes-jeux-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
