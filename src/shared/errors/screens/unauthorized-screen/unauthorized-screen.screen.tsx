'use client'

import { useLocale } from '@/shared/i18n'

import { BaseErrorScreen } from '../../components/base-error-screen'

export const UnauthorizedScreen = () => {
  const errors = useLocale('errors')
  const common = useLocale('common')
  return (
    <BaseErrorScreen
      title="401"
      description={errors.unauthorized}
      secondaryAction={{ label: common.buttons.backToHome, href: '/' }}
    />
  )
}
