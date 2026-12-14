// Service worker Akademii: działanie offline i przy słabym internecie.
// - Przy instalacji od razu zapisuje całą aplikację (index.html + pliki z assets/ + grafiki Wafla),
//   więc już po PIERWSZEJ wizycie Akademia działa bez internetu.
// - Strona: najpierw sieć (świeża wersja), bez sieci – kopia z pamięci.
// - Pozostałe pliki: najpierw pamięć, potem sieć (i zapis do pamięci).
const CACHE = 'akademia-v8'
const WAFEL = ['happy', 'cheer', 'sad', 'think', 'wave', 'sleep', 'wait'].map((m) => `./wafel/${m}.webp`)
const STALE = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', ...WAFEL]

async function precache() {
  const c = await caches.open(CACHE)
  await c.addAll(STALE.map((u) => new Request(u, { cache: 'reload' })))
  // pliki JS i CSS z hashami w nazwie odczytujemy z index.html
  const html = await (await fetch('./index.html', { cache: 'reload' })).text()
  const assets = [...html.matchAll(/(?:src|href)="(\.?\/?assets\/[^"]+)"/g)].map((m) => (m[1].startsWith('.') ? m[1] : `./${m[1].replace(/^\//, '')}`))
  await c.addAll(assets)
}

self.addEventListener('install', (e) => {
  e.waitUntil(precache().catch(() => {}))
  self.skipWaiting()
})
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))))
  self.clients.claim()
})
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  // zapytania do serwera (postęp, rabat) nie idą do pamięci podręcznej
  if (req.url.includes('/wp-json/') || req.url.includes('rest_route=')) return
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put('./index.html', copy)); return r })
      .catch(() => caches.match('./index.html')))
    return
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) }
    return r
  })))
})
