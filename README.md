# Find a Friend API

Base de uma API REST para adoção de animais, escrita em TypeScript com Fastify e Zod.

## Estado atual

A aplicação responde a `GET /health`. Cadastro de organizações e animais, autenticação, busca por cidade e filtros são o escopo do desafio. A estrutura de banco está no repositório e os fluxos de adoção ainda precisam ser implementados. O script `npm test` informa que não há testes configurados.

## Executar localmente

Use Node.js 20+ e npm. Copie o exemplo e preencha as variáveis solicitadas em [src/env/](src/env/).

```bash
npm ci
cp .env-example .env
npm run start:dev
```

Consulte `/health` na porta configurada em `PORT`. Os comandos `npm run build` e `npm start` compilam e executam o código compilado, respectivamente.

[Aplicação HTTP](src/app.ts) · [Inicialização do servidor](src/server.ts) · [Configuração do banco local](docker-compose.yml)
