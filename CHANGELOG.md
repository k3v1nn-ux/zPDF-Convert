# Histórico de versões

Versionamento: `MAIOR.MENOR.CORREÇÃO`. Correção = ajuste/bug; Menor = funcionalidade nova; Maior = mudança que quebra o uso.

## 1.0.0 — 2026-12-17
Primeira versão.
- Conversor PDF → flipbook 100% no navegador, gera um único `.html` (sem envio a servidor, sem CDN).
- Leitor com capa isolada, páginas em par, miniaturas, zoom, tela cheia, busca, baixar PDF e imprimir.
- Nitidez: páginas renderizadas em alta resolução e canvas em resolução real da tela (retina).
- Telas grandes: interface proporcional ao tamanho da tela (até 75"/4K), zoom que redesenha, reajuste ao redimensionar.
- pdf.js sem Web Worker, aviso na tela quando o aplicativo bloqueia JavaScript (WhatsApp/visualização rápida).
- Identificação DIRMTIC e DIVINF na tela do conversor.
