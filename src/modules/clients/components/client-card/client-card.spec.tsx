import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import type { Client } from '../../types/client.types'
import { ClientCard } from './client-card.component'
import type { ClientCardActions } from './client-card.types'
import { ClientCardList } from './client-card-list.component'

const actionLabels: ClientCardActions = { edit: 'Editar', delete: 'Excluir' }

const makeClient = (overrides: Partial<Client> = {}): Client => ({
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
  ...overrides,
})

describe('ClientCard', () => {
  it('renderiza nome, email, telefone e cidade', () => {
    render(<ClientCard client={makeClient()} actionLabels={actionLabels} onEdit={jest.fn()} onDelete={jest.fn()} />)
    expect(screen.getByTestId('clients-card')).toBeInTheDocument()
    expect(screen.getByText('Maria Silva')).toBeInTheDocument()
    expect(screen.getByText('maria@example.com')).toBeInTheDocument()
    expect(screen.getByText('(31) 98888-1234')).toBeInTheDocument()
    expect(screen.getByText('Belo Horizonte')).toBeInTheDocument()
  })

  it('dispara onEdit com o cliente ao clicar em editar', async () => {
    const onEdit = jest.fn()
    const client = makeClient()
    render(<ClientCard client={client} actionLabels={actionLabels} onEdit={onEdit} onDelete={jest.fn()} />)
    await userEvent.click(screen.getByTestId('client-edit-button'))
    expect(onEdit).toHaveBeenCalledWith(client)
  })

  it('dispara onDelete com o cliente ao clicar em excluir', async () => {
    const onDelete = jest.fn()
    const client = makeClient()
    render(<ClientCard client={client} actionLabels={actionLabels} onEdit={jest.fn()} onDelete={onDelete} />)
    await userEvent.click(screen.getByTestId('client-delete-button'))
    expect(onDelete).toHaveBeenCalledWith(client)
  })
})

describe('ClientCardList', () => {
  it('renderiza um card por cliente', () => {
    const clients = [makeClient({ id: 'a', name: 'A' }), makeClient({ id: 'b', name: 'B' })]
    render(<ClientCardList clients={clients} actionLabels={actionLabels} onEdit={jest.fn()} onDelete={jest.fn()} />)
    expect(screen.getByTestId('clients-card-list')).toBeInTheDocument()
    expect(screen.getAllByTestId('clients-card')).toHaveLength(2)
  })

  it('renderiza container vazio sem clientes', () => {
    render(<ClientCardList clients={[]} actionLabels={actionLabels} onEdit={jest.fn()} onDelete={jest.fn()} />)
    expect(screen.getByTestId('clients-card-list')).toBeEmptyDOMElement()
  })
})
