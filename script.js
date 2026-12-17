/* Escalas da Mídia - script.js completo e corrigido */

const APP_V = '1.0.2';
const KEY = 'escalas_midia_state_v1';
const MS = localStorage;
const GOOGLE_CLIENT_ID = 'gocspx-jxxbzq4amhvkeqdmswy32_5_bj03744702271121-qgca995douap8s0ej8piashm1etq602j.apps.googleusercontent.com';
const SB = '';
const SBKEY = '';

let online = navigator.onLine;
let busy = false;
let dip = null;
let S = {};
let PEOPLE = [];
let me = null;
let pend = null;
let err = '';
let tab = 'home';
let per = 7;
let selDay = null;
let cm = new Date();

function base() {
  return {
    pessoas: [],
    senhas: {},
    escalas: [],
    avisos: [],
    pedidos: [],
    sugestoes: [],
    chat: [],
    disp: {}
  };
}

function seed() {
  const hoje = new Date();
  const fmt = d => d.toISOString().slice(0, 10);
  const d1 = new Date(hoje); d1.setDate(hoje.getDate() + 2);
  const d2 = new Date(hoje); d2.setDate(hoje.getDate() + 6);
  return Object.assign(base(), {
    pessoas: [
      { id: 'p1', nome: 'Lucas Silva', apelido: 'Lucas', email: '', funcao: 'Projeção', foto: '' },
      { id: 'p2', nome: 'Ana Souza', apelido: 'Ana', email: '', funcao: 'Câmera', foto: '' },
      { id: 'p3', nome: 'Mateus Lima', apelido: 'Mateus', email: '', funcao: 'Transmissão', foto: '' },
      { id: 'p4', nome: 'Julia Costa', apelido: 'Julia', email: '', funcao: 'Stories / Fotos', foto: '' }
    ],
    escalas: [
      { id: 'e1', data: fmt(d1), hora: '19:00', titulo: 'Culto de Oração', equipe: ['p1', 'p2'], funcoes: { p1: 'Projeção', p2: 'Câmera' } },
      { id: 'e2', data: fmt(d2), hora: '18:30', titulo: 'Culto de Celebração', equipe: ['p1', 'p3', 'p4'], funcoes: { p1: 'Projeção', p3: 'Transmissão', p4: 'Stories / Fotos' } }
    ],
    avisos: [
      { id: 'a1', titulo: 'Chegar 30 min antes', texto: 'Equipe da mídia precisa chegar 30 minutos antes para passagem de slides e câmera.', autor: 'p1', data: fmt(hoje) }
    ],
    chat: [
      { id: 'c1', autor: 'p1', texto: 'Pessoal, confiram a escala da semana!', hora: '10:00' }
    ]
  });
}

function P(id) {
  return (S.pessoas || []).find(p => p.id === id) || { id, nome: 'Membro', apelido: 'Membro', foto: '' };
}

function dn(p) { return (p && (p.apelido || p.nome)) || ''; }

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[m]));
}

function av(p, sz = 36) {
  if (p && p.foto) {
    return `<span class="av" style="width:${sz}px;height:${sz}px"><img src="${esc(p.foto)}" alt="${esc(dn(p))}"></span>`;
  }
  const init = (dn(p) || '?').slice(0, 1).toUpperCase();
  return `<span class="av" style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.44)}px">${esc(init)}</span>`;
}

function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(c =>
      '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
    ).join(''));
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

function handleGoogleCredential(response) {
  if (!response || !response.credential) {
    err = 'Não foi possível validar o login com o Google.';
    render();
    return;
  }
  const payload = decodeJwtPayload(response.credential);
  if (!payload || !payload.email) {
    err = 'Resposta do Google inválida.';
    render();
    return;
  }
  let user = (S.pessoas || []).find(p => p.email && p.email.toLowerCase() === payload.email.toLowerCase());
  if (!user) {
    user = {
      id: 'g_' + payload.sub,
      nome: payload.name || payload.email.split('@')[0],
      apelido: payload.given_name || (payload.name || '').split(' ')[0],
      email: payload.email,
      foto: payload.picture || '',
      google: true
    };
    S.pessoas = S.pessoas || [];
    S.pessoas.push(user);
    PEOPLE = S.pessoas.filter(p => !p.dev);
    flush();
  } else if (payload.picture && !user.foto) {
    user.foto = payload.picture;
    flush();
  }
  me = user.id;
  pend = null;
  err = '';
  try {
    MS.setItem('me_midia', me);
    localStorage.setItem('google_user_midia', JSON.stringify({
      sub: payload.sub,
      email: payload.email,
      name: payload.name,
      picture: payload.picture
    }));
  } catch (er) {}
  render();
}

function initGoogleSignIn() {
  const container = document.getElementById('google-signin-btn');
  if (!container) return;
  if (!window.google || !google.accounts || !google.accounts.id) {
    return;
  }
  try {
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleGoogleCredential,
      auto_select: false,
      cancel_on_tap_outside: true
    });
    google.accounts.id.renderButton(container, {
      theme: 'filled_black',
      size: 'large',
      shape: 'pill',
      text: 'continue_with',
      locale: 'pt-BR',
      width: 280
    });
  } catch (e) {}
}

function isStandalone() {
  return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

function isB(p) { return false; }
function devMig() {}
function flush() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
function diff() { return { ks: [], cAdd: [] }; }
function poll() {}

const ICO = { cam: '📷', smile: '😀' };
function lu(name, sz = 16) { return `<span style="font-size:${sz}px;line-height:1">•</span>`; }
function cardBday() { return ''; }
function cardBadge() { return ''; }
function cardAniv() { return ''; }
function rkCard() { return ''; }
function rkPts() { return { pts: 0 }; }
function atribCard() { return ''; }
function shareCard() { return ''; }
function musHTML() { return ''; }
function desForm() { return ''; }
function cardDesafios() { return ''; }
function dsL() { return []; }
function dsMeus() { return []; }
function dsFeitos() { return []; }
function pushCard() { return ''; }
function installCard() { return ''; }
function nascCard() { return ''; }

function temaCard() {
  const cor = localStorage.getItem('cor_midia') || 'roxo';
  const cores = [['roxo','#6d55e0'],['verde','#10b981'],['rosa','#ec4899'],['azul','#3b82f6'],['ambar','#f59e0b'],['vermelho','#ef4444']];
  const tema = document.documentElement.dataset.tema || 'dark';
  return `<section class="card">
    <div class="row between"><h2>Aparência</h2><button class="btn2" data-act="tema">${tema === 'light' ? 'Modo Escuro' : 'Modo Claro'}</button></div>
    <div class="cor-grid" style="margin-top:10px">${cores.map(([k,hex]) => `<button class="cor-btn ${cor===k?'on':''}" data-act="cor" data-c="${k}"><span class="swatch" style="background:${hex}"></span>${k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div>
  </section>`;
}

const PT = { desafio: 10 };
const CFG_CAMPOS = [];
function CFG() { return {}; }

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      S = Object.assign(base(), parsed);
    } else {
      S = seed();
      flush();
    }
    PEOPLE = (S.pessoas || []).filter(p => !p.dev);
    const savedMe = MS.getItem('me_midia');
    if (savedMe && (S.pessoas || []).some(p => p.id === savedMe)) {
      me = savedMe;
    }
  } catch (e) {
    S = seed();
    PEOPLE = S.pessoas.filter(p => !p.dev);
  }
}

function fmtDateBR(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return d && m ? `${d}/${m}/${y}` : iso;
}

function downloadICS(escObj) {
  const dt = (escObj.data || '').replace(/-/g, '');
  const hr = (escObj.hora || '19:00').replace(':', '') + '00';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Escalas da Midia//PT-BR',
    'BEGIN:VEVENT',
    `SUMMARY:${escObj.titulo || 'Escala da Mídia'}`,
    `DTSTART:${dt}T${hr}`,
    `DTEND:${dt}T${hr}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('
');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `escala-${escObj.data || 'midia'}.ics`;
  a.click();
}

function login() {
  if (pend) {
    const p = P(pend);
    return `<section class="login-box">
      <h1>Olá, ${esc(dn(p))}</h1>
      <p class="sub">Digite sua senha para entrar</p>
      <input type="password" id="login-pwd" placeholder="Sua senha">
      ${err ? `<p style="color:var(--err);font-size:13px;margin:0;text-align:center">${esc(err)}</p>` : ''}
      <div class="row" style="justify-content:center">
        <button class="btn" data-act="entrar">Entrar</button>
        <button class="btn2" data-act="voltar">Voltar</button>
      </div>
    </section>`;
  }
  return `<section class="login-box">
    <h1>Escalas da Mídia</h1>
    <p class="sub">Escolha seu nome para acessar suas escalas</p>
    <div class="ppl-grid">
      ${PEOPLE.map(p => `<button class="ppl-btn" data-act="pick" data-id="${esc(p.id)}">${av(p, 48)}<span>${esc(dn(p))}</span></button>`).join('')}
    </div>
  </section>`;
}

function home() {
  const user = P(me);
  const minhas = (S.escalas || []).filter(e => (e.equipe || []).includes(me));
  return `<section class="card">
    <div class="row">${av(user, 46)}<div><h2 style="margin:0">Olá, ${esc(dn(user))}!</h2><span class="mut">Você tem ${minhas.length} escala(s)</span></div></div>
  </section>
  <section class="card">
    <h2>Próximas escalas</h2>
    ${(S.escalas || []).length === 0 ? '<p class="mut">Nenhuma escala cadastrada.</p>' : (S.escalas || []).map(e => `
      <div class="item" style="margin-bottom:8px">
        <div class="row between"><strong>${esc(e.titulo)}</strong><span class="badge ${(e.equipe||[]).includes(me)?'ok':''}">${fmtDateBR(e.data)} • ${esc(e.hora)}</span></div>
        <span class="mut">${(e.equipe || []).map(id => `${esc(dn(P(id)))}${e.funcoes && e.funcoes[id] ? ` (${esc(e.funcoes[id])})` : ''}`).join(', ')}</span>
        <div class="row" style="margin-top:6px"><button class="btn2" data-act="ics" data-e="${esc(e.id)}">Salvar no calendário</button></div>
      </div>`).join('')}
  </section>
  <section class="card">
    <h2>Avisos recentes</h2>
    ${(S.avisos || []).slice(0, 2).map(a => `<div class="item" style="margin-bottom:8px"><strong>${esc(a.titulo)}</strong><span class="mut">${esc(a.texto)}</span></div>`).join('') || '<p class="mut">Sem avisos no momento.</p>'}
  </section>`;
}

function escalasV() { return home(); }

function agenda() {
  const year = cm.getFullYear(), month = cm.getMonth();
  const mesNome = cm.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const diasComEscala = new Set((S.escalas || []).map(e => e.data));
  let grid = '';
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    grid += `<button class="cal-d ${diasComEscala.has(iso)?'has':''} ${selDay===iso?'sel':''}" data-act="day" data-d="${iso}">${d}</button>`;
  }
  const doDia = selDay ? (S.escalas || []).filter(e => e.data === selDay) : [];
  return `<section class="card">
    <div class="cal-head">
      <button class="btn2" data-act="mes" data-n="-1">◀</button>
      <strong style="text-transform:capitalize">${esc(mesNome)}</strong>
      <button class="btn2" data-act="mes" data-n="1">▶</button>
    </div>
    <div class="cal-grid">${grid}</div>
  </section>
  <section class="card">
    <h2>${selDay ? `Escalas de ${fmtDateBR(selDay)}` : 'Selecione um dia'}</h2>
    ${doDia.length ? doDia.map(e => `<div class="item"><strong>${esc(e.titulo)}</strong><span class="mut">${esc(e.hora)}</span></div>`).join('') : '<p class="mut">Nenhuma escala para este dia.</p>'}
  </section>`;
}

function avisos() {
  return `<section class="card">
    <h2>Avisos da equipe</h2>
    <div class="row" style="margin-bottom:10px;flex-direction:column;align-items:stretch">
      <input id="av-tit" placeholder="Título do aviso">
      <textarea id="av-txt" rows="2" placeholder="Escreva o aviso..."></textarea>
      <button class="btn" data-act="add-aviso">Publicar aviso</button>
    </div>
    ${(S.avisos || []).map(a => `<div class="item" style="margin-bottom:8px"><strong>${esc(a.titulo)}</strong><span class="mut">${esc(a.texto)}</span><span class="mut" style="font-size:11px">Por ${esc(dn(P(a.autor)))} • ${fmtDateBR(a.data)}</span></div>`).join('') || '<p class="mut">Nenhum aviso.</p>'}
  </section>`;
}

function chat() {
  return `<section class="card">
    <h2>Chat da mídia</h2>
    <div class="chat-list">
      ${(S.chat || []).map(m => `<div class="msg ${m.autor===me?'me':''}"><strong style="font-size:11px">${esc(dn(P(m.autor)))} • ${esc(m.hora||'')}</strong><div>${esc(m.texto)}</div></div>`).join('')}
    </div>
    <div class="row" style="margin-top:10px">
      <input id="chat-in" placeholder="Digite sua mensagem...">
      <button class="btn" data-act="send-chat">Enviar</button>
    </div>
  </section>`;
}

function perfil() {
  const user = P(me);
  return `<section class="card">
    <div class="row">${av(user, 56)}<div><h2 style="margin:0">${esc(user.nome)}</h2><span class="mut">${esc(user.email || user.funcao || 'Equipe de Mídia')}</span></div></div>
    <div style="margin-top:14px"><button class="btn2" data-act="sair">Sair da conta</button></div>
  </section>${temaCard()}`;
}

function pedidos() { return `<section class="card"><h2>Pedidos</h2><p class="mut">Nenhum pedido pendente.</p></section>`; }
function sugestoes() { return `<section class="card"><h2>Sugestões</h2><p class="mut">Em breve.</p></section>`; }
function metricas() { return `<section class="card"><h2>Métricas</h2><p class="mut">Total de escalas: ${(S.escalas||[]).length}</p></section>`; }
function equipe() { return `<section class="card"><h2>Equipe</h2>${PEOPLE.map(p => `<div class="row item" style="margin-bottom:8px;flex-direction:row">${av(p,34)}<strong>${esc(p.nome)}</strong></div>`).join('')}</section>`; }
function gerenciar() { return equipe(); }
function notificacoes() { return `<section class="card"><h2>Notificações</h2><p class="mut">Tudo em dia.</p></section>`; }
function disponibilidade() { return `<section class="card"><h2>Disponibilidade</h2><p class="mut">Configure seus dias disponíveis.</p></section>`; }

function render() {
  const app = document.getElementById('app');
  if (!app) return;
  if (!me) {
    document.body.className = 'lg';
    const googleBox = `<div class="g-login-wrap"><div class="g-login-sep">ou entre com</div><div id="google-signin-btn"></div>${err ? `<p style="color:#ff6b6b;font-size:13px;margin:0">${esc(err)}</p>` : ''}</div>`;
    app.innerHTML = login() + googleBox;
    initGoogleSignIn();
    return;
  }
  document.body.className = '';
  const views = { home, escalas: escalasV, agenda, avisos, pedidos, sugestoes, metricas, equipe, chat, perfil, gerenciar, notificacoes, disponibilidade };
  const body = (views[tab] || home)();
  const top = `<header class="top"><span class="row"><b>Escalas da Mídia</b></span><div class="row" style="gap:6px"><button class="btn2 ib" data-act="go" data-t="perfil" aria-label="Perfil">${av(P(me),30)}</button></div></header>`;
  const tabs = `<nav class="tabs" aria-label="Navegação">${[['home','Início'],['agenda','Agenda'],['avisos','Avisos'],['chat','Chat'],['perfil','Perfil']].map(([k,l])=>`<button class="${tab===k?'on':''}" data-act="go" data-t="${k}">${l}</button>`).join('')}</nav>`;
  app.innerHTML = top + `<div class="pg pg-${tab}">${body}</div>` + tabs;
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  if (act === 'go') { tab = el.dataset.t; render(); }
  else if (act === 'pick') {
    const id = el.dataset.id;
    if (S.senhas && S.senhas[id]) { pend = id; err = ''; render(); }
    else { me = id; try { MS.setItem('me_midia', me); } catch (er) {} render(); }
  }
  else if (act === 'entrar') {
    const pwd = (document.getElementById('login-pwd') || {}).value || '';
    if (S.senhas && S.senhas[pend] === pwd) {
      me = pend; pend = null; err = '';
      try { MS.setItem('me_midia', me); } catch (er) {}
    } else {
      err = 'Senha incorreta.';
    }
    render();
  }
  else if (act === 'voltar') { pend = null; err = ''; render(); }
  else if (act === 'sair') {
    me = null; pend = null;
    try {
      MS.removeItem('me_midia');
      localStorage.removeItem('google_user_midia');
    } catch (er) {}
    if (window.google && google.accounts && google.accounts.id) {
      google.accounts.id.disableAutoSelect();
    }
    render();
  }
  else if (act === 'per') { per = +el.dataset.n; render(); }
  else if (act === 'day') { selDay = selDay === el.dataset.d ? null : el.dataset.d; render(); }
  else if (act === 'mes') { cm.setMonth(cm.getMonth() + (+el.dataset.n)); render(); }
  else if (act === 'cor') {
    const c = el.dataset.c;
    document.documentElement.dataset.cor = c;
    try { localStorage.setItem('cor_midia', c); } catch (er) {}
    render();
  }
  else if (act === 'tema') {
    const next = document.documentElement.dataset.tema === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.tema = next;
    try { localStorage.setItem('tema_midia', next); } catch (er) {}
    render();
  }
  else if (act === 'ics') {
    const escObj = (S.escalas || []).find(x => String(x.id) === String(el.dataset.e));
    if (escObj) downloadICS(escObj);
  }
  else if (act === 'add-aviso') {
    const tit = (document.getElementById('av-tit') || {}).value?.trim();
    const txt = (document.getElementById('av-txt') || {}).value?.trim();
    if (tit && txt) {
      S.avisos = S.avisos || [];
      S.avisos.unshift({ id: 'a' + Date.now(), titulo: tit, texto: txt, autor: me, data: new Date().toISOString().slice(0, 10) });
      flush();
      render();
    }
  }
  else if (act === 'send-chat') {
    const inp = document.getElementById('chat-in');
    const txt = inp?.value?.trim();
    if (txt) {
      const now = new Date();
      const hora = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
      S.chat = S.chat || [];
      S.chat.push({ id: 'c' + Date.now(), autor: me, texto: txt, hora });
      flush();
      render();
    }
  }
});

loadState();
render();
