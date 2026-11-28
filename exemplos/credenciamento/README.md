# Exemplo: credenciamento no balcão

Protótipo de design de uma ferramenta de credenciamento, feito seguindo o `ui-ux.md`. O agente lê
os documentos que o cliente apresenta e preenche o cadastro. O atendente confere só as exceções:
o que falta pela norma, o que o agente leu mas não garante e os avisos.

As regras vêm das [Normas gerais para credenciamento e acesso ao Sesc](https://www.sescsp.org.br/wp-content/uploads/2026/01/Normas-gerais-para-credenciamento-e-acesso-ao-Sesc-2026.pdf)
(Resolução Sesc nº 1.618/2025, em vigor desde 1º de janeiro de 2026), e cada regra cita a página.
**Dados fictícios, sem a marca do Sesc. Não é um sistema oficial.**

Abra o `index.html` no navegador. Não precisa de build.

## O que mostra

- **Revisão por exceção na tela:** o placar diz quantos itens faltam, quantas dúvidas o agente tem
  e quantos avisos há. Cada pendência traz a ação que a resolve, e "Emitir" leva à primeira
  pendência que ainda falta.
- **A norma como dados:** categorias, caracterizações, dependentes (regulares, limite de 24 anos,
  sem limite para pessoa com deficiência), documentos por caso, validade (24 meses na plena, 12
  nas outras, contados da rescisão para desempregado) e janelas de renovação.
- **Três casos:**
  - **Mariana:** atendimento novo com três dependentes. O filho de 7 anos precisa do termo
    assinado pela responsável legal, e falta o documento de união estável do enteado.
  - **José:** renovação de aposentado. A carteira de trabalho em PDF foi emitida há 41 dias, e o
    máximo é 30. Há ainda uma foto antiga e um telefone novo para confirmar.
  - **Ana:** desempregada há 26 meses, passou do limite de 24. O agente sugere outra categoria, e
    a tela separa a sugestão do agente, a decisão do atendente e a credencial emitida (abaixo).
- **Sugestão, decisão e resultado, cada um com o seu estado:** a pendência da Ana diz "Conferir
  categoria da credencial", com o motivo logo abaixo (o desligamento foi há 26 meses; o prazo é de
  24). "Revisar categoria sugerida" mostra a troca lado a lado: o que é hoje e o que o agente
  sugere. Enquanto isso, a prévia da credencial aparece como "Proposta do agente". "Conferir os
  dados" leva à data da rescisão sem fechar a revisão nem perder nada. Ao confirmar, o cartão passa
  a "Categoria confirmada por você", um aviso diz o que mudou e o foco segue para a próxima ação. A
  emissão tem o seu próprio estado.
- **O lugar ousado:** a prévia da credencial, com a cor de cada tipo (a norma pede identidades
  visuais distintas, p. 42) e o QR Code grande, porque é ele que se lê na entrada.
- **Feito para quem opera o dia todo:**
  - "/" vai para a busca;
  - ao abrir um cliente, o foco vai para as pendências;
  - ao resolver uma, vai para a próxima;
  - `Ctrl+Enter` emite;
  - um link no topo pula direto para as pendências.
- **Ícones com função:** um conjunto de traço só, sempre com texto, na navegação, nos rótulos das
  pendências e na situação dos documentos. O check se desenha uma vez, quando a última pendência é
  resolvida.
- **Acabamento:** a luz vem de cima. O botão sobe e afunda ao apertar, o campo afunda, o que está
  selecionado sobe um nível, e a credencial parece um cartão de verdade.

## Duas aberturas para comparar

A dúvida de uso deste exemplo: **o atendente consegue explicar por que a categoria da Ana mudou,
antes de emitir?** Há duas versões, com os mesmos dados e o mesmo texto, que diferem só na
abertura do caso:
- `index.html`: o caso abre pela lista de pendências ("Para você");
- `index.html?abertura=cadastro`: o caso abre pelo cadastro, com a exceção destacada no lugar do
  dado (o enquadramento).

O teste de tarefa só com teclado passa nas duas, dentro do orçamento de 8 teclas.

### Sessão com atendentes

1. Dê a cada pessoa o mesmo cenário: "A Ana veio fazer a credencial. Atenda e emita." Metade
   começa por uma versão, metade pela outra.
2. Não ensine o caminho. Se a pessoa travar, anote onde e só então ajude.
3. Registre: se achou a justificativa, se explicou a regra com as próprias palavras antes de emitir,
   onde hesitou, que erro cometeu e como se recuperou, e se pediu ajuda.
4. Depois, pergunte: "Por que a credencial da Ana é a atividades?"

O que a sessão confirmar vira critério de aceitação e teste no `verificar.mjs`, como os do bloco 5.

## Como verificar

O `verificar.mjs` confere:
- larguras de 320 a 1440 px e alvos de toque;
- o axe nos três casos, em claro e escuro;
- o contorno dos campos com 3:1, nos dois temas;
- os fluxos de ponta a ponta e as regras de dependente;
- na Ana: a proposta marcada como proposta, voltar para conferir sem perder dados, o aviso e o foco
  depois de confirmar, e a emissão com estado próprio;
- o **teste de tarefa**: abrir a Ana pelo CPF, resolver e emitir só com o teclado, em até 8 teclas,
  nas duas aberturas.

O `inventario.mjs` mede o que a página usa de fato. Os números esperados, pelo `DESIGN.md` daqui:
5 tamanhos de fonte, 2 pesos, nenhum espaço fora da escala de 4 px, 2 tamanhos de ícone e de 6 a 9
sombras (três níveis de elevação mais os estados).

```bash
# num terminal, nesta pasta
python3 -m http.server 4180

# noutro, na raiz do repositório (os dois scripts acham o playwright de lá)
npm i -D playwright @axe-core/playwright
node exemplos/credenciamento/verificar.mjs http://127.0.0.1:4180/index.html
node modelos/interface/inventario.mjs http://127.0.0.1:4180 /index.html
```
