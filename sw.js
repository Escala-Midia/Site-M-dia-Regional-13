/* Escalas da Mídia — Service Worker v4.5.5 */
const CACHE_NAME = 'escalas-midia-cache-v4.5.5';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './holidays.js'
];
const OPTIONAL_ASSETS = [
  './supabase-config.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png'
];

function offlineResponse(req) {
  if (req && req.mode === 'navigate') {
    return new Response('Você está offline.', {
      status: 503,
      statusText: 'Offline',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
  return new Response('', { status: 503, statusText: 'Offline' });
}

async function cacheAsset(cache, asset) {
  const res = await fetch(asset, { cache: 'reload' });
  if (!res.ok) throw new Error(`HTTP ${res.status} ao carregar ${asset}`);
  await cache.put(asset, res);
}

async function staleWhileRevalidate(req, ignoreSearch) {
  const matchOpts = ignoreSearch ? { ignoreSearch: true } : undefined;
  const cached = await caches.match(req, matchOpts);
  const networkFetch = fetch(req)
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
      }
      return res;
    })
    .catch(() => null);
  return cached || (await networkFetch) || offlineResponse(req);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Recursos essenciais: falha a instalação se algum não carregar
    await Promise.all(CORE_ASSETS.map((asset) => cacheAsset(cache, asset)));
    // Recursos opcionais: falhas isoladas não impedem a ativação do SW
    const results = await Promise.allSettled(
      OPTIONAL_ASSETS.map((asset) => cacheAsset(cache, asset))
    );
    results.forEach((result, idx) => {
      if (result.status === 'rejected') {
        console.warn('[SW] Falha ao pré-cachear opcional:', OPTIONAL_ASSETS[idx], result.reason);
      }
    });
    await self.skipWaiting();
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

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './';
  event.waitUntil((async () => {
    const allClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of allClients) {
      if ('focus' in client) {
        if ('navigate' in client && targetUrl !== './') {
          try { await client.navigate(targetUrl); } catch (_) {}
        }
        return client.focus();
      }
    }
    if (self.clients.openWindow) {
      return self.clients.openWindow(targetUrl);
    }
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Nunca intercepta Supabase Auth/REST, SDK CDN nem retornos OAuth do Google
  if (
    url.hostname.endsWith('.supabase.co') ||
    url.hostname === 'cdn.jsdelivr.net' ||
    url.searchParams.has('code') ||
    url.searchParams.has('state') ||
    url.searchParams.has('error') ||
    url.searchParams.has('error_description') ||
    url.hash.includes('access_token=') ||
    url.hash.includes('refresh_token=')
  ) {
    return;
  }

  // Google Fonts: cache em runtime para estabilidade offline da tipografia
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(staleWhileRevalidate(req, false));
    return;
  }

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
        .catch(async () => {
          const hit = (await caches.match('./index.html', { ignoreSearch: true }))
            || (await caches.match('./', { ignoreSearch: true }));
          return hit || offlineResponse(req);
        })
    );
    return;
  }

  // Scripts e estilos locais: rede primeiro com revalidação condicional (ETag/304)
  if (url.origin === self.location.origin && /\.(js|css)$/i.test(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const hit = await caches.match(req, { ignoreSearch: true });
          return hit || offlineResponse(req);
        })
    );
    return;
  }

  // Demais arquivos locais (ícones, manifest, etc.): stale-while-revalidate unificado
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(req, true));
  }
});