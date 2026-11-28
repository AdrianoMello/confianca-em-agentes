// React Native: os valores do DESIGN.md em código. Componente usa isto, nunca número ou cor solta.
import { useColorScheme } from "react-native";

const claro = {
  superficie: "#F6F7F5",
  superficieElevada: "#FFFFFF",
  texto: "#1F2A2E",
  textoSuave: "#56666B",
  borda: "rgba(31, 42, 46, 0.16)",
  destaque: "#2F6F5E",
  sobreDestaque: "#FFFFFF",
  perigo: "#B3261E",
  sobrePerigo: "#FFFFFF",
};

export type Cores = typeof claro;

// O tipo obriga o escuro a ter exatamente as mesmas chaves do claro.
const escuro: Cores = {
  superficie: "#121817",
  superficieElevada: "#1B2321",
  texto: "#E4E9E7",
  textoSuave: "#9AA8A4",
  borda: "rgba(228, 233, 231, 0.16)",
  destaque: "#6FBFA6",
  sobreDestaque: "#0D1F1A",
  perigo: "#F2B8B5",
  sobrePerigo: "#601410",
};

export function useCores(): Cores {
  return useColorScheme() === "dark" ? escuro : claro;
}

export const espaco = { xs: 4, sm: 8, md: 16, lg: 24, xl: 40 } as const;
export const raio = { sm: 6, md: 10, lg: 16, full: 9999 } as const;

// Componentes recebem a chave, não o número: <Pilha gap="md">. gap={13} não compila.
export type Espaco = keyof typeof espaco;
export type Raio = keyof typeof raio;

// fontFamily: o nome com que a fonte foi carregada (expo-font). Sem allowFontScaling={false}.
export const tipo = {
  destaque: { fontFamily: "AtkinsonHyperlegibleNext-Bold", fontSize: 40, lineHeight: 44 },
  titulo: { fontFamily: "AtkinsonHyperlegibleNext-Bold", fontSize: 24, lineHeight: 30 },
  corpo: { fontFamily: "AtkinsonHyperlegibleNext-Regular", fontSize: 17, lineHeight: 26 },
  rotulo: { fontFamily: "AtkinsonHyperlegibleNext-SemiBold", fontSize: 15, lineHeight: 20 },
  numero: {
    fontFamily: "AtkinsonHyperlegibleNext-SemiBold",
    fontSize: 17,
    lineHeight: 22,
    fontVariant: ["tabular-nums" as const],
  },
} as const;

// Durações em ms e curvas da tabela do DESIGN.md.
// Reanimated: withTiming(valor, { duration: movimento.entrada, easing: Easing.bezier(...curvas.saida) }).
// Transição CSS do Reanimated 4: transitionTimingFunction: cubicBezier(...curvas.saida).
export const movimento = { estado: 120, entrada: 220, saida: 160, sheet: 400 } as const;
export const curvas = {
  saida: [0.23, 1, 0.32, 1],
  sheet: [0.32, 0.72, 0, 1],
} as const;
