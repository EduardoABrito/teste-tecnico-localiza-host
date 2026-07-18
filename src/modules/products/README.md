# Módulo: products

Módulo demo de referência. Exercita todos os padrões do template:
listagem com filtros (`nuqs`), detalhe, formulário (RHF + zod),
classes de erro, global loading, mocks MSW e i18n.

> **Use este módulo como base ao criar novos módulos.** Duplique a pasta,
> renomeie tudo (`Product` → `NomeNovo`, `products` → `nome-novo`,
> `PRODUCT_*` → `NOME_NOVO_*`), atualize `src/locales/pt-BR/{m}.json` e
> `src/config/routes.ts`.

## Rotas expostas

| Rota                  | Permissões             | Componente            | Modo do form |
| --------------------- | ---------------------- | --------------------- | ------------ |
| `/products`           | `localiza:colaborador` | `ProductsListScreen`  | —            |
| `/products/new`       | `localiza:colaborador` | `ProductFormScreen`   | `create`     |
| `/products/[id]`      | `localiza:colaborador` | `ProductDetailScreen` | —            |
| `/products/[id]/edit` | `localiza:colaborador` | `ProductFormScreen`   | `edit`       |

## Estrutura

```
products/
├── screens/
│   ├── ProductsListScreen/      # listagem + filtros
│   ├── ProductDetailScreen/     # detalhe com tratamento de NotFound
│   └── ProductFormScreen/       # create/edit
├── components/
│   ├── ProductCard/
│   └── ProductFilterBar/
├── hooks/
│   ├── useProducts.hook.ts          # listagem (TanStack Query)
│   ├── useProduct.hook.ts           # detalhe por id
│   ├── useProductMutations.hook.ts  # create/update/delete + globalLoading
│   └── useProductsFilters.hook.ts   # nuqs (search, category, page)
├── services/
│   └── products.service.ts          # HTTP via @/shared/http
├── schemas/
│   └── product.schema.ts            # productSchema, productCreateSchema, ...
├── types/
│   └── product.types.ts             # Product, ListProductsParams, ...
├── interfaces/                      # opcional
├── constants/
│   ├── pagination.constant.ts       # PAGINATION (PAGE_SIZE, ...)
│   ├── query-keys.constant.ts       # QUERY_KEYS
│   ├── urls.constant.ts             # URLS
│   └── categories.constant.ts       # CATEGORIES.LIST
├── errors/
│   ├── product-not-found.error.ts   # extends NotFoundError
│   └── product-validation.error.ts  # extends ValidationError
├── mocks/
│   └── products.mock.ts             # MSW handlers (30 produtos hardcoded)
├── index.ts                         # barrel público
└── README.md
```

## Padrões exercitados

### Extensões por papel

Toda a árvore segue `Nome.papel.ts(x)`: `.screen.tsx`, `.component.tsx`,
`.hook.ts`, `.service.ts`, `.schema.ts`, `.types.ts`, `.styles.ts`,
`.constant.ts`, `.error.ts`, `.mock.ts`, `.spec.tsx`, `.stories.tsx`.

### Funções com 2+ parâmetros → objeto tipado (D14)

- `useProducts({ filters, enabled })`
- `useProduct({ id, enabled })`
- `updateProduct({ id, input })`

### Constantes em objeto `as const` quando 2+ valores

Veja `pagination.constant.ts`, `query-keys.constant.ts`, `urls.constant.ts`.

### Classes de erro

- `ProductNotFoundError` herda de `@/shared/errors` `NotFoundError`.
- `ProductValidationError` herda de `ValidationError`.
- `getProductById` re-lança `HttpError(status=404)` como `ProductNotFoundError`.

### Global loading (D11/D12)

`useProductMutations` chama `show()`/`hide()` do `useGlobalLoading`
manualmente em `onMutate`/`onSettled`. Submits do formulário disparam
o overlay automaticamente.

### i18n (D10)

Todas as strings visíveis vêm de `src/locales/pt-BR/products.json`.
Mensagens de erro do zod usam chaves (`'products.errors.nameMin'`) que
o form resolve via `t()` ao renderizar.

### Mocks

`products.mock.ts` mantém um `Map` em memória e responde GET/POST/PUT/DELETE.
Habilite via `NEXT_PUBLIC_API_MOCKING=enabled`.

## Como adicionar uma chave i18n nova

1. Editar `src/locales/pt-BR/products.json`.
2. Consumir via `useLocale('products')` (de `@/shared/i18n`) e desestruturar
   o sub-namespace: `const { detail } = useLocale('products')` →
   `{detail.title}`. Use `useTranslations` apenas quando precisar de
   interpolação (`t('greeting', { name })`) ou ICU/plural.
3. Não hardcodar strings visíveis — regra do AGENTS.md.

## Como rodar global loading num submit novo

```tsx
const { show, hide } = useGlobalLoading()
const mutation = useMutation({
  mutationFn: createX,
  onMutate: () => show(),
  onSettled: () => hide(),
})
```

## Consumido em

- `src/app/(private)/products/page.tsx`
- `src/app/(private)/products/new/page.tsx`
- `src/app/(private)/products/[id]/page.tsx`
- `src/app/(private)/products/[id]/edit/page.tsx`
