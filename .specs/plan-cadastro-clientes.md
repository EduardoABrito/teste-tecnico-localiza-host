# PLAN — Cadastro de Clientes (Host)

> Fase spec-driven: **PLAN**. Base: `prd-cadastro-clientes.md` (APPROVED).
> Não implementar ainda — revisável antes de TASKS/IMPLEMENT.

---

## 0. Estratégia

Host **clona a estrutura do módulo `products`** → módulo `clients`. Construir a
**vertical CRUD funcionando com dados locais primeiro** (Dexie+MSW), depois
**plugar o Remote** (endereço via MF). Assim o CRUD é validável mesmo com Remote
offline (fallback), e a integração MF é a última camada.

Ordem por dependência:

```
H1 deps + config (dexie, mf-runtime, MSW on, rota sem guard)
      │
H2 domínio: types Address+Client, zod schemas, errors, constants
      │
H3 persistência: dexie-client.repository + clients.handlers (MSW) → substitui Map
      │
H4 service clients.service + hooks TanStack (useClients/useClient/useClientMutations)
      │
H5 screens+components: list, form (SEM endereço ainda), create, edit, delete
      │
H6 integração MF: mf-runtime init + RemoteAddressForm (loadRemote) + fallback
      │
H7 encaixar RemoteAddressForm no client-form ; validar CRUD ponta-a-ponta
```

H2 é base de tudo. H3/H4 sequenciais (hook usa service usa handler). H5 usa H4.
H6 pode ser desenvolvido em paralelo a H5 (independente até H7).

---

## 1. Componentes e dependências

| # | Componente | Depende de | Entrega |
|---|---|---|---|
| H1 | `pnpm add dexie @module-federation/enhanced`; `.env` `NEXT_PUBLIC_API_MOCKING=enabled`; rota `clients` fora de `(private)` (ou flag); registrar `clientsHandlers` em `shared/mocks/handlers.ts` | — | ambiente pronto |
| H2 | `types/client.types.ts` (Address+Client+inputs), `schemas/client.schema.ts` (zod), `errors/client-not-found.error.ts`, `constants/` (urls, query-keys) | H1 | domínio tipado |
| H3 | `repository/dexie-client.repository.ts` (CRUD IndexedDB), `mocks/clients.handlers.ts` (MSW → delega repo, substitui `Map`) | H2 | persistência real |
| H4 | `services/clients.service.ts` (clientHttp+unwrap+parse), `hooks/useClients.hook.ts`, `useClient.hook.ts`, `useClientMutations.hook.ts` | H3 | data layer |
| H5 | `screens/clients-list` (HeroUI Table + excluir c/ confirm), `screens/client-create`, `screens/client-edit`, `components/client-form` (nome/email/telefone, máscara telefone), `components/client-card|table`, `locales/pt-BR/clients.json`, rotas App Router `clients/{page,new,[id]/edit}` | H4 | CRUD UI |
| H6 | `shared/remote/mf-runtime.ts` (`createInstance` de `@module-federation/enhanced/runtime`, register remote :3001, shared react singleton), `shared/remote/remote-address-form.component.tsx` (`loadRemote('remote/AddressForm')` + `dynamic ssr:false` + fallback) | H1 | ponte MF |
| H7 | Embutir `<RemoteAddressForm value onChange/>` no `client-form`; ligar ao zod `endereco`; validar CRUD completo com endereço | H5, H6 | fluxo ponta-a-ponta |

---

## 2. Checkpoints de verificação

| Após | Verificar |
|---|---|
| H1 | `pnpm dev` :3000; MSW worker inicia; rota `/clients` acessível sem SSO |
| H3 | criar via handler persiste no IndexedDB; reload mantém dado (DevTools → Application → IndexedDB) |
| H4 | `useClients` lista; mutations create/update/delete refletem; zod parse ok |
| H5 | CRUD completo na UI **sem** endereço (form parcial); validação telefone/email; excluir com confirmação |
| H6 | `RemoteAddressForm` carrega de :3001; Remote offline → fallback renderiza, não quebra |
| H7 | criar cliente com CEP → endereço autofill via Remote; salva; edita; persiste; lista |

---

## 3. Riscos no plano e mitigação

| Risco | Quando | Mitigação |
|---|---|---|
| MSW não intercepta `/api/clients` | H3 | conferir `NEXT_PUBLIC_API_BASE_URL=/api` + baseURL no handler = padrão products |
| Dexie SSR (App Router) | H3 | repo só client-side; handler MSW roda no browser; guard `typeof window` |
| Dual-React MF runtime | H6 | `shared` singleton react/react-dom no init; Remote React 19 |
| `loadRemote` + Turbopack dev | H6 | runtime client-side, `dynamic ssr:false`; sem plugin webpack no Host |
| Contrato `Address` diverge do Remote | H2/H7 | copiar tipo do Remote como fonte; validar na borda com zod |
| Auth guard bloqueia `/clients` | H1 | rota pública/flag; documentar no README |

---

## 4. Sequência cross-repo

```
Remote C1..C6 (remoteEntry :3001 no ar)
        └────────────► Host H6/H7 (loadRemote valida integração)

Host H1..H5 podem rodar ANTES do Remote pronto (CRUD sem endereço + fallback).
Integração real (H7) exige Remote :3001 up.
```

Recomendação: iniciar Remote e Host H1–H5 em paralelo; convergir em H6/H7.

---

## 5. Saída desta fase
Aprovado → **TASKS** (quebrar H1–H7 em tarefas ≤5 arquivos c/ acceptance+verify).
Sem código antes.
