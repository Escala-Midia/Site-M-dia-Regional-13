/* Escalas da Mídia — v2.0.0 */
(() => {
  'use strict';

  const APP_VERSION = '2.0.0';
  const STORAGE_KEY = 'escalas_midia_v1';
  const SESSION_KEY = 'me_midia';
  const THEME_KEY = 'escalas_midia_theme';
  const AUTH_KEY = 'escalas_midia_auth';
  const AUTH_SALT = 'escalas-midia-v2::';
  const DEFAULT_LEADER_HASH = 'c112346f7e1d34a2a7677dbe6ed25a1418371330e2c591951113f2ce05f2fc12';

  const PEOPLE = [
    { id: 'luan', nome: 'Luan', cor: '#6d55e0', lider: true, sub: 'Líder da mídia · sede regional' },
    { id: 'julia', nome: 'Julia', cor: '#c0507a' },
    { id: 'miqueias', nome: 'Miquéias', cor: '#2f8f83' },
    { id: 'esther', nome: 'Esther', cor: '#d1723a' },
    { id: 'giovanna', nome: 'Giovanna', cor: '#3b7bd4' }
  ];
  const FUNCOES = ['Telão', 'Câmera', 'Fotografia', 'Stories', 'Transmissão'];
  const DEPTS = ['Louvor', 'Infantil', 'Jovens', 'Outro'];
  const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const VALID_STATUS = new Set(['ok', 'no', 'pending']);
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  const TIME_RE = /^\d{2}:\d{2}$/;

  const ICONS = {
    home: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/></svg>',
    agenda: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></svg>',
    chat: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3 1.2-4.6A8 8 0 1 1 21 12Z"/></svg>',
    perfil: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>',
    lock: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    check: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    x: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    edit: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    send: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    back: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    eye: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 4.2A9.8 9.8 0 0 1 12 4c6.5 0 10 8 10 8a18.5 18.5 0 0 1-2.2 3.2M6.6 6.6A18.3 18.3 0 0 0 2 12s3.5 8 10 8a9.8 9.8 0 0 0 5.4-1.6M14.1 14.1a3 3 0 0 1-4.2-4.2M3 3l18 18"/></svg>',
    sun: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
    auto: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    info: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
    download: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/></svg>',
    upload: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/></svg>',
    chevDown: '<svg class="ico ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
  };

  // ---------- Safe Storage Helpers ----------
  function storageGet(storage, key) {
    try { return storage.getItem(key); } catch (_) { return null; }
  }
  function storageSet(storage, key, value) {
    try { storage.setItem(key, value); return true; } catch (_) { return false; }
  }
  function storageRemove(storage, key) {
    try { storage.removeItem(key); return true; } catch (_) { return false; }
  }

  // ---------- Security & Escaping ----------
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  const SHA256_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const bytes = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 0x80) {
        bytes.push(c);
      } else if (c < 0x800) {
        bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        const c2 = str.charCodeAt(++i);
        const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        bytes.push(
          0xf0 | (cp >> 18),
          0x80 | ((cp >> 12) & 0x3f),
          0x80 | ((cp >> 6) & 0x3f),
          0x80 | (cp & 0x3f)
        );
      } else {
        bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return bytes;
  }

  function sha256Fallback(text) {
    const rrot = (n, x) => (x >>> n) | (x << (32 - n));
    const data = toUtf8Bytes(text);
    const bitLen = data.length * 8;
    data.push(0x80);
    while ((data.length % 64) !== 56) data.push(0);
    const high = Math.floor(bitLen / 0x100000000) >>> 0;
    const low = bitLen >>> 0;
    data.push((high >>> 24) & 0xff, (high >>> 16) & 0xff, (high >>> 8) & 0xff, high & 0xff);
    data.push((low >>> 24) & 0xff, (low >>> 16) & 0xff, (low >>> 8) & 0xff, low & 0xff);

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Array(64);

    for (let off = 0; off < data.length; off += 64) {
      for (let i = 0; i < 16; i++) {
        const j = off + i * 4;
        w[i] = ((data[j] << 24) | (data[j + 1] << 16) | (data[j + 2] << 8) | data[j + 3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rrot(7, w[i - 15]) ^ rrot(18, w[i - 15]) ^ (w[i - 15] >>> 3);
        const s1 = rrot(17, w[i - 2]) ^ rrot(19, w[i - 2]) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = rrot(6, e) ^ rrot(11, e) ^ rrot(25, e);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
        const S0 = rrot(2, a) ^ rrot(13, a) ^ rrot(22, a);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0;
      h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0;
      h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7]
      .map((x) => (x >>> 0).toString(16).padStart(8, '0'))
      .join('');
  }

  async function hashPassword(pw) {
    const salted = AUTH_SALT + String(pw);
    try {
      if (window.crypto && window.crypto.subtle && typeof TextEncoder !== 'undefined') {
        const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted));
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
    } catch (_) {
      // Fallback para contextos não seguros (ex.: file://)
    }
    return sha256Fallback(salted);
  }

  function getLeaderHash() {
    const stored = storageGet(localStorage, AUTH_KEY);
    return stored && /^[0-9a-f]{64}$/i.test(stored) ? stored.toLowerCase() : DEFAULT_LEADER_HASH;
  }

  // ---------- Local Timezone Date Helpers ----------
  function isoLocal(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function hoje() {
    return isoLocal(new Date());
  }

  function off(days) {
    const now = new Date();
    return isoLocal(new Date(now.getFullYear(), now.getMonth(), now.getDate() + days));
  }

  function parseISODate(s) {
    if (typeof s !== 'string' || !DATE_RE.test(s)) return null;
    const parts = s.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    if (Number.isNaN(d.getTime())) return null;
    if (d.getFullYear() !== parts[0] || d.getMonth() !== parts[1] - 1 || d.getDate() !== parts[2]) return null;
    return d;
  }

  function fdata(s) {
    const d = parseISODate(s);
    if (!d) return { d: '--', m: '--', dia: '---' };
    return {
      d: String(d.getDate()).padStart(2, '0'),
      m: String(d.getMonth() + 1).padStart(2, '0'),
      dia: DIAS_SEMANA[d.getDay()]
    };
  }

  function fmtShortDate(s) {
    const f = fdata(s);
    return `${f.d}/${f.m}`;
  }

  function fmtHeaderDate() {
    const now = new Date();
    const dia = DIAS_SEMANA[now.getDay()];
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    return `${dia}, ${dd}/${mm}`;
  }

  function fmtChatTime(ts) {
    const d = new Date(Number(ts));
    if (Number.isNaN(d.getTime())) return '';
    const date = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
    const time = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    return `${date} ${time}`;
  }

  // ---------- Team & State ----------
  function P(id) {
    return PEOPLE.find((p) => p.id === id) || { id: String(id || 'unknown'), nome: 'Membro', cor: '#6b6683', lider: false };
  }

  function seed() {
    let id = 0;
    const make = (days, culto, list) => ({
      id: ++id,
      date: off(days),
      time: '18:30',
      culto,
      dept: 'Louvor',
      songs: [],
      assign: list.map(([who, role, status]) => ({ who, role, status }))
    });
    return {
      escalas: [
        make(-28, 'Culto da Família', [['julia', 'Telão', 'ok'], ['esther', 'Câmera', 'ok']]),
        make(-21, 'Culto da Família', [['julia', 'Câmera', 'ok'], ['luan', 'Telão', 'ok']]),
        make(-14, 'Culto da Família', [['julia', 'Stories', 'ok'], ['esther', 'Telão', 'ok'], ['giovanna', 'Fotografia', 'ok']]),
        make(-7, 'Culto da Família', [['luan', 'Telão', 'ok'], ['esther', 'Câmera', 'ok'], ['miqueias', 'Stories', 'ok']]),
        make(4, 'Culto da Família', [['luan', 'Telão', 'pending'], ['julia', 'Câmera', 'pending']]),
        make(11, 'Culto da Família', [['esther', 'Telão', 'pending'], ['miqueias', 'Câmera', 'pending']])
      ],
      chat: [],
      nid: 20
    };
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.escalas)) return null;
    const seenIds = new Set();
    let maxId = 0;
    const escalas = [];

    for (const item of raw.escalas) {
      if (!item || typeof item !== 'object') continue;
      if (!parseISODate(item.date)) continue;
      let id = Number(item.id);
      if (!Number.isInteger(id) || id <= 0 || seenIds.has(id)) {
        id = maxId + 1;
      }
      seenIds.add(id);
      if (id > maxId) maxId = id;

      const assign = Array.isArray(item.assign)
        ? item.assign
            .filter((a) => a && typeof a === 'object' && PEOPLE.some((p) => p.id === a.who))
            .map((a) => ({
              who: a.who,
              role: FUNCOES.includes(a.role) ? a.role : FUNCOES[0],
              status: VALID_STATUS.has(a.status) ? a.status : 'pending'
            }))
        : [];

      const songs = Array.isArray(item.songs)
        ? item.songs.map((s) => String(s).trim()).filter(Boolean)
        : [];

      escalas.push({
        id,
        date: item.date,
        time: typeof item.time === 'string' && TIME_RE.test(item.time) ? item.time : '18:30',
        culto: String(item.culto || 'Culto').trim().slice(0, 100) || 'Culto',
        dept: DEPTS.includes(item.dept) ? item.dept : DEPTS[0],
        songs,
        assign
      });
    }

    const chat = Array.isArray(raw.chat)
      ? raw.chat
          .filter((m) => m && typeof m === 'object' && typeof m.text === 'string' && m.text.trim())
          .map((m) => ({
            who: PEOPLE.some((p) => p.id === m.who) ? m.who : 'luan',
            text: m.text.trim().slice(0, 1000),
            t: Number.isFinite(Number(m.t)) ? Number(m.t) : Date.now()
          }))
      : [];

    const rawNid = Number(raw.nid);
    const nid = Number.isInteger(rawNid) && rawNid > maxId ? rawNid : maxId + 1;
    return { escalas, chat, nid };
  }

  function loadState() {
    const raw = storageGet(localStorage, STORAGE_KEY);
    if (raw) {
      try {
        const parsed = normalizeState(JSON.parse(raw));
        if (parsed) return parsed;
      } catch (_) {
        // Ignora estado corrompido e recria base segura
      }
    }
    const fresh = seed();
    storageSet(localStorage, STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }

  let S = loadState();
  let me = (() => {
    const saved = storageGet(sessionStorage, SESSION_KEY);
    return saved && PEOPLE.some((p) => p.id === saved) ? saved : null;
  })();
  let pendingLeaderId = null;
  let editingId = null;
  let tab = 'home';
  let err = '';
  let lastFocusEl = null;
  let modalOpen = false;
  let pwVisible = false;
  let themeMode = (() => {
    const t = storageGet(localStorage, THEME_KEY);
    return t === 'dark' || t === 'light' || t === 'auto' ? t : 'auto';
  })();

  function applyTheme(mode) {
    themeMode = mode === 'dark' || mode === 'light' ? mode : 'auto';
    if (themeMode === 'auto') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', themeMode);
    }
    storageSet(localStorage, THEME_KEY, themeMode);
  }

  function save() {
    const ok = storageSet(localStorage, STORAGE_KEY, JSON.stringify(S));
    if (!ok) {
      showToast('Não foi possível salvar no aparelho. Verifique o espaço disponível.', { type: 'err' });
    }
    return ok;
  }

  function sorted() {
    return [...S.escalas].sort((a, b) => (a.date + 'T' + a.time).localeCompare(b.date + 'T' + b.time));
  }

  function futuras() {
    const today = hoje();
    return sorted().filter((e) => e.date >= today);
  }

  function passadas() {
    const today = hoje();
    return sorted().filter((e) => e.date < today).reverse();
  }

  function ranking() {
    const counts = Object.create(null);
    PEOPLE.forEach((p) => { counts[p.id] = 0; });
    const today = hoje();
    for (const e of S.escalas) {
      if (e.date >= today) continue;
      for (const a of e.assign) {
        if (a.status === 'ok' && Object.prototype.hasOwnProperty.call(counts, a.who)) {
          counts[a.who] += 1;
        }
      }
    }
    return PEOPLE
      .map((p) => ({ p, n: counts[p.id] }))
      .sort((a, b) => b.n - a.n || a.p.nome.localeCompare(b.p.nome, 'pt-BR'));
  }

  function av(p, sz) {
    const style = `background:${esc(p.cor)}${sz ? `;width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.4)}px` : ''}`;
    return `<span class="av" style="${style}" aria-hidden="true">${esc((p.nome || '?')[0].toUpperCase())}</span>`;
  }

  // ---------- Toast & Modal ----------
  function showToast(msg, opts) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const o = opts || {};
    const el = document.createElement('div');
    el.className = `toast ${o.type === 'ok' ? 'ok' : o.type === 'err' ? 'err-t' : ''}`;
    const span = document.createElement('span');
    span.textContent = msg;
    el.appendChild(span);

    if (o.actionLabel && typeof o.onAction === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-action';
      btn.textContent = o.actionLabel;
      btn.onclick = () => {
        o.onAction();
        el.remove();
      };
      el.appendChild(btn);
    }

    root.appendChild(el);
    const duration = typeof o.duration === 'number' ? o.duration : 3400;
    if (duration > 0) {
      window.setTimeout(() => { if (el.isConnected) el.remove(); }, duration);
    }
  }

  function closeModal() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
    modalOpen = false;
    document.removeEventListener('keydown', onModalKey);
    if (lastFocusEl && typeof lastFocusEl.focus === 'function' && lastFocusEl.isConnected) {
      lastFocusEl.focus();
    }
    lastFocusEl = null;
  }

  function onModalKey(ev) {
    if (ev.key === 'Escape' && modalOpen) {
      ev.preventDefault();
      closeModal();
    }
  }

  function openModal({ title, bodyHTML, footerHTML, onMount }) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    lastFocusEl = document.activeElement;
    modalOpen = true;
    root.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div class="modal-head">
            <h2 id="modal-title">${esc(title)}</h2>
            <button type="button" class="btn-icon" id="modal-close" aria-label="Fechar">${ICONS.x}</button>
          </div>
          <div class="modal-body">${bodyHTML}</div>
          ${footerHTML ? `<div class="modal-foot">${footerHTML}</div>` : ''}
        </div>
      </div>
    `;
    const backdrop = document.getElementById('modal-backdrop');
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) closeModal();
    });
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.addEventListener('keydown', onModalKey);
    if (typeof onMount === 'function') onMount(root);
    const firstBtn = root.querySelector('.modal-foot button, input');
    if (firstBtn) firstBtn.focus();
  }

  function openResponseModal(scaleId, assignIdx) {
    const scale = S.escalas.find((x) => x.id === Number(scaleId));
    if (!scale || !scale.assign[assignIdx]) return;
    const item = scale.assign[assignIdx];
    const currentLabel = item.status === 'ok' ? 'Confirmado' : item.status === 'no' ? 'Recusado' : 'Aguardando resposta';

    openModal({
      title: 'Responder escala',
      bodyHTML: `
        <p style="margin:0 0 8px"><strong>${esc(scale.culto)}</strong></p>
        <p class="mut" style="margin:0 0 6px">${fmtShortDate(scale.date)} às ${esc(scale.time)} · Função: <strong>${esc(item.role)}</strong></p>
        <p class="mut" style="margin:0">Situação atual: <strong>${currentLabel}</strong></p>
      `,
      footerHTML: `
        <button type="button" class="btn btn-ok" id="resp-ok">${ICONS.check}<span>Confirmar presença</span></button>
        <button type="button" class="btn btn-danger" id="resp-no">${ICONS.x}<span>Não vou poder ir</span></button>
        <button type="button" class="btn2" id="resp-cancel">Voltar sem alterar</button>
      `,
      onMount: () => {
        document.getElementById('resp-ok').onclick = () => {
          const y = window.scrollY;
          item.status = 'ok';
          save();
          closeModal();
          render({ keepScroll: y });
          showToast('Presença confirmada.', { type: 'ok' });
        };
        document.getElementById('resp-no').onclick = () => {
          const y = window.scrollY;
          item.status = 'no';
          save();
          closeModal();
          render({ keepScroll: y });
          showToast('Resposta atualizada para recusada.');
        };
        document.getElementById('resp-cancel').onclick = closeModal;
      }
    });
  }

  function openDeleteModal(scaleId) {
    const scale = S.escalas.find((x) => x.id === Number(scaleId));
    if (!scale) return;
    openModal({
      title: 'Excluir escala?',
      bodyHTML: `
        <p style="margin:0 0 6px"><strong>${esc(scale.culto)}</strong> — ${fmtShortDate(scale.date)} às ${esc(scale.time)}</p>
        <p class="mut" style="margin:0">Essa ação remove a escala e as respostas salvas nela.</p>
      `,
      footerHTML: `
        <button type="button" class="btn btn-danger" id="del-confirm">${ICONS.trash}<span>Excluir escala</span></button>
        <button type="button" class="btn2" id="del-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('del-confirm').onclick = () => {
          const y = window.scrollY;
          S.escalas = S.escalas.filter((x) => x.id !== scale.id);
          if (editingId === scale.id) editingId = null;
          save();
          closeModal();
          render({ keepScroll: y });
          showToast('Escala excluída.');
        };
        document.getElementById('del-cancel').onclick = closeModal;
      }
    });
  }

  function openPasswordModal() {
    openModal({
      title: 'Alterar senha do líder',
      bodyHTML: `
        <p class="mut" style="margin:0 0 10px">A nova senha fica salva com hash SHA-256 apenas neste aparelho.</p>
        <label for="pw-cur">Senha atual</label>
        <input type="password" id="pw-cur" autocomplete="current-password">
        <label for="pw-new">Nova senha (mín. 6 caracteres)</label>
        <input type="password" id="pw-new" autocomplete="new-password">
        <label for="pw-rep">Confirmar nova senha</label>
        <input type="password" id="pw-rep" autocomplete="new-password">
        <div class="err" id="pw-err"></div>
      `,
      footerHTML: `
        <button type="button" class="btn" id="pw-save">Salvar nova senha</button>
        <button type="button" class="btn2" id="pw-cancel">Cancelar</button>
      `,
      onMount: () => {
        document.getElementById('pw-cancel').onclick = closeModal;
        document.getElementById('pw-save').onclick = async () => {
          const cur = document.getElementById('pw-cur').value;
          const nw = document.getElementById('pw-new').value;
          const rep = document.getElementById('pw-rep').value;
          const errEl = document.getElementById('pw-err');

          const curHash = await hashPassword(cur);
          if (curHash !== getLeaderHash()) {
            errEl.textContent = 'A senha atual está incorreta.';
            return;
          }
          if (nw.length < 6) {
            errEl.textContent = 'Use pelo menos 6 caracteres na nova senha.';
            return;
          }
          if (nw !== rep) {
            errEl.textContent = 'As novas senhas não coincidem.';
            return;
          }
          const newHash = await hashPassword(nw);
          if (!storageSet(localStorage, AUTH_KEY, newHash)) {
            errEl.textContent = 'Não foi possível salvar a nova senha neste aparelho.';
            return;
          }
          closeModal();
          showToast('Senha do líder atualizada.', { type: 'ok' });
        };
      }
    });
  }

  // ---------- Views ----------
  function statusPillHTML(status, canRespond, scaleId, assignIdx) {
    if (canRespond) {
      if (status === 'ok') {
        return `<button type="button" class="pill pill-btn ok" data-resp="${scaleId}:${assignIdx}" title="Toque para alterar">${ICONS.check}<span>Confirmado</span></button>`;
      }
      if (status === 'no') {
        return `<button type="button" class="pill pill-btn no" data-resp="${scaleId}:${assignIdx}" title="Toque para alterar">${ICONS.x}<span>Recusado</span></button>`;
      }
      return `<button type="button" class="pill pill-btn warn" data-resp="${scaleId}:${assignIdx}">Responder</button>`;
    }
    if (status === 'ok') return `<span class="pill ok">${ICONS.check}<span>Confirmado</span></span>`;
    if (status === 'no') return `<span class="pill no">${ICONS.x}<span>Recusado</span></span>`;
    return '<span class="pill">Aguardando</span>';
  }

  function escalaHTML(e, options) {
    const opts = options || {};
    const f = fdata(e.date);
    const isPast = Boolean(opts.isPast);
    const isLeader = Boolean(me && P(me).lider);

    const assignRows = e.assign.map((a, idx) => {
      const p = P(a.who);
      const canRespond = !isPast && a.who === me;
      return `
        <div class="assign-row">
          <span class="assign-person">
            ${av(p, 30)}
            <span class="assign-name">${esc(p.nome)} <span class="mut">· ${esc(a.role)}</span></span>
          </span>
          ${statusPillHTML(a.status, canRespond, e.id, idx)}
        </div>
      `;
    }).join('');

    const songs = e.songs && e.songs.length
      ? `<div class="songs-box"><div class="mut">Músicas · ${esc(e.dept)}</div><ul class="songs">${e.songs.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`
      : `<div class="mut" style="margin-top:8px">Departamento: ${esc(e.dept)}</div>`;

    const actions = isLeader
      ? `<div class="scale-actions">
          ${isPast ? '' : `<button type="button" class="btn-icon" data-edit="${e.id}" aria-label="Editar escala">${ICONS.edit}</button>`}
          <button type="button" class="btn-icon danger" data-del="${e.id}" aria-label="Excluir escala">${ICONS.trash}</button>
        </div>`
      : '';

    return `
      <div class="item item-top">
        <div class="date"><span class="mut">${f.dia}</span><b>${f.d}</b></div>
        <div class="item-body">
          <div class="row sp" style="gap:8px;align-items:flex-start">
            <div>
              <div class="item-title">${esc(e.culto)}</div>
              <div class="mut">${fmtShortDate(e.date)} às ${esc(e.time)}</div>
            </div>
            ${actions}
          </div>
          ${assignRows}
          ${songs}
        </div>
      </div>
    `;
  }

  function homeView() {
    const meUser = P(me);
    const proximas = futuras().filter((e) => e.assign.some((a) => a.who === me));
    const lista = proximas.length
      ? proximas.map((e) => {
          const idx = e.assign.findIndex((x) => x.who === me);
          const a = e.assign[idx];
          const f = fdata(e.date);
          return `
            <div class="item">
              <div class="date"><span class="mut">${f.dia}</span><b>${f.d}</b></div>
              <div class="item-body">
                <div class="item-title">${esc(e.culto)}</div>
                <div class="mut">${fmtShortDate(e.date)} às ${esc(e.time)} · ${esc(a.role)}</div>
              </div>
              ${statusPillHTML(a.status, true, e.id, idx)}
            </div>
          `;
        }).join('')
      : '<p class="empty-state" style="margin:0">Nenhuma escala futura para você por enquanto.</p>';

    const r = ranking();
    const topThree = r.slice(0, 3);
    const maxHeight = (n) => Math.max(52, 52 + n * 16);
    const pod = (x, cls, pos) => x ? `
      <div class="pod">
        ${av(x.p, 52)}
        <div class="pod-name">${esc(x.p.nome)}</div>
        <div class="mut">${x.n} ${x.n === 1 ? 'escala' : 'escalas'}</div>
        <div class="bar ${cls}" style="height:${maxHeight(x.n)}px">${pos}</div>
      </div>
    ` : '';

    const podiumHTML = topThree.length >= 3
      ? `${pod(topThree[1], 'bar-sil', '2º')}${pod(topThree[0], 'bar-gold', '1º')}${pod(topThree[2], 'bar-bro', '3º')}`
      : topThree.map((x, idx) => pod(x, idx === 0 ? 'bar-gold' : idx === 1 ? 'bar-sil' : 'bar-bro', `${idx + 1}º`)).join('');

    return `
      <div class="view">
        <div class="page-head">
          <h1>Olá, ${esc(meUser.nome)}</h1>
          <span class="date-chip">${fmtHeaderDate()}</span>
        </div>
        <section class="card">
          <h2>Próximas escalas</h2>
          ${lista}
          <button type="button" class="btn2" style="width:100%;margin-top:10px" data-tab="agenda">Ver agenda completa</button>
        </section>
        <section class="card">
          <h2>Ranking da equipe</h2>
          <div class="podium">${podiumHTML}</div>
          ${r.slice(3).map((x, i) => `
            <div class="item">
              <span class="mut rank-num">${i + 4}º</span>
              ${av(x.p, 34)}
              <span style="flex:1;font-weight:600">${esc(x.p.nome)}</span>
              <span class="mut">${x.n} ${x.n === 1 ? 'escala' : 'escalas'}</span>
            </div>
          `).join('')}
          <p class="mut" style="margin:12px 0 0">Conta cada escala confirmada em cultos que já aconteceram.</p>
        </section>
      </div>
    `;
  }

  function agendaView() {
    const lider = P(me).lider;
    const editing = editingId ? S.escalas.find((x) => x.id === editingId) : null;
    if (editingId && !editing) editingId = null;

    const assignedMap = new Map();
    if (editing) {
      for (const a of editing.assign) assignedMap.set(a.who, a.role);
    }

    const formHTML = lider ? `
      <section class="card" id="scale-form-card">
        <div class="card-head">
          <h2>${editing ? 'Editar escala' : 'Criar escala'}</h2>
          ${editing ? `<button type="button" class="pill" id="cancel-edit">Cancelar</button>` : ''}
        </div>
        ${editing ? `<div class="edit-banner"><span>Editando: <strong>${esc(editing.culto)}</strong> (${fmtShortDate(editing.date)})</span></div>` : ''}
        <div class="grid-2">
          <div>
            <label for="f-date">Dia</label>
            <input type="date" id="f-date" ${editing ? '' : `min="${hoje()}"`} value="${esc(editing ? editing.date : '')}">
          </div>
          <div>
            <label for="f-time">Horário</label>
            <input type="time" id="f-time" value="${esc(editing ? editing.time : '18:30')}">
          </div>
        </div>
        <label for="f-culto">Nome do culto</label>
        <input id="f-culto" placeholder="Culto da Família" maxlength="100" value="${esc(editing ? editing.culto : '')}">
        <label for="f-dept">Departamento</label>
        <select id="f-dept">
          ${DEPTS.map((d) => `<option value="${esc(d)}" ${editing && editing.dept === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}
        </select>
        <label for="f-songs">Músicas (uma por linha)</label>
        <textarea id="f-songs" placeholder="Ex.: Bondade de Deus">${esc(editing ? editing.songs.join('\n') : '')}</textarea>
        <label>Quem vai servir</label>
        ${PEOPLE.map((p) => {
          const checked = assignedMap.has(p.id);
          const role = checked ? assignedMap.get(p.id) : FUNCOES[0];
          return `
            <div class="member-pick ${checked ? 'on' : ''}" data-pick-row="${p.id}">
              <label>
                <input type="checkbox" data-who="${p.id}" ${checked ? 'checked' : ''}>
                <span>${esc(p.nome)}</span>
              </label>
              <select data-role="${p.id}" aria-label="Função de ${esc(p.nome)}">
                ${FUNCOES.map((f) => `<option value="${esc(f)}" ${role === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}
              </select>
            </div>
          `;
        }).join('')}
        <div class="err" id="err">${esc(err)}</div>
        <button type="button" class="btn" id="criar">${editing ? 'Salvar alterações' : 'Criar escala'}</button>
      </section>
    ` : '';

    const nextList = futuras().map((e) => escalaHTML(e)).join('')
      || `<p class="empty-state" style="margin:0">Nenhuma escala futura marcada.${lider ? ' Crie a primeira acima.' : ''}</p>`;

    const pastItems = passadas();
    const pastHTML = pastItems.length ? `
      <section class="card">
        <details class="past-wrap">
          <summary>
            <span>Cultos anteriores (${pastItems.length})</span>
            ${ICONS.chevDown}
          </summary>
          ${pastItems.map((e) => escalaHTML(e, { isPast: true })).join('')}
        </details>
      </section>
    ` : '';

    return `
      <div class="view">
        <div class="page-head">
          <h1>Agenda</h1>
          <span class="date-chip">${futuras().length} ${futuras().length === 1 ? 'futura' : 'futuras'}</span>
        </div>
        ${formHTML}
        <section class="card">
          <h2>Próximos cultos</h2>
          ${nextList}
        </section>
        ${pastHTML}
      </div>
    `;
  }

  function buildChatMessagesHTML() {
    if (!S.chat.length) {
      return '<p class="empty-state">Sem mensagens ainda. Escreva a primeira mensagem da equipe.</p>';
    }
    return S.chat.map((x) => {
      const p = P(x.who);
      const isMe = x.who === me;
      return `
        <div class="msg ${isMe ? 'me' : ''}">
          <div class="msg-meta">
            ${isMe ? '' : `<span class="msg-dot" style="background:${esc(p.cor)}"></span>`}
            <span>${esc(p.nome)} · ${fmtChatTime(x.t)}</span>
          </div>
          <div class="msg-text">${esc(x.text)}</div>
        </div>
      `;
    }).join('');
  }

  function chatView() {
    return `
      <div class="view">
        <div class="page-head">
          <h1>Chat da equipe</h1>
          <span class="date-chip">${S.chat.length} ${S.chat.length === 1 ? 'msg' : 'msgs'}</span>
        </div>
        <div class="chat" id="chat-list">${buildChatMessagesHTML()}</div>
        <div class="send">
          <input id="msg" placeholder="Escreva uma mensagem..." maxlength="1000" aria-label="Mensagem">
          <button type="button" class="btn send-btn" id="enviar" aria-label="Enviar mensagem">${ICONS.send}</button>
        </div>
      </div>
    `;
  }

  function perfilView() {
    const p = P(me);
    const today = hoje();
    let served = 0;
    let upcoming = 0;
    for (const e of S.escalas) {
      for (const a of e.assign) {
        if (a.who !== me) continue;
        if (e.date < today && a.status === 'ok') served += 1;
        if (e.date >= today) upcoming += 1;
      }
    }

    const segBtn = (id, label, icon) => `
      <button type="button" data-theme-set="${id}" class="${themeMode === id ? 'on' : ''}">${icon}<span>${label}</span></button>
    `;

    return `
      <div class="view">
        <div class="page-head">
          <h1>Perfil</h1>
        </div>
        <section class="card">
          <div class="row">
            ${av(p, 58)}
            <div>
              <div style="font-weight:700;font-size:17px">${esc(p.nome)}</div>
              <div class="mut">${esc(p.sub || 'Ministério de Mídias Sociais')}</div>
            </div>
          </div>
          <div class="stats-grid">
            <div class="stat-box"><b>${served}</b><span class="mut">Confirmadas</span></div>
            <div class="stat-box"><b>${upcoming}</b><span class="mut">Próximas</span></div>
          </div>
        </section>

        <section class="card">
          <h2>Aparência</h2>
          <div class="seg" role="group" aria-label="Tema">
            ${segBtn('auto', 'Auto', ICONS.auto)}
            ${segBtn('dark', 'Escuro', ICONS.moon)}
            ${segBtn('light', 'Claro', ICONS.sun)}
          </div>
        </section>

        <section class="card">
          <h2>Dados e backup</h2>
          <div class="notice" style="margin-bottom:12px">
            ${ICONS.info}
            <span>As escalas e mensagens ficam salvas apenas neste aparelho. Use o backup abaixo para salvar ou transferir os dados.</span>
          </div>
          <div class="btn-row">
            <button type="button" class="btn2" id="btn-export">${ICONS.download}<span>Exportar</span></button>
            <button type="button" class="btn2" id="btn-import">${ICONS.upload}<span>Importar</span></button>
          </div>
          <input type="file" accept=".json,application/json" id="import-file" class="file-input-hidden">
        </section>

        ${p.lider ? `
        <section class="card">
          <h2>Acesso do líder</h2>
          <button type="button" class="btn2" style="width:100%" id="btn-change-pw">${ICONS.lock}<span>Alterar senha do líder</span></button>
        </section>
        ` : ''}

        <button type="button" class="btn2" style="width:100%" id="sair">Trocar de pessoa</button>
        <p class="mut" style="text-align:center;margin:14px 0 0">Escalas da Mídia · v${APP_VERSION}</p>
      </div>
    `;
  }

  function loginView() {
    if (pendingLeaderId) {
      const p = P(pendingLeaderId);
      return `
        <div class="view">
          <div class="login-head">
            ${av(p, 64)}
            <h1 style="margin-top:14px">${esc(p.nome)}</h1>
            <p class="mut" style="margin:0">${esc(p.sub || '')}</p>
          </div>
          <section class="card">
            <label for="pw" style="margin-top:0">Senha do líder</label>
            <div class="pw-wrap">
              <input type="${pwVisible ? 'text' : 'password'}" id="pw" autocomplete="current-password" placeholder="Digite sua senha">
              <button type="button" class="pw-toggle" id="pw-eye" aria-label="${pwVisible ? 'Ocultar senha' : 'Mostrar senha'}">
                ${pwVisible ? ICONS.eyeOff : ICONS.eye}
              </button>
            </div>
            <div class="err" id="err">${esc(err)}</div>
            <button type="button" class="btn" id="entrar">Entrar</button>
            <button type="button" class="btn2" style="width:100%;margin-top:10px" id="voltar">${ICONS.back}<span>Voltar</span></button>
          </section>
        </div>
      `;
    }

    return `
      <div class="view">
        <div class="login-head">
          <img src="./icons/icon-192.png" alt="Escalas da Mídia" class="login-logo">
          <h1>Quem é você?</h1>
          <p class="mut" style="margin:0">Selecione seu perfil para ver as escalas</p>
        </div>
        <div class="who">
          ${PEOPLE.map((p) => `
            <button type="button" data-pick="${p.id}">
              ${av(p)}
              <span class="who-meta">
                <b>${esc(p.nome)}</b>
                ${p.sub ? `<br><span class="mut">${esc(p.sub)}</span>` : ''}
              </span>
              ${p.lider ? `<span class="who-lock" title="Protegido por senha">${ICONS.lock}</span>` : ''}
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ---------- Render & Event Binding ----------
  function render(opts) {
    const app = document.getElementById('app');
    if (!app) return;
    if (!me) {
      app.innerHTML = loginView();
      bind();
      return;
    }
    const views = { home: homeView, agenda: agendaView, chat: chatView, perfil: perfilView };
    const body = (views[tab] || homeView)();
    const navItems = [
      ['home', 'Home', ICONS.home],
      ['agenda', 'Agenda', ICONS.agenda],
      ['chat', 'Chat', ICONS.chat],
      ['perfil', 'Perfil', ICONS.perfil]
    ];
    app.innerHTML = body + `
      <nav class="tabs" aria-label="Navegação principal">
        ${navItems.map(([k, label, icon]) => `
          <button type="button" data-tab="${k}" class="${tab === k ? 'on' : ''}" ${tab === k ? 'aria-current="page"' : ''}>
            ${icon}
            <span>${label}</span>
          </button>
        `).join('')}
      </nav>
    `;
    bind();
    if (opts && typeof opts.keepScroll === 'number') {
      window.scrollTo(0, opts.keepScroll);
    }
  }

  function go(nextTab) {
    tab = nextTab;
    err = '';
    if (nextTab !== 'agenda') editingId = null;
    render();
    window.scrollTo(0, 0);
  }

  function entrar(id) {
    me = id;
    tab = 'home';
    err = '';
    pendingLeaderId = null;
    pwVisible = false;
    storageSet(sessionStorage, SESSION_KEY, id);
    render();
    window.scrollTo(0, 0);
  }

  function bind() {
    const q = (sel) => document.querySelectorAll(sel);

    q('[data-tab]').forEach((b) => {
      b.onclick = () => go(b.dataset.tab);
    });

    q('[data-pick]').forEach((b) => {
      b.onclick = () => {
        const p = P(b.dataset.pick);
        if (p.lider) {
          pendingLeaderId = p.id;
          pwVisible = false;
          err = '';
          render();
          const pwEl = document.getElementById('pw');
          if (pwEl) pwEl.focus();
        } else {
          entrar(p.id);
        }
      };
    });

    const voltarBtn = document.getElementById('voltar');
    if (voltarBtn) {
      voltarBtn.onclick = () => {
        pendingLeaderId = null;
        pwVisible = false;
        err = '';
        render();
      };
    }

    const eyeBtn = document.getElementById('pw-eye');
    if (eyeBtn) {
      eyeBtn.onclick = () => {
        const input = document.getElementById('pw');
        const val = input ? input.value : '';
        pwVisible = !pwVisible;
        render();
        const nextInput = document.getElementById('pw');
        if (nextInput) {
          nextInput.value = val;
          nextInput.focus();
        }
      };
    }

    const entrarBtn = document.getElementById('entrar');
    if (entrarBtn) {
      const pwInput = document.getElementById('pw');
      const submitLogin = async () => {
        if (!pendingLeaderId) return;
        const val = pwInput ? pwInput.value : '';
        if (!val) {
          err = 'Digite a senha do líder.';
          const errEl = document.getElementById('err');
          if (errEl) errEl.textContent = err;
          return;
        }
        entrarBtn.disabled = true;
        const hashed = await hashPassword(val);
        entrarBtn.disabled = false;
        if (hashed === getLeaderHash()) {
          entrar(pendingLeaderId);
        } else {
          err = 'Senha incorreta.';
          const errEl = document.getElementById('err');
          if (errEl) errEl.textContent = err;
          if (pwInput) {
            pwInput.focus();
            pwInput.select();
          }
        }
      };
      entrarBtn.onclick = submitLogin;
      if (pwInput) {
        pwInput.onkeydown = (ev) => {
          if (ev.key === 'Enter') submitLogin();
        };
      }
    }

    q('[data-resp]').forEach((b) => {
      b.onclick = () => {
        const parts = b.dataset.resp.split(':');
        openResponseModal(Number(parts[0]), Number(parts[1]));
      };
    });

    q('[data-edit]').forEach((b) => {
      b.onclick = () => {
        editingId = Number(b.dataset.edit);
        err = '';
        render();
        const card = document.getElementById('scale-form-card');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });

    q('[data-del]').forEach((b) => {
      b.onclick = () => openDeleteModal(Number(b.dataset.del));
    });

    const cancelEditBtn = document.getElementById('cancel-edit');
    if (cancelEditBtn) {
      cancelEditBtn.onclick = () => {
        editingId = null;
        err = '';
        render();
      };
    }

    q('[data-who]').forEach((chk) => {
      chk.onchange = () => {
        const row = document.querySelector(`[data-pick-row="${chk.dataset.who}"]`);
        if (row) row.classList.toggle('on', chk.checked);
      };
    });

    const criarBtn = document.getElementById('criar');
    if (criarBtn) {
      criarBtn.onclick = () => {
        const d = document.getElementById('f-date').value;
        const t = document.getElementById('f-time').value;
        const c = document.getElementById('f-culto').value.trim();
        const dept = document.getElementById('f-dept').value;
        const songs = document.getElementById('f-songs').value
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);
        const existing = editingId ? S.escalas.find((x) => x.id === editingId) : null;
        const prevStatus = new Map();
        if (existing) {
          for (const a of existing.assign) prevStatus.set(a.who, a.status);
        }

        const assign = [...q('[data-who]')]
          .filter((x) => x.checked)
          .map((x) => {
            const roleSel = document.querySelector(`[data-role="${x.dataset.who}"]`);
            return {
              who: x.dataset.who,
              role: roleSel ? roleSel.value : FUNCOES[0],
              status: prevStatus.has(x.dataset.who) ? prevStatus.get(x.dataset.who) : 'pending'
            };
          });

        const showFormErr = (msg) => {
          err = msg;
          const errEl = document.getElementById('err');
          if (errEl) errEl.textContent = msg;
        };

        if (!d || !parseISODate(d) || !t || !TIME_RE.test(t) || !c) {
          showFormErr('Preencha dia, horário e nome do culto.');
          return;
        }
        if (!existing && d < hoje()) {
          showFormErr('Escolha a data de hoje ou uma data futura.');
          return;
        }
        if (!assign.length) {
          showFormErr('Escolha pelo menos uma pessoa para servir.');
          return;
        }

        if (existing) {
          existing.date = d;
          existing.time = t;
          existing.culto = c;
          existing.dept = dept;
          existing.songs = songs;
          existing.assign = assign;
          editingId = null;
          err = '';
          save();
          render();
          showToast('Escala atualizada.', { type: 'ok' });
        } else {
          S.escalas.push({
            id: ++S.nid,
            date: d,
            time: t,
            culto: c,
            dept,
            songs,
            assign
          });
          err = '';
          save();
          render();
          showToast('Escala criada.', { type: 'ok' });
        }
      };
    }

    const sendBtn = document.getElementById('enviar');
    if (sendBtn) {
      const input = document.getElementById('msg');
      const sendMessage = () => {
        const text = input.value.trim();
        if (!text) return;
        S.chat.push({ who: me, text: text.slice(0, 1000), t: Date.now() });
        save();
        input.value = '';
        const listEl = document.getElementById('chat-list');
        if (listEl) listEl.innerHTML = buildChatMessagesHTML();
        const chip = document.querySelector('.page-head .date-chip');
        if (chip) chip.textContent = `${S.chat.length} ${S.chat.length === 1 ? 'msg' : 'msgs'}`;
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        input.focus();
      };
      sendBtn.onclick = sendMessage;
      input.onkeydown = (ev) => {
        if (ev.key === 'Enter' && !ev.shiftKey) {
          ev.preventDefault();
          sendMessage();
        }
      };
    }

    q('[data-theme-set]').forEach((b) => {
      b.onclick = () => {
        applyTheme(b.dataset.themeSet);
        q('[data-theme-set]').forEach((btn) => btn.classList.toggle('on', btn === b));
      };
    });

    const exportBtn = document.getElementById('btn-export');
    if (exportBtn) {
      exportBtn.onclick = () => {
        try {
          const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `escalas-midia-backup-${hoje()}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          window.setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast('Backup exportado.', { type: 'ok' });
        } catch (_) {
          showToast('Não foi possível exportar o backup.', { type: 'err' });
        }
      };
    }

    const importBtn = document.getElementById('btn-import');
    const importInput = document.getElementById('import-file');
    if (importBtn && importInput) {
      importBtn.onclick = () => importInput.click();
      importInput.onchange = async () => {
        const file = importInput.files && importInput.files[0];
        if (!file) return;
        try {
          const text = await file.text();
          const parsed = normalizeState(JSON.parse(text));
          if (!parsed) {
            showToast('Arquivo de backup inválido.', { type: 'err' });
            importInput.value = '';
            return;
          }
          S = parsed;
          editingId = null;
          save();
          render();
          showToast('Backup importado com sucesso.', { type: 'ok' });
        } catch (_) {
          showToast('Não foi possível ler o arquivo JSON.', { type: 'err' });
        } finally {
          importInput.value = '';
        }
      };
    }

    const changePwBtn = document.getElementById('btn-change-pw');
    if (changePwBtn) changePwBtn.onclick = openPasswordModal;

    const sairBtn = document.getElementById('sair');
    if (sairBtn) {
      sairBtn.onclick = () => {
        me = null;
        pendingLeaderId = null;
        editingId = null;
        err = '';
        storageRemove(sessionStorage, SESSION_KEY);
        render();
        window.scrollTo(0, 0);
      };
    }
  }

  // ---------- Service Worker Registration ----------
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    if (window.location.protocol !== 'https:' && !isLocalhost) return;

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then((reg) => {
          reg.addEventListener('updatefound', () => {
            const worker = reg.installing;
            if (!worker) return;
            worker.addEventListener('statechange', () => {
              if (worker.state === 'installed' && navigator.serviceWorker.controller) {
                showToast('Nova versão pronta.', {
                  actionLabel: 'Atualizar',
                  duration: 0,
                  onAction: () => {
                    let reloaded = false;
                    navigator.serviceWorker.addEventListener('controllerchange', () => {
                      if (reloaded) return;
                      reloaded = true;
                      window.location.reload();
                    });
                    worker.postMessage({ type: 'SKIP_WAITING' });
                  }
                });
              }
            });
          });
        })
        .catch(() => {
          // Falha silenciosa caso o ambiente bloqueie Service Workers
        });
    });
  }

  applyTheme(themeMode);
  render();
  registerSW();
})();
