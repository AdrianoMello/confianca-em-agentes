# Jornadas de interface: desenhar o trecho em que a pessoa decide

Use este roteiro quando duas maneiras plausíveis de organizar a mesma tarefa levarem a experiências diferentes. O resultado cabe na spec da funcionalidade: uma pergunta, duas alternativas, a evidência disponível e um critério de aceitação. Para direção visual, tokens e testes de tela, siga o [guia de UI e UX](ui-ux.md).

## Comece onde a pessoa pode travar

No [credenciamento](exemplos/credenciamento/README.md), o agente sugere outra categoria para Ana. O teste de teclado mede a rapidez de quem conhece o caminho. Uma pergunta complementar é se um atendente que vê o caso pela primeira vez consegue explicar a mudança antes de emitir a credencial.

Procure sequências pela tarefa, usando termos genéricos e dados fictícios. Para esse caso, “revisar uma exceção” encontra parentes úteis em conciliação de pagamentos e aprovação de despesas. Observe o que aparecia antes da decisão, qual informação ficou à mão e para onde a pessoa foi depois. Anote fonte, data e o que limita a comparação. Uma galeria ajuda a encontrar composições. Para decidir se o padrão serve, procure também pesquisa ou orientação sobre a tarefa. [Mobbin](https://mobbin.com/) · [GOV.UK — Check answers](https://design-system.service.gov.uk/patterns/check-answers/)

## Seis experiências para propor ao agente

Escolha a linha que corresponde à dificuldade observada. Cada uma dá uma ideia de composição e uma maneira de verificar o resultado.

| Situação | O que experimentar | Como conferir |
|---|---|---|
| O agente sugere mudar um dado | Mostrar o valor atual, o proposto e o motivo no mesmo grupo. Alinhar os valores para facilitar a comparação. Destacar em texto o trecho que muda. No celular, manter o par junto. | Antes de confirmar, a pessoa consegue dizer o que vai mudar e por quê? Ao recusar a sugestão, o valor anterior permanece? |
| O formulário depende de uma resposta anterior | Abrir as perguntas dependentes logo abaixo da escolha. No resumo, oferecer “Alterar” junto da resposta. Ao voltar, preservar o que ainda se aplica e explicar quais respostas precisam ser revistas. | Trocar a modalidade de entrega por retirada. O endereço deixa de participar do pedido? Os dados de contato continuam preenchidos? |
| Uma lista é usada para investigar vários itens | Ao voltar do detalhe, restaurar busca, filtros, posição de leitura e foco no item aberto. Se ele saiu da lista porque foi resolvido, informar isso e levar o foco ao próximo item disponível. | Abrir o quarto resultado filtrado, resolver e voltar só com o teclado. Dá para continuar do ponto certo? |
| A tarefa é interrompida | Exibir o último salvamento confirmado junto do trabalho. Na retomada, indicar o trecho pendente. Usar “Salvando” e “Salvo” conforme a resposta real do sistema. | Interromper a conexão durante a gravação. A pessoa consegue distinguir a versão guardada do que ainda precisa salvar? |
| O primeiro acesso abre uma tela vazia | Mostrar um exemplo identificado que a pessoa possa explorar ou editar. Em um editor de orçamento, alterar a quantidade de um item já revela como o total é calculado. Oferecer também começar em branco. | A pessoa chega a um primeiro resultado útil? Consegue distinguir os dados de exemplo dos seus? |
| O processo continua depois do clique | Desenhar o comprovante como parte da jornada. Em um agendamento, aproximar data, local e ação de remarcar. Em processamento assíncrono, identificar o pedido e mostrar onde acompanhar sua situação. | Fechar a confirmação e voltar mais tarde. A pessoa encontra o mesmo pedido e sabe se ele foi recebido ou concluído? |

## Compare duas cenas com os mesmos dados

Para Ana, experimente abrir pela **pendência** ou pelo **cadastro com a exceção destacada**. Use o mesmo nome, a mesma justificativa de 26 meses frente ao prazo de 24 e a mesma ação nas duas versões. Assim fica mais fácil atribuir uma diferença de compreensão à composição. Mostre o trecho no celular e no desktop, incluindo o instante após confirmar.

O acabamento pode nascer do objeto que a pessoa está produzindo. No balcão, a prévia da credencial já tem identidade visual própria. Use-a para antecipar o resultado, com o estado “Proposta” legível. Em uma agenda, dê destaque ao intervalo ocupado. Em um orçamento, mantenha o total perto dos itens que o explicam. Na revisão, peça que alguém aponte onde olhou primeiro e o que esperava que acontecesse ao clicar.

## Transforme a descoberta em evidência para o PR

1. Dê a tarefa a alguém do público sem ensinar o percurso. Para o balcão: “Atenda a Ana e explique qual credencial ela pode receber”. Observe a primeira ação, onde a pessoa hesita, se precisa de ajuda e como explica o resultado.
2. Registre a escolha e a razão. Se só houve revisão pela equipe ou simulação com agente, registre a hipótese e a pergunta que segue aberta. Um protótipo pode apoiar a decisão mesmo quando o acesso ao público ainda está pendente.
3. Converta o que puder regredir em uma verificação concreta. Exemplo: depois de corrigir um campo na revisão, os dados válidos continuam preenchidos e o foco volta ao resumo. A compreensão da justificativa continua sendo avaliada com pessoas.
4. Escolha uma medida coerente com a tarefa. No balcão, observe resolução correta e retrabalho. Em um editor recorrente, observe se a pessoa criou algo útil e voltou para editá-lo. Em um agendamento eventual, concluir e reencontrar o comprovante já indica valor.

No PR, bastam a pergunta investigada, as duas opções, a observação ou hipótese que sustentou a escolha e o critério de aceitação. Reaproveite a grade de telas existente para mostrar os momentos relevantes.
