// Gera a grade de telas para o PR: cada tela-chave × largura × tema, numa página só.
// É a evidência visual que o humano revisa no lugar do JSX.
// Uso, com o app rodando: node scripts/telas.mjs http://127.0.0.1:3000
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://127.0.0.1:3000";
// As mesmas telas do interface.spec.ts. Inclua os estados: rotas ou parâmetros que mostram
// carregando, vazio, erro e lista longa (ex.: "/agenda?estado=vazio" no ambiente de teste).
const TELAS = [
  { nome: "inicio", rota: "/" },
  { nome: "agenda", rota: "/agenda" },
];
const LARGURAS = [390, 768, 1440];
const TEMAS = ["light", "dark"];
const PASTA = "evidencias/telas";

await mkdir(PASTA, { recursive: true });
const navegador = await chromium.launch();
const secoes = [];

for (const { nome, rota } of TELAS) {
  const figuras = [];
  for (const tema of TEMAS) {
    for (const largura of LARGURAS) {
      const pagina = await navegador.newPage({
        viewport: { width: largura, height: 900 },
        colorScheme: tema,
        reducedMotion: "reduce",
      });
      await pagina.goto(BASE + rota);
      const arquivo = `${nome}-${largura}-${tema}.png`;
      await pagina.screenshot({ path: `${PASTA}/${arquivo}`, fullPage: true, animations: "disabled" });
      await pagina.close();
      figuras.push(`<figure><img src="${arquivo}" loading="lazy"><figcaption>${largura}px, ${tema}</figcaption></figure>`);
    }
  }
  secoes.push(`<h2>${nome} <small>${rota}</small></h2><div class="grade">${figuras.join("")}</div>`);
}

await navegador.close();
await writeFile(
  `${PASTA}/index.html`,
  `<!doctype html><meta charset="utf-8"><title>Telas</title>
<style>body{font:14px system-ui;margin:24px}.grade{display:flex;gap:16px;align-items:flex-start;overflow-x:auto}
figure{margin:0}img{max-height:480px;border:1px solid #ccc}</style>${secoes.join("")}`,
);
console.log(`Grade em ${PASTA}/index.html`);
