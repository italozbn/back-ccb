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

## Deploy no Render (Web Service)

Este repositório já está pronto para deploy via Blueprint com o arquivo `render.yaml`.

1. No Render, escolha **New +** > **Blueprint**.
2. Selecione este repositório.
3. Configure as variáveis obrigatórias:
   - `DB_HOST`
   - `DB_PORT` (padrão `3306`)
   - `DB_USER`
   - `DB_PASSWORD`
   - `DB_DATABASE`
4. O health check fica em `GET /api/health`.

### Uploads no Render

- Sem disco persistente, os arquivos em `uploads/` são temporários e podem ser perdidos em restart/redeploy.
- Para persistir uploads, configure `UPLOAD_DIR` para um caminho de disco montado (ex.: `/var/data/uploads`).

## Banco de dados

O TypeORM está com `synchronize: false`, então use migrações/SQL para controlar mudanças de schema. Para referência dos `CREATE TABLE`, veja `database/creates.sql`.
