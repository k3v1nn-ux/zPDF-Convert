# Conversor PDF → Flipbook

Escolha um PDF e receba um único arquivo `.html` com o flipbook (capa sozinha, páginas em par, miniaturas, zoom, tela cheia, busca, baixar e imprimir). O arquivo gerado abre com dois cliques em qualquer navegador, inclusive sem internet.

## Privacidade
Toda a conversão ocorre no navegador. Nenhum arquivo é enviado a servidor, e não há chamadas a CDN: as bibliotecas ficam em `vendor/` (pdf.js e StPageFlip, ambas de licença livre).

## Publicar no GitHub Pages
1. Crie um repositório (de preferência privado, se o plano permitir Pages privado) e envie o conteúdo desta pasta.
2. Settings → Pages → Branch `main`, pasta `/ (root)`.
3. Acesse a URL gerada, escolha o PDF e o flipbook é baixado.

## Usar localmente
Para testar localmente use um servidor (`python3 -m http.server`) e abra `http://127.0.0.1:8000`. O `index.html` busca os arquivos de `vendor/` e `viewer-template.html`, então não funciona por duplo clique (`file://`). Já o flipbook gerado funciona assim.

## Arquivos
- `index.html`: tela do conversor
- `viewer-template.html`: modelo do flipbook (o conversor embute o PDF e as bibliotecas nele)
- `vendor/`: pdf.js 3.11.174 e page-flip 2.0.7
