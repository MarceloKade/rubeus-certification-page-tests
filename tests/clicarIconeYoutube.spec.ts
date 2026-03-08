import { test, expect } from "@playwright/test";
import CertificacaoPage from "../pages/CertificacaoPage.js";

test("Botão do YouTube deve redirecionar para o YouTube", async ({
  page,
  context,
}) => {
  const certificacao = new CertificacaoPage(page);

  await certificacao.goto();

  const [novaPagina] = await Promise.all([
    context.waitForEvent("page"),
    certificacao.clicarIconeYoutube(),
  ]);

  await novaPagina.waitForLoadState();

  await expect(novaPagina).toHaveURL(/youtube/);
});
