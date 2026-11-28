// Regras de interface para React na web (ESLint 9, flat config). Junte ao eslint.config do projeto.
// npm i -D eslint-plugin-better-tailwindcss eslint-plugin-jsx-a11y typescript-eslint
import betterTailwind from "eslint-plugin-better-tailwindcss";
import jsxA11y from "eslint-plugin-jsx-a11y";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

// Prefixo de variantes (hover:, md:, dark:, data-[...]: ...) antes da classe.
const v = "^([a-zA-Z0-9:/_\\-\\[\\]&>*@.()]*:)?";

// A biblioteca de ícones do DESIGN.md: a que o projeto já usa; lucide-react é só a sugestão.
// Troque aqui e tire a escolhida da lista de proibidas abaixo.
const ICONES = "lucide-react";
const OUTROS_ICONES = ["react-icons", "react-icons/*", "@heroicons/*", "@tabler/icons-react", "@phosphor-icons/*", "@fortawesome/*", "@mui/icons-material", "@mui/icons-material/*", "@radix-ui/react-icons"];

const classesRestritas = [
  { pattern: "\\[([^\\[\\]]*?)\\](?!:)", message: "Valor solto. Use um token do tema (DESIGN.md) ou proponha um token novo na spec." },
  { pattern: `${v}transition-all$`, message: "Liste o que anima: transition-transform, transition-opacity ou transition-colors." },
  { pattern: `${v}((?:min-|max-)?h)-screen$`, message: "h-screen corta conteúdo no celular. Use $2-dvh.", fix: "$1$2-dvh" },
  { pattern: `${v}ease-in$`, message: "ease-in deixa a interface lenta. Use ease-saida (entrar e sair) ou ease-movimento." },
  { pattern: `${v}duration-(?!(100|150|200|250|300|400)$).+$`, message: "Duração fora da tabela do DESIGN.md: 100 a 300 ms; 400 só para gaveta e sheet." },
  { pattern: `^(?![a-zA-Z0-9:/_-]*motion-safe:)${v}(transition|transition-transform)$`, message: "Movimento só para quem não pediu menos movimento: use motion-safe:$2.", fix: "motion-safe:$1$2" },
  { pattern: `${v}-?z-(?!(0|10|20|30|40|50|auto)$).+$`, message: "z-index fora da escala (0, 10, 20, 30, 40, 50)." },
  { pattern: `${v}bg-(linear|radial|conic|gradient)-.+$`, message: "Gradiente só se o DESIGN.md pedir. Fundo é uma cor de superfície." },
  { pattern: `${v}overflow-(y-)?scroll$`, message: "overflow-scroll mostra barra vazia quando não há o que rolar. Use overflow-y-auto." },
];

// Emoji no texto da interface (botão, título, lista): use um ícone da biblioteca, com texto junto.
const semEmoji = [
  { selector: "JSXText[value=/\\p{Extended_Pictographic}/u]", message: `Emoji como ícone: use um ícone de ${ICONES}, com texto junto.` },
  { selector: "JSXAttribute > Literal[value=/\\p{Extended_Pictographic}/u]", message: `Emoji como ícone: use um ícone de ${ICONES}, com texto junto.` },
];

const base = {
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
  plugins: { "better-tailwindcss": betterTailwind, "jsx-a11y": jsxA11y },
  settings: { "better-tailwindcss": { entryPoint: "src/tema.css" } },
};

export default defineConfig([
  {
    ...base,
    files: ["src/**/*.{ts,tsx,js,jsx}"],
    ignores: ["src/**/*.stories.*"],
    rules: {
      // Semântica e nomes acessíveis: div com onClick, img sem alt, botão sem nome...
      ...jsxA11y.flatConfigs.recommended.rules,

      // Classe que não existe no tema é erro. Com o reset do tema.css, isso inclui a paleta padrão.
      ...betterTailwind.configs.correctness.rules,

      "better-tailwindcss/no-restricted-classes": ["error", { restrict: classesRestritas }],

      // Cor em hex no código (style, prop, constante): só o tema.css tem cor. E nada de emoji.
      "no-restricted-syntax": ["error",
        { selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b/]", message: "Cor solta. Use um token do tema (DESIGN.md)." },
        ...semEmoji,
        // type="number" apaga o que não é número e muda o valor com a roda do mouse (GOV.UK, 2020).
        { selector: "JSXAttribute[name.name='type'] > Literal[value='number']", message: 'CPF, CEP, cartão e códigos não são quantidades: use type="text" com inputMode="numeric". Para quantidade, um stepper.' },
        // title não abre no teclado nem no toque. iframe é a exceção: lá o title é o nome.
        { selector: "JSXOpeningElement[name.name=/^(?!iframe$)[a-z]/] > JSXAttribute[name.name='title']", message: "title não é dica: não abre no foco do teclado nem no toque. Use o Tooltip do componente, com aria-label no botão." },
      ],

      // Uma biblioteca de ícones só: o mesmo traço e o mesmo estilo em todo o produto.
      "no-restricted-imports": ["error", {
        patterns: [{ group: OUTROS_ICONES, message: `Uma biblioteca de ícones só: use ${ICONES} (a do DESIGN.md).` }],
      }],
    },
  },
  {
    // Componente da biblioteca não tem margem externa: quem decide a distância é o pai, com gap.
    ...base,
    files: ["src/components/ui/**/*.{ts,tsx,js,jsx}"],
    rules: {
      "better-tailwindcss/no-restricted-classes": ["error", {
        restrict: [
          ...classesRestritas,
          { pattern: `${v}-?m[trblxyse]?-.+$`, message: "Componente não tem margem: quem posiciona é o pai, com gap (flex ou grid)." },
          { pattern: `${v}space-[xy]-.+$`, message: "Use gap no lugar de space-x/space-y." },
        ],
      }],
    },
  },
]);
