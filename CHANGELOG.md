# Histórico de versões

Versionamento: `MAIOR.MENOR.CORREÇÃO`. Correção = ajuste/bug; Menor = funcionalidade nova; Maior = mudança que quebra o uso.

## 2.7.2

Documento sigiloso: o botão "Sem grau" passou a se chamar "Personalizar".

## 2.8.1

Revisão com os decretos (Planalto): o Documento Controlado (DC) é **obrigatório só no Ultrassecreto** (Decreto 7.845/2012, arts. 21 e 22) e opcional nos demais; o guia do kit dizia o contrário para o Secreto. Credencial de segurança vale para todo acesso a informação classificada (art. 18). Base de apoio e lista de itens "fora da ferramenta" atualizadas, com a lista de itens do TCI (Decreto 7.724/2012, art. 31). A verificação passa a dizer "marcações completas/incompletas" (e não "atende a categoria") e lembra que a classificação exige decisão formal e TCI.

## 2.8.0

Documento sigiloso: menu com as **hipóteses de sigilo** (LAI, art. 23, incisos I a VIII, em resumo) e campo para o **prazo** em anos, com conferência do máximo de cada grau (art. 24, § 1º). Os dois dados aparecem na verificação final e no recibo. Observação na página: o TCI ainda não faz parte da ferramenta (aguarda o modelo oficial). Hipóteses e prazos conferidos com o texto oficial do Planalto (resumo, sem citação literal).

## 2.7.8

Documento sigiloso: passa de "alpha" para **beta** (aviso na ferramenta e cartão da página inicial).

## 2.7.7

Documento sigiloso: a leitura do que o PDF enviado já traz ficou mais precisa. O grau e a paginação só contam no cabeçalho ou no rodapé das páginas, e o Documento Controlado só vale em caixa alta. Testado com um PDF real de 3 páginas (guia do kit), que cita os três graus no corpo do texto e antes gerava falsos positivos.

## 2.7.6

Documento sigiloso: se o PDF enviado já traz um grau de sigilo diferente do que será marcado, a ferramenta pede confirmação antes de processar (Continuar mesmo assim ou Cancelar).

## 2.7.5

Documento sigiloso: o aviso de mudança de classificação agora aparece em destaque (cabeçalho laranja, fundo da tela escurecido).

## 2.7.4

Documento sigiloso: ao enviar um PDF que já traz marcas, a ferramenta só informa o que ele já tem e que classificação isso atende. Ao desmarcar algo depois de escolher um grau, o aviso diz que o arquivo deixou de atender aos requisitos da classificação X e qual classificação ele atende atualmente.

## 2.7.3

Documento sigiloso: o botão "Sem grau" passou a se chamar "Personalizar" (desmarca tudo para você escolher).

## 2.7.1

Documento sigiloso: ao enviar o PDF, a ferramenta lê o texto e informa o que o arquivo **já traz** (grau de sigilo, paginação "Página X de Y", Documento Controlado). O que já consta conta para a categoria, os modelos por grau não repetem marcas existentes e a verificação final avisa sobre graus divergentes ou marcas repetidas.

## 2.7.0

Documento sigiloso: **modelos prontos por grau de sigilo** (Reservado, Secreto, Ultrassecreto), com base no guia do kit. Um clique marca o grau em caixa alta no cabeçalho e no rodapé, a paginação "Página X de Y" e, no Secreto e no Ultrassecreto, a marca diagonal de Documento Controlado (DC) com número de controle. Se alguma opção for desmarcada, um aviso informa que o arquivo deixou de pertencer ao grau e por quê. A verificação final mostra se o arquivo atende alguma categoria, qual não atende e o motivo, e lembra o que precisa ser feito fora da ferramenta (TCI, capa, credencial, envio). Não gera documentos como TCI ou capa.

## 2.6.6

Documento sigiloso: marca d'água completa (texto ou **imagem**, cor, disposição, tamanho, intensidade e intervalo de páginas, como na ferramenta própria); tarja desenhada pode valer para **todas as páginas**; fluxo mais claro ("1. Processar o PDF" e depois "Baixar o PDF conferido", com instrução para refazer se esqueceu algo).

## 2.6.5

Base de apoio: a LAI vem antes da LGPD e há uma nova seção **Graus de sigilo** (o que Reservado, Secreto e Ultrassecreto exigem). Página inicial: cartões na ordem de implantação.

## 2.6.4

Documento sigiloso: a tarja à mão mostra a área enquanto você arrasta; novo botão **Desfazer a última** (e Ctrl+Z); os campos de senha só aparecem ao marcar a proteção; campo de **senha de proprietário** (opcional, com explicação); requisitos de senha na tela (mínimo de 12 caracteres).

## 2.6.3

Documento sigiloso: o aviso passa a dizer "versão alpha" (em vez de "alfa"), no topo da ferramenta e no cartão da página inicial.

## 2.6.2

Documento sigiloso: aviso de **versão alfa** no topo da ferramenta e "(alfa)" no cartão da página inicial.

## 2.6.1

**Documento sigiloso:** tarja **desenhada à mão** na pré-visualização (arraste sobre a página; clique numa tarja para removê-la; botão para limpar todas), combinada com a tarja automática. Funciona também em PDF digitalizado.

## 2.6.0

**Novas ferramentas:**
- **Documento sigiloso**: envia o PDF uma vez e aplica, em sequência, tarja automática (CPF, CNPJ, e-mail, telefone e textos digitados), marca d’água de controle, limpeza de metadados, verificação final (metadados, anexos, JavaScript, comentários/formulários e dados no texto) e senha AES-256. Pré-visualização ao vivo ao lado das opções; o download só acontece após confirmar. Recibo opcional (.txt) com hash SHA-256, sem gravar os dados encontrados nem senhas. Cada passo traz a base legal (LGPD e LAI) em transcrição de referência.
- **Metadados do PDF**: mostra e remove título, autor, programas, datas, bloco XMP e metadados das páginas.

**Revisão:** transcrições da LGPD conferidas com o texto oficial do Planalto; corrigidos o art. 12 (vírgula) e o art. 46 (final do caput), também na Base de apoio. Se as opções mudarem durante o processamento, o resultado desatualizado não é oferecido para download. A limpeza de metadados também apaga do arquivo os objetos que ficaram sem uso (o pdf-lib os gravaria e o conteúdo antigo, como o bloco XMP, continuaria escondido no PDF). A verificação final passa a avisar sobre comentários e campos de formulário, cujo texto não é tarjado.

## 2.5.1

**Tarja:** o campo de texto específico agora aceita **vários textos separados por ponto e vírgula** (ex.: `Maria Fulana de Tal; Processo 1234/2026`) e traz instruções de preenchimento (frases podem ser usadas, desde que estejam inteiras na mesma linha do documento; se não achar, procurar partes menores).

## 2.5.0

**Layout em duas colunas** nas ferramentas com pré-visualização (Girar, Cortar, Tarja, Assinar, Marca d'água, Numerar, Comprimir, OCR, PDF → Imagem, PDF → Texto, Imagem → PDF): em telas largas (a partir de 1000 px) as opções ficam à esquerda, com rolagem própria, e a pré-visualização fica fixa ao lado, sem precisar subir e descer. Em telas estreitas as colunas empilham, com a pré-visualização em cima. A linha de status fica fixa na base da tela. Ao abrir um arquivo, a área de trabalho é levada para a tela.

## 2.4.6

Página de Novidades passa a listar só o que importa ao usuário (correções, funções novas, mudanças de layout); entradas sobre nome do aplicativo e crédito do autor foram retiradas. A CHANGELOG continua com o histórico completo.

## 2.4.5

**Base de apoio** passa a trazer só a **LGPD** e a **LAI** (o decreto foi retirado). Textos e links ajustados.

## 2.4.4

**Base de apoio** (janela com trechos da LGPD e da LAI, com link para o texto oficial), disponível na página inicial e na Tarja. Aviso da **Tarja** reforçado: além dos filtros prontos é possível digitar um texto, mas a busca automática só funciona em PDFs pesquisáveis (digitalizados pedem OCR antes); a análise do jurídico continua indicada.

## 2.4.3

Textos de instrução das ferramentas **justificados**. Em **Em breve**: *Documento sigiloso* (fluxo único com tarja, marca d’água, limpeza de metadados, verificação, recibo e senha, citando a base legal de cada passo) e *Metadados do PDF*. Essas duas funções ainda não estão no ar.

## 2.4.2

Crédito do autor (**k3v1nn-ux**, com link para o GitHub) no rodapé de todas as telas e do leitor do flipbook. Versão do cache do aplicativo atualizada para que quem já instalou veja o rodapé novo.

## 2.4.1

O aplicativo passa a se chamar **Ant4res PDF Convert** (telas, manifesto, rodapé, README). O endereço do site e o nome do repositório não mudaram.

## 2.4.0

**Aplicativo instalável (PWA) e uso sem internet.**
- `manifest.webmanifest`, ícones (`icons/`) e `sw.js` (service worker) na raiz. Botão **Instalar** no cabeçalho quando o navegador permite; atalhos para Flipbook, Comprimir, OCR e Juntar.
- Depois da primeira visita, páginas e ferramentas (inclusive OCR e Senha do PDF) funcionam **sem internet**. Só arquivos do próprio site são guardados; nenhum documento é guardado ou enviado.
- Com internet, o site sempre busca a versão mais nova. Quando há versão nova, aparece o aviso "Atualizar agora" (nada recarrega sozinho).
- O leitor do flipbook e a conversão não foram alterados; `flipbook.html` só ganhou o manifesto e o registro do service worker.
- **Para publicar uma versão nova:** além de `VERSION` em `flipbook.html` e `ferramentas/comum.js`, atualizar `VERSION` em `sw.js` e, se houver arquivo novo (ferramenta, biblioteca), incluí-lo na lista `CORE`/`HEAVY` de `sw.js`.

## 2.3.0

**Cinco ferramentas novas, fila de arquivos, modo escuro e página de Novidades.**
- **Senha do PDF** (`senha.html`): proteger com senha (AES-256, com opção de impedir impressão/cópia/edição) ou remover a senha de um arquivo que a pessoa pode abrir. Usa qpdf em WebAssembly (`ferramentas/vendor/qpdf/`, local; texto e imagens preservados) e confere o resultado antes de baixar.
- **Cortar margens** (`cortar.html`): automático (detecta o conteúdo) ou manual em mm; prévia.
- **Assinar e carimbar** (`assinar.html`): assinatura desenhada ou de imagem (remove fundo branco) e carimbos de texto com data; posição escolhida clicando na prévia.
- **Tarja de dados sensíveis** (`tarja.html`): busca automática de CPF, CNPJ, e-mail, telefone ou texto; tarjas desenhadas à mão; só as páginas tarjadas viram imagem e o dado coberto é removido de verdade.
- **Girar páginas** (`girar.html`): todas, ímpares, pares ou escolhidas; prévia.
- **Fila de arquivos** no OCR e no Comprimir: vários PDFs de uma vez, com status por arquivo e resultado em ZIP.
- **Modo escuro** (botão no cabeçalho; segue o sistema por padrão; escolha salva no navegador).
- **Novidades** (`novidades.html`): histórico de versões em linguagem simples; seção "Em breve" no painel; o número da versão no rodapé abre a página.
- Painel com 15 ferramentas. O leitor do flipbook (`viewer-template.html`) segue inalterado.

## 2.2.0

- **Comprimir:** escala de 5 níveis — 1 Otimizar (mantém o texto pesquisável; recomprime só as imagens internas e mostra o tamanho final exato), 2 Pouca, 3 Média, 4 Muita e 5 Máxima compressão (as páginas viram imagem; estimativa de tamanho na prévia).
- **Dividir e organizar:** nova divisão em partes iguais — por quantidade de partes, por páginas em cada parte ou por tamanho máximo (MB) de cada parte. Mostra a lista de partes (páginas e tamanho de cada uma) antes de confirmar; baixa em um ZIP. Respeita páginas excluídas, ordem e rotação da grade.

## 2.1.1

Botão **Suporte** ativado (abre o GLPI da SEJUSP em nova aba), no cabeçalho do painel e das ferramentas e no rodapé do conversor de flipbook.

## 2.1.0

**Pré-visualização antes de confirmar.** Nas ferramentas, o resultado aparece na tela (gerado pelo mesmo código que gera o arquivo final) e só é baixado depois de "Confirmar e baixar".
- **Marca d'água:** controle deslizante de transparência com a porcentagem, prévia ao vivo (texto, cor, imagem, disposição, tamanho e intervalo), navegação entre páginas.
- **Numerar páginas, Imagem → PDF, PDF → Imagem, PDF → Texto, Comprimir** (mostra a página comprimida e estimativa do tamanho final) e **OCR** (botão para testar a leitura na página exibida).
- **Dividir e organizar / Juntar:** a grade/lista já é a prévia; botões renomeados para "Confirmar e baixar".
- Corrigida uma corrida em que a mensagem da prévia podia ficar desatualizada ao trocar de página rapidamente.
- O repositório foi renomeado para `zPDF-Convert` (novo endereço do site: `https://k3v1nn-ux.github.io/zPDF-Convert/`).

## 2.0.0

O site passa a se chamar **zPDF Convert** e a página inicial é o painel de ferramentas.
- **Mudança de endereço:** o conversor de flipbook agora fica em `flipbook.html` (antes era a página inicial). O endereço antigo do painel (`/ferramentas/`) redireciona para a página inicial. O leitor e a conversão do flipbook não foram alterados.
- Painel com todas as ferramentas em quadrados do mesmo tamanho (corrigida a grade, que empilhava as últimas).
- Marca d'água: agora é possível escolher entre **texto** (escrito pelo usuário) ou **imagem** (PNG com transparência, JPG ou WebP), com disposição, tamanho e transparência.
- Botão "Todas as ferramentas" com destaque ao passar o mouse.
- Botão **Suporte** (GLPI) no cabeçalho; aparece quando o endereço é configurado em `ferramentas/comum.js` (`SUPORTE_URL`).
- Atributo `hidden` passa a esconder elementos de forma consistente.

## 1.4.0

Nova ferramenta **OCR · Digitalizados** (`ferramentas/ocr.html`): reconhece o texto de PDFs escaneados (português) e gera PDF pesquisável (texto invisível sobre as páginas originais) e/ou .txt. Pula páginas que já têm texto, tem estimativa de tempo e botão Cancelar.
- Tesseract.js 5.1.1 e dados do idioma português ficam em `ferramentas/vendor/tesseract/` (nada vem de CDN). O leitor do flipbook segue inalterado.

## 1.3.0

Três ferramentas novas em `ferramentas/`: **PDF → Texto** (.txt, avisa quando o PDF é só imagem), **Marca d'água** (diagonal, horizontal ou repetida; cor, tamanho e transparência) e **Numerar páginas** (posição, formato e número inicial). Ambas respeitam páginas giradas. O leitor do flipbook segue inalterado.
- O intervalo de páginas é limpo ao escolher um novo arquivo.

## 1.2.0

Novo: **Ferramentas PDF** (`/ferramentas/`), tudo no navegador, sem enviar arquivos a servidor.
- PDF → Imagem (PNG/JPG, ZIP quando há várias páginas), Imagem → PDF, Juntar PDFs, Dividir e organizar (reordenar, girar, excluir, separar em ZIP) e Comprimir PDF.
- Isoladas do flipbook: `viewer-template.html` e a conversão não foram alteradas; o conversor ganhou apenas um link no rodapé e o número da versão.
- Bibliotecas locais novas em `ferramentas/vendor/` (pdf-lib 1.17.1 e JSZip 3.10.1); pdf.js é compartilhado com `vendor/`.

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
