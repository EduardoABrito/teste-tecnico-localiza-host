'use client'

import { type ReactNode,useEffect, useState } from 'react'

const isMockingEnabled = process.env.NEXT_PUBLIC_API_MOCKING === 'enabled'

export type MswProviderParams = {
  children: ReactNode
}

export const MswProvider = ({ children }: MswProviderParams) => {
  const [ready, setReady] = useState(!isMockingEnabled)

  useEffect(() => {
    if (!isMockingEnabled) return
    let cancelled = false
    import('@/shared/mocks/browser').then(({ worker }) => {
      worker.start({ onUnhandledRequest: 'bypass' }).then(() => {
        if (!cancelled) setReady(true)
      })
    })
    return () => {
      cancelled = true
    }
  }, [])

  if (!ready) return null
  return <>{children}</>
}
