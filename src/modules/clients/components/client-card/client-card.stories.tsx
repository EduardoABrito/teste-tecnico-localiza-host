import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import type { Client } from '../../types/client.types'
import { ClientCard } from './client-card.component'

const sampleClient: Client = {
  id: '3f2504e0-4f89-41d3-9a0c-0305e82c3301',
  name: 'Maria Silva',
  email: 'maria.silva@example.com',
  phone: '(31) 98888-1234',
  address: {
    zipCode: '30140-071',
    street: 'Av. do Contorno',
    number: '1000',
    complement: 'Sala 5',
    neighborhood: 'Funcionários',
    city: 'Belo Horizonte',
    state: 'MG',
  },
  createdAt: '2026-01-01T00:00:00.000Z',
}

const meta: Meta<typeof ClientCard> = {
  title: 'modules/clients/components/client-card',
  component: ClientCard,
  args: {
    client: sampleClient,
    actionLabels: { edit: 'Editar', delete: 'Excluir' },
    onEdit: () => {},
    onDelete: () => {},
  },
}

export default meta

type Story = StoryObj<typeof ClientCard>

export const Default: Story = {}

export const LongName: Story = {
  args: {
    client: {
      ...sampleClient,
      name: 'Maria Aparecida Fernandes de Albuquerque Silva Santos',
      email: 'maria.aparecida.fernandes.albuquerque@example.com.br',
    },
  },
}
