# API Sistema CCB (NestJS)

API REST para o Sistema CCB, com MySQL e upload de fotos.

## Requisitos

- Node.js 18+
- MySQL (ou use o FreeSQLDatabase já configurado no `.env`)

## Configuração

1. Copie `.env.example` para `.env` e ajuste se necessário (o `.env` já vem preenchido com o banco FreeSQLDatabase).
2. Instale dependências: `npm install`
3. Suba a API: `npm run start:dev`

A API estará em `http://localhost:3001/api`.

## Endpoints

| Recurso | GET | POST | DELETE |
|--------|-----|------|--------|
| `/api/cultos` | Lista | Cria | - |
| `/api/cultos/:id` | Um | - | Remove |
| `/api/fotos` | Lista | Upload (multipart: nome, local, dia, file) | - |
| `/api/fotos/:id` | Um | - | Remove |
| `/api/membros` | Lista | Cria | - |
| `/api/membros/:id` | Um | - | Remove |
| `/api/listas-presenca` | Lista | Cria | - |
| `/api/listas-presenca/:id` | Um | - | - |

As fotos enviadas ficam na pasta `uploads/` e são servidas em `/uploads/:filename`.

## Scripts

- `npm run start:dev` – desenvolvimento com watch
- `npm run build` – build para produção
- `npm run start:prod` – roda o build (`node dist/main.js`)

## Banco de dados

O TypeORM está com `synchronize: true`, então as tabelas são criadas/atualizadas automaticamente ao subir a API. Para referência dos `CREATE TABLE`, veja `database/creates.sql`.
