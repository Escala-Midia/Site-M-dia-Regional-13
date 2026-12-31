/* Escalas da Mídia — Configuração do Supabase (v4.5.2 | JWT Refresh + 401 Retry + PKCE + Timeout 25s) */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://jvhhrigvhlezhvealrid.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_qHbG41wXazyM9wU29HCe-A_xahea-8T';
  var TABLE = 'app_state';
  var ROW_ID = 'main';

  /* Login 100% exclusivo via Google Auth (opção provisória removida). */
  var GOOGLE_AUTH_STRICT = true;
  var REQUEST_TIMEOUT_MS = 25000;

  var authClient = null;
  var cachedAccessToken = '';

  function cleanUrl(url) {
    return String(url || '')
      .trim()
      .replace(/\/rest\/v1\/?$/i, '')
      .replace(/\/+$/, '');
  }

  function isConfigured() {
    var u = cleanUrl(SUPABASE_URL);
    var k = String(SUPABASE_ANON_KEY || '').trim();
    return Boolean(u && k && /^https:\/\/.+\.supabase\.co$/i.test(u));
  }

  function fetchWithTimeout(url, options) {
    var opts = Object.assign({}, options || {});
    if (typeof AbortController !== 'function') return fetch(url, opts);
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, REQUEST_TIMEOUT_MS);
    opts.signal = ctrl.signal;
    return fetch(url, opts).finally(function () { clearTimeout(timer); });
  }

  async function resolveAuthToken(forceRefresh) {
    var client = getAuthClient();
    if (!client) return '';
    try {
      if (forceRefresh) {
        var ref = await client.auth.refreshSession();
        var refTok = ref && ref.data && ref.data.session ? ref.data.session.access_token : '';
        cachedAccessToken = refTok || '';
        return cachedAccessToken;
      }
      var res = await client.auth.getSession();
      var session = res && res.data ? res.data.session : null;
      if (!session || !session.access_token) {
        cachedAccessToken = '';
        return '';
      }
      var nowSec = Math.floor(Date.now() / 1000);
      if (session.expires_at && session.expires_at - nowSec < 60) {
        var renewed = await client.auth.refreshSession();
        var newTok = renewed && renewed.data && renewed.data.session ? renewed.data.session.access_token : '';
        cachedAccessToken = newTok || session.access_token;
        return cachedAccessToken;
      }
      cachedAccessToken = session.access_token;
      return cachedAccessToken;
    } catch (_) {
      cachedAccessToken = '';
      return '';
    }
  }

  async function headers(extra, forceRefresh) {
    var key = String(SUPABASE_ANON_KEY || '').trim();
    var bearer = await resolveAuthToken(forceRefresh);
    var base = {
      'apikey': key,
      'Content-Type': 'application/json'
    };
    if (bearer && bearer.split('.').length === 3) {
      base['Authorization'] = 'Bearer ' + bearer;
    }
    if (extra) {
      Object.keys(extra).forEach(function (k) { base[k] = extra[k]; });
    }
    return base;
  }

  async function fetchAuthed(url, makeOptions) {
    var res = await fetchWithTimeout(url, makeOptions(await headers(null, false)));
    if (res.status === 401) {
      var refreshedHeaders = await headers(null, true);
      if (refreshedHeaders.Authorization) {
        res = await fetchWithTimeout(url, makeOptions(refreshedHeaders));
      }
    }
    return res;
  }

  async function readError(res) {
    var txt = await res.text().catch(function () { return ''; });
    return { ok: false, error: 'HTTP ' + res.status + (txt ? ': ' + txt.slice(0, 120) : '') };
  }

  function networkError(err) {
    if (err && err.name === 'AbortError') return { ok: false, error: 'Tempo limite esgotado (25s)' };
    return { ok: false, error: (err && err.message) ? err.message : 'Falha de rede' };
  }

  function rowUrl(query) {
    return cleanUrl(SUPABASE_URL) + '/rest/v1/' + TABLE + '?' + query;
  }

  async function selectRow(columns) {
    var res = await fetchAuthed(
      rowUrl('id=eq.' + encodeURIComponent(ROW_ID) + '&select=' + columns),
      function (hdrs) { return { method: 'GET', headers: hdrs, cache: 'no-store' }; }
    );
    if (!res.ok) return { error: await readError(res) };
    var rows = await res.json();
    return { row: Array.isArray(rows) && rows.length ? rows[0] : null };
  }

  async function pullState() {
    if (!isConfigured()) return { ok: false, reason: 'not_configured' };
    try {
      var result = await selectRow('payload,updated_at');
      if (result.error) return result.error;
      var row = result.row;
      var empty = !row || !row.payload || Object.keys(row.payload).length === 0;
      return {
        ok: true,
        exists: Boolean(row),
        empty: empty,
        payload: empty ? null : row.payload,
        updatedAt: row ? row.updated_at : undefined
      };
    } catch (err) {
      return networkError(err);
    }
  }

  async function pullVersion() {
    if (!isConfigured()) return { ok: false, reason: 'not_configured' };
    try {
      var result = await selectRow('updated_at');
      if (result.error) return result.error;
      return { ok: true, updatedAt: result.row ? result.row.updated_at : undefined };
    } catch (err) {
      return networkError(err);
    }
  }

  /* expectedVersion: updated_at lido da linha; undefined quando a linha ainda não existe */
  async function pushState(state, expectedVersion) {
    if (!isConfigured()) return { ok: false, reason: 'not_configured' };
    try {
      var isNew = expectedVersion === undefined;
      var body = { payload: state, updated_at: new Date().toISOString() };
      var query;
      if (isNew) {
        body.id = ROW_ID;
        query = 'on_conflict=id&select=updated_at';
      } else {
        query = 'id=eq.' + encodeURIComponent(ROW_ID) + '&updated_at=' +
          (expectedVersion === null ? 'is.null' : 'eq.' + encodeURIComponent(expectedVersion)) +
          '&select=updated_at';
      }
      var prefer = (isNew ? 'resolution=ignore-duplicates,' : '') + 'return=representation';
      var res = await fetchAuthed(rowUrl(query), function (hdrs) {
        hdrs['Prefer'] = prefer;
        return { method: isNew ? 'POST' : 'PATCH', headers: hdrs, body: JSON.stringify(body) };
      });
      if (!res.ok) return await readError(res);
      var rows = await res.json();
      if (!Array.isArray(rows) || !rows.length) return { ok: false, conflict: true, error: 'Conflito de versão' };
      return { ok: true, updatedAt: rows[0].updated_at };
    } catch (err) {
      return networkError(err);
    }
  }

  /* ---- Autenticação Google via Supabase Auth ---- */
  function getAuthClient() {
    if (authClient) return authClient;
    if (!isConfigured()) return null;
    if (!window.supabase || typeof window.supabase.createClient !== 'function') return null;
    authClient = window.supabase.createClient(cleanUrl(SUPABASE_URL), String(SUPABASE_ANON_KEY || '').trim(), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce'
      }
    });
    return authClient;
  }

  function isAuthAvailable() {
    return Boolean(getAuthClient());
  }

  function extractUserInfo(session) {
    if (!session || !session.user) return null;
    var u = session.user;
    var meta = u.user_metadata || {};
    var email = String(u.email || meta.email || '').trim().toLowerCase();
    if (!email) return null;
    var name = String(meta.full_name || meta.name || email.split('@')[0] || 'Membro').trim().slice(0, 60);
    var avatar = String(meta.avatar_url || meta.picture || '').trim();
    return {
      id: String(u.id || ''),
      email: email,
      name: name,
      avatar: avatar
    };
  }

  async function getSession() {
    var client = getAuthClient();
    if (!client) return { ok: false, reason: 'sdk_unavailable', session: null, user: null };
    try {
      var res = await client.auth.getSession();
      if (res.error) return { ok: false, error: res.error.message || 'Erro ao verificar sessão', session: null, user: null };
      var session = res.data ? res.data.session : null;
      cachedAccessToken = (session && session.access_token) ? session.access_token : '';
      return { ok: true, session: session, user: extractUserInfo(session) };
    } catch (err) {
      return Object.assign({ session: null, user: null }, networkError(err));
    }
  }

  async function signInWithGoogle() {
    var client = getAuthClient();
    if (!client) {
      return { ok: false, error: 'SDK do Supabase indisponível. Verifique sua conexão e recarregue a página.' };
    }
    try {
      var redirectTo = window.location.origin + window.location.pathname;
      var res = await client.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectTo,
          queryParams: { prompt: 'select_account' }
        }
      });
      if (res.error) return { ok: false, error: res.error.message || 'Falha ao iniciar login com Google' };
      return { ok: true, data: res.data };
    } catch (err) {
      return networkError(err);
    }
  }

  async function signOut() {
    var client = getAuthClient();
    if (!client) return { ok: true };
    try {
      var res = await client.auth.signOut();
      cachedAccessToken = '';
      if (res.error) return { ok: false, error: res.error.message || 'Erro ao sair da conta Google' };
      return { ok: true };
    } catch (err) {
      return networkError(err);
    }
  }

  function onAuthStateChange(callback) {
    var client = getAuthClient();
    if (!client || typeof callback !== 'function') return null;
    var sub = client.auth.onAuthStateChange(function (event, session) {
      cachedAccessToken = (session && session.access_token) ? session.access_token : '';
      callback(event, session, extractUserInfo(session));
    });
    return sub && sub.data ? sub.data.subscription : null;
  }

  window.SUPABASE_SYNC = {
    isConfigured: isConfigured,
    pullState: pullState,
    pullVersion: pullVersion,
    pushState: pushState
  };

  function readOAuthErrorFromUrl() {
    try {
      var u = new URL(window.location.href);
      var h = new URLSearchParams((u.hash || '').replace(/^#/, ''));
      var desc = u.searchParams.get('error_description') || h.get('error_description') || '';
      var code = u.searchParams.get('error') || h.get('error') || '';
      if (!desc && !code) return '';
      return String(desc || code).replace(/\+/g, ' ').trim();
    } catch (_) {
      return '';
    }
  }

  window.SUPABASE_AUTH = {
    strictMode: GOOGLE_AUTH_STRICT,
    isAvailable: isAuthAvailable,
    getSession: getSession,
    signInWithGoogle: signInWithGoogle,
    signOut: signOut,
    onAuthStateChange: onAuthStateChange,
    extractUserInfo: extractUserInfo,
    readOAuthErrorFromUrl: readOAuthErrorFromUrl
  };
})();