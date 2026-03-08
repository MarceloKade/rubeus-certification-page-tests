import { Page, Locator, expect } from "@playwright/test";

export default class CertificacaoPage {
  readonly page: Page;

  readonly botaoSaibaMais: Locator;
  readonly botaoQueroMeCertificar: Locator;
  readonly iconeYoutube: Locator;
  readonly botaoEnviarFormulario: Locator;

  readonly inputNome: Locator;
  readonly inputTelefone: Locator;
  readonly inputEmail: Locator;

  constructor(page: Page) {
    this.page = page;

    this.botaoSaibaMais = page.getByText("Saiba mais");

    this.botaoQueroMeCertificar = page
      .getByRole("link", { name: /quero me certificar/i })
      .last();

    this.inputNome = page.locator('input[name="pessoa.nome"]');
    this.inputTelefone = page.locator('input[name="pessoa.telefonePrincipal"]');
    this.inputEmail = page.locator('input[name="pessoa.emailPrincipal"]');
    this.botaoEnviarFormulario = page.locator(
      'button#rbBtnNext[name="rbBtnNext"][type="button"]',
    );

    this.iconeYoutube = page.locator("#ifpwp7");
  }

  async goto() {
    await this.page.goto("https://qualidade.apprbs.com.br/certificacao");
  }

  async clicarSaibaMais() {
    await expect(this.botaoSaibaMais.first()).toBeVisible();
    await this.botaoSaibaMais.first().click();
  }

  async clicarQueroMeCertificar() {
    await expect(this.botaoQueroMeCertificar).toBeVisible();
    await this.botaoQueroMeCertificar.click();
  }

  async clicarIconeYoutube() {
    await expect(this.iconeYoutube).toBeVisible();
    await this.iconeYoutube.click();
  }

  async preencherFormulario(nome: string, telefone: string, email: string) {
    await expect(this.inputNome).toBeVisible();

    await this.inputNome.fill(nome);
    await this.inputTelefone.fill(telefone);
    await this.inputEmail.fill(email);

    await this.page.keyboard.press("Tab");
  }

  async enviarFormulario() {
    await expect(this.botaoEnviarFormulario).toBeVisible();
    await this.botaoEnviarFormulario.dblclick();
  }
}
