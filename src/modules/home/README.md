# Módulo: home

Módulo mínimo da rota raiz (`/`). Hello world privado da área autenticada.
Use o módulo [`products`](../products/README.md) como referência ao criar
módulos completos.

## Rotas expostas

| Rota | Permissões             | Componente   |
| ---- | ---------------------- | ------------ |
| `/`  | `Localiza:colaborador` | `HomeScreen` |

## Estrutura

```
home/
├── screens/
│   └── HomeScreen/
│       ├── HomeScreen.screen.tsx
│       ├── HomeScreen.types.ts
│       ├── HomeScreen.styles.ts
│       ├── HomeScreen.spec.tsx
│       ├── HomeScreen.stories.tsx
│       └── index.ts
├── constants/
│   ├── texts.constant.ts
│   └── index.ts
├── index.ts
└── README.md
```

## i18n

Todas as strings visíveis vêm de `src/locales/pt-BR/home.json`.
Para alterar um texto, edite o JSON — nunca hardcode.

## Consumido em

- `src/app/(private)/page.tsx`
