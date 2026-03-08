import { test, expect } from "@playwright/test";
import CertificacaoPage from "../pages/CertificacaoPage.js";

test("Deve permitir envio do formulário após preencher os campos obrigatórios", async ({
  page,
}) => {
  const certificacao = new CertificacaoPage(page);

  await certificacao.goto();

  await certificacao.preencherFormulario(
    "Teste QA",
    "54999999999",
    "teste@email.com",
  );

  await expect(certificacao.botaoEnviarFormulario).toBeEnabled();

  await certificacao.enviarFormulario();

  const erroBaseLegal = page.getByText("É necessário informar a base legal");

  await expect(erroBaseLegal).not.toBeVisible({ timeout: 3000 });
});
