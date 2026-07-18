'use client'

import type { ReactNode } from 'react'
import { SessionProvider } from 'next-auth/react'

export interface AuthProviderParams {
  children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderParams) => {
  return <SessionProvider>{children}</SessionProvider>
}
