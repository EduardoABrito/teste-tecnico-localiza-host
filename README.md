# Teste Localiza — Host (Cadastro de Clientes)

Aplicação **Host** do teste técnico. Um CRUD de clientes com listagem, busca,
paginação e internacionalização (pt-BR / en-US). Consome, em runtime via
**Module Federation**, o componente `AddressForm` exposto pelo microfrontend
**Remote** ([teste-tecnico-localiza-remote](https://github.com/EduardoABrito/teste-tecnico-localiza-remote)),
responsável pelo bloco de endereço com busca de CEP (ViaCEP).

## Stack

- **Next.js 16** (App Router) · **React 19** (React Compiler) · **TypeScript**
- **HeroUI 3** + **Tailwind 4** — UI, provider-less
- **TanStack Query** — cache/estado de servidor
- **React Hook Form** + **Zod** — formulários e validação de borda
- **next-intl** — internacionalização (i18n)
- **nuqs** — estado de UI na URL (busca + paginação)
- **MSW** + **Dexie (IndexedDB)** — API mockada com persistência real client-side
- **@module-federation/enhanced/runtime** — consumo do Remote
- **Serwist** — PWA / service worker
- Testes: **Jest** + **Testing Library** (unit), **Playwright** (e2e),
  **Storybook** (componentes)

## Como rodar

Requer o **Remote** rodando em `:3001` para o formulário de endereço funcionar.

```bash
# 1. Remote (noutro terminal) — expõe o AddressForm
cd ../teste-tecnico-localiza-remote
pnpm install && pnpm dev            # http://localhost:3001

# 2. Host
pnpm install
cp .env.example .env                # ver variáveis abaixo
pnpm dev                            # http://localhost:3000
```

Abra <http://localhost:3000> → redireciona para a listagem em `/clients`.

### Variáveis de ambiente (`.env.example`)

| Variável | Uso |
|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | Base da API (default aponta pros mocks internos) |
| `NEXT_PUBLIC_API_MOCKING` | `"enabled"` liga os handlers MSW (Dexie/IndexedDB) |
| `NEXT_PUBLIC_REMOTE_ENTRY` | `remoteEntry.js` do Remote (`:3001`) |

> Sem o Remote no ar, a listagem/CRUD funcionam; só o bloco de endereço do
> formulário fica indisponível.

### Scripts

```bash
pnpm dev              # dev server (Turbopack) :3000
pnpm build            # next build + serwist build (PWA)
pnpm start            # produção
pnpm lint             # ESLint (+ boundaries entre camadas)
pnpm test             # Jest (unit)
pnpm test:coverage    # cobertura
pnpm test:e2e         # Playwright
pnpm storybook        # Storybook :6006
```

Também há `Dockerfile` (build `standalone`) para conteinerização.

## Como o projeto foi criado

Base gerada com `create-next-app` (Next 16, App Router, TS, Tailwind), depois
desenvolvido **spec-driven**: cada feature nasce de um PRD → plano → tarefas,
versionados em [`.specs/`](./.specs) (`prd-`, `plan-`, `tasks-cadastro-clientes`).

A camada de dados é **mockada mas persistente**: os handlers **MSW** interceptam
as chamadas HTTP e delegam a um repositório **Dexie (IndexedDB)** — os dados
sobrevivem a reload, sem backend. Um seed inicial popula alguns clientes.

## Arquitetura (visão geral)

Dois repositórios independentes. O Host renderiza tudo e, em runtime, baixa o
`AddressForm` do Remote via Module Federation. A "API" do Host é local: MSW
intercepta o HTTP e persiste no IndexedDB (Dexie).

```mermaid
flowchart TD
  subgraph Host["HOST :3000 — Next 16 / App Router"]
    UI["ClientsListScreen / ClientForm"]
    RQ["TanStack Query<br/>(cache servidor)"]
    NUQS["nuqs<br/>(search + page na URL)"]
    SVC["services (HTTP)"]
    MSW["MSW handlers"]
    DEXIE[("Dexie / IndexedDB")]
    UI --> RQ --> SVC --> MSW --> DEXIE
    UI --> NUQS
  end

  subgraph Remote["REMOTE :3001 — Next 15 / Pages Router"]
    AF["AddressForm<br/>(leaf controlado)"]
    VIACEP["ViaCEP"]
    AF --> VIACEP
  end

  UI -. "loadRemote('remote/AddressForm')<br/>runtime, ssr:false" .-> AF
  AF -. "value / onChange" .-> UI
```

Fluxo de uma listagem: `ClientsListScreen` → `useClients` (TanStack Query) →
`listClients` (service) → MSW → Dexie → Zod valida → fatiamento/paginação no
hook → render. `search`/`page` vivem na URL (nuqs), fora do estado React.

### Arquitetura em camadas (módulos por feature)

```
src/
  app/              # rotas (App Router): /clients, /clients/new, /clients/[id]/edit
  config/           # i18n (registry de mensagens, constantes de locale)
  modules/clients/  # a feature — auto-contida:
    screens/          telas (list / create / edit)
    components/       client-card, client-form
    hooks/            useClients, useClient, useClientMutations
    services/         chamadas HTTP (listClients, createClient, ...)
    repository/       Dexie (IndexedDB) atrás do MSW
    schemas/          validação Zod (contrato Address espelha o Remote)
    locales/          pt-BR / en-US do namespace `clients`
    mocks/            handlers MSW
  shared/           # transversal: http, i18n, errors, layout, componentes,
                    #   query-states (nuqs), remote (Module Federation), theme
```

Fronteiras entre camadas são reforçadas por `eslint-plugin-boundaries`.

## O que tem no projeto

### Listagem

- Tela `ClientsListScreen` (`modules/clients/screens/clients-list-screen`).
- Dados via `useClients` (TanStack Query) → `listClients` (service) → MSW →
  Dexie. Zod valida a resposta na borda.
- Renderiza `ClientCardList`; estados de **loading** (skeletons), **erro** (com
  retry), **vazio**.
- **Busca** por texto com debounce (`use-debounce`, 300ms), refletida na URL.
- Ações por card: **editar** (rota) e **excluir** (dialog de confirmação →
  `useClientMutations`, invalida o cache).

### Paginação

- Estado `page` na **URL** via `nuqs` (`useQueryState('page', ...)`), com
  `history: 'replace'` — compartilhável e sobrevive a reload; mudar a busca
  reseta pra página 1.
- Tamanho de página em `constants/pagination.constant.ts` (`PAGE_SIZE`).
- O fatiamento (`slice`) e o cálculo de `totalPages` ficam no `useClients`
  (paginação client-side sobre o resultado do service).
- UI com `Pagination` do HeroUI: anterior / números / próximo + resumo
  ("página X de Y") interpolado via i18n.
- O helper compartilhado `shared/query-states/paginate.query-state.ts`
  padroniza os parsers `page`/`perPage` (`clearOnDefault`) para reuso.

### Internacionalização (i18n)

- **next-intl** com locale por **cookie** (`NEXT_LOCALE`); default `pt-BR`,
  timezone `America/Sao_Paulo` (`config/i18n.constants.ts`).
- Mensagens **modulares**: cada módulo expõe seu `{nome}Locales` e é registrado
  numa linha no `LOCALE_REGISTRY` (`config/i18n.ts`) → tipagem `Messages`
  end-to-end. Namespaces: `common`, `errors`, `clients`.
- Traduções em `locales/<locale>/*.json` por módulo (`pt-BR`, `en-US`).
- Dois acessos tipados (`shared/i18n`):
  - `useLocale(namespace)` — JSON cru, para texto estático / iterar listas.
  - `useTranslate` (re-export de `useTranslations`) — quando precisa de
    interpolação (`{ name }`) ou pluralização ICU.
- Troca de idioma via Server Action (`shared/i18n/actions/set-locale.action.ts`)
  que grava o cookie.

### Formulário + endereço (Module Federation)

- `ClientForm` (React Hook Form + Zod via `@hookform/resolvers`); mensagens de
  erro são **chaves i18n** resolvidas na renderização.
- O bloco de endereço **não** é local: é o `AddressForm` do **Remote**,
  carregado em runtime (`shared/remote`) com `loadRemote` + `dynamic(ssr:false)`.
  Contrato `Address` validado por Zod espelha a fonte da verdade do Remote.

## Testes

- **Unit**: Jest + Testing Library (`*.test.ts[x]`), MSW nos testes.
- **e2e**: Playwright (`playwright.config.ts`, relatórios em `playwright-report/`).
- **Componentes**: Storybook + addon a11y.

## Decisões arquiteturais

### Módulos por feature + camadas
Cada feature (`modules/clients`) é auto-contida: screens, components, hooks,
services, repository, schemas, locales, mocks. Fronteiras entre camadas
reforçadas por `eslint-plugin-boundaries`.
**Por quê:** feature vira unidade que se move/remove/testa isolada; o lint
impede import cruzado (ex: screen chamando repository direto), então a
dependência flui sempre screen → hook → service → repository.

### TanStack Query para estado de servidor
Toda leitura de "API" passa por `useQuery`/`useMutation`; mutations invalidam as
query keys afetadas.
**Por quê:** cache, dedupe, `isLoading`/`isError`/`refetch` de graça, e
sincronização de lista após create/edit/delete sem estado manual. Separa
**estado de servidor** (Query) de **estado de UI** (nuqs) — cada um na
ferramenta certa, sem um `useState` gigante nem Redux.

### Estado de UI na URL (nuqs)
`search` e `page` vivem na query string, não em `useState`.
**Por quê:** URL compartilhável e recuperável (reload mantém filtro/página),
back/forward do browser funcionam, e o estado é a fonte única — a query re-roda
sozinha quando a URL muda. `history: 'replace'` evita poluir o histórico a cada
tecla digitada.

### Mock persistente: MSW + Dexie (separados)
MSW intercepta o HTTP; um repositório Dexie (IndexedDB) guarda os dados.
**Por quê:** mock em memória zera a cada reload — UX pobre pra demonstrar CRUD.
Separar as camadas (MSW = borda HTTP, Dexie = persistência) mantém os
**services agnósticos**: trocar o mock por um backend real é mudar só a base URL,
sem tocar hooks/telas. Dexie é client-side only (guardado por `typeof window`).

### Validação Zod na borda
Toda resposta é validada por schema antes de virar tipo do domínio.
**Por quê:** dado externo (mesmo mockado) não é confiável; falha vira erro
explícito no ponto de entrada, não `undefined` propagando pela tela. O contrato
`Address` espelha a fonte da verdade do Remote — divergência aparece cedo.

### i18n modular e tipado
Cada módulo expõe `{nome}Locales`, registrado numa linha no `LOCALE_REGISTRY`.
**Por quê:** adicionar módulo não mexe em arquivo central de traduções; tudo é
tipado a partir de `Messages` (chave errada = erro de compilação). Locale por
cookie evita rotas `/pt`/`/en` e roteamento i18n.

### Endereço via Module Federation
`AddressForm` é baixado do Remote em runtime (`loadRemote` + `dynamic ssr:false`),
como leaf controlado (`value`/`onChange`).
**Por quê:** demonstra microfrontend sem acoplar builds — Host (Next 16) e Remote
(Next 15) evoluem em repos e versões independentes. Leaf controlado evita
compartilhar React Context pela fronteira (fonte comum de bugs em MF). Ver README
do Remote pro detalhe de `shared: {}`.
```
