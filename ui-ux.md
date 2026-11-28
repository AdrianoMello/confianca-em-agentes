# UI e UX: interface sem cara de IA

O playbook garante que o código funciona. Este arquivo cuida da interface que funciona, mas que
qualquer pessoa reconhece como feita por IA: gradiente roxo, fonte Inter, três cards com ícone,
tudo surgindo com fade ao rolar. Nada disso está errado. O problema é que ninguém escolheu.

**Por que acontece.** O modelo tende à saída mais provável, a média do que viu. A Anthropic chama
isso de convergência para o que está "na distribuição". Sem direção, o agente pega o padrão: a
Inter porque é a fonte de interface mais comum, o índigo porque está nos exemplos do Tailwind que
ele leu aos milhares. Pedir "faça bonito" não resolve, por dois motivos:

- **Proibir o clichê não cria estilo.** Tire o gradiente roxo e o agente pula para o próximo padrão
  provável. A própria skill de design da Anthropic já lista os novos clichês: fundo creme com
  serifa e destaque terracota, fundo quase preto com um verde-ácido, layout de jornal com filetes.
- **Adjetivo não é especificação.** A Vercel tentou levar suas diretrizes de produto para um prompt
  público, e cada modelo leu "elegante" e "limpo" de um jeito. O que funcionou foi o mesmo que
  funciona no resto deste repo: a orientação dentro do repositório, junto do código, e lint onde a
  regra pode ser checada. Tratando a orientação como software (com avaliações e versões), a Vercel
  diz ter cortado 57% das falhas de design conhecidas. Mesmo assim, nenhuma das páginas geradas no
  teste estava pronta para publicar.

Daí a divisão deste arquivo. A máquina segura o que é regra: tokens, componentes, lint e testes de
tela. O gosto fica com você: escolher a direção e fazer o último passe. Paul Bakaus, autor do
Impeccable, defende o mesmo: o agente serve para você **conduzir** o design ("mais ousado", "mais
quieto", "mais denso"), não para acertar de primeira.

Os modelos prontos (DESIGN.md, tema, lint, testes) estão em [`modelos/interface/`](modelos/interface/).
Todos foram testados: o lint barra os vícios da seção 1 que dá para ver no código, e o teste de
telas reprova a página ruim e aprova a boa.

Um exemplo completo, da direção à verificação, está em
[`exemplos/credenciamento/`](exemplos/credenciamento/): uma ferramenta de balcão em que o agente
preenche o credenciamento seguindo uma norma real, e o atendente confere só as exceções. O README
de lá lista o que os testes e o olho acharam em cada rodada.

## As camadas

A mesma ordem de preferência do playbook: eliminar no design, depois tipo, lint, teste e, por
último, texto.

| Camada | O que segura | Como |
|---|---|---|
| 1. Direção | O que esta interface é e o que não é | Você escolhe: referências, três palavras, o lugar ousado |
| 2. Tokens | Nenhum valor solto de cor, tipo, espaço, raio, sombra e movimento | `DESIGN.md` e um tema **sem a paleta padrão** |
| 3. Componentes | O mesmo botão em todo lugar, acessível de fábrica | shadcn/ui sobre Base UI ou Radix; no celular, os componentes nativos |
| 4. Lint | O agente não consegue usar o que está fora do sistema | `bg-indigo-500`, `text-[#333]`, `transition-all` e `h-screen` quebram o build |
| 5. Testes de tela | Larguras, alvos de toque, acessibilidade, estados, regressão | Playwright com axe, Storybook, Maestro |
| 6. Olho | Hierarquia, ritmo e gosto, que máquina nenhuma julga | Grade de screenshots revisada pelo avaliador e por você |

## Como usar

1. **Projeto novo ou redesign:** comece pela [direção](#2-a-direção-o-que-só-você-decide) e
   escreva o `DESIGN.md` antes da primeira tela.
2. **Projeto existente:** rode a [auditoria de interface](#auditoria-de-interface-só-lê). Ela só
   lê, tira screenshots e devolve os 5 problemas que mais pesam.
3. **Monte o sistema** com o [prompt de implantação](#implantar-o-sistema-de-interface): tokens,
   lint, testes de tela e a grade de evidências, uma etapa por vez.
4. **Em toda tela nova:** a spec diz os estados e as larguras, o agente entrega a grade de telas, e
   você revisa a grade, não o JSX.

---

## 1. Os sinais de "feito por IA"

Nenhum destes é proibido. São padrões, não escolhas, e aparecem em todo projeto, qualquer que seja o
assunto. Se a direção pedir um deles, use.

**Cor e superfície**

| Sinal | Troque por |
|---|---|
| Gradiente roxo ou azul, brilho (*glow*) como destaque | Uma cor de destaque por tela, escolhida pelo assunto do produto |
| Vidro fosco (`backdrop-blur`) em tudo | Profundidade por tons de superfície; vidro só onde a plataforma usa (Liquid Glass, pelo componente nativo) |
| A mesma sombra cinza e o mesmo raio em tudo | Dois ou três níveis de elevação; raio aninhado (o de dentro menor ou igual ao de fora) |
| Creme com serifa e terracota; quase preto com verde-ácido; layout de jornal com filetes | O mesmo critério: só se o assunto pedir |
| Modo escuro com as cores invertidas | Superfícies próprias para o escuro (mais claras quanto mais elevadas) e contraste conferido de novo |

**Tipografia**

| Sinal | Troque por |
|---|---|
| Inter, Roboto ou a fonte do sistema, num peso só | Uma ou duas famílias escolhidas pelo produto; escala de tipos; dois ou três pesos com função |
| Uma palavra do título em outra cor, itálico ou gradiente | Hierarquia por tamanho e peso |
| Rótulo em CAIXA ALTA espaçada acima de todo título | Rótulo só quando informa algo (categoria, etapa) |
| Numeração 01, 02, 03 sem sequência real | Numerar só passo, ranking ou linha do tempo |
| "→" no fim de todo botão; metadados como "A · B · C" | O botão diz a ação; metadado é frase ou tabela |

**Layout**

| Sinal | Troque por |
|---|---|
| Hero centralizado, três cards de features, depoimentos, CTA | Abrir com o que é mais característico do produto: a tela real, um número, uma demonstração |
| Tudo dentro de card, e todos os cards iguais | Card só para item independente ou clicável; o resto é texto, lista ou tabela |
| O mesmo espaçamento em tudo (`gap-4` em toda parte) | Escala de espaço com ritmo: perto o que é relacionado, longe o que não é |
| Emoji como ícone; ícones de bibliotecas misturadas | Uma biblioteca, um traço, um tamanho por contexto |

**Movimento**

| Sinal | Troque por |
|---|---|
| Cada seção entra com fade e deslize ao rolar; todo card cresce no hover | Um momento orquestrado só, e movimento que responde à ação da pessoa |
| Animação em atalho de teclado e no que se usa o dia todo | Nada de animação no que se repete muito |
| `transition: all`, `ease-in`, menu com 500 ms | A tabela da [seção 6](#6-movimento) |

**Texto**

| Sinal | Troque por |
|---|---|
| "Desbloqueie o poder de…", "Potencialize", "Experiência perfeita" | O que o produto faz, com as palavras de quem usa |
| Botão "Enviar" | O verbo da ação: "Salvar alterações", "Marcar horário" |
| "Ops! Algo deu errado 😢" | O que aconteceu e como resolver, sem pedir desculpa |

**Estados, o sinal mais forte de todos.** A tela só existe no caminho feliz, com o nome curto, a
lista com três itens e a internet rápida. Falta o carregando, o vazio, o erro, o texto longo e o
sem conexão. A [seção 9](#9-estados) trata disso.

---

## 2. A direção: o que só você decide

A direção é a parte em que o seu gosto entra. Ela cabe numa página e responde a cinco perguntas:

1. **Assunto, público e tarefa:** o que é o produto, para quem, e qual o trabalho principal de
   cada tela.
2. **Referências reais:** três produtos ou objetos que você admira, de preferência de fora do seu
   segmento, e o que pegar de cada um ("a hierarquia de um bilhete de trem", "a densidade do
   painel X"). Guarde os prints em `docs/design/referencias/`.
3. **Três palavras e três anti-palavras:** "calma, precisa, acolhedora"; "não é corporativa,
   infantil nem tecnológica".
4. **O lugar ousado:** um único elemento memorável. O resto fica quieto. A skill da Anthropic cita
   Coco Chanel: antes de sair de casa, olhe no espelho e tire um acessório.
5. **O piso de qualidade, que não se negocia:** funciona no celular, tem foco visível no teclado,
   respeita a redução de movimento e tem contraste suficiente.

O agente ajuda a explorar, mas a escolha é sua. Ferramentas de protótipo (Claude Design, Figma)
servem para ver opções; o que vale é o que vira `DESIGN.md` no repositório.

### Prompt de direção

```text
Vamos definir a direção visual deste produto antes de qualquer tela. Não escreva código.

Contexto: <o que é o produto, para quem, a tarefa principal>. Referências que eu gosto:
<3 links ou prints, e o que gosto em cada um>.

1. Proponha 3 direções diferentes. Para cada uma:
   - personalidade em 3 palavras e 3 anti-palavras;
   - paleta de 4 a 6 cores com nome, hex e papel (fundo, texto, destaque, erro...);
   - tipografia: família(s), escala e pesos, com o motivo da escolha;
   - o lugar ousado: o único elemento memorável;
   - um wireframe em ASCII da tela principal, no celular e no computador.
2. Depois, diga qual das 3 é a mais genérica: a que você faria para qualquer produto parecido.
   Compare cada uma com os sinais de "feito por IA" da seção 1 do ui-ux.md e aponte onde caiu
   neles.
3. Espere eu escolher (ou misturar). Com a escolha, escreva o DESIGN.md no formato de
   modelos/interface/DESIGN.md e rode o lint dele. Não crie tela nenhuma nesta tarefa.
```

---

## 3. DESIGN.md: a direção num arquivo que o agente lê

O `DESIGN.md` é o contrato visual, na raiz do projeto. Ele usa o formato aberto que o Google criou
para o Stitch: **tokens em YAML** no topo (os valores exatos) e **texto** embaixo (a intenção, o que
fazer e o que não fazer). O formato ainda é alpha, então fixe a versão do pacote.

- **Lint com contraste:** `npx -p @google/design.md@0.4.0 designmd lint DESIGN.md` acusa referência
  quebrada e calcula o contraste de cada par de cores declarado nos componentes. Como o linter trata
  contraste baixo só como aviso, o [`checar-design.mjs`](modelos/interface/checar-design.mjs)
  transforma esse aviso em erro no CI.
- **Declare os pares que existem na tela:** cada combinação de fundo e texto vira um "componente"
  no YAML (`page`, `page-muted`, `card`, `button-primary`, as versões `-dark`…). Assim o contraste
  de todas elas é conferido, nos dois temas.
- **Títulos das seções em inglês** (`## Colors`, `## Typography`…): são os nomes que o formato e o
  linter reconhecem. O conteúdo fica em português.
- **Limites do CLI 0.4.0, testados aqui:** ele ainda ignora o bloco `motion` (que o spec já
  prevê), por isso o movimento fica numa tabela no texto. E o `export` para o Tailwind não aceita
  tokens agrupados (`light`, `dark`), por isso o tema é escrito à mão e mantido em sincronia: quem
  muda um, muda o outro no mesmo PR.
- **Ele é lido sempre, não sob demanda.** Nas avaliações da Vercel, documentação sempre carregada
  funcionou melhor que skill que o agente precisa lembrar de chamar. Ponha no `AGENTS.md` (ou
  `CLAUDE.md`) uma linha: "Toda mudança de interface segue o DESIGN.md e usa só os tokens do tema."

O modelo preenchido, para um app de agendamento de fisioterapia, está em
[`modelos/interface/DESIGN.md`](modelos/interface/DESIGN.md). Troque tudo.

---

## 4. Tokens: nenhum valor solto

Token é o nome de uma decisão: `destaque` em vez de `#2F6F5E`, `md` em vez de `16`. O agente erra
menos quando só existe o nome, porque não tem número para inventar.

### Na web (Tailwind v4)

O passo que mais tira a cara de IA custa uma linha por escala: **apagar o tema padrão**.

```css
@import "tailwindcss";

@theme {
  --color-*: initial;   /* bg-indigo-500 deixa de existir */
  --font-*: initial;
  --radius-*: initial;
  --shadow-*: initial;
  --ease-*: initial;

  --font-texto: "Atkinson Hyperlegible Next", system-ui, sans-serif;
  --radius-m: 10px;
  --ease-saida: cubic-bezier(0.23, 1, 0.32, 1);
  /* ... o resto vem do DESIGN.md */
}

/* Cor por papel. O modo escuro troca o valor, não a classe. */
@theme inline {
  --color-superficie: var(--superficie);
  --color-texto: var(--texto);
  --color-destaque: var(--destaque);
}
```

Com isso, o lint `no-unknown-classes` (do `eslint-plugin-better-tailwindcss`) acusa qualquer classe
da paleta padrão, porque ela não existe mais. O `no-restricted-classes` cuida do resto, cada regra
com uma mensagem que ensina a correção:

| Barrado | Mensagem para o agente |
|---|---|
| `p-[13px]`, `text-[#333]`, `z-[999]` | Valor solto. Use um token ou proponha um token novo na spec |
| `transition-all` | Liste o que anima |
| `h-screen` | Use `h-dvh` (o autofix troca sozinho) |
| `ease-in` | Use `ease-saida` |
| `duration-700` | Fora da tabela: 100 a 300 ms; 400 só para gaveta e sheet |
| `transition-transform` sem `motion-safe:` | Movimento só para quem não pediu menos movimento (o autofix acrescenta) |
| `bg-linear-*`, `bg-radial-*` | Gradiente só se o DESIGN.md pedir |
| Cor em hex no TS/TSX | Use um token do tema |

A escala de espaço do Tailwind (múltiplos de 4 px) já é um sistema; o que sai dela é o valor
arbitrário, e esse o lint barra. Nos arquivos `.css`, o stylelint faz o mesmo papel: cor em hex fora
do tema, `transition: all` e animação de propriedade de layout. Tudo em
[`modelos/interface/`](modelos/interface/): `tema.css`, `eslint.web.mjs` e
`stylelint.interface.json`.

### No React Native

O mesmo princípio, com o TypeScript fazendo parte do trabalho. Os componentes recebem a **chave** do
token, não o número:

```ts
export const espaco = { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 } as const;
export type Espaco = keyof typeof espaco;

function Pilha({ gap }: { gap: Espaco }) { /* ... */ }

<Pilha gap="md" />   // ok
<Pilha gap={13} />   // não compila
```

As cores ficam em dois objetos com o mesmo tipo (`const escuro: Cores`), então o tema escuro não
compila se faltar uma cor. O lint (`eslint.mobile.mjs`) barra cor em hex, `margin` e `padding`
numéricos, estilo inline, o `Animated` antigo e o `TouchableOpacity`. Modelo em
[`modelos/interface/tema.ts`](modelos/interface/tema.ts).

---

## 5. Componentes: o sistema pronto

- **Na web, shadcn/ui.** Os componentes são copiados para dentro do repositório (`components/ui/`),
  então o código é seu e o agente pode ler. Desde julho de 2026 os projetos novos usam **Base UI**
  por baixo; o Radix continua suportado. O comportamento de teclado, foco e leitor de tela vem
  pronto: o agente nunca reconstrói isso à mão.
- **Um sistema de primitivos por tela.** Não misture Radix, Base UI e React Aria na mesma
  interação.
- **Componente do projeto primeiro.** Antes de criar, o agente procura em `components/ui/`.
  Componente novo entra lá, com uma história por estado.
- **No celular, use a plataforma.** O maior sinal de IA no app é parecer um site dentro do celular:
  barra de abas desenhada em JS imitando o iOS, sombra de web, modal centralizado onde a plataforma
  usa sheet, nenhum retorno tátil. As abas e a pilha nativas do Expo Router (`NativeTabs` e
  `Stack`) já ganham o Liquid Glass do iOS e o comportamento do Android sem uma linha a mais. Para
  controles nativos, há o `@expo/ui`, com componentes de SwiftUI e Jetpack Compose (confira no
  changelog do SDK o que já é estável).
- **Storybook como catálogo e como teste.** Cada componente tem uma história por estado. O addon
  de Vitest roda as histórias como testes, e o addon de acessibilidade passa o axe em cada uma.

---

## 6. Movimento

Movimento bom passa despercebido: a interface só parece rápida e clara. Movimento ruim é o que dá a
cara de IA. As regras abaixo vêm de Emil Kowalski (autor do Sonner e do Vaul) e das Web Interface
Guidelines da Vercel.

**Deve animar?**

| Frequência | Decisão |
|---|---|
| Centenas de vezes por dia (atalho de teclado, abrir a busca) | Nunca |
| Dezenas de vezes por dia (hover, navegar numa lista) | Tirar ou reduzir muito |
| De vez em quando (modal, gaveta, toast) | Animação padrão |
| Raro (primeiro uso, confirmação importante) | Pode ter um momento especial |

O motivo para animar é mostrar o que mudou: de onde a coisa veio, para onde foi, o que a ação
causou. "Fica bonito", num elemento que se vê o dia todo, não é motivo.

**Duração e curva**

| Elemento | Duração |
|---|---|
| Retorno de toque no botão | 100 a 160 ms |
| Tooltip, popover pequeno | 125 a 200 ms |
| Menu, select | 150 a 250 ms |
| Modal, gaveta, sheet | 200 a 500 ms |

- **Interface abaixo de 300 ms.** Modal, gaveta e sheet são as exceções.
- **Entrar e sair:** `ease-out`, com curva forte (`cubic-bezier(0.23, 1, 0.32, 1)`). **Nunca
  `ease-in`** na interface: ele começa devagar justamente no momento em que a pessoa está olhando.
- **Mover na tela:** `ease-in-out`. **Movimento constante** (barra de progresso): `linear`.
- **Sair mais rápido que entrar.**

**Física**

- Só `transform` e `opacity`. Animar `width`, `height`, `top` ou `margin` recalcula o layout a cada
  quadro e engasga.
- Nunca `scale(0)`: comece de `scale(0.95)` com `opacity: 0`.
- Popover cresce a partir do botão que o abriu (`transform-origin`), não do centro.
- Toque no botão: `scale(0.97)` no `:active`.
- Animação que a pessoa pode interromper (toggle, toast) usa transição, não keyframe, porque a
  transição muda de rumo no meio e o keyframe recomeça do zero.
- Arrastar e soltar usa *spring*, que guarda a velocidade do dedo. Quique sutil (0,1 a 0,3), só em
  gesto.
- Entrada em grupo: 30 a 80 ms entre os itens, sem bloquear o clique.
- Hover só em `(hover: hover) and (pointer: fine)`: no toque, o hover dispara sem querer.

**Reduzir movimento.** Com a preferência ligada, sai o deslocamento e fica o esmaecer. Reduzir não
é zerar: o que ajuda a entender a mudança continua. Na web, o `motion-safe:` do Tailwind (o lint
cobra) e, no Motion, um `<MotionConfig reducedMotion="user">` na raiz. No Reanimated, as animações
seguem a configuração do sistema por padrão (`ReduceMotion.System`); não troque isso.

**A ferramenta, nesta ordem:**

1. **CSS:** transições, `@starting-style` para animar a entrada sem JS, e as View Transitions do
   navegador (na mesma página, todos os navegadores principais desde outubro de 2025; entre páginas,
   ainda falta o Firefox, então trate como melhoria progressiva).
2. **React `<ViewTransition>`:** estável desde o React 19.3 (setembro de 2026), anima troca de rota
   e de lista com as View Transitions.
3. **Motion** (`motion/react`, o antigo Framer Motion): quando precisa de layout animado, gesto ou
   animação de saída.
4. **No React Native, Reanimated 4:** transições e animações no estilo, como no CSS, para mudança de
   estado; valores compartilhados com o Gesture Handler para gesto, rodando na thread de UI. Retorno
   tátil (`expo-haptics`) só em evento que importa: confirmar, concluir, errar.

---

## 7. Fluidez

Fluidez é a interface responder antes de a pessoa duvidar. As metas abaixo são as do Google
(Core Web Vitals, no percentil 75) e da Vercel:

| Medida | Meta |
|---|---|
| INP: do toque à próxima pintura | até 200 ms |
| LCP: o maior elemento visível | até 2,5 s |
| CLS: o quanto a tela pula | até 0,1 |
| Salvar, criar, apagar (POST, PATCH, DELETE) | até 500 ms, ou interface otimista |
| No celular | 60 quadros por segundo (120 onde a tela permite), sem travar ao rolar |

O que o agente costuma esquecer:

- **Esqueleto com o formato do conteúdo final.** Spinner no meio da tela parece mais lento, e
  esqueleto com outro formato faz a tela pular quando o conteúdo chega.
- **Interface otimista** com "Desfazer" quando a ação falha.
- **Lista longa virtualizada** a partir de uns 50 itens: TanStack Virtual na web; FlashList v2 ou
  Legend List no React Native.
- **Imagem com largura e altura declaradas**; fonte com `preload` e `font-display: swap`.
- **React Compiler.** A versão 1.0 (outubro de 2025) memoiza sozinha. O agente não precisa espalhar
  `useMemo` e `useCallback`; as regras do compilador vêm no `eslint-plugin-react-hooks`.
- **No React Native, medir no build de release, num Android barato.** O build de desenvolvimento é
  lento de propósito, e medir nele engana.

**A regra que fica:** o Lighthouse CI com orçamento nas telas-chave (web) e o Reassure (Callstack)
no React Native. O Reassure mede o tempo e o número de renderizações de um componente no branch e
na main, e acusa a piora no PR.

---

## 8. Responsividade

- **Celular primeiro.** Comece pela tela de 320 a 390 px e só depois abra espaço.
- **Quebre pelo conteúdo, não pelo aparelho.** Componente que vive em lugares de larguras
  diferentes usa *container query* (`@container`, que o Tailwind v4 já traz), não o tamanho da
  janela.
- **Tipo fluido só no destaque:** `clamp()` no título grande; o corpo fica fixo.
- **`dvh` no lugar de `vh`** (a barra do navegador do celular come o `100vh`) e áreas seguras
  (`env(safe-area-inset-*)`) em tudo que é fixo.
- **Alvo de toque:** no mínimo 24 × 24 px (WCAG 2.2, critério 2.5.8); no celular, 44 px (Apple) ou
  48 dp (Material).
- **Campo de texto com fonte de 16 px ou mais**, senão o iPhone dá zoom ao tocar. **Nunca bloqueie o
  zoom.**
- **Nada rola para o lado em 320 px** (WCAG 1.4.10).
- **Conteúdo de verdade:** o texto em português é mais comprido que o em inglês; teste nome de 60
  caracteres, número grande e lista vazia. Filho de flex precisa de `min-w-0` para o `truncate`
  funcionar.
- **No React Native:** tablet, aparelho dobrável e janela redimensionável; paisagem; o Android de
  ponta a ponta (*edge-to-edge*); e a **fonte do sistema no tamanho máximo**. Nunca
  `allowFontScaling={false}` em texto corrido; `maxFontSizeMultiplier` só onde o layout quebra de
  verdade.

**A regra que fica:** o [`interface.spec.ts`](modelos/interface/interface.spec.ts) percorre as
telas-chave em 320, 390, 768, 1024 e 1440 px e reprova se a página rolar para o lado ou se um alvo
tiver menos de 24 × 24 px. Link no meio do texto é exceção da própria WCAG; outra exceção leva o
atributo `data-alvo-pequeno="motivo"`, que só o humano aprova. No celular, os fluxos do Maestro
tiram screenshot num telefone pequeno, num tablet e com a fonte no máximo.

---

## 9. Estados

Toda tela tem mais estados do que o caminho feliz, e é neles que a interface feita às pressas se
entrega.

| Estado | O que a tela faz |
|---|---|
| Carregando | Esqueleto com o formato do conteúdo |
| Vazio (primeiro uso) | Diz o que é e oferece **uma** ação clara |
| Erro | Diz o que houve e como resolver, perto de onde aconteceu |
| Poucos itens / muitos itens | Não fica esquisita com 1 item nem com 500 |
| Texto longo | Nome de 60 caracteres, título de três linhas |
| Sem permissão | Explica e indica o caminho |
| Sem conexão ou lento (celular) | Mostra o que tem e avisa o que não salvou |
| Sucesso | Confirma com o mesmo verbo da ação ("Consulta remarcada") |

- **Na spec:** quais estados a tela tem (seção "Interface" do modelo de spec do playbook).
- **No Storybook:** uma história por estado, com nomes fixos (`Carregando`, `Vazio`, `Erro`,
  `TextoLongo`).
- **Na grade de telas do PR:** os estados aparecem lado a lado. No ambiente de teste, cada estado
  precisa ser alcançável por uma rota ou parâmetro (ex.: `/agenda?estado=vazio`), com dados
  sintéticos.
- **A regra que fica:** um teste estrutural confere que toda tela em `src/telas/` tem um arquivo de
  histórias com os estados obrigatórios exportados.

---

## 10. Acessibilidade

Acessibilidade é qualidade, não um extra, e no Brasil é lei: a Lei Brasileira de Inclusão
(Lei 13.146/2015, art. 63) obriga a acessibilidade nos sites de empresas com sede ou representação
no país e nos de órgãos de governo. A referência técnica é a WCAG 2.2, nível AA.

- **Semântica nativa primeiro:** `button`, `a`, `label`, `table`. ARIA só quando não houver
  elemento nativo.
- **Teclado:** tudo alcançável, foco visível (`:focus-visible`), foco preso no modal e devolvido ao
  fechar. Nunca `outline: none` sem um substituto visível.
- **Nome acessível** em todo botão só com ícone.
- **Contraste:** 4,5:1 no texto, 3:1 em texto grande e em borda de controle. Informação nunca só
  pela cor.
- **No React Native:** `accessibilityRole` e `accessibilityLabel`; o retorno tátil não substitui o
  anúncio do leitor de tela.

**A regra que fica:**

- `eslint-plugin-jsx-a11y` no lint;
- o axe (`@axe-core/playwright`) no `interface.spec.ts`, nos dois temas;
- o addon de acessibilidade do Storybook em cada história;
- **testes que buscam pelo papel e pelo nome:** `getByRole('button', { name: 'Marcar horário' })` no
  Playwright e no React Native Testing Library. Se o botão perder o nome acessível, o teste quebra.

**O limite das ferramentas.** O axe pega só parte dos problemas. No teste deste repo, ele não acusou
um texto lilás sobre um gradiente, porque não consegue medir contraste em cima de gradiente.
Gradiente é mais um motivo para o lint barrar. Em fluxo novo ou vermelho, faça cinco minutos só com
o teclado e cinco com o VoiceOver ou o TalkBack.

---

## 11. Texto da interface

Texto também é design, e copy genérica dá cara de modelo pronto tanto quanto um gradiente.

- **Escreva do ponto de vista de quem usa:** "notificações", não "configuração de webhook".
- **O botão diz o que acontece:** "Salvar alterações", não "Enviar".
- **O mesmo verbo no fluxo todo:** o botão "Publicar" gera o aviso "Publicado".
- **Um nome para cada coisa:** se é "consulta" numa tela, não vira "sessão" na outra.
- **Erro diz o que houve e o que fazer**, na voz da interface: sem "Ops!" e sem pedir desculpa.
- **Tela vazia é um convite para agir**, não um lamento.
- **Sem enchimento:** cada frase faz um trabalho só.
- **Formatos do Brasil:** `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })`,
  `Intl.DateTimeFormat('pt-BR')`, o caractere de reticências "…" e o espaço que não quebra em
  "R$&nbsp;10".

**A regra que fica:** uma lista de expressões proibidas no texto da interface (arquivos de tradução
ou texto no JSX), checada por script no CI. Comece com "desbloqueie", "potencialize",
"revolucion", "experiência perfeita", "Ops!" e o "Enviar" sozinho, e cresça a lista com o que você
corrigir duas vezes.

---

## 12. O ciclo visual: o agente olha o que fez

Lint e testes garantem o piso. O resto se vê na tela. O ciclo é este:

1. **O agente implementa** usando tokens e componentes; o lint segura os desvios.
2. **Tira as screenshots:** as telas afetadas, em três larguras (390, 768 e 1440 px), nos dois temas
   e em cada estado da spec. Na web, o [`telas.mjs`](modelos/interface/telas.mjs) gera a grade
   numa página só; no celular, o `takeScreenshot` do Maestro.
3. **Critica contra o DESIGN.md**, com a rubrica abaixo, e corrige. No máximo duas ou três voltas,
   porque screenshot custa tokens.
4. **O avaliador independente** (Fase 7 do playbook) recebe só as screenshots, o DESIGN.md e a spec,
   sem o código. Sem ver o código, ele julga o que a pessoa vai ver.
5. **Você revisa a grade no PR, não o JSX.** Dois testes rápidos:
   - **cinco segundos:** dá para dizer o que é a tela e qual a ação principal?
   - **olho semicerrado:** com a tela borrada, a hierarquia ainda aparece?
6. **Para pedir ajuste, aponte, não descreva.** Marque na screenshot ou use uma ferramenta como o
   Agentation, que deixa você clicar no elemento e manda o seletor para o agente.

**Rubrica** (a mesma para o agente, para o avaliador e para você):

| Critério | Pergunta |
|---|---|
| Hierarquia | Em 5 segundos, sei o que é a tela e qual a ação principal? |
| Fidelidade | Só tokens; tipografia e cores do DESIGN.md; o lugar ousado existe e é um só? |
| Ritmo | O espaço agrupa o que é relacionado? Os alinhamentos são deliberados? |
| Estados | Todos os da spec existem e parecem do mesmo produto? |
| Sinais de IA | Algum item da seção 1 apareceu sem motivo? |
| Movimento | Só o que a spec pede; respeita a redução de movimento? |
| Responsivo | Nada cortado, sobreposto ou rolando para o lado? |
| Texto | Verbos de ação, sem enchimento, o mesmo termo no fluxo todo? |

**Regressão visual só nas telas-chave.** O `toHaveScreenshot` do Playwright compara a tela com a
referência, com as animações desligadas. Comparar tudo gera alarme falso e ninguém olha mais.
**Atualizar a referência é mudar teste:** o PR fica amarelo e explica o porquê (Fase 8). Sem essa
regra, o agente "resolve" a diferença atualizando a referência, e a regressão vira enfeite.

**Opcional:** o Impeccable, de Paul Bakaus, tem um detector que procura padrões de "feito por IA"
sem usar modelo (`npx impeccable detect src/`). Confira a licença da versão antes de usar, porque
ela mudou entre versões.

---

## 13. O stack em novembro de 2026

As versões mudam rápido. Antes de usar uma API, o agente confere a **versão instalada** no projeto
e a documentação dessa versão (fundamento 11). O Next.js, por exemplo, já traz a documentação dentro
do pacote, em `node_modules/next/dist/docs`.

**Web**

| Peça | Estado atual | Nota |
|---|---|---|
| React | 19.2 (Activity, `useEffectEvent`) e 19.3 (`<ViewTransition>` e refs em Fragment estáveis) | |
| React Compiler | 1.0 | Memoização automática; regras no `eslint-plugin-react-hooks` |
| Tailwind CSS | v4.3 | Configuração no CSS (`@theme`); container queries embutidas |
| Componentes | shadcn/ui sobre Base UI (padrão) ou Radix; React Aria para widgets complexos | O código fica no seu repositório |
| Animação | CSS primeiro; Motion (`motion/react`) quando precisar | |
| Plataforma | View Transitions na mesma página, `@starting-style`, Popover API, posicionamento por âncora, `text-wrap: balance` e cores em OKLCH | Confira o suporte das animações ligadas à rolagem e das View Transitions entre páginas |
| Testes | Playwright com `@axe-core/playwright`; Storybook 10 com os addons de Vitest e de acessibilidade; Lighthouse CI | Regressão visual pelo Playwright, ou por Chromatic ou Argos |
| Tokens | DESIGN.md (alpha) e o formato do W3C (DTCG 2025.10, o primeiro estável) | O `design.md export --format dtcg` converte |

**React Native**

| Peça | Estado atual | Nota |
|---|---|---|
| Expo SDK | 58 (outubro de 2026): React Native 0.88, React 19.2, iOS 27 | Só a Nova Arquitetura |
| Navegação | Expo Router com `Stack` e `NativeTabs` nativos | `expo-router/native-tabs` a partir do SDK 58 |
| Controles nativos | `@expo/ui` (SwiftUI e Jetpack Compose) | Confira o que já é estável na sua versão |
| Animação | Reanimated 4 (transições e animações no estilo) com Gesture Handler | Exige a Nova Arquitetura |
| Listas | FlashList v2 ou Legend List | Sem estimar o tamanho dos itens |
| Estilo | `StyleSheet` com o tema tipado; Unistyles 3; NativeWind (a v5 ainda em prévia); Tamagui para web e celular juntos | |
| Plataforma | Liquid Glass do iOS (revisto no iOS 27) e Material 3 Expressive no Android | Use o componente nativo em vez de imitar |
| Vidro | `expo-glass-effect` | Não anime a opacidade do próprio `GlassView` (o efeito some); anime um contêiner em volta |
| Testes | Jest com React Native Testing Library, Maestro e Reassure | |

---

## 14. Prompts

### Implantar o sistema de interface

```text
Leia ui-ux.md e os modelos em modelos/interface/. Vamos montar o sistema de interface deste
projeto, uma etapa por vez, parando para eu aprovar cada uma. Siga as regras de conduta do
playbook: nenhuma barreira enfraquecida, regra nova com muitas violações entra como aviso.

1. Inventário (só leitura): stack de interface, biblioteca de componentes, como os estilos são
   escritos, quantas cores em hex, valores arbitrários, classes da paleta padrão e fontes
   existem hoje (com contagem e os 5 arquivos que mais têm). Diga se existe DESIGN.md.
2. DESIGN.md: se não existir, rode o prompt de direção antes (seção 2 do ui-ux.md). Se existir,
   rode o lint dele com o checar-design.mjs e corrija só os erros.
3. Tema: o tema com os tokens do DESIGN.md, com o reset das escalas padrão. Se o projeto já usa
   a paleta padrão, NÃO apague nada: proponha o mapeamento das classes atuais para os tokens e
   migre por pasta, em PRs separados.
4. Lint: eslint.web.mjs (ou eslint.mobile.mjs) e o stylelint, ligados no hook pós-edição e no
   CI. Mostre cada regra FALHANDO num exemplo ruim e PASSANDO no bom. Onde houver muitas
   violações, a regra entra como aviso e o número não pode subir.
5. Testes de tela: interface.spec.ts com as telas-chave do feature map; no celular, fluxos do
   Maestro com screenshot em telefone pequeno, tablet e fonte no máximo. Mostre um teste
   reprovando de propósito antes de aprovar.
6. Evidência: telas.mjs gerando a grade e a seção "Telas" no template de PR.
7. Uma linha no AGENTS.md/CLAUDE.md: "Toda mudança de interface segue o DESIGN.md e usa só os
   tokens do tema; entregue a grade de telas."

Não mude a aparência de nenhuma tela nesta tarefa, exceto o que o reset obrigar, e isso só
depois do meu OK no mapeamento.
```

### Auditoria de interface (só lê)

```text
Audite a interface deste projeto. Nesta tarefa você NÃO altera nenhum arquivo do projeto, não
instala dependência no projeto e não roda migration. Pode subir o app em modo de desenvolvimento
e tirar screenshots para uma pasta fora do git.

1. Rode o app e tire screenshots das telas principais (feature map, se existir) em 390 e 1440 px,
   nos temas claro e escuro.
2. Avalie cada tela com a rubrica da seção 12 do ui-ux.md e a lista de sinais da seção 1.
3. No código, conte: cores soltas (hex, rgb), valores arbitrários, classes da paleta padrão,
   fontes diferentes, raios e sombras diferentes, transition-all, animação de propriedade de
   layout, div com onClick, imagem sem alt, botão só com ícone sem nome.
4. Confira os estados das 3 telas mais usadas: carregando, vazio, erro, texto longo.
5. Confira 320 px (rolagem lateral) e os alvos de toque menores que 24 px.

Entregue AUDITORIA-UI.md (não vai para o git), com uma tabela: achado, tela, evidência
(screenshot ou arquivo:linha), impacto para quem usa, correção proposta. No fim, os 5 achados de
maior impacto, nesta ordem de desempate: acessibilidade que bloqueia alguém → estado que falta
num fluxo principal → quebra no celular → inconsistência visual → cara de IA.
```

### Polir uma tela

```text
Polimento da tela <rota ou componente>. Leia o DESIGN.md e a spec da tela.

1. Gere a grade (telas.mjs) desta tela: 390, 768 e 1440 px, claro e escuro, com todos os estados.
2. Avalie com a rubrica da seção 12 do ui-ux.md e liste os 5 problemas de maior impacto, em ordem.
3. Corrija um por vez, só com tokens e componentes existentes. Precisou de token novo? Pare e
   proponha a mudança no DESIGN.md.
4. A cada correção, gere a grade de novo e mostre antes e depois.
5. No fim, tire um acessório: aponte o elemento que pode sair sem perda e pergunte se eu quero
   tirar.

Não mexa em outra tela. Se uma correção mudar um componente compartilhado, pare e me mostre
onde mais ele aparece.
```

---

## 15. As regras que ficam

| Regra | Ferramenta | Fase do playbook |
|---|---|---|
| Sem a paleta e as escalas padrão; só tokens | Reset no `@theme` e `no-unknown-classes` | 2 |
| Sem valor arbitrário, `transition-all`, `h-screen`, `ease-in`, gradiente; z-index na escala | `no-restricted-classes` | 2 |
| Movimento só com `motion-safe:` | `no-restricted-classes`, com autofix | 2 |
| Sem cor solta em TS, TSX e CSS | `no-restricted-syntax` e stylelint | 2 |
| Sem espaço solto no React Native | Tipo `Espaco` e `no-restricted-syntax` | 2 |
| Semântica e nome acessível | `jsx-a11y`; busca por papel e nome nos testes | 2 e 5 |
| DESIGN.md válido e contraste AA em todos os pares | `designmd lint` e `checar-design.mjs` no CI | 2 |
| Estados existem | Histórias por estado e teste estrutural | 5 |
| Nada rola para o lado; alvos de 24 px; axe sem violação grave | `interface.spec.ts` | 5 |
| Tela-chave igual à referência | `toHaveScreenshot`; atualizar a referência deixa o PR amarelo | 5 e 8 |
| Desempenho não piora | Lighthouse CI; Reassure | 6 e 9 |
| Grade de telas no PR | `telas.mjs` e a seção "Telas" do template de PR | 6 |
| Mudança no DESIGN.md ou no tema | Amarelo no classificador: muda todas as telas | 8 |
| Texto sem as expressões proibidas | Script no CI | 2 |

---

## 16. Por perfil

| Perfil | O que vale |
|---|---|
| Protótipo | A direção rápida e o tema com o reset: dez minutos que já tiram o roxo |
| Projeto pessoal | Mais o lint de tokens e o ciclo de screenshot |
| Produto web | Tudo |
| App mobile | Tudo, com os componentes nativos, o Maestro e o teste com a fonte no máximo e no tablet |
| Landing page, marketing | Direção forte, um momento de movimento orquestrado, LCP e CLS |
| Painel interno, admin | Densidade, tabelas, `tabular-nums`, teclado; quase nenhuma animação |
| Biblioteca de componentes | Storybook com uma história por estado, regressão visual, acessibilidade e tokens como API |

---

## Fontes

- Anthropic: [Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills) e a skill [frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (os sinais de IA e o processo em duas passadas)
- Vercel: [Teaching agents product design at Vercel](https://vercel.com/blog/teaching-agents-product-design-at-vercel) (jun/2026), [How our agents build on-brand pages with design.md](https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md), [AGENTS.md outperforms skills in our agent evals](https://vercel.com/blog/agents-md-outperforms-skills-in-our-agent-evals) e a [cobertura do The New Stack](https://thenewstack.io/vercel-agent-design-guidance/) (os 57%)
- Vercel: [Web Interface Guidelines](https://vercel.com/design/guidelines) ([repositório](https://github.com/vercel-labs/web-interface-guidelines))
- Emil Kowalski: [Great animations](https://emilkowal.ski/ui/great-animations) e as [skills de animação](https://github.com/emilkowalski/skills)
- ibelick: [ui-skills](https://github.com/ibelick/ui-skills) (a skill `baseline-ui`)
- Paul Bakaus: [Skill engineering and the case against one-shot AI design](https://www.latent.space/p/skill-engineering-design) (Latent Space) e o [Impeccable](https://github.com/pbakaus/impeccable)
- Google: [DESIGN.md](https://github.com/google-labs-code/design.md) e o [anúncio no Stitch](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/)
- W3C Design Tokens Community Group: [formato 2025.10, a primeira versão estável](https://www.designtokens.org/tr/2025.10/)
- React: [19.2](https://react.dev/blog/2025/10/01/react-19-2), [19.3](https://react.dev/blog/2026/09/09/react-19-3) e o [resumo da React Conf 2025](https://react.dev/blog/2025/10/16/react-conf-2025-recap) (React Compiler 1.0)
- [Tailwind CSS v4.3](https://tailwindcss.com/blog/tailwindcss-v4-3) e o [eslint-plugin-better-tailwindcss](https://github.com/schoero/eslint-plugin-better-tailwindcss)
- shadcn/ui: [Base UI como padrão](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) (jul/2026)
- web.dev: [View Transitions na mesma página viram Baseline](https://web.dev/blog/same-document-view-transitions-are-now-baseline-newly-available) (out/2025) e [os limites das Core Web Vitals](https://web.dev/articles/defining-core-web-vitals-thresholds)
- Expo: [SDK 58](https://expo.dev/changelog/sdk-58), [Native tabs](https://docs.expo.dev/router/advanced/native-tabs/) e [GlassEffect](https://docs.expo.dev/versions/v55.0.0/sdk/glass-effect/); [React Native 0.88](https://reactnative.dev/blog/2026/10/19/react-native-0.88)
- Software Mansion: [Reanimated 4](https://swmansion.com/blog/reanimated-4-stable-release-the-future-of-react-native-animations-ba68210c3713) e o [changelog](https://swmansion.com/changelog/react-native-reanimated/)
- Apple: [mudanças do Liquid Glass no iOS 27](https://macrumors.com/2026/06/10/how-liquid-glass-is-changing-in-ios-27) (MacRumors) e os [kits de design do iOS 27](https://developer.apple.com/news?id=e2lxw9l1)
- Storybook: [testes visuais](https://storybook.js.org/docs/writing-tests/visual-testing) e [acessibilidade](https://storybook.js.org/blog/the-accessibility-pipeline-for-frontend-teams/)
- Callstack: [Reassure](https://github.com/callstack/reassure); Benji Taylor: [Agentation](https://github.com/benjitaylor/agentation)
- Anthropic: [Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) (abr/2026)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) e a [Lei Brasileira de Inclusão](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm) (art. 63)
