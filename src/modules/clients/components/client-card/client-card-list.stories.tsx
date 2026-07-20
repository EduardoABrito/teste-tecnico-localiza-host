import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import type { Client } from '../../types/client.types'
import { ClientCardList } from './client-card-list.component'

const makeClient = (id: number, name: string, city: string): Client => ({
  id: `0000000${id}-4f89-41d3-9a0c-0305e82c3301`,
  name,
  email: `${name.toLowerCase().replace(/\s/g, '.')}@example.com`,
  phone: '(31) 98888-1234',
  address: {
    zipCode: '30140-071',
    street: 'Av. do Contorno',
    number: '1000',
    complement: '',
    neighborhood: 'Centro',
    city,
    state: 'MG',
  },
  createdAt: '2026-01-01T00:00:00.000Z',
})

const clients: Client[] = [
  makeClient(1, 'Maria Silva', 'Belo Horizonte'),
  makeClient(2, 'João Souza', 'Contagem'),
  makeClient(3, 'Ana Costa', 'Betim'),
]

const meta: Meta<typeof ClientCardList> = {
  title: 'modules/clients/components/client-card-list',
  component: ClientCardList,
  args: {
    clients,
    actionLabels: { edit: 'Editar', delete: 'Excluir' },
    onEdit: () => {},
    onDelete: () => {},
  },
}

export default meta

type Story = StoryObj<typeof ClientCardList>

export const Default: Story = {}

export const Empty: Story = {
  args: { clients: [] },
}
