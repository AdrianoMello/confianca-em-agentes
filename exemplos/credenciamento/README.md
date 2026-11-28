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
  - **Ana:** desempregada há 26 meses, passou do limite de 24. A ferramenta propõe a credencial
    atividades.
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

## Como foi feito (o ciclo do `ui-ux.md`)

1. **Direção e `DESIGN.md`:** ferramenta de uso intenso. Cor só para status e para o tipo de
   credencial; botão em tinta; quase nenhum movimento. O lint do DESIGN.md passa sem avisos e sem
   contraste abaixo do AA nos dois temas.
2. **Testes de tela:** o `verificar.mjs` confere:
   - larguras de 320 a 1440 px e alvos de toque;
   - o axe nos três casos, em claro e escuro;
   - os fluxos de ponta a ponta e as regras de dependente;
   - um **teste de tarefa**: abrir a Ana pelo CPF, resolver e emitir só com o teclado, em até 8
     teclas.
3. **O que os testes acharam e foi corrigido:**
   - A página rolava 258 px para o lado no celular. Havia duas causas: a coluna do grid crescia
     até a largura da tabela, e um texto só para leitor de tela escapava do contêiner de rolagem.
   - O botão "Emitir" estava marcado como desabilitado, mas continuava clicável. Para o leitor de
     tela, isso é contraditório.
   - Rádio e checkbox dentro de `<label>` eram acusados como alvos pequenos. O alvo real é o
     rótulo, e o `modelos/interface/interface.spec.ts` foi corrigido para medir o rótulo.
4. **O que só o olho achou:**
   - A contagem do agente subia quando quem preenchia era o atendente.
   - O placar mostrava "0" em vermelho.
   - Um título ficou colado no campo de cima.
   - No celular, as pendências ficavam no fim da página. Agora vêm logo depois do resumo.
   - A tabela de documentos escondia a coluna de situação.
   - O cartão tinha um vazio no meio. O QR maior resolveu.
5. **O tapa de design (seção 19 do `ui-ux.md`):** o inventário mostrou que o próprio exemplo fugia
   do seu DESIGN.md. Foi arrumado numa passada, sem mudar comportamento:

   | Medida | Antes | Depois |
   |---|---|---|
   | Tamanhos de fonte | 9 | 5 |
   | Pesos de fonte | 4 | 2 |
   | Valores de espaço | 16 | 7 |
   | Espaços fora da escala de 4 px | 8 | 0 |
   | Tamanhos de ícone | 0 | 2 |

   Parte das sobras eram margens que o próprio navegador põe em checkbox e `legend`.
6. **O teste de tarefa obrigou a melhorar o uso:** antes, chegar às pendências pelo teclado pedia
   dezenas de `Tab`. Agora o foco segue o atendimento.
7. **O acabamento ("falta CSS", seção 11 do `ui-ux.md`):**
   - os botões têm relevo nos quatro estados e afundam ao apertar;
   - os campos afundam;
   - a opção marcada e a etapa atual da navegação sobem;
   - a barra de emitir flutua;
   - a credencial tem sombra longa e o brilho de um cartão.

   As sombras foram de 3 para 9 de propósito: são três níveis de elevação mais os estados. Num
   projeto com o `inventario.mjs --comparar` no CI, esse PR atualiza a linha de base e diz o
   porquê.

```bash
# num terminal, nesta pasta
python3 -m http.server 4180

# noutro, na raiz do repositório (os dois scripts acham o playwright de lá)
npm i -D playwright @axe-core/playwright
node exemplos/credenciamento/verificar.mjs http://127.0.0.1:4180/index.html
node modelos/interface/inventario.mjs http://127.0.0.1:4180 /index.html
```
