// Garde tous les jeux dans l'appareil : ensuite, internet n'est plus nécessaire.
const CACHE = 'mes-jeux-6fd236a78f';
const FICHIERS = ["./","./manifest.webmanifest","./lilita-one.woff2","./img/icone-180.png","./img/icone-512.png","./fusee/","./img/fusee.jpg","./memory/","./img/memory.jpg","./labyrinthe/","./img/labyrinthe.jpg","./ballons/","./img/ballons.jpg","./orchestre/","./img/orchestre.jpg","./coloriage/","./img/coloriage.jpg","./cherche/","./img/cherche.jpg","./pendu/","./img/pendu.jpg","./syllabes/","./img/syllabes.jpg"];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mes-jeux-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
