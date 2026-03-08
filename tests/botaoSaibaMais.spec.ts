import { test, expect } from "@playwright/test";
import CertificacaoPage from "../pages/CertificacaoPage.js";

test("Deve executar alguma ação ao clicar em Saiba Mais", async ({
  page,
  context,
}) => {
  const certificacao = new CertificacaoPage(page);

  await certificacao.goto();

  const urlAntes = page.url();

  const paginasAntes = context.pages().length;

  await certificacao.clicarSaibaMais();

  await page.waitForTimeout(2000);

  const urlDepois = page.url();

  const paginasDepois = context.pages().length;

  const mudouURL = urlDepois !== urlAntes;

  const abriuModal = await page
    .locator('[role="dialog"]')
    .isVisible()
    .catch(() => false);

  const abriuNovaAba = paginasDepois > paginasAntes;

  expect(mudouURL || abriuModal || abriuNovaAba).toBeTruthy();
});
