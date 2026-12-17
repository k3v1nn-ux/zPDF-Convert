# Histórico de versões

Versionamento: `MAIOR.MENOR.CORREÇÃO`. Correção = ajuste/bug; Menor = funcionalidade nova; Maior = mudança que quebra o uso.

## 1.1.0 — 2026-12-17
Revisão completa.
- Segurança: pdf.js com `isEvalSupported:false` (proteção contra CVE-2024-4367) e mensagens de erro sem HTML.
- Memória: orçamento total de pixels — PDFs grandes (100+ páginas) não esgotam a memória.
- Abertura rápida: o livro abre com as primeiras páginas (menos de 1 s) e o restante é preparado em segundo plano, priorizando a região onde o leitor está (antes, 150 páginas = ~85 s de espera).
- PDF de 1 página aparecia em branco (a página ficava na metade escondida) — corrigido.
- Barra de rolagem indevida na contracapa — corrigido.
- Páginas de tamanhos/orientações diferentes são encaixadas sem distorção.
- PDF com senha: o flipbook pede a senha; o conversor avisa.
- Busca ignora acentos, sem resultados vazios ao digitar rápido; Enter vai à 1ª ocorrência.
- Ícones desenhados (antes emojis que viravam quadradinhos em Windows/Android).
- Nitidez recalculada ao mudar de monitor; miniaturas mais nítidas; tela cheia no Safari; impressão mais confiável.
- PDF de 1 página centralizado; capa não sai da tela com zoom; atalhos PageUp/PageDown/Home/End/Esc.
- Conversor: valida o PDF (corrompido/senha/nº de páginas), evita cache misturado após atualização, bloqueia conversões simultâneas.

## 1.0.0 — 2026-12-17
Primeira versão.
- Conversor PDF → flipbook 100% no navegador, gera um único `.html` (sem envio a servidor, sem CDN).
- Leitor com capa isolada, páginas em par, miniaturas, zoom, tela cheia, busca, baixar PDF e imprimir.
- Nitidez: páginas renderizadas em alta resolução e canvas em resolução real da tela (retina).
- Telas grandes: interface proporcional ao tamanho da tela (até 75"/4K), zoom que redesenha, reajuste ao redimensionar.
- pdf.js sem Web Worker, aviso na tela quando o aplicativo bloqueia JavaScript (WhatsApp/visualização rápida).
- Identificação DIRMTIC e DIVINF na tela do conversor.
