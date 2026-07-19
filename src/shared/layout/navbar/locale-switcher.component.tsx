'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { useLocale as useCurrentLocale } from 'next-intl'

import { Button } from '@heroui/react'

import { type SupportedLocale } from '@/config/i18n.constants'
import { setLocale } from '@/shared/i18n/actions/set-locale.action'

const LOCALE_LABELS: Record<SupportedLocale, string> = {
  'pt-BR': '🇧🇷 PT',
  'en-US': '🇺🇸 EN',
}

const NEXT_LOCALE: Record<SupportedLocale, SupportedLocale> = {
  'pt-BR': 'en-US',
  'en-US': 'pt-BR',
}

export const LocaleSwitcher = () => {
  const locale = useCurrentLocale() as SupportedLocale
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleToggleLocale = () => {
    const nextLocale = NEXT_LOCALE[locale]
    startTransition(async () => {
      await setLocale(nextLocale)
      router.refresh()
    })
  }

  return (
    <Button onPress={handleToggleLocale} variant="ghost" isDisabled={isPending}>
      {LOCALE_LABELS[NEXT_LOCALE[locale]]}
    </Button>
  )
}
