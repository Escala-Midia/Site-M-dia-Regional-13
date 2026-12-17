/* Logotipo (data URI) */
const LOGO='logo.png';
const GAMES_BG='games-bg.jpg';
document.documentElement.style.setProperty("--games-bg",`url("${GAMES_BG}")`);
const CRONIX_BASE_Q=[["Quem construiu a arca?","Noé","Moisés"],["Quem foi lançado na cova dos leões?","Daniel","Jonas"],["Quantos eram os apóstolos de Jesus?","12","10"],["Quem derrotou Golias?","Davi","Saul"],["Quem foi engolido por um grande peixe?","Jonas","Elias"],["Qual é o primeiro livro da Bíblia?","Gênesis","Êxodo"],["Qual é o último livro da Bíblia?","Apocalipse","Judas"],["Quem recebeu os Dez Mandamentos no monte Sinai?","Moisés","Josué"],["Onde Jesus nasceu?","Belém","Nazaré"],["Quem traiu Jesus por trinta moedas de prata?","Judas Iscariotes","Pedro"],["Quem negou Jesus três vezes?","Pedro","João"],["Quem era o pai de João Batista?","Zacarias","José"],["Quem foi o homem mais forte da Bíblia?","Sansão","Gideão"],["Quem foi vendido pelos irmãos como escravo?","José","Benjamim"],["Quem liderou o povo na travessia do rio Jordão?","Josué","Calebe"],["Quem foi a mãe de Samuel?","Ana","Rute"],["Quem foi o rei mais sábio de Israel?","Salomão","Davi"],["Quem foi a esposa de Boaz?","Rute","Noemi"],["Qual profeta foi levado ao céu num redemoinho?","Elias","Eliseu"],["Quem escreveu a maior parte dos Salmos?","Davi","Salomão"],["Quem foi o primeiro homem?","Adão","Abel"],["Quem matou Abel?","Caim","Sete"],["Qual era o nome da esposa de Abraão?","Sara","Rebeca"],["Quem era o filho prometido de Abraão e Sara?","Isaque","Ismael"],["Quem enganou o pai para receber a bênção de Esaú?","Jacó","Isaque"],["Quantos dias durou o dilúvio sobre a terra?","40 dias e 40 noites","7 dias"],["Em qual rio Jesus foi batizado?","Jordão","Nilo"],["Quem pregou no dia de Pentecostes?","Pedro","Paulo"],["Quem foi o apóstolo dos gentios?","Paulo","Barnabé"],["Antes de ser Paulo, qual era o nome dele?","Saulo","Silas"],["Quem ressuscitou ao terceiro dia?","Jesus","Lázaro"],["Quem foi ressuscitado por Jesus depois de quatro dias no túmulo?","Lázaro","Jairo"],["Quem foi o primeiro mártir cristão?","Estêvão","Tiago"],["Quem foi a mãe de Jesus?","Maria","Isabel"],["Quem foi a mãe de João Batista?","Isabel","Ana"],["Paulo se converteu a caminho de qual cidade?","Damasco","Antioquia"],["Qual discípulo duvidou da ressurreição até ver as marcas?","Tomé","Filipe"],["Quem foi o cobrador de impostos chamado por Jesus?","Mateus","Marcos"],["Quem escreveu o Apocalipse?","João","Pedro"],["Qual rei mandou matar os meninos de Belém?","Herodes","Pilatos"],["Quem lavou as mãos na condenação de Jesus?","Pilatos","Caifás"],["Quem foi a rainha que salvou seu povo na Pérsia?","Ester","Vasti"],["Quem interpretou os sonhos do Faraó no Egito?","José","Moisés"],["Quem passou a liderar Israel após a morte de Moisés?","Josué","Arão"],["Qual homem foi chamado amigo de Deus?","Abraão","Ló"],["Que cidade teve os muros derrubados ao som de trombetas?","Jericó","Ai"],["Qual fruto do Espírito vem primeiro em Gálatas 5?","Amor","Paz"],["Em quantos dias Deus criou o mundo antes de descansar?","6","7"],["Qual era o ofício de Pedro antes de seguir Jesus?","Pescador","Carpinteiro"],["Qual era o ofício de Paulo, o fazedor de tendas?","Fazedor de tendas","Pastor"],["Quem foi jogado na fornalha ardente com Sadraque e Mesaque?","Abede-Nego","Daniel"],["Quantos livros tem o Novo Testamento?","27","39"],["Quantos livros tem o Antigo Testamento?","39","27"],["Qual destes livros do Antigo Testamento tem só um capítulo?","Obadias","Naum"],["Qual profeta foi chamado ainda menino no templo por Deus?","Samuel","Isaías"],["Quem foi o primeiro rei de Israel?","Saul","Davi"],["Quem foi a profetisa que julgou Israel junto de Baraque?","Débora","Miriã"],["Qual a cidade onde Davi nasceu?","Belém","Jerusalém"],["Em que monte Moisés recebeu a Lei?","Sinai","Carmelo"],["Qual o monte onde Elias desafiou os profetas de Baal?","Carmelo","Sinai"]];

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
const base=()=>({escalas:[],avisos:[],pedidos:[],sugestoes:[],pessoas:DEF_P.map(p=>({...p})),funcoes:[...DEF_F],fotos:{},senhas:{},forcarTrocaSenha:{},indisp:{},crachas:{},desafios:[],rkZero:{t:0,d:''},chat:[]});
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
 if(k==='fotos'||k==='crachas'||k==='senhas'||k==='forcarTrocaSenha'){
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
 const eq=lider()?`<section class="card"><h2>Senhas da equipe</h2>${PEOPLE.map(x=>`<div class="item row" style="align-items:center">${av(x,30)}<span style="flex:1;min-width:0">${esc(dn(x))}</span><span class="pill ${S.senhas[x.id]?'okb':''}">${S.senhas[x.id]?'Senha definida':'Sem senha'}</span></div>`).join('')}</section>`:'';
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
const KEYS=['escalas','avisos','pedidos','sugestoes','pessoas','funcoes','senhas','forcarTrocaSenha','fotos','indisp','crachas','desafios','rkZero','jogo'];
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
  if(!S.forcarTrocaSenha||typeof S.forcarTrocaSenha!=='object')S.forcarTrocaSenha={};
  if(!S.forcarTrocaSenha._resetLuanJulia2026){
   ['luan','julia'].forEach(id=>{
    if(S.senhas)delete S.senhas[id];
    S.forcarTrocaSenha[id]=true;
   });
   S.forcarTrocaSenha._resetLuanJulia2026=true;
   save();
  }
  try{me=MS.getItem('me_midia')}catch(e){}
  if(!me&&gAuth&&gAuth.email){const gp=findPersonByEmail(gAuth.email);if(gp){me=gp.id;try{MS.setItem('me_midia',me)}catch(e){}}}
  if(me&&S.forcarTrocaSenha&&S.forcarTrocaSenha[me]){
   const pendingResetId=me;
   me=null;
   try{MS.removeItem('me_midia')}catch(e){}
   setSyncState('on');startRealtime();
   render();
   abrirTrocaSenhaObrigatoria(pendingResetId);
   return;
  }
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
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const fn=act[b.dataset.act];if(typeof fn==='function')fn(b.dataset,b,e)});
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

/* PWA autossuficiente: se o manifest ou os ícones não estiverem no GitHub, o app monta os dele */
(function(){
 if(!/^https?:$/.test(location.protocol))return;
 const interno=()=>{
  const im=new Image();
  im.onload=()=>{
   const mk=n=>{const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
    const g=x.createLinearGradient(0,0,n,n);g.addColorStop(0,'#2a1d5e');g.addColorStop(1,'#6d55e0');x.fillStyle=g;x.fillRect(0,0,n,n);
    const w=n*.6,s=Math.min(w/im.width,w/im.height);x.drawImage(im,(n-im.width*s)/2,(n-im.height*s)/2,im.width*s,im.height*s);return c.toDataURL('image/png')};
   const i192=mk(192),i512=mk(512),dir=location.origin+location.pathname.replace(/[^\/]*$/,'');
   const m={name:'Escalas da Mídia',short_name:'Mídia',description:'Escalas, avisos, pedidos e chat da equipe de mídia.',id:dir,start_url:dir+'?origem=pwa',scope:dir,display:'standalone',orientation:'any',lang:'pt-BR',background_color:'#0d0b1c',theme_color:'#6d55e0',prefer_related_applications:false,
    icons:[{src:i192,sizes:'192x192',type:'image/png',purpose:'any'},{src:i512,sizes:'512x512',type:'image/png',purpose:'any'},{src:i192,sizes:'192x192',type:'image/png',purpose:'maskable'},{src:i512,sizes:'512x512',type:'image/png',purpose:'maskable'}]};
   if(window._manUrl)try{URL.revokeObjectURL(window._manUrl)}catch(e){}const u=window._manUrl=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:'application/manifest+json'}));
   let l=document.querySelector('link[rel="manifest"]');if(!l){l=document.createElement('link');l.rel='manifest';document.head.appendChild(l)}l.href=u;
   document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]').forEach(k=>k.remove());
   [['icon',i192,'192x192'],['apple-touch-icon',i192,'']].forEach(([r,h,z])=>{const k=document.createElement('link');k.rel=r;if(z)k.sizes=z;k.type='image/png';k.href=h;document.head.appendChild(k)});
  };
  im.src=LOGO;
 };
 interno();
})();

/* Extras: apelido, tema claro/escuro, ranking, desafios, editar escala, desinstalar app */
const APP_V='22';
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
 const root=document.documentElement,bd=document.body;
 if(t==='light'||t==='dark'){
  root.dataset.tema=t;
  if(bd)bd.dataset.tema=t;
  root.style.colorScheme=t;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.removeAttribute('media');m.content=t==='light'?'#e9e6f5':'#0d0b1c'});
 }else{
  delete root.dataset.tema;
  if(bd)delete bd.dataset.tema;
  const sys=temaAtual();
  root.style.colorScheme=sys;
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.content=sys==='light'?'#e9e6f5':'#0d0b1c'});
 }
}
function aplicarCor(c){
 const ok=CORES_TEMA.some(x=>x.k===c)?c:'roxo';
 document.documentElement.dataset.cor=ok;
 if(document.body)document.body.dataset.cor=ok;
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
function alternarTema(){definTema(temaAtual()==='dark'?'light':'dark')}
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
 settema:d=>definTema(d.v||''),
 setcor:d=>definCor(d.v||'roxo'),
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

/* ===== GAMES · independente do XP (dados em S.jogo.gm) ===== */
const GMB=['Gênesis','Êxodo','Levítico','Números','Deuteronômio','Josué','Juízes','Rute','1 Samuel','2 Samuel','1 Reis','2 Reis','1 Crônicas','2 Crônicas','Esdras','Neemias','Ester','Jó','Salmos','Provérbios','Eclesiastes','Cantares','Isaías','Jeremias','Lamentações','Ezequiel','Daniel','Oséias','Joel','Amós','Obadias','Jonas','Miquéias','Naum','Habacuque','Sofonias','Ageu','Zacarias','Malaquias','Mateus','Marcos','Lucas','João','Atos','Romanos','1 Coríntios','2 Coríntios','Gálatas','Efésios','Filipenses','Colossenses','1 Tessalonicenses','2 Tessalonicenses','1 Timóteo','2 Timóteo','Tito','Filemom','Hebreus','Tiago','1 Pedro','2 Pedro','1 João','2 João','3 João','Judas','Apocalipse'];
const GMC=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
const gmD=()=>{const j=(S.jogo=S.jogo||{});return j.gm=j.gm||{pts:{},st:{}}};
const gmN=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
const gmPts=id=>Math.round((gmD().pts[id]||0)*100)/100;
const gmRank=()=>PEOPLE.map(p=>[p,gmPts(p.id)]).sort((a,b)=>b[1]-a[1]);
const gmDk=n=>{const x=new Date(Date.now()-n*864e5);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const gmShuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let gmv='home',G=null,gmMute=false,gmCtx=null,gmTm=null;
const gmI={
 crown:'<svg width="54" height="42" viewBox="0 0 18 14"><path fill="#ffd54a" stroke="#7a5200" stroke-width=".6" d="M1 12V4l4 4 4-6 4 6 4-4v8z"/><text x="9" y="11" font-size="6" font-weight="900" text-anchor="middle" fill="#7a3d00">1</text></svg>',
 fire:'<svg width="22" height="22" viewBox="0 0 16 16"><path fill="#ff7a1a" d="M8 1c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4 0 1 1 2 1 2 1-2 1-4 1-6z"/><path fill="#ffd54a" d="M8 8c1 1 2 2 2 3a2 2 0 0 1-4 0c0-1 1-2 2-3z"/></svg>',
 lock:'<svg width="34" height="34" viewBox="0 0 16 16"><path fill="none" stroke="#fff" stroke-width="1.6" d="M5 7V5a3 3 0 0 1 6 0v2"/><rect x="3" y="7" width="10" height="7" fill="#ffd54a" stroke="#0b1b33"/></svg>',
 book:'<svg width="40" height="40" viewBox="0 0 16 16"><rect x="2" y="2" width="12" height="12" fill="#8a4b1f" stroke="#0b1b33"/><rect x="4" y="3" width="9" height="10" fill="#f6ecd0"/><rect x="5" y="5" width="6" height="1" fill="#8a4b1f"/><rect x="5" y="7" width="6" height="1" fill="#8a4b1f"/><rect x="5" y="9" width="4" height="1" fill="#8a4b1f"/></svg>'};
function gmStreakTouch(){
 if(!me)return;const p=PEOPLE.find(x=>x.id===me);if(!p)return;
 const st=gmD().st[me]||{d:'',n:0};
 if(st.d!==gmDk(0)){st.n=st.d===gmDk(1)?st.n+1:1;st.d=gmDk(0);gmD().st[me]=st;save()}
}
const _goTab=act.go;act.go=function(d){if(d&&d.k==='games')gmStreakTouch();return _goTab.apply(this,arguments)};
function gmNext(){
 if(!document.getElementById('gmg'))return;
 if(!G.q.length)G.q=gmShuf(GMB.map((_,i)=>i));
 const i=G.q.pop();G.i=i;G.ph='read';G.t0=Date.now();
 let txt=GMB[i];if(G.m==='s'){G.c=1+Math.floor(Math.random()*GMC[i]);G.v=1+Math.floor(Math.random()*12);txt+=` ${G.c}:${G.v}`}
 const w=document.getElementById('gmq'),n=document.getElementById('gmin');w.textContent=txt;w.className='gmword';n.value='';n.disabled=true;n.placeholder='Leia...'}
function gmTick(){
 const b=document.getElementById('gmbr');if(!b||!G){clearInterval(gmTm);return}
 const e=Date.now()-G.t0,n=document.getElementById('gmin');
 if(G.ph==='read'){b.style.width=Math.min(100,e/(gmCfg().rd/100))+'%';b.style.background='#4cc2ff';if(e>=gmCfg().rd){G.ph='type';G.t0=Date.now();n.disabled=false;n.placeholder='Digite aqui';n.focus()}}
 else if(G.ph==='type'){b.style.width=Math.max(0,100-e/(gmCfg().tp/100))+'%';b.style.background=e>gmCfg().tp*.72?'#ff5a5a':'#7dff9a';if(e>=gmCfg().tp)gmRes(false)}}
function gmRes(ok){
 if(G.ph!=='type')return;G.ph='res';const w=document.getElementById('gmq'),n=document.getElementById('gmin');n.disabled=true;
 if(ok){const v=G.m==='n'?gmCfg().pn:gmCfg().ps;G.pts+=v;w.className='gmword ok';gmOk();const f=document.createElement('div');f.className='gmfl';f.textContent='+'+v+'PT';document.getElementById('gmg').appendChild(f);setTimeout(()=>f.remove(),1000);document.getElementById('gmp').textContent=G.pts+' PT'}
 else{w.className='gmword bad';gmErr()}
 setTimeout(gmNext,ok?500:900)}
function gmChk(){
 if(!G||G.ph!=='type')return;const v=document.getElementById('gmin').value,b=gmN(GMB[G.i]);
 if(G.m==='n')return gmRes(gmN(v)===b);
 const m=gmN(v).match(/^(.+?)\s*(\d+)\s*[^\p{L}\d\s]\s*(\d+)$/u);gmRes(!!m&&m[1]===b&&+m[2]===G.c&&+m[3]===G.v)}
Object.assign(act,{
 gmgo:()=>{gmv='pal';render()},
 gmback:()=>{clearInterval(gmTm);G=null;gmv='home';render()},
 gmsoon:()=>toast('Este jogo ainda não está disponível. Será liberado em breve!'),
 gmmute:()=>{gmMute=!gmMute;document.getElementById('gmm').textContent=gmMute?'Som: off':'Som: on'},
 gmsend:()=>gmChk(),
 gmstart:d=>{G={m:d.m,pts:0,q:[],i:0,ph:'',t0:0};
  document.getElementById('gmg').innerHTML=`<div class="gmtop"><button class="gmb" data-act="gmquit">Desistir</button><b id="gmp">0 PT</b><button class="gmb" id="gmm" data-act="gmmute">Som: ${gmMute?'off':'on'}</button></div><div class="gmpanel"><div id="gmq" class="gmword"></div><div class="gmbar"><i id="gmbr"></i></div><input id="gmin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done"></div>`;
  document.getElementById('gmin').addEventListener('keydown',e=>{if(e.key==='Enter')gmChk()});document.getElementById('gmin').addEventListener('input',gmAuto);
  gmNext();clearInterval(gmTm);gmTm=setInterval(gmTick,50)},
 gmquit:()=>{clearInterval(gmTm);const t=G.pts;if(t>0){gmD().pts[me]=Math.max(0,Math.round((gmPts(me)+t)*100)/100);save()}G=null;
  document.getElementById('gmg').innerHTML=`<div class="gmpanel"><h2>Partida encerrada</h2><p class="gmword">${t} PT</p><p>${t>0?'Pontos somados ao Ranking de Games.':'Nenhum ponto nesta partida.'}</p><button class="gmb" data-act="gmback">Voltar ao Lobby</button></div>`},
 gmzap:()=>{const r=gmRank().map((x,i)=>`${i+1}º ${dn(x[0])} — ${x[1]} pts`).join('\n');window.open('https://wa.me/?text='+encodeURIComponent('Ranking de Games — Escalas da Mídia\n'+r),'_blank','noopener')}
});

/* ===== GAMES 2: Tetris, Cronix, card PNG ===== */
gmI.clock='<svg width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="22" r="14" fill="#f3e2b3" stroke="#6b4a1e" stroke-width="2.5"/><rect x="16" y="3" width="8" height="4" fill="#6b4a1e"/><path d="M20 22V12M20 22l7 4" stroke="#6b4a1e" stroke-width="2.5" stroke-linecap="round"/><path d="M20 9l2 4h-4z" fill="#b33"/></svg>';
gmI.tet='<svg width="40" height="40" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" fill="#9bbc0f" stroke="#0b1b33"/><path fill="#0f380f" d="M4 3h2v2H4zM4 5h2v2H4zM4 7h2v2H4zM6 7h2v2H6zM9 11h2v2H9zM11 11h2v2h-2zM11 9h2v2h-2z"/></svg>';
const gmFloat=t=>{const g=document.getElementById('gmg');if(!g)return;const f=document.createElement('div');f.className='gmfl';f.textContent=t;g.appendChild(f);setTimeout(()=>f.remove(),1000)};
const gmBar=(extra='')=>`<div class="gmtop"><button class="gmb" data-act="gmquit">Desistir</button><b id="gmp">0 PT</b>${extra}<button class="gmb" id="gmm" data-act="gmmute">Som: ${gmMute?'off':'on'}</button></div>`;
const gmIntro=(t,ic,txt,a,cls='')=>`<div class="gmw ${cls}"><div id="gmg"><div class="gmtop"><button class="gmb" data-act="gmback">Voltar</button><b>${t}</b><span></span></div><div class="gmpanel">${ic}<p>${txt}</p><button class="gmb" data-act="${a}">Jogar</button></div></div></div>`;
/* --- Tetris --- */
const TP=[[[1,1,1,1]],[[1,1],[1,1]],[[0,1,0],[1,1,1]],[[1,0,0],[1,1,1]],[[0,0,1],[1,1,1]],[[0,1,1],[1,1,0]],[[1,1,0],[0,1,1]]];
const tetHit=(s,x,y)=>s.some((r,j)=>r.some((v,i)=>v&&(x+i<0||x+i>9||y+j>19||(y+j>=0&&G.b[y+j][x+i]))));
function tetNew(){const s=TP[Math.floor(Math.random()*7)].map(r=>r.slice());G.p={s,x:Math.floor((10-s[0].length)/2),y:0};if(tetHit(s,G.p.x,0)){clearInterval(gmTm);gmErr();act.gmquit()}}
function tetLock(){G.p.s.forEach((r,j)=>r.forEach((v,i)=>{if(v&&G.p.y+j>=0)G.b[G.p.y+j][G.p.x+i]=1}));G.pts+=gmCfg().tpc;
 const keep=G.b.filter(r=>r.some(v=>!v)),n=20-keep.length;if(n){G.b=[...Array.from({length:n},()=>Array(10).fill(0)),...keep];const v=gmCfg().tl*n;G.pts+=v;gmFloat('+'+v+'PT');gmOk();G.ln=(G.ln||0)+n}else gmSnd(180,.06);
 G.pts=Math.round(G.pts*100)/100;const p=document.getElementById('gmp');if(p)p.textContent=G.pts+' PT';tetNew();if(G&&G.g==='t'&&G.p&&tetSpd()!==G.sp)tetStart()}
function tetMv(dx,dy){if(!G||!G.p)return 0;if(!tetHit(G.p.s,G.p.x+dx,G.p.y+dy)){G.p.x+=dx;G.p.y+=dy;if(dx)gmSnd(300,.03);return 1}if(dy)tetLock();return 0}
function tetRot(){const s=G.p.s,r=s[0].map((_,i)=>s.map(w=>w[i]).reverse());for(const o of[0,-1,1,-2,2])if(!tetHit(r,G.p.x+o,G.p.y)){G.p.s=r;G.p.x+=o;gmSnd(520,.05);return}}
if(!window.gmKb){window.gmKb=1;addEventListener('keydown',e=>{if(!G||G.g!=='t'||!document.getElementById('gmc'))return;const m={ArrowLeft:'l',ArrowRight:'r',ArrowDown:'d',ArrowUp:'a',z:'a',Z:'a',x:'a',X:'a',' ':'b'}[e.key];if(m){e.preventDefault();act.tk({k:m})}})}
/* --- Cronix --- */
let CXQ=null;
async function cxLoad(){if(CXQ)return CXQ;CXQ=CRONIX_BASE_Q.slice().concat(gmD().cxq||[]);return CXQ}
function cxNext(){if(!document.getElementById('gmg')||!G)return;if(!G.q.length)G.q=gmShuf(CXQ.map((_,i)=>i));const it=CXQ[G.q.pop()];G.it=it;
 const o=gmShuf([[it[1],1],[it[2],0]]),m=document.getElementById('cxmap');m.insertAdjacentHTML('beforeend',`<div class="cxq" id="cxcur"><p>${esc(it[0])}</p><div class="cxo">${o.map(x=>`<button class="gmb" data-act="cxa" data-r="${x[1]}">${esc(x[0])}</button>`).join('')}</div></div>`);m.scrollTop=m.scrollHeight}
Object.assign(act,{
 gmgo:d=>{gmv=d.g;render()},
 tetgo:()=>{G={g:'t',pts:0,ln:0,b:Array.from({length:20},()=>Array(10).fill(0)),p:null};
  const ar=d=>`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
  document.getElementById('gmg').innerHTML=gmBar()+`<div class="gbody"><div class="gscr"><canvas id="gmc" width="200" height="400"></canvas></div><div class="gpad" id="tpad"><div class="gdp"><span></span><button type="button" class="gk" data-tk="a" aria-label="Girar">${ar('M6 15l6-6 6 6')}</button><span></span><button type="button" class="gk" data-tk="l" aria-label="Esquerda">${ar('M15 6l-6 6 6 6')}</button><button type="button" class="gk" data-tk="d" aria-label="Descer">${ar('M6 9l6 6 6-6')}</button><button type="button" class="gk" data-tk="r" aria-label="Direita">${ar('M9 6l6 6-6 6')}</button></div><div><button type="button" class="gk c" data-tk="a" aria-label="Girar">${ar('M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5')}</button><button type="button" class="gk c" data-tk="b" aria-label="Derrubar">${ar('M12 4v11M6 10l6 6 6-6M5 21h14')}</button></div></div></div>`;
  tetBind();tetNew();tetDraw();tetStart()},
 tk:d=>{if(!G||G.g!=='t')return;const k=d.k;if(k==='l')tetMv(-1,0);else if(k==='r')tetMv(1,0);else if(k==='d')tetMv(0,1);else if(k==='a')tetRot();else{let n=0;while(G&&G.p&&tetMv(0,1)&&n++<25);}tetDraw()},
 cxgo:async()=>{await cxLoad();if(!CXQ.length)return toast('Não foi possível carregar as perguntas.');G={g:'c',pts:0,err:0,q:[]};
  document.getElementById('gmg').innerHTML=gmBar('<span id="cxe">Erros: 0</span>')+`<div class="gmpanel"><div class="cxmap" id="cxmap"></div></div>`;
  document.getElementById('cxmap').insertAdjacentHTML('beforeend','<div class="cxn">Início da rota</div>');cxNext()},
 cxa:d=>{if(!G||G.g!=='c')return;const ok=d.r==='1',cur=document.getElementById('cxcur'),m=document.getElementById('cxmap'),n=m.querySelectorAll('.cxn').length;
  const t=ok?G.it[1]:G.it[2];cur.remove();m.insertAdjacentHTML('beforeend',`<div class="cxl"></div><div class="cxn${n%2?' r':''}${ok?'':' bad'}">${esc(G.it[0])} <i>${esc(t)}</i></div><div class="cxl"></div>`);
  if(ok){const v=gmCfg().cok;G.pts+=v;gmOk();gmFloat('+'+v+'PT')}else{G.pts-=gmCfg().cerr;G.err++;gmErr();document.getElementById('cxe').textContent='Erros: '+G.err}
  document.getElementById('gmp').textContent=G.pts+' PT';cxNext()},
 gmpng:()=>{const p=PEOPLE.find(x=>x.id===me),c=document.createElement('canvas');c.width=800;c.height=400;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const im=new Image();
  im.onload=()=>{x.drawImage(im,0,0,800,400);x.fillStyle='rgba(10,28,56,.6)';x.fillRect(30,90,740,220);x.strokeStyle='#0b1b33';x.lineWidth=6;x.strokeRect(30,90,740,220);
   const fin=a=>{x.fillStyle='#fff';x.font='bold 34px monospace';x.fillText(dn(p).slice(0,26),230,150);x.font='bold 22px monospace';x.fillText('PONTOS',230,215);x.fillText('RANKING',420,215);x.fillStyle='#ffd54a';x.font='bold 46px monospace';x.fillText(gmPts(me),230,265);x.fillText((gmRank().findIndex(r=>r[0].id===me)+1)+'º',420,265);x.fillStyle='#fff';x.font='16px monospace';x.fillText('Games · Escalas da Mídia',230,295);
    c.toBlob(b=>{const l=document.createElement('a');l.href=URL.createObjectURL(b);l.download='card-games.png';l.click()})};
   const f=S.fotos[me];if(f){const a=new Image();a.onload=()=>{x.drawImage(a,56,120,150,150);fin()};a.src=f}else{x.fillStyle=p.cor;x.fillRect(56,120,150,150);x.fillStyle='#fff';x.font='bold 80px monospace';x.fillText(p.nome[0],102,225);fin()}};
  im.src=GAMES_BG}
});

/* ===== GAMES 3: card editor, painel técnico, perfil Desenvolvedor ===== */
const PXC={r:'#e0384a',w:'#fff',y:'#ffd54a',o:'#c77a1a',e:'#b8c0cc',u:'#8a4b1f',b:'#3b7bd4',k:'#1b1f3a',n:'#9bbc0f'};
const PXB={
 controle:['........','.kkkkkk.','kwkkkrrk','wwwkkrrk','kwkkkkkk','.kkkkkk.','.k....k.','........'],
 espada:['......ee','.....eee','....eee.','...eee..','u.eee...','.ueee...','..uu....','.u.u....'],
 escudo:['bbbbbbbb','bwwbbbbb','bwbbbbbb','bbbbbbbb','.bbbbbb.','.bbbbbb.','..bbbb..','...bb...'],
 trofeu:['yyyyyyyy','y.yyyy.y','y.yyyy.y','.yyyyyy.','..yyyy..','...yy...','..oooo..','.oooooo.'],
 coracao:['.rr..rr.','rwrrrrrr','rrrrrrrr','rrrrrrrr','.rrrrrr.','..rrrr..','...rr...','........'],
 moeda:['..oooo..','.oyyyyo.','oyyoyyyo','oyyoyyyo','oyyoyyyo','oyyyyyyo','.oyyyyo.','..oooo..'],
 estrela:['...yy...','...yy...','yyyyyyyy','.yyyyyy.','..yyyy..','.yyyyyy.','.yy..yy.','yy....yy'],
 console:['.kkkkkk.','.knnnnk.','.knnnnk.','.knnnnk.','.kkkkkk.','.krkkbk.','.kkkkkk.','.kkkkkk.']};
const pxSvg=(k,s=32)=>`<svg width="${s}" height="${s}" viewBox="0 0 8 8" shape-rendering="crispEdges">${PXB[k].map((r,y)=>[...r].map((c,x)=>c==='.'?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${PXC[c]}"/>`).join('')).join('')}</svg>`;
const GMF=[['Mono','ui-monospace,Menlo,monospace'],['Serifa','Georgia,serif'],['Cursiva','"Comic Sans MS",cursive'],['Impacto','Impact,Arial Black,sans-serif']];
const GMPOS=[['tl','Topo esquerdo'],['tr','Topo direito'],['bl','Base esquerda'],['br','Base direita']];
const GCF=[['rd','Palavras: tempo de leitura (ms)',100],['tp','Palavras: tempo de digitação (ms)',100],['pn','Palavras: pontos Normal',1],['ps','Palavras: pontos Sobrevivência',1],['cok','Cronix: pontos por acerto',1],['cerr','Cronix: pontos perdidos por erro',1],['tl','Tetris: pontos por linha',1],['tpc','Tetris: pontos por peça',.05]];
const gmCfg=()=>Object.assign({rd:1000,tp:9000,pn:2,ps:5,cok:10,cerr:1,tl:6,tpc:.25},gmD().cfg||{});
const gmCd=()=>{const g=gmD();g.card=g.card||{};return g.card[me]||{}};
const gmIc=(k,d)=>{const i=(gmD().ic||{})[k];return i?`<img src="${i}" width="40" height="40" alt="">`:d};
const gmDec=()=>(gmCd().ic||[]).map(a=>`<span class="gmdec ${a[1]}">${pxSvg(a[0],34)}</span>`).join('');
const gmAv=p=>{const f=gmCd().foto;return f?`<img class="av" src="${f}" style="width:76px;height:76px;object-fit:cover" alt="">`:av(p,76)};
let gmEdit=false;
function gmImg(f,px,cb){const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,px/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);cb(c.toDataURL('image/png'))};i.src=r.result};r.readAsDataURL(f)}
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.gimg;if(!k||!e.target.files[0])return;gmImg(e.target.files[0],k==='cardfoto'?200:160,u=>{const g=gmD();if(k==='cardfoto'){g.card=g.card||{};g.card[me]=Object.assign(g.card[me]||{},{foto:u})}else if(k==='logo')g.logo=u;else{g.ic=g.ic||{};g.ic[k]=u}save();render();toast('Imagem salva.')})});
const gmDl=(b,n)=>{const u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download=n;l.click();setTimeout(()=>URL.revokeObjectURL(u),2000)};
function devMig(){if(!S.pessoas.some(p=>p.dev)){S.pessoas.push({id:'dev',nome:'Desenvolvedor',cor:'#0f766e',lider:true,dev:true,sub:'Desenvolvedor'});const l=S.pessoas.find(p=>p.id==='luan');if(l)l.lider=false;setTimeout(()=>{if(online)save()},800)}}
function devGames(){const c=gmCfg(),g=gmD();return `<h1>Painel Técnico de Games</h1>
<section class="card"><h2>Tempos e pontuação</h2>${GCF.map(([k,l,st])=>`<label for="gc-${k}">${l}</label><input id="gc-${k}" type="number" step="${st}" value="${c[k]}">`).join('')}<button class="btn" style="margin-top:10px" data-act="gcsave">Salvar</button></section>
<section class="card"><h2>Logotipo e ícones dos jogos</h2>${[['logo','Logotipo da área de Games'],['pal','Ícone do Jogo das Palavras'],['cx','Ícone do Cronix'],['tet','Ícone do Tetris']].map(a=>`<label>${a[1]}</label><input type="file" accept="image/*" data-gimg="${a[0]}">`).join('')}<button class="btn2" style="margin-top:10px" data-act="gcreset">Restaurar padrão</button></section>
<section class="card"><h2>Perguntas extras do Cronix</h2><p class="mut">Uma por linha: pergunta|resposta certa|resposta errada. Elas se somam às 60 perguntas padrão já embutidas no app.</p><textarea id="gc-q" rows="8">${esc((g.cxq||[]).map(q=>q.join('|')).join('\n'))}</textarea><button class="btn" style="margin-top:10px" data-act="gcq">Salvar perguntas</button></section>
<section class="card"><h2>Ranking de Games</h2><p class="mut">Zere ou atualize o ranking de pontos dos jogos.</p>${gmRkAdmin()}</section>
<section class="card"><h2>Acesso do Desenvolvedor</h2><button class="btn2" data-act="gcpw">Alterar senha</button></section>`}
const _pick=act.pick;
Object.assign(act,{
 pick:d=>{if(d.id==='dev'&&!S.senhas.dev)return dlg('Criar senha do Desenvolvedor',[{id:'a',label:'Escolha uma senha (mínimo 4 caracteres)',type:'password'}],async v=>{if(!v.a||v.a.length<4)return toast('Senha muito curta.');S.senhas.dev=await hashPw(v.a);save();entrar('dev')});_pick(d)},
 gmed:()=>{gmEdit=!gmEdit;render()},
 gmedsave:()=>{const g=gmD();g.card=g.card||{};const ic=[...document.querySelectorAll('[data-ge]')].filter(s=>s.value).map(s=>[s.dataset.ge,s.value]);g.card[me]=Object.assign(g.card[me]||{},{nome:$('ge-n').value.trim().slice(0,28),f:$('ge-f').value,ic});gmEdit=false;save();render()},
 gmpng:()=>gmCardBlob(b=>gmDl(b,'card-games.png')),
 gmzapc:()=>gmCardBlob(async b=>{const f=new File([b],'card-games.png',{type:'image/png'}),t='Meu card de Games — Escalas da Mídia';try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:t});return}}catch(e){}gmDl(b,'card-games.png');window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')}),
 gcsave:()=>{const o={};GCF.forEach(([k])=>{const v=parseFloat($('gc-'+k).value);if(!isNaN(v)&&v>=0)o[k]=v});gmD().cfg=o;save();toast('Configurações salvas.')},
 gcreset:()=>{const g=gmD();delete g.logo;delete g.ic;save();render()},
 gcq:()=>{gmD().cxq=$('gc-q').value.split('\n').map(l=>l.split('|').map(s=>s.trim())).filter(a=>a.length>=3&&a[0]&&a[1]&&a[2]).map(a=>a.slice(0,3));CXQ=null;save();toast('Perguntas salvas.')},
 gcpw:()=>dlg('Alterar senha do Desenvolvedor',[{id:'a',label:'Nova senha (mínimo 4 caracteres)',type:'password'}],async v=>{if(!v.a||v.a.length<4)return toast('Senha muito curta.');S.senhas.dev=await hashPw(v.a);save();toast('Senha alterada.')})
});

/* ===== GAMES 4: visual premium (card estilo crachá, lobby, ranking, jogos) ===== */
(()=>{const so=`stroke="${BI_O}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;Object.assign(BICONS,{
 gm_sword:{n:'Espada',s:()=>`<path d="M34 5h9v9L25 32l-9-9z" fill="#cfd6e4" ${so}/><path d="M13 25l10 10" stroke="#c77a1a" stroke-width="6" stroke-linecap="round"/><path d="M12 36l-5 6" stroke="#8a4b1f" stroke-width="5" stroke-linecap="round"/>`},
 gm_shield:{n:'Escudo',s:()=>`<path d="M24 5l15 5v11c0 10-7 17-15 21C16 38 9 31 9 21V10z" fill="#4a86e8" ${so}/><path d="M24 11l9 3v7c0 6-4 11-9 14z" fill="#8fb4f5"/>`},
 gm_heart:{n:'Coração',s:()=>`<path d="M24 40C8 29 6 19 12 13c4-4 10-2 12 3 2-5 8-7 12-3 6 6 4 16-12 27z" fill="#e0384a" ${so}/><path d="M13 17c1-3 4-4 6-3" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`},
 gm_coin:{n:'Moeda',s:()=>`<circle cx="24" cy="24" r="16" fill="#ffd54a" ${so}/><circle cx="24" cy="24" r="10" fill="none" stroke="#c77a1a" stroke-width="2.5"/><path d="M24 17v14M20 21h6a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h6" fill="none" stroke="#c77a1a" stroke-width="2.5" stroke-linecap="round"/>`},
 gm_book:{n:'Livro',s:()=>`<path d="M6 10c6-2 13-1 18 3 5-4 12-5 18-3v28c-6-2-13-1-18 3-5-4-12-5-18-3z" fill="#f6ecd0" ${so}/><path d="M24 13v28" stroke="${BI_O}" stroke-width="2.5"/><path d="M11 18c4-1 8 0 10 2M11 24c4-1 8 0 10 2M27 20c2-2 6-3 10-2M27 26c2-2 6-3 10-2" fill="none" stroke="#8a4b1f" stroke-width="2" stroke-linecap="round"/>`},
 gm_clock:{n:'Cronômetro',s:()=>`<circle cx="24" cy="26" r="16" fill="#f3e2b3" ${so}/><rect x="20" y="4" width="8" height="5" rx="1.5" fill="#8a4b1f" stroke="${BI_O}" stroke-width="2"/><path d="M24 26V16M24 26l8 4" fill="none" stroke="${BI_O}" stroke-width="3" stroke-linecap="round"/><path d="M24 12l2 4h-4z" fill="#dc5050"/>`},
 gm_block:{n:'Blocos',s:()=>`<g ${so}><rect x="6" y="6" width="12" height="12" rx="2" fill="#6f7cff"/><rect x="18" y="6" width="12" height="12" rx="2" fill="#6f7cff"/><rect x="18" y="18" width="12" height="12" rx="2" fill="#4fb386"/><rect x="30" y="30" width="12" height="12" rx="2" fill="#e0b43a"/><rect x="18" y="30" width="12" height="12" rx="2" fill="#dc5050"/></g>`}})})();
const GKI=['pad','trophy','medal','crown','star','flame','bolt','rocket','sparkle','gm_sword','gm_shield','gm_heart','gm_coin','gm_book','gm_clock','gm_block'].filter(k=>BICONS[k]);
const gmNivel=id=>Math.floor(gmPts(id)/50)+1;
const gmFmt=n=>Number(n).toLocaleString('pt-BR');
function gkCard(p,pos,st){const cd=gmCd(),cor=cd.cor||'#7b6be0',[r,g,b]=hex2rgb(cor),ft=fonteC(cd.fonte||'sora');if(ft.id!=='sora')ensureFontes();const h=bdNum(p),num=1000+h%9000,ph=cd.foto||S.fotos[p.id],top=pos===1&&gmPts(me)>0;
 return `<div class="gkc" style="--bc:${cor};--bg:rgba(${r},${g},${b},.42)"><span class="gkring"></span><div class="gkl"><div class="gkh"><img src="${LOGO}" alt=""><span>GAMES · ESCALAS DA MÍDIA</span></div><div class="gkp">${top?`<span class="gmcrown">${biconSVG(BICONS.crown?'crown':'star','gkcr')}</span>`:''}<div class="gkph">${ph?`<img src="${ph}" alt="">`:`<span style="background:${p.cor}">${esc(p.nome[0])}</span>`}</div></div></div>
<div class="gkr"><i class="gkbd">${top?'1º NO RANKING':'GAMER · NÍVEL '+gmNivel(me)}</i><b class="gkn" style="font-family:${ft.f};font-weight:${ft.w};font-size:calc(clamp(20px,5.4vw,32px)*${ft.k})">${esc(cd.nome||dn(p))}</b><em class="gdv"></em><div class="gkch"><span><small>PONTOS</small><b>${gmFmt(gmPts(me))}</b></span><span><small>RANKING</small><b>${pos}º</b></span><span><small>SEQUÊNCIA</small><b>${st.n} ${st.n===1?'dia':'dias'}</b></span></div><div class="gkbc">${barcodeSVG(h)}<small>ID ${num}</small></div></div>
${(cd.ic||[]).map(a=>BICONS[a[0]]?`<span class="gks ${a[1]}">${biconSVG(a[0],'gkic')}</span>`:'').join('')}<button class="gkedt" data-act="gmed" aria-label="Editar card">${lu('pencil',16)}</button></div>`}
function gmEditor(){const cd=gmCd(),ic=cd.ic||[];ensureFontes();return `<div class="gmpanel" style="text-align:left;margin:12px 0;padding:16px"><h2>Editar card</h2><label>Foto do card</label><input type="file" accept="image/*" data-gimg="cardfoto"><label>Nome exibido</label><input id="ge-n" value="${esc(cd.nome||'')}" placeholder="${esc(dn(P(me)))}"><label>Fonte do nome</label><select id="ge-f">${FONTES_C.map(f=>`<option value="${f.id}" ${(cd.fonte||'sora')===f.id?'selected':''}>${esc(f.n||f.id)}</option>`).join('')}</select><label>Cor de destaque</label><div class="row" style="gap:8px;flex-wrap:wrap">${CORES_C.map(c=>`<button class="gmb" data-act="gmcor" data-c="${c}" aria-label="Cor ${c}" style="width:34px;height:34px;padding:0;border-radius:50%;background:${c};${(cd.cor||'#7b6be0')===c?'outline:3px solid #fff':''}"></button>`).join('')}</div><label>Ícones decorativos</label><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">${GKI.map(k=>{const x=ic.find(a=>a[0]===k);return `<div class="row" style="gap:8px;align-items:center"><span style="width:36px;height:36px;flex:none">${biconSVG(k,'gkic')}</span><select data-ge="${k}"><option value="">Não usar</option>${GMPOS.map(o=>`<option value="${o[0]}" ${x&&x[1]===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></div>`}).join('')}</div><div class="row" style="gap:8px;margin-top:12px"><button class="gmb" data-act="gmedsave">Salvar</button><button class="gmb" data-act="gmed">Fechar</button></div></div>`}
function tetDraw(){const c=document.getElementById('gmc');if(!c||!G||!G.p)return;const x=c.getContext('2d');x.fillStyle='#a9c43a';x.fillRect(0,0,200,400);x.strokeStyle='rgba(15,56,15,.13)';x.lineWidth=1;for(let i=1;i<10;i++){x.beginPath();x.moveTo(i*20+.5,0);x.lineTo(i*20+.5,400);x.stroke()}for(let j=1;j<20;j++){x.beginPath();x.moveTo(0,j*20+.5);x.lineTo(200,j*20+.5);x.stroke()}
 const cell=(i,j)=>{const X=i*20+1,Y=j*20+1;x.fillStyle='#0f380f';x.fillRect(X,Y,18,18);x.fillStyle='rgba(155,188,15,.45)';x.fillRect(X,Y,18,3);x.fillRect(X,Y,3,18);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(X,Y+15,18,3);x.fillRect(X+15,Y,3,18);x.fillStyle='#306230';x.fillRect(X+6,Y+6,6,6)};
 G.b.forEach((r,j)=>r.forEach((v,i)=>v&&cell(i,j)));G.p.s.forEach((r,j)=>r.forEach((v,i)=>v&&cell(G.p.x+i,G.p.y+j)))}
Object.assign(act,{
 gmmute:()=>{gmMute=!gmMute;document.querySelectorAll('#gmm,.gmmt').forEach(e=>e.textContent='Som: '+(gmMute?'off':'on'))},
 gmcor:d=>{const g=gmD();g.card=g.card||{};g.card[me]=Object.assign(g.card[me]||{},{cor:d.c});save();render()},
 gmedsave:()=>{const g=gmD();g.card=g.card||{};const ic=[...document.querySelectorAll('[data-ge]')].filter(s=>s.value).map(s=>[s.dataset.ge,s.value]);g.card[me]=Object.assign(g.card[me]||{},{nome:$('ge-n').value.trim().slice(0,28),fonte:$('ge-f').value,ic});gmEdit=false;save();render()}
});

/* ===== GAMES 5 ===== */

/* ---------- 1) Ícones: todos (inclusive os de programação) para todos, no crachá e no card ---------- */
function bicoSync(){BICO_KEYS.length=0;Object.keys(BICONS).forEach(k=>BICO_KEYS.push(k))}
bicoSync();

/* ---------- 2) Editor único (crachá e card usam exatamente o mesmo) ---------- */
const SPOTS_B=[[15,17],[85,17],[10,38],[90,38],[16,54],[84,54],[30,70],[70,70],[10,86],[90,86],[28,8],[72,8],[6,28],[94,28],[6,62],[94,62],[22,78],[78,78],[50,92],[22,90],[78,90],[8,48],[92,48],[34,60],[66,60]];
const SPOTS_C=[[91,88],[8,88],[30,90],[8,36],[92,52],[62,88],[78,88],[24,12],[56,12],[92,36],[44,90],[8,60],[92,70],[74,12],[40,12],[92,20],[8,12],[50,50],[20,60],[96,96],[4,96],[70,60],[36,36],[84,40],[16,90]];
function cosEditor(op){
 ensureFontes();
 const ed=op.init(),MAX=25,SP=op.spots;
 const ov=document.createElement('div');ov.className='ov';
 ov.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Personalizar ${op.nome}"><h2>Personalizar ${op.nome}</h2><div id="bprev" style="margin:${op.pm} 0 14px"></div><p class="mut" style="text-align:center;margin:0">Arraste os ícones para mover e toque para remover.</p><label>Cor de destaque</label><div class="row wr" id="bcor"></div><label for="bfoto">${op.fotoLabel}</label><input type="file" id="bfoto" accept="image/*">${op.fotoExtra||''}<label>Ícones (opcional) <span id="bcnt"></span></label><div class="row wr bpick" id="bstk"></div><div class="row" style="margin-top:8px"><button class="pill" data-clear>Limpar ícones</button></div>${op.nameField?`<label for="bnome">Nome exibido</label><input id="bnome" maxlength="28" placeholder="${esc(dn(P(me)))}" value="${esc(ed.nome||'')}">`:''}<label>Fonte do nome</label><div class="row wr" id="bfnt"></div><div class="row" style="margin-top:16px"><button class="btn2" style="flex:1" data-x>Cancelar</button><button class="btn" style="flex:1" data-ok>Salvar</button></div></div>`;
 document.body.appendChild(ov);
 const on=e=>ed.stickers.some(s=>s.e===e);
 const prev=()=>{ov.querySelector('#bprev').innerHTML=op.preview(ed)};
 const draw=()=>{
  prev();
  ov.querySelector('#bcor').innerHTML=CORES_C.map(c=>`<button class="sw" data-c="${c}" aria-label="Cor ${c}" aria-pressed="${c===ed.cor}" style="background:${c}"></button>`).join('');
  ov.querySelector('#bstk').innerHTML=BICO_KEYS.map(k=>`<button class="pill bpk ${on('ic:'+k)?'chip on':''}" data-e="ic:${k}" aria-label="Ícone ${BICONS[k].n}" aria-pressed="${on('ic:'+k)}" title="${BICONS[k].n}">${biconSVG(k,'bpi')}</button>`).join('');
  ov.querySelector('#bfnt').innerHTML=FONTES_C.map(f=>`<button class="pill bfn ${f.id===ed.fonte?'chip on':''}" data-f="${f.id}" aria-pressed="${f.id===ed.fonte}" style="font-family:${f.f};font-weight:${f.w}">${f.n}</button>`).join('');
  ov.querySelector('#bcnt').textContent=`(${ed.stickers.length}/${MAX})`;
 };
 draw();
 ov.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if('x' in b.dataset)ov.remove();
  else if('ok' in b.dataset){op.save(ed);ov.remove();render()}
  else if('clear' in b.dataset){ed.stickers=[];draw()}
  else if('nofoto' in b.dataset){ed.foto='';draw()}
  else if(b.dataset.c){ed.cor=b.dataset.c;draw()}
  else if(b.dataset.f){ed.fonte=b.dataset.f;draw()}
  else if(b.dataset.e){const i=ed.stickers.findIndex(s=>s.e===b.dataset.e);if(i>=0)ed.stickers.splice(i,1);else if(ed.stickers.length<MAX){const sp=SP[ed.stickers.length%SP.length];ed.stickers.push({e:b.dataset.e,x:sp[0],y:sp[1]})}else toast('Limite de '+MAX+' ícones.');draw()}
 });
 ov.addEventListener('input',e=>{if(e.target.id==='bnome'){ed.nome=e.target.value;prev()}});
 let drag=null;
 ov.addEventListener('pointerdown',e=>{const s=e.target.closest('.stk');if(!s)return;drag={i:+s.dataset.i,el:s,x0:e.clientX,y0:e.clientY,moved:false};s.setPointerCapture(e.pointerId);e.preventDefault()});
 ov.addEventListener('pointermove',e=>{
  if(!drag)return;
  if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>5)drag.moved=true;
  if(!drag.moved)return;
  const r=ov.querySelector(op.box).getBoundingClientRect();
  const x=Math.max(4,Math.min(96,(e.clientX-r.left)/r.width*100)),y=Math.max(4,Math.min(96,(e.clientY-r.top)/r.height*100));
  ed.stickers[drag.i].x=x;ed.stickers[drag.i].y=y;drag.el.style.left=x+'%';drag.el.style.top=y+'%';
 });
 ov.addEventListener('pointerup',()=>{if(!drag)return;const d=drag;drag=null;if(!d.moved){ed.stickers.splice(d.i,1);draw()}});
 ov.addEventListener('pointercancel',()=>{drag=null});
 ov.querySelector('#bfoto').onchange=ev=>{const f=ev.target.files[0];if(f){cropper(f,s=>op.foto(s,ed,draw));ev.target.value=''}};
}

/* crachá: mesmo editor, mesmos dados de antes */
function badgeEditor(){
 cosEditor({nome:'crachá',pm:'54px',box:'.bd',fotoLabel:'Foto de perfil',spots:SPOTS_B,
  init:()=>{const c0=cr(me);return {cor:c0.cor,fonte:c0.fonte,stickers:c0.stickers.map(s=>({...s}))}},
  preview:ed=>badgeHTML(P(me),ed,false),
  foto:(s,ed,draw)=>{S.fotos[me]=s;save();draw()},
  save:ed=>{S.crachas=S.crachas||{};S.crachas[me]={cor:ed.cor,stickers:ed.stickers,fonte:ed.fonte};save()}});
}

/* ---------- 3) Card de Games ---------- */
const GCD_ST={tl:[9,30],tr:[91,12],bl:[9,90],br:[91,90]};
function gcdCfg(){
 const cd=gmCd();let st=cd.stickers;
 if(!Array.isArray(st))st=(cd.ic||[]).filter(a=>BICONS[a[0]]).map(a=>{const q=GCD_ST[a[1]]||GCD_ST.tr;return {e:'ic:'+a[0],x:q[0],y:q[1]}});
 return {cor:cd.cor||'#7b6be0',fonte:cd.fonte||'sora',stickers:st.map(s=>({...s})),nome:cd.nome||'',foto:cd.foto||''};
}
let _gcdCv=null;
function gcdFs(nome,ft){const cx=(_gcdCv=_gcdCv||document.createElement('canvas')).getContext('2d');let fs=Math.round(34*ft.k);for(;fs>15;fs--){cx.font=`${ft.w} ${fs}px ${ft.f}`;if(cx.measureText(nome).width<=268)break}return fs}
function gcdHTML(c,edit){
 const p=P(me),ft=fonteC(c.fonte);if(ft.id!=='sora')ensureFontes();
 const [r,g,b]=hex2rgb(c.cor),h=bdNum(p),num=1000+h%9000,ph=c.foto||S.fotos[p.id];
 const pos=gmRank().findIndex(x=>x[0].id===me)+1,top=pos===1&&gmPts(me)>0,sg=(gmD().st[me]||{n:0}).n;
 const nome=c.nome||dn(p);
 return `<div class="gcd" style="--bc:${c.cor};--bg:rgba(${r},${g},${b},.42);--bi:${inkOn(c.cor)}"><div class="gi"><i class="g-glow"></i><i class="g-pan"></i><div class="g-hd"><img src="${LOGO}" alt=""><span>GAMES · ESCALAS DA MÍDIA</span></div><div class="g-ph">${top?`<span class="g-cr">${biconSVG('crown','')}</span>`:''}<div class="g-pi">${ph?`<img src="${ph}" alt="">`:`<span style="background:${p.cor}">${esc(p.nome[0])}</span>`}</div></div><i class="g-tag">${top?'1º NO RANKING':'GAMER · NÍVEL '+gmNivel(me)}</i><b class="g-nm" style="font-family:${ft.f};font-weight:${ft.w};font-size:calc(var(--u)*${gcdFs(nome,ft)})">${esc(nome)}</b><em class="g-dv"></em><div class="g-ch"><span><small>PONTOS</small><b>${gmFmt(gmPts(me))}</b></span><span><small>RANKING</small><b>${pos}º</b></span><span><small>SEQUÊNCIA</small><b>${sg} ${sg===1?'dia':'dias'}</b></span></div><div class="g-bc">${barcodeSVG(h)}<small>ID ${num}</small></div>${c.stickers.map((s,i)=>`<span class="stk" data-i="${i}" style="left:${s.x}%;top:${s.y}%" aria-hidden="true">${stkInner(s)}</span>`).join('')}</div>${edit?`<button class="gcedt" data-act="gmed" aria-label="Editar card">${lu('pencil',16)}</button>`:''}</div>`;
}
function cardEditor(){
 cosEditor({nome:'card',pm:'14px',box:'.gcd',fotoLabel:'Foto do card',nameField:true,spots:SPOTS_C,
  fotoExtra:'<div class="row" style="margin-top:8px"><button class="pill" data-nofoto>Usar foto do perfil</button></div>',
  init:()=>gcdCfg(),
  preview:ed=>gcdHTML(ed,false),
  foto:(s,ed,draw)=>{ed.foto=s;draw()},
  save:ed=>{const g=gmD();g.card=g.card||{};const o=g.card[me]||{};delete o.ic;g.card[me]=Object.assign(o,{cor:ed.cor,fonte:ed.fonte,stickers:ed.stickers,nome:String(ed.nome||'').trim().slice(0,28),foto:ed.foto||''});save();toast('Card salvo.')}});
}
/* PNG do card: mesmo desenho da tela (480×320 ×2) */
function gmCardBlob(cb){
 const p=P(me),c=gcdCfg(),cor=c.cor,[r,g,b]=hex2rgb(cor),ft=fonteC(c.fonte),pos=gmRank().findIndex(q=>q[0].id===me)+1,top=pos===1&&gmPts(me)>0,h=bdNum(p),nome=c.nome||dn(p),sg=(gmD().st[me]||{n:0}).n;
 const cv=document.createElement('canvas');cv.width=960;cv.height=640;const x=cv.getContext('2d');x.scale(2,2);
 const ld=s=>new Promise(o=>{const i=new Image();i.onload=()=>o(i);i.onerror=()=>o(null);i.src=s});
 const ic=k=>ld('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="192" height="192">${(BICONS[k]||BICONS.star).s()}</svg>`));
 const rr=(X,Y,W,H,R)=>{x.beginPath();if(x.roundRect)x.roundRect(X,Y,W,H,R);else x.rect(X,Y,W,H)};
 const sp=v=>{if('letterSpacing' in x)x.letterSpacing=v};
 const lt=`rgb(${Math.min(255,Math.round(r*1.4))},${Math.min(255,Math.round(g*1.4))},${Math.min(255,Math.round(b*1.4))})`;
 (async()=>{
  ensureFontes();try{await document.fonts.load('700 20px Sora');await document.fonts.load(`${ft.w} 40px ${ft.f}`)}catch(e){}
  rr(0,0,480,320,22);x.save();x.clip();
  let gr=x.createLinearGradient(0,0,480,320);gr.addColorStop(0,'#272250');gr.addColorStop(1,'#0e0c1c');x.fillStyle=gr;x.fillRect(0,0,480,320);
  gr=x.createRadialGradient(86,128,0,86,128,300);gr.addColorStop(0,`rgba(${r},${g},${b},.42)`);gr.addColorStop(.62,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,480,320);
  x.fillStyle='rgba(255,255,255,.07)';x.fillRect(170,0,310,320);x.fillStyle='rgba(255,255,255,.14)';x.fillRect(170,0,1,320);
  /* cabeçalho */
  const lg=await ld(LOGO);if(lg)x.drawImage(lg,14,12,16,16);
  x.textBaseline='middle';x.textAlign='left';x.fillStyle='rgba(255,255,255,.85)';x.font='400 8.5px Sora, system-ui, sans-serif';sp('1px');x.fillText('GAMES · ESCALAS DA MÍDIA',35,20);sp('0px');
  /* foto */
  x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.arc(85,158,64,0,7);x.fill();
  x.save();x.shadowColor=`rgba(${r},${g},${b},.8)`;x.shadowBlur=30;x.fillStyle=cor;x.beginPath();x.arc(85,158,58,0,7);x.fill();x.restore();
  x.fillStyle='#fff';x.beginPath();x.arc(85,158,53,0,7);x.fill();
  const f=c.foto||S.fotos[me],a=f&&await ld(f);
  x.save();x.beginPath();x.arc(85,158,50,0,7);x.clip();
  if(a){const s=Math.max(100/a.width,100/a.height);x.drawImage(a,85-a.width*s/2,158-a.height*s/2,a.width*s,a.height*s)}
  else{x.fillStyle=p.cor;x.fillRect(35,108,100,100);x.fillStyle='#fff';x.font='800 46px Sora, sans-serif';x.textAlign='center';x.fillText(p.nome[0],85,160);x.textAlign='left'}
  x.restore();
  if(top){const cr2=await ic('crown');if(cr2)x.drawImage(cr2,60,56,50,50)}
  /* etiqueta */
  const tag=top?'1º NO RANKING':'GAMER · NÍVEL '+gmNivel(me);x.font='800 10.5px Sora, system-ui, sans-serif';sp('1px');const tw=x.measureText(tag).width+22;
  x.fillStyle=cor;rr(190,40,tw,21,10.5);x.fill();x.fillStyle=inkOn(cor);x.fillText(tag,201,50.8);sp('0px');
  /* nome */
  const fs=gcdFs(nome,ft);x.fillStyle='#fff';x.font=`${ft.w} ${fs}px ${ft.f}`;x.fillText(nome,190,66+fs*.575,272);
  /* divisor */
  gr=x.createLinearGradient(190,0,390,0);gr.addColorStop(0,cor);gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(190,116,200,2);
  x.fillStyle=cor;x.save();x.translate(193.5,117);x.rotate(Math.PI/4);x.fillRect(-3.5,-3.5,7,7);x.restore();
  /* chips */
  const ch=[['PONTOS',gmFmt(gmPts(me))],['RANKING',pos+'º'],['SEQUÊNCIA',sg+' '+(sg===1?'dia':'dias')]],cw=(272-16)/3;
  ch.forEach((q,i)=>{const X=190+i*(cw+8);x.fillStyle='rgba(255,255,255,.1)';rr(X,138,cw,48,12);x.fill();x.strokeStyle='rgba(255,255,255,.18)';x.lineWidth=1;x.stroke();
   x.fillStyle='rgba(255,255,255,.7)';x.font='700 7.5px Sora, sans-serif';sp('.8px');x.fillText(q[0],X+9,138+8+4.5);sp('0px');
   x.fillStyle=lt;x.font='800 19px Sora, sans-serif';x.fillText(q[1],X+9,138+8+9+11.4,cw-14)});
  /* código de barras */
  const {bars,total}=bdBars(h),k=200/total;x.fillStyle='rgba(255,255,255,.75)';bars.forEach(([bx,bw])=>x.fillRect(190+bx*k,210,Math.max(.6,bw*k),28));
  x.fillStyle='rgba(255,255,255,.7)';x.font='700 9px Sora, sans-serif';sp('1.8px');x.fillText('ID '+(1000+h%9000),190,248.5);sp('0px');
  /* ícones e emojis */
  for(const s of c.stickers){
   const px=s.x/100*480,py=s.y/100*320;
   if(String(s.e).startsWith('ic:')){const im=await ic(String(s.e).slice(3));if(im){x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=4;x.shadowOffsetY=2;x.drawImage(im,px-20,py-20,40,40);x.restore()}}
   else{x.font='30px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.fillStyle='#000';x.fillText(s.e,px,py);x.textAlign='left'}
  }
  x.restore();cv.toBlob(cb,'image/png');
 })().catch(e=>{console.error(e);toast('Não consegui gerar o card.')});
}

/* ---------- 4) Logotipos oficiais ---------- */
const GMLOGO={pal:'data:image/png;base64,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',cx:'data:image/png;base64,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',tet:'data:image/png;base64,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'};
const GMNOME={pal:'Jogo das Palavras',cx:'Cronix',tet:'Tetris'};
const gmLogo=(g,cls)=>`<img class="${cls}" src="${(gmD().ic||{})[g]||GMLOGO[g]}" alt="Logotipo ${GMNOME[g]}" loading="lazy">`;
const gmIntro2=(t,g,txt,a,cls='')=>`<div class="gmw ${cls}"><div id="gmg"><div class="gmtop"><button class="gmb" data-act="gmback">Voltar</button><b>${t}</b><span></span></div><div class="gmpanel" style="padding:22px 16px">${gmLogo(g,'gmlgi')}<p>${txt}</p><button class="gmb" data-act="${a}">Jogar</button></div></div></div>`;

/* ---------- 5) Ranking de Games (igual ao do Início) ---------- */
let gmRkAll=false;
const gmRankL=()=>PEOPLE.map(p=>({p,pts:gmPts(p.id)})).sort((a,b)=>b.pts-a.pts||a.p.nome.localeCompare(b.p.nome,'pt-BR'));
function gmRkCard(){
 const L=gmRankL(),any=L.some(x=>x.pts>0),cfg=gmCfg();
 const slot=(x,pos)=>x?`<div class="pp p${pos}${x.p.id===me?' me':''}" style="--mc:${MEDAL[pos-1]}">${pos===1&&any?`<span class="crown" role="img" aria-label="Primeiro lugar">${lu('crown',36)}</span>`:''}<span class="rph">${av(x.p,pos===1?78:60)}</span><span class="rnm">${esc(dn(x.p))}</span><span class="rpt">${gmFmt(x.pts)} pts</span><span class="rbs">${pos}º</span></div>`:'<div></div>';
 const rest=L.slice(3,gmRkAll?L.length:5).map((x,i)=>`<div class="rkr${x.p.id===me?' me':''}"><b class="rkn">${i+4}º</b>${av(x.p,36)}<span class="rkname">${esc(dn(x.p))}</span><span class="pill">${gmFmt(x.pts)} pts</span></div>`).join('');
 const how=[['pal',`+${gmFmt(cfg.pn)} PT Normal · +${gmFmt(cfg.ps)} PT Sobrevivência`],['cx',`+${gmFmt(cfg.cok)} PT por acerto · −${gmFmt(cfg.cerr)} por erro`],['tet',`+${gmFmt(cfg.tl)} PT por linha · +${gmFmt(cfg.tpc)} por peça`]];
 return `<section class="rk2"><div class="row sp wr"><h2 style="margin:0">Ranking de Games</h2><span class="mut">ranking geral</span></div>${any?'':'<p class="mut" style="margin:8px 0 0">Ninguém pontuou ainda.</p>'}<div class="pod">${slot(L[1],2)}${slot(L[0],1)}${slot(L[2],3)}</div><div class="rkl">${rest}</div>${L.length>5?`<button class="pill" style="margin:10px 0 0" data-act="gmrkall">${gmRkAll?'Mostrar menos':'Ver ranking completo'}</button>`:''}<h3 style="margin:14px 0 6px">Como ganhar pontos</h3><div class="gmhow">${how.map(([g,t])=>`<div><img src="${(gmD().ic||{})[g]||GMLOGO[g]}" alt=""><span>${GMNOME[g]}</span><b>${t}</b></div>`).join('')}</div>${gmRkAdmin()}<button class="btn" data-act="gmzap">${lu('share',16)}&nbsp;Compartilhar</button></section>`;
}
async function gmRkPNG(){
 const L=gmRankL(),any=L.some(x=>x.pts>0),W=1080,H=1450,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 try{await document.fonts.load('700 48px Sora')}catch(e){}
 const FN='Sora, system-ui, -apple-system, sans-serif';
 const load=u=>u?new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u}):Promise.resolve(null);
 const sh=L.slice(0,5),im=await Promise.all(sh.map(e=>load(S.fotos[e.p.id])));
 const [bgi,l1,l2,l3]=await Promise.all([load(GAMES_BG),load(GMLOGO.pal),load(GMLOGO.cx),load(GMLOGO.tet)]);
 const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0d0b1c');g.addColorStop(1,'#2a1d5e');x.fillStyle=g;x.fillRect(0,0,W,H);
 if(bgi){const oc=document.createElement('canvas');oc.width=W;oc.height=800;const o=oc.getContext('2d');o.imageSmoothingEnabled=false;const s=Math.max(W/bgi.width,800/bgi.height);o.drawImage(bgi,(W-bgi.width*s)/2,0,bgi.width*s,bgi.height*s);o.globalCompositeOperation='destination-in';const mg=o.createLinearGradient(0,0,0,800);mg.addColorStop(0,'rgba(0,0,0,.42)');mg.addColorStop(.5,'rgba(0,0,0,.3)');mg.addColorStop(1,'rgba(0,0,0,0)');o.fillStyle=mg;o.fillRect(0,0,W,800);x.drawImage(oc,0,0)}
 const rg=x.createRadialGradient(W/2,420,40,W/2,420,520);rg.addColorStop(0,'#6d55e055');rg.addColorStop(1,'#6d55e000');x.fillStyle=rg;x.fillRect(0,0,W,H);
 x.textAlign='center';x.textBaseline='middle';
 x.fillStyle='#f0c24b';x.font=`700 70px ${FN}`;if('letterSpacing' in x)x.letterSpacing='6px';x.fillText('RANKING DE GAMES',W/2,110);if('letterSpacing' in x)x.letterSpacing='0px';
 x.fillStyle='#cfcbe3';x.font=`600 32px ${FN}`;x.fillText('Equipe de Mídia · Escala Church',W/2,180);
 x.fillStyle='#8d8a9e';x.font=`400 26px ${FN}`;x.fillText('Palavras · Cronix · Tetris',W/2,225);
 const circ=(cx,cy,R,img,p,col,lw)=>{x.save();x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.clip();
  if(img){const s=Math.max(2*R/img.width,2*R/img.height);x.drawImage(img,cx-img.width*s/2,cy-img.height*s/2,img.width*s,img.height*s)}
  else{x.fillStyle=p.cor;x.fillRect(cx-R,cy-R,2*R,2*R);x.fillStyle='#fff';x.font=`700 ${Math.round(R)}px ${FN}`;x.fillText(p.nome[0],cx,cy+R*.04)}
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
  x.fillStyle=c;x.font=`600 ${s.pos===1?36:32}px ${FN}`;x.fillText(gmFmt(e.pts)+' pts',s.cx,s.cy+s.R+104,290)});
 sh.slice(3).forEach((e,k)=>{const y=1010+k*112;x.fillStyle='#ffffff14';rr(80,y,920,96,30);x.fill();
  x.fillStyle='#8d8a9e';x.font=`700 40px ${FN}`;x.textAlign='center';x.fillText((k+4)+'º',140,y+48);
  circ(232,y+48,36,im[k+3],e.p,'#ffffff30',4);
  x.textAlign='left';x.fillStyle='#fff';x.font=`600 38px ${FN}`;x.fillText(dn(e.p),300,y+48,480);
  x.textAlign='right';x.fillStyle='#f0c24b';x.font=`700 36px ${FN}`;x.fillText(gmFmt(e.pts)+' pts',970,y+48);x.textAlign='center'});
 /* logotipos oficiais dos jogos */
 [l1,l2,l3].forEach((l,i)=>{if(!l)return;const X=375+i*120,Y=1268;x.save();rr(X,Y,90,90,18);x.clip();x.drawImage(l,X,Y,90,90);x.restore()});
 x.textAlign='center';x.fillStyle='#cfcbe3';x.font=`700 28px ${FN}`;x.fillText('ESCALA CHURCH · GAMES',W/2,1410);
 return cv;
}
async function gmImgShare(mk,file,title,text){
 toast('Gerando a imagem…');
 let blob;try{const c=await mk();blob=await new Promise(r=>c.toBlob(r,'image/png'))}catch(e){console.error(e)}
 if(!blob)return toast('Não consegui gerar a imagem.');
 const url=URL.createObjectURL(blob),fl=new File([blob],file,{type:'image/png'});
 const o=document.createElement('div');o.className='ov';
 o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Compartilhar ${esc(title)}"><h2>${esc(title)} em imagem</h2><img class="pic" src="${url}" alt="Prévia" style="max-height:50vh;object-fit:contain"><div class="row wr" style="margin-top:14px"><button class="btn" style="flex:1;min-width:170px;background:#1f9d55" data-w>Enviar no WhatsApp</button><button class="btn2" style="flex:1;min-width:120px" data-b>Baixar PNG</button></div><button class="btn2" style="width:100%;margin-top:8px" data-x>Fechar</button></div>`;
 document.body.appendChild(o);
 const baixar=()=>{const a=document.createElement('a');a.href=url;a.download=file;document.body.appendChild(a);a.click();a.remove()};
 o.querySelector('[data-x]').onclick=()=>{o.remove();setTimeout(()=>URL.revokeObjectURL(url),500)};
 o.querySelector('[data-b]').onclick=baixar;
 o.querySelector('[data-w]').onclick=async()=>{
  try{if(navigator.canShare&&navigator.canShare({files:[fl]})){await navigator.share({files:[fl],title,text});return}}catch(e){if(e&&e.name==='AbortError')return}
  baixar();window.open('https://wa.me/?text='+encodeURIComponent(text+' — a imagem foi baixada, é só anexar aqui.'),'_blank','noopener');toast('Imagem baixada. Anexe no WhatsApp.');
 };
}

/* ---------- 6) Tela de Games ---------- */
function gamesV(){
 const p=PEOPLE.find(x=>x.id===me);
 if(!p)return '<div class="gmw"><h1>Games</h1><p>O perfil Desenvolvedor não participa dos jogos. Use o Painel técnico de Games.</p></div>';
 const cfg=gmCfg();
 if(gmv==='tet')return gmIntro2('Tetris Clássico','tet',`Peça encaixada vale +${gmFmt(cfg.tpc)} PT e cada linha completa +${gmFmt(cfg.tl)} PT. Use os botões na tela ou o teclado: setas movem, Z/X/seta para cima giram e a barra de espaço derruba.`,'tetgo');
 if(gmv==='cx')return gmIntro2('Cronix','cx',`Siga a rota pelo mapa: escolha a resposta certa entre duas opções. Acerto vale +${gmFmt(cfg.cok)} PT e abre um novo caminho; erro tira ${gmFmt(cfg.cerr)} PT e entra no contador de erros. O mapa cresce até você desistir.`,'cxgo','cxw');
 if(gmv==='pal')return `<div class="gmw"><div id="gmg"><div class="gmtop"><button class="gmb" data-act="gmback">Voltar</button><b>Jogo das Palavras</b><span></span></div><div class="gmpanel" style="padding:22px 16px">${gmLogo('pal','gmlgi')}<p>Digite o nome do livro mostrado: ${gmFmt(cfg.rd/1000)} s para ler e ${gmFmt(cfg.tp/1000)} s para digitar (+${gmFmt(cfg.pn)} PT).<br>No Modo Sobrevivência digite livro, capítulo e versículo, com qualquer pontuação entre os números (+${gmFmt(cfg.ps)} PT).<br>Os livros não se repetem até passarem todos os 66. O jogo só termina em "Desistir".</p><div class="row" style="gap:10px;justify-content:center;flex-wrap:wrap"><button class="gmb" data-act="gmstart" data-m="n">Modo Normal</button><button class="gmb" data-act="gmstart" data-m="s" style="background:linear-gradient(rgba(255,170,60,.5),rgba(255,120,40,.2))">Modo Sobrevivência</button></div></div></div></div>`;
 const st=gmD().st[me]||{d:'',n:0};
 if(st.d!==gmDk(0)){st.n=st.d===gmDk(1)?st.n+1:1;st.d=gmDk(0);gmD().st[me]=st;setTimeout(save,0)}
 const tile=(g,n,tag,d)=>`<button class="gmtile gmlgt" data-act="gmgo" data-g="${g}"><span class="gmlgw">${gmLogo(g,'gmlg')}</span><b>${n}</b><span class="gmtag">${tag}</span><small>${d}</small><i class="gmbdg ok">Disponível</i></button>`;
 const lock=`<button class="gmtile lk" data-act="gmsoon"><span class="gmti"><svg viewBox="0 0 48 48"><path d="M15 21v-5a9 9 0 0 1 18 0v5" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="9" y="21" width="30" height="21" rx="5" fill="#ffd54a" stroke="${BI_O}" stroke-width="2.5"/><circle cx="24" cy="31" r="3" fill="${BI_O}"/></svg></span><b>Novo jogo</b><small>Mais um desafio chegando.</small><i class="gmbdg">Em breve</i></button>`;
 return `<div class="gmw"><div class="gmhd"><div><small>BEM-VINDO(A) AOS GAMES</small><h1 class="row" style="gap:10px;align-items:center">${gmD().logo?`<img src="${gmD().logo}" alt="" style="height:36px">`:''}Olá, ${esc(p.apelido||p.nome)}</h1></div><div class="gmhr"><div class="gmsc"><small>SEUS PONTOS</small><b>${gmFmt(gmPts(me))}</b></div><button class="gmb gmmt" data-act="gmmute">Som: ${gmMute?'off':'on'}</button></div></div>
${gcdHTML(gcdCfg(),true)}
<div class="gmac"><button class="gmb" data-act="gmpng">Baixar card (PNG)</button><button class="gmb" data-act="gmzapc">Compartilhar card</button></div>
<h2 style="margin:8px 0 10px">Escolha um jogo</h2><div class="gmgrid">${tile('pal','Jogo das Palavras',`+${gmFmt(cfg.pn)} / +${gmFmt(cfg.ps)} PT`,'Digite os livros da Bíblia contra o relógio.')}${tile('cx','Cronix',`+${gmFmt(cfg.cok)} PT`,'Trace a rota certa no mapa bíblico.')}${tile('tet','Tetris Clássico',`+${gmFmt(cfg.tl)} PT/linha`,'O clássico de encaixar peças.')}${lock}${lock}${lock}</div>
${gmRkCard()}</div>`;
}

/* ---------- 7) Som que funciona (celular e computador) ---------- */
try{gmMute=localStorage.getItem('gm_mute')==='1'}catch(e){}
let gmSil=null;
function gmAudio(){
 try{
  if(!gmCtx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;gmCtx=new AC()}
  if(gmCtx.state!=='running'&&gmCtx.resume)gmCtx.resume().catch(()=>{});
  return gmCtx;
 }catch(e){return null}
}
function gmUnlock(forte){
 const c=gmAudio();if(!c)return;
 try{const b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.start(0)}catch(e){}
 if(forte){
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{if(!gmSil){gmSil=new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');gmSil.loop=true;gmSil.volume=.02}if(!gmMute)gmSil.play().catch(()=>{})}catch(e){}
 }
 if(c.state==='running')GM_UNL.forEach(ev=>removeEventListener(ev,gmUnl0,true));
}
const GM_UNL=['pointerdown','touchstart','touchend','mousedown','click','keydown'],gmUnl0=()=>gmUnlock();
GM_UNL.forEach(ev=>addEventListener(ev,gmUnl0,{capture:true,passive:true}));
function gmSnd(f,d=.12,ty='square',vol=.16,delay=0){
 if(gmMute)return;
 const c=gmAudio();if(!c)return;
 try{
  const t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();
  o.type=ty;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.03);
 }catch(e){}
}
const gmSeq=a=>a.forEach(([f,d,dl,ty,v])=>gmSnd(f,d,ty||'square',v||.14,dl||0));
function gmSfx(n){
 if(n==='ok')gmSeq([[660,.09,0],[990,.18,.09]]);
 else if(n==='err')gmSeq([[160,.28,0,'sawtooth',.2],[110,.32,.13,'sawtooth',.2]]);
 else if(n==='line')gmSeq([[523,.1,0],[659,.1,.09],[784,.1,.18],[1047,.28,.27]]);
 else if(n==='start')gmSeq([[523,.08,0],[659,.08,.08],[784,.16,.16]]);
 else if(n==='over')gmSeq([[392,.18,0,'triangle',.2],[330,.18,.18,'triangle',.2],[262,.18,.36,'triangle',.2],[196,.45,.54,'triangle',.2]]);
}
function gmOk(){gmSfx('ok')}
function gmErr(){gmSfx('err')}
Object.assign(act,{
 gmed:()=>cardEditor(),
 gmrkall:()=>{gmRkAll=!gmRkAll;render()},
 gmzap:()=>gmImgShare(gmRkPNG,'ranking-games-escala-church.png','Ranking de Games','🏆 Ranking de Games — Escalas da Mídia'),
 gmmute:()=>{
  gmMute=!gmMute;try{localStorage.setItem('gm_mute',gmMute?'1':'0')}catch(e){}
  if(gmSil){if(gmMute)gmSil.pause();else gmSil.play().catch(()=>{})}
  document.querySelectorAll('#gmm,.gmmt').forEach(e=>e.textContent='Som: '+(gmMute?'off':'on'));
  if(!gmMute){gmUnlock(true);gmSfx('ok')}
 }
});
['gmstart','tetgo','cxgo'].forEach(k=>{const f=act[k];if(!f)return;act[k]=function(){gmUnlock(true);gmSfx('start');return f.apply(this,arguments)}});
(()=>{const f=act.gmquit;if(!f)return;act.gmquit=function(){if(G)gmSfx('over');return f.apply(this,arguments)}})();

/* ===== v41: palavras automático · Tetris rápido · ranking · atribuir XP · minha equipe ===== */

/* --- Jogo das Palavras: acertou, já vai --- */
function gmAuto(){
 if(!G||G.ph!=='type')return;
 const v=document.getElementById('gmin').value,b=gmN(GMB[G.i]);let ok=false;
 if(G.m==='n')ok=gmN(v)===b;
 else{const m=gmN(v).match(/^(.+?)\s*(\d+)\s*[^\p{L}\d\s]\s*(\d+)$/u);ok=!!m&&m[1]===b&&+m[2]===G.c&&+m[3]===G.v}
 if(ok)gmRes(true);
}

/* --- Tetris: velocidade e controles --- */
const tetSpd=()=>Math.max(110,380-((G&&G.ln)||0)*14);
function tetStart(){
 clearInterval(gmTm);G.sp=tetSpd();
 gmTm=setInterval(()=>{if(!document.getElementById('gmc')||!G||G.g!=='t'){clearInterval(gmTm);return}tetMv(0,1);tetDraw()},G.sp);
}
function tetBind(){
 const pad=document.getElementById('tpad');if(!pad)return;
 const hold=new Map();
 const stop=id=>{const h=hold.get(id);if(h){clearTimeout(h.d);clearInterval(h.r);hold.delete(id)}};
 pad.addEventListener('pointerdown',e=>{
  const b=e.target.closest('[data-tk]');if(!b)return;e.preventDefault();
  try{b.setPointerCapture(e.pointerId)}catch(x){}
  const k=b.dataset.tk;act.tk({k});
  if(k==='l'||k==='r'||k==='d'){const h={};h.d=setTimeout(()=>{h.r=setInterval(()=>{if(!document.getElementById('tpad')){stop(e.pointerId);return}act.tk({k})},k==='d'?35:50)},150);hold.set(e.pointerId,h)}
 });
 ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>pad.addEventListener(ev,e=>stop(e.pointerId)));
 ['contextmenu','selectstart','dragstart'].forEach(ev=>pad.addEventListener(ev,e=>e.preventDefault()));
}

/* --- Ranking do Início: zerar de verdade e atualizar --- */
function rkAcoes(){
 const sh=`<button class="btn" data-act="rkshare">${lu('share',16)}&nbsp;Compartilhar</button>`;
 if(!lider())return sh;
 return `<div class="rkadm"><button class="btn2" data-act="rkzero">${lu('trash',16)}&nbsp;Zerar ranking</button><button class="btn2" data-act="rkrecalc">${lu('refresh',16)}&nbsp;Atualizar ranking</button></div><div style="height:8px"></div>${sh}`;
}
function gmRkAdmin(){
 if(!lider())return '';
 return `<div class="rkadm"><button class="btn2" data-act="gmzero">${lu('trash',16)}&nbsp;Zerar ranking</button><button class="btn2" data-act="gmrecalc">${lu('refresh',16)}&nbsp;Atualizar ranking</button></div><div style="height:8px"></div>`;
}
const _lidos=id=>S.avisos.filter(a=>(a.lido||[]).includes(id)).length;
function rkZeroDo(){
 const g=gmG();g.zb={av:{},an:{}};g.xp={};g.xpL={};g.xpM={};g.xpLog=[];
 PEOPLE.forEach(p=>{g.zb.av[p.id]=_lidos(p.id);if(g.aniv&&g.aniv[p.id])g.zb.an[p.id]=1;g.xpL[p.id]=0});
 S.rkZero={t:Date.now(),d:hoje()};
}
/* Refaz as somas: escalas, pedidos e desafios vêm sempre do histórico; o XP guardado
   (avisos, sugestões, aniversário, atribuições) é recalculado do zero e o de login é mantido. */
function rkRecalc(){
 const g=gmG(),c=CFG(),z=rkZ(),zb=g.zb||{av:{},an:{}};
 g.xp=g.xp||{};g.xpL=g.xpL||{};g.xpM=g.xpM||{};let n=0;
 PEOPLE.forEach(p=>{
  const id=p.id,
   av=Math.max(0,_lidos(id)-(zb.av[id]||0))*c.aviso,
   sg=S.sugestoes.filter(x=>x.who===id&&(x.t||0)>=z.t).length*c.sug,
   an=(g.aniv&&g.aniv[id]&&!zb.an[id])?c.aniv:0,
   man=g.xpM[id]||0;
  if(typeof g.xpL[id]!=='number')g.xpL[id]=Math.max(0,(g.xp[id]||0)-av-sg-an-man);
  const novo=g.xpL[id]+av+sg+an+man;
  if(novo!==(g.xp[id]||0))n++;
  g.xp[id]=novo;
 });
 return n;
}
async function _sincroniza(){try{if(online){await flush();await pull()}}catch(e){}}
function xpFormasN(){const c=CFG();return [['Login diário',c.login],['7 dias consecutivos de login',c.b7],['15 dias consecutivos de login',c.b15],['30 dias consecutivos de login',c.b30],['Completar escala completa',c.escala],['Completar desafio',c.desafio],['Visualizar aviso',c.aviso],['Enviar sugestão de melhoria',c.sug],['Fazer aniversário',c.aniv],['Pedido finalizado',PT.pedido]]}
const atribCard=()=>lider()?`<section class="card"><h2 style="margin:0 0 6px">Atribuir pontuação</h2><p class="mut" style="margin:0 0 10px">Dê XP por algo que a pessoa fez fora do app.</p><button class="btn" data-act="atrib">${lu('plus-circle',16)}&nbsp;Atribuir pontuação</button></section>`:'';
Object.assign(act,{
 rkzero:()=>{if(!lider())return;dlg('Zerar ranking?',[],()=>{rkZeroDo();save();render();toast('Ranking zerado.')},'Todos voltam para 0 ponto (escalas, pedidos, desafios e XP). Isso não pode ser desfeito.')},
 rkrecalc:async()=>{if(!lider())return;await _sincroniza();const n=rkRecalc();save();render();toast(n?`Ranking atualizado: ${n} pessoa${n>1?'s':''} corrigida${n>1?'s':''}.`:'Ranking atualizado. Tudo certo!')},
 gmzero:()=>{if(!lider())return;dlg('Zerar ranking de Games?',[],()=>{const g=gmD();g.pts={};g.zero={t:Date.now(),d:hoje()};save();render();toast('Ranking de Games zerado.')},'Todos voltam para 0 ponto nos jogos. Isso não pode ser desfeito.')},
 gmrecalc:async()=>{if(!lider())return;await _sincroniza();const g=gmD();g.pts=g.pts||{};let n=0;PEOPLE.forEach(p=>{const v=g.pts[p.id];if(v===undefined)return;const r=Math.max(0,Math.round((+v||0)*100)/100);if(v!==r){g.pts[p.id]=r;n++}});save();render();toast(n?`Ranking de Games atualizado: ${n} ajuste${n>1?'s':''}.`:'Ranking de Games atualizado.')},
 atrib:()=>{
  if(!lider())return;const f=xpFormasN();
  const o=document.createElement('div');o.className='ov';
  o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Atribuir pontuação"><h2>Atribuir pontuação</h2><label for="at-p">Pessoa</label><select id="at-p">${PEOPLE.map(p=>`<option value="${esc(p.id)}">${esc(dn(p))}</option>`).join('')}</select><label for="at-f">Atividade</label><select id="at-f">${f.map((x,i)=>`<option value="${i}">${esc(x[0])} · ${x[1]} XP</option>`).join('')}</select><div class="row" style="margin-top:14px"><button class="btn2" style="flex:1" data-x>Cancelar</button><button class="btn" style="flex:1" data-ok>Atribuir</button></div></div>`;
  document.body.appendChild(o);
  o.querySelector('[data-x]').onclick=()=>o.remove();
  o.querySelector('[data-ok]').onclick=()=>{
   const id=o.querySelector('#at-p').value,it=f[+o.querySelector('#at-f').value],p=P(id);if(!p||!it)return;
   const g=gmG(),n=it[1];g.xp=g.xp||{};g.xpM=g.xpM||{};
   g.xp[id]=(g.xp[id]||0)+n;g.xpM[id]=(g.xpM[id]||0)+n;
   g.xpLog=(g.xpLog||[]).concat([{id,por:me,k:it[0],n,t:Date.now()}]).slice(-300);
   save();o.remove();render();toast(`${dn(p)} recebeu +${n} XP (${it[0]}).`);
  };
 }
});

/* --- Minha equipe: crachás e cards de todo mundo, sempre atualizados --- */
let meqT='cr';
function gcdDe(id){const m0=me;me=id;try{return gcdHTML(gcdCfg(),false)}finally{me=m0}}
function minhaEquipe(){
 const L=PEOPLE.slice(),cr0=meqT==='cr';
 const tabs=`<div class="meq-tabs"><button class="pill${cr0?' chip on':''}" data-act="meqtab" data-t="cr" aria-pressed="${cr0}">Crachás</button><button class="pill${cr0?'':' chip on'}" data-act="meqtab" data-t="cd" aria-pressed="${!cr0}">Cards</button></div>`;
 const itens=cr0?L.map(p=>`<div class="meq-i">${badgeHTML(p,cr(p.id),false)}</div>`):L.map(p=>`<div class="meq-i">${gcdDe(p.id)}</div>`);
 return `<h1>Minha equipe</h1><p class="mut" style="margin:0 0 8px">${L.length} integrante${L.length===1?'':'s'} do departamento</p>${tabs}<div class="meq${cr0?'':' c'}">${itens.join('')}</div>`;
}
act.meqtab=d=>{meqT=d.t==='cd'?'cd':'cr';render()};

Object.assign(act,{
 glogin:()=>sbGoogleLogin(),
 gsair:()=>{sbGoogleLogout();render()},
 ics:d=>{const e=S.escalas.find(x=>x.id==d.e);if(e)downloadICS(e)},
 sclr:d=>{if(d.id==='q-esc')qEsc='';else if(d.id==='q-av')qAv='';else if(d.id==='q-chat')qChat='';renderKeepSearch(d.id)}
});
function abrirTrocaSenhaObrigatoria(id){
 const p=P(id);
 if(!p)return;
 document.querySelectorAll('.ov[data-force-pw]').forEach(el=>el.remove());
 const o=document.createElement('div');
 o.className='ov';
 o.dataset.forcePw='1';
 o.innerHTML=`<div class="dl" role="dialog" aria-modal="true" aria-label="Criar nova senha">
  <div style="text-align:center;margin-bottom:10px">${av(p,56)}</div>
  <h2 style="text-align:center">Criar nova senha</h2>
  <p class="mut" style="text-align:center">Olá, <b>${esc(dn(p))}</b>! Por segurança, defina uma nova senha para acessar o seu perfil.</p>
  <label for="npw-1">Nova senha (mínimo 4 caracteres)</label>
  <input id="npw-1" type="password" autocomplete="new-password">
  <label for="npw-2">Confirmar nova senha</label>
  <input id="npw-2" type="password" autocomplete="new-password">
  <div class="err" id="npw-err"></div>
  <div class="row" style="margin-top:12px">
   <button type="button" class="btn2" style="flex:1" data-x>Voltar</button>
   <button type="button" class="btn" style="flex:1" data-ok>Salvar e entrar</button>
  </div>
 </div>`;
 document.body.appendChild(o);
 const i1=o.querySelector('#npw-1'),i2=o.querySelector('#npw-2'),er=o.querySelector('#npw-err');
 if(i1)i1.focus();
 o.querySelector('[data-x]').onclick=()=>{o.remove();pend=null;err='';render()};
 const salvarNova=async()=>{
  const s1=i1.value,s2=i2.value;
  if(s1.length<4){er.textContent='Use pelo menos 4 caracteres.';return}
  if(s1!==s2){er.textContent='As senhas não coincidem.';return}
  S.senhas[id]=await hashPw(s1);
  if(S.forcarTrocaSenha)delete S.forcarTrocaSenha[id];
  if(gAuth&&gAuth.email&&!p.email){p.email=gAuth.email.toLowerCase();toast('Conta Google vinculada a '+dn(p)+'.')}
  save();
  o.remove();
  toast('Nova senha salva com sucesso!');
  entrar(id);
 };
 o.querySelector('[data-ok]').onclick=salvarNova;
 [i1,i2].forEach(inp=>inp.addEventListener('keydown',ev=>{if(ev.key==='Enter')salvarNova()}));
}
const _pickG=act.pick;
act.pick=d=>{
 const p=P(d.id);
 const precisaNovaSenha=(S.forcarTrocaSenha&&S.forcarTrocaSenha[d.id])||(['luan','julia'].includes(d.id)&&!S.senhas[d.id]);
 if(precisaNovaSenha){
  if(p&&p.email&&(!gAuth||gAuth.email.toLowerCase()!==p.email.toLowerCase()))return toast('Este perfil exige Login com Google ('+p.email+').');
  return abrirTrocaSenhaObrigatoria(d.id);
 }
 if(gAuth&&gAuth.email&&p){
  if(p.email&&p.email.toLowerCase()!==gAuth.email.toLowerCase())return toast('Este perfil já está vinculado a outro e-mail Google.');
  if(!p.email){
   if(S.senhas[d.id])return _pickG(d);
   p.email=gAuth.email.toLowerCase();save();toast('Conta Google vinculada a '+dn(p)+'.');
  }
  return entrar(d.id);
 }
 if(p&&p.email&&(!gAuth||gAuth.email.toLowerCase()!==p.email.toLowerCase()))return toast('Este perfil exige Login com Google ('+p.email+').');
 return _pickG(d);
};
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
 const syncModalLock=()=>document.body.classList.toggle('modal-open',!!document.querySelector('.ov'));
 syncModalLock();
 new MutationObserver(muts=>{
  syncModalLock();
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
    document.querySelectorAll('[data-expand-card="carteira"]').forEach((el) => {
      delete el.dataset.expandCard;
    });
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
    if (e.target.closest('.bw') || card.querySelector('.bw')) return;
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
    if (e.touches.length !== 1 || document.querySelector('.ov')) return;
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
    if (!touchState || e.touches.length !== 1 || document.querySelector('.ov')) return;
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

  if (typeof window.render === 'function') {
    const _origRender = window.render;
    window.render = function patchedRender() {
      const res = _origRender.apply(this, arguments);
      try {
        annotateHomeCards();
        applyExpandedCardState(false);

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
      } catch (errRender) {
        console.error('Erro pós-render:', errRender);
      }
      return res;
    };
  }

  if (typeof window.scrollDown === 'function') {
    window.scrollDown = () => window.scrollTo(0, document.body.scrollHeight);
  }
})();
