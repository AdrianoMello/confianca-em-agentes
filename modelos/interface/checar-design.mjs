// Barra o DESIGN.md com erro ou com par de cores abaixo do contraste AA da WCAG (4,5:1).
// O linter trata contraste baixo como aviso; aqui ele vira erro.
//
// Uso (no CI e no hook):
//   npx -p @google/design.md@0.4.0 designmd lint --format json DESIGN.md | node scripts/checar-design.mjs

let entrada = "";
for await (const parte of process.stdin) entrada += parte;

const { findings } = JSON.parse(entrada);
const ruins = findings.filter(
  (f) => f.severity === "error" || (f.rule === "contrast-ratio" && f.severity !== "info"),
);

for (const f of ruins) console.error(`${f.rule} em ${f.path ?? "DESIGN.md"}: ${f.message}`);
if (ruins.length === 0) console.log("DESIGN.md ok: sem erros e sem contraste abaixo do AA.");
process.exit(ruins.length ? 1 : 0);
