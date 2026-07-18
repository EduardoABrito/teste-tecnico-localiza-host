import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { If } from './If.component'

const meta: Meta<typeof If> = {
  title: 'shared/components/if',
  component: If,
}

export default meta

type Story = StoryObj<typeof If>

export const Visible: Story = {
  args: {
    condition: true,
    children: <span>Conteúdo visível</span>,
  },
}

export const Hidden: Story = {
  args: {
    condition: false,
    children: <span>Este conteúdo não aparece</span>,
  },
}
