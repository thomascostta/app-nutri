# Mobile — Arquitetura

App Expo (TypeScript) white-label: **um core**, duas identidades visuais (`nutricare` | `vitalife`). Fatia vertical: carteira de pacientes → detalhe com biomarcadores → ações geradas por IA (Claude no backend; o app só consome flags e o POST).

Alias de imports: `@/*` → `src/*`.

---

## Princípios

1. `app/` = roteamento fino (Expo Router). Sem regra de negócio pesada.
2. `src/` = UI, domínio, HTTP, estado, storage.
3. Marca **nunca** no domínio: só `useTheme()` / `resolveBrand()`.
4. Server-state (API) ≠ client-state (UI/auth local).
5. Telas e queries **nunca** chamam Axios direto — só `services/`. Responses da API são parseadas com Zod no service.

---

## Estrutura de pastas

```
mobile/
├── app/
│   ├── _layout.tsx              # Splash, fontes, hydrate, QueryProvider, ThemeProvider, ErrorBoundary
│   ├── index.tsx                # Gate: auth ↔ biometria ↔ carteira
│   ├── +not-found.tsx           # FatalErrorLayout
│   ├── (auth)/
│   │   ├── _layout.tsx          # Redirect se sessão desbloqueada
│   │   └── login.tsx            # RHF + useLoginMutation → LoginScreen
│   └── (app)/
│       ├── _layout.tsx          # Exige token + isUnlocked
│       └── (patients)/
│           ├── _layout.tsx
│           ├── index.tsx        # → PatientsScreen
│           └── [id].tsx         # Queries/mutations → PatientDetailScreen
├── src/
│   ├── brands/                  # nutricare | vitalife (cores, nome, tagline, MarkIcon)
│   ├── theme/                   # Tokens compartilhados + ThemeProvider + useTheme
│   ├── config/                  # Constantes neutras de marca (ex.: SUPPORT_PHONE)
│   ├── components/
│   │   ├── ui/                  # Button, Input, Avatar, IconButton, InlineAlert
│   │   ├── domain/              # PatientListItem, PatientHeader, BiomarkerRow, AiActionCard
│   │   ├── auth/                # LoginScreen
│   │   ├── patients/            # PatientsScreen, PatientDetailScreen
│   │   └── states/              # Loading / Error / Empty / FatalErrorLayout
│   ├── hooks/                   # UI/plataforma (useBiometricUnlock)
│   ├── services/                # Axios tipado + api-routes
│   ├── queries/                 # TanStack Query — por domínio
│   ├── stores/                  # Zustand (auth.store)
│   ├── schemas/                 # Zod (+ tipos inferidos; __tests__)
│   ├── storage/                 # KeyValueStorage + SecureStore
│   └── utils/                   # zodResolver, formatadores de paciente
├── eas.json                     # Profiles/channels nutricare | vitalife
├── app.config.ts                # Lê EXPO_PUBLIC_BRAND / EXPO_PUBLIC_API_URL
├── .env.example
└── ARCHITECTURE.md
```

Não há `src/types/` nem `src/features/`: tipos saem dos schemas Zod; flags vêm de `queries/feature-flags` + `feature-flags.service`.

---

## White-label / design system

| O quê                                          | Onde                                                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------- |
| Cores, `displayName`, `tagline`, `MarkIcon`    | `src/brands/<marca>/`                                                      |
| Spacing, radius, shadows, tipografia           | `src/theme/tokens.ts` (compartilhado)                                      |
| Ativação da marca                              | `EXPO_PUBLIC_BRAND` → `resolveBrand()` (`env` ou `expoConfig.extra.brand`) |
| Consumo                                        | `useTheme()` + `createXStyles(theme)`                                      |
| Marca inválida                                 | `ThemeProvider` → `FatalErrorLayout` + telefone em `src/config/support.ts` |
| Native (nome, slug, scheme, splash, bundle id) | `app.config.ts`                                                            |

Scripts: `npm run start:nutricare` | `start:vitalife`.

**Tipografia:** apenas **Inter** (`@expo-google-fonts/inter`, pesos 400/500/600/700) para display e body nas duas marcas. Identidade visual diferencia por cores/tokens e `MarkIcon`, não por família de fonte.

**Por que no mobile e não na API:** tokens são concern de UI. Backend neutro de marca evita acoplamento.

### Escalas (referência)

- `spacing`: none…3xl (grid 4/8)
- `borderRadius`: none…full
- `shadows`: none | sm | md
- `fontSize` / `lineHeight` / `typographyVariants` compartilhados (Inter)
- `ThemeProvider` = `sharedTokens` + `brand` + `colors` (`AppTheme`)

---

## Rotas e telas

`app/` orquestra; UI pesada vive em `src/components`.

| Rota                     | Papel                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `index`                  | Gate: sem token → login; token bloqueado → biometria; desbloqueado → carteira       |
| `(auth)/login`           | Form (RHF + Zod) + `useLoginMutation`                                               |
| `(app)/(patients)/index` | Delega a `PatientsScreen` (query + FlashList)                                       |
| `(app)/(patients)/[id]`  | Compõe `usePatientQuery`, flags, favorito e IA; passa props a `PatientDetailScreen` |
| `+not-found`             | `FatalErrorLayout`                                                                  |

`(auth)/_layout` redireciona se já há token **e** `isUnlocked`. `(app)/_layout` exige ambos; senão volta ao gate.

---

## Queries (TanStack Query)

Server-state por **domínio**, não por tela. Cada pasta agrupa keys, queries e/ou mutations do mesmo recurso.

```
src/queries/
├── client.ts                    # createQueryClient (staleTime 1 min, gcTime 24h, retry query 1 / mutation 0)
├── QueryProvider.tsx            # PersistQueryClientProvider + NetInfo + AppState + clear no logout
├── index.ts                     # barrel
│
├── patients/
│   ├── patients.keys.ts         # patientKeys (lista/detalhe scoped por nutritionistId)
│   ├── patients.queries.ts      # usePatientsQuery, usePatientQuery
│   └── patients.mutations.ts    # useUpdatePatientFavoriteMutation
│
├── auth/
│   ├── auth.keys.ts
│   └── auth.mutations.ts        # useLoginMutation, getLoginErrorMessage
│
├── feature-flags/
│   ├── feature-flags.keys.ts
│   └── feature-flags.queries.ts # useFeatureFlagsQuery (enabled se houver token)
│
└── ai-actions/
    ├── ai-actions.keys.ts
    └── ai-actions.mutations.ts  # useGenerateAiActionsMutation (AbortController)
```

Biomarcadores **não** têm domínio de query: vêm aninhados no detalhe do paciente (`patientDetailSchema`).

| Arquivo                 | Papel                                                                    |
| ----------------------- | ------------------------------------------------------------------------ |
| `client.ts`             | Factory do `QueryClient` + `defaultOptions`                              |
| `QueryProvider.tsx`     | Persistência seletiva, online/focus managers, `client.clear()` no logout |
| `<domain>.keys.ts`      | Factory tipada (`as const`) — invalidar só via factory                   |
| `<domain>.queries.ts`   | Hooks `use*Query` — chamam `services/`, usam as keys                     |
| `<domain>.mutations.ts` | Hooks `use*Mutation` — invalidate/optimistic via keys                    |

**Regras:**

1. Rotas/telas importam hooks de `queries/<domínio>/` (ou o barrel `@/queries`) — nunca Axios direto.
2. Keys vivem no domínio; invalidar sempre via factory, não strings soltas.
3. HTTP tipado fica em `services/`; queries só orquestram cache + chamada ao service.
4. Persist offline (carteira) usa o mesmo `QueryClient` + `KeyValueStorage` — ver Offline.
5. Tipos de payload: `src/schemas/`, não `*.types.ts` em queries.

---

## Services / HTTP

```
src/services/
├── http.ts                      # Axios instance, JWT, 401 → clearSession
├── api-routes.ts                # Paths canônicos (/api/…)
├── auth.service.ts
├── patients.service.ts          # list/get/patch + generateAiActions
└── feature-flags.service.ts     # getFeatureFlags + isAiActionsAvailable
```

`http` resolve a base URL nesta ordem: `EXPO_PUBLIC_API_URL` → `extra.apiUrl` → host do Metro em `__DEV__` (`:9000`) → `http://localhost:9000`. Timeout padrão 20s; geração de IA usa 60s.

Interceptor de request injeta `Bearer` a partir do auth store. 401 fora de `/api/auth/login` chama `clearSession()`. Services fazem `schema.parse(data)` — contrato inválido falha no client, não chega “cru” à UI.

---

## Fluxo de dados

```
Rota (app/) → Query/Mutation (queries/<domínio>/) → Service (services/) → API :9000
                      ↓
              KeyValueStorage (persist lista de pacientes)
                      ↓
              SecureStore (JWT + nutricionista)
```

| Camada       | Biblioteca     | Uso                                                          |
| ------------ | -------------- | ------------------------------------------------------------ |
| Server-state | TanStack Query | Lista, detalhe, flags, IA, favorito                          |
| Client-state | Zustand        | Sessão (`token`, `nutritionist`, `isHydrated`, `isUnlocked`) |
| HTTP         | Axios          | Instance + JWT + 401 + `api-routes`                          |
| Validação    | Zod + RHF      | Forms (`zodResolver` local) e parse de responses             |
| Lista        | FlashList      | Carteira e biomarcadores                                     |

---

## UX: estados e lista

- **Loading / Error / Empty / Success** em `components/states/` — estados de **dados**/query (carteira e detalhe).
- **FatalErrorLayout** — neutro (sem marca): marca inválida no `ThemeProvider`, `ErrorBoundary` / `+not-found` no root. `ErrorState` = só falhas de API/query.
- **FlashList** (`@shopify/flash-list`) na carteira e na lista de biomarcadores — `keyExtractor` estável. Sem `ScrollView` + `.map` nessas listas.
- Carteira: busca local + chips Todos / Favoritos / Recentes; pull-to-refresh; com cache persistido, erro de rede mostra a lista com indicador offline.
- **ErrorBoundary** (export no `app/_layout.tsx`) — crashes de **render**; não substitui `ErrorState` de API.
- **expo-image** — avatares (`ui/Avatar`); não usar `<Image>` nativo.

---

## Boot (splash + fontes + sessão)

1. `SplashScreen.preventAutoHideAsync()`
2. Carregar Inter (`useFonts`: Regular/Medium/SemiBold/Bold)
3. `useAuthStore.hydrate()` — SecureStore → token + nutricionista (`isUnlocked` fica `false` se houver token)
4. Quando fontes (ou erro de fonte) **e** `isHydrated`: `SplashScreen.hideAsync()`
5. Árvore: `QueryProvider` → `ThemeProvider` → `Stack`

Evita FOUC e pulo login ↔ app. Falha de hydrate → `FatalErrorLayout`.

---

## Auth e biometria

Zustand (`auth.store`) + `src/storage/secure-token.ts` (`expo-secure-store`):

- Login fresco (`useLoginMutation`) → `setSession` → `isUnlocked: true` e limpa cache de pacientes do nutricionista anterior.
- Cold start com sessão: `isUnlocked: false` até `useBiometricUnlock` (`expo-local-authentication`).
- Sem hardware/enrolamento → libera direto. Falha/cancelamento → tela de retry no `app/index`; logout só por ação explícita.
- Logout / 401: `clearSession` apaga SecureStore; `QueryProvider` faz `client.clear()`.

---

## Feature flags e IA no app

1. `useFeatureFlagsQuery()` → `GET /api/feature-flags` (autenticado).
2. CTA de IA só se `isAiActionsAvailable(flags)` = `ai_actions_enabled` **e** `ai_provider_configured`.
3. Enquanto flags carregam, o bloco de IA não aparece (`aiFlagsReady`). Flag/provider off → card “IA não disponível”, sem mock.
4. `POST /api/patients/:id/ai-actions` via `useGenerateAiActionsMutation` (abort no unmount). 503/403/404 mapeados em `getAiActionsErrorMessage`.
5. Kill switch remoto: `AI_ACTIONS_ENABLED` no backend. Sem provedor configurado → sem IA no client.

---

## Offline e storage desacoplado

Objetivo: **não** acoplar a app a MMKV.

```ts
interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
```

| Arquivo                     | Papel                                          |
| --------------------------- | ---------------------------------------------- |
| `kv-storage.ts`             | Interface                                      |
| `mmkv.adapter.ts`           | Única dependência da lib (`id: nutri-kv`)      |
| `create-query-persister.ts` | Persister do TanStack Query usa só a interface |
| `secure-token.ts`           | JWT + nutricionista (SecureStore)              |
| `index.ts`                  | Wiring (`keyValueStorage = mmkvAdapter`)       |

Queries e telas **nunca** importam `react-native-mmkv`.

`QueryProvider`:

- Persiste **somente** a lista de pacientes em sucesso (`shouldDehydrateQuery` + `patientKeys.lists()`), `maxAge` 24h.
- `usePatientsQuery` usa `networkMode: 'offlineFirst'`.
- `onlineManager` via `@react-native-community/netinfo`; `focusManager` via `AppState` (não-web).

Update otimista: favoritar paciente (`onMutate` + snapshot lista/detalhe + rollback + `invalidate` no `onSettled`).

---

## Capacidade nativa e OTA

- **Biometria:** `expo-local-authentication` no unlock com sessão persistida (ver Auth).
- **OTA:** EAS Update — `eas.json` com channels `nutricare` / `vitalife`; `app.config.ts` com `runtimeVersion.policy = appVersion` e `updates.url` quando `EAS_PROJECT_ID` está definido. Sem project id, updates ficam `enabled: false`. Scripts: `eas:build:*` / `eas:update:*`. Justificativa no README raiz.

Env (`mobile/.env.example`): `EXPO_PUBLIC_BRAND`, `EXPO_PUBLIC_API_URL`, `EAS_PROJECT_ID` opcional.

---

## Padronização de componentes UI

Componentes reutilizáveis (`ui/`, `domain/`, screens) em pasta modular:

```
src/components/ui/Button/
├── index.tsx
├── Button.styles.ts
└── Button.types.ts
```

Estilos de tela/componente temáticos: `createXStyles(theme)` via `useTheme()`. States simples e rotas finas podem ser arquivo único.

---

## Convenções de código

| Tipo                    | Convenção                            | Exemplo                                                |
| ----------------------- | ------------------------------------ | ------------------------------------------------------ |
| Arquivos de rota        | kebab-case / groups Expo             | `(patients)/[id].tsx`                                  |
| Pastas de componentes   | PascalCase                           | `src/components/ui/Button/`                            |
| Arquivos de componentes | PascalCase                           | `index.tsx` na pasta                                   |
| Hooks de UI/plataforma  | camelCase + `use`                    | `useBiometricUnlock.ts`                                |
| Query / mutation hooks  | `use` + recurso + `Query`/`Mutation` | `usePatientsQuery`, `useUpdatePatientFavoriteMutation` |
| Services                | kebab + `.service`                   | `patients.service.ts`                                  |
| Rotas HTTP              | `api-routes.ts`                      | `apiRoutes.patient(id)`                                |
| Pastas de query         | kebab (domínio)                      | `src/queries/patients/`                                |
| Arquivos de query       | kebab + sufixo                       | `patients.queries.ts`, `patients.keys.ts`              |
| Stores                  | kebab + `.store`                     | `auth.store.ts`                                        |
| Schemas                 | kebab + `.schema`                    | `patient.schema.ts`                                    |

---

## Qualidade de código

- ESLint flat (`eslint-config-expo` + `eslint-plugin-prettier`)
- Prettier (singleQuote, trailingComma, printWidth 100)
- Husky + lint-staged no **root** do monorepo (pre-commit só arquivos staged de `mobile/`)

---

## Testes unitários (mínimo)

| Prioridade | Camada            | Neste projeto                                                                                    |
| ---------- | ----------------- | ------------------------------------------------------------------------------------------------ |
| Alta       | `schemas/`        | Obrigatório (`src/schemas/__tests__/patient.schema.test.ts` — login, patient, flags, ai-actions) |
| Média      | `stores/`         | Opcional (`auth.store`)                                                                          |
| Não testar | `app/`, theme, UI | Fora do escopo                                                                                   |

`npm test` (Jest + `jest-expo`, `testMatch`: `**/__tests__/**/*.test.ts`). Sem Maestro/E2E neste escopo.

---

## Justificativas rápidas

1. **Expo Router** — rotas por arquivo, groups `(auth)` / `(app)`, ErrorBoundary nativo, gate biométrico no `index`.
2. **TanStack Query** — cache, estados async, persist seletiva da carteira, mutations otimistas, abort na IA.
3. **Zustand** — sessão/UI (`isUnlocked`) sem poluir o cache de servidor.
4. **FlashList** — virtualização necessária para carteira grande (seed ~40+) e lista de biomarcadores.
5. **KeyValueStorage** — troca de lib de persistência sem refatorar features.
6. **Zod no service** — contrato da API validado na borda HTTP; schemas espelham o backend.
