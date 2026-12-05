/* Service Worker — Escalas da Mídia (PWA)
 *
 * Estratégia:
 *  - Instalação: guarda todos os arquivos do app numa cache com o número da versão (funciona sem internet).
 *  - Páginas (navegação): rede primeiro, com limite de 4 s; sem internet usa a cópia guardada.
 *  - CSS, JS e ícones: cache primeiro (o nome do arquivo leva ?v=N, então versão nova = endereço novo).
 *  - Fontes do Google: guardadas na primeira vez e atualizadas em segundo plano.
 *  - Supabase (dados, chat, push): nunca passa pela cache — o app mostra sempre a informação atual.
 *  - Atualização: ao subir uma versão nova, a cache antiga é apagada. Os dados dos usuários ficam no
 *    Supabase e no armazenamento do navegador, que este arquivo não toca.
 * Para publicar uma versão nova: rode  python3 tools/versao.py <número>  (troca o número aqui e no index.html).
 */
const VERSAO = '27';
const CACHE = 'midia-v' + VERSAO;
const CACHE_FONTES = 'midia-fontes';
const V = '?v=' + VERSAO;
const ARQUIVOS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
  "icons/favicon-32.png"
];
const PRECACHE = ARQUIVOS.map(u => (/\.(css|js)$/.test(u) ? u + V : u));

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(PRECACHE.map(u => c.add(u).catch(() => {}))))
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
  if (u.hostname.endsWith('supabase.co')) return;

  // Páginas: rede primeiro; sem internet (ou rede lenta), usa a cópia guardada.
  if (r.mode === 'navigate') {
    e.respondWith(
      comLimite(fetch(r, { cache: 'no-store' }), 4000)
        .then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); } return res; })
        .catch(() => caches.match('index.html').then(x => x || caches.match('./')))
    );
    return;
  }

  // Arquivos do próprio app: cache primeiro; se não houver, busca na rede e guarda.
  if (u.origin === location.origin) {
    e.respondWith(
      caches.match(r).then(hit => hit || fetch(r).then(res => {
        if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
        return res;
      }))
    );
    return;
  }

  // Fontes: usa o que já está guardado e atualiza em segundo plano.
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE_FONTES).then(c => c.match(r).then(hit => {
        const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
  }
});

// ===== Notificações push =====
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { titulo: 'Escalas da Mídia', corpo: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.titulo || 'Escalas da Mídia', {
    body: d.corpo || '',
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    tag: d.tag || undefined,
    data: { url: d.url || './' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const c of list) { if ('focus' in c) return c.focus(); }
      return self.clients.openWindow(url);
    })
  );
});
