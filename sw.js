// Modelo do sw.js; o vite.config.js preenche a versão e a lista de arquivos.
const CACHE = 'fincalc-d0996dea2f46'
const ARQUIVOS = ["./assets/index-BgBf6pXa.js","./assets/index-rnQzka8G.css","./icone-192.png","./icone-512.png","./icone-maskable-512.png","./index.html","./manifest.webmanifest"]

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(ARQUIVOS.map((a) => new Request(a, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith('fincalc-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return
  const pedido = e.request.mode === 'navigate' ? './index.html' : e.request
  e.respondWith(
    caches.open(CACHE).then((c) => c.match(pedido, { ignoreVary: true })).then((guardado) => guardado ?? fetch(e.request)),
  )
})
