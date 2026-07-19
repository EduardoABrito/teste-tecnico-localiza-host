'use client'

import { useRouter } from 'next/navigation'

import { useLocale } from '@/shared/i18n'

import { BaseErrorScreen } from '../../components/base-error-screen'

export const ForbiddenScreen = () => {
  const errors = useLocale('errors')
  const common = useLocale('common')
  const router = useRouter()
  return (
    <BaseErrorScreen
      title="403"
      description={errors.unauthorized}
      primaryAction={{
        label: common.buttons.backToHome,
        onPress: () => {
          router.push('/')
        },
      }}
    />
  )
}
