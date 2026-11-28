// Verificação do protótipo: larguras, alvos de toque, axe nos dois temas e os três casos de ponta a ponta.
// Uso, com a pasta servida (ex.: python3 -m http.server 4180 nesta pasta):
//   npm i -D playwright @axe-core/playwright
//   node verificar.mjs http://127.0.0.1:4180/index.html
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const URL_PAGINA = process.argv[2] ?? "http://127.0.0.1:4180/index.html";
const navegador = await chromium.launch();
const falhas = [];
const erros = [];

async function abrir(opcoes = {}) {
  const contexto = await navegador.newContext({ viewport: { width: 1440, height: 1000 }, ...opcoes });
  const pagina = await contexto.newPage();
  pagina.on("pageerror", (e) => erros.push(e.message));
  pagina.on("console", (m) => m.type() === "error" && erros.push(m.text()));
  await pagina.goto(URL_PAGINA);
  return pagina;
}

// 1. Nada rola para o lado e todo alvo tem 24 × 24 px (rádio e checkbox medidos pelo rótulo).
for (const largura of [320, 390, 768, 1024, 1280, 1440]) {
  const p = await abrir({ viewport: { width: largura, height: 900 } });
  const sobra = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (sobra > 0) falhas.push(`${largura}px: a página rola ${sobra}px para o lado`);
  const pequenos = await p.$$eval('a[href], button, input:not([type="hidden"]), select', (els) =>
    els.filter((el) => {
      if (getComputedStyle(el).display === "inline") return false;
      const rotulo = el.matches('input[type="checkbox"], input[type="radio"]') ? el.closest("label") : null;
      const r = (rotulo ?? el).getBoundingClientRect();
      return r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24);
    }).map((el) => el.outerHTML.slice(0, 80)));
  if (pequenos.length) falhas.push(`${largura}px: alvos menores que 24 px: ${pequenos.join(" | ")}`);
  await p.context().close();
}

// 2. Axe nos três casos, nos temas claro e escuro.
for (const tema of ["light", "dark"]) {
  for (const caso of ["mariana", "jose", "ana"]) {
    const p = await abrir({ colorScheme: tema });
    await p.selectOption("#caso", caso);
    const { violations } = await new AxeBuilder({ page: p }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    for (const v of violations) falhas.push(`axe ${tema}/${caso}: ${v.id} (${v.impact}) em ${v.nodes.length} elemento(s)`);
    await p.context().close();
  }
}

// 3. Mariana: emitir com pendência leva à primeira; resolver tudo, emitir e concluir.
{
  const p = await abrir();
  await p.getByRole("button", { name: /^Emitir/ }).click();
  if ((await p.evaluate(() => document.activeElement.id)) !== "pend-0") falhas.push("emitir com pendência não levou o foco à primeira pendência");
  await p.selectOption("#campo-escolaridade", "Superior completo");
  await p.getByRole("button", { name: "Confere" }).click();
  await p.getByRole("button", { name: "Termo assinado" }).click();
  await p.locator("#pendencias").getByRole("button", { name: "Apresentado" }).click();
  await p.getByRole("button", { name: /^Emitir/ }).click();
  for (const k of ["validade", "direitos", "entregue"]) await p.check(`[data-check="${k}"]`);
  await p.getByRole("button", { name: "Concluir atendimento" }).click();
  const final = await p.locator("#emissao").innerText();
  if (!/4 credenciais emitidas, válidas até 10\/2028/.test(final)) falhas.push(`Mariana: final inesperado: ${final}`);
  await p.context().close();
}

// 4. Regras de dependente: filho de 26 anos não pode; com deficiência, pode (p. 18 e 20).
{
  const p = await abrir();
  await p.fill("#nd-nome", "Teste");
  await p.selectOption("#nd-parentesco", "filho");
  await p.fill("#nd-nascimento", "01/01/2000");
  if (!/Não pode/.test(await p.locator("#veredito").innerText())) falhas.push("filho de 26 anos foi aceito");
  await p.check("#nd-pcd");
  if (!/Pode ser dependente/.test(await p.locator("#veredito").innerText())) falhas.push("filho de 26 anos com deficiência foi recusado");
  await p.context().close();
}

// 5. Ana: desempregada há 26 meses não é trabalhadora do comércio (p. 15); vira credencial atividades, 12 meses.
{
  const p = await abrir();
  await p.selectOption("#caso", "ana");
  await p.getByRole("button", { name: "Credenciar como público em geral" }).click();
  if (!/credencial atividades.*outubro de 2027/i.test(await p.locator("#emissao").innerText())) falhas.push("Ana: a credencial atividades não ficou com 12 meses");
  await p.context().close();
}

// 6. Tarefa só com teclado, com orçamento de teclas: abrir a Ana pelo CPF, resolver e emitir.
{
  const p = await abrir();
  const teclas = [];
  const tecla = async (k) => { teclas.push(k); await p.keyboard.press(k); };
  await tecla("/");
  await p.keyboard.type("111.444.777-35");
  await tecla("Enter");         // abre o atendimento; o foco vai para "Para você"
  await tecla("Tab");           // "Credenciar como público em geral"
  await tecla("Enter");         // o foco segue para a próxima pendência
  await tecla("Tab");           // "Preencher" (autodeclaração do PCG)
  await tecla("Enter");         // o foco vai para o campo
  await p.keyboard.type("Não");
  await tecla("Control+Enter"); // confirma o campo e emite
  const emitida = /Credenciais emitidas/.test(await p.locator("#emissao").innerText());
  if (!emitida) falhas.push(`teclado: a Ana não foi emitida só com o teclado (teclas: ${teclas.join(", ")})`);
  if (teclas.length > 8) falhas.push(`teclado: ${teclas.length} teclas; o orçamento é 8`);
  await p.context().close();
}

// 7. Todo campo tem contorno de 3:1 contra o redor (WCAG 1.4.11), nos dois temas e nos três casos.
for (const tema of ["light", "dark"]) {
  for (const caso of ["mariana", "jose", "ana"]) {
    const p = await abrir({ colorScheme: tema });
    await p.selectOption("#caso", caso);
    const fracos = await p.evaluate(contornosFracos);
    if (fracos.length) falhas.push(`contorno ${tema}/${caso}: ${fracos.length} campo(s) abaixo de 3:1, ex.: ${fracos[0]}`);
    await p.context().close();
  }
}

await navegador.close();
if (erros.length) falhas.push(...erros.map((e) => `erro de JavaScript: ${e}`));
console.log(falhas.length ? `FALHOU:\n- ${falhas.join("\n- ")}` : "Tudo certo: larguras, alvos, axe e os três casos.");
process.exit(falhas.length ? 1 : 0);

function contornosFracos() {
  const tela = document.createElement("canvas");
  tela.width = tela.height = 1;
  const ctx = tela.getContext("2d", { willReadFrequently: true });
  const pintar = (camadas) => {
    ctx.clearRect(0, 0, 1, 1);
    for (const cor of ["#fff", ...camadas]) { ctx.fillStyle = cor; ctx.fillRect(0, 0, 1, 1); }
    return Array.from(ctx.getImageData(0, 0, 1, 1).data.slice(0, 3));
  };
  const luminancia = (rgb) => {
    const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const razao = (a, b) => {
    const [x, y] = [luminancia(a), luminancia(b)].sort((m, n) => n - m);
    return (x + 0.05) / (y + 0.05);
  };
  const fundos = (el) => {
    const camadas = [];
    for (let e = el; e; e = e.parentElement) {
      const cor = getComputedStyle(e).backgroundColor;
      if (cor !== "rgba(0, 0, 0, 0)") camadas.unshift(cor);
    }
    return camadas;
  };
  const campos = document.querySelectorAll(
    'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), select, textarea',
  );
  const fracos = [];
  for (const campo of campos) {
    const r = campo.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const s = getComputedStyle(campo);
    const redor = fundos(campo.parentElement);
    const corRedor = pintar(redor);
    const corCampo = pintar([...redor, s.backgroundColor]);
    let melhor = razao(corCampo, corRedor);
    for (const lado of ["Top", "Right", "Bottom", "Left"]) {
      if (parseFloat(s.getPropertyValue(`border-${lado.toLowerCase()}-width`)) <= 0) continue;
      const borda = pintar([...redor, s.getPropertyValue(`border-${lado.toLowerCase()}-color`)]);
      melhor = Math.max(melhor, razao(borda, corRedor));
    }
    if (melhor < 3) fracos.push(`${campo.outerHTML.slice(0, 70)} → ${melhor.toFixed(2)}:1`);
  }
  return fracos;
}
