# 🧪 BDD Automation Lab

![Cypress](https://img.shields.io/badge/Cypress-17202C?style=flat-square&logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Cucumber](https://img.shields.io/badge/Cucumber-23D96C?style=flat-square&logo=cucumber&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![Slack](https://img.shields.io/badge/Slack-4A154B?style=flat-square&logo=slack&logoColor=white)

## 📌 Sobre o projeto

Projeto prático de automação de testes End-to-End (E2E), desenvolvido durante os estudos de BDD com Cypress e Gherkin na QAzando.

O projeto tem como objetivo aprimorar conhecimentos em qualidade de software, automação de testes, desenvolvimento orientado a comportamento, integração contínua e monitoramento de execuções automatizadas.

**Aplicação utilizada:** https://automationpratice.com.br/

## 🎯 Objetivos

- Aplicar conceitos de Behavior Driven Development (BDD).
- Escrever cenários de teste utilizando Gherkin.
- Implementar testes automatizados com Cypress e Cucumber.
- Organizar o código utilizando Page Objects.
- Gerar massas de dados dinâmicas com Faker.
- Implementar integração contínua com GitHub Actions.
- Monitorar execuções com Cypress Cloud e Slack.

## 🛠️ Tecnologias e ferramentas

| Tecnologia | Finalidade |
|---|---|
| JavaScript | Linguagem de programação |
| Cypress | Automação de testes E2E |
| Gherkin | Descrição dos cenários de teste |
| Cucumber Preprocessor | Integração entre Gherkin e Cypress |
| Esbuild | Processamento dos arquivos de teste |
| Faker | Geração de massas de dados |
| Page Objects | Organização e reutilização do código |
| Git e GitHub | Controle de versão |
| GitHub Actions | Integração contínua |
| Cypress Cloud | Monitoramento das execuções |
| Slack | Notificações dos resultados |

## 📋 Cobertura de testes

### Login

- Login com campo e-mail vazio.
- Login com campo senha vazio.
- Login com sucesso.

### Cadastro de usuários

- Campo nome vazio.
- Campo e-mail vazio.
- Campo e-mail inválido.
- Campo senha vazia.
- Campo senha inválida.
- Cadastro de usuário com sucesso.

### Integração BDD

- Validação da integração entre Cypress, Gherkin e Cucumber.

| Funcionalidade | Cenários |
|---|---:|
| Login | 3 |
| Cadastro de usuários | 6 |
| Integração BDD | 1 |
| **Total** | **10** |

## 📂 Estrutura do projeto

```text
bdd-automation-lab/
├── .github/
│   └── workflows/
│       ├── cypress-pipeline.yml
│       └── cypress-scheduled.yml
├── cypress/
│   ├── e2e/
│   │   └── features/
│   │       ├── login.feature
│   │       ├── register_user.feature
│   │       └── validacao.feature
│   └── support/
│       ├── pages/
│       │   ├── home_page.js
│       │   ├── login_page.js
│       │   └── register_user_page.js
│       ├── step_definitions/
│       │   ├── login_steps.js
│       │   ├── register_user_steps.js
│       │   └── validacao.js
│       ├── commands.js
│       └── e2e.js
├── .cypress-cucumber-preprocessorrc.json
├── .gitignore
├── cypress.config.js
├── package-lock.json
├── package.json
└── README.md
```

Os diretórios de relatórios e evidências são gerados durante as execuções e não são versionados.

## 🧩 Arquitetura de automação

O projeto utiliza a separação de responsabilidades entre Features, Step Definitions e Page Objects.

- **Features:** descrevem os comportamentos esperados utilizando Gherkin.
- **Step Definitions:** implementam os passos dos cenários e gerenciam os dados de teste.
- **Page Objects:** centralizam seletores, ações e validações da interface.

Essa organização favorece a reutilização de código, a legibilidade e a manutenção dos testes.

## 🎲 Massa de dados

O Faker é utilizado para gerar nomes, e-mails e senhas nos cenários positivos.

No cenário de login com sucesso, o cadastro do usuário é realizado como pré-condição, permitindo reutilizar as credenciais geradas sem depender da execução de outros cenários.

Os cenários negativos utilizam dados controlados para validar comportamentos específicos da aplicação.

## 🚀 Instalação

### Pré-requisitos

- Node.js compatível com as dependências do projeto.
- npm.
- Git.

### Clonar o repositório

```bash
git clone https://github.com/Natalia-Gomes07/bdd-automation-lab.git
```

### Acessar o diretório

```bash
cd bdd-automation-lab
```

### Instalar as dependências

```bash
npm ci
```

## ▶️ Execução dos testes

Executar todos os testes pelo terminal:

```bash
npm test
```

Abrir a interface do Cypress:

```bash
npm run test:open
```

Executar uma Feature específica:

```bash
npx cypress run --spec "cypress/e2e/features/login.feature"
```

## 📊 Relatórios

O projeto utiliza o relatório HTML nativo do Cucumber Preprocessor, apresentando os resultados organizados por Features, Scenarios e Steps.

Após a execução dos testes pelo terminal, o relatório é disponibilizado em:

```text
reports/cucumber-report.html
```

Nas execuções pelo GitHub Actions, o relatório é disponibilizado como artefato, com retenção configurada para 30 dias.

O upload é configurado para ser executado mesmo quando os testes falham, desde que o relatório tenha sido gerado.

## ⚙️ Integração contínua e monitoramento

### GitHub Actions

O projeto possui dois workflows:

| Workflow | Finalidade |
|---|---|
| Cypress BDD Pipeline | Execução automática em pushes e pull requests direcionados à main |
| Cypress BDD Scheduled | Execução agendada e manual dos testes |

### Cypress Cloud

As execuções realizadas pelos workflows são registradas no Cypress Cloud, permitindo acompanhar os resultados e o histórico dos testes.

A Record Key é armazenada nos Secrets do GitHub, evitando a exposição de credenciais no código-fonte.

### Execução agendada

O workflow está configurado para executar os testes de segunda a sexta-feira, às 20h15, no horário de Brasília.

A execução manual também está disponível por meio do GitHub Actions e foi validada com sucesso.

### Slack

A integração com o Cypress Cloud permite receber notificações das execuções automatizadas em um canal dedicado ao projeto.

## ✅ Validações realizadas

- Execução local dos 10 cenários.
- Execução automatizada pelo GitHub Actions.
- Geração e disponibilização do relatório HTML.
- Simulação de falha controlada no pipeline.
- Disponibilização do relatório durante uma execução com falha.
- Restauração do cenário e recuperação do pipeline.
- Registro das execuções no Cypress Cloud.
- Execução manual do workflow agendado.
- Recebimento de notificações no Slack.

A execução manual do workflow agendado foi validada com sucesso. A confirmação do disparo automático pelo CRON permanece pendente, apesar da revisão das configurações e do ajuste do horário de execução.

## 🔎 Limitações conhecidas

Durante os testes exploratórios, foi identificado que a aplicação permite realizar login com um e-mail não cadastrado.

Por esse motivo, os cenários automatizados validam os comportamentos e mensagens apresentados pela interface, mas não comprovam uma autenticação efetiva nem a persistência dos usuários cadastrados.

## 📚 Aprendizados

- BDD, Gherkin e Cucumber.
- Automação de testes funcionais.
- Parametrização e reutilização de código.
- Independência dos cenários de teste.
- Geração de massas de dados dinâmicas.
- Versionamento utilizando branches e Pull Requests.
- Integração contínua e monitoramento.
- Tratamento de falhas em pipelines.
- Proteção de credenciais.

## 👩‍💻 Autora

**Natália Gomes**

Projeto desenvolvido para fins educacionais e aprimoramento de habilidades em qualidade de software e automação de testes.

[LinkedIn](https://www.linkedin.com/in/nat%C3%A1lia-gomes-902a22263/) | [GitHub](https://github.com/Natalia-Gomes07)