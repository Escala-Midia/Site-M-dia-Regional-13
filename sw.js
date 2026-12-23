/* Escalas da Mídia — Service Worker v3.4.2 */
const CACHE_NAME = 'escalas-midia-cache-v3.4.2';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js'
];
const OPTIONAL_ASSETS = [
  './holidays.js',
  './supabase-config.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png'
];
const ASSETS = [...CORE_ASSETS, ...OPTIONAL_ASSETS];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const results = await Promise.allSettled(
      ASSETS.map(async (asset) => {
        const res = await fetch(asset, { cache: 'reload' });
        if (!res.ok) throw new Error(`HTTP ${res.status} ao carregar ${asset}`);
        await cache.put(asset, res);
      })
    );
    results.forEach((result, idx) => {
      if (result.status === 'rejected') {
        console.warn('[SW] Falha ao pré-cachear:', ASSETS[idx], result.reason);
      }
    });
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Nunca intercepta requisições do Supabase (sempre busca da rede)
  if (url.hostname.endsWith('.supabase.co')) return;

  // Navegação HTML: rede primeiro com fallback offline para index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((hit) => hit || caches.match('./')))
    );
    return;
  }

  // Scripts e estilos locais: rede primeiro com revalidação equilibrada
  if (url.origin === self.location.origin && /\.(js|css)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: 'reload' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Ícones e manifest locais: rede primeiro para evitar cache preso de logo antiga/quebrada
  if (url.origin === self.location.origin && /\.(svg|png|jpg|jpeg|webp|ico|webmanifest|json)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: 'reload' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Demais arquivos locais: cache primeiro com atualização em segundo plano
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});