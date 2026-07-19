'use client'

import { type ReactNode,useEffect, useState } from 'react'

const isMockingEnabled = process.env.NEXT_PUBLIC_API_MOCKING === 'enabled'

// `worker.start()` compete pelo mesmo escopo do SW do Serwist (PWA) — se a
// ativação travar/conflitar, a promise nunca resolve. Sem timeout, `ready`
// fica `false` pra sempre e o app inteiro (`{children}`) nunca renderiza.
const START_TIMEOUT_MS = 4000

/**
 * Serwist fica `disable` em dev (ver `providers.tsx`), mas isso só impede
 * NOVOS registros — um `sw.js` já registrado em sessões anteriores continua
 * ativo, disputando o mesmo scope com o `mockServiceWorker.js` do MSW e
 * travando `worker.start()` pra sempre. Remove esse registro velho antes de
 * tentar subir o mock.
 */
async function unregisterStaleServiceWorkers() {
  if (!('serviceWorker' in navigator)) return
  const registrations = await navigator.serviceWorker.getRegistrations()
  await Promise.all(
    registrations
      .filter((registration) => {
        const scriptUrl = registration.active?.scriptURL ?? registration.installing?.scriptURL ?? registration.waiting?.scriptURL
        return scriptUrl?.includes('/sw.js')
      })
      .map((registration) => registration.unregister()),
  )
}

export type MswProviderParams = {
  children: ReactNode
}

export const MswProvider = ({ children }: MswProviderParams) => {
  const [ready, setReady] = useState(!isMockingEnabled)

  useEffect(() => {
    if (!isMockingEnabled) return
    let cancelled = false

    const timeout = setTimeout(() => {
      if (cancelled) return
      console.warn('[MswProvider] worker.start() não respondeu em', START_TIMEOUT_MS, 'ms — renderizando mesmo assim.')
      setReady(true)
    }, START_TIMEOUT_MS)

    unregisterStaleServiceWorkers()
      .then(() => import('@/shared/mocks/browser'))
      .then(({ worker }) => worker.start({ onUnhandledRequest: 'bypass' }))
      .then(() => {
        if (cancelled) return
        clearTimeout(timeout)
        setReady(true)
      })
      .catch((error: unknown) => {
        console.error('[MswProvider] falha ao iniciar o mock service worker:', error)
        if (cancelled) return
        clearTimeout(timeout)
        setReady(true)
      })

    return () => {
      cancelled = true
      clearTimeout(timeout)
    }
  }, [])

  if (!ready) return null
  return <>{children}</>
}
