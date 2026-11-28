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

## Como foi feito (o ciclo do `ui-ux.md`)

1. **Direção e `DESIGN.md`:** ferramenta de uso intenso. Cor só para status e para o tipo de
   credencial; botão em tinta; quase nenhum movimento. O lint do DESIGN.md passa sem avisos e sem
   contraste abaixo do AA nos dois temas.
2. **Testes de tela:** o `verificar.mjs` confere larguras de 320 a 1440 px, alvos de toque, o axe
   nos três casos em claro e escuro, os fluxos de ponta a ponta e as regras de dependente.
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

```bash
python3 -m http.server 4180   # nesta pasta
npm i -D playwright @axe-core/playwright
node verificar.mjs http://127.0.0.1:4180/index.html
```
