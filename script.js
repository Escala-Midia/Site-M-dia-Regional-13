const PEOPLE = [
  { id: 'luan', nome: 'Luan', cor: '#6d55e0', lider: true, sub: 'Líder da mídia · sede regional' },
  { id: 'julia', nome: 'Julia', cor: '#c0507a' },
  { id: 'miqueias', nome: 'Miquéias', cor: '#2f8f83' },
  { id: 'esther', nome: 'Esther', cor: '#d1723a' },
  { id: 'giovanna', nome: 'Giovanna', cor: '#3b7bd4' }
];
const SENHA_LIDER = 'GABILOVE';
const FUNCOES = ['Telão', 'Câmera', 'Fotografia', 'Stories', 'Transmissão'];
const DEPTS = ['Louvor', 'Infantil', 'Jovens', 'Outro'];
const KEY = 'escalas_midia_v1';
const MAX_CHAT = 100;

const P = id => PEOPLE.find(p => p.id === id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Data local (evita erro de fuso horário UTC após as 21h no Brasil)
const isoLocal = d => {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};
const off = n => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return isoLocal(d);
};
const hoje = () => isoLocal(new Date());
const mesAtual = () => hoje().slice(0, 7);

function seed() {
  let id = 0;
  const e = (n, culto, as) => ({
    id: ++id,
    date: off(n),
    time: '18:30',
    culto,
    dept: 'Louvor',
    songs: [],
    assign: as.map(([who, role, status]) => ({ who, role, status }))
  });
  return {
    escalas: [
      e(-28, 'Culto da Família', [['julia', 'Telão', 'ok'], ['esther', 'Câmera', 'ok']]),
      e(-21, 'Culto da Família', [['julia', 'Câmera', 'ok'], ['luan', 'Telão', 'ok']]),
      e(-14, 'Culto da Família', [['julia', 'Stories', 'ok'], ['esther', 'Telão', 'ok'], ['giovanna', 'Fotografia', 'ok']]),
      e(-7, 'Culto da Família', [['luan', 'Telão', 'ok'], ['esther', 'Câmera', 'ok'], ['miqueias', 'Stories', 'ok']]),
      e(4, 'Culto da Família', [['luan', 'Telão', 'pending'], ['julia', 'Câmera', 'pending']]),
      e(11, 'Culto da Família', [['esther', 'Telão', 'pending'], ['miqueias', 'Câmera', 'pending']])
    ],
    chat: [],
    nid: 20
  };
}

let S;
try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!S || !S.escalas) S = seed();

let me = null;
let tab = 'home';
let err = '';
let pendLoginId = null;
let rankFiltro = 'mes'; // 'mes' | 'todos'
let editingId = null;
let modalResp = null; // { id, index }

try { me = sessionStorage.getItem('me_midia'); } catch (e) {}
if (me && !P(me)) me = null;

const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
};

const fdata = s => {
  const [y, m, d] = s.split('-');
  const dia = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][new Date(+y, +m - 1, +d).getDay()];
  return { d, m, y, dia };
};

const av = (p, sz) => `<span class="av" style="background:${p.cor}${sz ? `;width:${sz}px;height:${sz}px` : ''}" aria-hidden="true">${esc(p.nome[0])}</span>`;
const sorted = () => [...S.escalas].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
const futuras = () => sorted().filter(e => e.date >= hoje());

function ranking() {
  const c = {};
  PEOPLE.forEach(p => { c[p.id] = 0; });
  const h = hoje();
  const m = mesAtual();
  S.escalas
    .filter(e => e.date < h && (rankFiltro === 'todos' || e.date.slice(0, 7) === m))
    .forEach(e => e.assign.forEach(a => {
      if (a.status === 'ok' && c[a.who] !== undefined) c[a.who]++;
    }));
  return PEOPLE.map(p => ({ p, n: c[p.id] })).sort((a, b) => b.n - a.n || a.p.nome.localeCompare(b.p.nome));
}

function statusPill(a, eId, i, allowChange) {
  const eu = a.who === me;
  if (eu && allowChange) {
    if (a.status === 'ok') return `<button class="pill ok pill-btn" data-resp="${eId}:${i}" title="Toque para alterar">Confirmado</button>`;
    if (a.status === 'no') return `<button class="pill no pill-btn" data-resp="${eId}:${i}" title="Toque para alterar">Recusado</button>`;
    return `<button class="pill warn pill-btn" data-resp="${eId}:${i}">Responder</button>`;
  }
  if (a.status === 'ok') return '<span class="pill ok">Confirmado</span>';
  if (a.status === 'no') return '<span class="pill no">Recusado</span>';
  return '<span class="pill">Aguardando</span>';
}

function escalaHTML(e) {
  const f = fdata(e.date);
  const lider = P(me).lider;
  const as = e.assign.map((a, i) => {
    const p = P(a.who);
    if (!p) return '';
    return `<div class="row sp" style="margin-top:8px"><span class="row">${av(p, 30)}<span>${esc(p.nome)} <span class="mut">${esc(a.role)}</span></span></span>${statusPill(a, e.id, i, true)}</div>`;
  }).join('');
  const songs = e.songs && e.songs.length
    ? `<div class="mut" style="margin-top:10px">Músicas · ${esc(e.dept)}</div><ul class="songs">${e.songs.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`
    : `<div class="mut" style="margin-top:10px">Departamento: ${esc(e.dept)}</div>`;
  const actions = lider
    ? `<div class="escala-actions"><button class="btn2 btn-sm" data-edit="${e.id}">Editar</button><button class="btn-danger" data-del="${e.id}">Excluir</button></div>`
    : '';
  return `<div class="item" style="align-items:flex-start"><div class="date"><span class="mut">${f.dia}</span><b>${f.d}</b></div><div style="flex:1"><div style="font-weight:600">${esc(e.culto)}</div><div class="mut">${f.d}/${f.m} às ${esc(e.time)}</div>${as}${songs}${actions}</div></div>`;
}

function home() {
  const proximas = futuras().filter(e => e.assign.some(a => a.who === me));
  const lista = proximas.length
    ? proximas.map(e => {
        const idx = e.assign.findIndex(x => x.who === me);
        const a = e.assign[idx];
        const f = fdata(e.date);
        return `<div class="item"><div class="date"><span class="mut">${f.dia}</span><b>${f.d}</b></div><div style="flex:1"><div style="font-weight:600">${esc(e.culto)}</div><div class="mut">${f.d}/${f.m} · ${esc(e.time)} · ${esc(a.role)}</div></div>${statusPill(a, e.id, idx, true)}</div>`;
      }).join('')
    : '<p class="mut">Nenhuma escala para você por enquanto.</p>';

  const r = ranking();
  const [a, b, c] = [r[1], r[0], r[2]];
  const alt = n => Math.max(50, 50 + n * 16);
  const pod = (x, cor, pos) => `<div class="pod">${av(x.p)}<div style="font-weight:600">${esc(x.p.nome)}</div><div class="mut">${x.n} ${x.n === 1 ? 'escala' : 'escalas'}</div><div class="bar" style="height:${alt(x.n)}px;background:linear-gradient(${cor},rgba(0,0,0,0.05))">${pos}</div></div>`;

  return `<h1>Olá, ${esc(P(me).nome)}</h1>
    <section class="card">
      <h2>Próximas escalas</h2>
      ${lista}
      <button class="btn2" style="width:100%;margin-top:8px" data-tab="agenda">Ver agenda</button>
    </section>
    <section class="card">
      <h2>Ranking</h2>
      <div class="filter-row">
        <button data-rfilter="mes" class="${rankFiltro === 'mes' ? 'on' : ''}">Este mês</button>
        <button data-rfilter="todos" class="${rankFiltro === 'todos' ? 'on' : ''}">Geral</button>
      </div>
      <div class="podium">${pod(a, 'var(--sil)', 2)}${pod(b, 'var(--gold)', 1)}${pod(c, 'var(--bro)', 3)}</div>
      ${r.slice(3).map((x, i) => `<div class="item row"><span class="mut">${i + 4}</span>${av(x.p, 34)}<span style="flex:1">${esc(x.p.nome)}</span><span class="mut">${x.n} ${x.n === 1 ? 'escala' : 'escalas'}</span></div>`).join('')}
      <p class="mut" style="margin:10px 0 0">Conta cada escala confirmada que já aconteceu.</p>
    </section>`;
}

function agenda() {
  const lider = P(me).lider;
  const ed = editingId ? S.escalas.find(x => x.id === editingId) : null;
  const assignMap = {};
  if (ed) ed.assign.forEach(a => { assignMap[a.who] = a.role; });

  const form = lider
    ? `<section class="card">
        <h2>${ed ? 'Editar escala' : 'Criar escala'}</h2>
        <label for="f-date">Dia</label>
        <input type="date" id="f-date" min="${ed ? '' : hoje()}" value="${ed ? esc(ed.date) : ''}">
        <label for="f-time">Horário</label>
        <input type="time" id="f-time" value="${ed ? esc(ed.time) : '18:30'}">
        <label for="f-culto">Nome do culto</label>
        <input id="f-culto" placeholder="Culto da Família" value="${ed ? esc(ed.culto) : ''}">
        <label for="f-dept">Departamento</label>
        <select id="f-dept">${DEPTS.map(d => `<option ${ed && ed.dept === d ? 'selected' : ''}>${d}</option>`).join('')}</select>
        <label for="f-songs">Músicas (uma por linha)</label>
        <textarea id="f-songs">${ed && ed.songs ? esc(ed.songs.join('\n')) : ''}</textarea>
        <label>Quem vai servir</label>
        ${PEOPLE.map(p => {
          const checked = assignMap[p.id] ? 'checked' : '';
          const role = assignMap[p.id] || FUNCOES[0];
          return `<div class="row" style="margin-bottom:6px">
            <label class="row" style="margin:0;flex:1;color:var(--tx)">
              <input type="checkbox" style="width:auto" data-who="${p.id}" ${checked}>${esc(p.nome)}
            </label>
            <select data-role="${p.id}" style="width:130px">${FUNCOES.map(f => `<option ${role === f ? 'selected' : ''}>${f}</option>`).join('')}</select>
          </div>`;
        }).join('')}
        <div class="err" id="err">${esc(err)}</div>
        <button class="btn" id="criar">${ed ? 'Salvar alterações' : 'Criar escala'}</button>
        ${ed ? '<button class="btn2" style="width:100%;margin-top:8px" id="cancel-edit">Cancelar edição</button>' : ''}
      </section>`
    : '';

  const todas = futuras().map(e => escalaHTML(e)).join('') || `<p class="mut">Nenhuma escala marcada. ${lider ? 'Crie a primeira acima.' : ''}</p>`;
  return `<h1>Agenda</h1>${form}<section class="card"><h2>Próximos cultos</h2>${todas}</section>`;
}

function chat() {
  const m = S.chat.map((x, idx) => {
    const p = P(x.who);
    if (!p) return '';
    const h = new Date(x.t);
    const podeApagar = x.who === me || P(me).lider;
    const delBtn = podeApagar ? `<button class="msg-del" data-delmsg="${idx}" title="Apagar mensagem" aria-label="Apagar mensagem">Apagar</button>` : '';
    return `<div class="msg ${x.who === me ? 'me' : ''}">
      <div class="msg-head">
        <small>${esc(p.nome)} · ${h.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })} ${h.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</small>
        ${delBtn}
      </div>
      ${esc(x.text)}
    </div>`;
  }).join('') || '<p class="mut">Sem mensagens ainda. Escreva a primeira.</p>';

  return `<h1>Chat</h1>
    <div class="chat" id="chat-list">${m}</div>
    <div class="send">
      <input id="msg" placeholder="Mensagem" aria-label="Mensagem">
      <button class="btn" id="enviar">Enviar</button>
    </div>`;
}

function perfil() {
  const p = P(me);
  return `<h1>Perfil</h1>
    <section class="card row">${av(p, 56)}<div><div style="font-weight:600">${esc(p.nome)}</div><div class="mut">${esc(p.sub || 'Ministério de Mídias Sociais')}</div></div></section>
    <button class="btn2" style="width:100%" id="sair">Trocar de pessoa</button>`;
}

function login() {
  if (pendLoginId) {
    const p = P(pendLoginId);
    return `<h1>${esc(p.nome)}</h1>
      <p class="mut">${esc(p.sub || '')}</p>
      <label for="pw">Senha</label>
      <input type="password" id="pw" autocomplete="off">
      <div class="err" id="err">${esc(err)}</div>
      <button class="btn" id="entrar">Entrar</button>
      <button class="btn2" style="width:100%;margin-top:10px" id="voltar">Voltar</button>`;
  }
  return `<h1>Quem é você?</h1>
    <div class="who">
      ${PEOPLE.map(p => `<button data-pick="${p.id}">${av(p)}<span><b>${esc(p.nome)}</b>${p.sub ? `<br><span class="mut">${esc(p.sub)}</span>` : ''}</span></button>`).join('')}
    </div>`;
}

function modalHTML() {
  if (!modalResp) return '';
  const e = S.escalas.find(x => x.id === modalResp.id);
  if (!e) return '';
  const a = e.assign[modalResp.index];
  if (!a) return '';
  const f = fdata(e.date);
  return `<div class="modal-backdrop" id="modal-bg">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <h2 id="modal-title">${esc(e.culto)}</h2>
      <p class="mut" style="margin:4px 0 0">${f.dia}, ${f.d}/${f.m} às ${esc(e.time)} · ${esc(a.role)}</p>
      <p style="margin:12px 0 0">Você vai poder cumprir essa escala?</p>
      <div class="modal-actions">
        <button class="btn" id="m-ok">Confirmar presença</button>
        <button class="btn-danger" style="padding:12px;font-size:15px;border-radius:16px" id="m-no">Recusar escala</button>
        <button class="btn2" id="m-cancel">Fechar</button>
      </div>
    </div>
  </div>`;
}

function render(focusId) {
  const app = document.getElementById('app');
  if (!me) {
    app.className = '';
    app.innerHTML = login();
    bind();
    if (focusId) {
      const el = document.getElementById(focusId);
      if (el) el.focus();
    }
    return;
  }
  app.className = tab === 'chat' ? 'chat-page' : '';
  const body = { home, agenda, chat, perfil }[tab]();
  const nav = `<nav class="tabs" aria-label="Seções">${[['home', 'Home'], ['agenda', 'Agenda'], ['chat', 'Chat'], ['perfil', 'Perfil']].map(([k, l]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</nav>`;
  app.innerHTML = body + nav + modalHTML();
  bind();
  if (focusId) {
    const el = document.getElementById(focusId);
    if (el) el.focus();
  }
}

function go(t) {
  tab = t;
  err = '';
  editingId = null;
  modalResp = null;
  render();
  if (t === 'chat') {
    requestAnimationFrame(() => window.scrollTo(0, document.body.scrollHeight));
  } else {
    window.scrollTo(0, 0);
  }
}

function bind() {
  const q = s => document.querySelectorAll(s);

  q('[data-tab]').forEach(b => { b.onclick = () => go(b.dataset.tab); });

  q('[data-rfilter]').forEach(b => {
    b.onclick = () => {
      rankFiltro = b.dataset.rfilter;
      render();
    };
  });

  q('[data-pick]').forEach(b => {
    b.onclick = () => {
      const p = P(b.dataset.pick);
      if (p.lider) {
        pendLoginId = p.id;
        err = '';
        render('pw');
      } else {
        entrar(p.id);
      }
    };
  });

  const v = document.getElementById('voltar');
  if (v) v.onclick = () => { pendLoginId = null; err = ''; render(); };

  const en = document.getElementById('entrar');
  if (en) {
    const tentar = () => {
      const pw = document.getElementById('pw');
      if (pw.value === SENHA_LIDER) {
        const id = pendLoginId;
        pendLoginId = null;
        entrar(id);
      } else {
        err = 'Senha incorreta.';
        document.getElementById('err').textContent = err;
        pw.select();
        pw.focus();
      }
    };
    en.onclick = tentar;
    document.getElementById('pw').onkeydown = e => { if (e.key === 'Enter') tentar(); };
  }

  q('[data-resp]').forEach(b => {
    b.onclick = () => {
      const [id, i] = b.dataset.resp.split(':');
      modalResp = { id: Number(id), index: Number(i) };
      render();
    };
  });

  const mBg = document.getElementById('modal-bg');
  if (mBg) {
    mBg.onclick = e => { if (e.target === mBg) { modalResp = null; render(); } };
    document.getElementById('m-cancel').onclick = () => { modalResp = null; render(); };
    document.getElementById('m-ok').onclick = () => {
      const e = S.escalas.find(x => x.id === modalResp.id);
      if (e && e.assign[modalResp.index]) e.assign[modalResp.index].status = 'ok';
      modalResp = null;
      save();
      render();
    };
    document.getElementById('m-no').onclick = () => {
      const e = S.escalas.find(x => x.id === modalResp.id);
      if (e && e.assign[modalResp.index]) e.assign[modalResp.index].status = 'no';
      modalResp = null;
      save();
      render();
    };
  }

  q('[data-edit]').forEach(b => {
    b.onclick = () => {
      editingId = Number(b.dataset.edit);
      err = '';
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });

  const cancelEdit = document.getElementById('cancel-edit');
  if (cancelEdit) {
    cancelEdit.onclick = () => {
      editingId = null;
      err = '';
      render();
    };
  }

  q('[data-del]').forEach(b => {
    b.onclick = () => {
      const id = Number(b.dataset.del);
      if (confirm('Tem certeza que deseja excluir esta escala?')) {
        S.escalas = S.escalas.filter(x => x.id !== id);
        if (editingId === id) editingId = null;
        save();
        render();
      }
    };
  });

  const cr = document.getElementById('criar');
  if (cr) {
    cr.onclick = () => {
      const d = document.getElementById('f-date').value;
      const t = document.getElementById('f-time').value;
      const c = document.getElementById('f-culto').value.trim();
      const dept = document.getElementById('f-dept').value;
      const as = [...q('[data-who]')].filter(x => x.checked).map(x => ({
        who: x.dataset.who,
        role: document.querySelector(`[data-role="${x.dataset.who}"]`).value,
        status: 'pending'
      }));

      if (!d || !t || !c) {
        err = 'Preencha dia, horário e nome do culto.';
        document.getElementById('err').textContent = err;
        return;
      }
      if (!as.length) {
        err = 'Escolha pelo menos uma pessoa para servir.';
        document.getElementById('err').textContent = err;
        return;
      }
      const duplicada = S.escalas.some(x => x.id !== editingId && x.date === d && x.time === t && x.culto.toLowerCase() === c.toLowerCase());
      if (duplicada) {
        err = 'Já existe uma escala com esse mesmo culto, dia e horário.';
        document.getElementById('err').textContent = err;
        return;
      }

      const songs = document.getElementById('f-songs').value.split('\n').map(s => s.trim()).filter(Boolean);

      if (editingId) {
        const alvo = S.escalas.find(x => x.id === editingId);
        if (alvo) {
          // Mantém status anterior se a pessoa já estava escalada
          const oldStatus = {};
          alvo.assign.forEach(a => { oldStatus[a.who] = a.status; });
          alvo.date = d;
          alvo.time = t;
          alvo.culto = c;
          alvo.dept = dept;
          alvo.songs = songs;
          alvo.assign = as.map(a => ({ ...a, status: oldStatus[a.who] || 'pending' }));
        }
        editingId = null;
      } else {
        S.escalas.push({ id: ++S.nid, date: d, time: t, culto: c, dept, songs, assign: as });
      }
      save();
      err = '';
      render();
    };
  }

  const en2 = document.getElementById('enviar');
  if (en2) {
    const m = document.getElementById('msg');
    const enviarMsg = () => {
      const x = m.value.trim();
      if (!x) return;
      S.chat.push({ who: me, text: x, t: Date.now() });
      if (S.chat.length > MAX_CHAT) S.chat = S.chat.slice(-MAX_CHAT);
      save();
      render('msg');
      requestAnimationFrame(() => window.scrollTo(0, document.body.scrollHeight));
    };
    en2.onclick = enviarMsg;
    m.onkeydown = e => { if (e.key === 'Enter') enviarMsg(); };
  }

  q('[data-delmsg]').forEach(b => {
    b.onclick = () => {
      const idx = Number(b.dataset.delmsg);
      S.chat.splice(idx, 1);
      save();
      render();
    };
  });

  const sa = document.getElementById('sair');
  if (sa) {
    sa.onclick = () => {
      me = null;
      pendLoginId = null;
      editingId = null;
      modalResp = null;
      try { sessionStorage.removeItem('me_midia'); } catch (e) {}
      render();
    };
  }
}

function entrar(id) {
  me = id;
  tab = 'home';
  err = '';
  try { sessionStorage.setItem('me_midia', id); } catch (e) {}
  render();
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

render();
