/* Funções comuns das ferramentas PDF. Tudo roda no navegador; nada é enviado a servidor. */
const VERSION='2.8.1'; // manter igual à constante de ../index.html
const $=id=>document.getElementById(id);

/* Tema claro/escuro: segue o sistema até a pessoa escolher; a escolha fica salva neste navegador */
(function(){let t=null;try{t=localStorage.getItem('zpdf-tema')}catch(e){}
  if(t!=='dark'&&t!=='light')t=matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  document.documentElement.dataset.theme=t})();
function toggleTheme(){const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;try{localStorage.setItem('zpdf-tema',n)}catch(e){}
  const b=document.querySelector('.theme');if(b){b.title=n==='dark'?'Usar tema claro':'Usar tema escuro';b.setAttribute('aria-label',b.title)}}

const ICONS={
  upload:'<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2e9a6b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 17v-5m0 0-2 2m2-2 2 2"/></svg>',
  up:'<svg viewBox="0 0 24 24"><path d="m6 15 6-6 6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
  left:'<svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6"/></svg>',
  right:'<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  rotl:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',
  rotr:'<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/></svg>',
  undo:'<svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>'
};

const fit=()=>{const u=Math.max(1,Math.min(3,Math.min(innerWidth/1536,innerHeight/864)));const c=document.querySelector('.card');if(c)c.style.zoom=u.toFixed(3)};

const SUPORTE_URL='https://glpi.sejusp.acre.dev.br/glpi/index.php?noAUTO=1'; // endereço do GLPI (abrir chamado)
const IN_TOOLS=/\/ferramentas\//.test(location.pathname);
const ROOT=IN_TOOLS?'../':'';
const SITE='Ant4res PDF Convert';

/* Monta a moldura padrão (cabeçalho do setor, título, rodapé) em volta de #content */
function shell(o){
  const c=$('content');
  const card=document.createElement('div');card.className='card'+(o.wide?' wide':'');
  const sup=SUPORTE_URL&&!SUPORTE_URL.startsWith('__')?'<a class="sup" href="'+SUPORTE_URL+'" target="_blank" rel="noopener" title="Abrir chamado no GLPI"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.500" y="13" width="4" height="6" rx="1.500"/><rect x="17.500" y="13" width="4" height="6" rx="1.500"/><path d="M20 19c0 1.500-2 2.500-5 2.500"/></svg>Suporte</a>':'';
  card.innerHTML=
   '<header class="org"><div class="rows"><div class="row"><span class="full">Diretoria de Modernização, Tecnologia da Informação e Comunicação</span><span class="sig">DIRMTIC</span></div>'+
   '<div class="row"><span class="full">Divisão de Infraestrutura de TI</span><span class="sig">DIVINF</span></div></div><div class="orgbtns"><button type="button" class="inst" hidden onclick="instalarApp()" title="Instalar o Ant4res PDF Convert como aplicativo">Instalar</button><button type="button" class="theme" onclick="toggleTheme()"><svg class="moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4"/></svg></button>'+sup+'</div></header>'+
   '<div class="body">'+(o.back===false?'':'<a class="back" href="'+(ROOT||'./')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6"/></svg>Todas as ferramentas</a>')+
   '<div class="hero"><div class="logo"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+o.icon+'</svg></div>'+
   '<div><h1></h1><p class="sub"></p></div></div><div class="slot"></div>'+
   '<div class="priv"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1b5a3f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>'+
   '<span><b>Documentos protegidos.</b> Tudo acontece no seu navegador. Nenhum arquivo é enviado a servidor.</span></div></div>'+
   '<footer class="foot"><span>'+SITE+' · DIRMTIC · DIVINF · por <a href="https://github.com/k3v1nn-ux" target="_blank" rel="noopener" style="color:inherit">k3v1nn-ux</a></span><a class="ver" href="'+(ROOT||'./')+'novidades.html" title="Ver as novidades">v'+VERSION+'</a></footer>';
  card.querySelector('h1').textContent=o.titulo;
  card.querySelector('.sub').textContent=o.sub;
  card.querySelector('.slot').appendChild(c);
  document.body.prepend(card);
  document.title=o.back===false?SITE:o.titulo+' · '+SITE;
  toggleTheme();toggleTheme(); // só atualiza o rótulo do botão
  fit();addEventListener('resize',fit);
}

/* Área de arrastar/escolher arquivos */
function dropzone(el,o){
  el.classList.add('drop');el.setAttribute('role','button');el.tabIndex=0;
  el.setAttribute('aria-label',o.label);
  el.innerHTML=ICONS.upload+'<b></b><span></span>';
  el.querySelector('b').textContent=o.label;el.querySelector('span').textContent=o.hint||'ou clique para escolher';
  const inp=document.createElement('input');inp.type='file';inp.hidden=true;inp.accept=o.accept;inp.multiple=!!o.multiple;el.after(inp);
  const take=list=>{let fs=[...list].filter(o.filter);if(!o.multiple)fs=fs.slice(0,1);
    if(!fs.length){status(o.erro||'Arquivo não aceito aqui.',true);return}
    o.onFiles(fs)};
  el.onclick=()=>inp.click();
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();inp.click()}};
  el.ondragover=e=>{e.preventDefault();el.classList.add('over')};
  el.ondragleave=()=>el.classList.remove('over');
  el.ondrop=e=>{e.preventDefault();el.classList.remove('over');take(e.dataTransfer.files)};
  inp.onchange=()=>{take(inp.files);inp.value=''};
}

const isPdf=f=>/\.pdf$/i.test(f.name)||f.type==='application/pdf';
const isImg=f=>/\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name)||/^image\/(jpeg|png|webp|gif|bmp|avif)$/.test(f.type);
const baseName=n=>n.replace(/\.[^.]+$/,'');
const pad=(n,t)=>String(n).padStart(String(t).length<3?3:String(t).length,'0');
function fmtSize(b){return b<1024?b+' B':b<1048576?(b/1024).toFixed(0)+' KB':(b/1048576).toFixed(1)+' MB'}
const tick=()=>new Promise(r=>setTimeout(r,0));

function status(msg,err){const s=$('status');if(!s)return;s.textContent=msg;s.classList.toggle('err',!!err)}
function progress(p){const b=$('bar');if(!b)return;b.style.display=p==null?'none':'block';$('bi').style.width=(p||0)+'%'}

function download(blob,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
}

/* Bibliotecas locais, carregadas sob demanda (cache controlado pela versão) */
const _loaded={};
function loadScript(src){return _loaded[src]||(_loaded[src]=new Promise((ok,no)=>{
  const s=document.createElement('script');s.src=src+'?v='+VERSION;s.onload=ok;s.onerror=()=>no(new Error('Falha ao carregar '+src));document.head.appendChild(s)}))}
async function needPdfJs(){
  if(!window.pdfjsLib){await loadScript('../vendor/pdf.min.js')}
  pdfjsLib.GlobalWorkerOptions.workerSrc='../vendor/pdf.worker.min.js?v='+VERSION;
}
const needPdfLib=()=>window.PDFLib?Promise.resolve():loadScript('vendor/pdf-lib.min.js');
const needZip=()=>window.JSZip?Promise.resolve():loadScript('vendor/jszip.min.js');

/* Abre um PDF com pdf.js (pede senha se necessário). isEvalSupported:false = mitigação da CVE-2024-4367 */
async function openPdf(buf){
  await needPdfJs();
  const task=pdfjsLib.getDocument({data:new Uint8Array(buf.slice(0)),isEvalSupported:false});
  let tries=0;
  task.onPassword=(cb,reason)=>{
    if(tries++>=3){task.destroy();return}
    const pw=prompt((reason===pdfjsLib.PasswordResponses.INCORRECT_PASSWORD?'Senha incorreta. ':'')+'Este documento é protegido por senha. Digite a senha:');
    if(pw==null){task.destroy();return}cb(pw)};
  try{return await task.promise}
  catch(e){
    if(e.name==='PasswordException'||/destroyed/i.test(e.message))throw new Error('o PDF é protegido por senha e não foi aberto.');
    throw new Error('o arquivo não parece ser um PDF válido.');
  }
}

/* Desenha uma página do pdf.js num canvas branco, limitando o total de pixels */
async function pageCanvas(page,scale,maxPx){
  const base=page.getViewport({scale:1});
  maxPx=maxPx||60e6;
  while(base.width*scale*base.height*scale>maxPx&&scale>0.2)scale*=0.9;
  const v=page.getViewport({scale});
  const c=document.createElement('canvas');c.width=Math.ceil(v.width);c.height=Math.ceil(v.height);
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
  await page.render({canvasContext:x,viewport:v}).promise;
  return c;
}
const canvasBlob=(c,type,q)=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('Falha ao gerar a imagem.')),type,q));
function freeCanvas(c){c.width=c.height=0}

/* "1-3,5,8-" -> [1,2,3,5,8,...n] (números de página começando em 1) */
function parseRange(str,n){
  str=(str||'').trim();if(!str)return Array.from({length:n},(_,i)=>i+1);
  const out=new Set();
  for(const part of str.split(',')){
    const p=part.trim();if(!p)continue;
    const m=p.match(/^(\d*)\s*-\s*(\d*)$/);
    let a,b;
    if(m){a=m[1]?+m[1]:1;b=m[2]?+m[2]:n}
    else if(/^\d+$/.test(p)){a=b=+p}
    else throw new Error('Intervalo inválido: "'+p+'". Use algo como 1-3,5.');
    if(a<1||b>n||a>b)throw new Error('Intervalo fora do documento (1 a '+n+'): "'+p+'".');
    for(let i=a;i<=b;i++)out.add(i);
  }
  if(!out.size)throw new Error('Nenhuma página selecionada.');
  return [...out].sort((x,y)=>x-y);
}

function iconBtn(ic,title,fn){const b=document.createElement('button');b.type='button';b.className='ib';b.title=title;b.setAttribute('aria-label',title);b.innerHTML=ICONS[ic];b.onclick=fn;return b}

/* Erros do pdf-lib com mensagem clara */
function libError(e){
  if(e&&e.constructor&&e.constructor.name==='EncryptedPDFError'||/encrypted/i.test(e&&e.message||''))return 'este PDF é protegido por senha; remova a proteção antes de usar esta ferramenta.';
  if(/parse|header|trailer|xref|Invalid/i.test(e&&e.message||''))return 'o arquivo não parece ser um PDF válido.';
  return e&&e.message||String(e);
}

/* Desenha texto numa página do pdf-lib usando coordenadas "como a página aparece" (origem no canto inferior esquerdo
   da página já girada). Compensa páginas com /Rotate. angle = inclinação visual em graus. */
function drawVisual(page,vx,vy,text,o){
  const {degrees}=PDFLib,R=page.getRotation().angle%360,{width:W,height:H}=page.getSize();
  let x,y;
  if(R===0){x=vx;y=vy}else if(R===90){x=W-vy;y=vx}else if(R===180){x=W-vx;y=H-vy}else{x=vy;y=H-vx}
  const opt={x,y,size:o.size,font:o.font,color:o.color,rotate:degrees(((o.angle||0)+R)%360)};
  if(o.opacity!=null)opt.opacity=o.opacity;
  page.drawText(text,opt);
}
function visualSize(page){const R=page.getRotation().angle%180,{width:W,height:H}=page.getSize();return R?{w:H,h:W}:{w:W,h:H}}
// fontes padrão do PDF só aceitam caracteres do alfabeto latino (com acentos); avisa em português
function safeWidth(font,text){try{return font.widthOfTextAtSize(text,1)}catch(e){throw new Error('o texto tem caracteres que a fonte do PDF não suporta (use letras, números e acentos comuns).')}}

/* Desenha uma imagem do pdf-lib em coordenadas "como a página aparece" (canto inferior esquerdo da imagem em vx,vy) */
function drawVisualImage(page,img,vx,vy,w,h,o){
  const {degrees}=PDFLib,R=page.getRotation().angle%360,{width:W,height:H}=page.getSize();
  let x,y;
  if(R===0){x=vx;y=vy}else if(R===90){x=W-vy;y=vx}else if(R===180){x=W-vx;y=H-vy}else{x=vy;y=H-vx}
  page.drawImage(img,{x,y,width:w,height:h,rotate:degrees(((o.angle||0)+R)%360),opacity:o.opacity});
}

/* ===== Pré-visualização =====
   host: elemento vazio. o.count() = nº de itens; o.draw(i,box,msg,stale) desenha o item i (0-based).
   O mesmo código que gera o arquivo final deve gerar a prévia (o que se vê é o que se baixa). */
function previewPanel(host,o){
  host.classList.add('pv');
  host.innerHTML='<div class="pvh"><b>Pré-visualização</b><span class="pvn"></span><span class="pvnav"></span></div><div class="pvbox"></div><div class="pvmsg"></div>';
  const box=host.querySelector('.pvbox'),msg=host.querySelector('.pvmsg'),nav=host.querySelector('.pvnav'),lab=host.querySelector('.pvn');
  let i=0,tok=0,timer=null;
  const prev=iconBtn('left','Página anterior',()=>go(i-1)),next=iconBtn('right','Próxima página',()=>go(i+1));
  nav.append(prev,next);
  async function run(){
    const n=o.count();if(!n){host.hidden=true;return}
    host.hidden=false;i=Math.max(0,Math.min(n-1,i));lab.textContent=(o.noun||'Página')+' '+(i+1)+' de '+n;prev.disabled=i===0;next.disabled=i===n-1;
    const my=++tok,stale=()=>my!==tok;box.classList.add('busy');
    const m={set textContent(v){if(!stale())msg.textContent=v}}; // ignora mensagens de desenhos já superados
    try{msg.textContent='';await o.draw(i,box,m,stale)}
    catch(e){if(!stale()){box.textContent='';msg.textContent='Não foi possível gerar a pré-visualização: '+libError(e)}}
    if(!stale())box.classList.remove('busy');
  }
  function go(k){i=k;run()}
  return {refresh(){clearTimeout(timer);timer=setTimeout(run,220)},now:run,go,get index(){return i},set index(v){i=v}};
}
function showCanvas(box,c,stale){if(stale&&stale()){freeCanvas(c);return}box.textContent='';box.appendChild(c)}
function showText(box,t,stale){if(stale&&stale()){return}box.textContent='';const p=document.createElement('pre');p.textContent=t;box.appendChild(p)}
/* Renderiza a 1ª página de um PDF (bytes) na caixa de pré-visualização */
async function showPdfBytes(box,bytes,stale,maxW){
  const d=await openPdf(bytes.buffer?bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength):bytes);
  try{const p=await d.getPage(1);const w=p.getViewport({scale:1}).width;
    const c=await pageCanvas(p,Math.min(3,(maxW||560)*Math.max(1,devicePixelRatio||1)/w),30e6);p.cleanup();
    c.style.width=Math.min(maxW||560,Math.round(c.width/Math.max(1,devicePixelRatio||1)))+'px';showCanvas(box,c,stale)}
  finally{d.destroy()}
}
/* Controle deslizante com porcentagem ao lado */
function bindRange(id,fmt,onchange){const r=$(id),out=$(id+'-v');const f=()=>{out.textContent=fmt(+r.value)};r.addEventListener('input',()=>{f();onchange&&onchange()});f()}


/* ===== qpdf (WebAssembly, local): proteger e remover senha sem perder texto/imagens ===== */
let _qpdf=null;
async function needQpdf(){
  if(_qpdf)return _qpdf;
  await loadScript('vendor/qpdf/qpdf.js');
  _qpdf=await Module({locateFile:()=>'vendor/qpdf/qpdf.wasm?v='+VERSION,noInitialRun:true,print:()=>{},printErr:()=>{}});
  return _qpdf;
}
/* args usam /in.pdf e /out.pdf; devolve os bytes do resultado */
async function qpdfRun(bytes,args){
  const q=await needQpdf();
  try{q.FS.unlink('/out.pdf')}catch(e){}
  q.FS.writeFile('/in.pdf',bytes);
  const code=q.callMain(args);
  let out=null;try{out=q.FS.readFile('/out.pdf')}catch(e){}
  try{q.FS.unlink('/in.pdf')}catch(e){}try{q.FS.unlink('/out.pdf')}catch(e){}
  if(!out||code===2)throw Object.assign(new Error('qpdf falhou'),{qpdfCode:code});
  return out;
}

/* Converte um ponto "como a página aparece" para as coordenadas internas da página (compensa /Rotate) */
function visToRaw(page,vx,vy){
  const R=page.getRotation().angle%360,{width:W,height:H}=page.getSize();
  if(R===0)return [vx,vy];if(R===90)return [W-vy,vx];if(R===180)return [W-vx,H-vy];return [vy,H-vx];
}

/* ===== Fila de arquivos (vários PDFs de uma vez) =====
   host: <ul>. o.onSelect(item) abre o item para pré-visualizar; o.onEmpty() quando a fila esvazia; o.onChange() quando muda o tamanho da fila.
   Cada item: {file,name,size,st,msg}  (st: ''|'proc'|'ok'|'err') */
function makeQueue(host,o){
  host.classList.add('list','queue');const items=[];let active=-1;
  function render(){
    host.textContent='';host.hidden=items.length<2;
    items.forEach((it,i)=>{
      const li=document.createElement('li');if(i===active)li.style.borderColor='var(--g3)';
      const nm=document.createElement('div');nm.className='nm'+(it.st==='err'?' bad':'');nm.textContent=it.name;
      const sm=document.createElement('small');sm.textContent=fmtSize(it.size)+(it.msg?' · '+it.msg:'');nm.appendChild(sm);li.appendChild(nm);
      li.appendChild(iconBtn('right','Pré-visualizar este arquivo',()=>select(i)));
      li.appendChild(iconBtn('x','Tirar da fila',()=>remove(i)));host.appendChild(li)});
  }
  function select(i){active=i;render();o.onSelect&&o.onSelect(items[i],i)}
  function add(files){
    files.forEach(f=>{if(!items.some(x=>x.name===f.name&&x.size===f.size))items.push({file:f,name:f.name,size:f.size,st:'',msg:''})});
    o.onChange&&o.onChange(items.length);if(active<0&&items.length)select(0);else render();
  }
  function remove(i){items.splice(i,1);o.onChange&&o.onChange(items.length);
    if(!items.length){active=-1;render();o.onEmpty&&o.onEmpty();return}
    if(i===active)select(Math.min(i,items.length-1));else{if(i<active)active--;render()}}
  function mark(i,msg,st){items[i].msg=msg;items[i].st=st||'';render()}
  function clear(){items.length=0;active=-1;render()}
  render();
  return {items,add,select,remove,mark,clear,get active(){return active}};
}


/* ===== Aplicativo instalável (PWA) =====
   O service worker (sw.js, na raiz do site) guarda os arquivos do próprio site neste computador para funcionar sem internet.
   Nada é enviado a servidor. */
(function(){
  const base=IN_TOOLS?'../':'',h=document.head,mk=(t,a)=>{const e=document.createElement(t);for(const k in a)e.setAttribute(k,a[k]);h.appendChild(e)};
  if(!document.querySelector('link[rel=manifest]')){
    mk('link',{rel:'manifest',href:base+'manifest.webmanifest'});
    mk('link',{rel:'icon',type:'image/png',href:base+'icons/favicon-32.png'});
    mk('link',{rel:'apple-touch-icon',href:base+'icons/apple-touch-icon.png'});
    mk('meta',{name:'theme-color',content:'#0f3d2b'});
  }
})();
let _instEvt=null;
const _standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function _showInst(){const b=document.querySelector('.inst');if(b)b.hidden=!_instEvt||_standalone()}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();_instEvt=e;_showInst()});
addEventListener('appinstalled',()=>{_instEvt=null;_showInst()});
async function instalarApp(){if(!_instEvt)return;_instEvt.prompt();try{await _instEvt.userChoice}catch(e){}_instEvt=null;_showInst()}
addEventListener('DOMContentLoaded',_showInst);

function _avisoAtualizacao(reg){
  if(document.getElementById('upd'))return;
  const d=document.createElement('div');d.id='upd';d.setAttribute('role','status');
  d.innerHTML='<span>Há uma versão nova do Ant4res PDF Convert.</span><button type="button" class="go">Atualizar agora</button><button type="button" class="alt">Depois</button>';
  d.querySelector('.go').onclick=()=>{d.querySelector('.go').disabled=true;if(reg.waiting)reg.waiting.postMessage({type:'SKIP'});else location.reload()};
  d.querySelector('.alt').onclick=()=>d.remove();
  document.body.appendChild(d);
}
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){
  const had=!!navigator.serviceWorker.controller;let reloading=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||reloading)return;reloading=true;location.reload()});
  addEventListener('load',()=>{
    navigator.serviceWorker.register(ROOT+'sw.js').then(reg=>{
      const ask=()=>{if(reg.waiting&&navigator.serviceWorker.controller)_avisoAtualizacao(reg)};
      ask();
      reg.addEventListener('updatefound',()=>{const nw=reg.installing;if(nw)nw.addEventListener('statechange',()=>{if(nw.state==='installed')ask()})});
      reg.update().catch(()=>{});
    }).catch(()=>{});
  });
}

/* ===== Base de apoio (LAI, graus de sigilo e LGPD) — janela com trechos de referência ===== */
const BASE_APOIO=[
 {t:'LAI — Lei 12.527/2011 (Acesso à Informação)',u:'https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm',i:[
  ['Art. 7º, § 2º','“Quando não for autorizado acesso integral à informação por ser ela parcialmente sigilosa, é assegurado o acesso à parte não sigilosa por meio de certidão, extrato ou cópia com ocultação da parte sob sigilo.”'],
  ['Art. 25, caput','“É dever do Estado controlar o acesso e a divulgação de informações sigilosas produzidas por seus órgãos e entidades, assegurando a sua proteção.”'],
  ['Art. 31, caput','“O tratamento das informações pessoais deve ser feito de forma transparente e com respeito à intimidade, vida privada, honra e imagem das pessoas, bem como às liberdades e garantias individuais.”'],
  ['Art. 31, § 1º, I','As informações pessoais “terão seu acesso restrito, independentemente de classificação de sigilo e pelo prazo máximo de 100 (cem) anos a contar da sua data de produção, a agentes públicos legalmente autorizados e à pessoa a que elas se referirem;”']]},
 {t:'Graus de sigilo: o que cada um exige (resumo do kit, conferido com os decretos)',u:null,i:[
  ['Todos os graus','Termo de Classificação de Informação (TCI) anexo, com o CIDIC, o assunto (apto ao rol anual, LAI art. 30), o fundamento legal (inciso do art. 23 da LAI), a justificativa, o prazo ou evento final e a autoridade competente. Marcação do grau de sigilo nos cabeçalhos e rodapés das páginas com informação classificada e nas capas (Decreto 7.845/2012, art. 23); páginas numeradas em sequência, cada uma indicando o total de páginas (art. 23, § 1º; a ferramenta usa a forma “Página X de Y”); envio em envelope duplo, sem indicar grau nem teor no externo (art. 26).'],
  ['RESERVADO (CIDIC: R)','Prazo máximo de 5 anos (ou evento dentro do prazo). Autoridades: as competentes para Ultrassecreto e Secreto, e titulares de cargos de direção, chefia ou assessoramento equivalentes.'],
  ['SECRETO (CIDIC: S)','Prazo máximo de 15 anos, sem prorrogação. Tudo do Reservado, mais o termo SECRETO. O Documento Controlado (DC) é opcional (Decreto 7.845/2012, art. 21). Acesso só de quem tem necessidade de conhecer e credencial de segurança (art. 18). Autoridades: as competentes para Ultrassecreto e titulares de autarquias, fundações, empresas públicas e sociedades de economia mista estaduais.'],
  ['ULTRASSECRETO (CIDIC: U)','Prazo máximo de 25 anos, prorrogável uma vez por igual período pela CMRI. Tudo do Reservado, mais o termo ULTRASSECRETO; é Documento Controlado desde a classificação (Decreto 7.845/2012, art. 22), com marca diagonal “Documento Controlado (DC)” e número de controle na capa e em todas as páginas (art. 24); proibido o envio pelos Correios (só entrega pessoal ou canal criptografado homologado). Autoridades no Acre: Governador, Vice-Governador, Secretários de Estado e autoridades com prerrogativas equivalentes.'],
  ['Desclassificação e reavaliação','Passado o prazo do TCI ou consumado o evento, a informação torna-se pública (LAI, art. 24, § 4º). A autoridade classificadora ou superior pode reavaliar de ofício ou por pedido (LAI, art. 29) e deve anotar no documento e no TCI qualquer redução de grau ou prazo.'],
  ['Dados pessoais não recebem TCI','CPF, dados de saúde, bancários etc. têm proteção própria por até 100 anos (LAI, art. 31) e devem ser tarjados para liberar o restante do documento.'],
  ['Fontes do resumo','Lei 12.527/2011 (arts. 23 a 31); Decretos 7.724/2012 (art. 31) e 7.845/2012 (arts. 18 a 28 e 50 a 53, este último sobre o CIDIC); Decreto AC 7.977/2014 (art. 28); Portaria CGE/AC 111/2025. É resumo do guia operacional, não transcrição: confira os textos oficiais.']]},
 {t:'LGPD — Lei 13.709/2018',u:'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',i:[
  ['Art. 5º, I','Dado pessoal: “informação relacionada a pessoa natural identificada ou identificável;”'],
  ['Art. 5º, XI','Anonimização: “utilização de meios técnicos razoáveis e disponíveis no momento do tratamento, por meio dos quais um dado perde a possibilidade de associação, direta ou indireta, a um indivíduo;”'],
  ['Art. 6º, III (necessidade)','“limitação do tratamento ao mínimo necessário para a realização de suas finalidades, com abrangência dos dados pertinentes, proporcionais e não excessivos em relação às finalidades do tratamento de dados;”'],
  ['Art. 6º, VII (segurança)','“utilização de medidas técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou difusão;”'],
  ['Art. 12, caput','“Os dados anonimizados não serão considerados dados pessoais para os fins desta Lei, salvo quando o processo de anonimização ao qual foram submetidos for revertido, utilizando exclusivamente meios próprios, ou quando, com esforços razoáveis, puder ser revertido.”'],
  ['Art. 46, caput','“Os agentes de tratamento devem adotar medidas de segurança, técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou qualquer forma de tratamento inadequado ou ilícito.”'],
  ['Art. 4º, III, “a”, e § 1º (segurança pública)','A LGPD não se aplica ao tratamento de dados pessoais “realizado para fins exclusivos de: a) segurança pública;”, que “será regido por legislação específica, que deverá prever medidas proporcionais e estritamente necessárias ao atendimento do interesse público, observados o devido processo legal, os princípios gerais de proteção e os direitos do titular previstos nesta Lei.”']]}
];
function baseApoio(){
  let d=document.getElementById('apoio');
  if(!d){
    d=document.createElement('dialog');d.id='apoio';
    const h=document.createElement('div');h.className='ap-h';const t=document.createElement('b');t.textContent='Base de apoio: LAI, graus de sigilo e LGPD';
    const x=document.createElement('button');x.type='button';x.className='ap-x';x.textContent='Fechar';x.onclick=()=>d.close();h.append(t,x);
    const av=document.createElement('p');av.className='ap-av';av.textContent='Transcrições de referência, para consulta rápida. Não substituem o texto oficial nem o parecer do jurídico/encarregado de dados. Confira sempre no site do Planalto.';
    d.append(h,av);
    BASE_APOIO.forEach((s,k)=>{
      const det=document.createElement('details');if(!k)det.open=true;const sm=document.createElement('summary');sm.textContent=s.t;det.append(sm);
      s.i.forEach(([r,tx])=>{const q=document.createElement('blockquote');q.append(document.createTextNode(tx));const sg=document.createElement('small');sg.textContent=r;q.append(sg);det.append(q)});
      if(s.u){const a=document.createElement('a');a.href=s.u;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Texto oficial no Planalto ↗';a.className='ap-l';det.append(a)}d.append(det);
    });
    d.addEventListener('click',e=>{if(e.target===d)d.close()});
    document.body.append(d);
  }
  d.showModal();
}

/* ===== Layout em duas colunas: opções à esquerda (com rolagem própria) e pré-visualização ao lado ===== */
function layoutLado(){
  const panel=document.getElementById('panel'),pv=document.getElementById('pv');
  if(!panel||!pv||pv.parentElement!==panel||panel.querySelector('.cols'))return;
  const cols=document.createElement('div');cols.className='cols';
  const esq=document.createElement('div');esq.className='esq';
  const dir=document.createElement('div');dir.className='dir';
  Array.from(panel.childNodes).forEach(n=>{if(n!==pv)esq.append(n)});
  dir.append(pv);cols.append(esq,dir);panel.append(cols);panel.classList.add('lado');
  // ao abrir um arquivo, leva a área de trabalho para a tela
  new MutationObserver(()=>{if(!panel.hidden&&matchMedia('(min-width:1000px)').matches)cols.scrollIntoView({behavior:'smooth',block:'start'})}).observe(panel,{attributes:true,attributeFilter:['hidden']});
}
layoutLado();

/* ===== Remove do PDF os objetos que ficaram sem uso =====
   O pdf-lib grava todos os objetos que leu, mesmo os que nada mais usa. Depois de apagar metadados, o conteúdo
   antigo (ex.: bloco XMP com o nome do autor) ficaria escondido no arquivo. Aqui só fica o que é alcançável. */
function removerOrfaos(doc){
  const {PDFRef,PDFDict,PDFArray,PDFStream}=PDFLib,ctx=doc.context,vistos=new Set(),pilha=[];
  const visit=o=>{if(!o)return;if(o instanceof PDFRef){if(vistos.has(o.tag))return;vistos.add(o.tag);pilha.push(ctx.lookup(o))}else pilha.push(o)};
  visit(ctx.trailerInfo.Root);visit(ctx.trailerInfo.Info);visit(ctx.trailerInfo.Encrypt);
  while(pilha.length){const o=pilha.pop();
    if(o instanceof PDFStream)visit(o.dict);
    else if(o instanceof PDFDict)for(const [,v] of o.entries())visit(v);
    else if(o instanceof PDFArray)for(const v of o.asArray())visit(v)}
  let n=0;for(const [ref] of ctx.enumerateIndirectObjects())if(!vistos.has(ref.tag)){ctx.delete(ref);n++}
  return n;
}
