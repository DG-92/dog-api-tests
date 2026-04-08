# Dog API  Tests

Este projeto contém testes automatizados para validar os principais endpoints da [Dog API](https://dog.ceo/dog-api/documentation) usando Playwright.

## Como executar

1. Instale as dependências:
   ```bash
   npm install

2. Execute todos os testes:
   npx playwright test

3. Gere e visualize o relatório:
npx playwright test --reporter=html
npx playwright show-report

## Estrutura dos testes
GET /breeds/list/all: Verifica se retorna todas as raças.
GET /breed/{breed}/images: Verifica se retorna imagens da raça.
GET /breeds/image/random: Verifica se retorna uma imagem aleatória.

## Pipeline CI (opcional)
Inclua um arquivo .github/workflows/ci.yml para rodar os testes automaticamente no GitHub Actions.