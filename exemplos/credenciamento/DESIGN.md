---
version: alpha
name: Credenciar (protótipo)
description: Ferramenta de balcão para credenciamento. O agente preenche a partir dos documentos; o atendente confere as exceções.
colors:
  primary: "#161B22"
  secondary: "#5A6472"
  on-primary: "#FFFFFF"
  ok: "#1D6B3A"
  ok-surface: "#E8F3EC"
  warning: "#8A5300"
  warning-surface: "#FFF4E0"
  error: "#B42318"
  error-surface: "#FDECEA"
  plena: "#0E5F59"
  convenio: "#2B4C7E"
  atividades: "#7A4F00"
  on-credential: "#FFFFFF"
  light:
    surface: "#F3F4F6"
    surface-raised: "#FFFFFF"
  dark:
    surface: "#0F1216"
    surface-raised: "#171B21"
    on-surface: "#E6E9ED"
    on-surface-muted: "#9AA3AE"
    ok: "#73C793"
    ok-surface: "#15281D"
    warning: "#E9B05B"
    warning-surface: "#2C2112"
    error: "#F28B82"
    error-surface: "#321715"
typography:
  display:
    fontFamily: IBM Plex Sans
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
  headline:
    fontFamily: IBM Plex Sans
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: IBM Plex Sans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  micro:
    fontFamily: IBM Plex Sans
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
  numeric:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: '"tnum" 1'
spacing:
  xs: 4px
  sm: 8px
  ms: 12px
  md: 16px
  lg: 24px
  xl: 32px
rounded:
  sm: 4px
  md: 6px
  lg: 10px
components:
  page:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.primary}"
  page-muted:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.secondary}"
  panel:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  status-ok:
    backgroundColor: "{colors.ok-surface}"
    textColor: "{colors.ok}"
  status-warning:
    backgroundColor: "{colors.warning-surface}"
    textColor: "{colors.warning}"
  status-error:
    backgroundColor: "{colors.error-surface}"
    textColor: "{colors.error}"
  credential-plena:
    backgroundColor: "{colors.plena}"
    textColor: "{colors.on-credential}"
    rounded: "{rounded.lg}"
  credential-convenio:
    backgroundColor: "{colors.convenio}"
    textColor: "{colors.on-credential}"
    rounded: "{rounded.lg}"
  credential-atividades:
    backgroundColor: "{colors.atividades}"
    textColor: "{colors.on-credential}"
    rounded: "{rounded.lg}"
  page-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.on-surface}"
  panel-dark:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.on-surface}"
  panel-dark-muted:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.on-surface-muted}"
  status-ok-dark:
    backgroundColor: "{colors.dark.ok-surface}"
    textColor: "{colors.dark.ok}"
  status-warning-dark:
    backgroundColor: "{colors.dark.warning-surface}"
    textColor: "{colors.dark.warning}"
  status-error-dark:
    backgroundColor: "{colors.dark.error-surface}"
    textColor: "{colors.dark.error}"
---

# Credenciar (protótipo)

<!-- Exemplo de ui-ux.md aplicado. Os títulos das seções ficam em inglês porque são os nomes
que o formato DESIGN.md e o linter reconhecem. -->

## Overview

**O produto:** a tela do balcão de credenciamento. O agente lê os documentos que o cliente
apresenta e preenche o cadastro seguindo as Normas gerais para credenciamento e acesso ao Sesc
(Resolução Sesc nº 1.618/2025). O atendente confere só o que o agente não conseguiu garantir.

**Quem usa:** atendente, o dia inteiro, com fila. Teclado e mouse, tela de computador; às vezes
um tablet.

**A tarefa da tela:** saber em segundos o que falta para emitir a credencial, e resolver isso
sem procurar na norma.

**Personalidade:** firme, legível, rápida.
**Não é:** festiva, "tecnológica", um formulário de 40 campos iguais.

**Referências:**
- O sistema de check-in de companhia aérea: o que falta fica de um lado, o que está certo some.
- A ficha de papel do balcão: seções na ordem da conversa com o cliente.
- O próprio cartão de identidade: a credencial é um objeto, não uma tabela.

**O lugar ousado:** a prévia da credencial, com a cor do tipo (plena, convênio, atividades). O
resto é tinta e cinza: cor na interface só para status.

## Colors

- **Tinta (primary):** texto e a ação principal. Botão é tinta, não cor.
- **Cinza (secondary):** rótulos, origem do dado, texto de apoio.
- **Status:** verde só para "conferido", âmbar para "dúvida do agente", vermelho para "falta pela
  norma". Sempre com texto junto, nunca só a cor.
- **Tipos de credencial:** verde-petróleo (plena), azul-ardósia (convênio) e ocre (atividades).
  Aparecem só na prévia da credencial e no selo do tipo. A norma pede identidades visuais
  distintas para cada tipo (p. 42).
- **Sem gradiente de enfeite, sem vidro, sem sombra decorativa.** Os dois gradientes são luz: a do
  botão (3 a 6%) e o brilho da faixa da credencial, que é um cartão de verdade.

## Typography

IBM Plex Sans em dois pesos (400 e 600), com algarismos tabulares em CPF, CNPJ, datas e validade.
Cinco tamanhos e nenhum outro: 22 (destaque), 18 (título), 16 (corpo: a tela é lida o dia todo),
14 (rótulos, apoio, botões) e 12 (selos e legendas do cartão). Rótulos em peso 600, em caixa
normal.

## Layout

- Computador: três colunas. Etapas à esquerda, o atendimento no meio, pendências e credencial à
  direita, sempre visíveis.
- Até 1279 px: as etapas viram uma linha no topo. Até 959 px: uma coluna, com as pendências logo
  depois do resumo.
- Espaços da escala; campos em grade de 220 px no mínimo.

## Elevation & Depth

A luz vem de cima: o botão sobe, o campo afunda, o selecionado sobe um nível.

| Nível | O quê |
|---|---|
| 0 | Fundo cinza levemente azulado |
| 1 | Painéis, topo, item da navegação da etapa atual |
| 2 | Barra de emitir (flutua sobre o conteúdo), opção de categoria marcada |
| 3 | A credencial e o aviso flutuante (toast) |

Sombras em duas camadas, tingidas com o tom da tinta. Botões com relevo nos quatro estados
(repouso, passar o mouse, apertado e foco); o primário tem uma luz de 3 a 6% no topo. Campos
afundados. No escuro, a altura vem da superfície mais clara e de um realce de 1 px no topo.

## Shapes

`sm` nos selos, `md` nos campos e botões, `lg` nos painéis e na credencial. Bordas de 1 px com a
cor do texto em transparência: 14% nos painéis, 30% nos botões e 58% nos campos (`borda-campo`),
que precisam de 3:1 contra o fundo.

## Motion & Micro-interaction

Ferramenta de uso intenso: quase nada se move.

| Token | Duração | Curva | Uso |
|---|---|---|---|
| `state-change` | 150 ms | `ease` | Hover e foco |
| `surface-enter` | 200 ms | `cubic-bezier(0.23, 1, 0.32, 1)` | Toast entrando |
| `check-draw` | 300 ms | `cubic-bezier(0.23, 1, 0.32, 1)` | O check se desenha quando a última pendência é resolvida e no aviso de emitida |

Pendência resolvida some sem animação: o número no topo muda e é anunciado ao leitor de tela. O
único momento de movimento é o fim (regra do pico e do fim): nada mais impede a emissão.

## Voice & Content Strategy

- Verbo no botão, e o aviso repete o verbo: "Emitir credenciais" gera "Credenciais emitidas".
- Toda regra cita a página da norma: "(p. 23)". O atendente confia porque pode conferir.
- "Falta" para o que a norma exige; "Dúvida do agente" para o que o agente leu mas não garante;
  "Aviso" para o que não impede a emissão.
- Sem "Ops!", sem pedir desculpa.

## Components

- Estados obrigatórios: atendimento novo, renovação, cliente que não se enquadra, tudo
  resolvido, credencial emitida e atendimento concluído.
- Campo preenchido pelo agente mostra a origem ("do RG", "da CTPS digital"). Campo com dúvida
  mostra o motivo e duas ações: "Confere" e "Corrigir".
- Controles: rádio para a categoria (três opções, todas à vista); select para escolaridade e
  parentesco (mais de seis); campo de texto com `inputmode="numeric"` para CPF e datas.
- Teclado: "/" vai para a busca; abrir um cliente leva o foco às pendências; resolver uma leva à
  próxima; `Ctrl+Enter` emite. Orçamento: o caso da Ana sai em até 8 teclas.

## Iconography

Um conjunto de traço próprio, no estilo do Lucide: grade de 24 px, traço 2, cantos arredondados,
cor herdada do texto. 20 px na navegação, 16 px junto de texto. Sempre com texto ao lado: na
navegação, nos rótulos das pendências (falta, dúvida, aviso), na situação dos documentos e nos
botões de ação. Ícone de status repete a palavra e a cor; nunca está sozinho.

## Do's and Don'ts

- Faça: a página da norma em toda regra.
- Faça: o botão de emitir sempre clicável; com pendência, ele leva até a primeira.
- Não faça: exigir documento que a norma não pede (ex.: comprovante de endereço).
- Não faça: mostrar na credencial a condição de PCG (p. 42).
