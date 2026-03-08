import { test, expect } from "@playwright/test";
import CertificacaoPage from "../pages/CertificacaoPage.js";

test("Deve redirecionar para a página de certificação ao clicar em Quero me certificar", async ({
  page,
  context,
}) => {
  const certificacao = new CertificacaoPage(page);

  await certificacao.goto();

  const [novaPagina] = await Promise.all([
    context.waitForEvent("page"),
    certificacao.clicarQueroMeCertificar(),
  ]);

  await novaPagina.waitForLoadState();

  await expect(novaPagina).toHaveURL(/rubeus/);
});
