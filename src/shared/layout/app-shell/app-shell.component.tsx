'use client'

import { env } from '@/config/env'

import { EnvBar } from '../env-bar'
import { Footer } from '../footer'
import { Navbar } from '../navbar'
import { styles } from './app-shell.styles'
import type { AppShellParams } from './app-shell.types'

export const AppShell = ({ children }: AppShellParams) => {
  const nodeEnv = env.NODE_ENV as 'development' | 'test' | 'production'

  return (
    <>
      <div className={styles.header()}>
        <EnvBar env={nodeEnv} />
        <Navbar />
      </div>
      <div className={styles.content()}>{children}</div>
      <Footer />
    </>
  )
}
