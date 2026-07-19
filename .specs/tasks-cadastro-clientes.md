# TASKS — Cadastro de Clientes (Host)

> Fase spec-driven: **TASKS**. Base: `plan-cadastro-clientes.md`.
> Ordenadas por dependência. Cada task ≤5 arquivos. Não implementar até liberar.
> Referência de padrão: `src/modules/products/**` (clonar estrutura).

---

## Marco H1 — Setup

- [ ] **T-H1: Deps + env + rota sem guard**
  - Acceptance: `dexie` e `@module-federation/enhanced` instalados; `.env` local com `NEXT_PUBLIC_API_MOCKING=enabled` e `NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api`; módulo `clients` acessível sem SSO (rota fora de `(private)` ou flag de guard).
  - Verify: `pnpm dev` :3000; MSW worker inicia (console); `/clients` abre sem redirect de login.
  - Files: `package.json`, `.env`, `.env.example` (edit), `src/config/routes.ts` (edit)

---

## Marco H2 — Domínio

- [ ] **T-H2: Tipos Client + Address (espelho do Remote)**
  - Acceptance: `Address` (espelha contrato do Remote), `Client`, `ClientCreateInput`, `ClientUpdateInput`.
  - Verify: `pnpm tsc --noEmit` ok.
  - Files: `src/modules/clients/types/client.types.ts`, `src/modules/clients/types/index.ts`

- [ ] **T-H3: Schemas zod**
  - Acceptance: `clientSchema`, `clientCreateSchema` (nome≥3, email, telefone regex BR, endereço: CEP/numero/estado validados), `clientUpdateSchema` (partial), `clientListSchema`; mensagens via chave i18n.
  - Verify: parse de mock válido passa; inválido acusa campo certo.
  - Files: `src/modules/clients/schemas/client.schema.ts`, `src/modules/clients/schemas/index.ts`

- [ ] **T-H4: Errors + constants**
  - Acceptance: `ClientNotFoundError`; `URLS` (LIST/DETAIL/CREATE/UPDATE/DELETE em `/clients`), `QUERY_KEYS`, paginação.
  - Verify: `pnpm tsc --noEmit` ok.
  - Files: `src/modules/clients/errors/*`, `src/modules/clients/constants/*`

---

## Marco H3 — Persistência

- [ ] **T-H5: Dexie repository**
  - Acceptance: `dexie-client.repository.ts` com `list/getById/create/update/delete` sobre store `clients` (IndexedDB); só client-side (`typeof window` guard); id via uuid.
  - Verify: no browser, create→list persiste; reload mantém (DevTools → IndexedDB).
  - Files: `src/modules/clients/repository/dexie-client.repository.ts`, `src/modules/clients/repository/index.ts`

- [ ] **T-H6: MSW handlers → Dexie**
  - Acceptance: `clients.handlers.ts` (GET list/detail, POST, PUT, DELETE em `${baseURL}/clients`) delegando ao repo Dexie (substitui `Map` do products); registrado em `shared/mocks/handlers.ts`.
  - Verify: `fetch('/api/clients')` via app retorna dados do IndexedDB; 404 em id inexistente.
  - Files: `src/modules/clients/mocks/clients.handlers.ts`, `src/modules/clients/mocks/index.ts`, `src/shared/mocks/handlers.ts` (edit)

---

## Marco H4 — Data layer

- [ ] **T-H7: clients.service**
  - Acceptance: `listClients/getClientById/createClient/updateClient/deleteClient` usando `clientHttp`+`unwrap`+zod parse; 404 → `ClientNotFoundError` (padrão products.service).
  - Verify: chamadas resolvem via MSW; parse valida.
  - Files: `src/modules/clients/services/clients.service.ts`, `src/modules/clients/services/index.ts`

- [ ] **T-H8: Hooks TanStack Query**
  - Acceptance: `useClients` (list), `useClient` (byId), `useClientMutations` (create/update/delete + invalidate query keys).
  - Verify: componente teste lista; mutation atualiza lista sem reload manual.
  - Files: `src/modules/clients/hooks/{useClients,useClient,useClientMutations}.hook.ts`, `src/modules/clients/hooks/index.ts`

---

## Marco H5 — UI CRUD (sem endereço ainda)

- [ ] **T-H9: client-form (identidade)**
  - Acceptance: rhf+zodResolver; campos nome/email/telefone (máscara telefone BR); placeholder onde entra o bloco de endereço (H7); submit tipado.
  - Verify: validação dispara mensagens; submit emite `ClientCreateInput` parcial.
  - Files: `src/modules/clients/components/client-form/client-form.{component,types,styles}.tsx`, `index.ts`

- [ ] **T-H10: clients-list screen + delete**
  - Acceptance: HeroUI Table lista clientes; ações editar/excluir; excluir com modal de confirmação.
  - Verify: lista popula do IndexedDB; excluir confirma e some.
  - Files: `src/modules/clients/screens/clients-list-screen/*`, `src/modules/clients/components/client-table/*`

- [ ] **T-H11: create + edit screens + rotas**
  - Acceptance: `client-create-screen`, `client-edit-screen` (carrega byId); rotas App Router `clients/page`, `clients/new`, `clients/[id]/edit`.
  - Verify: criar → aparece na lista; editar → salva; navegação ok.
  - Files: `src/modules/clients/screens/{client-create-screen,client-edit-screen}/*`, `src/app/(...)/clients/{page,new,[id]/edit}/page.tsx`

- [ ] **T-H12: i18n pt-BR**
  - Acceptance: `clients.json` com labels/mensagens; sem texto hardcoded na UI.
  - Verify: UI renderiza textos via next-intl.
  - Files: `src/modules/clients/locales/pt-BR/clients.json`, `src/modules/clients/locales/index.ts`

---

## Marco H6 — Ponte MF

- [ ] **T-H13: mf-runtime init (enhanced)**
  - Acceptance: `mf-runtime.ts` chama `createInstance` de `@module-federation/enhanced/runtime`; registra remote `remote` @ `http://localhost:3001/_next/static/chunks/remoteEntry.js`; `shared` react/react-dom singleton; init idempotente (1x).
  - Verify: init sem erro; `loadRemote('remote/AddressForm')` resolve módulo.
  - Files: `src/shared/remote/mf-runtime.ts`, `src/shared/remote/index.ts`

- [ ] **T-H14: RemoteAddressForm wrapper + fallback**
  - Acceptance: client component `dynamic(() => loadRemote(...), {ssr:false})`; loading skeleton; **fallback** se remoteEntry offline (aviso + inputs manuais degradados) — não trava CRUD.
  - Verify: Remote up → carrega; Remote down → fallback renderiza, CRUD segue.
  - Files: `src/shared/remote/remote-address-form.component.tsx`, `src/shared/remote/remote-address-form.types.ts`

---

## Marco H7 — Integração ponta-a-ponta

- [ ] **T-H15: Encaixar endereço + validar fluxo**
  - Acceptance: `<RemoteAddressForm value onChange/>` dentro do `client-form`, ligado ao campo `endereco` do zod; CRUD completo com endereço.
  - Verify: criar cliente, CEP válido autofill via Remote, salvar, editar, excluir, persistir após reload.
  - Files: `client-form.component.tsx` (edit), `client-schema`/binding (edit se preciso)

---

## Marco final — Docs

- [ ] **T-H16: README Host**
  - Acceptance: setup, `NEXT_PUBLIC_API_MOCKING`, rodar com Remote :3001, decisões arquiteturais (MF runtime, Dexie atrás do MSW, módulo clients), diagrama Host↔Remote.
  - Verify: seguir README do zero sobe Host + integra Remote.
  - Files: `README.md` (edit)

---

## Resumo dependências
```
T-H1 → T-H2 → {T-H3, T-H4} → T-H5 → T-H6 → T-H7 → T-H8 → {T-H9,T-H10,T-H11,T-H12}
T-H1 → T-H13 → T-H14
(T-H9..T-H12) + (T-H14) → T-H15 → T-H16
```
Paralelo: bloco UI (H9–H12) com ponte MF (H13–H14). Convergem em H15.
Cross-repo: H15 exige Remote (:3001, T-R10/11) pronto.
```
