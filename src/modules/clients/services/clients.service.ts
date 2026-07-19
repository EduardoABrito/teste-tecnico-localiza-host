import { HttpError } from '@/shared/errors'
import { clientHttp, toQueryParams, unwrap } from '@/shared/http'

import { URLS } from '../constants'
import { ClientNotFoundError } from '../errors'
import { clientListSchema, clientSchema } from '../schemas/client.schema'
import type {
  Client,
  ClientCreateInput,
  ClientUpdateInput,
  ListClientsParams,
  ListClientsResult,
} from '../types/client.types'

export async function listClients(params: ListClientsParams = {}): Promise<ListClientsResult> {
  const queryParams = toQueryParams({ search: params.search })
  const response = await clientHttp.get<unknown>(URLS.LIST, { params: queryParams })
  const raw = unwrap(response)
  const items = clientListSchema.parse(raw)
  return { items, total: items.length }
}

export async function getClientById(id: string): Promise<Client> {
  try {
    const response = await clientHttp.get<unknown>(URLS.DETAIL(id))
    const raw = unwrap(response)
    return clientSchema.parse(raw)
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      throw new ClientNotFoundError(id, { cause: err })
    }
    throw err
  }
}

export async function createClient(input: ClientCreateInput): Promise<Client> {
  const response = await clientHttp.post<unknown>(URLS.CREATE, input)
  const raw = unwrap(response)
  return clientSchema.parse(raw)
}

export type UpdateClientParams = {
  id: string
  input: ClientUpdateInput
}

export async function updateClient({ id, input }: UpdateClientParams): Promise<Client> {
  try {
    const response = await clientHttp.put<unknown>(URLS.UPDATE(id), input)
    const raw = unwrap(response)
    return clientSchema.parse(raw)
  } catch (err) {
    if (err instanceof HttpError && err.status === 404) {
      throw new ClientNotFoundError(id, { cause: err })
    }
    throw err
  }
}

export async function deleteClient(id: string): Promise<void> {
  // DELETE responde 204 sem corpo — `unwrap` (que exige body) não se aplica.
  // Tratamos o status diretamente, mapeando 404 → ClientNotFoundError.
  const response = await clientHttp.delete<unknown>(URLS.DELETE(id))
  if (!response.hasError) return
  if (response.status === 404) {
    throw new ClientNotFoundError(id)
  }
  throw new HttpError(response.statusText ?? `HTTP error ${response.status}`, response.status, response.url ?? '', response.data)
}
