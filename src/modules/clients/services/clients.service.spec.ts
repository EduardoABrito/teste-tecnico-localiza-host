import { HttpError } from '@/shared/errors'
import type { HttpResponse } from '@/shared/http'

import { ClientNotFoundError } from '../errors'
import {
  createClient,
  deleteClient,
  getClientById,
  listClients,
  updateClient,
} from './clients.service'

// Mock da camada HTTP: `unwrap`/`toQueryParams` reimplementados fiéis ao real
// (ver `http.adapter.ts`), `clientHttp` vira um conjunto de spies controláveis.
// `HttpError` continua vindo de `@/shared/errors` (real) — necessário para os
// `instanceof HttpError` dentro do service.
jest.mock('@/shared/http', () => {
  const { HttpError: RealHttpError } = jest.requireActual('@/shared/errors')
  return {
    clientHttp: {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
    },
    unwrap: (res: HttpResponse<unknown>) => {
      if (res.hasError) {
        throw new RealHttpError(res.statusText || `HTTP error ${res.status}`, res.status, res.url ?? '', res.data)
      }
      if (res.data === undefined || res.data === null) {
        throw new RealHttpError('Empty response body', res.status, res.url ?? '', res.data)
      }
      return res.data
    },
    toQueryParams: (params: Record<string, unknown>) => params,
    HttpError: RealHttpError,
  }
})

import { clientHttp } from '@/shared/http'

const mockedHttp = clientHttp as jest.Mocked<typeof clientHttp>

const client = {
  id: '3f2504e0-4f89-41d3-9a0c-0305e82c3301',
  name: 'Maria Silva',
  email: 'maria@example.com',
  phone: '(31) 98888-1234',
  address: {
    zipCode: '30140-071',
    street: 'Av. do Contorno',
    number: '1000',
    complement: '',
    neighborhood: 'Funcionários',
    city: 'Belo Horizonte',
    state: 'MG',
  },
  createdAt: '2026-01-01T00:00:00.000Z',
}

const ok = <T>(data: T): HttpResponse<T> => ({ hasError: false, data, status: 200 })
const fail = (status: number): HttpResponse<null> => ({
  hasError: true,
  data: null,
  status,
  statusText: 'error',
  url: '/clients',
})

beforeEach(() => {
  jest.clearAllMocks()
})

describe('listClients', () => {
  it('retorna items validados e total derivado do tamanho', async () => {
    mockedHttp.get.mockResolvedValue(ok([client, client]))
    const result = await listClients()
    expect(result).toEqual({ items: [client, client], total: 2 })
    expect(mockedHttp.get).toHaveBeenCalledWith('/clients', { params: {} })
  })

  it('propaga o filtro de busca nos query params', async () => {
    mockedHttp.get.mockResolvedValue(ok([]))
    await listClients({ search: 'maria' })
    expect(mockedHttp.get).toHaveBeenCalledWith('/clients', { params: { search: 'maria' } })
  })
})

describe('getClientById', () => {
  it('retorna o cliente validado', async () => {
    mockedHttp.get.mockResolvedValue(ok(client))
    await expect(getClientById(client.id)).resolves.toEqual(client)
    expect(mockedHttp.get).toHaveBeenCalledWith(`/clients/${client.id}`)
  })

  it('mapeia 404 para ClientNotFoundError', async () => {
    mockedHttp.get.mockResolvedValue(fail(404))
    await expect(getClientById(client.id)).rejects.toBeInstanceOf(ClientNotFoundError)
  })

  it('propaga erros não-404', async () => {
    mockedHttp.get.mockResolvedValue(fail(500))
    await expect(getClientById(client.id)).rejects.toBeInstanceOf(HttpError)
  })
})

describe('createClient', () => {
  it('envia o input e retorna o cliente criado', async () => {
    const input = { ...client } as Partial<typeof client>
    delete input.id
    delete input.createdAt
    mockedHttp.post.mockResolvedValue(ok(client))
    await expect(createClient(input)).resolves.toEqual(client)
    expect(mockedHttp.post).toHaveBeenCalledWith('/clients', input)
  })
})

describe('updateClient', () => {
  it('atualiza e retorna o cliente', async () => {
    mockedHttp.put.mockResolvedValue(ok(client))
    await expect(updateClient({ id: client.id, input: { name: 'Novo' } })).resolves.toEqual(client)
    expect(mockedHttp.put).toHaveBeenCalledWith(`/clients/${client.id}`, { name: 'Novo' })
  })

  it('mapeia 404 para ClientNotFoundError', async () => {
    mockedHttp.put.mockResolvedValue(fail(404))
    await expect(updateClient({ id: client.id, input: {} })).rejects.toBeInstanceOf(ClientNotFoundError)
  })
})

describe('deleteClient', () => {
  it('resolve sem erro em sucesso (204)', async () => {
    mockedHttp.delete.mockResolvedValue({ hasError: false, data: null, status: 204 })
    await expect(deleteClient(client.id)).resolves.toBeUndefined()
    expect(mockedHttp.delete).toHaveBeenCalledWith(`/clients/${client.id}`)
  })

  it('mapeia 404 para ClientNotFoundError', async () => {
    mockedHttp.delete.mockResolvedValue(fail(404))
    await expect(deleteClient(client.id)).rejects.toBeInstanceOf(ClientNotFoundError)
  })

  it('lança HttpError em outras falhas', async () => {
    mockedHttp.delete.mockResolvedValue(fail(500))
    await expect(deleteClient(client.id)).rejects.toBeInstanceOf(HttpError)
  })
})
