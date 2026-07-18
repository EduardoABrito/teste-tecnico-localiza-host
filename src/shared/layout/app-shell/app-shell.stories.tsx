import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { AppShell } from './app-shell.component'

const meta: Meta<typeof AppShell> = {
  title: 'shared/layout/app-shell',
  component: AppShell,
}

export default meta

type Story = StoryObj<typeof AppShell>

export const Default: Story = {
  args: {
    children: (
      <div className="p-8">
        <h1 className="text-2xl font-semibold">Conteúdo da página</h1>
        <p>Tudo aqui dentro fica entre a Navbar e o Footer.</p>
      </div>
    ),
  },
}
