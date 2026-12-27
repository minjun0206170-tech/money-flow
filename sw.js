// 화면 파일을 폰에 담아 두어 인터넷 없이도 열리게 한다. 내역은 다루지 않는다.
const CACHE = 'money-flow-9ab294b9ad98';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './manifest.webmanifest', './icon-180.png', './icon-512.png'].map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('money-flow-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(c => (e.request.mode === 'navigate' ? c.match('./') : c.match(e.request))).then(r => r || fetch(e.request)));
});
