# Controle de versões — Automação Web (Cypress)

## WEB-QA 1.1.3 — porta configurável da fixture (20/12/2026)

- O Cypress usa a URL base configurada para a fixture. O padrão local é a porta 3010, e os quatro cenários do CI usam a porta 3011.
- Com `PORT=0`, o processo imprime a porta escolhida pelo sistema. WEB-T07 verifica esse endereço com uma requisição ao endpoint de saúde.
- O [CI da main](https://github.com/DanieldeAlmeida2024/Bootcamp.Automation.Web/actions/runs/50685499606) aprovou os oito testes Node e os quatro cenários Electron na porta 3011 após o [merge](https://github.com/DanieldeAlmeida2024/Bootcamp.Automation.Web/commit/a278b94689d714b37a03e36b9c145081c91b73e1). Na revisão local, os mesmos quatro cenários passaram na porta padrão e em uma porta efêmera.

## WEB-QA 1.1.2 — runtime das ações do CI (11/12/2026)

- Checkout 7.0.1 e setup-node 7.2.0 executam em Node.js 24. O workflow instala Node.js 22 para a fixture, os testes HTTP e os quatro cenários Cypress em Electron.

## WEB-QA 1.1.1 — validação do formulário (11/12/2026)

- O formulário verifica campos obrigatórios e o formato do e-mail antes da comparação de credenciais fictícias. A mensagem indica a correção necessária e o primeiro campo inválido recebe foco.
- Os casos WEB-E02 e WEB-E03 cobrem a validação no navegador e a nova tentativa no mesmo formulário.
- A validação local passou com sete testes HTTP em Node.js e quatro cenários Cypress em Electron.

## WEB-QA 1.1.0 — 14/11/2026

- `node_modules/` removido do índice Git na revisão atual; código de testes, package.json e lockfile preservados.
- CI reforçada contra reintrodução de dependências e continua reconstruindo Cypress com `npm ci`.
- Regressões HTTP adicionais para método inesperado, arquivos ocultos e cache.
- Mantida a fixture sintética de login e as credenciais educacionais, sem integração com autenticação real.
- Execuções Cypress/Node só devem ser declaradas aprovadas após GitHub Actions.

### Escopo da limpeza

A remoção vale para as árvores atuais e os novos clones. Arquivos podem permanecer em commits antigos; não foi realizado `git filter-repo`, rebase ou exclusão de histórico.

## Reconciliação documental — 14/11/2026

- Recuperada a especificação específica, matriz de casos e dois diagramas UML da branch documental de 11/11/2026.
- Os novos arquivos foram adicionados **sem substituir** os documentos atuais de requisitos, arquitetura, testes e versão, que incluem correções de código e CI posteriores.
- Os documentos antigos receberam ressalva de escopo histórico; a evidência atual de execução continua no GitHub Actions e em `docs/PLANO_TESTES.md`.
