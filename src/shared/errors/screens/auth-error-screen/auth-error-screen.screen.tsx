'use client'

import { useLocale } from '@/shared/i18n'

import { BaseErrorScreen } from '../../components/base-error-screen'

export const AuthErrorScreen = () => {
  const errors = useLocale('errors')
  const common = useLocale('common')
  return (
    <BaseErrorScreen
      title={errors.generic}
      description={errors.generic}
      secondaryAction={{ label: common.buttons.backToHome, href: '/' }}
    />
  )
}
