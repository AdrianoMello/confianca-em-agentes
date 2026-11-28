# Como exibir dados e escolher componentes

Em uma carteira digital, a mesma fatura pode aparecer de três maneiras. Na carteira, um resumo mostra **quanto vence e quando**. No detalhe, uma tabela permite conferir os lançamentos. Na contestação, um formulário pede só o que falta para abrir o pedido. Antes de montar a tela, escreva o que a pessoa precisa **reconhecer, comparar ou alterar**. Essa decisão orienta o formato de cada dado e o destaque de cada ação.

## Como apresentar cada dado

| Dado | Como apresentar | Caso que vale conferir |
|---|---|---|
| Nome e descrição | Nome por extenso na identificação principal. Quebra de linha em nomes longos. Descrição curta próxima do item. | Dois itens com nomes quase iguais continuam distinguíveis no celular? |
| Dinheiro | Usar moeda e convenção local, como **R$ 1.249,90**. Em uma coluna, alinhar valores à direita e usar algarismos tabulares. Identificar preço unitário, subtotal e total. | Um estorno tem sinal e descrição. Em várias moedas, o código identifica cada valor. |
| Quantidade e medida | Exibir número e unidade juntos. Manter unidade e precisão consistentes onde houver comparação. | **0 kg**, **peso desconhecido** e **pesagem pendente** têm significados diferentes. |
| Percentual | Informar base e período. De 40% para 45% há aumento de **5 pontos percentuais**. | Dá para dizer se “45%” significa ocupação atual, desconto ou crescimento? |
| Data, hora e duração | Usar formato local. Para compromissos, mostrar dia, início e fim. Incluir fuso quando a interpretação depender dele. | Ao lado de “amanhã”, a data por extenso continua útil em um comprovante salvo. |
| Código, documento e telefone | Tratar como texto, preservar zeros à esquerda e agrupar conforme a convenção. Oferecer cópia quando houver uso posterior. | Copiar o protocolo **000731** preserva todos os dígitos. |
| Estado e prioridade | Rótulo curto junto ao objeto. Acrescentar cor ou ícone como reforço. Informar o motivo se o estado impedir uma ação. | “Aguardando pagamento” e “Pagamento em análise” continuam distinguíveis em escala de cinza. |
| Medição ao longo do tempo | Linha para tendência, barras para comparar categorias e tabela para consultar valores exatos. Rotular período, unidade e lacunas. | Uma falha de coleta aparece como lacuna. O leitor consegue obter o valor sem depender de passar o mouse. |

## Qual componente usar

| Peça | Quando usar | Detalhe que faz diferença |
|---|---|---|
| **Resumo de dados** | Para conferir um registro. Usar pares de rótulo e valor, como “Entrega prevista” e “12 de maio”. | A ação “Alterar endereço” pode ficar ao lado do grupo correspondente. Campos editáveis entram quando a pessoa pede a alteração. |
| **Tabela** | Para comparar registros que compartilham atributos. | Cabeçalhos identificam colunas e unidades. Indicar coluna e sentido de ordenação. Em seleção múltipla, explicitar se foram selecionadas as linhas da página ou todas as filtradas. No celular, conservar juntas as colunas decisivas. |
| **Lista** | Para percorrer itens por nome, posição ou sequência. | Manter título, dado secundário e ação nas mesmas posições. Separadores leves facilitam seguir as linhas. |
| **Card** | Para reconhecer um objeto independente pela imagem, identidade ou resumo. | Dar destino claro ao título. Se também houver “Favoritar”, oferecer controles independentes com foco próprio e sem alvos clicáveis aninhados. |
| **Moldura ou painel** | Para delimitar algo que funciona como unidade, como a prévia de impressão, a seleção atual ou o total do pedido. | Testar primeiro título, alinhamento e espaço. Uma borda merece ficar quando torna perceptível o que pertence ao grupo. Em grupos de campos relacionados, usar também agrupamento semântico com legenda. |
| **Navegação, abas e menu de ações** | Links levam a destinos. Abas alternam vistas relacionadas do mesmo contexto. Menu de ações reúne comandos ocasionais de um objeto. | Manter o destino atual perceptível. Dar nome ao menu, como “Ações da fatura de abril”. Na web, usar links em navegação comum e o padrão de teclado apropriado em menus de comandos e abas. |
| **Busca e filtros** | Busca localiza pelo que a pessoa sabe digitar. Filtros restringem por atributos conhecidos. | Mostrar filtros ativos, total e como remover um critério. Distinguir acervo vazio de busca sem resultados. |
| **Diálogo ou painel lateral** | Diálogo concentra uma decisão curta que exige resposta. Painel lateral permite consultar detalhes preservando o contexto da lista. | Definir título, fechamento e destino do foco. Em percurso longo ou compartilhável, considerar página com URL própria. |
| **Aviso e confirmação** | Erro no campo aparece junto ao campo. Falha da operação aparece perto da ação. Resultado durável, como pedido recebido, merece registro consultável. | Uma notificação passageira pode confirmar uma cópia. Um comprovante precisa continuar acessível depois que ela some. |

## Botões e controles em formulários

- **Principal.** Destaque a ação que conclui a tarefa naquele contexto. “Pagar R$ 89,90” antecipa melhor a consequência do que “Continuar” quando o clique efetiva o pagamento.
- **Secundário e discreto.** Use menor ênfase para alternativas, como “Salvar rascunho”. Um link “Ver condições” leva a conteúdo. Um botão “Recalcular” executa trabalho, mesmo quando ambos têm aparência discreta.
- **Destrutivo.** Nomeie o objeto e a consequência, como “Excluir agendamento”. Ofereça desfazer quando for viável. Para uma perda irreversível, mostre o impacto antes de concluir.
- **Ícone, alternância e envio em curso.** Ícone isolado precisa de nome acessível e significado reconhecível. Alternância comunica estado atual. Durante envio, mostre progresso, preserve os dados e trate cliques repetidos para que produzam uma única operação.
- **Escolha e entrada.** Use rádio para escolher uma entre poucas opções visíveis, caixas de seleção para escolhas independentes e busca com sugestões para um catálogo extenso. Um interruptor combina com uma preferência aplicada imediatamente. Rótulo, exemplo de formato e erro têm funções distintas. Mantenha o rótulo visível ao digitar e conserve os dados válidos ao corrigir.

## Quatro composições para experimentar

### Cartões de crédito

Na carteira, cada cartão pode exibir apelido, bandeira e final, como **“Viagens · Visa · final 4821”**. Usar a cor do plástico como pista adicional. Para escolher a forma de pagamento, uma lista de seleção com esses mesmos dados facilita comparar. No detalhe, aproximar fatura atual, vencimento e ação de pagar. Limite disponível tem outro significado e merece rótulo próprio. Manter o número mascarado na consulta habitual e deixar o código de segurança fora de listas, comprovantes e exemplos.

**Tarefa de revisão.** Com dois cartões da mesma bandeira, localizar o de viagens, identificar quanto vence e selecionar o cartão correto usando só o teclado.

### Cardápio

Organizar por categorias familiares. Em cada linha, aproximar nome, descrição curta, porção e preço. Reservar imagem para onde ela ajuda a reconhecer o prato. Mostrar informações de alergênicos confirmadas pelo estabelecimento. Se houver variações de preço, indicar “a partir de” e atualizar o total conforme tamanho e adicionais. Identificar prato esgotado antes da personalização.

**Tarefa de revisão.** Encontrar um prato para duas pessoas, escolher tamanho e adicional e prever o preço que entrará no pedido. Repetir com foto ausente e nome em duas linhas.

### Fila

Para o operador, cada linha deve responder **quem é o próximo, por qual critério e há quanto tempo espera**. Tornar visível a ordenação por chegada ou prioridade. Para o público, exibir uma senha e o destino do atendimento, limitando dados pessoais. Se a fila atualizar enquanto alguém estiver operando, preservar a seleção pelo identificador do registro.

**Tarefa de revisão.** Com um atendimento selecionado, simular a chegada de um caso prioritário. Conferir que o novo caso aparece na posição correta e que “Chamar” continua associado ao registro indicado.

### Agenda

Para achar o próximo compromisso, usar lista por dia. Para reservar um recurso e reconhecer conflitos, usar grade de horários com recurso, início e fim. Distinguir ocupado, selecionado e indisponível com texto ou sinais que complementem a cor. No celular, uma lista do dia pode preservar os dados úteis da semana. Oferecer alternativa por teclado à operação de arrastar um evento.

**Tarefa de revisão.** Diante de duas salas com reservas sobrepostas, localizar uma livre por 45 minutos, confirmar data e sala e reencontrar a reserva.

## Como aplicar na revisão

Escolha a composição mais próxima da tarefa. Monte uma cena com valores plausíveis e inclua um caso difícil, como preço desconhecido ou título longo. Percorra-a com teclado, em largura estreita e com zoom. Peça a alguém que explique o dado e a consequência da ação antes de clicar. Na spec, anote o erro observado e o comportamento que permite verificá-lo novamente.

Aprofunde estrutura de tabelas, semântica de controles e resumos de registros nas respectivas referências. [W3C — Tables Tutorial](https://www.w3.org/WAI/tutorials/tables/) · [WAI-ARIA APG — Patterns](https://www.w3.org/WAI/ARIA/apg/patterns/) · [GOV.UK — Summary list](https://design-system.service.gov.uk/components/summary-list/)
