import { NextIntlClientProvider } from 'next-intl'

import { fireEvent, render, screen, waitFor } from '@testing-library/react'

import clientsMessages from '@/modules/clients/locales/pt-BR/clients.json'

import type { Client } from '../../types/client.types'
import { ClientForm } from './client-form.component'

const mockPush = jest.fn()
const mockCreate = jest.fn().mockResolvedValue(undefined)
const mockUpdate = jest.fn().mockResolvedValue(undefined)

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}))

jest.mock('../../hooks/useClientMutations.hook', () => ({
  useClientMutations: () => ({ create: mockCreate, update: mockUpdate, isPending: false }),
}))

// Isola o formulário do Module Federation: o Remote real vira um form simples de
// endereço, com inputs controlados por `data-testid={address-<campo>}`.
jest.mock('@/shared/remote', () => ({
  RemoteAddressForm: ({
    value,
    onChange,
  }: {
    value: Record<string, string>
    onChange: (next: Record<string, string>) => void
  }) => (
    <div data-testid="remote-address">
      {['zipCode', 'street', 'number', 'complement', 'neighborhood', 'city', 'state'].map((key) => (
        <input
          key={key}
          data-testid={`address-${key}`}
          value={value[key] ?? ''}
          onChange={(event) => onChange({ ...value, [key]: event.target.value })}
        />
      ))}
    </div>
  ),
}))

const existingClient: Client = {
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

const renderForm = (ui: React.ReactElement) =>
  render(
    <NextIntlClientProvider locale="pt-BR" messages={{ clients: clientsMessages }} timeZone="America/Sao_Paulo">
      {ui}
    </NextIntlClientProvider>,
  )

const input = (name: string) => document.querySelector(`input[name="${name}"]`) as HTMLInputElement

const fillValidAddress = () => {
  fireEvent.change(screen.getByTestId('address-zipCode'), { target: { value: '30140-071' } })
  fireEvent.change(screen.getByTestId('address-street'), { target: { value: 'Av. do Contorno' } })
  fireEvent.change(screen.getByTestId('address-number'), { target: { value: '1000' } })
  fireEvent.change(screen.getByTestId('address-neighborhood'), { target: { value: 'Funcionários' } })
  fireEvent.change(screen.getByTestId('address-city'), { target: { value: 'Belo Horizonte' } })
  fireEvent.change(screen.getByTestId('address-state'), { target: { value: 'MG' } })
}

beforeEach(() => {
  jest.clearAllMocks()
})

describe('ClientForm', () => {
  it('renderiza o título de criação no modo create', () => {
    renderForm(<ClientForm mode="create" />)
    expect(screen.getByTestId('client-form')).toBeInTheDocument()
    expect(screen.getByText('Novo cliente')).toBeInTheDocument()
  })

  it('aplica a máscara de telefone BR ao digitar', () => {
    renderForm(<ClientForm mode="create" />)
    fireEvent.change(input('phone'), { target: { value: '31988881234' } })
    expect(input('phone').value).toBe('(31) 98888-1234')
  })

  it('bloqueia o submit e mostra erros quando o formulário está vazio', async () => {
    renderForm(<ClientForm mode="create" />)
    fireEvent.submit(screen.getByTestId('client-form'))
    expect(await screen.findByText('Informe o e-mail')).toBeInTheDocument()
    expect(mockCreate).not.toHaveBeenCalled()
  })

  it('cria o cliente e redireciona quando os dados são válidos', async () => {
    renderForm(<ClientForm mode="create" />)
    fireEvent.change(input('name'), { target: { value: 'Maria Silva' } })
    fireEvent.change(input('email'), { target: { value: 'maria@example.com' } })
    fireEvent.change(input('phone'), { target: { value: '31988881234' } })
    fillValidAddress()

    fireEvent.submit(screen.getByTestId('client-form'))

    await waitFor(() => expect(mockCreate).toHaveBeenCalledTimes(1))
    expect(mockCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Maria Silva',
        email: 'maria@example.com',
        phone: '(31) 98888-1234',
        address: expect.objectContaining({ city: 'Belo Horizonte', state: 'MG' }),
      }),
    )
    expect(mockPush).toHaveBeenCalledWith('/clients')
  })

  it('pré-preenche os campos e chama update no modo edit', async () => {
    renderForm(<ClientForm mode="edit" clientId={existingClient.id} initialClient={existingClient} />)
    expect(screen.getByText('Editar cliente')).toBeInTheDocument()
    expect(input('name').value).toBe('Maria Silva')

    fireEvent.change(input('name'), { target: { value: 'Maria Souza' } })
    fireEvent.submit(screen.getByTestId('client-form'))

    await waitFor(() => expect(mockUpdate).toHaveBeenCalledTimes(1))
    expect(mockUpdate).toHaveBeenCalledWith(
      expect.objectContaining({
        id: existingClient.id,
        input: expect.objectContaining({ name: 'Maria Souza' }),
      }),
    )
    expect(mockPush).toHaveBeenCalledWith('/clients')
  })
})
