# PRD — Cadastro de Clientes (Host)

> Teste Técnico Localiza — Desenvolvedor Front-end (React + Next.js)
> Repositório **Host**. Consome o Microfrontend **Remote** (`teste-tecnico-localiza-remote`).
> Status: `APPROVED` · Fase spec-driven: **SPECIFY concluída** → pronto p/ PLAN

---

## 1. Objetivo

Construir a aplicação principal de **Cadastro de Clientes** com CRUD completo
(Listar, Cadastrar, Editar, Excluir), reaproveitando o boilerplate existente
deste repositório (Next.js 16 App Router + HeroUI + TanStack Query + MSW +
react-hook-form/zod).

O bloco de **endereço** (busca por CEP + campos derivados) **não é implementado
aqui** — é consumido do Remote via **Module Federation em runtime**.

**Sucesso =** avaliador clona, roda `pnpm i && pnpm dev` nos 2 repos, e realiza
CRUD de cliente ponta-a-ponta, com o endereço preenchido pelo componente remoto
via CEP, dados persistindo entre reloads.

### Usuário
Operador interno que cadastra/gerencia clientes. Sem multi-perfil, sem auth real
(fora de escopo pelo PDF).

### Por que assim
- **Reusar boilerplate**: o repo já tem o módulo `products` como CRUD de
  referência textbook. `clients` é um clone estrutural → maximiza nota de
  Arquitetura (40%) e Qualidade Técnica.
- **MF em runtime**: host é App Router + Turbopack + Next 16, onde
  `@module-federation/nextjs-mf` **como consumer não funciona**. Runtime
  `loadRemote` é bundler-agnóstico e preserva o boilerplate 100%.

---

## 2. Escopo

### Dentro (Host)
- Módulo `clients` espelhando a estrutura de `modules/products`.
- CRUD: listar (tabela/cards), criar, editar, excluir (com confirmação).
- Campos de **identidade** (donos do Host): Nome, E-mail, Telefone.
- Embutir o **bloco de endereço** vindo do Remote (`AddressForm`) dentro do
  formulário de cliente.
- Persistência real via **IndexedDB (Dexie) atrás dos handlers MSW**.
- Validação com react-hook-form + zod, máscaras de telefone.

### Fora (PDF: não avaliado)
Backend real, banco, autenticação/autorização/perfis, testes automatizados
(opcional — boilerplate já traz Jest/Playwright/Storybook; usar só se sobrar
tempo), observabilidade, responsividade avançada, deploy em nuvem.

### Decisão explícita — auth guard
Rotas `(private)` do boilerplate têm auth guard (Keycloak). Para o teste, o
módulo `clients` fica em **rota sem guard** (ou guard relaxado via feature-flag)
para rodar sem SSO. Documentar no README.

---

## 3. Tech Stack (já no repo)

| Camada | Escolha |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, React Compiler) |
| UI | React 19 + HeroUI 3 + Tailwind 4 |
| Data fetching | TanStack Query 5 |
| Mock/API | MSW 2 (intercepta HTTP no browser) |
| Persistência | **IndexedDB via Dexie** (nova dep) atrás do MSW |
| Forms | react-hook-form 7 + zod 3 + @hookform/resolvers |
| i18n | next-intl (pt-BR) |
| MF (consumer) | **@module-federation/enhanced/runtime** (`createInstance`+`loadRemote`) |

Dep a adicionar: `dexie`, `@module-federation/enhanced`.

> **Por que enhanced/runtime**: `nextjs-mf` não suporta App Router nem Next 16
> (deprecado, EOL fim-2026). O runtime `@module-federation/enhanced/runtime` é
> **bundler-agnóstico** (não precisa de plugin webpack no Host) → caminho oficial
> moderno, preserva Next 16 + Turbopack intactos. Remote (producer) fica Next 15
> Pages Router com nextjs-mf gerando o `remoteEntry` — repos independentes,
> versões diferentes é legítimo.

---

## 4. Arquitetura de dados (síntese do conflito IndexedDB × API)

Fluxo, seguindo o padrão do `products`:

```
UI (screen) → useClients()/useClientMutations() [TanStack Query]
            → clients.service.ts [clientHttp.get/post/put/delete → /api/clients]
            → MSW handler intercepta (browser)
            → Dexie repository (IndexedDB)  ← persistência real
```

- O **contrato HTTP** (`/api/clients`, `/api/clients/:id`) fica idêntico ao de
  `products` → mesmo `clientHttp` + `unwrap` + zod parse.
- O `STORE = Map` do mock de products é **substituído por um repositório Dexie**.
  MSW roda no service worker do browser → tem acesso a IndexedDB.
- Resultado: contrato de API "de verdade" + padrão do projeto + persistência
  entre reloads, tudo client-side, **sem backend**.

`NEXT_PUBLIC_API_MOCKING=enabled` liga o MSW.
`NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api`.

---

## 5. Modelo de domínio

```ts
// modules/clients/types/client.types.ts
type Address = {           // contrato ESPELHADO do Remote (ver §7)
  cep: string
  logradouro: string
  numero: string
  complemento?: string
  bairro: string
  cidade: string
  estado: string
}

type Client = {
  id: string               // uuid
  nome: string
  email: string
  telefone: string
  endereco: Address
  createdAt: string        // ISO
}

type ClientCreateInput = Omit<Client, 'id' | 'createdAt'>
type ClientUpdateInput = Partial<ClientCreateInput>
```

Validação (zod): `nome` min 3; `email` email; `telefone` regex BR
`(\d{2}) \d{4,5}-\d{4}`; `endereco` valida CEP `\d{5}-?\d{3}`, `numero`
obrigatório, `estado` 2 letras. Mensagens via chaves i18n (padrão products).

---

## 6. Estrutura de pastas (espelha `modules/products`)

```
src/modules/clients/
  components/
    client-card/            client-card.{component,types,styles,stories,spec}.tsx
    client-form/            → embute <RemoteAddressForm/>
    client-table/           (ou reusa card list)
  constants/                urls, query-keys, pagination
  errors/                   client-not-found.error.ts
  hooks/                    useClients, useClient, useClientMutations
  locales/pt-BR/clients.json
  mocks/                    clients.handlers.ts  → delega ao Dexie repo
  repository/               dexie-client.repository.ts  ← IndexedDB
  schemas/                  client.schema.ts
  screens/
    clients-list-screen/
    client-create-screen/
    client-edit-screen/
  services/                 clients.service.ts
  types/                    client.types.ts (inclui contrato Address)
  index.ts

src/shared/remote/          ← integração MF
  remote-address-form.component.tsx   (loadRemote + dynamic + fallback)
  mf-runtime.ts                        (init runtime, shared react)
```

App Router: `src/app/(...)/clients/{page,new,[id]/edit}`.

---

## 7. Contrato com o Remote (Module Federation)

- Remote expõe `remote/AddressForm` em `remoteEntry.js` (`http://localhost:3001`).
- Componente controlado: `<AddressForm value={Address} onChange={(a:Address)=>void} />`.
  Remote é dono de TODOS os campos de endereço (CEP, logradouro, número,
  complemento, bairro, cidade, estado) + autofill ViaCEP.
- Host importa via runtime (enhanced):
  ```ts
  import { createInstance, loadRemote } from '@module-federation/enhanced/runtime'
  // init único: createInstance({ name:'host', remotes:[{ name:'remote',
  //   entry:'http://localhost:3001/_next/static/chunks/remoteEntry.js' }],
  //   shared: { react:{singleton:true}, 'react-dom':{singleton:true} } })
  const AddressForm = dynamic(() => loadRemote('remote/AddressForm'), { ssr: false })
  ```
- **Tipo `Address` é duplicado** (2 repos independentes, sem pacote
  compartilhado). Fonte da verdade = Remote; Host espelha. Divergência = risco
  documentado.
- **React singleton**: init do MF runtime compartilha `react`/`react-dom` (share
  scope) p/ evitar dual-React. Remote usa React 19 (match host).
- Fallback: se `remoteEntry` offline, `RemoteAddressForm` renderiza aviso +
  inputs de endereço manuais degradados (não trava o CRUD).

---

## 8. Comandos

```bash
pnpm install
NEXT_PUBLIC_API_MOCKING=enabled pnpm dev      # host :3000  (remote deve estar :3001)
pnpm build
pnpm lint
pnpm test            # jest (se implementar)
pnpm test:e2e        # playwright (se implementar)
```

---

## 9. Code Style (padrão do repo — não inventar)

- Arquivos: `*.component.tsx`, `*.types.ts`, `*.styles.ts`, `*.schema.ts`,
  `*.service.ts`, `*.hook.ts`, `*.mock.ts`, `index.ts` barrel por pasta.
- Módulo feature-based; `shared/` p/ cross-cutting.
- Service = funções puras async usando `clientHttp` + `unwrap` + zod `.parse`.
- Erros de domínio como classes (`ClientNotFoundError extends ...`).
- Textos via i18n pt-BR; nada hardcoded na UI.
- `eslint-plugin-boundaries` ativo → respeitar camadas (screen→hook→service→http).

---

## 10. Boundaries

- **Always**: seguir estrutura do `products`; validar input com zod; textos i18n;
  `pnpm lint` limpo antes de commit; persistir via Dexie.
- **Ask first**: adicionar deps além de `dexie`/`@module-federation/runtime`;
  mudar `next.config.ts`; alterar auth/guard global; mudar contrato `Address`.
- **Never**: commitar segredos/.env; backend real ou banco externo; quebrar o
  boilerplate compartilhado (`shared/`) sem necessidade; remover MSW.

---

## 11. Critérios de sucesso (testáveis)

1. `clients` list mostra clientes persistidos (sobrevive a reload — IndexedDB).
2. Criar cliente: form valida, salva, aparece na lista.
3. Editar: carrega dados, salva alteração.
4. Excluir: confirmação + some da lista.
5. No form, o bloco de endereço vem do **Remote** (MF runtime); digitar CEP
   válido preenche logradouro/bairro/cidade/estado via ViaCEP.
6. Com Remote offline, Host não quebra (fallback).
7. `pnpm lint` sem erros; sem `any` novo; sem texto hardcoded.
8. README: setup, decisões arquiteturais, diagrama Host↔Remote.

---

## 12. Riscos

| Risco | Mitigação |
|---|---|
| Dual-React no MF runtime | Compartilhar react/react-dom no share scope; remote em React 19 |
| `loadRemote` + Turbopack | Runtime é client-side/bundler-agnóstico; `ssr:false` + dynamic |
| Contrato `Address` diverge entre repos | Fonte única = Remote; espelhar + documentar; validar com zod na borda |
| MSW + IndexedDB timing | MswProvider já bloqueia render até worker pronto; Dexie async |
| Auth guard bloqueia rota | clients em rota sem guard / flag |

---

## 13. Open Questions

- [ ] Lista em tabela (HeroUI Table) ou cards? → default: **tabela**.
- [ ] Detail screen separada ou edição inline? → default: **sem detail**, só
      list + create + edit (PDF pede só CRUD).
- [ ] Implementar testes? Boilerplate suporta; PDF não exige. → default: **só se
      sobrar tempo**, priorizar 1 spec do service + 1 e2e do fluxo.

---

## 14. Próxima fase
Após aprovação humana deste PRD → **PLAN** (ordem de implementação, checkpoints)
→ **TASKS** → **IMPLEMENT** (incremental, 1 task/vez).
