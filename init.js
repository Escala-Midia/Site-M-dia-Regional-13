const _sairG=act.sair;
act.sair=()=>{sbGoogleLogout();return _sairG()};
document.addEventListener('input',e=>{
 const t=e.target;if(!t||!t.id)return;
 if(t.id==='q-esc'){qEsc=t.value;renderKeepSearch('q-esc')}
 else if(t.id==='q-av'){qAv=t.value;renderKeepSearch('q-av')}
 else if(t.id==='q-chat'){qChat=t.value;renderKeepSearch('q-chat')}
});

/* Inicialização */
boot();

/* Acessibilidade global para modais (.ov): foco inicial, focus trap (Tab), Escape e restauração de foco */
(function(){
 let lastFocus=null;
 const focusables=el=>[...el.querySelectorAll('button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null);
 const findOv=n=>n&&n.nodeType===1?(n.classList&&n.classList.contains('ov')?n:(n.querySelector?n.querySelector('.ov'):null)):null;
 new MutationObserver(muts=>{
  for(const m of muts){
   m.addedNodes.forEach(n=>{
    const ov=findOv(n);
    if(ov&&!ov.classList.contains('dr')){
     lastFocus=document.activeElement;
     const fs=focusables(ov);if(fs.length)setTimeout(()=>fs[0].focus(),10);
    }
   });
   m.removedNodes.forEach(n=>{
    if(findOv(n)&&!document.querySelector('.ov')){
     if(lastFocus&&typeof lastFocus.focus==='function'&&document.contains(lastFocus))try{lastFocus.focus()}catch(e){}
     lastFocus=null;
    }
   });
  }
 }).observe(document.body,{childList:true,subtree:true});
 document.addEventListener('keydown',e=>{
  const ovs=document.querySelectorAll('.ov'),ov=ovs[ovs.length-1];
  if(!ov)return;
  if(e.key==='Escape'){
   e.preventDefault();
   if(ov.classList.contains('dr')){fecharMenu();return}
   const x=ov.querySelector('[data-x]');
   if(x)x.click();else ov.remove();
   return;
  }
  if(e.key==='Tab'){
   const fs=focusables(ov);if(!fs.length)return;
   const first=fs[0],last=fs[fs.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
 });
})();

/* ===== MICRO-INTERAÇÕES, FÍSICA ELÁSTICA, EXPANSÃO DE CARTÃO E FLUXO 0ms ===== */
(function initUXController() {
  /* 1. Pulso neon no botão ao salvar/confirmar (nunca troca o rótulo para "Salvo") */
  const SAVE_ACTS = new Set([
    'pwsave', 'nascsave', 'cfgsave', 'crsave', 'musave',
    'criar', 'dpub', 'aviso', 'pedido', 'sugerir', 'avadd',
    'addp', 'addf', 'dcriar', 'dacc', 'ok', 'pdone', 'aceitar'
  ]);
  let pendingPulse = null;

  function triggerBtnPulse(btn) {
    if (!btn || !btn.isConnected) return;
    btn.classList.remove('btn-pulse');
    void btn.offsetWidth;
    btn.classList.add('btn-pulse');
    btn.addEventListener('animationend', () => btn.classList.remove('btn-pulse'), { once: true });
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const actName = btn.dataset.act || '';
    const isConfirm = SAVE_ACTS.has(actName) || 'ok' in btn.dataset;
    if (!isConfirm) return;

    pendingPulse = {
      act: actName,
      e: btn.dataset.e || '',
      i: btn.dataset.i || '',
      p: btn.dataset.p || '',
      w: btn.dataset.w || '',
      id: btn.dataset.id || '',
      ts: Date.now()
    };
    triggerBtnPulse(btn);
  }, true);

  /* 2 & 4. Expansão contínua no próprio eixo (Carteira e Agenda) + escurecimento rgba(2, 4, 3, 0.84) */
  let expandedCardKey = null;

  function ensureBackdrop() {
    let bd = document.getElementById('card-focus-backdrop');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'card-focus-backdrop';
      bd.className = 'card-focus-backdrop';
      bd.setAttribute('aria-hidden', 'true');
      bd.addEventListener('click', () => collapseActiveCard());
      document.body.appendChild(bd);
    }
    return bd;
  }

  function getCardKey(el, idx) {
    if (el.dataset.expandCard) return el.dataset.expandCard;
    if (el.querySelector('.bw')) return 'carteira';
    const h2 = el.querySelector('h2');
    const txt = h2 ? h2.textContent.trim().toLowerCase() : '';
    if (txt.includes('escala') || txt.includes('agenda')) return 'agenda';
    return 'card-' + idx;
  }

  function annotateHomeCards() {
    const badgeWrap = document.querySelector('.hm-a > div');
    if (badgeWrap && badgeWrap.querySelector('.bw')) {
      badgeWrap.dataset.expandCard = 'carteira';
    }
    document.querySelectorAll('.hm-b > section.card').forEach((sec, idx) => {
      if (!sec.dataset.expandCard) {
        sec.dataset.expandCard = getCardKey(sec, idx);
      }
    });
  }

  function applyExpandedCardState(animateFlip) {
    const bd = ensureBackdrop();
    const target = expandedCardKey
      ? document.querySelector(`[data-expand-card="${CSS.escape(expandedCardKey)}"]`)
      : null;

    document.querySelectorAll('[data-expand-card].card-expanded').forEach((el) => {
      if (el !== target) {
        el.classList.remove('card-expanded');
        el.querySelectorAll('.card-exp-bar, .card-exp-extra').forEach((n) => n.remove());
      }
    });

    if (!target) {
      bd.classList.remove('on');
      expandedCardKey = null;
      return;
    }

    const firstRect = animateFlip ? target.getBoundingClientRect() : null;
    bd.classList.add('on');
    target.classList.add('card-expanded');

    if (firstRect) {
      const originX = firstRect.left + firstRect.width / 2;
      const originY = firstRect.top + firstRect.height / 2;
      target.style.transformOrigin = `${originX}px ${originY}px`;
    }

    if (!target.querySelector('.card-exp-bar')) {
      const label = expandedCardKey === 'carteira'
        ? 'Carteira Digital · Identificação'
        : expandedCardKey === 'agenda'
          ? 'Agenda · Visão Expandida'
          : 'Detalhes do Cartão';
      const bar = document.createElement('div');
      bar.className = 'card-exp-bar';
      bar.innerHTML = `<b style="font-size:13px;letter-spacing:.03em">${label}</b><button type="button" class="card-exp-close" data-collapse-card aria-label="Recolher cartão">✕</button>`;
      target.prepend(bar);
    }

    if (!target.querySelector('.card-exp-extra')) {
      const extra = document.createElement('div');
      extra.className = 'card-exp-extra mut';
      if (expandedCardKey === 'carteira' && typeof P === 'function' && typeof me !== 'undefined' && me) {
        const p = P(me);
        extra.innerHTML = `
          <div class="row sp wr">
            <span><b>Integrante:</b> ${esc(dn(p))}</span>
            <span class="pill okb">${p.lider ? 'Liderança' : 'Equipe Ativa'}</span>
          </div>
          <div style="margin-top:6px">Toque fora do cartão ou em ✕ para retornar ao painel mantendo sua posição.</div>
        `;
      } else if (expandedCardKey === 'agenda' && typeof futuras === 'function') {
        const total = futuras().length;
        extra.innerHTML = `
          <div class="row sp wr">
            <span><b>${total}</b> culto(s) programado(s) na agenda</span>
            <button type="button" class="pill chip on" data-act="go" data-t="agenda">Abrir calendário completo</button>
          </div>
        `;
      } else {
        extra.textContent = 'Visualização expandida no próprio eixo. Toque fora para recolher.';
      }
      target.appendChild(extra);
    }

    if (animateFlip && firstRect) {
      const lastRect = target.getBoundingClientRect();
      const sx = firstRect.width / Math.max(1, lastRect.width);
      const sy = firstRect.height / Math.max(1, lastRect.height);
      const dx = (firstRect.left + firstRect.width / 2) - (lastRect.left + lastRect.width / 2);
      const dy = (firstRect.top + firstRect.height / 2) - (lastRect.top + lastRect.height / 2);

      target.style.transition = 'none';
      target.style.transform = `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`;
      void target.offsetWidth;
      target.style.transition = '';
      target.style.transform = 'translate(0px, 0px) scale(1, 1)';
    }
  }

  function collapseActiveCard() {
    if (!expandedCardKey) return;
    const target = document.querySelector(`[data-expand-card="${CSS.escape(expandedCardKey)}"]`);
    expandedCardKey = null;
    const bd = ensureBackdrop();
    bd.classList.remove('on');
    if (target) {
      target.classList.remove('card-expanded');
      target.querySelectorAll('.card-exp-bar, .card-exp-extra').forEach((n) => n.remove());
      target.style.transform = '';
      target.style.transformOrigin = '';
    }
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-collapse-card]')) {
      e.stopPropagation();
      collapseActiveCard();
      return;
    }
    const card = e.target.closest('[data-expand-card]');
    if (!card) return;
    if (e.target.closest('button, input, select, textarea, a, label')) return;
    const key = card.dataset.expandCard;
    if (expandedCardKey === key) return;
    expandedCardKey = key;
    applyExpandedCardState(true);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && expandedCardKey && !document.querySelector('.ov')) {
      e.preventDefault();
      collapseActiveCard();
    }
  });

  /* 3. Fim de lista com física elástica (resistência amortecida + retorno mola) */
  let touchState = null;

  function findElasticTarget(startNode) {
    let el = startNode && startNode.nodeType === 1 ? startNode : null;
    while (el && el !== document.body) {
      const st = getComputedStyle(el);
      const canScrollY = /(auto|scroll|overlay)/.test(st.overflowY) && el.scrollHeight > el.clientHeight + 1;
      if (canScrollY) return el;
      el = el.parentElement;
    }
    return document.querySelector('.pg') || document.querySelector('main');
  }

  function rubberBand(delta, constant = 140) {
    const sign = delta < 0 ? -1 : 1;
    const abs = Math.abs(delta);
    return sign * ((constant * abs) / (constant + abs));
  }

  document.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    const target = findElasticTarget(e.target);
    if (!target) return;
    target.classList.remove('elastic-spring-return');
    touchState = {
      target,
      startY: e.touches[0].clientY,
      stretched: 0
    };
  }, { passive: true });

  document.addEventListener('touchmove', (e) => {
    if (!touchState || e.touches.length !== 1) return;
    const { target, startY } = touchState;
    const dy = e.touches[0].clientY - startY;
    const isDocContainer = target.tagName === 'MAIN' || target.classList.contains('pg');
    const scrollTop = isDocContainer ? window.scrollY : target.scrollTop;
    const maxScroll = isDocContainer
      ? Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
      : Math.max(0, target.scrollHeight - target.clientHeight);

    const pullingTop = scrollTop <= 0 && dy > 0;
    const pullingBottom = scrollTop >= maxScroll - 1 && dy < 0;

    if (pullingTop || pullingBottom) {
      const damped = rubberBand(dy, 140);
      touchState.stretched = damped;
      target.style.willChange = 'transform';
      target.style.transform = `translate3d(0, ${damped.toFixed(2)}px, 0)`;
    } else if (touchState.stretched !== 0) {
      touchState.stretched = 0;
      target.style.transform = '';
    }
  }, { passive: true });

  function releaseElastic() {
    if (!touchState) return;
    const { target, stretched } = touchState;
    touchState = null;
    if (Math.abs(stretched) > 0.5) {
      target.classList.add('elastic-spring-return');
      target.style.transform = 'translate3d(0, 0, 0)';
      target.addEventListener('transitionend', () => {
        target.classList.remove('elastic-spring-return');
        target.style.transform = '';
        target.style.willChange = '';
      }, { once: true });
    } else {
      target.style.transform = '';
      target.style.willChange = '';
    }
  }

  document.addEventListener('touchend', releaseElastic, { passive: true });
  document.addEventListener('touchcancel', releaseElastic, { passive: true });

  /* 5. Assistente e campo de comando principal instantâneos (0ms) */
  let cmdQuery = '';
  let cmdOpen = false;

  const QUICK_COMMANDS = [
    { cmd: '/agenda', label: 'Abrir Agenda', run: () => act.go({ t: 'agenda' }) },
    { cmd: '/escalas', label: 'Próximas escalas', run: () => act.go({ t: 'escalas' }) },
    { cmd: '/avisos', label: 'Mural de avisos', run: () => act.go({ t: 'avisos' }) },
    { cmd: '/chat', label: 'Chat da equipe', run: () => act.go({ t: 'chat' }) },
    { cmd: '/disponibilidade', label: 'Informar disponibilidade', run: () => act.go({ t: 'disponibilidade' }) },
    { cmd: '/ranking', label: 'Ver Ranking', run: () => act.go({ t: 'ranking' }) },
    { cmd: '/perfil', label: 'Meu Perfil', run: () => act.go({ t: 'perfil' }) }
  ];

  function renderCommandAssistant() {
    const pg = document.querySelector('.pg');
    if (!pg || typeof me === 'undefined' || !me) return;

    let bar = document.getElementById('primary-cmd-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'primary-cmd-bar';
      bar.className = 'cmd-bar';
      bar.dataset.instant = '1';
      bar.innerHTML = `
        <input id="primary-cmd-input" class="cmd-input" type="search" placeholder="Comando rápido ou assistente (/agenda, /chat, buscar…)" aria-label="Campo de comando principal" autocomplete="off">
        <button type="button" class="pill chip" id="primary-cmd-toggle" aria-expanded="false">Assistente</button>
      `;
      const panel = document.createElement('div');
      panel.id = 'primary-cmd-assistant';
      panel.className = 'cmd-assistant';
      panel.dataset.instant = '1';
      panel.hidden = true;
      pg.prepend(panel);
      pg.prepend(bar);

      const inp = bar.querySelector('#primary-cmd-input');
      const tog = bar.querySelector('#primary-cmd-toggle');

      inp.addEventListener('focus', () => {
        cmdOpen = true;
        updateCommandPanel();
      });
      inp.addEventListener('input', () => {
        cmdQuery = inp.value;
        cmdOpen = true;
        updateCommandPanel();
      });
      inp.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape') {
          cmdOpen = false;
          updateCommandPanel();
          inp.blur();
        } else if (ev.key === 'Enter') {
          const first = panel.querySelector('[data-cmd-idx="0"]');
          if (first) first.click();
        }
      });
      tog.addEventListener('click', () => {
        cmdOpen = !cmdOpen;
        updateCommandPanel();
        if (cmdOpen) inp.focus();
      });
    }
    updateCommandPanel();
  }

  function updateCommandPanel() {
    const panel = document.getElementById('primary-cmd-assistant');
    const tog = document.getElementById('primary-cmd-toggle');
    const inp = document.getElementById('primary-cmd-input');
    if (!panel || !tog || !inp) return;

    inp.value = cmdQuery;
    tog.classList.toggle('on', cmdOpen);
    tog.setAttribute('aria-expanded', String(cmdOpen));
    panel.hidden = !cmdOpen;
    if (!cmdOpen) return;

    const q = cmdQuery.trim().toLowerCase();
    const matches = QUICK_COMMANDS.filter(
      (c) => !q || c.cmd.includes(q) || c.label.toLowerCase().includes(q)
    );

    panel.innerHTML = `
      <div class="row sp">
        <b style="font-size:13px">Assistente · Resposta instantânea (0ms)</b>
        <span class="mut">${matches.length} comando(s)</span>
      </div>
      <div class="cmd-res">
        ${matches.map((c, idx) => `
          <button type="button" data-cmd-idx="${idx}" data-cmd-key="${c.cmd}">
            <span><b>${c.cmd}</b> · ${c.label}</span>
            <span class="mut">↵</span>
          </button>
        `).join('') || '<span class="mut">Nenhum comando encontrado.</span>'}
      </div>
    `;

    panel.querySelectorAll('[data-cmd-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = QUICK_COMMANDS.find((c) => c.cmd === btn.dataset.cmdKey);
        cmdOpen = false;
        cmdQuery = '';
        updateCommandPanel();
        if (found) found.run();
      });
    });
  }

  if (typeof window.render === 'function') {
    const _origRender = window.render;
    window.render = function patchedRender() {
      const res = _origRender.apply(this, arguments);
      annotateHomeCards();
      applyExpandedCardState(false);
      renderCommandAssistant();

      if (pendingPulse && Date.now() - pendingPulse.ts < 550) {
        const p = pendingPulse;
        let sel = p.act ? `[data-act="${CSS.escape(p.act)}"]` : '[data-ok]';
        if (p.e) sel += `[data-e="${CSS.escape(p.e)}"]`;
        if (p.i) sel += `[data-i="${CSS.escape(p.i)}"]`;
        if (p.p) sel += `[data-p="${CSS.escape(p.p)}"]`;
        if (p.w) sel += `[data-w="${CSS.escape(p.w)}"]`;
        if (p.id) sel += `[data-id="${CSS.escape(p.id)}"]`;
        const el = document.querySelector(sel);
        if (el) triggerBtnPulse(el);
      }
      return res;
    };
  }

  if (typeof window.scrollDown === 'function') {
    window.scrollDown = () => window.scrollTo(0, document.body.scrollHeight);
  }
})();
