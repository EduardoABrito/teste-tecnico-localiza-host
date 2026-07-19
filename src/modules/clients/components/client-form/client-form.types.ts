import type { Client } from '../../types/client.types'

export type ClientFormMode = 'create' | 'edit'

export type ClientFormParams = {
  mode: ClientFormMode
  clientId?: string
  initialClient?: Client
}
