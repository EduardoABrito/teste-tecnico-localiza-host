'use client'

import { signOut } from 'next-auth/react'

import { useLocale } from '@/shared/i18n'

import { BaseErrorScreen } from '../../components/base-error-screen'

export const ForbiddenScreen = () => {
  const errors = useLocale('errors')
  const common = useLocale('common')
  return (
    <BaseErrorScreen
      title="403"
      description={errors.unauthorized}
      primaryAction={{
        label: common.buttons.backToHome,
        onPress: async () => {
          await signOut({ redirect: false })
        },
      }}
    />
  )
}
