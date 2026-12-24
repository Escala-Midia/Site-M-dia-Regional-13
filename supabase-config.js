/* Escalas da Mídia — Configuração do Supabase (v4.2.0) */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://jvhhrigvhlezhvealrid.supabase.co';
  var SUPABASE_ANON_KEY = 'sb_publishable_qHbG41wXazyM9wU29HCe-A_xahea-8T';
  var TABLE = 'app_state';
  var ROW_ID = 'main';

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

  function headers(extra) {
    var key = String(SUPABASE_ANON_KEY || '').trim();
    var base = {
      'apikey': key,
      'Authorization': 'Bearer ' + key,
      'Content-Type': 'application/json'
    };
    if (extra) {
      Object.keys(extra).forEach(function (k) { base[k] = extra[k]; });
    }
    return base;
  }

  async function readError(res) {
    var txt = await res.text().catch(function () { return ''; });
    return { ok: false, error: 'HTTP ' + res.status + (txt ? ': ' + txt.slice(0, 120) : '') };
  }

  function networkError(err) {
    return { ok: false, error: (err && err.message) ? err.message : 'Falha de rede' };
  }

  function rowUrl(query) {
    return cleanUrl(SUPABASE_URL) + '/rest/v1/' + TABLE + '?' + query;
  }

  async function selectRow(columns) {
    var res = await fetch(rowUrl('id=eq.' + encodeURIComponent(ROW_ID) + '&select=' + columns), {
      method: 'GET',
      headers: headers(),
      cache: 'no-store'
    });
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
      var res = await fetch(rowUrl(query), {
        method: isNew ? 'POST' : 'PATCH',
        headers: headers({ 'Prefer': (isNew ? 'resolution=ignore-duplicates,' : '') + 'return=representation' }),
        body: JSON.stringify(body)
      });
      if (!res.ok) return await readError(res);
      var rows = await res.json();
      if (!Array.isArray(rows) || !rows.length) return { ok: false, conflict: true, error: 'Conflito de versão' };
      return { ok: true, updatedAt: rows[0].updated_at };
    } catch (err) {
      return networkError(err);
    }
  }

  window.SUPABASE_SYNC = {
    isConfigured: isConfigured,
    pullState: pullState,
    pullVersion: pullVersion,
    pushState: pushState
  };
})();
