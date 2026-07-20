import type { ReactNode } from 'react'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'

import type { Client } from '../types/client.types'
import { useClients } from './useClients.hook'

jest.mock('../services/clients.service', () => ({
  listClients: jest.fn(),
}))

import { listClients } from '../services/clients.service'

const mockedListClients = listClients as jest.MockedFunction<typeof listClients>

const makeClient = (id: number): Client => ({
  id: `0000000${id}-4f89-41d3-9a0c-0305e82c3301`,
  name: `Cliente ${id}`,
  email: `cliente${id}@example.com`,
  phone: '(31) 98888-1234',
  address: {
    zipCode: '30140-071',
    street: 'Rua X',
    number: '1',
    complement: '',
    neighborhood: 'Centro',
    city: 'BH',
    state: 'MG',
  },
  createdAt: '2026-01-01T00:00:00.000Z',
})

const wrapper = ({ children }: { children: ReactNode }) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}

beforeEach(() => {
  jest.clearAllMocks()
})

describe('useClients', () => {
  it('pagina no client-side: fatia os items da página pedida', async () => {
    const items = Array.from({ length: 8 }, (_, i) => makeClient(i + 1))
    mockedListClients.mockResolvedValue({ items, total: 8 })

    const { result } = renderHook(() => useClients({ pagination: { page: 2, perPage: 3 } }), { wrapper })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data.items).toEqual(items.slice(3, 6))
    expect(result.current.data.total).toBe(8)
    expect(result.current.data.totalPages).toBe(3)
    expect(result.current.data.page).toBe(2)
    expect(result.current.data.perPage).toBe(3)
  })

  it('usa PAGE_SIZE padrão e página 1 sem paginação explícita', async () => {
    const items = Array.from({ length: 10 }, (_, i) => makeClient(i + 1))
    mockedListClients.mockResolvedValue({ items, total: 10 })

    const { result } = renderHook(() => useClients(), { wrapper })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))

    expect(result.current.data.perPage).toBe(6)
    expect(result.current.data.items).toHaveLength(6)
    expect(result.current.data.totalPages).toBe(2)
  })

  it('não executa a query quando enabled é false', () => {
    renderHook(() => useClients({ enabled: false }), { wrapper })
    expect(mockedListClients).not.toHaveBeenCalled()
  })
})
