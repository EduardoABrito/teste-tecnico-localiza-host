import { SessionProvider } from 'next-auth/react'

import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { UserDropdown } from './user-dropdown.component'

const meta: Meta<typeof UserDropdown> = {
  title: 'shared/layout/navbar/user-dropdown',
  component: UserDropdown,
}

export default meta

type Story = StoryObj<typeof UserDropdown>

export const Unauthenticated: Story = {
  decorators: [
    (Story) => (
      <SessionProvider session={null}>
        <Story />
      </SessionProvider>
    ),
  ],
}

export const Authenticated: Story = {
  decorators: [
    (Story) => (
      <SessionProvider
        session={{
          user: {
            id: '1',
            name: 'Anderson',
            firstName: 'Anderson',
            lastName: 'Silva',
            email: 'anderson@example.com',
            lastVerified: new Date(),
          },
          authTokens: {
            idToken: 'id-token',
            accessToken: 'access-token',
            refreshToken: 'refresh-token',
          },
          expires: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
        }}
      >
        <Story />
      </SessionProvider>
    ),
  ],
}
