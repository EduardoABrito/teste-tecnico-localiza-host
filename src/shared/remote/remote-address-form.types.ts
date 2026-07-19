import type { SupportedLocale } from '@/config/i18n.constants'

/**
 * Contrato `Address` — ESPELHO do Remote (fonte da verdade = Remote).
 * Definido aqui (camada shared) para não acoplar `shared/remote` a um módulo
 * de feature. O `Address` do módulo `clients` é estruturalmente idêntico.
 */
export type AddressValue = {
  zipCode: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
}

/** Mensagens de erro por campo — mesmo shape aceito pelo `remote/AddressForm`. */
export type RemoteAddressErrors = Partial<Record<keyof AddressValue, string>>

export type RemoteAddressFormParams = {
  value: AddressValue
  onChange: (value: AddressValue) => void
  /**
   * Locale atual do Host. A tradução mora no Remote (`AddressForm`'s próprio
   * dicionário) — o Host só informa qual usar, sem Context cruzando a
   * fronteira do Module Federation. O fallback local (Remote offline) traduz
   * por conta própria via `@/shared/i18n`.
   */
  locale: SupportedLocale
  errors?: RemoteAddressErrors
}
