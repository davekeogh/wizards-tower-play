const NAME = 'wizards-tower-02f1b0f12d'
const FILES = ["./","assets/index-Bezb4hjI.js","assets/dist-EqEAD5Fv.js","assets/native-PkS5YBJM.js","assets/popups-CsqCRRnr.js","assets/preload-helper-Tajvzt7p.js","assets/stage-CbpwYjEb.js","assets/web-BkdsONtU.js","assets/index-Zm-Q7JVm.css","assets/martian-mono-cyrillic-ext-standard-normal-CIwuGIdm.woff2","assets/martian-mono-cyrillic-standard-normal-BXi6eWKh.woff2","assets/martian-mono-extra-standard-normal-BC1Ou-z1.woff2","assets/martian-mono-latin-ext-standard-normal-AiiSMNA6.woff2","assets/martian-mono-latin-standard-normal-DfHxKTkd.woff2","icon-192.png","icon-512.png","icon-maskable.png","manifest.webmanifest"]
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('wizards-tower-') && n !== NAME).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  ),
)
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  // The page itself comes fresh if it can; everything else has its version in its name.
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => caches.match('./', { ignoreVary: true })))
  else e.respondWith(caches.match(e.request, { ignoreVary: true }).then((hit) => hit || fetch(e.request)))
})
