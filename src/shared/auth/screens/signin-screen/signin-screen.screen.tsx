'use client'

import { useCallback, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { signIn } from 'next-auth/react'

import { useLocale } from '@/shared/i18n'

import { styles } from './signin-screen.styles'

export const SigninScreen = () => {
  const { auth } = useLocale('common')
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/'

  const handleSignIn = useCallback(async () => {
    await signIn('keycloak', {
      callbackUrl,
    })
  }, [callbackUrl])

  useEffect(() => {
    handleSignIn()
  }, [handleSignIn])

  return (
    <div className={styles.container()} data-testid="signin-screen">
      <div className={styles.spinner()} aria-hidden="true" />
      <p className={styles.message()}>{auth.redirecting}</p>
    </div>
  )
}
