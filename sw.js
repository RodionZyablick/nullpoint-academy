const revision='27fa4e8266f24d', files=["THIRD_PARTY_NOTICES.txt", "assets/Desktop-CSfCjrsK.js", "assets/Desktop-Cn3eIC1u.css", "assets/Project-CdPJUk4F.js", "assets/academy-DERYutsq.css", "assets/academy-next.js", "assets/classic-BQ3ncY-m.css", "assets/classic-BpXH9YnL.js", "assets/curriculum-Ck0OGzuJ.js", "assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2", "assets/jetbrains-mono-cyrillic-400-normal-ugxPyKxw.woff", "assets/jetbrains-mono-latin-400-normal-6-qcROiO.woff", "assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2", "assets/labs-DLzcWs1b.js", "assets/manrope-cyrillic-ext-wght-normal-CjXd_BBD.woff2", "assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2", "assets/manrope-greek-wght-normal-DYTlBpHj.woff2", "assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2", "assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2", "assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2", "assets/preload-helper-CvOTXBP5.js", "assets/preload-helper-DWofwVny.css", "assets/react-DQoMacgq.js", "assets/review-p-cIFAlC.js", "assets/rolldown-runtime-Dl_DZoUm.js", "assets/send-BnVWQPue.js", "assets/sql-wasm-browser-Bu87Kycj.wasm", "assets/sql.worker-K5MdrMK_.js", "books.js", "challenges.js", "classic.html", "cloud.js", "editions.js", "engines/micropython.mjs", "engines/micropython.wasm", "engines/python.LICENSE.txt", "engines/sql-wasm.js", "engines/sql-wasm.wasm", "engines/sql.LICENSE.txt", "finish.css", "icon192.png", "icon512.png", "incident.js", "index.html", "manifest.webmanifest", "mark.svg", "mobile.js", "notebook.js", "practice.js", "reader.css", "reader.js", "run-code.js", "settings.js", "studio.css", "studio.js", "topics.js", "touch.css", "workshops.js"];
const base = new URL(self.registration.scope)
const prefix = 'nullpoint:' + base.pathname + ':'
const version = prefix + revision
const index = new URL('index.html', base).href

self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(version)
      .then((c) => c.addAll(files.map((file) => new Request(new URL(file, base), { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  ),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const k of await caches.keys()) {
        const legacy = base.pathname === '/' && /^np-[a-f0-9]{14}$/.test(k)
        if (legacy || (k.startsWith(prefix) && k !== version)) await caches.delete(k)
      }
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return
  if(url.pathname.startsWith('/__/'))return
  if (url.pathname.startsWith('/api/')) {
    e.respondWith(
      fetch(e.request).catch(
        () => new Response('null', { headers: { 'X-NP-Unavailable': '1', 'Cache-Control': 'no-store' } }),
      ),
    )
    return
  }
  if (e.request.method !== 'GET') return
  if(url.pathname.startsWith(new URL('library/',base).pathname)&&!url.pathname.endsWith('/index.json')){
    e.respondWith(caches.open('np-books-v4').then(async store=>(await store.match(e.request))||fetch(e.request)))
    return
  }
  const key = url.pathname === base.pathname ? index : e.request
  e.respondWith(
    caches.open(version).then(async (cache) =>
      (await cache.match(key, { ignoreSearch: true })) || fetch(e.request),
    ),
  )
})
