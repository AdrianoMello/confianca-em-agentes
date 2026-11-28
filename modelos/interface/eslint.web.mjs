// Regras de interface para React na web (ESLint 9, flat config). Junte ao eslint.config do projeto.
// npm i -D eslint-plugin-better-tailwindcss eslint-plugin-jsx-a11y typescript-eslint
import betterTailwind from "eslint-plugin-better-tailwindcss";
import jsxA11y from "eslint-plugin-jsx-a11y";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

// Prefixo de variantes (hover:, md:, dark:, data-[...]: ...) antes da classe.
const v = "^([a-zA-Z0-9:/_\\-\\[\\]&>*@.()]*:)?";

export default defineConfig([
  {
    files: ["src/**/*.{ts,tsx,js,jsx}"],
    ignores: ["src/**/*.stories.*"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "better-tailwindcss": betterTailwind, "jsx-a11y": jsxA11y },
    settings: { "better-tailwindcss": { entryPoint: "src/tema.css" } },
    rules: {
      // Semântica e nomes acessíveis: div com onClick, img sem alt, botão sem nome...
      ...jsxA11y.flatConfigs.recommended.rules,

      // Classe que não existe no tema é erro. Com o reset do tema.css, isso inclui a paleta padrão.
      ...betterTailwind.configs.correctness.rules,

      "better-tailwindcss/no-restricted-classes": ["error", {
        restrict: [
          { pattern: "\\[([^\\[\\]]*?)\\](?!:)", message: "Valor solto. Use um token do tema (DESIGN.md) ou proponha um token novo na spec." },
          { pattern: `${v}transition-all$`, message: "Liste o que anima: transition-transform, transition-opacity ou transition-colors." },
          { pattern: `${v}((?:min-|max-)?h)-screen$`, message: "h-screen corta conteúdo no celular. Use $2-dvh.", fix: "$1$2-dvh" },
          { pattern: `${v}ease-in$`, message: "ease-in deixa a interface lenta. Use ease-saida (entrar e sair) ou ease-movimento." },
          { pattern: `${v}duration-(?!(100|150|200|250|300|400)$).+$`, message: "Duração fora da tabela do DESIGN.md: 100 a 300 ms; 400 só para gaveta e sheet." },
          { pattern: `^(?![a-zA-Z0-9:/_-]*motion-safe:)${v}(transition|transition-transform)$`, message: "Movimento só para quem não pediu menos movimento: use motion-safe:$2.", fix: "motion-safe:$1$2" },
          { pattern: `${v}-?z-(?!(0|10|20|30|40|50|auto)$).+$`, message: "z-index fora da escala (0, 10, 20, 30, 40, 50)." },
          { pattern: `${v}bg-(linear|radial|conic|gradient)-.+$`, message: "Gradiente só se o DESIGN.md pedir. Fundo é uma cor de superfície." },
        ],
      }],

      // Cor em hex no código (style, prop, constante): só o tema.css tem cor.
      "no-restricted-syntax": ["error", {
        selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b/]",
        message: "Cor solta. Use um token do tema (DESIGN.md).",
      }],
    },
  },
]);
