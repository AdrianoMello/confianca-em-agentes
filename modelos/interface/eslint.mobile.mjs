// Regras de interface para React Native (ESLint 9, flat config). Junte ao eslint.config do projeto.
// npm i -D eslint-plugin-react-native typescript-eslint
import reactNative from "eslint-plugin-react-native";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig([
  {
    files: ["src/**/*.{ts,tsx}", "app/**/*.{ts,tsx}"],
    ignores: ["src/tema.ts"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "react-native": reactNative },
    rules: {
      "react-native/no-inline-styles": "error",
      "react-native/no-color-literals": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b/]",
          message: "Cor solta. Use useCores() de src/tema.ts.",
        },
        {
          selector: "Property[key.name=/^(margin|padding|gap|rowGap|columnGap)/] > Literal[value>0]",
          message: "Espaço solto. Use espaco.xs a espaco.xl de src/tema.ts.",
        },
        {
          selector: "JSXText[value=/\\p{Extended_Pictographic}/u]",
          message: "Emoji como ícone: use o ícone da plataforma (SF Symbols no iOS, Material Symbols no Android), com texto junto.",
        },
      ],
      "no-restricted-imports": ["error", {
        paths: [{
          name: "react-native",
          importNames: ["Animated", "TouchableOpacity", "TouchableHighlight"],
          message: "Animação com Reanimated (roda na thread de UI); toque com Pressable e o feedback do tema.",
        }],
      }],
    },
  },
]);
