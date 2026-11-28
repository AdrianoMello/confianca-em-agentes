# Modelos de interface

Os arquivos que o `ui-ux.md` usa. Todos foram testados num projeto de exemplo (Tailwind 4.3,
ESLint 9, Playwright 1.63, `@google/design.md` 0.4.0):
- o lint barra os vícios da seção 1 que dá para ver no código: segunda biblioteca de ícones, emoji
  como ícone, `type="number"` em código, margem em componente;
- o teste de telas reprova a página ruim e aprova a boa;
- o tipo do React Native recusa espaço fora da escala;
- o inventário mede uma página bagunçada e acusa o que deve.

| Arquivo | Para quê | Vai para |
|---|---|---|
| `DESIGN.md` | A direção visual: tokens em YAML e intenção em texto. Exemplo preenchido; troque tudo | Raiz do projeto |
| `checar-design.mjs` | Faz o CI barrar erro e contraste abaixo do AA no DESIGN.md | `scripts/` |
| `tema.css` | Tema do Tailwind v4 sem a paleta padrão, com os tokens do DESIGN.md | `src/` (o caminho do CSS principal) |
| `eslint.web.mjs` | Lint de interface para React na web | Junte ao `eslint.config` do projeto |
| `stylelint.interface.json` | Lint dos arquivos `.css` | Junte ao `.stylelintrc` do projeto |
| `interface.spec.ts` | Larguras, alvos de toque, axe, contorno de campo com 3:1 e regressão visual das telas-chave | `tests/` do Playwright |
| `telas.mjs` | Gera a grade de telas (largura × tema) para o PR | `scripts/` |
| `inventario.mjs` | Mede quantas cores, fontes, espaços, raios, sombras e ícones a interface usa de fato; com `--comparar`, reprova se algum número subir | `scripts/` |
| `tema.ts` | Os tokens em código para React Native, com tipos | `src/` |
| `eslint.mobile.mjs` | Lint de interface para React Native | Junte ao `eslint.config` do projeto |

## Comandos

```bash
# Web
npm i -D eslint-plugin-better-tailwindcss eslint-plugin-jsx-a11y typescript-eslint stylelint
npm i -D @playwright/test @axe-core/playwright

# React Native
npm i -D eslint-plugin-react-native typescript-eslint

# DESIGN.md (no CI e no hook pós-edição, quando o arquivo mudar)
npx -p @google/design.md@0.4.0 designmd lint --format json DESIGN.md | node scripts/checar-design.mjs

# Grade de telas, com o app rodando
node scripts/telas.mjs http://127.0.0.1:3000

# Inventário: linha de base, e depois a trava no CI
node scripts/inventario.mjs http://127.0.0.1:3000 / /agenda --salvar docs/design/inventario.json
node scripts/inventario.mjs http://127.0.0.1:3000 / /agenda --comparar docs/design/inventario.json
```

## Ao adaptar

- **Caminhos:** os modelos supõem `src/tema.css` e `src/tema.ts`. Ajuste o `entryPoint` no
  `eslint.web.mjs`, o `ignores` no `eslint.mobile.mjs` e o `overrides` do stylelint.
- **Projeto que já usa a paleta padrão:** o reset do `tema.css` quebra todas as classes antigas
  de uma vez. Primeiro mapeie as classes atuais para os tokens; depois migre uma pasta por PR, com
  o `no-unknown-classes` como aviso até a migração acabar.
- **DESIGN.md e tema andam juntos:** o CLI 0.4.0 não exporta tokens agrupados (`light`, `dark`)
  para o Tailwind e ainda ignora o bloco `motion`. Por isso o tema é escrito à mão; quem muda um,
  muda o outro no mesmo PR.
- **Regressão visual:** a primeira execução do `toHaveScreenshot` cria a referência e falha. Gere
  as referências no mesmo sistema operacional do CI, porque as fontes são renderizadas de modo
  diferente em cada um.
- **Ícones:** o `eslint.web.mjs` supõe `lucide-react`. Se o DESIGN.md escolher outra biblioteca,
  troque a constante `ICONES` e tire a escolhida da lista `OUTROS_ICONES`.
- **Inventário:** ele lê os estilos que o navegador calculou, nas larguras 390 e 1440. `margin:
  auto` fica de fora (é centralização, não espaço). Os números servem para comparar o projeto com
  ele mesmo ao longo do tempo, não com outros projetos.
- **Fontes:** o exemplo usa a Atkinson Hyperlegible Next. Carregue a fonte do seu DESIGN.md (no
  React Native, pelo `expo-font`) e use no `tema.ts` o nome com que ela foi carregada.
