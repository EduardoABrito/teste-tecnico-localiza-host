import type { z } from 'zod'

import type { addressSchema, clientCreateSchema, clientSchema, clientUpdateSchema } from '../schemas/client.schema'

/** Contrato `Address` espelhado do Remote (ver `client.schema.ts`). */
export type Address = z.infer<typeof addressSchema>

export type Client = z.infer<typeof clientSchema>

export type ClientCreateInput = z.infer<typeof clientCreateSchema>
export type ClientUpdateInput = z.infer<typeof clientUpdateSchema>

export type ClientListItem = Pick<Client, 'id' | 'name' | 'email' | 'phone' | 'createdAt'>

export type ListClientsParams = {
  search?: string
}

export type ListClientsResult = {
  items: Client[]
  total: number
}

export type PaginationParams = {
  page: number
  perPage: number
}

export type UseClientsParams = {
  filters?: ListClientsParams
  pagination?: PaginationParams
  enabled?: boolean
}

export type UseClientsResult = {
  items: Client[]
  total: number
  page: number
  perPage: number
  totalPages: number
}

export type UseClientMutationsResult = {
  create: (input: ClientCreateInput) => Promise<Client>
  update: (params: { id: string; input: ClientUpdateInput }) => Promise<Client>
  remove: (id: string) => Promise<void>
  isPending: boolean
}
