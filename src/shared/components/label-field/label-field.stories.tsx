import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { LabelField } from './label-field.component'

const meta: Meta<typeof LabelField> = {
  title: 'shared/components/label-field',
  component: LabelField,
}

export default meta

type Story = StoryObj<typeof LabelField>

export const Default: Story = {
  args: {
    label: 'Nome',
    htmlFor: 'name',
    placeholder: 'Digite seu nome',
  },
}

export const AsTextarea: Story = {
  args: {
    label: 'Descrição',
    htmlFor: 'description',
    as: 'textarea',
    placeholder: 'Conte mais sobre você...',
  },
}
