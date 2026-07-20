import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import type { Client } from '../../types/client.types'
import { ClientForm } from './client-form.component'

const existingClient: Client = {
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

const meta: Meta<typeof ClientForm> = {
  title: 'modules/clients/components/client-form',
  component: ClientForm,
}

export default meta

type Story = StoryObj<typeof ClientForm>

export const Create: Story = {
  args: { mode: 'create' },
}

export const Edit: Story = {
  args: {
    mode: 'edit',
    clientId: existingClient.id,
    initialClient: existingClient,
  },
}
