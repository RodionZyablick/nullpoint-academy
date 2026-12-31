const revision='7512c8f0f67642', files=["THIRD_PARTY_NOTICES.txt","assets/Desktop-Cn3eIC1u.css","assets/Desktop-DLm2N_0t.js","assets/Project-9VfxNiR2.js","assets/academy-C0ALkmeJ.css","assets/academy-XKrxJBId.js","assets/classic-BQ3ncY-m.css","assets/classic-D3OYkpgE.js","assets/cloud-D8UFDTbj.js","assets/curriculum-Ck0OGzuJ.js","assets/jetbrains-mono-cyrillic-400-normal-BEIGL1Tu.woff2","assets/jetbrains-mono-cyrillic-400-normal-ugxPyKxw.woff","assets/jetbrains-mono-latin-400-normal-6-qcROiO.woff","assets/jetbrains-mono-latin-400-normal-V6pRDFza.woff2","assets/labs-C5-Q8zav.js","assets/manrope-cyrillic-ext-wght-normal-CjXd_BBD.woff2","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-greek-wght-normal-DYTlBpHj.woff2","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","assets/preload-helper-GFqKstQa.js","assets/preload-helper-VZp2CZpE.css","assets/react-DQoMacgq.js","assets/review-p-cIFAlC.js","assets/rolldown-runtime-Dl_DZoUm.js","assets/send-BE0n7sbf.js","assets/settings-DUW59GzO.js","assets/sql-wasm-browser-Bu87Kycj.wasm","assets/sql.worker-K5MdrMK_.js","classic.html","engines/micropython.mjs","engines/micropython.wasm","engines/python.LICENSE.txt","engines/sql-wasm.js","engines/sql-wasm.wasm","engines/sql.LICENSE.txt","icon192.png","icon512.png","index.html","manifest.webmanifest","mark.svg"];
const base = new URL(self.registration.scope)
const prefix = 'nullpoint:' + base.pathname + ':'
const version = prefix + revision
const shelf = prefix + 'library'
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
        if (legacy || (k.startsWith(prefix) && k !== version && k !== shelf)) await caches.delete(k)
      }
      // Chapters of the two editions that 1.3.1 removed.
      const texts = await caches.open(shelf)
      for (const r of await texts.keys())
        if (/\/library\/(rust|progit)\//.test(r.url)) await texts.delete(r)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return
  if (url.pathname.startsWith('/__/')) return
  if (url.pathname.startsWith('/api/')) {
    e.respondWith(
      fetch(e.request).catch(
        () => new Response('null', { headers: { 'X-NP-Unavailable': '1', 'Cache-Control': 'no-store' } }),
      ),
    )
    return
  }
  if (e.request.method !== 'GET') return
  const text = url.pathname.startsWith(base.pathname + 'library/') && url.pathname.slice((base.pathname + 'library/').length)
  if (text && !/^(shell|owasp)\//.test(text)) {
    // Books saved with the download button. The name is shared with earlier releases, keep it.
    e.respondWith(caches.open('np-books-v4').then(async (c) => (await c.match(e.request)) || fetch(e.request)))
    return
  }
  if (text) {
    e.respondWith(
      caches.open(shelf).then(async (cache) => {
        const hit = await cache.match(e.request)
        if (hit) return hit
        const fresh = await fetch(e.request)
        if (fresh.ok) {
          // A new edition of the chapter has another ?v=, drop the previous one.
          await cache.delete(e.request, { ignoreSearch: true })
          await cache.put(e.request, fresh.clone())
        }
        return fresh
      }),
    )
    return
  }
  const key = url.pathname === base.pathname ? index : e.request
  e.respondWith(
    caches.open(version).then(async (cache) =>
      (await cache.match(key, { ignoreSearch: true })) || fetch(e.request),
    ),
  )
})
