import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { BreadcrumbsAuto } from './breadcrumbs.component'

const meta: Meta<typeof BreadcrumbsAuto> = {
  title: 'shared/components/breadcrumbs',
  component: BreadcrumbsAuto,
}

export default meta

type Story = StoryObj<typeof BreadcrumbsAuto>

export const Default: Story = {
  args: {
    pages: [
      { name: 'Home', href: '/' },
      { name: 'Produtos', href: '/products' },
      { name: 'Detalhe', href: '#' },
    ],
  },
}

export const SingleItem: Story = {
  args: {
    pages: [{ name: 'Home', href: '/' }],
  },
}

export const Empty: Story = {
  args: {
    pages: [],
  },
}
