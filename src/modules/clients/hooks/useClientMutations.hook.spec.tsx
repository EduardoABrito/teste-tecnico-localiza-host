import type { ReactNode } from 'react'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, renderHook, waitFor } from '@testing-library/react'

import { GlobalLoadingProvider } from '@/shared/loading'

import type { Client } from '../types/client.types'
import { useClientMutations } from './useClientMutations.hook'

jest.mock('../services/clients.service', () => ({
  createClient: jest.fn(),
  updateClient: jest.fn(),
  deleteClient: jest.fn(),
}))

import { createClient, deleteClient, updateClient } from '../services/clients.service'

const mockedCreate = createClient as jest.MockedFunction<typeof createClient>
const mockedUpdate = updateClient as jest.MockedFunction<typeof updateClient>
const mockedDelete = deleteClient as jest.MockedFunction<typeof deleteClient>

const client: Client = {
  id: '3f2504e0-4f89-41d3-9a0c-0305e82c3301',
  name: 'Maria Silva',
  email: 'maria@example.com',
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
}

const input = {
  name: client.name,
  email: client.email,
  phone: client.phone,
  address: client.address,
}

const makeWrapper = () => {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
  const invalidateSpy = jest.spyOn(queryClient, 'invalidateQueries')
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <GlobalLoadingProvider>{children}</GlobalLoadingProvider>
    </QueryClientProvider>
  )
  return { wrapper, invalidateSpy }
}

beforeEach(() => {
  jest.clearAllMocks()
})

describe('useClientMutations', () => {
  it('create chama o service e invalida a lista', async () => {
    mockedCreate.mockResolvedValue(client)
    const { wrapper, invalidateSpy } = makeWrapper()
    const { result } = renderHook(() => useClientMutations(), { wrapper })

    await act(async () => {
      await result.current.create(input)
    })

    expect(mockedCreate).toHaveBeenCalledWith(input, expect.anything())
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['clients-list'] })
    await waitFor(() => expect(result.current.isPending).toBe(false))
  })

  it('update chama o service e invalida lista + detalhe', async () => {
    mockedUpdate.mockResolvedValue(client)
    const { wrapper, invalidateSpy } = makeWrapper()
    const { result } = renderHook(() => useClientMutations(), { wrapper })

    await act(async () => {
      await result.current.update({ id: client.id, input })
    })

    expect(mockedUpdate).toHaveBeenCalledWith({ id: client.id, input }, expect.anything())
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['clients-list'] })
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ['client-detail', client.id] })
  })

  it('remove chama o service de exclusão', async () => {
    mockedDelete.mockResolvedValue(undefined)
    const { wrapper } = makeWrapper()
    const { result } = renderHook(() => useClientMutations(), { wrapper })

    await act(async () => {
      await result.current.remove(client.id)
    })

    expect(mockedDelete).toHaveBeenCalledWith(client.id, expect.anything())
  })
})
