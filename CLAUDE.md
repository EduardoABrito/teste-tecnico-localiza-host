# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Authoritative conventions

**`AGENTS.md` is the source of truth for all project rules** — stack, file naming, architecture, testing, prohibitions. Read it in full before generating any code. It is written in pt-BR and is enforced (many rules are ESLint-hard). This file only adds the operational commands and the cross-file "big picture" that AGENTS.md assumes you already grasp.

Notes: `AGENTS.md` references `decisions.md` and `KNOWN_ISSUES.md` — these do **not** exist in the repo (the `Dxx` decision codes it cites are inline only).

## Commands

Package manager is **pnpm** (`pnpm-lock.yaml`).

```bash
pnpm dev                 # Next dev server (Turbopack) on :3000
pnpm build               # next build + serwist build (PWA service worker)
pnpm start               # serve standalone build

pnpm lint                # eslint (boundaries, import-sort, no-fetch-in-modules, etc.)

pnpm test                # Jest (jsdom) — unit: hooks, zod schemas, services (MSW), errors, formatters
pnpm test:watch
pnpm test:coverage       # min 70% lines / 80% services & schemas
pnpm test:e2e            # Playwright — testMatch '**/*.e2e.ts' (co-located in modules, no root e2e/ dir)
pnpm test:e2e:ui
pnpm test:e2e:debug

pnpm storybook           # Storybook :6006 — component tests via @storybook/addon-vitest (real Chromium)
pnpm build-storybook
```

Run a single Jest test: `pnpm test -- src/modules/clients/hooks/useClients.hook.spec.ts` or `pnpm test -- -t "renderiza"`.
Run a single E2E: `pnpm test:e2e -- src/modules/clients/clients.e2e.ts`.

There is **no `test-storybook` script** despite AGENTS.md citing `pnpm test-storybook`; component tests run through the Storybook Vitest addon (`pnpm storybook` / the addon panel), configured in `vitest.config.ts` + `.storybook/`.

## Architecture big picture

Next.js 16 (App Router, React 19 + React Compiler, Turbopack) PWA. **No authentication** — all routes public; the former Keycloak/next-auth boilerplate was removed.

**Vertical slices.** Domain code lives in `src/modules/{module}/`. A module may import only from `@/shared`, `@/config`, `@/types` — **never from another module** (ESLint `boundaries`). `src/app/` is a thin routing layer that only pulls from modules + shared. `src/modules/clients/` is the reference implementation for any new module.

**Mock-first data layer (the key non-obvious flow).** There is no real backend. A request goes:

```
component → hook (TanStack Query) → service (@/shared/http clientHttp)
          → MSW handler (src/modules/{m}/mocks) → Dexie repository (IndexedDB)
```

So `clients.service.ts` makes real HTTP calls to `/api/clients`, which MSW intercepts in the browser and services from a Dexie/IndexedDB repository — data actually persists client-side. MSW is gated by `NEXT_PUBLIC_API_MOCKING=enabled`; handlers are aggregated in `src/shared/mocks/handlers.ts`. Tests never hit the network — they reuse the same MSW handlers.

**HTTP is wrapped, always.** Never `fetch`/`axios` in `modules/**` (ESLint-blocked). Use `clientHttp` + `unwrap()` (client) or `await serverHttp()` (server, imported via explicit path `@/shared/http/providers/server.provider` to keep `server-only` out of the client bundle).

**Shared capabilities use swappable providers.** `src/shared/{capability}/providers/` holds the concrete implementation behind a stable barrel — see `http`, `logger` (console), `feature-flags` (config), `loading`, `query-client`, `query-states` (nuqs), `i18n`, `mocks`. Consume via the capability's public hook/function, not the provider directly.

**Module Federation remote.** `src/shared/remote/` consumes a microfrontend (address form) at runtime via `@module-federation/enhanced/runtime` (`createInstance`) — bundler-agnostic, no webpack plugin, because `nextjs-mf` doesn't support Next 16 / App Router. React/ReactDOM are shared as singletons. Remote entry: `NEXT_PUBLIC_REMOTE_ENTRY` (default `:3001`). If the remote is offline, `RemoteAddressForm` renders a fallback.

**i18n.** `next-intl`, default locale pt-BR (en-US present). Module strings in `src/modules/{m}/locales/{locale}/{m}.json`; shared in `src/shared/i18n/locales`. Consume via `useLocale()` (static) / `useTranslate()` (interpolation) from `@/shared/i18n` — never import `useTranslations` from `next-intl` directly, never hardcode user-visible strings in `modules/**`.

**Env.** Never `process.env.X` in components — import validated `env` from `@/config/env` (zod). New `NEXT_PUBLIC_*` vars go in `.env.example`.

## Hard rules that bite most often (see AGENTS.md for full list)

- Every new `.component.tsx`/`.screen.tsx` requires co-located `.spec.tsx` (Jest) **and** `.stories.tsx` (Storybook). Every new module needs ≥1 `.e2e.ts`.
- kebab-case for **all** files/folders, with a role extension (`.component.tsx`, `.hook.ts`, `.service.ts`, `.schema.ts`, `.styles.ts`, `.error.ts`, `.mock.ts`, …). Only `index.ts` barrels omit a role extension.
- Every className comes from a `.styles.ts` `cva()` object (`styles.role()`) — literal `className="..."` and static `style={{}}` in components/screens are prohibited.
- UI only from `@heroui/react` (single package, not sub-packages); icons only from `lucide-react`. No native `<input>`/`<button>`/`confirm()` when the DS has an equivalent.
- Functions with 2+ params take a single typed object (`NameParams`). No `any` (use `unknown` + zod), no `enum` (union literals / `as const`), no `useEffect` for data fetching, no `moment`/`dayjs` (use `date-fns` UTC).
- Component prop types are named `NameComponentParams` (not `Props`/`IProps`) and live in a separate `.types.ts` — no inline `interface`/`type` in `.component.tsx`/`.screen.tsx`.

## Skills & MCP (from AGENTS.md)

Before any `@heroui/react` work, read `.agents/heroui-react/AGENTS.md` (local v3 component docs index) and use the `heroui-react` skill. For v2→v3 migration use `heroui-migration`. For RSC/routing/caching use `next-best-practices` / `next-cache-components`. MCP servers configured in `.mcp.json`: `storybook` (:6006), `heroui-migration`.
