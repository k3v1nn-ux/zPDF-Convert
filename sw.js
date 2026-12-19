/* Service worker do Ant4res PDF Convert: deixa o site instalável e funcionando sem internet.
   Nada é enviado a servidor: ele só guarda, neste computador, os arquivos do próprio site.
   >>> A cada versão nova: atualizar VERSION (igual a comum.js e flipbook.html) e conferir as listas abaixo. */
const VERSION='2.7.4';
const CACHE='zpdf-'+VERSION;
const CORE=["./", "index.html", "flipbook.html", "novidades.html", "viewer-template.html", "manifest.webmanifest", "icons/icone-192.png", "icons/icone-512.png", "icons/apple-touch-icon.png", "icons/favicon-32.png", "ferramentas/comum.css", "ferramentas/comum.js", "ferramentas/vendor/pdf-lib.min.js", "ferramentas/vendor/jszip.min.js", "vendor/pdf.min.js", "vendor/pdf.worker.min.js", "vendor/page-flip.browser.js", "ferramentas/assinar.html", "ferramentas/comprimir.html", "ferramentas/cortar.html", "ferramentas/girar.html", "ferramentas/imagem-para-pdf.html", "ferramentas/juntar.html", "ferramentas/marca-dagua.html", "ferramentas/numerar.html", "ferramentas/ocr.html", "ferramentas/organizar.html", "ferramentas/pdf-para-imagem.html", "ferramentas/pdf-para-texto.html", "ferramentas/senha.html", "ferramentas/tarja.html", "ferramentas/sigiloso.html", "ferramentas/metadados.html"];
// arquivos grandes (OCR e senha): baixados junto, mas a instalação não falha se algum não vier
const HEAVY=["ferramentas/vendor/tesseract/tesseract.min.js", "ferramentas/vendor/tesseract/worker.min.js", "ferramentas/vendor/tesseract/tesseract-core-lstm.wasm.js", "ferramentas/vendor/tesseract/tesseract-core-simd-lstm.wasm.js", "ferramentas/vendor/tesseract/lang/por.traineddata.gz", "ferramentas/vendor/qpdf/qpdf.js", "ferramentas/vendor/qpdf/qpdf.wasm"];

self.addEventListener('install',e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.all(HEAVY.map(u=>c.add(u).catch(()=>{})));
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys())if(k.startsWith('zpdf-')&&k!==CACHE)await caches.delete(k);
    await self.clients.claim();
  })());
});
// a página avisa quando a pessoa clica em "Atualizar"
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP')self.skipWaiting()});

// com internet: sempre a versão mais nova do site (e guarda uma cópia); sem internet: usa a cópia guardada
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return; // nunca mexe em pedidos para outros endereços
  e.respondWith((async()=>{
    try{
      const r=await fetch(req);
      if(r&&r.ok&&r.status===200){const c=await caches.open(CACHE);c.put(req,r.clone()).catch(()=>{})}
      return r;
    }catch(err){
      const hit=await caches.match(req,{ignoreSearch:true});
      if(hit)return hit;
      if(req.mode==='navigate'){const home=await caches.match('index.html');if(home)return home}
      throw err;
    }
  })());
});
