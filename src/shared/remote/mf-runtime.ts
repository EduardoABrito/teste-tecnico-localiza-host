import * as React from 'react'
import * as ReactDOM from 'react-dom'

import { createInstance, type ModuleFederation } from '@module-federation/enhanced/runtime'

import { env } from '@/config/env'

/**
 * Module Federation — lado CONSUMER (host), em runtime.
 *
 * Usamos `@module-federation/enhanced/runtime` (`createInstance`), que é
 * bundler-agnóstico: não exige plugin webpack no Host, preservando Next 16 +
 * Turbopack intactos (`nextjs-mf` não suporta App Router / Next 16).
 *
 * `react`/`react-dom` são compartilhados como singleton (share scope) para
 * evitar dual-React entre Host e Remote (ambos em React 19).
 *
 * Init idempotente: a instância é criada uma única vez por sessão de browser.
 */

const REMOTE_NAME = 'remote'
const REACT_VERSION = '19.2.4'

type MfOptions = Parameters<typeof createInstance>[0]

let instance: ModuleFederation | null = null

// `shared` provê os libs reais do Host (singleton). O cast isola o formato do
// runtime (ShareArgs) do nosso objeto literal — os módulos são os do Host.
const shared: MfOptions['shared'] = {
  react: {
    version: REACT_VERSION,
    lib: () => React,
    shareConfig: { singleton: true, requiredVersion: '^19.0.0' },
  },
  'react-dom': {
    version: REACT_VERSION,
    lib: () => ReactDOM,
    shareConfig: { singleton: true, requiredVersion: '^19.0.0' },
  },
} as unknown as MfOptions['shared']

export function getMfInstance(): ModuleFederation {
  if (typeof window === 'undefined') {
    throw new Error('Module Federation runtime é client-side only')
  }
  if (!instance) {
    instance = createInstance({
      name: 'host',
      remotes: [
        {
          name: REMOTE_NAME,
          entry: env.NEXT_PUBLIC_REMOTE_ENTRY,
        },
      ],
      shared,
    })
  }
  return instance
}

/**
 * Carrega um módulo exposto pelo Remote. Lança se o `remoteEntry` estiver
 * offline — o caller (RemoteAddressForm) trata o erro renderizando o fallback.
 */
export async function loadRemoteModule<T = unknown>(modulePath: string): Promise<T> {
  const mf = getMfInstance()
  const mod = await mf.loadRemote<T>(modulePath)
  if (mod === null || mod === undefined) {
    throw new Error(`Remote module "${modulePath}" resolveu vazio`)
  }
  return mod
}
