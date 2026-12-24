/* Copa Nexos service worker: juego siempre fresco si hay red, funciona sin red, audios en caché */
const V = 'cup-v1.8.0';
const SHELL = ['onlinecup.html', 'cup-manifest.json', 'cup-icon-192.png', 'cup-icon-512.png', 'cup-icon-180.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cup-') && k !== V && k !== 'cup-audio').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  const p = u.pathname;
  if (p.endsWith('/onlinecup.html')) {
    // red primero: siempre la última versión; sin red, la guardada
    e.respondWith(fetch(r, { cache: 'no-store' }).then(res => {
      if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put('onlinecup.html', cp)); }
      return res;
    }).catch(() => caches.match('onlinecup.html')));
    return;
  }
  if (p.includes('/cup-audio/') && !r.headers.has('range')) {
    e.respondWith(caches.open('cup-audio').then(c => c.match(r).then(hit => hit || fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }))));
    return;
  }
  if (p.endsWith('/cup-version.json')) return; // siempre a la red
  if (/\/cup-(icon|manifest)/.test(p)) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
  }
});
