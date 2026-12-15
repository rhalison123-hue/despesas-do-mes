// Guarda os arquivos do app para funcionar sem internet.
// Ao mudar a lista de arquivos, aumente a versão abaixo.
const PREFIXO = 'despesas-mes-', CACHE = PREFIXO + 'v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

// Apaga só versões antigas deste app: outros apps no mesmo endereço têm os próprios arquivos.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIXO) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Rede primeiro (pega a versão mais nova); sem internet, usa a cópia guardada.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copia = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copia)));
      }
      return res;
    }).catch(async () => {
      const c = await caches.open(CACHE);
      return await c.match(e.request, { ignoreSearch: true })
        || (e.request.mode === 'navigate' ? await c.match('./index.html') : null)
        || Response.error();
    })
  );
});
