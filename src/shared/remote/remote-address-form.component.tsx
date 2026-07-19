'use client'

import { Component, type ComponentType, type ReactNode } from 'react'
import dynamic from 'next/dynamic'

import { Skeleton } from '@heroui/react'

import { useLocale } from '@/shared/i18n'

import { loadRemoteModule } from './mf-runtime'
import type { AddressValue, RemoteAddressFormParams } from './remote-address-form.types'

const REMOTE_MODULE = 'remote/AddressForm'

const styles = {
  wrapper: 'flex flex-col gap-4 rounded-md border border-default-200 p-4',
  warning: 'rounded-md border border-warning-300 bg-warning-50 px-3 py-2 text-sm text-warning-700',
  grid: 'grid grid-cols-1 gap-3 sm:grid-cols-2',
  field: 'flex flex-col gap-1',
  label: 'text-sm font-medium',
  input: 'rounded-md border border-default-200 px-3 py-2 text-sm',
  error: 'text-xs text-danger',
}

/**
 * Placeholder no mesmo formato do `remote/AddressForm`. Larguras seguem a mesma
 * className do `TextField` real na mesma posição do flex — evita layout shift/flick
 * ao trocar pro remoto real.
 *
 * IMPORTANTE: dentro da linha (`flex gap-4`, main-axis horizontal), um campo sem
 * `flex-1` usa `flex-basis:auto` (shrink-to-fit pelo conteúdo). Como o skeleton
 * não tem conteúdo real, `max-w` sozinho colapsaria pra ~0 — por isso `number` e
 * `state` usam largura FIXA (`w-[Npx]`), não `max-w`. Já `zipCode`/`street`/`neighborhood`
 * ficam na coluna externa (`flex-col`, cross-axis = stretch) e `complement`/`city`
 * usam `flex-1` (flex-grow, também determinístico) — esses três não sofrem do problema.
 */
const fieldSkeleton = (key: string, labelWidth: string, wrapperClassName = '', withDescription = false) => (
  <div key={key} className={`flex flex-col gap-1 ${wrapperClassName}`}>
    <Skeleton className={`h-3.5 ${labelWidth} rounded`} />
    <Skeleton className="h-10 w-full rounded-md" />
    {withDescription && <Skeleton className="h-3 w-56 rounded" />}
  </div>
)

function AddressSkeleton() {
  return (
    <div className="flex flex-col gap-4" data-testid="remote-address-skeleton">
      {fieldSkeleton('zipCode', 'w-8', 'max-w-[220px]', true)}
      {fieldSkeleton('street', 'w-20')}
      <div className="flex gap-4">
        {fieldSkeleton('number', 'w-14', 'w-[140px]')}
        {fieldSkeleton('complement', 'w-24', 'flex-1')}
      </div>
      {fieldSkeleton('neighborhood', 'w-12')}
      <div className="flex gap-4">
        {fieldSkeleton('city', 'w-12', 'flex-1')}
        {fieldSkeleton('state', 'w-12', 'w-[100px]')}
      </div>
    </div>
  )
}

/**
 * Fallback degradado: inputs manuais de endereço quando o Remote está offline.
 * Renderizado inteiramente pelo Host — usa `useLocale` normal (sem fronteira
 * de Module Federation no meio), diferente do `locale` prop repassado ao Remote real.
 */
function AddressFallback({ value, onChange, errors }: RemoteAddressFormParams) {
  const set = (key: keyof AddressValue) => (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...value, [key]: event.target.value })
  }

  const text = useLocale('clients').address

  const field = (key: keyof AddressValue, label: string, placeholder: string) => (
    <div className={styles.field}>
      <label htmlFor={`address-${key}`} className={styles.label}>
        {label}
      </label>
      <input
        id={`address-${key}`}
        className={styles.input}
        placeholder={placeholder}
        value={value[key] ?? ''}
        onChange={set(key)}
        data-testid={`address-${key}`}
      />
      {errors?.[key] && <span className={styles.error}>{errors[key]}</span>}
    </div>
  )

  return (
    <div className={styles.wrapper} data-testid="remote-address-fallback">
      <p className={styles.warning}>{text.offlineWarning}</p>
      <div className={styles.grid}>
        {field('zipCode', text.zipCode, text.zipCodePlaceholder)}
        {field('street', text.street, text.streetPlaceholder)}
        {field('number', text.number, text.numberPlaceholder)}
        {field('complement', text.complement, text.complementPlaceholder)}
        {field('neighborhood', text.neighborhood, text.neighborhoodPlaceholder)}
        {field('city', text.city, text.cityPlaceholder)}
        {field('state', text.state, text.statePlaceholder)}
      </div>
    </div>
  )
}

type AddressFormBoundaryProps = {
  children: ReactNode
  fallback: ReactNode
}

type AddressFormBoundaryState = {
  hasError: boolean
}

/**
 * O remote roda com React próprio, NÃO compartilhado como singleton (ver
 * `shared: {}` no `next.config.js` do remote) — dual-React isolado por design,
 * documentado como seguro desde que nada cruze a fronteira via Context.
 *
 * Isolamento "por contrato" não é isolamento real: se algo estourar dentro do
 * remote (ex.: dispatcher de hook da cópia errada de React), o erro sobe como
 * qualquer erro de render normal. Como o Host não tem `error.tsx` em lugar
 * nenhum, esse throw sem boundary derruba a árvore até a raiz — e some com o
 * `ClientForm` inteiro (nome/email/telefone inclusos), não só o bloco de
 * endereço. Essa boundary contém o crash aqui, no lugar onde ele nasce.
 */
class AddressFormBoundary extends Component<AddressFormBoundaryProps, AddressFormBoundaryState> {
  state: AddressFormBoundaryState = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: unknown) {
    console.error('[RemoteAddressForm] erro no remote — caindo pro fallback manual:', error)
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

/**
 * Carrega `remote/AddressForm` via Module Federation em runtime.
 * `ssr:false` — o runtime é client-side (Turbopack + dynamic).
 * Se o `remoteEntry` estiver offline, o loader captura o erro e devolve o
 * fallback manual → o CRUD nunca trava.
 */
const AddressFormDynamic = dynamic<RemoteAddressFormParams>(
  async () => {
    try {
      const mod = await loadRemoteModule<
        { default: ComponentType<RemoteAddressFormParams> } | ComponentType<RemoteAddressFormParams>
      >(REMOTE_MODULE)
      const Component = (mod as { default?: ComponentType<RemoteAddressFormParams> }).default
        ?? (mod as ComponentType<RemoteAddressFormParams>)
      return { default: Component }
    } catch {
      return { default: AddressFallback }
    }
  },
  {
    ssr: false,
    loading: () => <AddressSkeleton />,
  },
)

export function RemoteAddressForm(props: RemoteAddressFormParams) {
  return (
    <AddressFormBoundary fallback={<AddressFallback {...props} />}>
      <AddressFormDynamic {...props} />
    </AddressFormBoundary>
  )
}
