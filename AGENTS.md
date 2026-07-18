# Regras do Projeto — Agentes de IA

Boilerplate Next.js Localiza.
**Leia este arquivo integralmente antes de qualquer geração de código.**

> Histórico de decisões em [`decisions.md`](./decisions.md). Problemas conhecidos em [`KNOWN_ISSUES.md`](./KNOWN_ISSUES.md).

## Stack obrigatória

- **UI**: `@heroui/react` (v3). Todos os componentes vêm desse pacote único — não usar sub-pacotes individuais (`@heroui/button`, `@heroui/navbar`, etc.). Evitar HTML nativo em camadas de apresentação.
- **Ícones**: `lucide-react`. Uso: `<NomeDoIcone size={20} />`. Importação named direta (`import { Moon, Sun } from 'lucide-react'`). Proibido outros pacotes de ícones.
- **Layout**: componentes locais em `src/shared/layout/` — `EnvBar`, `Navbar`, `Footer` e `AppShell`. Composição: `AppShell` = `EnvBar` + `Navbar` + `{children}` + `Footer`.
- **HTTP**: consumir SEMPRE via `@/shared/http` (`clientHttp`, `serverHttp`, `unwrap`, `toQueryParams`). Wrapper obrigatório (D6). ESLint impede fetch/axios direto em `src/modules/**`.
- **Auth**: `next-auth` v4 com Keycloak. Config central em `src/auth.ts` (exporta `authOptions`, `GET`, `POST`). Utils Keycloak em `src/shared/auth/utils.ts`. Proibido reimplementar middleware, jwt decode, redirect de auth, rota `/api/auth/*` custom.
  - Server-side session: `getServerSession(authOptions)` de `next-auth/next`.
  - Client-side: `useSession()` de `next-auth/react`. Logout via `signOut()`.
  - Middleware de auth em `src/middleware.ts` — NÃO modificar a lógica; só configurar `PRIVATE_ROUTES` em `src/config/routes.ts`.
  - Bypass E2E: cookie `e2e_auth_bypass=true` ou `TESTING=true`.
- **Forms**: `react-hook-form` + `zodResolver`.
- **Data**: TanStack Query (client) ou Server Component (server). Proibido `useEffect` para fetch.
- **Datas**: `date-fns` (UTC via `@date-fns/utc`). Proibido `moment`, `dayjs`.
- **Validação**: `zod`. Tipos derivados via `z.infer`.
- **i18n**: `next-intl` — todo texto visível ao usuário em `src/modules/{m}/locales/pt-BR/{m}.json` (D10). `common.json` em `src/shared/i18n/locales/pt-BR/`. `errors.json` em `src/shared/errors/locales/pt-BR/`. Default de consumo: `useLocale()` de `@/shared/i18n`.
- **Estado de URL**: `nuqs`. Para paginação, usar `@/shared/query-states` (`PaginateQueryState`).
- **Loading global**: `useGlobalLoading()` de `@/shared/loading` — manual via `show()`/`hide()` (D11/D12).
- **Tema**: `HeroUIProvider` + `NextThemesProvider` em `src/shared/theme/providers/theme.provider.tsx`. Dark/light via `next-themes`.

## Tests (3 camadas)

| Camada        | Ferramenta                                 | Quando usar                                                                                                                | Comando               |
| ------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| **Unit**      | Jest (jsdom)                               | Hooks puros, schemas zod, services HTTP (com MSW), classes (errors), formatters/utils                                      | `pnpm test`           |
| **Component** | Storybook + Vitest browser (Chromium real) | Componentes/screens com interação real (focus, animation, a11y, eventos do DOM) — usar `play` functions nas `.stories.tsx` | `pnpm test-storybook` |
| **E2E**       | Playwright                                 | User flows ponta-a-ponta: login, navegação multi-página, form com MSW, middleware                                          | `pnpm test:e2e`       |

- Use **Jest** quando o teste é de lógica pura ou hook isolado.
- Use **Storybook play** quando precisa do DOM real, focus management, ou A11y.
- Use **Playwright** quando o teste exige a app rodando ponta-a-ponta.
- Bypass de auth em E2E: cookie `e2e_auth_bypass=true` (configurado em `middleware.ts`); MSW ativo via `NEXT_PUBLIC_API_MOCKING=enabled`.
- **E2E (Playwright)** — escala por tamanho do módulo:
  - **Default (≤ 5 flows / ~300 linhas)**: um arquivo `{nome}.e2e.ts` no root do módulo (`src/modules/products/products.e2e.ts`).
  - **Quando o módulo cresce (6+ flows ou 300+ linhas)**: pasta `src/modules/{nome}/e2e/` com um arquivo por flow.
  - **Cross-module flows**: `src/shared/{contexto}/{nome}.e2e.ts` ou no módulo "host" do flow.
  - **Não existe pasta `e2e/` na raiz do projeto.** `playwright.config.ts` usa `testMatch: '**/*.e2e.ts'`.

### Regras duras de testes

- Todo `.component.tsx` ou `.screen.tsx` novo OBRIGA criar `.spec.tsx` co-localizada (Jest) **E** `.stories.tsx` co-localizada (Storybook).
- Todo módulo novo precisa ter ao menos 1 spec E2E em `src/modules/{m}/{m}.e2e.ts`.
- Specs não dependem de rede real: sempre via MSW.
- **Naming de `title` em stories**: `'<top>/<feature>/<Component>'`.
  - `modules/products/components/product-card` → `'modules/products/components/ProductCard'`
  - `shared/layout/navbar` → `'shared/layout/Navbar'`

## Arquitetura (vertical slicing)

- Código de domínio em `src/modules/{modulo}/`.
- Módulo **não** pode importar de outro módulo — só `shared`, `config`, `types`.
- `src/app/` é thin layer — apenas importa de `modules/{m}` e `shared/`. `src/app/layout.tsx` consome `src/app/providers.tsx`.
- `src/shared/` = código compartilhado entre módulos. Cada módulo que expõe capacidade abstrata coloca implementações trocáveis em `providers/`.
- Services em `modules/{m}/services/` usando `@/shared/http`.
- Schemas zod em `modules/{m}/schemas/`.
- Mocks MSW em `modules/{m}/mocks/` (agregados em `src/mocks/handlers.ts`).
- **`src/lib/` e `src/components/` não existem** (D9) — tudo em `src/shared/`.

## Nomenclatura de arquivos — kebab-case para TUDO

- **Pastas**: kebab-case (`products-list`, `user-dropdown`, `app-shell`).
- **Arquivos**: kebab-case + extensão de papel (`product-card.component.tsx`, `use-products.hook.ts`).
- **Barrel**: sempre `index.ts` em pastas públicas.
- Componentes React exportados em PascalCase; o arquivo que os define usa kebab-case.

## Extensões por papel de arquivo (regra dura)

| Papel                         | Extensão                 | Exemplo                            |
| ----------------------------- | ------------------------ | ---------------------------------- |
| Tela renderizada por uma rota | `.screen.tsx`            | `products-list.screen.tsx`         |
| Componente visual             | `.component.tsx`         | `product-card.component.tsx`       |
| Hook                          | `.hook.ts`               | `use-products.hook.ts`             |
| Service (HTTP / domínio)      | `.service.ts`            | `products.service.ts`              |
| Schema zod                    | `.schema.ts`             | `product.schema.ts`                |
| Types/aliases                 | `.types.ts`              | `product.types.ts`                 |
| Interfaces (contratos)        | `.interfaces.ts`         | `product-repository.interfaces.ts` |
| Styles (cva + tailwind)       | `.styles.ts`             | `product-card.styles.ts`           |
| Constantes                    | `.constant.ts`           | `pagination.constant.ts`           |
| Classes de erro               | `.error.ts`              | `product-not-found.error.ts`       |
| Mock MSW                      | `.mock.ts`               | `products.mock.ts`                 |
| Spec (Jest + RTL)             | `.spec.tsx` / `.spec.ts` | `product-card.spec.tsx`            |
| Story (Storybook)             | `.stories.tsx`           | `product-card.stories.tsx`         |
| E2E (Playwright)              | `.e2e.ts`                | `products.e2e.ts`                  |
| Provider React                | `.provider.tsx`          | `i18n.provider.tsx`                |
| Barrel                        | `index.ts`               | sempre presente em pastas públicas |

- Todo arquivo que **não** é `index.ts` tem extensão de papel.
- `index.ts` re-exporta apenas o necessário (sem `export *` do módulo inteiro).
- **Types em arquivo separado** — `interface`/`type` dentro de `.component.tsx` ou `.screen.tsx` proibido.
- **Styles em arquivo separado** — componente com qualquer variante usa `.styles.ts` com `cva()`.

## Estrutura de screen (D15)

```
modules/{m}/screens/products-list/
├── products-list.screen.tsx
├── products-list.types.ts
├── products-list.styles.ts
├── products-list.spec.tsx
├── products-list.stories.tsx
└── index.ts                  # export { ProductsListScreen } from './products-list.screen'
```

Mesma mecânica para components (`.component.tsx` em pasta com barrel).

**Exceções autorizadas para screens fora de `modules/{m}/`** (apenas estas):

- `src/shared/errors/screens/` — `not-found.screen.tsx`, `forbidden.screen.tsx`, `unauthorized.screen.tsx`, `auth-error.screen.tsx`.
- `src/shared/auth/screens/` — `signin.screen.tsx`.

Subcomponentes privados moram na mesma pasta do pai (`component.sub-x.component.tsx`) e **não** são re-exportados pelo barrel (D2).

## Regra dura: funções com 2+ parâmetros → objeto tipado (D14)

```ts
// CORRETO
export type ListProductsParams = { page?: number; pageSize?: number; search?: string }
export async function listProducts(params: ListProductsParams = {}) { … }

// INCORRETO
export const useProducts = (page: number, pageSize: number) => { … }
```

**Exceção**: 0 ou 1 parâmetro — argumento direto OK (`getProductById(id: string)`).

## Constantes: pasta `constants/` com objeto agrupado (D3)

```ts
// modules/products/constants/pagination.constant.ts
export const PAGINATION = {
  PAGE_SIZE: 20,
  DEBOUNCE_MS: 300,
} as const
```

## Erros (`.error.ts`)

Base em `@/shared/errors`:

```ts
import { NotFoundError } from '@/shared/errors'

export class ProductNotFoundError extends NotFoundError {
  readonly code: string = 'PRODUCT_NOT_FOUND'
  constructor(productId: string, options?: { cause?: unknown }) {
    super(`Product ${productId} not found`, options)
  }
}
```

## Global loading (D11/D12)

```tsx
import { useGlobalLoading } from '@/shared/loading'

const { show, hide } = useGlobalLoading()
const mutation = useMutation({
  mutationFn: createProduct,
  onMutate: () => show(),
  onSettled: () => hide(),
})
```

## i18n (D10)

- Toda string visível em `modules/**` vem de `src/modules/{m}/locales/pt-BR/{m}.json`.
- Strings compartilhadas (`common`) em `src/shared/i18n/locales/pt-BR/common.json`.
- **Default — `useLocale`** para texto estático:
  ```tsx
  import { useLocale } from '@/shared/i18n'
  const { list } = useLocale('products')
  return <h1>{list.title}</h1>
  ```
- **Texto dinâmico — `useTranslate`** para interpolação/ICU:
  ```tsx
  import { useTranslate } from '@/shared/i18n'
  const translate = useTranslate('common.navbar')
  return <p>{translate('greeting', { name: user.name ?? '' })}</p>
  ```
- **Proibido string hardcoded em JSX renderizado** dentro de `modules/**`.
- **Não importar `useTranslations` direto de `next-intl`** — usar `useTranslate` de `@/shared/i18n`.

## Mocks (MSW)

- Handlers por módulo em `modules/{m}/mocks/{m}.mock.ts`.
- Agregados em `src/mocks/handlers.ts`.
- Habilitar via `NEXT_PUBLIC_API_MOCKING=enabled`.

## Nomes e types

- PascalCase componentes e classes, camelCase hooks/services/funções, SCREAMING_SNAKE constantes.
- **Kebab-case arquivos e pastas** — sem exceção.
- Params de componente: `NomeComponentParams` (ex: `ProductCardParams`). Nunca `Props`, `IProps`.
- Params de função/hook/service: `NomeFunctionParams` / `NomeHookParams`.
- Entidades: `PascalCase` puro (`Product`, `User`). DTOs: `NomeDto`/`NomeRequest`/`NomeResponse`.
- Sem prefixo `I` ou `T`. Sem `enum` — usar union literal ou `as const`.
- **Sem diminutivos / abreviações em código de aplicação.**
  - ❌ `const t = useLocale('home')`, `const tmp`, `const arr`, `const usr`
  - ✅ `const home = useLocale('home')` ou desestruturar (`const { title } = useLocale('home')`)
  - **Exceções aceitas**: `i`/`j` em loops, `id`, `e`/`event` em handlers, `err` em catch, `cn`, `_`.

## Estilos

- Em `*.screen.tsx` e `*.component.tsx`, **toda classe vem de `.styles.ts`** — `className="..."` literal proibido.
- Cada `.styles.ts` exporta **um único objeto `styles`** com `cva()`. Consumer usa `styles.role()`.

  ```ts
  // product-card.styles.ts
  export const styles = {
    container: cva(...),
    title: cva(...),
  }
  // product-card.component.tsx
  import { styles } from './product-card.styles'
  <div className={styles.container()}>
  ```

- Classes passadas a componentes de DS (HeroUI, etc.) também vêm de `.styles.ts`.
- Proibido `style={{...}}` estático e CSS em arquivo `.css` próprio fora do tema.

## TypeScript

- `any` proibido → `unknown` + zod narrow.
- `as` apenas com `as const`. Strict mode ativo.
- Retornos explícitos em API pública do módulo (barrel exports).

## React/Next

- `'use client'` na 1ª linha quando houver hook/evento.
- `key` com ID estável; nunca `index`.
- `next/image`, `next/font` sempre que possível.
- Server Components por padrão; Client quando interação real for necessária.

## Ambiente

- Nunca `process.env.X` em componente. Sempre via `@/config/env` (validado por zod).
- `NEXT_PUBLIC_*` documentada em `.env.example`.

## Rotas

- Toda rota privada nova entra em `src/config/routes.ts` (`PRIVATE_ROUTES`).
- Middleware em `src/middleware.ts` — NÃO modificar a lógica; só configurar `PRIVATE_ROUTES`.
- Bypass E2E via `TESTING=true` ou cookie `e2e_auth_bypass` é a única exceção permitida.

## Feature flags

- Sempre via `useFeatureFlag(name)` / `isFeatureEnabled(name, ctx)` do `@/shared/feature-flags`.
- Flags declaradas em `src/config/feature-flags.ts` com `owner` e `cleanupBy`.

## HTTP

- Client: `clientHttp.get/post/...` + `unwrap(response)` para lançar `HttpError` em `hasError`.
- Server: `const http = await serverHttp()` (factory por request).
- Params com array: usar `toQueryParams({ tag: ['a', 'b'] })`.
- Nunca serializar segredos em log — usar `redact()` de `@/shared/logger`.

## Segurança e LGPD

- Nunca logar token, senha, CPF ou email completo — usar `redact()`.
- Validação zod no server mesmo quando já validada no client.
- `dangerouslySetInnerHTML` proibido sem `DOMPurify`.
- `console.log` em produção proibido — usar `logger` estruturado.

## Testes (co-localizados)

- `.spec.tsx` SEMPRE ao lado do componente. Sem `__tests__/`.
- Todo componente com lógica, hook, service tem spec.
- Mock de HTTP via MSW, nunca `jest.mock` no http-client.
- Coverage mínima: 70% linhas, 80% em services e schemas.
- Descrições em pt-BR: `it('renderiza ...', ...)`.
- Specs que renderizam componentes com `useLocale` / `useTranslations` envolvem em `<NextIntlClientProvider locale="pt-BR" messages={...}/>`.

## Commits e PR

- Conventional Commits via commitlint: `feat(modulo)`, `fix(modulo)`, `chore`, `docs`.
- Branch: `feat/{modulo}-{desc}`, `fix/{modulo}-{desc}`.
- PR > 400 linhas: split salvo exceção justificada.

## Proibições duras

- Sem `any`.
- Sem `process.env` direto.
- Sem `fetch`/`axios` direto em `modules/**` (exceto Server Component com ISR).
- Sem `useEffect` para data fetching.
- Sem string literal visível ao usuário em `modules/**` — sempre via `useLocale`/`useTranslate`.
- Sem enum.
- Sem `moment`/`dayjs`.
- Sem reimplementação de middleware de auth.
- Sem leitura manual de token/roles do Keycloak.
- Sem `confirm()` nativo — usar Dialog.
- Sem `<input>` / `<button>` nativo quando o DS tiver equivalente.
- Sem sub-pacotes individuais de Hero UI (`@heroui/button`, etc.) — importar tudo de `@heroui/react`.
- Sem `lucide-react` substituído por outro pacote de ícones.

## Skills disponíveis (`.agents/skills/`)

Invoque as skills abaixo com `/nome-da-skill` quando a tarefa se encaixar:

| Skill                   | Quando usar                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| `heroui-react`          | Criar/usar qualquer componente `@heroui/react` — Button, Modal, Card, Form, temas oklch, instalação |
| `heroui-migration`      | Migrar componente de HeroUI v2 → v3 (compound components, remoção de Provider, Tailwind v4)         |
| `next-best-practices`   | Dúvida sobre RSC boundaries, route handlers, metadata, image/font, data patterns, error handling    |
| `next-cache-components` | Usar PPR, `use cache`, `cacheLife`, `cacheTag`, `updateTag` (Next.js 16+)                           |

> Skills fornecem contexto especializado ao agente — use antes de gerar código que envolva essas áreas.

## Docs de agente HeroUI (`.agents/heroui-*/AGENTS.md`)

Antes de qualquer tarefa envolvendo `@heroui/react`, leia os AGENTS.md abaixo. Eles indexam toda a documentação local de componentes e demos.

- **`.agents/heroui-react/AGENTS.md`** — índice completo da doc HeroUI v3: componentes, getting-started, theming, demos. Leia **sempre** que criar ou modificar um componente HeroUI.
- **`.agents/heroui-migration/AGENTS.md`** — índice da doc de migração v2 → v3: workflow, guias por componente, hooks removidos. Leia **sempre** que migrar código de HeroUI v2.

> Os docs ficam em `.agents/heroui-react/.heroui-docs/` e `.agents/heroui-migration/.heroui-docs/`. Não adivinhe a API — consulte os `.mdx` correspondentes antes de gerar código.

## Skills disponíveis (`.agents/skills/`)

Invoque as skills abaixo com `/nome-da-skill` quando a tarefa se encaixar. **Atenção:** A skill de estilo está estritamente submetida às regras de arquitetura globais (separação de `.styles.ts` e uso obrigatório do HeroUI).

| Skill                   | Quando usar                                                                                                                                                           |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `heroui-react`          | Criar/usar qualquer componente `@heroui/react` v3 — Button, Modal, Card, Form, temas oklch, instalação.                                                               |
| `next-best-practices`   | Dúvida sobre RSC boundaries, route handlers, metadata, image/font, data patterns, error handling.                                                                     |
| `next-cache-components` | Usar PPR, `use cache`, `cacheLife`, `cacheTag`, `updateTag` (Next.js 16+).                                                                                            |
| `ui-styling`            | Resolução de layouts e uso avançado do Tailwind. **Regra imutável:** Retornar o estilo sempre via `cva()` no arquivo `.styles.ts`. Proibido `className="..."` no JSX. |

## Antes de codar

- Leia este arquivo.
- Use o módulo [`src/modules/products/`](./src/modules/products/) como referência para criar módulos novos.

## Quando pedir confirmação

- Nome do módulo conflita com existente.
- Rota nova exige roles ainda não mapeadas.
- Tarefa envolve mudança em `middleware.ts`, `providers/`, `shared/` ou `config/`.
- Tarefa envolve introduzir dependência nova não listada acima.
