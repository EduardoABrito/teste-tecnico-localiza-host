import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { BaseErrorScreen } from './base-error-screen.component'

const meta: Meta<typeof BaseErrorScreen> = {
  title: 'shared/errors/components/base-error-screen',
  component: BaseErrorScreen,
}

export default meta

type Story = StoryObj<typeof BaseErrorScreen>

export const Default: Story = {
  args: {
    title: '404',
    description: 'Página não encontrada',
    secondaryAction: { label: 'Voltar', href: '/' },
  },
}

export const WithBothActions: Story = {
  args: {
    title: '500',
    description: 'Algo deu errado',
    primaryAction: { label: 'Tentar novamente' },
    secondaryAction: { label: 'Voltar', href: '/' },
  },
}
