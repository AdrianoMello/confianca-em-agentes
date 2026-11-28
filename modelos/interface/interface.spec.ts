// Testes de interface que não dependem de gosto: largura, alvo de toque, acessibilidade e,
// só nas telas-chave, regressão visual.
// npm i -D @playwright/test @axe-core/playwright   (baseURL e webServer no playwright.config)
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Telas-chave: as mesmas do feature map (Fase 6.3). Comece com 3 a 5.
const TELAS = [
  { nome: "inicio", rota: "/" },
  { nome: "agenda", rota: "/agenda" },
];
// Regressão visual só onde a aparência importa e muda pouco. Atualizar a referência
// (--update-snapshots) é mudar teste: o PR fica amarelo e diz o porquê.
const REGRESSAO = ["inicio"];
const LARGURAS = [320, 390, 768, 1024, 1440];

for (const { nome, rota } of TELAS) {
  test.describe(nome, () => {
    for (const largura of LARGURAS) {
      test(`${largura}px: nada rola para o lado e todo alvo tem 24 × 24 px`, async ({ page }) => {
        await page.setViewportSize({ width: largura, height: 900 });
        await page.goto(rota);

        const sobra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(sobra, "a página rola para o lado (WCAG 1.4.10)").toBeLessThanOrEqual(0);

        const pequenos = await page.$$eval(
          'a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [tabindex]:not([tabindex="-1"])',
          (elementos) =>
            elementos
              .filter((el) => {
                const estilo = getComputedStyle(el);
                // Link no meio do texto é exceção da WCAG 2.5.8. Outra exceção precisa de
                // data-alvo-pequeno="motivo", e quem aprova é o humano.
                if (estilo.display === "inline" || el.hasAttribute("data-alvo-pequeno")) return false;
                // Rádio e checkbox ligados a um <label>: o alvo é o rótulo inteiro (clicar no texto marca).
                const rotulo = el.matches('input[type="checkbox"], input[type="radio"]')
                  ? el.closest("label") ?? (el.id ? document.querySelector(`label[for="${el.id}"]`) : null)
                  : null;
                const r = (rotulo ?? el).getBoundingClientRect();
                const visivel = r.width > 0 && r.height > 0 && estilo.visibility !== "hidden";
                return visivel && (r.width < 24 || r.height < 24);
              })
              .map((el) => el.outerHTML.slice(0, 80)),
        );
        expect(pequenos, "alvos menores que 24 × 24 px (WCAG 2.5.8)").toEqual([]);
      });
    }

    for (const tema of ["light", "dark"] as const) {
      test(`tema ${tema}: sem violação grave de acessibilidade`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: tema });
        await page.goto(rota);
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        const graves = violations
          .filter((v) => v.impact === "serious" || v.impact === "critical")
          .map((v) => `${v.id}: ${v.help} (${v.nodes.length}x)`);
        expect(graves).toEqual([]);
      });
    }

    if (REGRESSAO.includes(nome)) {
      for (const largura of [390, 1440]) {
        test(`${largura}px: igual à referência`, async ({ page }) => {
          // A primeira execução cria a referência. Gere-a no mesmo sistema do CI.
          await page.setViewportSize({ width: largura, height: 900 });
          await page.emulateMedia({ reducedMotion: "reduce" });
          await page.goto(rota);
          await expect(page).toHaveScreenshot(`${nome}-${largura}.png`, { fullPage: true });
        });
      }
    }
  });
}
