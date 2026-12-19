/* Dados padrão, estado, utilitários e toast */
const DEF_P=[
 {id:'luan',nome:'Luan',cor:'#6d55e0',sub:'Mídia · sede regional',nasc:'05-05'},
 {id:'julia',nome:'Julia',cor:'#c0507a',nasc:'07-10'},
 {id:'miqueias',nome:'Miquéias',cor:'#2f8f83',nasc:'06-05'},
 {id:'esther',nome:'Esther',cor:'#d1723a',nasc:'06-13'},
 {id:'giovanna',nome:'Giovanna',cor:'#3b7bd4',nasc:'11-28'},
 {id:'dev',nome:'Desenvolvedor',cor:'#0f766e',lider:true,dev:true,sub:'Desenvolvedor'}];
let PEOPLE=DEF_P.filter(p=>!p.dev);
const DEF_F=['Telão','Fotos','Vídeos','Stories','Posts'];
const BDAY={luan:'05-05',julia:'07-10',miqueias:'06-05',esther:'06-13',giovanna:'11-28'};
const CORES=['#6d55e0','#c0507a','#2f8f83','#d1723a','#3b7bd4','#8a5cc7','#c79a2f','#3a9d5d'];
const DEPTS=['Louvor','Infantil','Jovens','Outro'];
const KEY='escalas_midia_v2';
const MS=(()=>{try{return (matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)?localStorage:sessionStorage}catch(e){return {getItem(){return null},setItem(){},removeItem(){}}}})();
const $=id=>document.getElementById(id);
const P=id=>S.pessoas.find(p=>p.id===id)||PEOPLE[0];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ld=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const hoje=()=>ld(new Date());
const off=n=>{const d=new Date();d.setDate(d.getDate()+n);return ld(d)};
const br=s=>s?s.split('-').reverse().join('/'):'';
const DIA=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const dia=s=>DIA[new Date(s+'T12:00').getDay()];
function seed(){
 let id=0;const e=(n,culto,as)=>({id:++id,date:off(n),time:'18:30',culto,dept:'Louvor',songs:[],notas:'',assign:as.map(([who,role,status])=>({who,role,status}))});
 return {escalas:[
  e(-28,'Culto da Família',[['julia','Telão','ok'],['esther','Fotos','ok']]),
  e(-21,'Culto da Família',[['julia','Vídeos','ok'],['luan','Telão','ok']]),
  e(-14,'Culto da Família',[['julia','Stories','ok'],['esther','Telão','ok'],['giovanna','Fotos','ok']]),
  e(-7,'Culto da Família',[['luan','Telão','ok'],['esther','Posts','ok'],['miqueias','Stories','ok']]),
  e(4,'Culto da Família',[['luan','Telão','pending'],['julia','Fotos, Vídeos','pending']]),
  e(11,'Culto da Família',[['esther','Telão','pending'],['miqueias','Posts','pending']])
 ],pessoas:DEF_P.map(p=>({...p})),funcoes:[...DEF_F],chat:[],avisos:[],pedidos:[],sugestoes:[],fotos:{},senhas:{},nid:20};
}
const base=()=>({escalas:[],avisos:[],pedidos:[],sugestoes:[],pessoas:DEF_P.map(p=>({...p})),funcoes:[...DEF_F],fotos:{},senhas:{},indisp:{},crachas:{},desafios:[],rkZero:{t:0,d:''},chat:[]});
let S=base();PEOPLE=S.pessoas.filter(p=>!p.dev);typeof devMig==='function'&&devMig();
let me=null,tab='home',err='',per=30,pend=null,selDay=null,cm=new Date(),tmp={av:[],pd:[]},menu=false,menuNew=false,teamSel='julia';
let qEsc='',qAv='',qChat='',syncState='on',gAuth=null,rtWs=null,rtHb=null;
cm.setDate(1);
try{me=MS.getItem('me_midia')}catch(e){}
const save=()=>{flush()};
const uid=()=>Date.now()*100+Math.floor(Math.random()*100);
function toast(t){const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}
/* ===== Segurança (SHA-256), Merge por usuário & Fila Offline ===== */
async function hashPw(pw){
 try{
  if(window.crypto&&crypto.subtle){
   const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('midia-salt-v1:'+pw));
   return 'sha256:'+Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
  }
 }catch(e){}
 return pw;
}
async function verifyPw(input,stored){
 if(!stored)return true;
 if(String(stored).startsWith('sha256:'))return (await hashPw(input))===stored;
 return input===stored;
}
const OFF_Q_KEY='midia_offline_q_v1';
function saveOfflineQ(){
 try{
  const d=diff();
  if(!d.ks.length&&!d.cAdd.length){localStorage.removeItem(OFF_Q_KEY);return}
  const q={ks:{},cAdd:d.cAdd};
  d.ks.forEach(k=>{q.ks[k]=S[k]});
  localStorage.setItem(OFF_Q_KEY,JSON.stringify(q));
 }catch(e){}
}
function clearOfflineQ(){try{localStorage.removeItem(OFF_Q_KEY)}catch(e){}}
/* ===== Login com Google (Supabase Auth), Busca, Agenda (.ics), Sync Status & Realtime ===== */
const GAUTH_KEY='midia_gauth_v1';
try{const _ga=JSON.parse(localStorage.getItem(GAUTH_KEY)||'null');if(_ga&&_ga.email&&(!_ga.exp||_ga.exp>Date.now()))gAuth=_ga}catch(e){}
function setSyncState(st){
 syncState=st;
 const el=document.getElementById('syncst');
 if(!el)return;
 el.className='syncst'+(st==='sync'?' sync':st==='off'?' off':'');
 const lbl=st==='sync'?'Sincronizando…':st==='off'?'Offline (salvo local)':'Online';
 el.title=lbl;el.setAttribute('aria-label',lbl);
 const sp=el.querySelector('span');if(sp)sp.textContent=st==='sync'?'Sincronizando':st==='off'?'Offline':'Online';
}
function sbGoogleLogin(){
 const redir=location.origin+location.pathname;
 location.href=`${SB}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(redir)}`;
}
function sbGoogleLogout(){
 gAuth=null;try{localStorage.removeItem(GAUTH_KEY)}catch(e){}
}
async function handleGoogleCallback(){
 try{
  const h=location.hash||'',q=location.search||'';
  const hp=new URLSearchParams(h.startsWith('#')?h.slice(1):h);
  const qp=new URLSearchParams(q.startsWith('?')?q.slice(1):q);
  const oauthErr=hp.get('error_description')||qp.get('error_description')||hp.get('error')||qp.get('error');
  if(oauthErr){
   history.replaceState(null,'',location.pathname);
   err='Erro no login Google: '+oauthErr;
   setTimeout(()=>toast(err),300);
   return;
  }
  const tk=hp.get('access_token');
  if(tk){
   const expSec=+(hp.get('expires_in')||3600);
   history.replaceState(null,'',location.pathname+location.search);
   const r=await fetch(`${SB}/auth/v1/user`,{headers:{apikey:SBKEY,Authorization:'Bearer '+tk}});
   if(r.ok){
    const u=await r.json();
    if(u&&u.email){
     gAuth={access_token:tk,email:String(u.email).toLowerCase(),name:(u.user_metadata&&u.user_metadata.full_name)||'',exp:Date.now()+expSec*1000};
     try{localStorage.setItem(GAUTH_KEY,JSON.stringify(gAuth))}catch(e){}
    }
   }
  }else if(qp.get('code')){
   history.replaceState(null,'',location.pathname);
  }
 }catch(e){console.error(e)}
}
function findPersonByEmail(em){
 if(!em)return null;
 const e=String(em).toLowerCase().trim();
 return S.pessoas.find(p=>p.email&&String(p.email).toLowerCase().trim()===e)||null;
}
function searchBarHTML(id,val,ph){
 return `<div class="sbox"><span class="sic">${lu('search',16)}</span><input id="${id}" type="search" value="${esc(val)}" placeholder="${esc(ph)}" autocomplete="off">${val?`<button type="button" class="sclr" data-act="sclr" data-id="${id}" aria-label="Limpar busca">×</button>`:''}</div>`;
}
function renderKeepSearch(id){
 const el=document.getElementById(id),pos=el?el.selectionStart:null;
 render();
 const nel=document.getElementById(id);
 if(nel){nel.focus();if(pos!==null)try{nel.setSelectionRange(pos,pos)}catch(e){}}
}
function downloadICS(e){
 const p=P(me),a=e.assign.find(x=>x.who===me);
 const dt=e.date.replace(/-/g,''),tm=(e.time||'18:30').replace(':','')+'00';
 const hEnd=String((+(e.time||'18:30').split(':')[0]+2)%24).padStart(2,'0')+(e.time||'18:30').split(':')[1]+'00';
 const desc=[`Função: ${a?a.role:'Mídia'}`,e.dept?`Departamento: ${e.dept}`:'',e.songs&&e.songs.length?`Músicas: ${e.songs.join(', ')}`:'',e.notas?`Notas: ${e.notas}`:''].filter(Boolean).join('\n');
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Escalas da Midia//PT-BR','BEGIN:VEVENT',`UID:escala-${e.id}@midia`,`DTSTART:${dt}T${tm}`,`DTEND:${dt}T${hEnd}`,`SUMMARY:${e.culto} (Escala Mídia)`,`DESCRIPTION:${desc}`,'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const b=new Blob([ics],{type:'text/calendar;charset=utf-8'}),u=URL.createObjectURL(b),l=document.createElement('a');
 l.href=u;l.download=`escala-${e.date}.ics`;l.click();setTimeout(()=>URL.revokeObjectURL(u),2000);toast('Evento exportado para a agenda.');
}
function startRealtime(){
 try{
  if(rtWs||!online)return;
  const wsUrl=SB.replace(/^https:/,'wss:')+`/realtime/v1/websocket?apikey=${encodeURIComponent(SBKEY)}&vsn=1.0.0`;
  rtWs=new WebSocket(wsUrl);
  rtWs.onopen=()=>{
   try{
    rtWs.send(JSON.stringify({topic:'realtime:public:chat_msgs',event:'phx_join',payload:{config:{postgres_changes:[{event:'*',schema:'public',table:'chat_msgs'}]}},ref:'1'}));
    if(rtHb)clearInterval(rtHb);
    rtHb=setInterval(()=>{if(rtWs&&rtWs.readyState===1)rtWs.send(JSON.stringify({topic:'phoenix',event:'heartbeat',payload:{},ref:'hb'}))},25000);
   }catch(e){}
  };
  rtWs.onmessage=ev=>{
   try{
    const m=JSON.parse(ev.data);
    if(m.event==='postgres_changes'&&document.visibilityState==='visible'&&!busy)poll();
   }catch(e){}
  };
  rtWs.onclose=()=>{rtWs=null;if(rtHb){clearInterval(rtHb);rtHb=null}};
  rtWs.onerror=()=>{try{rtWs.close()}catch(e){}};
 }catch(e){}
}
function mergeKeyVal(k,srv,loc,base){
 if(!srv||typeof srv!=='object'||Array.isArray(srv))return loc;
 if(!loc||typeof loc!=='object'||Array.isArray(loc))return loc;
 const out=Object.assign({},srv);
 const b=(base&&typeof base==='object')?base:{};
 if(k==='fotos'||k==='crachas'||k==='senhas'){
  const allIds=new Set([...Object.keys(srv),...Object.keys(loc),...Object.keys(b)]);
  allIds.forEach(id=>{
   const lv=JSON.stringify(loc[id]),bv=JSON.stringify(b[id]);
   if(lv!==bv){if(loc[id]===undefined)delete out[id];else out[id]=loc[id]}
  });
  return out;
 }
 if(k==='gamif'||k==='games'){
  Object.keys(loc).forEach(sub=>{
   const sv=srv[sub],lv=loc[sub],bv=b[sub]||{};
   if(lv&&typeof lv==='object'&&!Array.isArray(lv)&&sv&&typeof sv==='object'&&!Array.isArray(sv)){
    const merged=Object.assign({},sv);
    Object.keys(lv).forEach(id=>{if(JSON.stringify(lv[id])!==JSON.stringify(bv[id]))merged[id]=lv[id]});
    out[sub]=merged;
   }else if(JSON.stringify(lv)!==JSON.stringify(bv)){out[sub]=lv}
  });
  return out;
 }
 return loc;
}

/* Componentes visuais: avatar, foto, recorte, diálogos */
const av=(p,sz=44)=>{const f=S.fotos[p.id];return f?`<img class="av" src="${f}" style="width:${sz}px;height:${sz}px;object-fit:cover" alt="">`:`<span class="av" style="background:${p.cor};width:${sz}px;height:${sz}px" aria-hidden="true">${esc(p.nome[0])}</span>`};
const who=(p,sz=30)=>`<span class="row" style="gap:8px">${av(p,sz)}<b${isB(p)?' class="bname"':''}>${esc(dn(p))}${isB(p)?' 🎂':''}</b></span>`;
const lider=()=>!!me&&!!P(me).lider;
const sorted=()=>[...S.escalas].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
const futuras=()=>sorted().filter(e=>e.date>=hoje());
function pic(file,max,cb){const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height));const c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.72))};i.src=r.result};r.readAsDataURL(file)}
function cropper(file,cb){
 const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{
  const o=document.createElement('div');o.className='ov';
  o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Recortar foto"><h2>Ajustar foto</h2><canvas id="cv" width="280" height="280" style="width:100%;max-width:280px;display:block;margin:10px auto;border-radius:50%;touch-action:none;background:#000;cursor:grab"></canvas><label for="zm">Zoom</label><input type="range" id="zm" min="1" max="4" step="0.01" value="1"><p class="mut">Arraste a imagem para posicionar.</p><div class="row"><button class="btn2" style="flex:1" data-x>Cancelar</button><button class="btn" style="flex:1" data-ok>Salvar</button></div></div>`;
  document.body.appendChild(o);
  const cv=o.querySelector('#cv'),x=cv.getContext('2d'),zm=o.querySelector('#zm'),base=280/Math.min(im.width,im.height);
  let ox=0,oy=0,drag=null;
  const clamp=()=>{const s=base*zm.value,mx=Math.max(0,(im.width*s-280)/2),my=Math.max(0,(im.height*s-280)/2);ox=Math.max(-mx,Math.min(mx,ox));oy=Math.max(-my,Math.min(my,oy))};
  const draw=(c,k)=>{const s=base*zm.value;c.fillStyle='#000';c.fillRect(0,0,280*k,280*k);c.drawImage(im,(140+ox-im.width*s/2)*k,(140+oy-im.height*s/2)*k,im.width*s*k,im.height*s*k)};
  const up=()=>{clamp();draw(x,1)};
  zm.oninput=up;up();
  cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!drag)return;const k=280/cv.getBoundingClientRect().width;ox+=(e.clientX-drag[0])*k;oy+=(e.clientY-drag[1])*k;drag=[e.clientX,e.clientY];up()};
  cv.onpointerup=()=>drag=null;
  o.querySelector('[data-x]').onclick=()=>o.remove();
  o.querySelector('[data-ok]').onclick=()=>{const c=document.createElement('canvas');c.width=c.height=256;draw(c.getContext('2d'),256/280);o.remove();cb(c.toDataURL('image/jpeg',.85))};
 };im.src=r.result};r.readAsDataURL(file);
}
function dlg(t,fs,ok,msg){
 const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="${esc(t)}"><h2>${esc(t)}</h2>${msg?`<p class="mut">${esc(msg)}</p>`:''}${fs.map(f=>`<label for="d-${f.id}">${esc(f.label)}</label>${f.type==='textarea'?`<textarea id="d-${f.id}">${esc(f.val)}</textarea>`:`<input id="d-${f.id}" type="${f.type||'text'}" value="${esc(f.val)}" ${f.type==='date'?`min="${f.min!==undefined?f.min:hoje()}"`:''}>`}`).join('')}<div class="err" id="d-err"></div><div class="row" style="margin-top:10px"><button class="btn2" style="flex:1" data-x>Cancelar</button><button class="btn" style="flex:1" data-ok>Confirmar</button></div></div>`;
 document.body.appendChild(o);
 const f0=o.querySelector('input,textarea');if(f0)f0.focus();
 o.querySelector('[data-x]').onclick=()=>o.remove();
 o.querySelector('[data-ok]').onclick=()=>{const v={};for(const f of fs){v[f.id]=o.querySelector('#d-'+f.id).value.trim();if(!v[f.id]&&!f.opt){o.querySelector('#d-err').textContent='Preencha todos os campos.';return}}o.remove();ok(v)};
}

/* Escalas, início, calendário e agenda */
function stHTML(e,i){return stBase(e,i)+(lider()?` <button class="pill" data-act="efn" data-e="${e.id}" data-i="${i}">Editar função</button> <button class="pill danger" data-act="rm" data-e="${e.id}" data-i="${i}">Remover</button>`:'')}
function stBase(e,i){
 const a=e.assign[i];
 if(a.status==='ok')return '<span class="pill ok">Confirmado</span>';
 if(a.status==='troca')return `<span class="pill warn">Troca solicitada</span>`;
 if(a.who===me)return `<span class="row wr"><button class="pill okb" data-act="ok" data-e="${e.id}" data-i="${i}">Confirmar</button><button class="pill warn" data-act="troca" data-e="${e.id}" data-i="${i}">Solicitar troca</button></span>`;
 return '<span class="pill">Aguardando</span>';
}
function escalaHTML(e){
 const as=e.assign.map((a,i)=>`<div style="margin-top:8px"><div class="row sp wr"><span class="row">${av(P(a.who),30)}<span>${esc(dn(P(a.who)))} <span class="mut">${esc(a.role)}</span></span></span>${stHTML(e,i)}</div>${a.status==='troca'?`<div class="mut pre">Motivo: ${esc(a.motivo)}</div>`:''}</div>`).join('');
 const songs=e.songs&&e.songs.length?`<h3>Músicas · ${esc(e.dept)} ${lider()?`<button class="pill danger" data-act="clr" data-e="${e.id}" data-f="songs">Apagar</button>`:''}</h3><ul class="songs">${e.songs.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:'';
 const notas=e.notas?`<h3>Notas ${lider()?`<button class="pill danger" data-act="clr" data-e="${e.id}" data-f="notas">Apagar</button>`:''}</h3><div class="mut pre">${esc(e.notas)}</div>`:'';
 return `<div class="item"><div class="date"><span class="mut">${dia(e.date)}</span><b>${e.date.slice(8)}</b></div><div style="flex:1"><div class="row sp wr"><div style="font-weight:600">${esc(e.culto)}</div>${lider()?`<span class="row wr"><button class="pill" data-act="eesc" data-e="${e.id}">Editar</button><button class="pill" data-act="eadd" data-e="${e.id}">+ Adicionar pessoa</button><button class="pill danger" data-act="del" data-k="escala" data-id="${e.id}">Apagar escala</button></span>`:''}</div><div class="mut">${br(e.date)} às ${esc(e.time)}</div>${as}${songs}${musHTML(e)}${notas}</div></div>`;
}
const naoLidos=()=>S.avisos.filter(a=>a.para.includes(me)&&!a.lido.includes(me));
function cardEscalas(){
 const lim=off(per),q=qEsc.trim().toLowerCase();
 const mine=futuras().filter(e=>e.date<=lim&&e.assign.some(a=>a.who===me)&&(!q||[e.culto,e.dept,e.notas,(e.songs||[]).join(' '),e.assign.map(a=>dn(P(a.who))+' '+a.role).join(' ')].join(' ').toLowerCase().includes(q)));
 const chips=[[0,'Hoje'],[7,'7 dias'],[15,'15 dias'],[30,'30 dias']].map(([n,l])=>`<button class="pill chip ${per===n?'on':''}" data-act="per" data-n="${n}">${l}</button>`).join('');
 const lista=mine.length?mine.map(e=>{const i=e.assign.findIndex(x=>x.who===me),a=e.assign[i];
  return `<div class="item"><div class="date"><span class="mut">${dia(e.date)}</span><b>${e.date.slice(8)}</b></div><div style="flex:1"><div style="font-weight:600">${esc(e.culto)}</div><div class="mut">${esc(e.time)} · ${esc(a.role)}</div>${a.status==='troca'?`<div class="mut pre">Motivo: ${esc(a.motivo)}</div>`:''}<div class="row wr" style="margin-top:8px;gap:6px;align-items:center">${stHTML(e,i)}<button class="pill" data-act="ics" data-e="${e.id}" aria-label="Adicionar ${esc(e.culto)} à agenda">📅 Agenda</button></div></div></div>`}).join(''):'<p class="mut">Nenhuma escala encontrada.</p>';
 return `<section class="card"><h2>Próximas escalas</h2>${searchBarHTML('q-esc',qEsc,'Buscar culto, função, música…')}<div class="row wr" style="margin-bottom:6px">${chips}</div>${lista}</section>`;
}
function cardPend(){
 const pds=S.pedidos.flatMap(p=>p.para.map(a=>({p,a})).filter(x=>x.a.who===me&&(x.a.status==='pend'||x.a.status==='prazo')));
 const l=pds.length?pds.map(({p,a})=>`<div class="item"><div style="flex:1">${who(P(p.autor||'luan'),26)}<div style="font-weight:600;margin-top:6px">${esc(p.titulo)}</div><div class="mut pre">${esc(p.msg)}</div><div class="mut">Prazo: ${br(a.prazo)}</div>${(p.imgs||[]).map(s=>`<img class="pic" src="${s}" alt="">`).join('')}
  ${a.status==='prazo'?'<p class="mut">Novo prazo solicitado — aguardando o líder.</p>':`<div class="row wr" style="margin-top:10px"><button class="pill okb" data-act="pdone" data-p="${p.id}" data-w="${me}">Finalizar</button><button class="pill warn" data-act="pprazo" data-p="${p.id}" data-w="${me}">Novo prazo</button><button class="pill danger" data-act="precusa" data-p="${p.id}" data-w="${me}">Recusar</button></div>`}</div></div>`).join(''):'<p class="mut">Nada esperando você.</p>';
 return `<section class="card"><h2>Pendências</h2>${l}</section>`;
}
function home(){
 const nl=naoLidos().map(a=>`<section class="card row sp"><span><b>Novo aviso:</b> ${esc(a.titulo)}</span><button class="pill chip on" data-act="go" data-t="avisos">Ver</button></section>`).join('');
 return `<div class="row sp" style="margin:8px 0 6px"><h1 style="margin:0">Olá, ${esc(dn(P(me)))}</h1><img class="logo" src="${LOGO}" alt="Escala Church Mídia" style="height:56px;width:auto"></div>${cardBday()}<div class="hm"><div class="hm-a">${cardBadge()}</div><div class="hm-b">${nl}${cardEscalas()}${cardAuto()}${cardDisp()}${cardAniv()}${cardPend()}${rkCard(false)}${atribCard()}</div></div>`;
}
const escalasV=()=>`<h1>Próximas escalas</h1>${cardEscalas()}${shareCard()}`;
function cal(){
 const y=cm.getFullYear(),m=cm.getMonth(),first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),days=new Set(S.escalas.map(e=>e.date));
 let h=['D','S','T','Q','Q','S','S'].map(x=>`<span class="mut">${x}</span>`).join('');
 for(let i=0;i<first;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const k=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;h+=`<button data-act="day" data-d="${k}" class="${days.has(k)?'mk ':''}${selDay===k?'sel ':''}${k===hoje()?'hj':''}" aria-label="Dia ${d}">${d}</button>`}
 return `<div class="row sp"><button class="btn2 ib" data-act="mes" data-n="-1" aria-label="Mês anterior">‹</button><b>${cm.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</b><button class="btn2 ib" data-act="mes" data-n="1" aria-label="Próximo mês">›</button></div><div class="cal">${h}</div>`;
}
const peopleChecks=k=>PEOPLE.map(p=>`<label class="row" style="margin:4px 0;color:var(--tx)"><input type="checkbox" style="width:auto" data-${k}="${p.id}">${av(p,26)}${esc(dn(p))}</label>`).join('');
function agenda(){
 const manual=lider()?`<section class="card"><h2>Criar escala</h2>${modoChips()}
 <label for="f-date">Dia</label><input type="date" id="f-date" min="${hoje()}" value="${selDay&&selDay>=hoje()?selDay:''}">
 <label for="f-time">Horário</label><input type="time" id="f-time" value="18:30">
 <label for="f-culto">Nome do culto</label><input id="f-culto" placeholder="Culto da Família">
 <label>Quem vai servir e em quais funções</label>
 ${PEOPLE.map(p=>`<div class="pbox"><label class="row" style="margin:0;color:var(--tx)"><input type="checkbox" style="width:auto" data-who="${p.id}">${av(p,28)}<b>${esc(dn(p))}</b></label><div class="row wr" style="margin-top:8px">${S.funcoes.map(f=>`<label class="pill row" style="margin:0;gap:6px;color:var(--tx)"><input type="checkbox" style="width:auto" data-fn="${p.id}" value="${f}">${f}</label>`).join('')}</div></div>`).join('')}
 <label for="f-dept">Departamento das músicas (opcional)</label><select id="f-dept">${DEPTS.map(d=>`<option>${d}</option>`).join('')}</select>
 <label for="f-songs">Músicas (opcional, uma por linha)</label><textarea id="f-songs"></textarea>
 <label for="f-notas">Notas (opcional)</label><textarea id="f-notas"></textarea>
 <div class="err" id="err">${esc(err)}</div><button class="btn" data-act="criar">Criar escala</button></section>`:'';
 const form=lider()?(modo==='auto'?autoHTML():manual):'';
 const lista=(selDay?sorted().filter(e=>e.date===selDay):futuras()).map(escalaHTML).join('')||'<p class="mut">Nenhuma escala.</p>';
 return `<h1>Agenda</h1><section class="card">${cal()}<p class="mut">Dias circulados têm escala.</p></section>${shareCard()}${form}<section class="card"><div class="row sp"><h2>${selDay?'Escalas de '+br(selDay):'Próximos cultos'}</h2>${selDay?'<button class="btn2" data-act="day" data-d="'+selDay+'">Ver todas</button>':''}</div>${lista}</section>`;
}

/* Mural de avisos, pedidos e sugestões */
function avisos(){
 const form=lider()?`<section class="card"><h2>Novo aviso</h2>
 <label for="a-t">Título</label><input id="a-t"><label for="a-m">Mensagem</label><textarea id="a-m"></textarea>
 <label for="f-av">Imagens (opcional)</label><input type="file" id="f-av" accept="image/*" multiple><span class="mut" id="n-av"></span>
 <label>Quem será notificado</label>${peopleChecks('ap')}
 <div class="err" id="err">${esc(err)}</div><button class="btn" data-act="aviso">Publicar aviso</button></section>`:'';
 const q=qAv.trim().toLowerCase(),avF=q?S.avisos.filter(a=>[a.titulo,a.msg,dn(P(a.autor||'luan'))].join(' ').toLowerCase().includes(q)):S.avisos;
 const mural=avF.map(a=>`<div class="item"><div style="flex:1">${who(P(a.autor||'luan'))}<div style="font-weight:600;margin-top:6px">${esc(a.titulo)}${a.para.includes(me)?'<span class="tag">Para você</span>':''}</div><div class="mut">${new Date(a.t).toLocaleDateString('pt-BR')} ${lider()?`<button class="pill danger" data-act="del" data-k="aviso" data-id="${a.id}">Apagar</button>`:''}</div><div class="pre">${esc(a.msg)}</div>${(a.imgs||[]).map(s=>`<img class="pic" src="${s}" alt="">`).join('')}${vistos(a)}</div></div>`).join('')||'<p class="mut">Nenhum aviso.</p>';
 return `<h1>Mural de avisos</h1>${form}${lider()?desForm()+cardDesafios('Desafios criados',dsL(),'Nenhum desafio criado.'):''}<section class="card"><h2>Avisos</h2>${searchBarHTML('q-av',qAv,'Buscar aviso…')}${mural}</section>`;
}
const ST={pend:'pendente',feito:'finalizado',recusado:'recusou',prazo:'pediu novo prazo'};
function pedidos(){
 if(!lider()){
  const hist=S.pedidos.flatMap(p=>p.para.filter(a=>a.who===me&&(a.status==='feito'||a.status==='recusado')).map(a=>`<div class="item"><div style="flex:1"><b>${esc(p.titulo)}</b><div class="mut">${ST[a.status]}${a.just?' — '+esc(a.just):''}</div></div></div>`)).join('');
  return `<h1>Mural de pedidos</h1>${cardPend()}${cardDesafios('Desafios',dsMeus(),'Nenhum desafio por aqui.')}<section class="card"><h2>Histórico</h2>${hist||'<p class="mut">Nada por aqui ainda.</p>'}</section>`;
 }
 return `<h1>Mural de pedidos</h1><section class="card"><h2>Novo pedido</h2>
 <label for="p-t">Título</label><input id="p-t"><label for="p-m">Mensagem</label><textarea id="p-m"></textarea>
 <label for="p-d">Prazo</label><input type="date" id="p-d" min="${hoje()}">
 <label for="f-pd">Imagens (opcional)</label><input type="file" id="f-pd" accept="image/*" multiple><span class="mut" id="n-pd"></span>
 <label>Quem recebe o pedido</label>${peopleChecks('pp')}
 <div class="err" id="err2"></div><button class="btn" data-act="pedido">Enviar pedido</button></section>
 <section class="card"><h2>Pedidos enviados</h2>${S.pedidos.map(p=>`<div class="item"><div style="flex:1"><div class="row sp wr"><div style="font-weight:600">${esc(p.titulo)} <span class="mut">· prazo ${br(p.prazo)}</span></div><button class="pill danger" data-act="del" data-k="pedido" data-id="${p.id}">Apagar pedido</button></div>${p.para.map(a=>`<div class="row wr" style="margin-top:6px">${av(P(a.who),24)}<span class="mut pre">${esc(dn(P(a.who)))}: ${a.status==='prazo'?'pediu novo prazo para '+br(a.novoPrazo):ST[a.status]}${a.just?' — '+esc(a.just):''}</span>${a.status==='prazo'?`<button class="pill okb" data-act="aceitar" data-p="${p.id}" data-w="${a.who}">Aceitar prazo</button>`:''}<button class="pill danger" data-act="prm" data-p="${p.id}" data-w="${a.who}" aria-label="Remover destinatário">✕</button></div>`).join('')}</div></div>`).join('')||'<p class="mut">Nenhum pedido.</p>'}</section>${cardDesafios('Desafios',dsL(),'Nenhum desafio.')}`;
}
function sugestoes(){
 const L=lider(),lista=(L?S.sugestoes:S.sugestoes.filter(s=>s.who===me)).slice().reverse();
 return `<h1>${L?'Sugestões da equipe':'Sugestões'}</h1><section class="card"><h2>Sugerir uma melhoria</h2><p class="mut">Só você e o líder veem o que você enviar.</p><label for="s-t">Sua sugestão</label><textarea id="s-t"></textarea><div class="err" id="err">${esc(err)}</div><button class="btn" data-act="sugerir">Enviar sugestão</button></section>
 <section class="card"><h2>${L?'Todas as sugestões':'Minhas sugestões'}</h2>${lista.map(s=>`<div class="item"><div style="flex:1">${L?who(P(s.who),34):''}<div class="mut">${new Date(s.t).toLocaleDateString('pt-BR')} ${L?`<button class="pill danger" data-act="del" data-k="sug" data-id="${s.id}">Apagar</button>`:''}</div><div class="pre">${esc(s.texto)}</div></div></div>`).join('')||'<p class="mut">Nenhuma sugestão.</p>'}</section>`;
}

/* Métricas pessoais e da equipe */
function met(w){
 const hs=sorted().filter(e=>e.assign.some(a=>a.who===w)).reverse().map(e=>({e,a:e.assign.find(a=>a.who===w)}));
 const pass=hs.filter(x=>x.e.date<hoje()),cum=pass.filter(x=>x.a.status==='ok').length;
 const pe=S.pedidos.map(p=>({p,a:p.para.find(a=>a.who===w)})).filter(x=>x.a);
 const rec=pe.length,feit=pe.filter(x=>x.a.status==='feito').length,pen=pe.filter(x=>x.a.status==='pend'||x.a.status==='prazo').length,nop=pe.filter(x=>x.a.status==='feito'&&x.a.feitoEm&&x.a.feitoEm<=x.p.prazo).length;
 return {hs,pass,cum,pe,rec,feit,pen,rcz:pe.filter(x=>x.a.status==='recusado').length,nop,pct:rec?Math.round(feit/rec*100):0,des:dsFeitos(w),pts:rkPts(w).pts};
}
function metHTML(w){
 const m=met(w),p=P(w);
 const hs=m.hs.map(({e,a})=>{const past=e.date<hoje();const s=past?(a.status==='ok'?'<span class="pill ok">Participou</span>':'<span class="pill">Não confirmou</span>'):`<span class="pill">${a.status==='ok'?'Confirmado':a.status==='troca'?'Troca solicitada':'Pendente'}</span>`;
  return `<div class="item row sp" style="align-items:center"><div><b>${esc(e.culto)}</b><div class="mut">${br(e.date)} · ${esc(a.role)}</div></div>${s}</div>`}).join('')||'<p class="mut">Sem escalas.</p>';
 const ts=m.pe.map(({p,a})=>`<div class="item row sp" style="align-items:center"><div><b>${esc(p.titulo)}</b><div class="mut">Prazo ${br(a.prazo||p.prazo)}</div></div><span class="pill ${a.status==='feito'?'ok':''}">${ST[a.status]}</span></div>`).join('')||'<p class="mut">Sem tarefas.</p>';
 return `<section class="card"><div class="row" style="margin-bottom:12px">${av(p,48)}<div><b>${esc(dn(p))}</b><div class="mut">${esc(p.sub||'Ministério de Mídias Sociais')}</div></div></div>
 <div class="stats"><div class="stat"><b>${m.cum}</b><span class="mut">Escalas em que participou</span></div><div class="stat"><b>${m.hs.length}</b><span class="mut">Escalas atribuídas</span></div>
 <div class="stat"><b>${m.rec}</b><span class="mut">Tarefas recebidas</span></div><div class="stat"><b>${m.feit}</b><span class="mut">Tarefas concluídas</span></div>
 <div class="stat"><b>${m.pen}</b><span class="mut">Tarefas pendentes</span></div><div class="stat"><b>${m.nop}</b><span class="mut">Concluídas no prazo</span></div>
 <div class="stat"><b>${m.des.length}</b><span class="mut">Desafios concluídos</span></div><div class="stat"><b>${m.pts}</b><span class="mut">Pontos no ranking</span></div></div>
 <div class="row sp"><span>Cumprimento das tarefas</span><b>${m.pct}%</b></div><div class="prog" role="progressbar" aria-valuenow="${m.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${m.pct}%"></i></div></section>
 <section class="card"><h2>Histórico de escalas</h2>${hs}</section><section class="card"><h2>Tarefas do líder</h2>${ts}</section>
 <section class="card"><h2>Desafios concluídos</h2>${m.des.map(d=>`<div class="item row sp" style="align-items:center"><div><b>${esc(d.titulo)}</b><div class="mut">${d.conc&&d.conc.t?new Date(d.conc.t).toLocaleDateString('pt-BR'):''}</div></div><span class="pill ok">+${PT.desafio} pts</span></div>`).join('')||'<p class="mut">Nenhum desafio concluído.</p>'}</section>`;
}
const metricas=()=>`<h1>Minhas métricas</h1>${metHTML(me)}`;
function equipe(){
 if(!lider())return '';
 if(!PEOPLE.find(p=>p.id===teamSel))teamSel=PEOPLE[0].id;
 const rows=PEOPLE.map(p=>{const m=met(p.id);return `<button class="hit" data-act="eqpick" data-id="${p.id}" style="${teamSel===p.id?'background:var(--card2);border-radius:14px;padding:8px':''}">${av(p,36)}<span style="flex:1"><b>${esc(dn(p))}</b><span class="mut" style="display:block">${m.cum} escalas · ${m.feit}/${m.rec} tarefas</span></span><b>${m.pct}%</b></button>`}).join('');
 const all=PEOPLE.map(p=>met(p.id)),tc=all.reduce((s,m)=>s+m.cum,0),tr=all.reduce((s,m)=>s+m.rec,0),tf=all.reduce((s,m)=>s+m.feit,0),pp=tr?Math.round(tf/tr*100):0;
 return `<h1>Métricas da equipe</h1><section class="card"><h2>Visão geral</h2><div class="stats"><div class="stat"><b>${tc}</b><span class="mut">Participações em escalas</span></div><div class="stat"><b>${tf}/${tr}</b><span class="mut">Tarefas concluídas</span></div></div>
 <div class="row sp"><span>Cumprimento geral</span><b>${pp}%</b></div><div class="prog"><i style="width:${pp}%"></i></div></section>
 <section class="card"><h2>Componentes</h2><label for="eq-sel">Ver métricas de</label><select id="eq-sel">${PEOPLE.map(p=>`<option value="${p.id}" ${teamSel===p.id?'selected':''}>${esc(dn(p))}</option>`).join('')}</select><div style="margin-top:10px">${rows}</div></section>${metHTML(teamSel)}`;
}

/* Chat da equipe (emojis e imagens) */
const IMG_TAG='[[img]]';
const parseMsg=t=>{t=String(t==null?'':t);if(!t.startsWith(IMG_TAG))return {img:'',cap:t};const r=t.slice(IMG_TAG.length),i=r.indexOf('\n'),u=i<0?r:r.slice(0,i);return {img:/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(u)?u:'',cap:i<0?'':r.slice(i+1)}};
let emo=false,emoCat=0;
const EMO=[
 ['😀',['😀','😃','😄','😁','😆','😅','😂','🤣','😊','😇','🙂','😉','😍','🥰','😘','😋','😎','🤩','🥳','😏','🥺','😢','😭','😤','😡','😴','🤔','🙄','😬','😱','🤗','🫡']],
 ['👍',['👍','👎','👏','🙌','🙏','💪','👌','✌️','🤝','🤞','👋','🫶','🤙','👀','🔥','✨','💯','✅','❌','⚠️']],
 ['❤️',['❤️','🧡','💛','💚','💙','💜','🤍','🖤','💖','💕','💗','💓','💘','😻']],
 ['⛪',['⛪','✝️','📖','🕊️','🎵','🎶','🎤','🎸','🥁','🎹','📷','📸','🎥','🎬','💻','📣','📱','🖥️','📅','⏰','📝','📌']],
 ['🎉',['🎉','🎊','🎂','🎈','🎁','🥂','🍕','☕','🌟','⭐','🌈','☀️','🌙','🌹','🍀','🏆','🚀']]];
const emoHTML=()=>!emo?'':`<div class="emo" role="group" aria-label="Emojis"><div class="emot">${EMO.map((c,i)=>`<button class="pill chip ${i===emoCat?'on':''}" data-act="emocat" data-i="${i}" aria-label="Categoria ${c[0]}">${c[0]}</button>`).join('')}</div><div class="emog">${EMO[emoCat][1].map(e=>`<button data-act="emoadd" data-e="${e}" aria-label="Emoji ${e}">${e}</button>`).join('')}</div></div>`;
const scrollDown=()=>{scrollTo(0,document.body.scrollHeight);setTimeout(()=>scrollTo(0,document.body.scrollHeight),150)};
function chat(){
 const q=qChat.trim().toLowerCase(),chF=q?S.chat.filter(x=>{const g=parseMsg(x.text);return (dn(P(x.who))+' '+(g.cap||'')).toLowerCase().includes(q)}):S.chat;
 const m=chF.map(x=>{const p=P(x.who),h=new Date(x.t),g=parseMsg(x.text);
  const body=(g.img?`<img class="chimg" src="${g.img}" alt="Foto enviada por ${esc(dn(p))}" data-act="zoom">`:'')+(g.cap?`<span class="pre">${esc(g.cap)}</span>`:'');
  return `<div class="msg ${x.who===me?'me':''}">${av(p,32)}<div><small>${esc(dn(p))} · ${h.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})} ${h.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}${lider()?` <button class="pill danger" data-act="del" data-k="msg" data-id="${x.t}" aria-label="Apagar mensagem" style="padding:0 8px">✕</button>`:''}</small>${body}</div></div>`}).join('')||'<p class="mut">Sem mensagens ainda. Escreva a primeira.</p>';
 return `<h1>Chat</h1>${searchBarHTML('q-chat',qChat,'Buscar no chat…')}<div class="chat">${m}</div><div class="sendw"><div id="emo-box">${emoHTML()}</div><div class="send"><button class="btn2 ib" data-act="foto" aria-label="Enviar foto">${ICO.cam}</button><button class="btn2 ib" data-act="emo" aria-label="Emojis">${ICO.smile}</button><input id="msg" placeholder="Mensagem" aria-label="Mensagem" autocomplete="off" enterkeyhint="send"><button class="btn" data-act="send">Enviar</button></div><input aria-label="Escolher foto para enviar" type="file" id="chat-img" accept="image/*" hidden></div>`;
}

/* Perfil, login e gerenciar */
function fotoPreview(u){
 const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Enviar foto"><h2>Enviar foto</h2><img class="pic" src="${u}" alt="Prévia da foto" style="max-height:300px;object-fit:contain"><label for="cap">Legenda (opcional)</label><input id="cap" maxlength="300" autocomplete="off"><div class="row" style="margin-top:14px"><button class="btn2" style="flex:1" data-x>Cancelar</button><button class="btn" style="flex:1" data-ok>Enviar</button></div></div>`;
 document.body.appendChild(o);
 const cap=o.querySelector('#cap'),send=()=>{S.chat.push({who:me,text:IMG_TAG+u+(cap.value.trim()?'\n'+cap.value.trim():''),t:Date.now()});emo=false;save();o.remove();render();scrollDown()};
 o.querySelector('[data-x]').onclick=()=>o.remove();
 o.querySelector('[data-ok]').onclick=send;
 cap.addEventListener('keydown',e=>{if(e.key==='Enter')send()});
}
function perfil(){
 const p=P(me);
 const eq=lider()?`<section class="card"><h2>Senhas da equipe</h2>${PEOPLE.map(x=>`<div class="item row" style="align-items:center">${av(x,30)}<span style="flex:1">${esc(dn(x))}</span><code>${esc(S.senhas[x.id]||'sem senha')}</code></div>`).join('')}</section>`:'';
 return `<h1>Perfil</h1><section class="card row">${av(p,64)}<div style="flex:1"><div class="row wr" style="gap:8px"><span style="font-weight:600">${esc(dn(p))}</span><button class="pill" data-act="pself" aria-label="Editar nome e apelido" style="gap:6px">${lu('pencil',14)} Editar</button></div><div class="mut">${esc(p.sub||'Ministério de Mídias Sociais')}</div></div></section>
 <section class="card"><h2>Foto de perfil</h2><label for="f-foto">Escolher da galeria (com zoom e recorte)</label><input type="file" id="f-foto" accept="image/*">${S.fotos[me]?'<button class="btn2" style="margin-top:10px" data-act="fotodel">Remover foto</button>':''}</section>
 ${pushCard()}${installCard()}${nascCard()}${temaCard()}<section class="card"><h2>Desempenho</h2><button class="btn2" style="width:100%;margin-bottom:8px" data-act="go" data-t="metricas">Minhas métricas</button>${lider()?'<button class="btn2" style="width:100%" data-act="go" data-t="equipe">Métricas da equipe</button>':''}</section>
 <section class="card"><h2>Escolher senha</h2><label for="n-pw">Nova senha</label><input id="n-pw" type="password" autocomplete="new-password"><div class="err" id="err">${esc(err)}</div>
 <div class="row"><button class="btn" data-act="pwsave">Salvar senha</button>${S.senhas[me]?'<button class="btn2" data-act="pwdel">Remover</button>':''}</div></section>${eq}
 <button class="btn2" style="width:100%" data-act="sair">Trocar de pessoa</button><p class="mut" style="text-align:center;margin-top:14px">Versão ${APP_V}</p>`;
}
function login(){
 const gSvg='<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24.01 24.01 0 0 0 0 21.56l7.98-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
 if(pend){const p=P(pend);return `<div class="lgw lgp"><div class="lgb sm"><img class="logo" src="${LOGO}" alt="Escala Church Mídia"><p class="lgt">Escalas da Mídia</p><p class="lgd">Escalas, avisos, pedidos e chat da equipe de mídia da igreja.</p></div><div class="lgf"><div class="lgav">${av(p,64)}</div><h1>${esc(dn(p))}</h1><p class="mut">${esc(p.sub||'')}</p><label for="pw">Senha</label><input type="password" id="pw" autocomplete="off"><div class="err" id="err">${esc(err)}</div><button class="btn" data-act="entrar">Entrar</button><button class="btn2" style="width:100%;margin-top:10px" data-act="voltar">Voltar</button></div></div>`}
 const gBanner=gAuth?`<div class="gchip"><span>Google: <b>${esc(gAuth.email)}</b></span><button class="pill" data-act="gsair">Trocar</button></div><p class="mut" style="margin:0 0 10px">Escolha seu perfil abaixo para vincular este e-mail:</p>`:`<button type="button" class="gbtn" data-act="glogin">${gSvg}<span>Entrar com Google</span></button><div class="lgsep">ou escolha seu perfil</div>`;
 return `<div class="lgw"><div class="lgb"><img class="logo" src="${LOGO}" alt="Escala Church Mídia"><p class="lgt">Escalas da Mídia</p><p class="lgd">Escalas, avisos, pedidos e chat da equipe de mídia da igreja.</p></div><div class="lgf"><h1 class="lgh">${gAuth?'Vincular conta':'Quem é você?'}</h1>${gBanner}<div class="who">${[...PEOPLE,...S.pessoas.filter(p=>p.dev)].map(p=>`<button data-act="pick" data-id="${p.id}">${av(p)}<span><b>${esc(dn(p))}</b>${p.email?`<br><span class="mut" style="font-size:11.5px">${esc(p.email)}</span>`:p.sub?`<br><span class="mut">${esc(p.sub)}</span>`:''}</span></button>`).join('')}</div>${dip&&!isStandalone()?'<button class="btn2" style="width:100%;margin-top:14px" data-act="instalar">Instalar aplicativo</button>':''}</div></div>`;
}
function gerenciar(){
 if(!lider())return '';
 const pes=PEOPLE.map(p=>`<div class="item" style="align-items:center">${av(p,38)}<div style="flex:1"><b>${esc(dn(p))}</b>${p.lider?'<span class="tag">Líder</span>':''}<div class="mut">${esc(p.sub||'Membro')} · ${S.senhas[p.id]?'com senha':'sem senha'}</div><div class="row wr" style="margin-top:6px"><button class="pill" data-act="pedit" data-id="${p.id}">Editar</button><button class="pill" data-act="plid" data-id="${p.id}">${p.lider?'Tirar liderança':'Tornar líder'}</button>${S.senhas[p.id]?`<button class="pill" data-act="pwx" data-id="${p.id}">Apagar senha</button>`:''}${S.fotos[p.id]?`<button class="pill" data-act="fotox" data-id="${p.id}">Apagar foto</button>`:''}<button class="pill danger" data-act="prem" data-id="${p.id}">Remover</button></div></div></div>`).join('');
 const fns=S.funcoes.map(f=>`<span class="pill row" style="gap:6px">${esc(f)}<button class="pill danger" data-act="fx" data-f="${esc(f)}" aria-label="Remover função ${esc(f)}" style="padding:0 12px;min-width:36px;min-height:36px">✕</button></span>`).join('');
 const lim=[['chat','mensagens do chat',S.chat.length],['avisos','avisos',S.avisos.length],['pedidos','pedidos',S.pedidos.length],['sugestoes','sugestões',S.sugestoes.length],['passadas','escalas passadas',S.escalas.filter(e=>e.date<hoje()).length],['escalas','todas as escalas',S.escalas.length]].map(([k,l,n])=>`<div class="item row sp" style="align-items:center"><span>${n} ${l}</span><button class="pill danger" data-act="clear" data-k="${k}">Apagar tudo</button></div>`).join('');
 return `<h1>Gerenciar</h1>
 <section class="card"><h2>Pessoas</h2>${pes}</section>
 <section class="card"><h2>Cadastrar pessoa</h2><label for="np-n">Nome</label><input id="np-n"><label for="np-s">Subtítulo (opcional)</label><input id="np-s" placeholder="Ex.: Fotógrafa"><label for="np-b">Aniversário (opcional, dia/mês)</label><input id="np-b" placeholder="05/05" inputmode="numeric"><label for="np-p">Senha (opcional)</label><input id="np-p" type="password" autocomplete="new-password"><label class="row" style="color:var(--tx)"><input type="checkbox" id="np-l" style="width:auto">Dar acesso de líder</label><div class="err" id="err">${esc(err)}</div><button class="btn" data-act="addp">Cadastrar</button></section>
 <section class="card"><h2>Funções das escalas</h2><div class="row wr" style="margin-bottom:10px">${fns||'<span class="mut">Nenhuma função.</span>'}</div><label for="nf">Nova função</label><div class="row"><input id="nf"><button class="btn" style="width:auto" data-act="addf">Adicionar</button></div><div class="err" id="err3"></div></section>
 <section class="card"><h2>XP</h2><p class="mut" style="margin:0 0 8px">Recompensas de XP.</p>${CFG_CAMPOS.map(([k,l,mn,mx,st])=>`<label for="cf-${k}">${l}</label><input id="cf-${k}" type="number" inputmode="decimal" min="${mn}" max="${mx}" step="${st}" value="${CFG()[k]}">`).join('')}<button class="btn" style="width:100%;margin-top:12px" data-act="cfgsave">Salvar configuração</button></section>
 <section class="card"><h2>Apagar dados</h2>${lim}</section>
 <section class="card"><h2>Todas as escalas</h2>${sorted().reverse().map(escalaHTML).join('')||'<p class="mut">Nenhuma escala.</p>'}</section>`;
}

/* Escalas automáticas, disponibilidade e notificações */
/* ===== ESCALAS AUTOMÁTICAS, DISPONIBILIDADE E NOTIFICAÇÕES ===== */
let modo='manual',draft=null,avT='data',availWho=null,dmo=new Date(),novos=new Set();
dmo.setDate(1);
let cfg={nome:'Culto da Família',hora:'18:30',dow:6,vezes:1,meses:2,extra:[],excl:[],funcs:null,pool:null},cmA=new Date();
cmA.setDate(1);
const pad=n=>String(n).padStart(2,'0');
const DIAS_L=['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
const aw=()=>lider()&&availWho&&PEOPLE.some(p=>p.id===availWho)?availWho:me;
function indisp(w,date){
 const rs=(S.indisp||{})[w]||[];const dw=new Date(date+'T12:00').getDay(),dd=+date.slice(8);
 return rs.some(r=>r.tipo==='data'?date>=r.d&&date<=(r.e||r.d):(date>=(r.d||'0000-00-00')&&(!r.e||date<=r.e)&&(r.tipo==='nvz'?r.dow===dw&&Math.ceil(dd/7)<=r.n:r.tipo==='semana'?r.dow===dw:r.dia===dd)));
}
function ruleText(r){
 const ate=r.e?` até ${br(r.e)}`:'';
 if(r.tipo==='data')return r.e&&r.e!==r.d?`De ${br(r.d)} a ${br(r.e)}`:`Dia ${br(r.d)}`;
 if(r.tipo==='nvz')return `${DIAS_L[r.dow][0].toUpperCase()+DIAS_L[r.dow].slice(1)}, ${r.n===5?'todas as semanas':r.n+(r.n>1?' vezes':' vez')+' por mês'}, a partir de ${br(r.d)}${ate}`;
 if(r.tipo==='semana')return `Toda ${DIAS_L[r.dow]}, a partir de ${br(r.d)}${ate}`;
 return `Todo dia ${r.dia} do mês, a partir de ${br(r.d)}${ate}`;
}
const vistos=a=>`<div class="row wr" style="margin-top:8px;gap:4px"><span class="mut">Visto por</span>${(a.lido||[]).map(id=>PEOPLE.find(p=>p.id===id)).filter(Boolean).map(p=>`<span title="${esc(dn(p))}" aria-label="${esc(dn(p))}">${av(p,22)}</span>`).join('')||'<span class="mut">ninguém ainda</span>'}</div>`;
function notificacoes(){
 const L=S.avisos.filter(a=>a.para.includes(me));
 return `<h1>Notificações</h1>${cardDesafios('Desafios',dsMeus(),'')}`+(L.map(a=>`<section class="card">${who(P(a.autor||'luan'))}<div style="font-weight:600;margin-top:6px">${esc(a.titulo)}${novos.has(a.id)?'<span class="tag">Novo</span>':''}</div><div class="mut">${new Date(a.t).toLocaleDateString('pt-BR')}</div><div class="pre">${esc(a.msg)}</div>${(a.imgs||[]).map(s=>`<img class="pic" src="${s}" alt="">`).join('')}${vistos(a)}</section>`).join('')||'<section class="card"><p class="mut">Nenhuma notificação.</p></section>');
}
const cardAuto=()=>lider()?`<section class="card"><h2>Escalas automáticas</h2><p class="mut">Gere escalas sorteando as pessoas e respeitando a disponibilidade de cada uma.</p><button class="btn" data-act="sugauto">Sugerir escalas</button></section>`:'';
function cardDisp(){
 const n=[];for(let i=0;i<60&&n.length<5;i++){const d=off(i);if(indisp(me,d))n.push(d)}
 return `<section class="card"><h2>Disponibilidade</h2><p class="mut">${n.length?`Você marcou indisponibilidade em: ${n.map(d=>br(d).slice(0,5)).join(', ')}${n.length===5?'…':''}`:'Avise com antecedência os dias em que não poderá servir.'}</p><button class="btn2" style="width:100%" data-act="go" data-t="disponibilidade">Informar disponibilidade</button></section>`;
}
function disponibilidade(){
 const w=aw(),L=lider();
 if(!S.indisp)S.indisp={};
 const y=dmo.getFullYear(),m=dmo.getMonth(),first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();
 let h=['D','S','T','Q','Q','S','S'].map(x=>`<span class="mut">${x}</span>`).join('');
 for(let i=0;i<first;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const k=`${y}-${pad(m+1)}-${pad(d)}`,u=indisp(w,k);h+=`<button data-act="ud" data-d="${k}" class="${u?'un ':''}${k===hoje()?'hj':''}" aria-label="Dia ${d}${u?', indisponível':''}">${d}</button>`}
 const rs=S.indisp[w]||[];
 const campos=`<label for="av-w">Dia da semana</label><select id="av-w">${DIAS_L.map((x,i)=>`<option value="${i}">${x}</option>`).join('')}</select><label for="av-v">Quantas vezes por mês</label><select id="av-v">${[1,2,3,4,5].map(n=>`<option value="${n}">${n===5?'Todas as semanas':n+(n>1?' vezes':' vez')}</option>`).join('')}</select><label for="av-d">A partir de (opcional)</label><input type="date" id="av-d" min="${hoje()}"><label for="av-e">Até (opcional)</label><input type="date" id="av-e" min="${hoje()}">`;
 const quem=L?`<label for="av-who">Pessoa</label><select id="av-who">${PEOPLE.map(p=>`<option value="${p.id}" ${p.id===w?'selected':''}>${esc(dn(p))}</option>`).join('')}</select>`:'';
 const eq=L?`<section class="card"><h2>Equipe · próximos 30 dias</h2>${PEOPLE.map(p=>{const ds=[];for(let i=0;i<30;i++){const d=off(i);if(indisp(p.id,d))ds.push(br(d).slice(0,5))}return `<div class="item row" style="align-items:center">${av(p,30)}<span style="flex:1"><b>${esc(dn(p))}</b><span class="mut" style="display:block">${ds.length?ds.join(', '):'Disponível'}</span></span></div>`}).join('')}</section>`:'';
 return `<h1>Disponibilidade</h1><section class="card">${quem}<p class="mut">Toque nos dias em que ${w===me?'você não poderá':'a pessoa não poderá'} servir. Dias em vermelho são indisponíveis.</p>
 <div class="row sp"><button class="btn2 ib" data-act="dmes" data-n="-1" aria-label="Mês anterior">‹</button><b>${dmo.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</b><button class="btn2 ib" data-act="dmes" data-n="1" aria-label="Próximo mês">›</button></div><div class="cal">${h}</div></section>
 <section class="card"><h2>Repetir indisponibilidade</h2><p class="mut">Para um dia só, toque direto na agenda acima.</p>${campos}<div class="err" id="err">${esc(err)}</div><button class="btn" data-act="avadd">Adicionar</button></section>
 <section class="card"><h2>Minhas regras</h2>${rs.map(r=>`<div class="item row sp" style="align-items:center"><span>${esc(ruleText(r))}</span><button class="pill danger" data-act="avdel" data-id="${r.id}" aria-label="Remover regra">✕</button></div>`).join('')||'<p class="mut">Nenhuma regra.</p>'}</section>${eq}`;
}
const modoChips=()=>`<div class="row wr" style="margin:6px 0 4px"><button class="pill chip ${modo==='manual'?'on':''}" data-act="modo" data-m="manual">Manual</button><button class="pill chip ${modo==='auto'?'on':''}" data-act="modo" data-m="auto">Automático</button></div>`;
function readCfg(){
 if(!$('au-n'))return;
 cfg.nome=$('au-n').value;cfg.hora=$('au-h').value;cfg.dow=+$('au-w').value;cfg.vezes=+$('au-v').value;cfg.meses=+$('au-m').value;
 cfg.funcs=[...document.querySelectorAll('[data-af]:checked')].map(x=>x.dataset.af);
 cfg.pool=[...document.querySelectorAll('[data-apl]:checked')].map(x=>x.dataset.apl);
}
function genDates(c){
 const t0=hoje(),out=new Set(),ini=new Date();ini.setDate(1);
 for(let k=0;k<c.meses;k++){
  const y=ini.getFullYear(),mo=ini.getMonth()+k,n=new Date(y,mo+1,0).getDate();
  for(let d=1;d<=n;d++){const dt=new Date(y,mo,d,12),s=ld(dt);if(dt.getDay()===+c.dow&&Math.ceil(d/7)<=+c.vezes&&s>=t0)out.add(s)}
 }
 c.extra.forEach(d=>{if(d>=t0)out.add(d)});c.excl.forEach(d=>out.delete(d));
 return [...out].sort();
}
function calAuto(){
 const y=cmA.getFullYear(),m=cmA.getMonth(),first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),sel=new Set(genDates(cfg));
 let h=['D','S','T','Q','Q','S','S'].map(x=>`<span class="mut">${x}</span>`).join('');
 for(let i=0;i<first;i++)h+='<span></span>';
 for(let d=1;d<=n;d++){const k=`${y}-${pad(m+1)}-${pad(d)}`;h+=`<button data-act="cd" data-d="${k}" ${k<hoje()?'disabled':''} class="${sel.has(k)?'sel ':''}${k===hoje()?'hj':''}" aria-label="Dia ${d}${sel.has(k)?', com escala':''}" aria-pressed="${sel.has(k)}">${d}</button>`}
 return `<div class="row sp"><button class="btn2 ib" data-act="ames" data-n="-1" aria-label="Mês anterior">‹</button><b>${cmA.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</b><button class="btn2 ib" data-act="ames" data-n="1" aria-label="Próximo mês">›</button></div><div class="cal">${h}</div>`;
}
function autoHTML(){
 if(cfg.funcs===null)cfg.funcs=[...S.funcoes];
 if(cfg.pool===null)cfg.pool=PEOPLE.map(p=>p.id);
 cfg.funcs=cfg.funcs.filter(f=>S.funcoes.includes(f));cfg.pool=cfg.pool.filter(id=>PEOPLE.some(p=>p.id===id));
 if(draft)return draftHTML();
 const tot=genDates(cfg).length;
 return `<section class="card"><h2>Criar escala</h2>${modoChips()}
 <label for="au-n">Nome do culto</label><input id="au-n" value="${esc(cfg.nome)}"><label for="au-h">Horário</label><input type="time" id="au-h" value="${esc(cfg.hora)}">
 <label for="au-w">Dia da semana</label><select id="au-w">${DIAS_L.map((x,i)=>`<option value="${i}" ${+cfg.dow===i?'selected':''}>${x}</option>`).join('')}</select>
 <label for="au-v">Quantas vezes por mês</label><select id="au-v">${[1,2,3,4,5].map(n=>`<option value="${n}" ${+cfg.vezes===n?'selected':''}>${n===5?'Todas as semanas':n+(n>1?' vezes':' vez')}</option>`).join('')}</select>
 <label for="au-m">Gerar para os próximos</label><select id="au-m">${[1,2,3,4,5,6].map(n=>`<option value="${n}" ${+cfg.meses===n?'selected':''}>${n} ${n>1?'meses':'mês'}</option>`).join('')}</select>
 <label>Agenda</label><p class="mut" style="margin:0">${tot} dia(s) com escala. Toque num dia para adicionar ou tirar.</p>${calAuto()}
 <label>Funções de cada escala</label><div class="row wr">${S.funcoes.map(f=>`<label class="pill row" style="margin:0;gap:6px;color:var(--tx)"><input type="checkbox" data-af="${esc(f)}" ${cfg.funcs.includes(f)?'checked':''}>${esc(f)}</label>`).join('')}</div>
 <label>Quem entra no sorteio</label>${PEOPLE.map(p=>`<label class="row" style="margin:4px 0;color:var(--tx)"><input type="checkbox" data-apl="${p.id}" ${cfg.pool.includes(p.id)?'checked':''}>${av(p,26)}${esc(dn(p))}</label>`).join('')}
 <p class="mut">O sorteio divide o trabalho de forma equilibrada e nunca escala quem marcou indisponibilidade no dia.</p>
 <div class="err" id="err">${esc(err)}</div><button class="btn" data-act="gerar">Gerar escala</button></section>`;
}
function draftHTML(){
 const warns=draft.map(x=>({x,v:x.slots.filter(s=>!s.who)})).filter(o=>o.v.length);
 const wh=warns.length?`<div class="pre" style="background:#3a2f17;color:var(--warn);border-radius:14px;padding:10px 12px;margin:10px 0"><b>Atenção:</b> faltam pessoas disponíveis em ${warns.length} dia(s). Ajuste manualmente.\n${warns.map(o=>`• ${br(o.x.date)}: ninguém disponível para ${o.v.map(s=>esc(s.f)).join(', ')}`).join('\n')}</div>`:'';
 const cards=draft.map((x,di)=>{
  const ind=PEOPLE.filter(p=>indisp(p.id,x.date)).map(p=>p.nome);
  return `<div class="pbox"><div class="row sp wr"><b>${dia(x.date)} ${br(x.date)}</b><button class="pill danger" data-act="ddel" data-di="${di}">Descartar dia</button></div><div class="mut">${esc(x.culto)} · ${esc(x.time)}${ind.length?` · Indisponíveis: ${esc(ind.join(', '))}`:''}</div>
  ${x.slots.map((s,si)=>`<div class="row wr" style="margin-top:8px"><select data-dfn="${di}:${si}" aria-label="Função" style="width:130px">${S.funcoes.map(f=>`<option ${f===s.f?'selected':''}>${esc(f)}</option>`).join('')}${S.funcoes.includes(s.f)?'':`<option selected>${esc(s.f)}</option>`}</select><select data-dsel="${di}:${si}" aria-label="Pessoa" style="flex:1;min-width:130px"><option value="">— vazio —</option>${PEOPLE.map(p=>`<option value="${p.id}" ${p.id===s.who?'selected':''}>${esc(dn(p))}${indisp(p.id,x.date)?' (indisponível)':''}</option>`).join('')}</select><button class="pill danger" data-act="drm" data-di="${di}" data-si="${si}" aria-label="Remover função">✕</button></div>${s.who&&indisp(s.who,x.date)?`<div class="err" style="margin:2px 0;min-height:0">${esc(dn(P(s.who)))} marcou indisponibilidade neste dia.</div>`:''}`).join('')}
  <button class="pill" style="margin-top:8px" data-act="dadd" data-di="${di}">+ Função</button></div>`}).join('');
 return `<section class="card"><h2>Escala gerada</h2>${modoChips()}<p class="mut">Revise e ajuste. Nada foi publicado ainda.</p>${wh}${cards}
 <button class="btn" data-act="dpub" style="margin-top:6px">Publicar ${draft.length} escala(s)</button>
 <div class="row" style="margin-top:8px"><button class="btn2" style="flex:1" data-act="dreg">Sortear de novo</button><button class="btn2" style="flex:1" data-act="dback">Voltar</button></div></section>`;
}
function gerar(){
 readCfg();
 const t0=hoje();
 const dates=genDates(cfg);
 if(!dates.length)return setErr('Nenhum dia marcado na agenda.');
 if(!cfg.nome.trim()||!cfg.hora)return setErr('Informe o nome do culto e o horário.');
 if(!cfg.funcs.length)return setErr('Escolha pelo menos uma função.');
 if(!cfg.pool.length)return setErr('Escolha quem entra no sorteio.');
 const load={};PEOPLE.forEach(p=>load[p.id]=S.escalas.filter(e=>e.date>=t0&&e.assign.some(a=>a.who===p.id)).length);
 draft=dates.map(date=>{
  const busy=new Set(S.escalas.filter(e=>e.date===date).flatMap(e=>e.assign.map(a=>a.who)));
  const slots=cfg.funcs.map(f=>({f,who:''}));
  slots.forEach(s=>{
   const cand=cfg.pool.filter(id=>!busy.has(id)&&!indisp(id,date));
   if(!cand.length)return;
   const mn=Math.min(...cand.map(id=>load[id])),best=cand.filter(id=>load[id]===mn);
   const pick=best[Math.floor(Math.random()*best.length)];
   s.who=pick;busy.add(pick);load[pick]++;
  });
  return {date,time:cfg.hora,culto:cfg.nome.trim(),slots};
 });
 err='';render();scrollTo(0,0);
 const falta=draft.filter(x=>x.slots.some(s=>!s.who)).length;
 if(falta)toast(`Faltam pessoas disponíveis em ${falta} dia(s). Veja os avisos.`);
}

/* Ícones, pendências */
const ICO={
 cam:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 smile:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01"/></svg>',
 bell:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
 alvo:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><path d="M9.6 12.2l1.7 1.7 3.2-3.5"/></svg>',
 menu:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
 lapis:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/></svg>'};
const iconBtn=(t,lab,ic,on)=>`<button class="btn2 ib" data-act="go" data-t="${t}" aria-label="${lab}${on?' (há novidades)':''}">${ic}${on?'<i class="dot"></i>':''}</button>`;
function pendCount(){
 let n=futuras().filter(e=>e.assign.some(a=>a.who===me&&a.status==='pending')).length;
 S.pedidos.forEach(p=>p.para.forEach(a=>{if(a.who===me&&a.status==='pend')n++}));
 n+=dsPend().length;
 if(lider()){S.pedidos.forEach(p=>p.para.forEach(a=>{if(a.status==='prazo')n++}));futuras().forEach(e=>e.assign.forEach(a=>{if(a.status==='troca'&&a.who!==me)n++}))}
 return n;
}
function pendenciasV(){
 const conf=futuras().filter(e=>e.assign.some(a=>a.who===me&&a.status==='pending'));
 let h=`<h1>Pendências</h1><section class="card"><h2>Escalas para confirmar</h2>${conf.map(e=>{const i=e.assign.findIndex(x=>x.who===me),a=e.assign[i];return `<div class="item"><div class="date"><span class="mut">${dia(e.date)}</span><b>${e.date.slice(8)}</b></div><div style="flex:1"><div style="font-weight:600">${esc(e.culto)}</div><div class="mut">${esc(e.time)} · ${esc(a.role)}</div><div style="margin-top:8px">${stHTML(e,i)}</div></div></div>`}).join('')||'<p class="mut">Nada para confirmar.</p>'}</section>${cardPend()}${cardDesafios('Desafios',dsPend(),'Nenhum desafio esperando você.')}`;
 if(lider()){
  const rq=S.pedidos.flatMap(p=>p.para.filter(a=>a.status==='prazo').map(a=>({p,a})));
  const tr=futuras().flatMap(e=>e.assign.map((a,i)=>({e,a,i})).filter(x=>x.a.status==='troca'&&x.a.who!==me));
  h+=`<section class="card"><h2>Pedidos de novo prazo</h2>${rq.map(({p,a})=>`<div class="item"><div style="flex:1">${who(P(a.who),26)}<div style="font-weight:600;margin-top:6px">${esc(p.titulo)}</div><div class="mut pre">Novo prazo: ${br(a.novoPrazo)} — ${esc(a.just)}</div><button class="pill okb" style="margin-top:8px" data-act="aceitar" data-p="${p.id}" data-w="${a.who}">Aceitar prazo</button></div></div>`).join('')||'<p class="mut">Nenhum pedido.</p>'}</section>
  <section class="card"><h2>Trocas solicitadas</h2>${tr.map(({e,a,i})=>`<div class="item"><div style="flex:1">${who(P(a.who),26)}<div style="font-weight:600;margin-top:6px">${esc(e.culto)} · ${br(e.date)}</div><div class="mut pre">${esc(a.role)} — Motivo: ${esc(a.motivo)}</div><div style="margin-top:8px">${stHTML(e,i)}</div></div></div>`).join('')||'<p class="mut">Nenhuma troca.</p>'}</section>`;
 }
 return h;
}

/* ---- Ícones do crachá: vetores coloridos e detalhados (48×48) ---- */
const BI_O='#1d1a33';
const bo=(d,f,w=2)=>`<path d="${d}" fill="${f}" stroke="${BI_O}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const br_=(x,y,w,h,r,f,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${BI_O}" stroke-width="${sw}" stroke-linejoin="round"/>`;
const bc_=(x,y,r,f,sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${sw?` stroke="${BI_O}" stroke-width="${sw}"`:''}/>`;
const bl_=(d,c,w=2.4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const BICONS={
 camera:{n:'Câmera',s:()=>
  bo('M17 13l2.5-4.5h9L31 13','#3a3f8f')+br_(4,13,40,28,6,'#6f7cff')+'<path d="M10 13h28a6 6 0 0 1 6 6H4a6 6 0 0 1 6-6z" fill="#8e99ff"/>'+br_(4,13,40,28,6,'none')+bc_(24,27,10,'#fff')+bc_(24,27,7,'#2b2f6e',0)+bc_(24,27,4.2,'#4fa3ff',0)+bc_(21.8,24.8,1.6,'#fff',0)+br_(35,16.5,5,3.5,1.5,'#ffd45c',1.4)},
 clap:{n:'Claquete',s:()=>
  br_(5,20,38,22,4,'#2b2f4d')+'<path d="M5 31h38" stroke="#fff" stroke-opacity=".25" stroke-width="1.6"/>'+bo('M19 28l11 6.500-11 6.500z','#ffd23f',1.8)+
  '<g transform="rotate(-9 6 20)">'+br_(5,9,38,10,2.5,'#fff')+'<path d="M13 9l-5 10h7l5-10zM27 9l-5 10h7l5-10z" fill="'+BI_O+'"/>'+br_(5,9,38,10,2.5,'none')+'</g>'},
 mic:{n:'Microfone',s:()=>
  bl_('M10 22v2a14 14 0 0 0 28 0v-2',BI_O,5.4)+bl_('M10 22v2a14 14 0 0 0 28 0v-2','#8a7bff',2.4)+bl_('M24 38v6M16 44h16',BI_O,5)+bl_('M24 38v6M16 44h16','#8a7bff',2)+
  br_(15,3,18,28,9,'#cfd3e6')+'<path d="M15 12h18M15 17h18M15 22h18" stroke="#8e93ad" stroke-width="1.6"/>'+br_(15,3,18,28,9,'none')+'<rect x="18.500" y="6" width="3" height="11" rx="1.500" fill="#fff"/>'+br_(13,26,22,5,2.500,'#f5c542',1.8)},
 headphones:{n:'Fones',s:()=>
  bl_('M8 29v-5a16 16 0 0 1 32 0v5',BI_O,7.600)+bl_('M8 29v-5a16 16 0 0 1 32 0v5','#8a7bff',3.800)+bl_('M13 13a16 16 0 0 1 12-5','#c9c0ff',1.800)+
  br_(4.500,26,11,17,5,'#ff6b9a')+br_(32.500,26,11,17,5,'#ff6b9a')+'<rect x="7.500" y="29" width="3" height="9" rx="1.500" fill="#ffc0d6"/><rect x="35.500" y="29" width="3" height="9" rx="1.500" fill="#ffc0d6"/>'},
 laptop:{n:'Notebook',s:()=>
  br_(9,7,30,22,3,'#2b2f4d')+'<rect x="12" y="10" width="24" height="16" rx="1.500" fill="#6fd0ff"/><path d="M12 26v-4l7-6 5 4 4-3 8 6v3z" fill="#34b27b"/>'+bc_(30,15,2.300,'#ffe08a',0)+
  bo('M4 31h40l-3 8a3 3 0 0 1-2.800 2H9.800A3 3 0 0 1 7 39z','#cfd3e6')+'<rect x="19" y="33.500" width="10" height="2.400" rx="1.200" fill="#8e93ad"/>'},
 phone:{n:'Celular',s:()=>
  br_(12.500,3,23,42,5.500,'#2b2f4d')+'<rect x="16" y="8.500" width="16" height="29" rx="2" fill="#ff8a3d"/><path d="M16 8.500h16v11H16z" fill="#ffb26b"/>'+bc_(24,23,5.500,'none',0)+'<circle cx="24" cy="23" r="5.500" fill="none" stroke="#fff" stroke-width="2"/>'+bc_(24,23,2,'#fff',0)+bc_(29,18,1,'#fff',0)+'<rect x="20.500" y="5.200" width="7" height="2" rx="1" fill="#8e93ad"/>'+bc_(24,41.200,1.700,'#8e93ad',0)},
 mega:{n:'Megafone',s:()=>
  bo('M11 19L28 9v30L11 29z','#ff6b6b')+br_(2.500,18,9.500,12,3,'#f5c542')+br_(27,7,6,34,3,'#ffd0d0')+bo('M14 31l3 11a2.500 2.500 0 0 0 5-1.200l-2-8.800','#c9962b')+bl_('M37 18c3 3.500 3 8.500 0 12M41 14c5.500 5.500 5.500 14.500 0 20','#f5c542',2.800)},
 chat:{n:'Mensagem',s:()=>
  bo('M8 6h32a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H24l-9 8v-8H8a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z','#7b6be0')+'<path d="M8 6h32a5 5 0 0 1 5 5v4H3v-4a5 5 0 0 1 5-5z" fill="#9a8cf2"/>'+bo('M8 6h32a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H24l-9 8v-8H8a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z','none')+bc_(14.500,22,2.600,'#fff',0)+bc_(24,22,2.600,'#fff',0)+bc_(33.500,22,2.600,'#fff',0)},
 heart:{n:'Coração',s:()=>
  bo('M24 42S5 30 5 17.500A9.500 9.500 0 0 1 24 13a9.500 9.500 0 0 1 19 4.500C43 30 24 42 24 42z','#ef4565')+bl_('M10.500 15a5.500 5.500 0 0 1 7.500-2.500','#ff9fb3',3)+bc_(12.500,20.500,1.600,'#ffc7d2',0)},
 cross:{n:'Cruz',s:()=>
  bo('M19 4h10v14h14v10H29v16H19V28H5V18h14z','#f5c542')+'<path d="M21 6.500h3v13H21zM7.500 20.500h12v3h-12z" fill="#ffe9a0"/><path d="M26 29.500h15v2H26zM26 29.500h2v13h-2z" fill="#c9962b"/>'+bc_(24,23,3.300,'#e5484d',1.600)},
 bible:{n:'Bíblia',s:()=>
  br_(12,39.500,26,5.500,1.600,'#fff3d6',1.800)+br_(9,4,30,38,3.500,'#5b3f9e')+'<rect x="9" y="4" width="6.500" height="38" rx="3" fill="#3f2a78"/>'+br_(9,4,30,38,3.500,'none')+'<path d="M26 11h4v6h6v4h-6v12h-4V21h-6v-4h6z" fill="#f5c542" stroke="#8a5d00" stroke-width="1.200" stroke-linejoin="round"/>'+'<path d="M33 4h3.500v9l-1.750-1.800L33 13z" fill="#e5484d"/>'},
 star:{n:'Estrela',s:()=>
  '<path d="M24 4l6.200 12.600 13.800 2-10 9.800 2.400 13.800L24 35.600 11.600 42.200 14 28.400 4 18.600l13.800-2z" fill="#f5c542"/><path d="M24 4l-6.200 12.600L4 18.600l10 9.800-2.400 13.800L24 35.600z" fill="#ffe08a"/>'+bo('M24 4l6.200 12.600 13.800 2-10 9.800 2.400 13.800L24 35.600 11.600 42.200 14 28.400 4 18.600l13.800-2z','none')},
 flame:{n:'Chama',s:()=>
  bo('M24 3c2 8.500 11 12 11 24a11 11 0 0 1-22 0c0-5 2-8 4-10 0 4 2 6 4 6 0-8-1-14 3-20z','#ff7a1a')+'<path d="M24 22c1 5 6 6 6 12a6 6 0 0 1-12 0c0-3 1-5 3-7 0 3 1 4 2 4 0-3-.5-6 1-9z" fill="#ffd23f"/><path d="M24 33c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#fff6c9"/>'},
 crown:{n:'Coroa',s:()=>
  bo('M5 36L3 14l11 9 10-16 10 16 11-9-2 22z','#f5c542')+'<path d="M8 33l-1.300-10 5.500 4z" fill="#ffe08a"/>'+bo('M5 36h38v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z','#c9962b')+bc_(3,13,2.500,'#ff6b9a',1.500)+bc_(24,6,2.500,'#4fa3ff',1.500)+bc_(45,13,2.500,'#34b27b',1.500)+bc_(14,40,2.200,'#e5484d',1.200)+bc_(24,40,2.200,'#4fa3ff',1.200)+bc_(34,40,2.200,'#34b27b',1.200)},
 trophy:{n:'Troféu',s:()=>
  bl_('M13 10H6v4a8 8 0 0 0 8 8M35 10h7v4a8 8 0 0 1-8 8',BI_O,5.800)+bl_('M13 10H6v4a8 8 0 0 0 8 8M35 10h7v4a8 8 0 0 1-8 8','#f5c542',2.600)+
  bo('M12 5h24v15a12 12 0 0 1-24 0z','#f5c542')+bl_('M16.500 8v11a7.500 7.500 0 0 0 3 6','#fff3a6',3)+'<path d="M24 11.500l2 4 4.400.6-3.200 3 .8 4.400-4-2.100-4 2.100.8-4.400-3.200-3 4.400-.6z" fill="#fff3a6" stroke="#c9962b" stroke-width="1" stroke-linejoin="round"/>'+br_(20.500,32,7,6,1,'#c9962b')+br_(13,38,22,6,2,'#7b6be0')+'<rect x="16" y="39.500" width="16" height="1.800" rx=".9" fill="#a99bf5"/>'},
 bolt:{n:'Raio',s:()=>
  bo('M27 3L8 27h12l-3 18 23-26H28z','#ffd23f')+'<path d="M26 7L13 25h8z" fill="#fff3a6"/>'},
 note:{n:'Música',s:()=>
  bl_('M18 36V9l22-5v30',BI_O,3.400)+bo('M18 9l22-5v8l-22 5z','#ec5fa6')+'<path d="M18 17l22-5" stroke="#ff9fc9" stroke-width="1.600"/>'+'<ellipse cx="12.500" cy="37" rx="6.500" ry="5" fill="#7b6be0" stroke="'+BI_O+'" stroke-width="2" transform="rotate(-20 12.500 37)"/><ellipse cx="34.500" cy="34" rx="6.500" ry="5" fill="#7b6be0" stroke="'+BI_O+'" stroke-width="2" transform="rotate(-20 34.500 34)"/>'},
 palette:{n:'Paleta',s:()=>
  bo('M24 5C12 5 4 14 4 24s8 19 18 19c3 0 4-2 3-4s-1-4 2-4h7c6 0 10-4 10-9C44 13 35 5 24 5z','#f6d9b0')+bc_(13.500,22,3.400,'#e5484d',1.500)+bc_(20,13.500,3.400,'#f5c542',1.500)+bc_(31,13,3.400,'#34b27b',1.500)+bc_(38,22,3.400,'#3b82f6',1.500)+'<ellipse cx="17" cy="33" rx="3.600" ry="3" fill="#fff" stroke="'+BI_O+'" stroke-width="1.600"/>'},
 play:{n:'Vídeo',s:()=>
  br_(4,9,40,30,8,'#ff3d57')+'<path d="M12 9h24a8 8 0 0 1 8 8H4a8 8 0 0 1 8-8z" fill="#ff6e83"/>'+br_(4,9,40,30,8,'none')+'<path d="M19.500 16.500l11.500 7.500-11.500 7.500z" fill="#fff" stroke="#fff" stroke-width="2.600" stroke-linejoin="round"/>'},
 hash:{n:'Hashtag',s:()=>
  br_(5,5,38,38,10,'#3b82f6')+'<path d="M15 5h18a10 10 0 0 1 10 10H5A10 10 0 0 1 15 5z" fill="#6aa5ff"/>'+br_(5,5,38,38,10,'none')+'<path d="M19 13l-3 22M32 13l-3 22M12 20h25M11 29h25" stroke="#fff" stroke-width="3.400" stroke-linecap="round"/>'},
 globe:{n:'Mundo',s:()=>
  bc_(24,24,19,'#4fa3ff')+'<path d="M12 17c3-4 8-4 10-2s-1 5-4 6-3 5-6 4-3-5 0-8z" fill="#34b27b"/><path d="M28 27c3-1 8 0 9 3s-2 7-6 9-6-3-5-6 0-5 2-6z" fill="#34b27b"/><path d="M30 9c3 1 6 3 7 5-2 2-6 2-8 0s-1-4 1-5z" fill="#34b27b"/>'+'<ellipse cx="24" cy="24" rx="8" ry="19" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.600"/><path d="M5 24h38" stroke="#fff" stroke-opacity=".5" stroke-width="1.600"/>'+bl_('M11 14a15 15 0 0 1 9-6','#fff',3)+bc_(24,24,19,'none')},
 sparkle:{n:'Brilho',s:()=>
  bo('M20 5l4 11 11 4-11 4-4 11-4-11-11-4 11-4z','#ffd23f')+bo('M37 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2z','#ec5fa6',1.800)+bo('M38 4l1.400 3.600L43 9l-3.600 1.400L38 14l-1.400-3.600L33 9l3.600-1.400z','#8cc0ff',1.500)},
 rocket:{n:'Foguete',s:()=>
  bo('M14 27l-8 8v6l10-5z','#ff5a6e')+bo('M34 27l8 8v6l-10-5z','#ff5a6e')+bo('M20 33h8l-4 12z','#ffb02e')+'<path d="M22 34h4l-2 6z" fill="#fff3a6"/>'+bo('M24 3c8 5 11 14 10 24l-5 6H19l-5-6C13 17 16 8 24 3z','#f2f4ff')+'<path d="M24 3c4 2.600 6.800 6 8.200 10H15.800C17.200 9 20 5.600 24 3z" fill="#ff5a6e"/>'+bo('M24 3c8 5 11 14 10 24l-5 6H19l-5-6C13 17 16 8 24 3z','none')+bc_(24,21,5,'#4fa3ff')+bc_(22.400,19.400,1.500,'#fff',0)},
 bulb:{n:'Ideia',s:()=>
  bo('M24 3a14 14 0 0 0-8 25.500V33h16v-4.500A14 14 0 0 0 24 3z','#ffd23f')+bl_('M14 16a10 10 0 0 1 6-8','#fff6c9',3)+bl_('M19 22l3 4 2-4 2 4 3-4','#c9962b',2)+br_(16,33,16,4,1.500,'#cfd3e6')+br_(17.500,37,13,4,1.500,'#8e93ad')+bo('M21 41h6l-1 4h-4z','#3a3f5c',1.600)},
 dv_code:{n:'Código',s:()=>'<rect x="4" y="8" width="40" height="32" rx="6" fill="#0f766e"/><path d="M19 18l-7 6 7 6M29 18l7 6-7 6M26 16l-4 16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'},
 dv_term:{n:'Terminal',s:()=>'<rect x="4" y="8" width="40" height="32" rx="6" fill="#1b1f3a"/><path d="M12 18l8 6-8 6" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 31h12" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round"/>'},
 dv_gear:{n:'Engrenagem',s:()=>'<circle cx="24" cy="24" r="9" fill="none" stroke="#6f7cff" stroke-width="5"/><path d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5" stroke="#6f7cff" stroke-width="5" stroke-linecap="round"/>'},
 dv_srv:{n:'Servidor',s:()=>'<rect x="8" y="6" width="32" height="12" rx="3" fill="#6f7cff"/><rect x="8" y="20" width="32" height="12" rx="3" fill="#4a86e8"/><rect x="8" y="34" width="32" height="8" rx="3" fill="#3a3f8f"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="15" cy="26" r="2" fill="#fff"/>'},
 pad:{n:'Game',s:()=>
  bo('M15 12h18c6 0 9 4 10.500 11.500l2 10c.7 4-3.600 6.600-6.400 3.700L33 31H15l-4.100 6.200C8.100 40.100 3.800 37.500 4.500 33.500l2-10C8 16 9 12 15 12z','#7b6be0')+'<path d="M15 12h18c3.500 0 6 1.200 7.600 4H7.400C9 13.200 11.500 12 15 12z" fill="#a99bf5"/>'+bl_('M14 21h8M18 17v8','#fff',3.200)+bc_(33.500,19,2.300,'#ffd23f',0)+bc_(38,23.500,2.300,'#ff5a6e',0)+bc_(29,23.500,2.300,'#4fa3ff',0)+bc_(33.500,28,2.300,'#34b27b',0)},
 medal:{n:'Medalha',s:()=>
  bo('M13 3l8 16 5-3-8-13z','#e5484d')+bo('M35 3l-8 16-5-3 8-13z','#3b82f6')+bc_(24,30,13,'#f5c542')+bc_(24,30,9,'#ffe08a',1.800)+'<path d="M24 24l1.900 3.800 4.200.6-3 3 .7 4.200-3.800-2-3.800 2 .7-4.200-3-3 4.200-.6z" fill="#e5484d"/>'},
 church:{n:'Igreja',s:()=>
  bl_('M24 3v7M21 6h6',BI_O,3.800)+bl_('M24 3v7M21 6h6','#f5c542',1.600)+br_(10,22,28,21,1,'#f2e6ff')+bo('M7 24L24 9l17 15z','#7b6be0')+'<path d="M20 43V33a4 4 0 0 1 8 0v10z" fill="#8b5a2b" stroke="'+BI_O+'" stroke-width="2" stroke-linejoin="round"/>'+bc_(24,19,2.600,'#ffd23f',1.500)+br_(13,29,4,7,2,'#4fa3ff',1.500)+br_(31,29,4,7,2,'#4fa3ff',1.500)},
 live:{n:'Ao vivo',s:()=>
  bl_('M13 13a16 16 0 0 0 0 22M35 13a16 16 0 0 1 0 22M18.500 18a9 9 0 0 0 0 12M29.500 18a9 9 0 0 1 0 12','#ff3d57',3.200)+bc_(24,24,6,'#ff3d57')+bc_(22.400,22.400,1.600,'#ffb3bf',0)},
 screen:{n:'Telão',s:()=>
  bl_('M24 31v11M13 45l11-4 11 4',BI_O,4.400)+bl_('M24 31v11M13 45l11-4 11 4','#8e93ad',1.800)+br_(5,5,38,27,3,'#fff')+'<rect x="8.500" y="8.500" width="31" height="20" rx="1" fill="#6fd0ff"/><path d="M8.500 28.500l9-10 6 6 5-5 11 9z" fill="#34b27b"/>'+bc_(33,14,2.600,'#ffe08a',0)}
};
const BICO_KEYS=Object.keys(BICONS);
const biconSVG=(k,cls)=>`<svg class="${cls||'bico'}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${(BICONS[k]||BICONS.star).s()}</svg>`;

/* Crachá digital */
const CORES_C=['#7b6be0','#4a86e8','#2bb6c4','#4fb386','#8bc34a','#e0b43a','#e87a35','#dc5050','#f06292','#c850e0'];
const STK=['📷','🎥','🎬','💻','📣','💬','🙏','🪪'];
const FONTES_C=[
 {id:'sora',n:'Sora',f:"Sora,system-ui,sans-serif",w:700,k:1},
 {id:'playfair',n:'Playfair',f:"'Playfair Display',Georgia,serif",w:700,k:.95},
 {id:'cinzel',n:'Cinzel',f:"Cinzel,Georgia,serif",w:700,k:.88},
 {id:'bebas',n:'Bebas Neue',f:"'Bebas Neue',Impact,sans-serif",w:400,k:1.25},
 {id:'oswald',n:'Oswald',f:"Oswald,'Arial Narrow',sans-serif",w:600,k:1.05},
 {id:'righteous',n:'Righteous',f:"Righteous,system-ui,sans-serif",w:400,k:1},
 {id:'orbitron',n:'Orbitron',f:"Orbitron,system-ui,sans-serif",w:700,k:.82},
 {id:'pacifico',n:'Pacifico',f:"Pacifico,cursive",w:400,k:.88},
 {id:'lobster',n:'Lobster',f:"Lobster,cursive",w:400,k:1.02},
 {id:'dancing',n:'Dancing Script',f:"'Dancing Script',cursive",w:700,k:1.15},
 {id:'caveat',n:'Caveat',f:"Caveat,cursive",w:700,k:1.3},
 {id:'marker',n:'Permanent Marker',f:"'Permanent Marker',cursive",w:400,k:.88}];
const fonteC=id=>FONTES_C.find(f=>f.id===id)||FONTES_C[0];
function ensureFontes(){if(document.getElementById('bfonts'))return;const l=document.createElement('link');l.id='bfonts';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Cinzel:wght@700&family=Bebas+Neue&family=Oswald:wght@600&family=Righteous&family=Orbitron:wght@700&family=Pacifico&family=Lobster&family=Dancing+Script:wght@700&family=Caveat:wght@700&family=Permanent+Marker&display=swap';document.head.appendChild(l)}
const cr=id=>{const c=(S.crachas||{})[id]||{};return {cor:c.cor||'#e0b43a',stickers:c.stickers||[],fonte:c.fonte||'sora'}};
const hex2rgb=h=>{h=String(h).replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16)||0;return [n>>16&255,n>>8&255,n&255]};
const inkOn=h=>{const [r,g,b]=hex2rgb(h);return (r*.299+g*.587+b*.114)/255>.62?'#17161c':'#ffffff'};
const bdNum=p=>{let h=0;for(const ch of String(p.id))h=(h*31+ch.charCodeAt(0))>>>0;return h};
function bdBars(h){let x=h||7,bars=[],pos=0;for(let i=0;i<44;i++){x=(Math.imul(x,1103515245)+12345)>>>0;const w=1+((x>>>16)%3),g=1+((x>>>20)%2);bars.push([pos,w]);pos+=w+g*.8}return {bars,total:pos}}
function barcodeSVG(h){const {bars,total}=bdBars(h);return `<svg viewBox="0 0 ${total.toFixed(1)} 20" preserveAspectRatio="none" aria-hidden="true">${bars.map(([x,w])=>`<rect x="${x.toFixed(1)}" y="0" width="${w}" height="20" fill="#2a2640"/>`).join('')}</svg>`}
function bdStats(p){let nv=1,es=0;try{nv=Math.floor(gmXP(p.id)/100)+1}catch(e){}try{es=met(p.id).cum}catch(e){}return {nv,es}}
const stkInner=s=>String(s.e).startsWith('ic:')?biconSVG(String(s.e).slice(3)):esc(s.e);
function badgeHTML(p,c,edit){
 const f=S.fotos[p.id],ft=fonteC(c.fonte);if(ft.id!=='sora')ensureFontes();
 const [r,g,b]=hex2rgb(c.cor),h=bdNum(p),num=1000+h%9000,st=bdStats(p);
 const ph=f?`<img src="${f}" alt="">`:`<span style="background:${p.cor}">${esc(p.nome[0])}</span>`;
 return `<div class="bw" style="--bc:${c.cor};--bg:rgba(${r},${g},${b},.42);--bi:${inkOn(c.cor)}"><div class="strap" aria-hidden="true"></div><div class="bd"><div class="bt"><i class="slot"></i><div class="bh"><img src="${LOGO}" alt=""><span>ESCALAS DA MÍDIA</span></div>${isB(p)?bdayBack():''}<div class="phr"><div class="ph">${ph}</div></div>${isB(p)?bdayHat():''}</div><div class="nm"><i class="rk">${p.lider?'LÍDER DA MÍDIA':'VOLUNTÁRIO(A)'}</i><b class="nn" style="font-family:${ft.f};font-weight:${ft.w};font-size:${(8.6*ft.k).toFixed(2)}cqw">${esc(dn(p))}</b>${isB(p)?'<small>🎂 Feliz aniversário!</small>':''}<em class="dv" aria-hidden="true"></em><div class="chips"><b>NÍVEL ${st.nv}</b><b>${st.es} ESCALA${st.es===1?'':'S'}</b></div></div><div class="bcode">${barcodeSVG(h)}<small>ID ${num}</small></div><div class="ft">EQUIPE DE MÍDIAS SOCIAIS</div>${c.stickers.map((s,i)=>`<span class="stk" data-i="${i}" style="left:${s.x}%;top:${s.y}%" aria-hidden="true">${stkInner(s)}</span>`).join('')}</div>${edit?`<button class="edt" data-act="badgeedit" aria-label="Editar crachá">${ICO.lapis}</button>`:''}</div>`;
}
const cardBadge=()=>`<div style="margin:54px 0 20px">${badgeHTML(P(me),cr(me),true)}<div class="row" style="justify-content:center;margin-top:10px"><button class="dlpng" data-act="badgepng">Baixar PNG</button></div></div>`;
/* badgeEditor antigo removido (unificado em cosEditor) */
const bdImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function badgePNG(){
 const p=P(me),c=cr(me),ft=fonteC(c.fonte),W=720,CW=600,CH=900,X=60,Y=96,cx=W/2;
 const cv=document.createElement('canvas');cv.width=W;cv.height=CH+Y+48;const x=cv.getContext('2d');
 ensureFontes();
 try{await document.fonts.load('700 48px Sora');await document.fonts.load(`${ft.w} 48px ${ft.f}`)}catch(e){}
 const FN='Sora, system-ui, -apple-system, sans-serif',[R,G,B]=hex2rgb(c.cor),ink=inkOn(c.cor),h=bdNum(p),st=bdStats(p),bd=isB(p);
 const BT=CH*.48,NM=CH*.28,BC=CH*.12,FT=CH*.12;
 const rr=(a,b,w,hh,r)=>{x.beginPath();if(x.roundRect)x.roundRect(a,b,w,hh,r);else x.rect(a,b,w,hh)};
 const sp=(v)=>{if('letterSpacing' in x)x.letterSpacing=v};
 /* tira da lanyard */
 x.fillStyle=c.cor;x.globalAlpha=.9;x.fillRect(cx-45,0,90,Y+40);x.globalAlpha=1;
 x.save();rr(X,Y,CW,CH,48);x.clip();
 x.fillStyle='#f7f5fb';x.fillRect(X,Y,CW,CH);
 /* topo escuro com brilho na cor de destaque */
 let g=x.createLinearGradient(X,Y,X+CW*.4,Y+BT);g.addColorStop(0,'#272250');g.addColorStop(1,'#0e0c1c');x.fillStyle=g;x.fillRect(X,Y,CW,BT);
 g=x.createRadialGradient(cx,Y,10,cx,Y,CW*.75);g.addColorStop(0,`rgba(${R},${G},${B},.45)`);g.addColorStop(1,`rgba(${R},${G},${B},0)`);x.fillStyle=g;x.fillRect(X,Y,CW,BT);
 const pcy=Y+BT*.6;
 x.strokeStyle='rgba(255,255,255,.06)';x.lineWidth=2;for(let r=120;r<520;r+=34){x.beginPath();x.arc(cx,pcy,r,0,Math.PI*2);x.stroke()}
 x.fillStyle='#09080c';rr(cx-60,Y+26,120,20,10);x.fill();
 /* marca */
 const lg=await bdImg(LOGO);x.textAlign='left';x.textBaseline='middle';x.font=`700 20px ${FN}`;sp('4px');
 const bt='ESCALAS DA MÍDIA',tw=x.measureText(bt).width,lw=lg?lg.width/lg.height*38:0,tot=lw+(lg?12:0)+tw,bx=cx-tot/2,by=Y+84;
 if(lg)x.drawImage(lg,bx,by-19,lw,38);x.fillStyle='rgba(255,255,255,.78)';x.fillText(bt,bx+lw+(lg?12:0),by);sp('0px');
 /* fotografia */
 const PR=124,img=S.fotos[p.id]?await bdImg(S.fotos[p.id]):null;
 x.save();x.shadowColor=`rgba(${R},${G},${B},.7)`;x.shadowBlur=46;x.fillStyle=c.cor;x.beginPath();x.arc(cx,pcy,PR+14,0,Math.PI*2);x.fill();x.restore();
 x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.arc(cx,pcy,PR+22,0,Math.PI*2);x.arc(cx,pcy,PR+14,0,Math.PI*2,true);x.fill('evenodd');
 x.fillStyle='#fff';x.beginPath();x.arc(cx,pcy,PR+4,0,Math.PI*2);x.fill();
 x.save();x.beginPath();x.arc(cx,pcy,PR,0,Math.PI*2);x.clip();
 if(img){const s=Math.max(2*PR/img.width,2*PR/img.height);x.drawImage(img,cx-img.width*s/2,pcy-img.height*s/2,img.width*s,img.height*s)}
 else{x.fillStyle=p.cor;x.fillRect(cx-PR,pcy-PR,2*PR,2*PR);x.fillStyle='#fff';x.font=`700 110px ${FN}`;x.textAlign='center';x.textBaseline='middle';x.fillText(p.nome[0],cx,pcy+4)}
 x.restore();
 /* nome e detalhes */
 const ny=Y+BT,role=p.lider?'LÍDER DA MÍDIA':'VOLUNTÁRIO(A)';
 x.textAlign='center';x.textBaseline='middle';x.font=`700 22px ${FN}`;sp('4px');
 const rw=x.measureText(role).width+54;x.fillStyle=c.cor;rr(cx-rw/2,ny+22,rw,40,20);x.fill();x.fillStyle=ink;x.fillText(role,cx,ny+43);sp('0px');
 let fs=Math.round(58*ft.k);x.font=`${ft.w} ${fs}px ${ft.f}`;while(x.measureText(dn(p)).width>CW-60&&fs>22){fs-=2;x.font=`${ft.w} ${fs}px ${ft.f}`}
 x.fillStyle='#17161c';x.fillText(dn(p),cx,ny+NM*(bd?.45:.5)+4);
 if(bd){x.fillStyle='#5b5670';x.font=`600 26px ${FN}`;x.fillText('🎂 Feliz aniversário!',cx,ny+NM*.62)}
 const dy=ny+NM*.7;g=x.createLinearGradient(cx-150,0,cx+150,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,c.cor);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(cx-150,dy-2,300,4);
 x.fillStyle=c.cor;x.save();x.translate(cx,dy);x.rotate(Math.PI/4);x.fillRect(-7,-7,14,14);x.restore();
 x.font=`700 22px ${FN}`;sp('2px');
 const chips=[`NÍVEL ${st.nv}`,`${st.es} ESCALA${st.es===1?'':'S'}`],cws=chips.map(t=>x.measureText(t).width+40),cy2=ny+NM*.86;let cxx=cx-(cws[0]+cws[1]+14)/2;
 chips.forEach((t,i)=>{x.fillStyle='#ece9f6';rr(cxx,cy2-18,cws[i],36,18);x.fill();x.fillStyle='#4a4566';x.fillText(t,cxx+cws[i]/2,cy2+1);cxx+=cws[i]+14});sp('0px');
 /* código de barras */
 const by0=Y+BT+NM;x.fillStyle='#fff';x.fillRect(X,by0,CW,BC);x.strokeStyle='#d9d4ec';x.lineWidth=2;x.setLineDash([8,6]);x.beginPath();x.moveTo(X,by0+1);x.lineTo(X+CW,by0+1);x.stroke();x.setLineDash([]);
 const {bars,total}=bdBars(h),sc=250/total,bx0=X+60;x.fillStyle='#2a2640';bars.forEach(([bx2,w])=>x.fillRect(bx0+bx2*sc,by0+22,w*sc,BC-44));
 x.fillStyle='#5b5670';x.font='600 22px "Courier New",monospace';x.textAlign='left';x.fillText('ID '+(1000+h%9000),bx0+270,by0+BC/2);
 /* rodapé */
 x.fillStyle=c.cor;x.fillRect(X,Y+CH-FT,CW,FT);x.fillStyle=ink;x.textAlign='center';x.font=`700 25px ${FN}`;sp('3px');x.fillText('EQUIPE DE MÍDIAS SOCIAIS',cx,Y+CH-FT/2,CW-110);sp('0px');
 x.globalAlpha=.7;[X+46,X+CW-46].forEach(px=>{x.beginPath();x.arc(px,Y+CH-FT/2,6,0,Math.PI*2);x.fill()});x.globalAlpha=1;
 /* aniversário */
 x.font='78px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';
 if(bd){
  const cols=['#ff5a7a','#ffd23f','#4dd0e1','#7bed9f','#c850e0','#ff9f43'];
  for(let i=0;i<26;i++){const w=10+(i%3)*5;x.save();x.translate(X+((i*37+11)%96+2)/100*CW,Y+((i*53+7)%80+4)/100*BT);x.rotate(((i*47)%360)*Math.PI/180);x.fillStyle=cols[i%6];x.fillRect(-w/2,-w*.85,w,w*1.7);x.restore()}
  x.fillText('🎂',X+.08*CW,Y+.74*BT);x.fillText('🧁',X+.82*CW,Y+.7*BT);x.fillText('🎈',X+.14*CW,Y+.16*BT);
  const hw=.21*CW,s=hw/60;x.save();x.translate(X+.55*CW+hw/2,Y+.2*BT);x.rotate(14*Math.PI/180);x.translate(-30*s,-35*s);x.scale(s,s);
  x.fillStyle='#ff5a7a';x.beginPath();x.moveTo(30,6);x.lineTo(50,60);x.lineTo(10,60);x.closePath();x.fill();
  x.fillStyle='#ffd23f';x.beginPath();x.moveTo(18.1,38);x.lineTo(41.9,38);x.lineTo(44.9,46);x.lineTo(15.1,46);x.closePath();x.fill();
  x.beginPath();x.moveTo(24.8,20);x.lineTo(35.2,20);x.lineTo(37.4,26);x.lineTo(22.6,26);x.closePath();x.fill();
  x.beginPath();x.arc(30,6,5,0,Math.PI*2);x.fill();x.fillStyle='#c850e0';x.fillRect(8,58,44,6);x.restore();
 }
 /* ícones */
 for(const s of c.stickers){
  const px=X+s.x/100*CW,py=Y+s.y/100*CH;
  if(String(s.e).startsWith('ic:')){
   const k=String(s.e).slice(3),im=await bdImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="192" height="192">${(BICONS[k]||BICONS.star).s()}</svg>`));
   if(im){x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=8;x.shadowOffsetY=3;x.drawImage(im,px-39,py-39,78,78);x.restore()}
  }else{x.fillStyle='#000';x.fillText(s.e,px,py)}
 }
 x.restore();
 cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`cracha-${p.nome}.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/png');
}

/* Aniversários */
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const nasc=p=>p&&p.nasc&&/^\d\d-\d\d$/.test(p.nasc)?p.nasc:'';
const nascTxt=n=>n?`${n.slice(3)}/${n.slice(0,2)}`:'';
const isB=p=>!!nasc(p)&&nasc(p)===hoje().slice(5);
function ensureNasc(){let ch=false;S.pessoas.forEach(p=>{if(p.nasc===undefined&&BDAY[p.id]){p.nasc=BDAY[p.id];ch=true}});if(ch)flush()}
function diasAte(n){
 const t=new Date();t.setHours(12,0,0,0);
 let d=new Date(t.getFullYear(),+n.slice(0,2)-1,+n.slice(3),12);
 if(d<t&&ld(d)!==ld(t))d=new Date(t.getFullYear()+1,+n.slice(0,2)-1,+n.slice(3),12);
 return Math.round((d-t)/864e5);
}
function bdayBack(){
 const cols=['#ff5a7a','#ffd23f','#4dd0e1','#7bed9f','#c850e0','#ff9f43'];let h='';
 for(let i=0;i<26;i++){const w=1.6+(i%3)*.7;h+=`<i class="cf" style="left:${(i*37+11)%96+2}%;top:${(i*53+7)%80+4}%;width:${w}cqw;height:${(w*1.7).toFixed(1)}cqw;background:${cols[i%6]};transform:rotate(${(i*47)%360}deg);animation-delay:${(i%7)*.25}s"></i>`}
 return h+`<span class="cake" style="left:8%;top:62%">🎂</span><span class="cake" style="left:80%;top:58%">🧁</span><span class="cake" style="left:14%;top:14%">🎈</span>`;
}
const bdayHat=()=>`<svg class="hat" viewBox="0 0 60 70" aria-hidden="true"><path d="M30 6L50 60H10Z" fill="#ff5a7a"/><path d="M18.1 38h23.8l3 8H15.1zM24.8 20h10.4l2.2 6H22.6z" fill="#ffd23f"/><circle cx="30" cy="6" r="5" fill="#ffd23f"/><rect x="8" y="58" width="44" height="6" rx="3" fill="#c850e0"/></svg>`;
function cardBday(){
 const L=PEOPLE.filter(isB);if(!L.length)return '';
 const n=L.map(p=>`<span class="bname">${esc(dn(p))}</span>`),j=n.length>1?n.slice(0,-1).join(', ')+' e '+n[n.length-1]:n[0];
 return `<section class="card bcard"><div class="row" style="gap:8px;margin-bottom:8px">${L.map(p=>av(p,52)).join('')}</div><h2 style="font-size:19px;margin:0 0 6px">🎉 Hoje é aniversário de ${j}!</h2><p class="pre" style="margin:0">A equipe de mídias sociais deseja um dia abençoado, cheio de alegria e paz. Parabéns! 🎂🙏</p></section>`;
}
function cardAniv(){
 const mm=hoje().slice(5,7),L=PEOPLE.filter(p=>nasc(p).slice(0,2)===mm).sort((a,b)=>nasc(a).localeCompare(nasc(b)));
 return `<section class="card"><h2>Aniversariantes de ${MES[+mm-1]}</h2>${L.map(p=>`<div class="item row" style="align-items:center">${av(p,34)}<span style="flex:1"><b>${esc(dn(p))}</b></span><span class="pill ${isB(p)?'chip on':''}">${isB(p)?'Hoje 🎂':nascTxt(nasc(p))}</span></div>`).join('')||'<p class="mut">Ninguém faz aniversário neste mês.</p>'}<button class="btn2" style="width:100%;margin-top:8px" data-act="go" data-t="aniversarios">Ver todos</button></section>`;
}
function aniversarios(){
 const L=PEOPLE.filter(p=>nasc(p)).sort((a,b)=>diasAte(nasc(a))-diasAte(nasc(b))),sem=PEOPLE.filter(p=>!nasc(p));
 return `<h1>Aniversariantes</h1>${cardBday()}<section class="card"><h2>Próximos aniversários</h2>${L.map(p=>{const d=diasAte(nasc(p));return `<div class="item row" style="align-items:center">${av(p,38)}<span style="flex:1"><b>${esc(dn(p))}</b><span class="mut" style="display:block">${+nasc(p).slice(3)} de ${MES[+nasc(p).slice(0,2)-1]}</span></span><span class="pill ${d===0?'chip on':''}">${d===0?'Hoje 🎂':d===1?'Amanhã':'em '+d+' dias'}</span></div>`}).join('')||'<p class="mut">Nenhuma data cadastrada.</p>'}</section>${sem.length?`<section class="card"><h2>Sem data cadastrada</h2><p class="mut">${sem.map(p=>esc(dn(p))).join(', ')}. Cada pessoa cadastra a sua no Perfil.</p></section>`:''}`;
}
function nascCard(){
 const n=nasc(P(me)),[m,d]=n?n.split('-'):['',''];
 return `<section class="card"><h2>Aniversário</h2><p class="mut">Só dia e mês. Aparece na lista de aniversariantes da equipe.</p><div class="row" style="align-items:flex-start"><div style="flex:1"><label for="n-d">Dia</label><select id="n-d"><option value="">—</option>${Array.from({length:31},(_,i)=>`<option value="${pad(i+1)}" ${d===pad(i+1)?'selected':''}>${i+1}</option>`).join('')}</select></div><div style="flex:2"><label for="n-m">Mês</label><select id="n-m"><option value="">—</option>${MES.map((x,i)=>`<option value="${pad(i+1)}" ${m===pad(i+1)?'selected':''}>${x}</option>`).join('')}</select></div></div><div class="err" id="err4"></div><button class="btn" data-act="nascsave">Salvar aniversário</button></section>`;
}

/* Compartilhar no WhatsApp */
/* ===== COMPARTILHAR NO WHATSAPP ===== */
let shSel='';
const hf=t=>{const [h,m]=t.split(':');return m==='00'?`${+h}h`:`${+h}h${m}`};
function shOpts(){
 const cur=hoje().slice(0,7),ms=[...new Set([...S.escalas.map(e=>e.date.slice(0,7)),cur])].sort();
 return [...ms.map(k=>({v:'m:'+k,l:`Mês inteiro — ${MES[+k.slice(5)-1]} de ${k.slice(0,4)}`})),...sorted().filter(e=>e.date>=hoje()).map(e=>({v:'e:'+e.id,l:`Culto — ${dia(e.date)} ${br(e.date).slice(0,5)} · ${e.culto}`}))];
}
function shText(sel){
 const k=sel.slice(0,1),v=sel.slice(2);
 const L=k==='e'?S.escalas.filter(e=>String(e.id)===v):sorted().filter(e=>e.date.startsWith(v));
 const tit=k==='e'&&L[0]?`ESCALA · ${L[0].culto.toUpperCase()}`:`ESCALA DE ${MES[+v.slice(5)-1].toUpperCase()}/${v.slice(0,4)}`;
 let t=`📅 *${tit}*\n📸 Equipe de Mídias Sociais\n`;
 if(!L.length)return t+'\nNenhuma escala marcada.';
 L.forEach(e=>{
  t+=`\n🗓️ *${dia(e.date)}, ${br(e.date).slice(0,5)} às ${hf(e.time)}*\n⛪ ${e.culto}\n`;
  t+=e.assign.length?e.assign.map(a=>`👤 ${dn(P(a.who))} — ${a.role}`).join('\n')+'\n':'👤 Equipe a definir\n';
  if(e.mus&&e.mus.nome)t+=`🎵 ${e.mus.nome}${e.mus.cantor?' — '+e.mus.cantor:''}\n`;if(e.songs&&e.songs.length)t+=`🎵 ${e.dept}: ${e.songs.join(', ')}\n`;
  if(e.notas)t+=`📝 ${e.notas}\n`;
 });
 if(k==='m'){const bd=PEOPLE.filter(p=>nasc(p).slice(0,2)===v.slice(5)).sort((a,b)=>nasc(a).localeCompare(nasc(b)));if(bd.length)t+=`\n🎂 Aniversariantes: ${bd.map(p=>`${dn(p)} (${nascTxt(nasc(p))})`).join(', ')}\n`}
 return t+'\n🙏 Deus abençoe a equipe!';
}
function shareCard(){
 const o=shOpts();
 if(!o.some(x=>x.v===shSel))shSel=(o.find(x=>x.v==='m:'+hoje().slice(0,7))||o[0]).v;
 return `<section class="card"><h2>Compartilhar escala</h2><label for="sh-sel">O que compartilhar</label><select id="sh-sel">${o.map(x=>`<option value="${x.v}" ${x.v===shSel?'selected':''}>${esc(x.l)}</option>`).join('')}</select><label>Prévia do texto</label><div class="pre shbox">${esc(shText(shSel))}</div><div class="row wr" style="margin-top:12px"><button class="btn" style="flex:1;min-width:190px;background:#1f9d55" data-act="wapp">Compartilhar no WhatsApp</button><button class="btn2" style="flex:1;min-width:120px" data-act="copiar">Copiar texto</button></div></section>`;
}

/* Ligação com o Supabase: leitura, gravação e sincronização */
/* ===== LIGAÇÃO COM O SUPABASE ===== */
const SB='https://gfhmygmmfficrwoqdegf.supabase.co';
const SBKEY='sb_publishable_xAwkn-XF77GNbPtsaLmNag_p7nDr8Na';
const kOK=k=>{if(/^nx_/.test(k)&&!KEYS.includes(k))KEYS.push(k);return KEYS.includes(k)};
const KEYS=['escalas','avisos','pedidos','sugestoes','pessoas','funcoes','senhas','fotos','indisp','crachas','desafios','rkZero','jogo'];
let snap={},rts={},syncT=new Set(),busy=false,again=false,dirty=false,pendingR=false,online=false,timer=null;
async function sbReq(method,path,body,prefer){
 const h={apikey:SBKEY,'Content-Type':'application/json'};if(prefer)h.Prefer=prefer;
 const r=await fetch(`${SB}/rest/v1/${path}`,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body)});
 if(!r.ok)throw new Error(r.status+' '+(await r.text()).slice(0,160));
 const t=await r.text();return t?JSON.parse(t):[];
}
const sb=p=>sbReq('GET',p);
async function push(ks){
 const sent=ks.map(k=>[k,JSON.stringify(S[k])]);
 const rows=await sbReq('POST','dados?on_conflict=chave',sent.map(([k,v])=>({chave:k,valor:JSON.parse(v)})),'resolution=merge-duplicates,return=representation');
 rows.forEach(x=>rts[x.chave]=x.atualizado);
 sent.forEach(([k,v])=>snap[k]=v);
}
function diff(){return{ks:KEYS.filter(k=>JSON.stringify(S[k])!==snap[k]),cAdd:S.chat.filter(m=>!syncT.has(m.t)),cDel:[...syncT].filter(t=>!S.chat.some(m=>m.t===t))}}
async function flush(){
 saveOfflineQ();
 if(!online){setSyncState('off');return}
 if(busy){again=true;return}
 const {ks,cAdd,cDel}=diff();
 if(!ks.length&&!cAdd.length&&!cDel.length){clearOfflineQ();return}
 busy=true;setSyncState('sync');
 try{
  if(ks.length)await push(ks);
  if(cAdd.length){await sbReq('POST','chat_msgs',cAdd.map(m=>({quem:m.who,texto:m.text,t:m.t})));cAdd.forEach(m=>syncT.add(m.t))}
  if(cDel.length){await sbReq('DELETE',S.chat.length?`chat_msgs?t=in.(${cDel.join(',')})`:'chat_msgs?t=gte.0');cDel.forEach(t=>syncT.delete(t))}
  clearOfflineQ();setSyncState('on');
 }catch(e){console.error(e);saveOfflineQ();setSyncState('off');toast('Sem conexão. Alterações salvas localmente para envio.')}
 busy=false;
 if(again){again=false;flush()}
}
async function pull(){
 const rows=await sb('dados?select=chave,atualizado');
 const chg=rows.filter(r=>kOK(r.chave)&&rts[r.chave]!==r.atualizado).map(r=>r.chave);
 let changed=false;const oldA=new Set(S.avisos.map(a=>a.id)),oldD=new Set((S.desafios||[]).map(d=>d.id));
 if(chg.length){const full=await sb(`dados?select=chave,valor,atualizado&chave=in.(${chg.join(',')})`);full.forEach(r=>{let base=null;try{base=JSON.parse(snap[r.chave]||'null')}catch(e){}const dirtyK=JSON.stringify(S[r.chave])!==snap[r.chave];S[r.chave]=dirtyK?mergeKeyVal(r.chave,r.valor,S[r.chave],base):r.valor;rts[r.chave]=r.atualizado;snap[r.chave]=JSON.stringify(r.valor)});changed=true}
  const ids=new Set((await sb('chat_msgs?select=t&order=t.desc&limit=150')).map(r=>r.t));
  const miss=[...ids].filter(t=>!syncT.has(t)),gone=[...syncT].filter(t=>!ids.has(t));
  if(miss.length||gone.length){
   const add=miss.length?(await sb(`chat_msgs?select=*&t=in.(${miss.join(',')})`)).map(m=>({who:m.quem,text:m.texto,t:m.t})):[];
   S.chat=S.chat.filter(m=>!gone.includes(m.t)).concat(add).sort((a,b)=>a.t-b.t);
   syncT=new Set(S.chat.map(m=>m.t));changed=true;
  }
 if(changed){
  PEOPLE=S.pessoas.filter(p=>!p.dev);typeof devMig==='function'&&devMig();
  S.avisos.filter(a=>!oldA.has(a.id)&&a.para.includes(me)&&a.autor!==me).forEach(a=>toast('Novo aviso: '+a.titulo));
  (S.desafios||[]).filter(d=>!oldD.has(d.id)&&d.para.includes(me)&&d.autor!==me).forEach(d=>toast('Novo desafio: '+d.titulo));
  if(dirty||gLive||document.querySelector('.ov'))pendingR=true;else renderKeep();
 }
}
function renderKeep(){const m=$('msg'),v=m&&m.value,f=m&&document.activeElement===m,nb=tab==='chat'&&innerHeight+scrollY>=document.body.scrollHeight-140;render();const n=$('msg');if(n&&m){n.value=v;if(f)n.focus()}if(nb&&tab==='chat')scrollDown()}
async function poll(){
 if(busy||document.visibilityState!=='visible')return;
 try{
  const d=diff();
  if(d.ks.length||d.cAdd.length||d.cDel.length){await flush();return}
  await pull();
  if(pendingR&&!dirty&&!gLive&&!document.querySelector('.ov')){pendingR=false;renderKeep()}
 }catch(e){console.error(e)}
}
async function boot(){
 await handleGoogleCallback();
 $('app').innerHTML=`<div style="text-align:center;margin-top:60px"><img class="logo" src="${LOGO}" alt="Escala Church Mídia" style="height:150px"><p class="mut">Conectando…</p></div>`;
 try{
  const rows=await sb('dados?select=chave,valor,atualizado');
  S=base();PEOPLE=S.pessoas.filter(p=>!p.dev);typeof devMig==='function'&&devMig();
  if(!rows.length){online=true;await push(KEYS)}
  else{rows.forEach(r=>{if(kOK(r.chave)){S[r.chave]=r.valor;rts[r.chave]=r.atualizado}});KEYS.forEach(k=>snap[k]=JSON.stringify(S[k]))}
  S.chat=(await sb('chat_msgs?select=*&order=t.desc&limit=150')).reverse().map(m=>({who:m.quem,text:m.texto,t:m.t}));
  syncT=new Set(S.chat.map(m=>m.t));
  PEOPLE=S.pessoas.filter(p=>!p.dev);typeof devMig==='function'&&devMig();online=true;ensureNasc();
  try{
   const rawQ=localStorage.getItem(OFF_Q_KEY);
   if(rawQ){
    const q=JSON.parse(rawQ);
    if(q&&q.ks)Object.keys(q.ks).forEach(k=>{if(kOK(k)){let base=null;try{base=JSON.parse(snap[k]||'null')}catch(e){}S[k]=mergeKeyVal(k,S[k],q.ks[k],base)}});
    if(q&&Array.isArray(q.cAdd))q.cAdd.forEach(m=>{if(!syncT.has(m.t)&&!S.chat.some(x=>x.t===m.t))S.chat.push(m)});
    setTimeout(flush,200);
   }
  }catch(e){}
  try{me=MS.getItem('me_midia')}catch(e){}
  if(!me&&gAuth&&gAuth.email){const gp=findPersonByEmail(gAuth.email);if(gp){me=gp.id;try{MS.setItem('me_midia',me)}catch(e){}}}
  setSyncState('on');startRealtime();
  render();
  pushSync().then(()=>{if(tab==='perfil'&&!document.querySelector('.ov'))render()});
  if(!timer){
   timer=setInterval(poll,8000);
   document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&online)poll()});
   window.addEventListener('online',()=>{online=true;flush().then(()=>poll())});
  }
 }catch(e){
  console.error(e);online=false;
  $('app').innerHTML=`<div style="text-align:center;margin-top:40px"><img class="logo" src="${LOGO}" alt="Escala Church Mídia" style="height:110px"></div><h1 style="margin-top:20px">Sem conexão</h1><p class="mut">Não consegui falar com o banco de dados. Confira a internet e se o SQL de ligação já foi executado no Supabase.</p><p class="mut">${esc(e.message)}</p><button class="btn" data-act="retry">Tentar de novo</button>`;
 }
}

/* Renderização principal e navegação */
const BAR=[['home','Início'],['agenda','Agenda'],['avisos','Avisos'],['chat','Chat'],['perfil','Perfil']];
const vis=s=>!s.show||s.show();
function render(){
 dirty=false;bicoSync();
 const app=$('app');
 if(me&&!S.pessoas.find(p=>p.id===me)){me=null;try{MS.removeItem('me_midia')}catch(e){}}
 document.body.classList.toggle('lg',!me);
 document.body.classList.toggle('menu-open',!!menu);
 if(!me){document.body.classList.remove('gmb','gm-play');app.innerHTML=login();return}
 const s=SECTIONS.find(x=>x.k===tab&&vis(x))||SECTIONS[0];tab=s.k;
 if(tab==='avisos'||tab==='notificacoes'){novos=new Set(naoLidos().map(a=>a.id));let ch=0;S.avisos.forEach(a=>{a.lido=a.lido||[];if(!a.lido.includes(me)){a.lido.push(me);ch=1;xpAdd(CFG().aviso)}});if(tab==='notificacoes'&&dsMarcar())ch=1;if(ch)save()}
 xpApply();xpLogin();const p=P(me),dot=naoLidos().length?'<i class="dot"></i>':'';
 const _sl=syncState==='sync'?'Sincronizando':syncState==='off'?'Offline':'Online';
 const top=`<header class="top">${who(p,38)}<div class="row" style="gap:6px"><span id="syncst" class="syncst${syncState==='sync'?' sync':syncState==='off'?' off':''}" title="${_sl}" aria-label="${_sl}"><i></i><span>${_sl}</span></span>${themeBtn()}${iconBtn('notificacoes','Notificações',ICO.bell,notifCount())}${iconBtn('pendencias','Pendências',ICO.alvo,pendCount())}<button class="btn2 ib" data-act="menu" aria-label="Abrir menu" aria-expanded="${menu}">${ICO.menu}</button></div></header>`;
 const nav=`<nav class="tabs" aria-label="Seções"><div class="tabs-b"><img class="logo" src="${LOGO}" alt=""><b>Escalas da Mídia</b></div>${BAR.map(([k,l])=>`<button data-act="go" data-t="${k}" class="${tab===k?'on':''}">${l}${k==='avisos'&&tab!=='avisos'?dot:''}</button>`).join('')}</nav>`;
 const dr=menu?drawerHTML(p):'';
 const prevTab=app.dataset.tab,sy=window.scrollY,sx=window.scrollX;
 const chEl=document.querySelector('.chat'),cxEl=document.querySelector('.cxmap'),dnEl=document.querySelector('.dnav');
 const chTop=chEl?chEl.scrollTop:null,cxTop=cxEl?cxEl.scrollTop:null,dnTop=dnEl?dnEl.scrollTop:null;
 const ae=document.activeElement,inDr=ae&&ae.closest&&ae.closest('.drawer');
 const aeAct=inDr&&ae.dataset?ae.dataset.act:null,aeT=inDr&&ae.dataset?ae.dataset.t:null;
 const justOpened=menu&&menuNew;
 app.dataset.tab=tab;
 app.innerHTML=top+`<div class="pg pg-${tab}">${s.v()}</div>`+nav+dr;
 if(prevTab===tab){
  window.scrollTo(sx,sy);
  const nch=document.querySelector('.chat'),ncx=document.querySelector('.cxmap');
  if(nch&&chTop!==null)nch.scrollTop=chTop;
  if(ncx&&cxTop!==null)ncx.scrollTop=cxTop;
 }
 if(menu){
  const ndn=document.querySelector('.dnav');if(ndn&&dnTop!==null)ndn.scrollTop=dnTop;
  if(aeAct){
   const sel=aeT?`.drawer [data-act="${aeAct}"][data-t="${aeT}"]`:`.drawer [data-act="${aeAct}"]`;
   const b=document.querySelector(sel);if(b)b.focus({preventScroll:true});
  }else if(justOpened){
   const b=document.querySelector('.drawer .dx')||document.querySelector('.drawer .mi');
   if(b)b.focus({preventScroll:true});
  }
 }
}
function setErr(t,id){err=t;const e=$(id||'err');if(e)e.textContent=t}
function entrar(id){me=id;tab='home';err='';pend=null;menu=false;try{MS.setItem('me_midia',id)}catch(e){}render();pushSync()}
const pa=d=>S.pedidos.find(p=>p.id==d.p).para.find(a=>a.who===d.w);

/* Ações dos botões e eventos globais */
const act={
 crunlock:()=>{const p=prompt('Digite a sua senha do app para ver os acessos:');if(!p)return;crd.pw=p;crLoad()},
 crlock:()=>{crd={pw:'',ok:false,lista:[],form:false,show:{}};render()},
 crform:()=>{crd.form=!crd.form;render()},
 crver:d=>{crd.show[d.id]=!crd.show[d.id];render()},
 crcopy:async d=>{const x=crd.lista.find(y=>y.id==d.id);try{await navigator.clipboard.writeText(x.senha);toast('Senha copiada.')}catch(e){toast('Não consegui copiar.')}},
 crlink:d=>{const x=crd.lista.find(y=>y.id==d.id),u=safeUrl(x&&x.link);if(u)window.open(u,'_blank','noopener')},
 crsave:async()=>{try{await crApi({acao:'salvar',rede:$('cr-r').value,usuario:$('cr-u').value.trim(),senha_rede:$('cr-s').value,info:$('cr-i').value.trim(),link:$('cr-l').value.trim()});crd.form=false;toast('Acesso salvo.');await crLoad()}catch(e){toast(e.message)}},
 crdel:async d=>{if(!confirm('Apagar este acesso?'))return;try{await crApi({acao:'apagar',id:+d.id});await crLoad()}catch(e){toast(e.message)}},
 musab:d=>{musOpen=musOpen==d.e?null:d.e;render()},
 musave:d=>{const e=S.escalas.find(x=>x.id==d.e);if(!e||!musPode(e))return;const n=$('m-n').value.trim();if(!n)return toast('Informe o nome da música.');const l=$('m-l').value.trim();if(l&&!safeUrl(l))return toast('O link deve começar com http:// ou https://');e.mus={nome:n,cantor:$('m-c').value.trim(),link:l,obs:$('m-o').value.trim()};musOpen=null;save();render();toast('Música indicada.')},
 musdel:d=>{const e=S.escalas.find(x=>x.id==d.e);if(!e||!musPode(e)||!confirm('Remover a música?'))return;delete e.mus;musOpen=null;save();render()},
 modo:d=>{readCfg();modo=d.m;err='';render()},
 sugauto:()=>{modo='auto';tab='agenda';menu=false;render();scrollTo(0,0)},
 cd:d=>{
  readCfg();if(d.d<hoje())return;
  const bs=new Set(genDates({...cfg,extra:[],excl:[]})),fn=new Set(genDates(cfg));
  if(fn.has(d.d)){cfg.extra=cfg.extra.filter(x=>x!==d.d);if(bs.has(d.d)&&!cfg.excl.includes(d.d))cfg.excl.push(d.d)}
  else{cfg.excl=cfg.excl.filter(x=>x!==d.d);if(!bs.has(d.d)&&!cfg.extra.includes(d.d))cfg.extra.push(d.d)}
  render();
 },
 ames:d=>{readCfg();cmA.setMonth(cmA.getMonth()+ +d.n);render()},
 badgeedit:()=>badgeEditor(),
 wapp:()=>{window.open('https://wa.me/?text='+encodeURIComponent(shText(shSel)),'_blank','noopener')},
 copiar:async()=>{const t=shText(shSel);try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove()}toast('Texto copiado.')},
 nascsave:()=>{
  const d=$('n-d').value,m=$('n-m').value;
  if(!d||!m)return setErr('Escolha o dia e o mês.','err4');
  if(+d>new Date(2024,+m,0).getDate())return setErr('Esse dia não existe nesse mês.','err4');
  P(me).nasc=`${m}-${d}`;save();render();toast('Aniversário salvo.');
 },
 badgepng:()=>badgePNG(),
 pushon:async()=>{
  try{
   if(await Notification.requestPermission()!=='granted'){toast('Permissão não concedida.');render();return}
   const reg=await navigator.serviceWorker.ready;
   let s=await reg.pushManager.getSubscription();
   if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID_PUB)});
   await pushSave(s,true);pushOn=true;toast('Notificações ativadas.');
  }catch(e){console.error(e);toast('Não consegui ativar as notificações.')}
  render()},
 pushtest:async()=>{
  try{
   const reg=await navigator.serviceWorker.ready;
   await reg.showNotification('Teste local · Escalas da Mídia',{body:'Seu aparelho exibiu a notificação local.'});
   const res=await avisar('Teste do servidor','Se você recebeu isto, o Push do Supabase está funcionando!',[me]);
   if(res&&res.ok)toast('Teste local OK e servidor Notificar respondeu OK!');
   else toast('Local OK, mas servidor Notificar falhou: '+(res?res.status+' '+res.msg:'erro'));
  }catch(e){console.error(e);toast('Erro ao testar notificação: '+(e.message||e))}
 },
 pushoff:async()=>{
  try{const reg=await navigator.serviceWorker.getRegistration(),s=reg&&await reg.pushManager.getSubscription();if(s){await pushSave(s,false);await s.unsubscribe()}pushOn=false;toast('Notificações desativadas.')}catch(e){console.error(e);toast('Não consegui desativar.')}
  render()},
 instalar:async()=>{if(!dip)return;dip.prompt();try{await dip.userChoice}catch(e){}dip=null;render()},
 gerar:()=>{if(lider())gerar()},
 dreg:()=>{if(lider()){draft=null;gerar()}},
 dback:()=>{draft=null;err='';render()},
 ddel:d=>{draft.splice(+d.di,1);if(!draft.length)draft=null;render()},
 drm:d=>{draft[d.di].slots.splice(+d.si,1);render()},
 dadd:d=>{draft[d.di].slots.push({f:S.funcoes[0]||'',who:''});render()},
 dpub:()=>{
  if(!lider())return;
  const emp=draft.reduce((n,x)=>n+x.slots.filter(s=>!s.who).length,0);
  const ind=draft.flatMap(x=>x.slots.filter(s=>s.who&&indisp(s.who,x.date)).map(s=>`${P(s.who).nome} (${br(x.date)})`));
  let msg='Publicar as escalas?';if(emp)msg+=`\n${emp} função(ões) sem pessoa serão ignoradas.`;if(ind.length)msg+=`\nEscalados mesmo indisponíveis: ${ind.join(', ')}.`;
  if(!confirm(msg))return;
  let n=0;
  draft.forEach(x=>{const m={};x.slots.filter(s=>s.who).forEach(s=>{(m[s.who]=m[s.who]||[]).push(s.f)});
   const as=Object.entries(m).map(([w,r])=>({who:w,role:r.join(', '),status:'pending'}));
   if(as.length){S.escalas.push({id:uid(),date:x.date,time:x.time,culto:x.culto,dept:'Louvor',songs:[],notas:'',assign:as});n++}});
  const _quem=[...new Set(draft.flatMap(x=>x.slots.map(s=>s.who).filter(Boolean)))];draft=null;save();render();toast(`${n} escala(s) publicada(s).`);if(n)avisar(n>1?'Novas escalas':'Nova escala',`${n} escala(s) publicada(s) na agenda`,_quem);
 },
 dmes:d=>{dmo.setMonth(dmo.getMonth()+ +d.n);render()},
 ud:d=>{
  const w=aw();if(d.d<hoje())return toast('Essa data já passou.');
  if(!S.indisp)S.indisp={};const rs=S.indisp[w]=S.indisp[w]||[];
  const i=rs.findIndex(r=>r.tipo==='data'&&r.d===d.d&&(!r.e||r.e===r.d));
  if(i>=0)rs.splice(i,1);
  else if(indisp(w,d.d))return toast('Esse dia vem de uma repetição. Remova a regra na lista.');
  else rs.push({id:uid(),tipo:'data',d:d.d,e:''});
  save();render();
 },
 avadd:()=>{
  const w=aw(),d=$('av-d').value,e=$('av-e').value;
  if(e&&d&&e<d)return setErr('A data final precisa ser depois da inicial.');
  const r={id:uid(),tipo:'nvz',dow:+$('av-w').value,n:+$('av-v').value,d:d||hoje(),e:e||''};
  if(!S.indisp)S.indisp={};(S.indisp[w]=S.indisp[w]||[]).push(r);
  save();err='';render();toast('Repetição salva.');
 },
 avdel:d=>{const w=aw();S.indisp[w]=(S.indisp[w]||[]).filter(r=>String(r.id)!==d.id);save();render()},
 retry:()=>boot(),
 del:d=>{if(!lider()||!confirm('Apagar? Isso não pode ser desfeito.'))return;
  if(d.k==='escala')S.escalas=S.escalas.filter(e=>e.id!=d.id);
  if(d.k==='aviso')S.avisos=S.avisos.filter(a=>a.id!=d.id);
  if(d.k==='pedido')S.pedidos=S.pedidos.filter(p=>p.id!=d.id);
  if(d.k==='desafio')S.desafios=dsL().filter(x=>x.id!=d.id);
  if(d.k==='sug')S.sugestoes=S.sugestoes.filter(s=>s.id!=d.id);
  if(d.k==='msg')S.chat=S.chat.filter(m=>String(m.t)!==d.id);
  save();render()},
 clr:d=>{if(!lider()||!confirm('Apagar?'))return;S.escalas.find(x=>x.id==d.e)[d.f]=d.f==='songs'?[]:'';save();render()},
 efn:d=>{if(!lider())return;const a=S.escalas.find(x=>x.id==d.e).assign[d.i];dlg('Editar função',[{id:'r',label:'Função(ões)',val:a.role}],v=>{a.role=v.r;save();render()})},
 prm:d=>{if(!lider()||!confirm('Remover esta pessoa do pedido?'))return;const p=S.pedidos.find(x=>x.id==d.p);p.para=p.para.filter(a=>a.who!==d.w);if(!p.para.length)S.pedidos=S.pedidos.filter(x=>x.id!==p.id);save();render()},
 clear:d=>{if(!lider()||!confirm('Apagar TUDO desta lista? Não pode ser desfeito.'))return;const k=d.k;
  if(k==='chat')S.chat=[];if(k==='avisos')S.avisos=[];if(k==='pedidos')S.pedidos=[];if(k==='sugestoes')S.sugestoes=[];
  if(k==='passadas')S.escalas=S.escalas.filter(e=>e.date>=hoje());if(k==='escalas')S.escalas=[];
  save();render()},
 addp:()=>{if(!lider())return;const n=$('np-n').value.trim();if(!n)return setErr('Informe o nome.');
  let id=n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')||'membro';const base=id;let i=2;while(PEOPLE.find(p=>p.id===id))id=base+i++;
  const p={id,nome:n,cor:CORES[PEOPLE.length%CORES.length],lider:$('np-l').checked};const s=$('np-s').value.trim();if(s)p.sub=s;
  const bm=/^(\d{1,2})\/(\d{1,2})$/.exec($('np-b').value.trim());if(bm&&+bm[2]>=1&&+bm[2]<=12&&+bm[1]>=1&&+bm[1]<=new Date(2024,+bm[2],0).getDate())p.nasc=`${pad(+bm[2])}-${pad(+bm[1])}`;
  S.pessoas.push(p);const pw=$('np-p').value;if(pw){hashPw(pw).then(h=>{S.senhas[id]=h;save()})}else save();err='';render();toast(n+' cadastrado(a).')},
 pedit:d=>{if(!lider())return;const p=P(d.id);dlg('Editar pessoa',[{id:'n',label:'Nome',val:p.nome},{id:'ap',label:'Apelido (opcional)',val:p.apelido||'',opt:true},{id:'em',label:'E-mail Google (opcional)',val:p.email||'',opt:true},{id:'s',label:'Subtítulo (opcional)',val:p.sub||'',opt:true},{id:'b',label:'Aniversário (dia/mês, ex.: 05/05)',val:nascTxt(nasc(p)),opt:true}],v=>{p.nome=v.n;if(v.ap)p.apelido=v.ap;else delete p.apelido;if(v.em&&v.em.trim())p.email=v.em.trim().toLowerCase();else delete p.email;if(v.s)p.sub=v.s;else delete p.sub;const mt=/^(\d{1,2})\/(\d{1,2})$/.exec(v.b||'');if(mt&&+mt[2]>=1&&+mt[2]<=12&&+mt[1]>=1&&+mt[1]<=new Date(2024,+mt[2],0).getDate())p.nasc=`${pad(+mt[2])}-${pad(+mt[1])}`;else if(!v.b)delete p.nasc;save();render()})},
 plid:d=>{if(!lider())return;const p=P(d.id);if(p.lider&&PEOPLE.filter(x=>x.lider).length<2)return toast('Precisa existir pelo menos um líder.');if(p.id===me&&p.lider&&!confirm('Você vai deixar de ser líder. Continuar?'))return;p.lider=!p.lider;save();render()},
 prem:d=>{if(!lider())return;const p=P(d.id);
  if(p.id===me)return toast('Você não pode remover a si mesmo.');
  if(p.lider&&PEOPLE.filter(x=>x.lider).length<2)return toast('Precisa existir pelo menos um líder.');
  if(!confirm(`Remover ${p.nome}? As escalas, tarefas, mensagens e sugestões dessa pessoa também serão apagadas.`))return;
  const id=p.id;S.pessoas=S.pessoas.filter(x=>x.id!==id);PEOPLE=S.pessoas.filter(p=>!p.dev);typeof devMig==='function'&&devMig();
  S.escalas.forEach(e=>e.assign=e.assign.filter(a=>a.who!==id));
  S.pedidos.forEach(x=>x.para=x.para.filter(a=>a.who!==id));S.pedidos=S.pedidos.filter(x=>x.para.length);
  S.chat=S.chat.filter(m=>m.who!==id);S.sugestoes=S.sugestoes.filter(s=>s.who!==id);
  S.avisos.forEach(a=>{a.para=a.para.filter(x=>x!==id);a.lido=a.lido.filter(x=>x!==id)});
  S.desafios=dsL().filter(d=>{d.para=d.para.filter(x=>x!==id);d.lido=(d.lido||[]).filter(x=>x!==id);if(d.aceitoPor===id&&d.status==='aceito'){d.status='aberto';d.aceitoPor=null}return d.para.length&&d.autor!==id});
  delete S.fotos[id];delete S.senhas[id];if(S.indisp)delete S.indisp[id];if(S.crachas)delete S.crachas[id];save();render()},
 pwx:d=>{if(!lider())return;delete S.senhas[d.id];save();render()},
 fotox:d=>{if(!lider())return;delete S.fotos[d.id];save();render()},
 addf:()=>{if(!lider())return;const f=$('nf').value.trim();if(!f)return setErr('Escreva o nome da função.','err3');if(S.funcoes.includes(f))return setErr('Essa função já existe.','err3');S.funcoes.push(f);save();render()},
 fx:d=>{if(!lider()||!confirm(`Remover a função "${d.f}" da lista? Escalas antigas continuam com ela.`))return;S.funcoes=S.funcoes.filter(f=>f!==d.f);save();render()},
 go:d=>{if(window._menuTm){clearTimeout(window._menuTm);window._menuTm=null}tab=d.t;err='';menu=false;emo=false;render();if(tab==='chat')scrollDown();else scrollTo(0,0)},
 menu:()=>{if(window._menuTm){clearTimeout(window._menuTm);window._menuTm=null}menu=true;menuNew=true;render()},
 menux:(d,b,e)=>{if(b.tagName==='BUTTON'||e.target===b)fecharMenu()},
 pick:d=>{if(S.senhas[d.id]){pend=d.id;err='';render()}else entrar(d.id)},
 voltar:()=>{pend=null;err='';render()},
 entrar:async()=>{const v=$('pw').value,st=S.senhas[pend];if(await verifyPw(v,st)){let ch=0;if(st&&!String(st).startsWith('sha256:')){S.senhas[pend]=await hashPw(v);ch=1}const gp=P(pend);if(gAuth&&gAuth.email&&gp&&!gp.email){gp.email=gAuth.email.toLowerCase();ch=1;toast('Conta Google vinculada a '+dn(gp)+'.')}if(ch)save();entrar(pend)}else setErr('Senha incorreta.')},
 sair:()=>{if(window._menuTm){clearTimeout(window._menuTm);window._menuTm=null}me=null;menu=false;try{MS.removeItem('me_midia')}catch(e){}render()},
 per:d=>{per=+d.n;render()},
 ok:d=>{const a=S.escalas.find(e=>e.id==d.e).assign[d.i];if(a.who!==me)return;a.status='ok';save();render()},
 troca:d=>dlg('Solicitar troca',[{id:'m',label:'Motivo da troca',type:'textarea'}],v=>{const a=S.escalas.find(e=>e.id==d.e).assign[d.i];if(a.who!==me)return;a.status='troca';a.motivo=v.m;save();render()}),
 rm:d=>{if(!lider()||!confirm('Remover esta pessoa da escala?'))return;S.escalas.find(e=>e.id==d.e).assign.splice(+d.i,1);save();render()},
 mes:d=>{cm.setMonth(cm.getMonth()+ +d.n);render()},
 day:d=>{selDay=selDay===d.d?null:d.d;render()},
 criar:()=>{
  if(!lider())return;
  const d=$('f-date').value,t=$('f-time').value,c=$('f-culto').value.trim();
  if(!d||!t||!c)return setErr('Preencha dia, horário e nome do culto.');
  const as=[];
  for(const x of document.querySelectorAll('[data-who]:checked')){
   const id=x.dataset.who,fns=[...document.querySelectorAll(`[data-fn="${id}"]:checked`)].map(f=>f.value);
   if(!fns.length)return setErr(`Escolha ao menos uma função para ${dn(P(id))}.`);
   as.push({who:id,role:fns.join(', '),status:'pending'});
  }
  if(!as.length)return setErr('Escolha pelo menos uma pessoa para servir.');
  const ni=as.filter(a=>indisp(a.who,d));if(ni.length&&!confirm(`${ni.map(a=>dn(P(a.who))).join(', ')} marcou indisponibilidade em ${br(d)}. Escalar mesmo assim?`))return;
  S.escalas.push({id:uid(),date:d,time:t,culto:c,dept:$('f-dept').value,songs:$('f-songs').value.split('\n').map(s=>s.trim()).filter(Boolean),notas:$('f-notas').value.trim(),assign:as});
  save();err='';render();toast('Escala criada.');avisar('Nova escala',`${c} · ${dia(d)} ${br(d).slice(0,5)} às ${hf(t)}`,as.map(a=>a.who));
 },
 aviso:()=>{
  if(!lider())return;
  const t=$('a-t').value.trim(),m=$('a-m').value.trim(),para=[...document.querySelectorAll('[data-ap]:checked')].map(x=>x.dataset.ap);
  if(!t||!m)return setErr('Preencha título e mensagem.');
  S.avisos.unshift({id:uid(),titulo:t,msg:m,imgs:tmp.av,para,autor:me,t:Date.now(),lido:[me]});tmp.av=[];save();err='';render();toast('Aviso publicado.');avisar('Novo aviso: '+t,m,para);
 },
 pedido:()=>{
  if(!lider())return;
  const t=$('p-t').value.trim(),m=$('p-m').value.trim(),d=$('p-d').value,para=[...document.querySelectorAll('[data-pp]:checked')].map(x=>({who:x.dataset.pp,status:'pend',prazo:d}));
  if(!t||!m||!d||!para.length)return setErr('Preencha título, mensagem, prazo e escolha pessoas.','err2');
  S.pedidos.unshift({id:uid(),titulo:t,msg:m,prazo:d,imgs:tmp.pd,autor:me,para});tmp.pd=[];save();render();toast('Pedido enviado.');avisar('Novo pedido: '+t,'Prazo '+br(d),para.map(x=>x.who));
 },
 pdone:d=>{if(d.w!==me)return;const a=pa(d);a.status='feito';a.feitoEm=hoje();a.feitoT=Date.now();save();render()},
 pprazo:d=>dlg('Solicitar novo prazo',[{id:'d',label:'Novo prazo',type:'date'},{id:'j',label:'Justificativa',type:'textarea'}],v=>{if(d.w!==me)return;const a=pa(d);a.status='prazo';a.novoPrazo=v.d;a.just=v.j;save();render()}),
 precusa:d=>dlg('Recusar pedido',[{id:'j',label:'Justificativa',type:'textarea'}],v=>{if(d.w!==me)return;const a=pa(d);a.status='recusado';a.just=v.j;save();render()}),
 aceitar:d=>{if(!lider())return;const a=pa(d);a.prazo=a.novoPrazo;a.status='pend';a.just='';save();render()},
 sugerir:()=>{const t=$('s-t').value.trim();if(!t)return setErr('Escreva sua sugestão.');dlg('Confirmar envio?',[],()=>{S.sugestoes.push({id:uid(),who:me,texto:t,t:Date.now()});xpAdd(CFG().sug);save();err='';render();toast('Sugestão enviada.')},'Ela ficará visível só para você e para o líder.')},
 eqpick:d=>{if(!lider())return;teamSel=d.id;render()},
 send:()=>{const x=$('msg').value.trim();if(!x)return;S.chat.push({who:me,text:x,t:Date.now()});emo=false;save();render();scrollDown();$('msg').focus()},
  foto:()=>{const f=$('chat-img');if(f)f.click()},
  emo:()=>{emo=!emo;const b=$('emo-box');if(b)b.innerHTML=emoHTML();scrollDown()},
  emocat:d=>{emoCat=+d.i;const b=$('emo-box');if(b)b.innerHTML=emoHTML()},
  emoadd:d=>{const el=$('msg');if(!el)return;const a=el.selectionStart==null?el.value.length:el.selectionStart,b=el.selectionEnd==null?a:el.selectionEnd;el.value=el.value.slice(0,a)+d.e+el.value.slice(b);const p=a+d.e.length;try{el.setSelectionRange(p,p)}catch(e){}el.focus()},
  zoom:(d,b)=>{const o=document.createElement('div');o.className='ov';o.dataset.zoom='1';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Foto ampliada. Toque para fechar');o.style.padding='12px';o.innerHTML=`<img src="${b.src}" alt="Foto ampliada" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:12px">`;o.onclick=()=>o.remove();document.body.appendChild(o)},
 pwsave:async()=>{const v=$('n-pw').value;if(v.length<4)return setErr('Use pelo menos 4 caracteres.');S.senhas[me]=await hashPw(v);save();err='';render();toast('Senha salva.')},
 pwdel:()=>{delete S.senhas[me];save();render()},
 fotodel:()=>{delete S.fotos[me];save();render()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)act[b.dataset.act](b.dataset,b,e)});
document.addEventListener('keydown',e=>{
 const zz=document.querySelector('.ov[data-zoom]');if(e.key==='Escape'&&zz){zz.remove();return}
 if(e.key!=='Enter')return;if(e.target.id==='pw')act.entrar();if(e.target.id==='msg')act.send()});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.dataset&&t.dataset.dsel!==undefined&&lider()){const [di,si]=t.dataset.dsel.split(':');draft[di].slots[si].who=t.value;render();return}
 if(t.dataset&&t.dataset.dfn!==undefined&&lider()){const [di,si]=t.dataset.dfn.split(':');draft[di].slots[si].f=t.value;render();return}
 if(['au-w','au-v','au-m'].includes(t.id)&&lider()){readCfg();cfg.excl=[];render();return}
 if(t.id==='sh-sel'){shSel=t.value;render();return}
 if(t.id==='av-t'){avT=t.value;render();return}
 if(t.id==='av-who'&&lider()){availWho=t.value;render();return}
 if(t.id==='eq-sel'&&lider()){teamSel=t.value;render();return}
 if(t.type!=='file')return;
 const fs=[...t.files];
 if(t.id==='chat-img'&&fs[0]){pic(fs[0],720,u=>fotoPreview(u));t.value=''}
 if(t.id==='f-foto'&&fs[0]){cropper(fs[0],s=>{S.fotos[me]=s;save();render();toast('Foto atualizada.')});t.value=''}
 if(t.id==='f-av'||t.id==='f-pd'){const k=t.id==='f-av'?'av':'pd';fs.forEach(f=>pic(f,800,s=>{tmp[k].push(s);$('n-'+k).textContent=tmp[k].length+' imagem(ns) anexada(s)'}))}
});
document.addEventListener('input',e=>{if(e.target.id!=='msg'&&e.target.closest&&e.target.closest('#app'))dirty=true});
document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#app')&&!e.target.matches('[data-dsel],[data-dfn],#av-who,#au-w,#au-v,#au-m,#eq-sel,#sh-sel'))dirty=true});
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('.emo,[data-act="emo"]'))e.preventDefault()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&online){poll()}});

/* Notificações no celular (Web Push) */
/* ===== NOTIFICAÇÕES NO CELULAR (Web Push) ===== */
const VAPID_PUB='BIiSvz1A-NkIjrRldLEzL5z4dMSw10yrcBfD_U11da-TVA9TjU60hdKH3Nugojmq7IBRyhczW6faQkLIM9387pQ';
let pushOn=false;
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const b64u=s=>{const p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0))};
const pushSave=(s,ativo)=>sbReq('POST','push_subs?on_conflict=endpoint',[{endpoint:s.endpoint,quem:me,sub:s.toJSON(),ativo,atualizado:new Date().toISOString()}],'resolution=merge-duplicates,return=minimal');
async function pushSync(){
 try{
  if(!pushOK()||Notification.permission!=='granted'||!me)return;
  const r=await navigator.serviceWorker.getRegistration(),s=r&&await r.pushManager.getSubscription();
  if(s){await pushSave(s,true);pushOn=true}
 }catch(e){console.error(e)}
}
/* Avisa todo mundo no celular. Use avisar('Título','Texto') em qualquer novidade que o líder publicar. */
async function avisar(titulo,corpo,para){
 try{
  const r=await fetch(`${SB}/functions/v1/Notificar`,{
   method:'POST',
   headers:{'Content-Type':'application/json',apikey:SBKEY,Authorization:'Bearer '+SBKEY},
   body:JSON.stringify({titulo,corpo:String(corpo||'').slice(0,140),de:me,para:Array.isArray(para)&&para.length?para:undefined})
  });
  if(!r.ok){
   const txt=await r.text().catch(()=>'');
   console.warn('Notificar HTTP',r.status,txt);
   return {ok:false,status:r.status,msg:txt||('HTTP '+r.status)};
  }
  return {ok:true,status:r.status};
 }catch(e){
  console.warn('Notificar erro:',e);
  return {ok:false,status:0,msg:e.message||'Falha de rede'};
 }
}
function pushCard(){
 let c;
 if(!pushOK())c=isIOS()&&!isStandalone()?'<p class="mut">No iPhone, primeiro instale o app na tela inicial (veja "Instalar o app" abaixo). Depois abra o app e ative aqui.</p>':'<p class="mut">Este navegador não suporta notificações.</p>';
 else if(Notification.permission==='denied')c='<p class="mut">As notificações estão bloqueadas. Libere nas configurações do aparelho ou do navegador para este site.</p>';
 else if(pushOn)c='<p class="mut ok">Ativadas neste aparelho. Você recebe aviso de novas escalas, pedidos e avisos.</p><div class="row" style="gap:8px"><button class="btn2" style="flex:1" data-act="pushtest">Testar notificação</button><button class="btn2" style="flex:1" data-act="pushoff">Desativar</button></div>';
 else c='<p class="mut">Receba no celular um aviso sempre que o líder publicar escala, pedido ou aviso, mesmo com o app fechado.</p><button class="btn" data-act="pushon">Ativar notificações</button>';
 return `<section class="card"><h2>Notificações no celular</h2>${c}</section>`;
}

/* Instalação do PWA e registro do Service Worker */
/* ===== PWA: instalar na tela inicial ===== */
let dip=null;
const isStandalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function installCard(){
 if(isStandalone())return '<section class="card"><h2>App instalado</h2><p class="mut">Este app está instalado neste aparelho. Para remover, desative as notificações e limpe a memória do app aqui; depois tire o ícone do aparelho.</p><button class="btn2" style="width:100%" data-act="desinst">Desinstalar app</button></section>';
 const c=dip?'<p class="mut">Instale na tela inicial do celular e abra como um aplicativo, sem passar pelo navegador.</p><button class="btn" data-act="instalar">Instalar aplicativo</button>'
  :isIOS()?'<p class="mut">No iPhone: toque em <b>Compartilhar</b> (o quadrado com a seta) e depois em <b>Adicionar à Tela de Início</b>.</p>'
  :'<p class="mut">No menu do navegador (⋮), toque em <b>Instalar aplicativo</b> ou <b>Adicionar à tela inicial</b>.</p>';
 return `<section class="card"><h2>Instalar o app</h2>${c}</section>`;
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;if((!me&&!pend)||(tab==='perfil'&&!dirty&&!document.querySelector('.ov')))render()});
window.addEventListener('appinstalled',()=>{dip=null;toast('App instalado!');if(!me||tab==='perfil')render()});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
 const tinha=!!navigator.serviceWorker.controller;let rec=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(tinha&&!rec){rec=true;location.reload()}});
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')r.update().catch(()=>{})})}).catch(()=>{}));
}


/* Extras: apelido, tema claro/escuro, ranking, desafios, editar escala, desinstalar app */
const APP_V='20';
const dn=p=>p?(p.apelido?`${p.apelido} (${p.nome})`:p.nome):'';

/* ===== Tema claro/escuro + 6 Paletas de Cores ===== */
const TEMA_KEY='tema_midia',COR_KEY='cor_midia';
const CORES_TEMA=[
 {k:'roxo',n:'Roxo',hex:'#6d55e0'},
 {k:'verde',n:'Verde',hex:'#10b981'},
 {k:'rosa',n:'Rosa',hex:'#ec4899'},
 {k:'azul',n:'Azul',hex:'#3b82f6'},
 {k:'ambar',n:'Âmbar',hex:'#f59e0b'},
 {k:'vermelho',n:'Vermelho',hex:'#ef4444'}
];
const temaPref=()=>{try{return localStorage.getItem(TEMA_KEY)||''}catch(e){return ''}};
const temaAtual=()=>{const t=document.documentElement.dataset.tema;if(t)return t;try{return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch(e){return 'dark'}};
const corAtual=()=>document.documentElement.dataset.cor||'roxo';
function aplicarTema(t){
 if(t==='light'||t==='dark'){
  document.documentElement.dataset.tema=t;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.removeAttribute('media');m.content=t==='light'?'#e9e6f5':'#0d0b1c'});
 }else{
  delete document.documentElement.dataset.tema;
  const sys=temaAtual();
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.content=sys==='light'?'#e9e6f5':'#0d0b1c'});
 }
}
function aplicarCor(c){
 const ok=CORES_TEMA.some(x=>x.k===c)?c:'roxo';
 document.documentElement.dataset.cor=ok;
}
function definirTema(t){
 aplicarTema(t);
 try{if(t)localStorage.setItem(TEMA_KEY,t);else localStorage.removeItem(TEMA_KEY)}catch(e){}
 render();
}
function definirCor(c){
 aplicarCor(c);
 try{localStorage.setItem(COR_KEY,c)}catch(e){}
 render();
}
function alternarTema(){definirTema(temaAtual()==='dark'?'light':'dark')}
const themeBtn=()=>`${me&&P(me).dev?'':'<button class="btn2 ib" data-act="go" data-t="games" aria-label="Games">'+lu('gamepad',20)+'</button>'}<button class="btn2 ib" data-act="tema" aria-label="${temaAtual()==='dark'?'Usar tema claro':'Usar tema escuro'}">${lu(temaAtual()==='dark'?'sun':'moon',20)}</button>`;
function temaCard(){
 const tp=temaPref(),ca=corAtual();
 const modos=[['dark','Escuro','moon'],['light','Claro','sun'],['','Sistema','sliders']].map(([k,l,ic])=>`<button type="button" class="tema-mode-btn${tp===k?' on':''}" data-act="settema" data-v="${k}">${lu(ic,15)}<span>${l}</span></button>`).join('');
 const cores=CORES_TEMA.map(c=>`<button type="button" class="cor-btn${ca===c.k?' on':''}" data-act="setcor" data-v="${c.k}" aria-pressed="${ca===c.k}"><i class="swatch" style="background:${c.hex}"></i><span>${c.n}</span></button>`).join('');
 return `<section class="card"><h2>Aparência e tema</h2><label style="margin-top:4px">Modo de exibição</label><div class="tema-mode-row">${modos}</div><label>Cor de destaque</label><div class="cor-grid">${cores}</div></section>`;
}
try{const t=localStorage.getItem(TEMA_KEY);if(t==='light'||t==='dark')aplicarTema(t);const c=localStorage.getItem(COR_KEY);if(c)aplicarCor(c)}catch(e){}
try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>{if(!document.documentElement.dataset.tema&&me&&!document.querySelector('.ov'))render()})}catch(e){}

/* ===== Ranking ===== */
const PT={escala:10,pedido:5,desafio:15};
const MEDAL=['#f0c24b','#c9cdd6','#d08a4e'];
const rkZ=()=>S.rkZero&&typeof S.rkZero.t==='number'?S.rkZero:{t:0,d:''};
function rkPts(id){
 const z=rkZ();let e1=0,pd=0,ds=0;
 S.escalas.forEach(e=>{if(e.date<hoje()&&e.date>z.d&&e.assign.some(a=>a.who===id&&a.status==='ok'))e1++});
 S.pedidos.forEach(p=>p.para.forEach(a=>{if(a.who===id&&a.status==='feito'&&(a.feitoT?a.feitoT>=z.t:(a.feitoEm||'')>z.d))pd++}));
 dsL().forEach(d=>{if(d.status==='concluido'&&d.aceitoPor===id&&d.conc&&d.conc.t>=z.t)ds++});
 const xp=gmXP(id);return {esc:e1,ped:pd,des:ds,xp,pts:e1*PT.escala+pd*PT.pedido+ds*PT.desafio+xp};
}
const rkList=()=>PEOPLE.map(p=>({p,...rkPts(p.id)})).sort((a,b)=>b.pts-a.pts||b.des-a.des||a.p.nome.localeCompare(b.p.nome,'pt-BR'));
function rkCard(full){
 const L=rkList(),z=rkZ(),any=L.some(x=>x.pts>0);
 const slot=(x,pos)=>x?`<div class="pp p${pos}" style="--mc:${MEDAL[pos-1]}">${pos===1&&any?`<span class="crown" role="img" aria-label="Primeiro lugar">${lu('crown',36)}</span>`:''}<span class="rph">${av(x.p,pos===1?78:60)}</span><span class="rnm">${esc(dn(x.p))}</span><span class="rpt">${x.pts} pts</span><span class="rbs">${pos}º</span></div>`:'<div></div>';
 const pod=`<div class="pod">${slot(L[1],2)}${slot(L[0],1)}${slot(L[2],3)}</div>`;
 const rest=L.slice(3,full?L.length:5).map((x,i)=>`<div class="rkr"><b class="rkn">${i+4}º</b>${av(x.p,36)}<span class="rkname">${esc(dn(x.p))}</span><span class="pill">${x.pts} pts</span></div>`).join('');
 const acao=rkAcoes();
 return `<section class="card rk"><div class="row sp wr"><h2 style="margin:0">Ranking</h2><span class="mut">${z.d?'zerado em '+br(z.d):'ranking geral'}</span></div>${any?'':'<p class="mut" style="margin:8px 0 0">Ninguém pontuou ainda.</p>'}${pod}<div class="rkl">${rest}</div>${!full&&L.length>5?'<button class="pill" style="margin:10px 0 0" data-act="go" data-t="ranking">Ver ranking completo</button>':''}<h3 style="margin:14px 0 6px">Como ganhar XP</h3>${xpFormasHTML()}<div style="height:12px"></div>${acao}</section>`;
}
const rankingV=()=>`<h1>Ranking</h1>${rkCard(true)}`;
async function rkPNG(){
 const L=rkList(),any=L.some(x=>x.pts>0),W=1080,H=1350,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 try{await document.fonts.load('700 48px Sora')}catch(e){}
 const FN='Sora, system-ui, -apple-system, sans-serif';
 const load=u=>u?new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}):Promise.resolve(null);
 const sh=L.slice(0,5),im=await Promise.all(sh.map(e=>load(S.fotos[e.p.id])));
 const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0d0b1c');g.addColorStop(1,'#2a1d5e');x.fillStyle=g;x.fillRect(0,0,W,H);
 const rg=x.createRadialGradient(W/2,420,40,W/2,420,520);rg.addColorStop(0,'#6d55e055');rg.addColorStop(1,'#6d55e000');x.fillStyle=rg;x.fillRect(0,0,W,H);
 x.textAlign='center';x.textBaseline='middle';
 x.fillStyle='#f0c24b';x.font=`700 84px ${FN}`;if('letterSpacing' in x)x.letterSpacing='8px';x.fillText('RANKING',W/2,110);if('letterSpacing' in x)x.letterSpacing='0px';
 x.fillStyle='#cfcbe3';x.font=`600 32px ${FN}`;x.fillText('Equipe de Mídia · Escala Church',W/2,180);
 const z=rkZ();x.fillStyle='#8d8a9e';x.font=`400 26px ${FN}`;x.fillText(z.d?'Desde '+br(z.d):'Ranking geral',W/2,225);
 const circ=(cx,cy,R,img,p,col,lw)=>{x.save();x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.clip();
  if(img){const s=Math.max(2*R/img.width,2*R/img.height);x.drawImage(img,cx-img.width*s/2,cy-img.height*s/2,img.width*s,img.height*s)}
  else{x.fillStyle=p.cor;x.fillRect(cx-R,cy-R,2*R,2*R);x.fillStyle='#fff';x.font=`700 ${Math.round(R*1.0)}px ${FN}`;x.fillText(p.nome[0],cx,cy+R*.04)}
  x.restore();x.lineWidth=lw;x.strokeStyle=col;x.beginPath();x.arc(cx,cy,R+lw/2,0,Math.PI*2);x.stroke()};
 const crown=(cx,cy,w)=>{const h=w*.8;x.save();x.translate(cx-w/2,cy-h/2);
  const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#ffe58a');gr.addColorStop(1,'#d49a1c');
  x.beginPath();x.moveTo(0,h);x.lineTo(0,h*.22);x.lineTo(w*.26,h*.58);x.lineTo(w*.5,0);x.lineTo(w*.74,h*.58);x.lineTo(w,h*.22);x.lineTo(w,h);x.closePath();
  x.fillStyle=gr;x.fill();x.lineJoin='round';x.lineWidth=w*.035;x.strokeStyle='#a8760e';x.stroke();
  x.fillStyle='#ffe58a';[[0,h*.22],[w*.5,0],[w,h*.22]].forEach(([a,b])=>{x.beginPath();x.arc(a,b,w*.06,0,Math.PI*2);x.fill();x.stroke()});
  x.fillStyle='#a8760e';x.globalAlpha=.35;x.fillRect(w*.04,h*.82,w*.92,h*.06);x.globalAlpha=1;x.restore()};
 const slots=[{pos:2,i:1,cx:210,cy:635,R:100,top:860},{pos:1,i:0,cx:540,cy:545,R:135,top:805},{pos:3,i:2,cx:870,cy:670,R:90,top:890}];
 slots.forEach(s=>{const e=L[s.i];if(!e)return;const c=MEDAL[s.pos-1],ph=960-s.top;
  const pg=x.createLinearGradient(0,s.top,0,960);pg.addColorStop(0,c+'dd');pg.addColorStop(1,c+'18');x.fillStyle=pg;rr(s.cx-150,s.top,300,ph,26);x.fill();
  x.fillStyle='#0d0b1c99';x.font=`800 ${Math.min(60,Math.round(ph*.55))}px ${FN}`;x.fillText(s.pos+'º',s.cx,s.top+ph*.42);
  circ(s.cx,s.cy,s.R,im[s.i],e.p,c,10);
  if(s.pos===1&&any)crown(s.cx,s.cy-s.R-80,150);
  x.fillStyle='#fff';x.font=`700 ${s.pos===1?42:36}px ${FN}`;x.fillText(dn(e.p),s.cx,s.cy+s.R+58,290);
  x.fillStyle=c;x.font=`600 ${s.pos===1?36:32}px ${FN}`;x.fillText(e.pts+' pts',s.cx,s.cy+s.R+104,290)});
 sh.slice(3).forEach((e,k)=>{const y=1010+k*112;x.fillStyle='#ffffff14';rr(80,y,920,96,30);x.fill();
  x.fillStyle='#8d8a9e';x.font=`700 40px ${FN}`;x.textAlign='center';x.fillText((k+4)+'º',140,y+48);
  circ(232,y+48,36,im[k+3],e.p,'#ffffff30',4);
  x.textAlign='left';x.fillStyle='#fff';x.font=`600 38px ${FN}`;x.fillText(dn(e.p),300,y+48,480);
  x.textAlign='right';x.fillStyle='#f0c24b';x.font=`700 36px ${FN}`;x.fillText(e.pts+' pts',970,y+48);x.textAlign='center'});
 x.fillStyle='#8d8a9e';x.font=`400 24px ${FN}`;x.fillText(`Escala cumprida ${PT.escala} · Pedido ${PT.pedido} · Desafio ${PT.desafio} pts`,W/2,1275);
 x.fillStyle='#cfcbe3';x.font=`700 28px ${FN}`;x.fillText('ESCALA CHURCH',W/2,1314);
 return cv;
}
async function rkShare(){
 toast('Gerando a imagem…');
 let blob;try{blob=await new Promise(async r=>{const c=await rkPNG();c.toBlob(r,'image/png')})}catch(e){console.error(e)}
 if(!blob)return toast('Não consegui gerar a imagem.');
 const url=URL.createObjectURL(blob),file=new File([blob],'ranking-escala-church.png',{type:'image/png'});
 const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Compartilhar ranking"><h2>Ranking em imagem</h2><img class="pic" src="${url}" alt="Prévia do ranking" style="max-height:50vh;object-fit:contain"><div class="row wr" style="margin-top:14px"><button class="btn" style="flex:1;min-width:170px;background:#1f9d55" data-w>Enviar no WhatsApp</button><button class="btn2" style="flex:1;min-width:120px" data-b>Baixar PNG</button></div><button class="btn2" style="width:100%;margin-top:8px" data-x>Fechar</button></div>`;
 document.body.appendChild(o);
 const baixar=()=>{const a=document.createElement('a');a.href=url;a.download='ranking-escala-church.png';document.body.appendChild(a);a.click();a.remove()};
 o.querySelector('[data-x]').onclick=()=>{o.remove();setTimeout(()=>URL.revokeObjectURL(url),500)};
 o.querySelector('[data-b]').onclick=baixar;
 o.querySelector('[data-w]').onclick=async()=>{
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Ranking da equipe de mídia',text:'Ranking da equipe de mídia'});return}}catch(e){if(e&&e.name==='AbortError')return}
  baixar();window.open('https://wa.me/?text='+encodeURIComponent('🏆 Ranking da equipe de mídia — a imagem foi baixada, é só anexar aqui.'),'_blank','noopener');toast('Imagem baixada. Anexe no WhatsApp.');
 };
}

/* ===== Desafios ===== */
const dsL=()=>S.desafios||(S.desafios=[]);
const dsFeitos=w=>dsL().filter(d=>d.status==='concluido'&&d.aceitoPor===w);
const dsMeus=()=>dsL().filter(d=>d.para.includes(me)||d.autor===me);
const dsPend=()=>dsL().filter(d=>(d.status==='aberto'&&d.para.includes(me))||(d.status==='aceito'&&d.aceitoPor===me));
const dsNovos=()=>dsL().filter(d=>(d.para.includes(me)||d.autor===me)&&!(d.lido||[]).includes(me));
const notifCount=()=>naoLidos().length+dsNovos().length;
let dnovos=new Set();
function dsMarcar(){dnovos=new Set(dsNovos().map(d=>d.id));let ch=0;dsL().forEach(d=>{d.lido=d.lido||[];if((d.para.includes(me)||d.autor===me)&&!d.lido.includes(me)){d.lido.push(me);ch=1}});return ch}
const OKIMG=/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/;
const OKARQ=/^data:(application\/(pdf|msword|zip|vnd\.[\w.+\-]+)|text\/plain|audio\/[\w.+\-]+|video\/[\w.+\-]+);base64,[A-Za-z0-9+\/=]+$/;
function desCard(d){
 const au=P(d.autor||'luan'),pa=PEOPLE.find(p=>p.id===d.aceitoPor);
 const para=d.para.map(id=>PEOPLE.find(p=>p.id===id)).filter(Boolean).map(p=>`<span title="${esc(dn(p))}">${av(p,24)}</span>`).join('');
 const stl={aberto:['Aberto',''],aceito:['Em andamento','warn'],concluido:['Concluído','okb']}[d.status]||['',''];
 let ac='';
 if(d.status==='aberto')ac=d.para.includes(me)?`<button class="btn" style="margin-top:10px" data-act="dacc" data-id="${d.id}">Aceitar desafio</button>`:'<p class="mut" style="margin:8px 0 0">Aguardando alguém aceitar.</p>';
 else if(d.status==='aceito')ac=`<p class="mut" style="margin:8px 0 0">Aceito por <b>${esc(dn(pa))}</b>.</p>${d.aceitoPor===me?`<button class="btn" style="margin-top:10px" data-act="dfin" data-id="${d.id}">Finalizar desafio</button>`:''}`;
 else{
  const c=d.conc||{};
  const im=c.img&&OKIMG.test(c.img)?`<img class="pic" src="${c.img}" alt="Foto do desafio" data-act="zoom">`:'';
  const ar=c.arq&&c.arq.data&&OKARQ.test(c.arq.data)?`<a class="pill" style="margin-top:8px;display:inline-flex;gap:6px" href="${c.arq.data}" download="${esc(c.arq.n||'arquivo')}">${lu('download',14)} ${esc(c.arq.n||'arquivo')}</a>`:'';
  ac=`<div class="dres"><div class="mut">Concluído por <b>${esc(dn(pa))}</b>${c.t?' em '+new Date(c.t).toLocaleDateString('pt-BR'):''} · +${PT.desafio} pts</div>${c.texto?`<div class="pre" style="margin-top:6px">${esc(c.texto)}</div>`:''}${im}${ar}</div>`;
 }
 return `<div class="item dsc"><div style="flex:1;min-width:0"><div class="row sp wr"><span class="row" style="gap:8px">${av(au,26)}<span class="mut">${esc(dn(au))}</span></span><span class="pill ${stl[1]}">${stl[0]}</span></div><div style="font-weight:600;margin-top:6px">${esc(d.titulo)}${dnovos.has(d.id)?'<span class="tag">Novo</span>':''}</div><div class="pre">${esc(d.msg)}</div><div class="row wr" style="margin-top:8px;gap:4px"><span class="mut">Desafiados</span>${para}</div>${ac}${lider()?`<div style="margin-top:8px"><button class="pill danger" data-act="del" data-k="desafio" data-id="${d.id}">Apagar</button></div>`:''}</div></div>`;
}
const cardDesafios=(t,list,vazio)=>list.length||vazio?`<section class="card"><h2>${t}</h2>${list.length?list.map(desCard).join(''):`<p class="mut">${vazio}</p>`}</section>`:'';
const desForm=()=>`<section class="card"><h2>Novo desafio</h2><p class="mut">Escolha quem será desafiado. A primeira pessoa que aceitar fica com o desafio.</p><label for="ds-t">Título</label><input id="ds-t"><label for="ds-m">Descrição</label><textarea id="ds-m"></textarea><label>Quem será desafiado</label>${peopleChecks('dp')}<div class="err" id="err5"></div><button class="btn" data-act="dcriar">Criar desafio</button></section>`;
function dsFinal(id){
 const d=dsL().find(x=>x.id==id);if(!d||d.status!=='aceito'||d.aceitoPor!==me)return;
 const st={img:'',arq:null,cat:0,emo:false};
 const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Finalizar desafio"><h2>Finalizar desafio</h2><p class="mut">${esc(d.titulo)}</p><label for="dc-t">Texto (opcional)</label><textarea id="dc-t" maxlength="1000"></textarea><div class="row wr" style="margin-top:8px"><button class="btn2" type="button" data-emo>${ICO.smile}&nbsp;Emojis</button><button class="btn2" type="button" data-cam>${ICO.cam}&nbsp;Foto ou arquivo</button></div><div id="dc-emo"></div><input type="file" id="dc-f" accept="image/*,.pdf,.doc,.docx,.txt,audio/*,video/mp4" hidden><div class="mut" id="dc-n" style="margin-top:6px"></div><div class="err" id="dc-err"></div><div class="row" style="margin-top:10px"><button class="btn2" type="button" style="flex:1" data-x>Cancelar</button><button class="btn" type="button" style="flex:1" data-ok>Finalizar</button></div></div>`;
 document.body.appendChild(o);
 const t=o.querySelector('#dc-t'),box=o.querySelector('#dc-emo'),nota=o.querySelector('#dc-n'),er=o.querySelector('#dc-err');
 const draw=()=>{box.innerHTML=st.emo?`<div class="emo" style="margin-top:8px"><div class="emot">${EMO.map((c,i)=>`<button type="button" class="pill chip ${i===st.cat?'on':''}" data-ci="${i}">${c[0]}</button>`).join('')}</div><div class="emog">${EMO[st.cat][1].map(e=>`<button type="button" data-e="${e}">${e}</button>`).join('')}</div></div>`:''};
 o.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if('x' in b.dataset)o.remove();
  else if('emo' in b.dataset){st.emo=!st.emo;draw()}
  else if('cam' in b.dataset)o.querySelector('#dc-f').click();
  else if(b.dataset.ci!==undefined){st.cat=+b.dataset.ci;draw()}
  else if(b.dataset.e){const a=t.selectionStart==null?t.value.length:t.selectionStart,z=t.selectionEnd==null?a:t.selectionEnd;t.value=t.value.slice(0,a)+b.dataset.e+t.value.slice(z);const q=a+b.dataset.e.length;try{t.setSelectionRange(q,q)}catch(_){}}
  else if('ok' in b.dataset){
   const tx=t.value.trim();
   if(!tx&&!st.img&&!st.arq){er.textContent='Envie um texto, uma foto ou um arquivo.';return}
   const x=dsL().find(y=>y.id==id);if(!x||x.status!=='aceito'||x.aceitoPor!==me){o.remove();return}
   x.status='concluido';x.conc={t:Date.now(),texto:tx};if(st.img)x.conc.img=st.img;if(st.arq)x.conc.arq=st.arq;x.lido=[me];
   save();o.remove();render();toast(`Desafio finalizado! +${PT.desafio} pontos`);avisar('Desafio concluído',`${dn(P(me))} concluiu: ${x.titulo}`,[x.autor]);
  }
 });
 o.addEventListener('mousedown',e=>{if(e.target.closest('.emo'))e.preventDefault()});
 o.querySelector('#dc-f').onchange=ev=>{
  const f=ev.target.files[0];ev.target.value='';if(!f)return;er.textContent='';
  if(/^image\//.test(f.type)){pic(f,800,u=>{st.img=u;st.arq=null;nota.textContent='Foto anexada.'});return}
  if(f.size>1200000){er.textContent='Arquivo grande demais (máximo 1,2 MB). Envie uma foto ou um arquivo menor.';return}
  const r=new FileReader();r.onload=()=>{if(!OKARQ.test(String(r.result))){er.textContent='Tipo de arquivo não aceito. Use PDF, Word, texto, áudio ou vídeo curto.';return}st.arq={n:f.name.slice(0,60),data:r.result};st.img='';nota.textContent='Arquivo anexado: '+f.name.slice(0,60)};r.readAsDataURL(f);
 };
 t.focus();
}

/* ===== Ações novas ===== */
Object.assign(act,{
 tema:()=>alternarTema(),
 settema:d=>definirTema(d.v||''),
 setcor:d=>definirCor(d.v||'roxo'),
 bloq:d=>toast(`${d.n} ainda está bloqueado. Em breve!`),
 rkzero:()=>{if(!lider()||!confirm('Zerar o ranking? Todos voltam para 0 ponto.'))return;S.rkZero={t:Date.now(),d:hoje()};save();render();toast('Ranking zerado.')},
 rkshare:()=>rkShare(),
 dcriar:()=>{
  if(!lider())return;
  const t=$('ds-t').value.trim(),m=$('ds-m').value.trim(),para=[...document.querySelectorAll('[data-dp]:checked')].map(x=>x.dataset.dp);
  if(!t||!m)return setErr('Preencha título e descrição.','err5');
  if(!para.length)return setErr('Escolha pelo menos uma pessoa para desafiar.','err5');
  dsL().unshift({id:uid(),titulo:t,msg:m,autor:me,t:Date.now(),para,lido:[me],status:'aberto',aceitoPor:null});
  save();render();toast('Desafio criado.');avisar('Novo desafio: '+t,m,para);
 },
 dacc:async d=>{
  const x=dsL().find(y=>y.id==d.id);if(!x||!x.para.includes(me))return;
  if(x.status!=='aberto'){toast('Este desafio já foi aceito.');render();return}
  try{
   const r=await sb('dados?select=valor&chave=eq.desafios'),rm=r[0]&&Array.isArray(r[0].valor)?r[0].valor.find(y=>y.id==x.id):null;
   if(rm&&rm.status!=='aberto'){x.status=rm.status;x.aceitoPor=rm.aceitoPor;x.aceitoEm=rm.aceitoEm;x.conc=rm.conc;save();render();toast('Outra pessoa foi mais rápida e já aceitou.');return}
  }catch(e){console.error(e)}
  x.status='aceito';x.aceitoPor=me;x.aceitoEm=Date.now();save();render();toast('Desafio aceito! Finalize quando concluir.');
 },
 dfin:d=>dsFinal(d.id),
 eadd:d=>{
  if(!lider())return;const e=S.escalas.find(x=>x.id==d.e);if(!e)return;
  const livres=PEOPLE.filter(p=>!e.assign.some(a=>a.who===p.id));
  if(!livres.length)return toast('Todas as pessoas já estão nesta escala.');
  const o=document.createElement('div');o.className='ov';
  o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Adicionar pessoa à escala"><h2>Adicionar pessoa</h2><p class="mut">${esc(e.culto)} · ${br(e.date)} às ${esc(e.time)}</p><label for="ea-p">Pessoa</label><select id="ea-p">${livres.map(p=>`<option value="${p.id}">${esc(dn(p))}${indisp(p.id,e.date)?' (indisponível neste dia)':''}</option>`).join('')}</select><label>Função(ões)</label><div class="row wr" id="ea-f">${S.funcoes.map(f=>`<label class="pill row" style="margin:0;gap:6px;color:var(--tx)"><input type="checkbox" style="width:auto" value="${esc(f)}">${esc(f)}</label>`).join('')}</div><label for="ea-o">Outra função (opcional)</label><input id="ea-o" placeholder="Ex.: Transmissão"><div class="err" id="ea-err"></div><div class="row" style="margin-top:12px"><button class="btn2" style="flex:1" data-x>Cancelar</button><button class="btn" style="flex:1" data-ok>Adicionar</button></div></div>`;
  document.body.appendChild(o);
  o.querySelector('#ea-p').focus();
  o.querySelector('[data-x]').onclick=()=>o.remove();
  o.querySelector('[data-ok]').onclick=()=>{
   const who=o.querySelector('#ea-p').value,fns=[...o.querySelectorAll('#ea-f input:checked')].map(x=>x.value),ex=o.querySelector('#ea-o').value.trim();
   if(ex)fns.push(ex.slice(0,30));
   if(!who||!fns.length){o.querySelector('#ea-err').textContent='Escolha ao menos uma função.';return}
   if(e.assign.some(a=>a.who===who)){o.remove();return toast('Essa pessoa já está na escala.')}
   if(indisp(who,e.date)&&!confirm(`${dn(P(who))} marcou indisponibilidade em ${br(e.date)}. Adicionar mesmo assim?`))return;
   e.assign.push({who,role:fns.join(', '),status:'pending'});
   save();o.remove();render();toast('Pessoa adicionada à escala.');
   avisar('Você foi escalado',`${e.culto} · ${dia(e.date)} ${br(e.date).slice(0,5)} às ${hf(e.time)}`,[who]);
  };
 },
 eesc:d=>{
  if(!lider())return;const e=S.escalas.find(x=>x.id==d.e);if(!e)return;
  dlg('Editar escala',[{id:'c',label:'Nome do culto',val:e.culto},{id:'d',label:'Data',type:'date',val:e.date,min:''},{id:'t',label:'Horário',type:'time',val:e.time}],v=>{
   if(!/^\d{4}-\d\d-\d\d$/.test(v.d)||!/^\d\d:\d\d$/.test(v.t))return toast('Data ou horário inválido.');
   e.culto=v.c;e.date=v.d;e.time=v.t;save();render();toast('Escala atualizada.');avisar('Escala alterada',`${e.culto} · ${dia(e.date)} ${br(e.date).slice(0,5)} às ${hf(e.time)}`);
  });
 },
 pself:()=>{
  const p=P(me);
  dlg('Editar perfil',[{id:'n',label:'Seu nome',val:p.nome},{id:'a',label:'Apelido (opcional)',val:p.apelido||'',opt:true}],v=>{
   p.nome=v.n.slice(0,40);if(v.a)p.apelido=v.a.slice(0,30);else delete p.apelido;save();render();toast('Perfil atualizado.');
  },'Com apelido, seu nome aparece como: Apelido (Nome).');
 },
 desinst:async()=>{
  if(!confirm('Desinstalar o app deste aparelho? As notificações serão desativadas e a memória do app será limpa.'))return;
  try{
   const reg=await navigator.serviceWorker.getRegistration(),s=reg&&await reg.pushManager.getSubscription();
   if(s){await pushSave(s,false);await s.unsubscribe()}pushOn=false;
   const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()));
   const ks=await caches.keys();await Promise.all(ks.filter(k=>k.startsWith('midia-')).map(k=>caches.delete(k)));
  }catch(e){console.error(e)}
  try{MS.removeItem('me_midia')}catch(e){}
  const o=document.createElement('div');o.className='ov';
  const how=isIOS()?'No iPhone: segure o ícone do app na tela inicial e toque em <b>Remover app</b>.':'No Android: segure o ícone do app e toque em <b>Desinstalar</b>. No computador: abra o menu do app (⋮) e escolha <b>Desinstalar</b>.';
  o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Desinstalar app"><h2>Quase lá</h2><p class="mut">As notificações foram desativadas e a memória do app foi limpa. Para terminar, remova o ícone do aparelho.</p><p>${how}</p><button class="btn" data-ok>Entendi</button></div>`;
  document.body.appendChild(o);o.querySelector('[data-ok]').onclick=()=>{o.remove();me=null;render()};
 }
});

/* Dados de XP do jogador (mesma chave "jogo" do banco, para não perder o XP já ganho) */
const gmG=()=>{S.jogo=S.jogo||{};S.jogo.xp=S.jogo.xp||{};S.jogo.rec=S.jogo.rec||{};return S.jogo};
const gmXP=id=>gmG().xp[id]||0;

/* ===== Aba XP ===== */
let XP_LOGIN=5;
const CFG_D={login:5,b7:20,b15:50,b30:120,escala:30,desafio:25,aviso:2,sug:5,aniv:50};
const CFG=()=>Object.assign({},CFG_D,gmG().cfg);
function xpApply(){const c=CFG();XP_LOGIN=c.login;PT.escala=c.escala;PT.desafio=c.desafio}
function xpAdd(n){if(n>0){gmG().xp[me]=(gmG().xp[me]||0)+n}}
function xpFormas(){const c=CFG();return [['Login diário',c.login+' XP'],['7 dias consecutivos de login',c.b7+' XP bônus'],['15 dias consecutivos de login',c.b15+' XP bônus'],['30 dias consecutivos de login',c.b30+' XP bônus'],['Completar escala completa',c.escala+' XP'],['Completar desafio',c.desafio+' XP'],['Visualizar aviso',c.aviso+' XP'],['Enviar sugestão de melhoria',c.sug+' XP'],['Fazer aniversário',c.aniv+' XP'],['Pedido finalizado',PT.pedido+' XP']]}
const xpFormasHTML=()=>xpFormas().map(([a,b])=>`<div class="rkr"><span class="rkname">${a}</span><span class="pill">${b}</span></div>`).join('');
function xpLogin(){
 const g0=gmG(),ant=((g0.login||{})[me]||{}).d,hj=hoje();xpLogin0();
 if(me&&ant!==hj&&((g0.login||{})[me]||{}).d===hj){const l=g0.login[me],c=CFG(),bn=l.seq===7?c.b7:l.seq===15?c.b15:l.seq===30?c.b30:0;if(nxAdd('login-'+hj,'login','Login diário','+'+(c.login+bn)+' XP · '+l.seq+' dia'+(l.seq>1?'s':'')+' seguido'+(l.seq>1?'s':'')+'.'))save()}
 nxCheck();
}
function xpLogin0(){
 if(!me)return;const g=gmG();g.login=g.login||{};
 const l=g.login[me]||{d:'',seq:0},h=hoje();if(l.d===h)return;
 const ontem=ld(new Date(Date.now()-864e5)),seq=l.d===ontem?l.seq+1:1;
 const c=CFG();g.login[me]={d:h,seq,max:Math.max(l.max||0,seq)};{const q=c.login+(seq===7?c.b7:seq===15?c.b15:seq===30?c.b30:0);xpAdd(q);g.xpL=g.xpL||{};if(typeof g.xpL[me]==='number')g.xpL[me]+=q}
 g.aniv=g.aniv||{};const y=h.slice(0,4);if(isB(P(me))&&g.aniv[me]!==y){g.aniv[me]=y;xpAdd(c.aniv)}
 save();
}
function xpV(){
 const p=P(me),xp=gmXP(me),lv=Math.floor(xp/100)+1,pr=xp%100,l=((gmG().login||{})[me])||{d:'',seq:0},on=l.d===hoje();
 return `<h1>XP</h1>
 <section class="card"><div class="row sp wr"><h2 style="margin:0">Seu XP</h2><span class="pill">Nível ${lv}</span></div>
 <p style="font-size:34px;font-weight:800;margin:10px 0 4px">${xp} <span class="mut" style="font-size:15px;font-weight:600">XP</span></p>
 <div role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pr}" style="height:12px;border-radius:99px;background:#ffffff14;overflow:hidden"><div style="height:100%;width:${pr}%;background:linear-gradient(90deg,var(--ac),#8a5cc7)"></div></div>
 <p class="mut" style="margin:8px 0 0">Faltam ${100-pr} XP para o nível ${lv+1}</p></section>
 <section class="card"><h2 style="margin:0 0 10px">Login diário</h2>
 <div class="row" style="gap:14px;align-items:center"><span style="position:relative;display:inline-flex">${av(p,64)}<span style="position:absolute;right:-8px;bottom:-8px;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--card);border:2px solid var(--bg);color:${on?'#ff7a1a':'var(--mut)'};${on?'filter:drop-shadow(0 0 6px #ff7a1a99)':'opacity:.55'}" role="img" aria-label="${on?'Sequência ativa':'Sequência desativada'}">${lu('flame',20)}</span></span>
 <div><b>${esc(dn(p))}</b><p class="mut" style="margin:4px 0 0">${on?'Login de hoje feito · '+l.seq+' dia'+(l.seq>1?'s':'')+' seguido'+(l.seq>1?'s':''):'Sem login hoje. O foguinho está apagado.'}</p>${l.max?`<p class="mut" style="margin:2px 0 0">Maior sequência: ${l.max}</p>`:''}</div></div></section>
 <section class="card"><h2 style="margin:0 0 10px">Como ganhar XP</h2>
 ${xpFormasHTML()}
 <p class="mut" style="margin:10px 0 0">Seu XP entra direto no ranking geral do Início.</p></section>`;
}

const CFG_CAMPOS=[['login','Login diário (XP)',0,1000,1],['b7','Bônus 7 dias seguidos (XP)',0,10000,1],['b15','Bônus 15 dias seguidos (XP)',0,10000,1],['b30','Bônus 30 dias seguidos (XP)',0,10000,1],['escala','Completar escala (XP)',0,10000,1],['desafio','Completar desafio (XP)',0,10000,1],['aviso','Visualizar aviso (XP)',0,1000,1],['sug','Enviar sugestão (XP)',0,1000,1],['aniv','Fazer aniversário (XP)',0,10000,1]];
Object.assign(act,{cfgsave:()=>{
 if(!lider())return;const c={};
 for(const [k,,mn,mx] of CFG_CAMPOS){const v=parseFloat(String($('cf-'+k).value).replace(',','.'));if(!isFinite(v)||v<mn||v>mx)return toast('Valor inválido em: '+$('cf-'+k).previousSibling.textContent);c[k]=v}
 gmG().cfg=c;xpApply();save();toast('Configuração salva.')}});

/* Menu lateral: lista de seções (carregar depois de todas as telas) */
/* MENU: para criar uma nova funcionalidade, adicione um item em SECTIONS.
   Ele aparece sozinho no menu lateral para quem tiver permissão (show).
   k = chave da tela · l = nome · v = função da tela · i = ícone (nome em LUCIDE)
   g = categoria (nav, ativ, lid ou perfil; sem g vai para "Navegação")
   show = quem pode ver · hide = não mostrar no menu */

/* ===== OFICINA DA MÍDIA (em breve) ===== */
function oficina(){
 return `<h1>Oficina da Mídia</h1><section class="card" style="text-align:center;padding:36px 22px">
 <div style="width:64px;height:64px;margin:0 auto 14px;border-radius:20px;background:var(--card2);display:grid;place-items:center;color:var(--ac)">${lu('graduation-cap',32)}</div>
 <h2 style="margin:0 0 10px">Oficina da Mídia</h2>
 <p style="font-style:italic;max-width:34ch;margin:0 auto 18px;line-height:1.5">“Estamos preparando um espaço de aprendizado para desenvolver ainda mais as habilidades da nossa equipe.”</p>
 <div class="row" style="justify-content:center;gap:8px;flex-wrap:wrap"><span class="tag">Em desenvolvimento</span><span class="tag">Disponível em breve</span></div></section>`;
}
const safeUrl=u=>/^https?:\/\//i.test(u||'')?u:'';

/* ===== SENHAS DAS REDES (só líder, via Edge Function "credenciais") ===== */
let crd={pw:'',ok:false,lista:[],form:false,show:{},busy:false};
const crApi=async b=>{const r=await fetch(SB+'/functions/v1/credenciais',{method:'POST',headers:{'Content-Type':'application/json',apikey:SBKEY,Authorization:'Bearer '+SBKEY},body:JSON.stringify({...b,quem:me,senha:crd.pw})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.erro||'Erro '+r.status);return j};
const REDES={instagram:'Instagram',youtube:'YouTube',facebook:'Facebook'};
function crHTML(){
 if(!lider())return '';
 if(!crd.ok)return `<section class="card"><h2>Acessos das redes (só líderes)</h2><p class="mut">Guarde aqui usuário e senha das redes sociais. Fica cifrado no servidor e só líderes veem.</p><button class="btn" data-act="crunlock">${lu('lock',16)} DESBLOQUEAR</button></section>`;
 const f=crd.form?`<div class="item" style="flex-direction:column;align-items:stretch;gap:6px"><label for="cr-r">Rede</label><select id="cr-r">${Object.entries(REDES).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select><label for="cr-u">Usuário</label><input id="cr-u" autocomplete="off"><label for="cr-s">Senha</label><input id="cr-s" type="password" autocomplete="new-password"><label for="cr-i">Informação (opcional)</label><input id="cr-i"><label for="cr-l">Link (opcional)</label><input id="cr-l" inputmode="url"><div class="row" style="gap:8px"><button class="btn" data-act="crsave">Salvar</button><button class="btn2" data-act="crform">Cancelar</button></div></div>`:`<button class="btn" data-act="crform">+ Adicionar acesso</button>`;
 return `<section class="card"><div class="row sp"><h2 style="margin:0">Acessos das redes</h2><button class="pill" data-act="crlock">Bloquear</button></div>${crd.lista.map(x=>`<div class="item" style="flex-direction:column;align-items:stretch;gap:4px"><b>${REDES[x.rede]||esc(x.rede)}</b><span>${esc(x.usuario)}</span><code>${crd.show[x.id]?esc(x.senha):'••••••••'}</code>${x.info?`<span class="mut">${esc(x.info)}</span>`:''}<div class="row wr" style="gap:8px"><button class="pill" data-act="crver" data-id="${x.id}">${crd.show[x.id]?'Ocultar':'Mostrar'}</button><button class="pill" data-act="crcopy" data-id="${x.id}">Copiar senha</button>${safeUrl(x.link)?`<button class="pill" data-act="crlink" data-id="${x.id}">Abrir link</button>`:''}<button class="pill danger" data-act="crdel" data-id="${x.id}">Apagar</button></div></div>`).join('')||'<p class="mut">Nenhum acesso cadastrado.</p>'}${f}</section>`;
}
async function crLoad(){try{crd.lista=(await crApi({acao:'listar'})).lista;crd.ok=true}catch(e){crd.ok=false;crd.pw='';toast(e.message)}render()}
/* ===== MÚSICA NA ESCALA ===== */
let musOpen=null;
const musPode=e=>lider()||e.assign.some(a=>a.who===me);
function musHTML(e){
 const m=e.mus,pode=musPode(e);if(!m&&!pode)return '';
 const u=m&&safeUrl(m.link);
 const v=m&&m.nome?`<div class="item" style="flex-direction:column;align-items:stretch;gap:2px"><div class="row" style="gap:8px;align-items:center">${lu('music',16)}<b>${esc(m.nome)}</b></div>${m.cantor?`<span class="mut">${esc(m.cantor)}</span>`:''}${m.obs?`<span class="mut pre">${esc(m.obs)}</span>`:''}${u?`<a href="${esc(u)}" target="_blank" rel="noopener" style="color:var(--ac)">Abrir referência</a>`:''}</div>`:'';
 const f=musOpen==e.id?`<div style="display:grid;gap:6px;margin-top:6px"><label for="m-n">Nome da música</label><input id="m-n" value="${esc(m&&m.nome)}"><label for="m-c">Cantor ou grupo</label><input id="m-c" value="${esc(m&&m.cantor)}"><label for="m-l">Link de referência</label><input id="m-l" inputmode="url" value="${esc(m&&m.link)}"><label for="m-o">Observações</label><textarea id="m-o">${esc(m&&m.obs)}</textarea><div class="row" style="gap:8px"><button class="btn" data-act="musave" data-e="${e.id}">Salvar</button>${m?`<button class="pill danger" data-act="musdel" data-e="${e.id}">Remover</button>`:''}<button class="btn2" data-act="musab" data-e="${e.id}">Cancelar</button></div></div>`:'';
 return `<h3>Música indicada ${pode&&musOpen!=e.id?`<button class="pill" data-act="musab" data-e="${e.id}">${m?'Editar':'Indicar música'}</button>`:''}</h3>${v}${f}`;
}
/* ===== NOTIFICAÇÕES DE XP E RANKING ===== */
const nxK=id=>'nx_'+id;
function nxG(){const k=nxK(me);if(!S[k])S[k]={n:[],lv:0,pos:0};kOK(k);return S[k]}
const nxNaoLidas=()=>{const g=me&&S[nxK(me)];return g?g.n.filter(x=>!x.lido).length:0};
let nxQ=[],nxRun=false;
function nxShow(tipo,titulo,desc){nxQ.push([tipo,titulo,desc]);if(nxRun)return;nxRun=true;(function prox(){const x=nxQ.shift();if(!x){nxRun=false;return}const d=document.createElement('div');d.className='nxb';d.setAttribute('role','status');d.innerHTML=`<span class="nxi">${lu(NXI[x[0]]||'bell',24)}</span><div><b>${esc(x[1])}</b><span>${esc(x[2])}</span></div>`;document.body.appendChild(d);setTimeout(()=>{d.classList.add('out');setTimeout(()=>{d.remove();prox()},350)},3000)})()}
function nxAdd(id,tipo,titulo,desc){const g=nxG();if(g.n.some(x=>x.id===id))return false;g.n.unshift({id,tipo,titulo,desc,t:Date.now(),lido:true});g.n=g.n.slice(0,60);nxShow(tipo,titulo,desc);return true}
function nxCheck(){
 if(!me)return;const g=nxG();let ch=false;
 const xp=gmXP(me),lv=Math.floor(xp/100)+1;
 if(!g.lv){g.lv=lv;ch=true}else if(lv>g.lv){for(let l=g.lv+1;l<=lv;l++)nxAdd('lv-'+l,'nivel','Você subiu de nível','Agora você está no nível '+l+'.');g.lv=lv;ch=true}
 const L=rkList(),pos=L.findIndex(x=>x.p.id===me)+1;
 if(L[pos-1]&&L[pos-1].pts>0){if(g.pos&&pos<g.pos)nxAdd('pos-'+pos+'-'+hoje(),'rank','Você subiu no ranking','Nova posição: '+pos+'º lugar.');if(g.pos!==pos){g.pos=pos;ch=true}}
 if(ch)save();
}
const NXI={login:'flame',nivel:'trophy',rank:'trophy',conquista:'star'};
const GROUPS=[
 {k:'nav',l:'Navegação'},
 {k:'ativ',l:'Minha atividade'},
 {k:'lid',l:'Liderança'},
 {k:'perfil',l:'Perfil e configurações'}];
const SECTIONS=[
 {k:'home',l:'Início',v:home,i:'house',g:'nav'},
 {k:'escalas',l:'Próximas escalas',v:escalasV,i:'calendar-days',g:'nav'},
 {k:'agenda',l:'Agenda',v:agenda,i:'calendar-range',g:'nav'},
 {k:'avisos',l:'Mural de avisos',v:avisos,i:'megaphone',g:'nav'},
 {k:'pedidos',l:'Mural de pedidos',v:pedidos,i:'message-heart',g:'nav'},
 {k:'ranking',l:'Ranking',v:rankingV,i:'trophy',g:'nav'},
 {k:'chat',l:'Chat',v:chat,i:'messages-square',g:'nav'},
 {k:'minhaequipe',l:'Minha equipe',v:()=>minhaEquipe(),i:'team',g:'nav'},
 {k:'games',l:'Games',v:()=>gamesV(),i:'gamepad',g:'nav',show:()=>!P(me).dev},
 {k:'xp',l:'XP',v:xpV,i:'xp',g:'nav'},
 {k:'oficina',l:'Oficina da Mídia',v:oficina,i:'graduation-cap',g:'nav'},
 {k:'metricas',l:'Minhas métricas',v:metricas,i:'chart',g:'ativ'},
 {k:'disponibilidade',l:'Disponibilidade',v:disponibilidade,i:'calendar-check',g:'ativ'},
 {k:'notificacoes',l:'Notificações',v:notificacoes,i:'bell',g:'ativ'},
 {k:'pendencias',l:'Pendências',v:pendenciasV,i:'list-checks',g:'ativ'},
 {k:'aniversarios',l:'Aniversariantes',v:aniversarios,i:'cake',g:'ativ'},
 {k:'sugestoes',l:'Sugestões',v:sugestoes,i:'lightbulb',g:'ativ'},
 {k:'equipe',l:'Métricas da equipe',v:equipe,i:'users',g:'lid',show:lider},
 {k:'gerenciar',l:'Gerenciar',v:gerenciar,i:'sliders',g:'lid',show:lider},
 {k:'devgames',l:'Painel técnico de Games',v:()=>devGames(),i:'sliders',g:'lid',show:()=>!!P(me).dev},
 {k:'perfil',l:'Perfil',v:perfil,i:'user',g:'perfil'}];

/* Ícones no estilo Lucide (traço 2, cantos arredondados) */
const LUCIDE={
 'timer':'<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
 'hourglass':'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
 'music':'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
 'eye':'<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>',
 'graduation-cap':'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
 'link':'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
 'copy':'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
 'house':'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 'calendar-days':'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
 'calendar-range':'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4"/><path d="M3 10h18"/><path d="M8 2v4"/><path d="M17 14h-6"/><path d="M13 18H7"/><path d="M7 14h.01"/><path d="M17 18h.01"/>',
 'calendar-check':'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
 'megaphone':'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
 'message-heart':'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 13.5s-3-1.8-3-3.9a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 2.1-3 3.9-3 3.9z"/>',
 'messages-square':'<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
 'chart':'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
 'bell':'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
 'list-checks':'<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
 'cake':'<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/>',
 'lightbulb':'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
 'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 'sliders':'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',
 'user':'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 'log-out':'<path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>',
 'x':'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 'trophy':'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
 'crown':'<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
 'volume-2':'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',
 'volume-x':'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><line x1="22" x2="16" y1="9" y2="15"/><line x1="16" x2="22" y1="9" y2="15"/>',
 'xp':'<rect x="2" y="5" width="20" height="14" rx="4"/><text x="12" y="15.4" text-anchor="middle" font-size="8.5" font-weight="800" fill="currentColor" stroke="none" font-family="Sora,system-ui,sans-serif">XP</text>',
 'flame':'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
 'lock':'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 'gamepad':'<line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/>',
 'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
 'moon':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 'pencil':'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/>',
 'share':'<path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="m16 6-4-4-4 4"/><path d="M12 2v13"/>',
 'rotate':'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
 'download':'<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
 'team':'<circle cx="12" cy="7" r="3"/><circle cx="4.8" cy="9.4" r="2.2"/><circle cx="19.2" cy="9.4" r="2.2"/><path d="M7.5 21v-1.5a4.5 4.5 0 0 1 9 0V21"/><path d="M2 20v-1a3 3 0 0 1 3-3"/><path d="M22 20v-1a3 3 0 0 0-3-3"/>',
 'refresh':'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
 'trash':'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 'plus-circle':'<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
 'search':'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 'circle':'<circle cx="12" cy="12" r="9"/>'};
const lu=(n,sz=20)=>`<svg class="lu" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LUCIDE[n]||LUCIDE.circle}</svg>`;

/* Montagem do menu lateral */
function menuBadge(k){
 const n=(k==='avisos'||k==='notificacoes')?naoLidos().length+(k==='notificacoes'?dsNovos().length:0):k==='pendencias'?pendCount():0;
 return n?`<span class="mb" aria-label="${n} novidade${n>1?'s':''}">${n>99?'99+':n}</span>`:'';
}
const menuItem=x=>x.bloq?`<button class="mi lk" data-act="bloq" data-n="${x.l}" aria-label="${x.l} (bloqueado)"><span class="mic">${lu(x.i,20)}</span><span class="ml">${x.l}</span><span class="mk">${lu('lock',13)}</span></button>`:`<button class="mi${tab===x.k?' on':''}" data-act="go" data-t="${x.k}"${tab===x.k?' aria-current="page"':''}><span class="mic">${lu(x.i,20)}</span><span class="ml">${x.l}</span>${menuBadge(x.k)}</button>`;
function drawerHTML(p){
 const cls=menuNew?' in':'';menuNew=false;
 const ids=GROUPS.map(g=>g.k),vs=SECTIONS.filter(x=>vis(x)&&!x.hide);
 const grp=k=>vs.filter(x=>(ids.includes(x.g)?x.g:'nav')===k);
 const cats=GROUPS.filter(g=>g.k!=='perfil').map(g=>{const it=grp(g.k);return it.length?`<div class="dg" role="group" aria-label="${g.l}"><div class="dt">${g.l}</div>${it.map(menuItem).join('')}</div>`:''}).join('');
 const foot=grp('perfil');
 return `<div class="ov dr${cls}" data-act="menux"><aside class="drawer" role="dialog" aria-modal="true" aria-label="Menu">`+
 `<div class="dh"><div class="dbrand"><img class="logo" src="${LOGO}" alt="" style="height:40px"><div class="dname"><b>Escala Church</b><span>Mídia</span></div><button class="dx" data-act="menux" aria-label="Fechar menu">${lu('x',20)}</button></div>`+
 `<div class="duser">${av(p,46)}<div class="dwho"><b>${esc(dn(p))}</b><span>${esc(p.sub||'Equipe de mídia')}</span></div></div></div>`+
 `<nav class="dnav" aria-label="Menu principal">${cats}</nav>`+
 `<div class="dfoot" role="group" aria-label="Perfil e configurações"><div class="dt">Perfil e configurações</div>${foot.map(menuItem).join('')}<button class="mi" data-act="tema" aria-pressed="${temaAtual()==='light'}"><span class="mic">${lu(temaAtual()==='dark'?'sun':'moon',20)}</span><span class="ml">${temaAtual()==='dark'?'Modo claro':'Modo escuro'}</span></button><button class="mi sair" data-act="sair"><span class="mic">${lu('log-out',20)}</span><span class="ml">Sair da conta</span></button></div>`+
 `</aside></div>`;
}
function fecharMenu(){
 if(window._menuTm){clearTimeout(window._menuTm);window._menuTm=null}
 const o=document.querySelector('.dr');
 if(o&&!o.classList.contains('out')){
  o.classList.add('out');
  menu=false;
  document.body.classList.remove('menu-open');
  window._menuTm=setTimeout(()=>{window._menuTm=null;render()},200);
 }else{
  menu=false;
  document.body.classList.remove('menu-open');
  render();
 }
}
