# Testes Automatizados – Página de Certificação

Testes automatizados desenvolvidos para a página:

https://qualidade.apprbs.com.br/certificacao

Este projeto faz parte de um **teste técnico solicitado pela empresa Rubeus** durante um processo seletivo.

---

# Ferramenta utilizada

- Playwright

---

# Como executar o projeto

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd <nome-do-repositorio>
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Instalar os navegadores do Playwright

```bash
npx playwright install
```

### 4. Executar os testes

```bash
npx playwright test
```

### 5. Executar os testes com interface visual (opcional)

```bash
npx playwright test --ui
```

---

# Cenários Automatizados

## 1. Botões "Saiba mais"

Valida se os botões **"Saiba mais"** da página executam alguma ação ao serem clicados.

**Comportamento atual identificado**

- Nenhum dos botões executa ação ao clique.

**Comportamento esperado**

- Cada botão deve redirecionar o usuário para uma página com mais informações sobre o curso.

---

## 2. Botão "Quero me certificar"

Valida se o botão **"Quero me certificar"** localizado no final da página redireciona para o destino correto.

**Comportamento atual identificado**

- O botão redireciona para a página inicial do Google.

**Comportamento esperado**

- O botão deve direcionar o usuário para a página relacionada ao processo de certificação.

---

## 3. Ícone do YouTube

Valida se o ícone que representa o **YouTube** redireciona o usuário para a página correta da plataforma.

**Comportamento atual identificado**

- Ao clicar no ícone, o usuário é redirecionado para o **TikTok**.

**Comportamento esperado**

- O ícone deve redirecionar para a página correspondente no **YouTube**.

---

## 4. Envio do formulário

Valida se o formulário permite envio após o preenchimento dos campos obrigatórios.

**Comportamento atual identificado**

- Após preencher os campos e tentar avançar no formulário, é exibida a mensagem:

> "É necessário informar a base legal"

impedindo a continuação do processo.

**Problema identificado**

- O campo **"base legal"** não está presente no formulário para preenchimento.

**Comportamento esperado**

- O formulário deve permitir o envio quando todos os campos obrigatórios forem preenchidos corretamente.

---

# Limitação encontrada na automação

Durante a automação do fluxo de envio do formulário foi identificado um problema no botão **"Avançar"**.

O botão está implementado utilizando um `onclick` que dispara um evento `ondblclick`, conforme o trecho abaixo:

```
<button
id="rbBtnNext"
name="rbBtnNext"
type="button"
ondblclick="ActionsForm.goToNextStage(0, this.parentElement.parentElement.parentElement)"
onclick="this.ondblclick()">
```

Devido a essa implementação, o botão **não responde corretamente às interações simuladas pelo Playwright**, impedindo que o clique seja executado de forma consistente durante a automação.

Por esse motivo, **não foi possível concluir a automação completa do envio do formulário**, sendo possível apenas validar o comportamento até a tentativa de avanço no formulário.

---

# Conclusão

Durante os testes foram identificados problemas funcionais que impactam diretamente a experiência do usuário, como:

- Botões que não executam ação.
- Redirecionamento incorreto.
- Redirecionamento incorreto do ícone do YouTube.
- Validação de campo obrigatório inexistente.
- Implementação de evento no botão que dificulta a automação do fluxo.

Esses pontos indicam inconsistências na implementação da interface e nas regras de validação do formulário.
