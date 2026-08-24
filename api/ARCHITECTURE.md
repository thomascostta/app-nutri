# API — Arquitetura

API REST (Node.js + Express + TypeScript + Prisma) para a fatia vertical do **app do nutricionista**: autenticação, carteira de pacientes, biomarcadores e ações geradas por IA (Claude). Porta **9000**. Neutra de marca — white-label é concern do mobile.

---

## Princípios

1. **Camadas rígidas:** Route → Controller → Service → Repository → PostgreSQL.
2. **Controller fino:** só HTTP (status, parse Zod de params/body). Sem regra de negócio.
3. **Service:** regras de domínio, orquestração e LLM.
4. **Repository:** acesso a dados via Prisma. Sem regra de negócio.
5. **Sem marca no backend:** nenhum token visual, brand id ou design system aqui.
6. **Segredos fora do Git:** `LLM_API_KEY`, `JWT_SECRET` só em `.env` (ver `.env.example`).

---

## Estrutura de pastas

```
api/
├── prisma/
│   ├── schema.prisma           # Nutritionist / Patient / Biomarker
│   ├── migrations/
│   └── seed.ts                 # nutri@demo.com / Nutri@123 + 42 pacientes
├── src/
│   ├── app.ts                  # createApp(): helmet, cors, json 1mb, rotas, errorHandler
│   ├── server.ts               # dotenv + loadEnv + listen :PORT
│   ├── config/
│   │   ├── env.ts              # Zod env schema + cache (loadEnv / resetEnvCache)
│   │   └── prisma.ts           # PrismaClient singleton
│   ├── middlewares/
│   │   ├── auth.middleware.ts  # Bearer JWT → req.auth { sub, email }
│   │   └── error.middleware.ts # ZodError → 400; AppError → statusCode; resto → 500
│   ├── routes/                 # auth, patients, feature-flags, health
│   ├── controllers/            # auth, patients, feature-flags
│   ├── services/               # auth, patients, feature-flag, ai-actions
│   ├── repositories/           # nutritionists, patients (Prisma)
│   ├── schemas/                # Zod: auth, patient, ai-actions
│   └── utils/
│       ├── errors.ts           # AppError + subclasses tipadas
│       └── mappers.ts          # Prisma → DTO (datas em ISO)
├── tests/
│   ├── feature-flag.service.test.ts
│   └── schemas.test.ts
├── .env.example
├── Dockerfile                  # multi-stage: base / development / production
├── vitest.config.ts
├── tsconfig.json               # strict
└── package.json
```

`docker-compose.yml` fica na **raiz do monorepo** (sobe `db` + `api`).

---

## Fluxo de uma requisição

```
HTTP → Route → Middleware (JWT se protegida)
           → Controller (Zod + status)
           → Service (regras + LLM)
           → Repository (Prisma)
           → PostgreSQL
```

| Camada | Responsabilidade | Não faz |
| --- | --- | --- |
| Route | Path, verbo, middleware | Validar body, chamar Prisma |
| Controller | Parse Zod, chamar Service, `res.status().json()` | Regra de negócio, prompt LLM |
| Service | Auth, ownership, favorito, flags, Claude | `res.status`, SQL cru |
| Repository | CRUD Prisma | Decidir se IA está ligada |

Erros sobem via `next(err)` até o `errorHandler` — Controllers não montam resposta de erro.

---

## Endpoints

| Método | Path | Auth | Resposta |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | Não | `{ token, nutritionist: { id, email, name } }` |
| GET | `/api/patients` | Sim | `{ data: Patient[] }` (favoritos primeiro, depois nome asc) |
| GET | `/api/patients/:id` | Sim | Patient + `biomarkers[]` (measuredAt desc) |
| PATCH | `/api/patients/:id` | Sim | Patient atualizado — body `{ favorite: boolean }` (update otimista no mobile) |
| POST | `/api/patients/:id/ai-actions` | Sim | `{ actions: [{ title, description, priority }] }` |
| GET | `/api/feature-flags` | Sim | `{ ai_actions_enabled, ai_provider_configured }` |
| GET | `/api/health` | Não | `{ status: "ok" }` (liveness) |

### Status HTTP (contrato)

| Situação | Status |
| --- | --- |
| Sucesso | 200 |
| Body/params inválidos (Zod) | 400 — `{ error, details: zod.flatten() }` |
| Sem / inválido / expirado JWT (ou nutricionista do token não existe mais) | 401 |
| JWT ok, paciente de outro nutricionista | 403 |
| Paciente inexistente | 404 |
| Flag off / sem `LLM_API_KEY` / falha Claude / output LLM inválido | **503** — **sem mock de resposta IA** |
| Erro inesperado | 500 |

**Ownership** (`PatientsService.getOwnedEntity`): inexistente → **404**; de outro nutricionista → **403**. Ordem: 404 antes de 403.

### Erros de domínio

`AppError(message, statusCode, details?)` em `utils/errors.ts`: `BadRequestError` 400, `UnauthorizedError` 401, `ForbiddenError` 403, `NotFoundError` 404, `AiUnavailableError` 503. O `errorHandler` mapeia `ZodError` → 400, `AppError` → `statusCode`, resto → 500 (com `console.error`).

---

## Feature flags e kill switch de IA

Fonte da verdade: env, lido pelo `FeatureFlagService` (sem persistência).

```
GET /api/feature-flags   (autenticada)
→ { "ai_actions_enabled": boolean, "ai_provider_configured": boolean }
```

- `ai_actions_enabled`: `AI_ACTIONS_ENABLED` — **default true**; só desliga com `"false"` ou `"0"`.
- `ai_provider_configured`: `LLM_API_KEY` não vazia.
- `isAiEnabled()` = ambos true; caso contrário `AiActionsService.generate` lança `AiUnavailableError` → **503** e o mobile esconde o CTA.

IA **somente no Service**. Chave **nunca** no mobile nem no commit.

---

## IA (Claude / Anthropic)

- SDK: `@anthropic-ai/sdk`, encapsulado em `AiActionsService`. Modelo via `LLM_MODEL` (default `claude-haiku-4-5-20251001`), `max_tokens: 1024`.
- Input: paciente + biomarcadores (nome, valor, unidade, referências) do Repository; prompt pede **3 ações em JSON, pt-BR**.
- Output: `extractJson` tolera cerca ` ```json ` e texto ao redor; depois **`aiActionsResponseSchema.safeParse`** obrigatório — não confiar no texto bruto do LLM.
- Parse falhou ou provedor falhou → `AiUnavailableError` → **503**; **sem fallback fictício** de texto clínico.

```
PatientsController.aiActions
  → PatientsService.getOwnedEntity(nutriId, id)   // 404 / 403
  → AiActionsService.generate(patient)
      → FeatureFlagService.isAiEnabled()          // false → 503
      → Claude + extractJson + Zod.safeParse      // falha → 503
  → { actions: [...] }
```

---

## Autenticação

- Senha: hash com **bcrypt** (seed grava hash; nunca plain text no banco).
- Login: email (lowercased) + senha → `bcrypt.compare` → JWT `{ sub: id, email }` assinado com `JWT_SECRET`, `expiresIn` = `JWT_EXPIRES_IN` (default `8h`). Credencial errada → 401 com mensagem genérica.
- Rotas protegidas: `authMiddleware` exige `Authorization: Bearer <token>`, verifica assinatura **e** expiração, popula `req.auth`.
- `GET /api/patients` revalida que o nutricionista do token ainda existe → senão 401.
- Escopo: um nutricionista vê só a própria carteira; violação de ownership → **403**.
- Seed demo: `nutri@demo.com` / `Nutri@123`.

---

## Modelo de dados

```
Nutritionist 1──* Patient 1──* Biomarker     (onDelete: Cascade)
```

- **Nutritionist:** email único, passwordHash, name.
- **Patient:** name, email?, birthDate? (`@db.Date`), gender (enum `F`/`M`), avatarUrl?, favorite (default false), notes?. Index em `nutritionistId`.
- **Biomarker:** name, value (Float), unit, referenceMin?/referenceMax?, measuredAt. Index em `patientId`.
- Mappers (`utils/mappers.ts`) convertem datas para ISO (`birthDate` como `YYYY-MM-DD`).
- **Sem** tabela de marca: white-label é build-time no Expo (`EXPO_PUBLIC_BRAND`).
- Seed: 42 pacientes (5 favoritos), 3–6 biomarcadores cada (glicemia, HbA1c, colesterol, vitamina D, TSH etc.).

---

## Config / env

`config/env.ts` valida `process.env` com Zod no boot (falha = crash com fieldErrors) e cacheia:

| Var | Regra |
| --- | --- |
| `PORT` | number, default 9000 |
| `NODE_ENV` | development / test / production |
| `DATABASE_URL` | obrigatória |
| `JWT_SECRET` | min 8 chars |
| `JWT_EXPIRES_IN` | default `8h` |
| `AI_ACTIONS_ENABLED` | default true; `"false"`/`"0"` desliga |
| `LLM_API_KEY` | opcional; vazia = IA indisponível |
| `LLM_MODEL` | default `claude-haiku-4-5-20251001` |

`resetEnvCache()` existe para os testes (`vi.stubEnv`).

---

## SOLID (aplicado)

| Princípio | Como |
| --- | --- |
| S | Controller ≠ Service ≠ Repository; um motivo para mudar cada um |
| O | Novo provedor LLM = trocar o adapter interno do `AiActionsService`, sem mudar Controller |
| L | Contratos de Repository estáveis (classes com singleton exportado) |
| I | Services estreitos: `AuthService`, `PatientsService`, `AiActionsService`, `FeatureFlagService` |
| D | Controllers dependem de Services; Services de Repositories — Prisma nunca no Controller |

---

## Convenções de código

| Tipo | Convenção | Exemplo |
| --- | --- | --- |
| Controllers | kebab + `.controller`, classe + singleton | `patients.controller.ts` |
| Services | kebab + `.service` | `ai-actions.service.ts` |
| Repositories | kebab + `.repository` | `patients.repository.ts` |
| Schemas | kebab + `.schema` | `patient.schema.ts` |
| Routes | kebab + `.routes` | `patients.routes.ts` |
| Testes | `*.test.ts` em `tests/` | `feature-flag.service.test.ts` |

TypeScript `strict`. Sem `any`. Erros de domínio tipados mapeados no error middleware. Logs sem dados sensíveis (nunca logar `LLM_API_KEY` nem senha).

---

## Docker

```
docker compose up            # na raiz do monorepo → db (Postgres 16) + api (:9000)
```

- `db`: `postgres:16-alpine`, volume `nutri_pg`, healthcheck `pg_isready`; `api` só sobe com db healthy.
- `api` (target `development`): no boot roda `prisma migrate deploy` + seed + `tsx watch` (hot reload via volumes `src/` e `prisma/`).
- Target `production`: `npm run build` + `migrate deploy` + `node dist/src/server.js`.
- `DATABASE_URL` com host `db` dentro da rede Compose (injetada pelo compose).

Scripts locais: `npm run dev` (tsx watch), `npm run db:setup` (migrate deploy + seed).

---

## Testes (Vitest)

Rodar: `cd api && npm test` (`vitest run`).

| Arquivo | Cobre |
| --- | --- |
| `tests/feature-flag.service.test.ts` | Flag off / key vazia → `isAiEnabled` false; `AiActionsService.generate` lança `AiUnavailableError` (não chama Claude) — via `vi.stubEnv` + `resetEnvCache` |
| `tests/schemas.test.ts` | `loginBodySchema`, `patchPatientBodySchema`, `aiActionsResponseSchema` (casos válidos e inválidos) |

Prioridade: Services + schemas (maior ROI); Controllers ficam finos demais para unitário denso.

---

## Segurança HTTP

Em `app.ts`, antes das rotas:

| Item | Lib / prática |
| --- | --- |
| Headers seguros | `helmet` (defaults) |
| CORS | `cors` aberto em dev (app Expo em rede local) |
| Body | `express.json({ limit: '1mb' })` |
| Senha | `bcrypt` (hash no seed, compare no login) |
| JWT | assinatura + `expiresIn` — token não vive para sempre |
