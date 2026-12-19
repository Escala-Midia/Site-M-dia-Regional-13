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
const _goTab=act.go;act.go=function(d){if(d&&(d.t==='games'||d.k==='games'))gmStreakTouch();return _goTab.apply(this,arguments)};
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
const _pickG=act.pick;
act.pick=d=>{
 const p=P(d.id);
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
