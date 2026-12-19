# Ant4res PDF Convert (v2.7.7) — PDF → Flipbook e ferramentas PDF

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

## Versões
Número de versão (`MAIOR.MENOR.CORREÇÃO`) exibido no conversor e no canto de cada flipbook; o histórico está em `CHANGELOG.md`. Para subir a versão, altere `VERSION` em `index.html`, registre no `CHANGELOG.md` e crie a tag (`git tag vX.Y.Z`).

## Telas
O leitor ajusta a interface ao tamanho da tela (notebook, monitor 4K, telas interativas de 75", tablet e celular), escolhe sozinho entre páginas em par ou página única e se reajusta ao redimensionar. Pensado para computador; não abre dentro do WhatsApp/visualização rápida (bloqueiam JavaScript).

## Ferramentas PDF (v2.7.7)

Em `ferramentas/`: PDF → Imagem, Imagem → PDF, Juntar, Dividir/organizar, Comprimir, PDF → Texto, Marca d'água, Numerar páginas e OCR. Tudo roda no navegador.
Ao mudar de versão, atualizar `VERSION` em `index.html` **e** em `ferramentas/comum.js` (e o `?v=` dos HTML das ferramentas).

**Estrutura (v2.7.7):** `index.html` = painel (página inicial); `flipbook.html` = conversor de flipbook; `ferramentas/` = demais ferramentas. Suporte: definir `SUPORTE_URL` em `ferramentas/comum.js` (GLPI).


## Aplicativo (PWA) e versões
O site é instalável e funciona sem internet (`sw.js`, `manifest.webmanifest`, `icons/`). A cada versão: atualizar `VERSION` em `flipbook.html`, `ferramentas/comum.js` **e `sw.js`**, os `?v=` dos HTML, `CHANGELOG.md` e a lista `REL` de `novidades.html`. Arquivo novo (ferramenta/biblioteca) entra na lista `CORE` ou `HEAVY` de `sw.js`.
