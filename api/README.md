# Nutri API

API REST (Express + TypeScript + Prisma + PostgreSQL) da fatia vertical do nutricionista: login, carteira, biomarcadores e ações de IA (Claude).

Base URL local: `http://localhost:9000`

Contrato HTTP: [Endpoints](#endpoints) e [Status HTTP](#status-http-contrato) nesta página  
Arquitetura: [`ARCHITECTURE.md`](./ARCHITECTURE.md)

---

## Pré-requisitos

- Docker + Docker Compose **ou** Node 22+ e PostgreSQL
- (Opcional) chave Anthropic em `LLM_API_KEY` para testar IA

---

## Rodar com Docker (recomendado)

Na **raiz do monorepo** (`nutri-app/`):

```bash
cp api/.env.example api/.env
# Preencha LLM_API_KEY se quiser IA

docker compose up --build
```

> O Compose sobe `db` + `api` na porta **9000**.

- API: http://localhost:9000
- Postgres: porta `5432` (usuário/senha/db conforme `.env` / compose)

No boot o container aplica migrate, roda o seed e sobe o server.

Smoke:

```bash
curl http://localhost:9000/api/health
# {"status":"ok"}
```

Parar:

```bash
docker compose down
```

---

## Rodar local (sem container da API)

1. Suba só o banco:

```bash
# na raiz
docker compose up db -d
```

2. Configure `api/.env` a partir de [`.env.example`](./.env.example), com `DATABASE_URL` em **`localhost`** (não `db`):

```env
DATABASE_URL=postgresql://nutri:nutri_secret_change_me@localhost:5432/nutri_whitelabel?schema=public
PORT=9000
JWT_SECRET=change_me_to_a_long_random_string
JWT_EXPIRES_IN=8h
AI_ACTIONS_ENABLED=true
LLM_API_KEY=
LLM_MODEL=claude-haiku-4-5-20251001
```

3. Instale e suba:

```bash
cd api
npm install
npm run prisma:generate
npm run db:setup     # migrate + seed
npm run dev
```

Testes:

```bash
npm test
```

---

## Credenciais demo (seed)

| Campo  | Valor            |
| ------ | ---------------- |
| E-mail | `nutri@demo.com` |
| Senha  | `Nutri@123`      |

Seed cria 42 pacientes (5 favoritos), cada um com 3–6 biomarcadores (glicemia, HbA1c, colesterol, vitamina D, TSH etc.). Rodar o seed de novo zera e recria os dados.

---

## Autenticação

Rotas protegidas exigem header:

```http
Authorization: Bearer <token>
```

Obtenha o token em `POST /api/auth/login`.

---

## Endpoints

| Método  | Path                           | Auth | Descrição                                                   |
| ------- | ------------------------------ | ---- | ----------------------------------------------------------- |
| `GET`   | `/api/health`                  | Não  | Liveness                                                    |
| `POST`  | `/api/auth/login`              | Não  | Login → JWT + nutricionista                                 |
| `GET`   | `/api/patients`                | Sim  | Carteira do nutricionista (favoritos primeiro, depois nome) |
| `GET`   | `/api/patients/:id`            | Sim  | Detalhe + biomarcadores                                     |
| `PATCH` | `/api/patients/:id`            | Sim  | Atualiza `favorite`                                         |
| `POST`  | `/api/patients/:id/ai-actions` | Sim  | Gera ações via Claude                                       |
| `GET`   | `/api/feature-flags`           | Sim  | Kill switch / status da IA                                  |

### Status HTTP (contrato)

| Situação                                            | Status                                                     |
| --------------------------------------------------- | ---------------------------------------------------------- |
| Sucesso                                             | `200`                                                      |
| Body/params inválidos (Zod)                         | `400` — `{ "error": "Validation failed", "details": ... }` |
| Sem JWT / inválido / expirado                       | `401`                                                      |
| Paciente de outro nutricionista                     | `403`                                                      |
| Recurso inexistente                                 | `404`                                                      |
| IA off / sem chave / falha Claude / output inválido | `503` (sem mock)                                           |
| Erro inesperado                                     | `500`                                                      |

---

## Exemplos curl

### Health

```bash
curl http://localhost:9000/api/health
```

### Login

```bash
curl -s -X POST http://localhost:9000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"nutri@demo.com","password":"Nutri@123"}'
```

Resposta (formato):

```json
{
  "token": "<jwt>",
  "nutritionist": { "id": "...", "email": "nutri@demo.com", "name": "..." }
}
```

### Listar pacientes

```bash
TOKEN=<cole_o_jwt>

curl -s http://localhost:9000/api/patients \
  -H "Authorization: Bearer $TOKEN"
```

Resposta (formato): `{ "data": [ { "id", "name", "email", "birthDate", "gender", "avatarUrl", "favorite", "notes", ... } ] }`

### Detalhe

```bash
curl -s http://localhost:9000/api/patients/<PATIENT_ID> \
  -H "Authorization: Bearer $TOKEN"
```

### Favoritar

```bash
curl -s -X PATCH http://localhost:9000/api/patients/<PATIENT_ID> \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"favorite":true}'
```

### Feature flags

```bash
curl -s http://localhost:9000/api/feature-flags \
  -H "Authorization: Bearer $TOKEN"
```

Exemplo:

```json
{
  "ai_actions_enabled": true,
  "ai_provider_configured": false
}
```

### Ações de IA

Requer `AI_ACTIONS_ENABLED=true` **e** `LLM_API_KEY` preenchida. Caso contrário → `503`.

```bash
curl -s -X POST http://localhost:9000/api/patients/<PATIENT_ID>/ai-actions \
  -H "Authorization: Bearer $TOKEN"
```

Resposta (formato):

```json
{
  "actions": [{ "title": "...", "description": "...", "priority": "high" }]
}
```

`priority` ∈ `high` | `medium` | `low`. Output do LLM é validado com Zod antes de responder — inválido → `503`.

---

## Variáveis de ambiente

Ver [`.env.example`](./.env.example):

| Variável                        | Uso                                                            |
| ------------------------------- | -------------------------------------------------------------- |
| `PORT`                          | Porta HTTP (default `9000`)                                    |
| `DATABASE_URL`                  | Postgres (Prisma)                                              |
| `JWT_SECRET` / `JWT_EXPIRES_IN` | Assinatura e validade do token                                 |
| `AI_ACTIONS_ENABLED`            | Kill switch de IA — default `true`; desliga com `false` ou `0` |
| `LLM_API_KEY` / `LLM_MODEL`     | Claude / Anthropic (nunca no app)                              |

---

## Camadas

```
Route → Controller (Zod + HTTP) → Service (negócio + Claude) → Repository (Prisma) → PostgreSQL
```

Sem marca no backend. White-label é concern do mobile.
