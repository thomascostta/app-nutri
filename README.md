<p align="center">
  <img src="docs/media/header.png" alt="Nutri White-Label" width="100%" />
</p>

# Nutri White-Label

Monorepo com **app core único white-label** (React Native + Expo) servindo duas marcas, com fatia vertical do **app do nutricionista** (login → carteira → biomarcadores → ações geradas por IA) e API Node.js em camadas.

> Foco em **mobile**. Backend é fino, mas cumpre REST, Docker na porta **9000**, camadas Controller → Service → Repository e Claude (Anthropic) sem chave no commit.

> **Status:** apresentação inicial do projeto. A fatia vertical roda ponta a ponta, mas muita coisa de um app completo ainda não foi implementada — tela de perfil, logout dentro do app, cadastro de pacientes, entre outros. Lista em [Escopo atual e próximos passos](#escopo-atual-e-próximos-passos).

---

## Demo

<p align="center">
  <img src="docs/media/nutri-app.gif" alt="Demo NutriCare e VitaLife" width="100%" />
</p>

<p align="center">
  <a href="docs/media/nutri-app.gif">GIF</a>
  ·
  <a href="docs/media/nutri-app.mp4">MP4</a>
</p>

---

## Stack

| Camada | Tecnologia                                                                                              |
| ------ | ------------------------------------------------------------------------------------------------------- |
| Mobile | React Native 0.86, Expo SDK 57, TypeScript, Expo Router, Zustand, TanStack Query, Axios, FlashList, Zod |
| API    | Node.js, Express, TypeScript, Prisma                                                                    |
| Banco  | PostgreSQL 16                                                                                           |
| IA     | Claude / Anthropic (somente no backend)                                                                 |
| Infra  | Docker Compose (`api` :9000 + `db` :5432)                                                               |

---

## Estrutura do repositório

```
nutri-app/
├── README.md
├── docker-compose.yml          # api :9000 + postgres :5432
├── docs/media/                 # header.png + demo (gif/mp4)
├── api/                        # Express + TS + Prisma
│   ├── ARCHITECTURE.md         # camadas, contrato HTTP, IA, testes
│   ├── README.md               # setup, endpoints, exemplos curl
│   ├── prisma/                 # schema + migrations + seed
│   ├── src/                    # routes | controllers | services | repositories
│   ├── tests/                  # Vitest
│   └── .env.example
└── mobile/
    ├── ARCHITECTURE.md         # pastas, white-label, queries por domínio, offline…
    ├── app.config.ts           # branding por env + OTA
    ├── eas.json                # profiles e canais por marca
    ├── assets/images/          # ícones e splash
    ├── .env.example
    ├── app/                    # Expo Router (rotas finas)
    │   ├── index.tsx           # gate de sessão + unlock biométrico
    │   ├── (auth)/login.tsx
    │   └── (app)/(patients)/index.tsx · [id].tsx
    └── src/
        ├── brands/             # nutricare | vitalife
        ├── theme/              # ThemeProvider, useTheme
        ├── components/         # auth | domain | patients | states | ui
        ├── queries/            # <domínio>/keys · queries · mutations
        ├── services/           # HTTP tipado (Axios)
        ├── schemas/            # Zod (espelham o contrato da API)
        ├── storage/            # KeyValueStorage + adapter MMKV + persister
        ├── stores/             # Zustand (client-state)
        └── hooks/ config/ utils/
```

Detalhes de pastas, white-label, offline e convenções: [mobile/ARCHITECTURE.md](mobile/ARCHITECTURE.md).  
Camadas, endpoints, IA e testes da API: [api/ARCHITECTURE.md](api/ARCHITECTURE.md) · [api/README.md](api/README.md).

---

## Como rodar

### 1. Backend + banco

```bash
cp api/.env.example api/.env
# Preencha LLM_API_KEY se quiser testar IA (Claude)
docker compose up --build
```

- API: `http://localhost:9000`
- Health: `GET /api/health` · demais rotas sob `/api/...`

No boot o container aplica as migrations, roda o seed e sobe o server.

### 2. Mobile (duas marcas)

```bash
cd mobile
cp .env.example .env          # ajuste EXPO_PUBLIC_API_URL conforme o alvo
npm install
npm run start:nutricare       # EXPO_PUBLIC_BRAND=nutricare
# ou
npm run start:vitalife        # EXPO_PUBLIC_BRAND=vitalife
```

`EXPO_PUBLIC_API_URL` depende do dispositivo: emulador Android `http://10.0.2.2:9000`, simulador iOS `http://localhost:9000`, aparelho físico `http://<IP-LAN>:9000`.

Mesmo código; identidades diferentes via `src/brands/` + `ThemeProvider`.

### Credenciais demo (seed)

| Campo  | Valor            |
| ------ | ---------------- |
| E-mail | `nutri@demo.com` |
| Senha  | `Nutri@123`      |

O seed cria 42 pacientes (5 favoritos) com 3–6 biomarcadores cada.

---

## Processo de desenvolvimento

O projeto foi conduzido em modo **spec-driven**: antes de escrever código, escrevi um conjunto de especificações que serviram de contrato e guia de implementação. Elas ficaram em uma pasta `specs/` que não foi versionada, para manter o repositório enxuto — o que era regra virou documentação viva em [mobile/ARCHITECTURE.md](mobile/ARCHITECTURE.md) e [api/ARCHITECTURE.md](api/ARCHITECTURE.md).

| Artefato base                | Papel no desenvolvimento                                                                                                                                                               |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `constitution.md`            | Regras imutáveis: camadas rígidas da API, contrato de erro (`403` ownership / `404` inexistente / `503` IA indisponível, sem mock), white-label apenas no mobile, segredos fora do Git |
| `data-model.md`              | Modelo de dados que originou o `schema.prisma` (nutricionista, paciente, biomarcador)                                                                                                  |
| `openapi.yaml`               | Contrato HTTP como fonte da verdade — os schemas Zod da API e do mobile espelham esse contrato, sem inventar campos                                                                    |
| `features/vertical-slice.md` | Escopo e critérios de aceite da fatia login → carteira → biomarcadores → ações IA                                                                                                      |

---

## Mapa de capacidades → onde está no projeto

| Capacidade                    | Onde                                                                                                      |
| ----------------------------- | --------------------------------------------------------------------------------------------------------- |
| Core único, 2 design systems  | `mobile/src/brands/nutricare`, `mobile/src/brands/vitalife`, `ThemeProvider` (tipografia: Inter em ambas) |
| Marca desacoplada do domínio  | Domínio usa `useTheme()` + `createXStyles(theme)`; zero hardcode de marca em patients                       |
| API tipada                    | `mobile/src/services/` + Zod em `mobile/src/schemas/`                                                     |
| Server-state por domínio      | `mobile/src/queries/<domínio>/` (keys + queries + mutations)                                              |
| Estado / navegação            | Zustand (client) + TanStack Query (server); Expo Router em `app/`                                         |
| Loading / Error / Empty       | `mobile/src/components/states/`                                                                           |
| Lista virtualizada            | FlashList em `mobile/src/components/patients/PatientsScreen/`                                             |
| Feature flag + kill switch IA | `GET /api/feature-flags`; env `AI_ACTIONS_ENABLED`                                                        |
| OTA JS                        | EAS Update — ver seção abaixo                                                                             |
| Capacidade nativa             | Biometria (`expo-local-authentication`) em `mobile/src/hooks/useBiometricUnlock.ts`                       |
| Offline + otimista            | `KeyValueStorage` + `PersistQueryClientProvider`; mutation de favorito                                    |
| REST + camadas                | `api/src/routes                                                                                           | controllers | services | repositories` |
| LLM sem chave no commit       | `LLM_API_KEY` só em `.env` (gitignored)                                                                   |
| Testes mínimos                | `mobile/src/schemas/__tests__/` (Jest) + `api/tests/` (Vitest)                                            |
| Docker :9000                  | `docker-compose.yml`                                                                                      |

---

## Feature flags (sem painel admin)

Flags remotas via API, expostas em `GET /api/feature-flags`:

```json
{ "ai_actions_enabled": true, "ai_provider_configured": false }
```

Kill switch de IA por variável de ambiente:

```bash
# Em api/.env ou no compose
AI_ACTIONS_ENABLED=true   # ou false / 0 para desligar IA
```

**Não há endpoint de escrita** para flags: o toggle é por env + restart da API (`docker compose restart api`). Decisão consciente — sem painel admin no escopo, e flag de kill switch não deve ser mutável por qualquer cliente autenticado.

No mobile, `isAiActionsAvailable()` ([mobile/src/services/feature-flags.service.ts](mobile/src/services/feature-flags.service.ts)) exige `ai_actions_enabled && ai_provider_configured`. Se qualquer um for falso, o CTA de geração é escondido e a tela mostra o card "IA não disponível" — nunca um resultado mockado.

---

## IA (Claude / Anthropic)

- Único provedor: **Claude** (`@anthropic-ai/sdk`), usado só no Service ([api/src/services/ai-actions.service.ts](api/src/services/ai-actions.service.ts)).
- Modelo default: `claude-haiku-4-5-20251001` (`LLM_MODEL`).
- Chave: `LLM_API_KEY` no `.env` da API — **nunca** no app nem no Git.
- IA off, sem chave, falha do Claude ou output que não passa no Zod → **503**, sem mock clínico. A UI esconde/desabilita a geração.
- Obter chave: [Anthropic Console](https://console.anthropic.com/settings/keys).

---

## OTA (EAS Update) — justificativa

**Ferramenta:** Expo **EAS Update**.

**Por quê:** permite publicar novo **bundle JS** sem passar pela review das stores (correções de UI, copy, flags de cliente). Ideal para white-label com canais separados por marca.

**O que não resolve:** mudanças nativas (binário) ainda exigem build de store.

### Wiring (já no repo)

| Peça                                            | Onde                                                                                                                                        |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Profiles de build                               | [mobile/eas.json](mobile/eas.json): `development`, `development-vitalife`, `nutricare`, `vitalife`, `preview-nutricare`, `preview-vitalife` |
| Canais de update                                | `nutricare` e `vitalife` (nos profiles de produção)                                                                                         |
| `EXPO_PUBLIC_BRAND` por profile                 | [mobile/eas.json](mobile/eas.json)                                                                                                          |
| `runtimeVersion` (`appVersion`) + `updates.url` | [mobile/app.config.ts](mobile/app.config.ts)                                                                                                |
| Plugin                                          | `expo-updates`                                                                                                                              |

Publish real não é necessário para rodar o projeto localmente. Para ativar OTA de verdade:

```bash
cd mobile
npm i -g eas-cli                # ou npx eas-cli
eas login
eas init                        # grava projectId; exporte EAS_PROJECT_ID=<uuid>
npm run eas:build:nutricare     # ou eas:build:vitalife
npm run eas:update:nutricare -- --message "fix: copy login"
```

Sem `EAS_PROJECT_ID`, o app desliga updates (`updates.enabled: false`) e segue em modo local/dev normalmente.

---

## Capacidade nativa

Uso de **biometria** (Face ID / Touch ID / biometria Android) via `expo-local-authentication` em [mobile/src/hooks/useBiometricUnlock.ts](mobile/src/hooks/useBiometricUnlock.ts), acionada no cold start quando já existe sessão ([mobile/app/index.tsx](mobile/app/index.tsx)). Falha de autenticação oferece retry; sem hardware ou sem digital cadastrada, o unlock é ignorado.

---

## Offline e update otimista

- Persistência local via TanStack Query Persist + interface `KeyValueStorage` (adapter MMKV trocável, importado só em [mobile/src/storage/mmkv.adapter.ts](mobile/src/storage/mmkv.adapter.ts)).
- Escopo deliberadamente estreito: só as queries da **carteira** são persistidas (`shouldPersistPatientsQuery` em [mobile/src/queries/QueryProvider.tsx](mobile/src/queries/QueryProvider.tsx)), com `maxAge` de 24h alinhado ao `gcTime`. Detalhe de paciente e resultados de IA não são cacheados em disco.
- Sem rede, a carteira renderiza do cache com aviso de dados offline.
- Mutation otimista: favoritar paciente (`PATCH /api/patients/:id`) com snapshot e rollback em erro ([mobile/src/queries/patients/patients.mutations.ts](mobile/src/queries/patients/patients.mutations.ts)).

---

## API (camadas)

```
Route → Controller (Zod + HTTP) → Service (negócio + Claude) → Repository (Prisma) → PostgreSQL
```

### Endpoints

| Método | Path                           | Auth | Uso                           |
| ------ | ------------------------------ | ---- | ----------------------------- |
| GET    | `/api/health`                  | Não  | Liveness                      |
| POST   | `/api/auth/login`              | Não  | Login JWT                     |
| GET    | `/api/patients`                | Sim  | Carteira (favoritos primeiro) |
| GET    | `/api/patients/:id`            | Sim  | Detalhe + biomarcadores       |
| PATCH  | `/api/patients/:id`            | Sim  | Favorito (otimista)           |
| POST   | `/api/patients/:id/ai-actions` | Sim  | Gera ações (Claude)           |
| GET    | `/api/feature-flags`           | Sim  | Flags + kill switch           |

Contrato de status e exemplos `curl`: [api/README.md](api/README.md).

---

## Testes

```bash
# Mobile — Jest + jest-expo (schemas Zod)
cd mobile && npm test

# API — Vitest
cd api && npm test
```

Cobertura mínima intencional: schemas Zod no mobile ([mobile/src/schemas/**tests**/patient.schema.test.ts](mobile/src/schemas/__tests__/patient.schema.test.ts), cobrindo paciente, ações de IA e feature flags) e testes de unidade de serviço na API ([api/tests/feature-flag.service.test.ts](api/tests/feature-flag.service.test.ts), [api/tests/schemas.test.ts](api/tests/schemas.test.ts)). Sem Maestro/E2E neste escopo.

---

## Armadilhas evitadas

| Armadilha                      | Como evitamos                                                                    |
| ------------------------------ | -------------------------------------------------------------------------------- |
| Marca acoplada ao core         | Tokens em `src/brands/`; domínio via `useTheme()`                                |
| Axios / HTTP na tela           | Só `queries/` → `services/`; `app/` fino                                         |
| MMKV fora do adapter           | Import só em `src/storage/mmkv.adapter.ts`                                       |
| Mock de IA no client           | CTA gated por flags; `503` sem fallback clínico                                  |
| Regra de negócio no Controller | Só validação HTTP; negócio no Service                                            |
| Query keys como string solta   | Keys centralizadas em `queries/<domínio>/*.keys.ts`, escopadas por nutricionista |
| Ausência de TypeScript         | TS obrigatório no mobile e na API                                                |
| Chave LLM no commit            | `.env` + `.env.example` sem segredo                                              |
| Ausência de testes             | Schemas + testes de serviço na API                                               |
| Ausência de virtualização      | FlashList na carteira                                                            |

---

## Decisões de arquitetura

1. **White-label build-time** (`EXPO_PUBLIC_BRAND`) — duas identidades, um core; sem marca no banco.
2. **TanStack Query vs Zustand** — server-state vs client-state; cache/offline no Query.
3. **Expo Router** — file-based, rotas finas; lógica em `src/`.
4. **Storage abstraído** — app não importa MMKV; só `KeyValueStorage`.
5. **Claude only** — sem mock de LLM; feature off se não houver chave.
6. **Flags read-only** — kill switch por env, não por endpoint mutável.
7. **Node + Express** — backend fino em 3 camadas, mesma linguagem do mobile.

Mais detalhe: [mobile/ARCHITECTURE.md](mobile/ARCHITECTURE.md) · [api/ARCHITECTURE.md](api/ARCHITECTURE.md).

---


## Escopo atual e próximos passos

Esta é uma **apresentação inicial**: o objetivo foi provar a arquitetura white-label ponta a ponta (login → carteira → detalhe com biomarcadores → ações de IA), não entregar um produto completo. O que existe hoje está listado no [Mapa de capacidades](#mapa-de-capacidades--onde-está-no-projeto); o que ainda falta:

| Área              | Pendente                                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Conta / sessão    | Tela de perfil do nutricionista, edição de dados, logout dentro do app (hoje só no gate biométrico), refresh token, "esqueci minha senha", cadastro de novo nutricionista |
| Pacientes         | Criar, editar e excluir paciente (a API só expõe leitura + `PATCH favorite`), upload de avatar, notas clínicas editáveis      |
| Biomarcadores     | Registrar e editar medições, histórico com gráficos de evolução, faixas de referência por perfil                             |
| Carteira          | Busca e paginação no servidor (hoje a lista vem inteira e o filtro é local), ordenação configurável                          |
| IA                | Persistir as ações geradas (hoje são efêmeras), histórico por paciente, feedback do nutricionista sobre cada sugestão        |
| Produto           | Agenda/consultas, planos alimentares, notificações push, dark mode, i18n, acessibilidade revisada                            |
| Plataforma        | Testes E2E (Maestro), cobertura de componentes e hooks, CI/CD, observabilidade/telemetria, painel de administração de flags   |

Há outras melhorias de polimento que ficaram de fora por prazo — por exemplo a splash screen lenta na inicialização. A validação no macOS/iOS também não foi feita: no momento não há um Mac disponível para testar.

A estrutura já prevê essas evoluções: novos domínios entram como pasta em `mobile/src/queries/<domínio>/` + `services/`, e novos recursos na API seguem o mesmo caminho Route → Controller → Service → Repository.

---

## Licença

MIT.
