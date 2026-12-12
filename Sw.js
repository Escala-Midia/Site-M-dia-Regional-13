/* Service Worker — Escalas da Mídia (PWA Compacto)
 *
 * O app agora é autossuficiente em um único index.html (+ este sw.js opcional para offline e Push).
 * Sem pastas externas (icons/, img/, manifest.webmanifest ou cronix-perguntas.json).
 */
const VERSAO = '52';
const CACHE = 'midia-v' + VERSAO;
const CACHE_FONTES = 'midia-fontes';
const ARQUIVOS = [
  './',
  'index.html'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(ARQUIVOS.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('midia-') && k !== CACHE && k !== CACHE_FONTES).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const comLimite = (p, ms) => new Promise((ok, erro) => {
  const t = setTimeout(() => erro(new Error('tempo esgotado')), ms);
  p.then(v => { clearTimeout(t); ok(v); }, er => { clearTimeout(t); erro(er); });
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return;
  if (u.hostname.endsWith('supabase.co') || u.hostname.endsWith('supabase.in')) return;
  if (r.headers.has('range')) return;

  if (r.mode === 'navigate') {
    e.respondWith(
      comLimite(fetch(r, { cache: 'no-store' }), 4000)
        .then(res => {
          if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); }
          return res;
        })
        .catch(() => caches.match('index.html').then(x => x || caches.match('./')))
    );
    return;
  }

  if (u.origin === location.origin) {
    e.respondWith(
      caches.match(r).then(hit => hit || fetch(r).then(res => {
        if (res.ok && res.status === 200) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
        return res;
      }))
    );
    return;
  }

  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE_FONTES).then(c => c.match(r).then(hit => {
        const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
  }
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING' || (e.data && e.data.type === 'SKIP_WAITING')) self.skipWaiting();
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; }
  catch (_) { d = { titulo: 'Escalas da Mídia', corpo: e.data ? e.data.text() : '' }; }
  const titulo = d.titulo || d.title || 'Escalas da Mídia';
  const ic = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%236d55e0'/%3E%3Ctext x='32' y='43' text-anchor='middle' font-family='sans-serif' font-weight='bold' font-size='32' fill='%23fff'%3EM%3C/text%3E%3C/svg%3E";
  e.waitUntil(self.registration.showNotification(titulo, {
    body: d.corpo || d.body || '',
    icon: d.icon || ic,
    badge: d.badge || ic,
    tag: d.tag || undefined,
    renotify: !!d.tag,
    data: { url: d.url || './' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) {
        if ('focus' in c) return c.focus();
      }
      return self.clients.openWindow(url);
    })
  );
});