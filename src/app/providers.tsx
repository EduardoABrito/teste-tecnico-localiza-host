import { type ReactNode, Suspense } from 'react'
import { getLocale, getMessages } from 'next-intl/server'
import { ThemeProvider } from 'next-themes'

import { Toast } from '@heroui/react'
import { SerwistProvider } from '@serwist/next/react'

import { AuthProvider } from '@/shared/auth'
import { I18nProvider } from '@/shared/i18n'
import { GlobalLoadingOverlay, GlobalLoadingProvider } from '@/shared/loading'
import { MswProvider } from '@/shared/mocks'
import { ReactQueryProvider } from '@/shared/query-client'
import { NuqsProvider } from '@/shared/query-states/providers'

export type ProvidersParams = {
  children: ReactNode
}

export const Providers = async ({ children }: ProvidersParams) => {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <SerwistProvider swUrl="/sw.js">
      <AuthProvider>
        <ReactQueryProvider>
          <I18nProvider locale={locale} messages={messages}>
            <GlobalLoadingProvider>
              <GlobalLoadingOverlay />
              <NuqsProvider>
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                  <Toast.Provider placement="top end" />
                  <MswProvider>
                    <Suspense>{children}</Suspense>
                  </MswProvider>
                </ThemeProvider>
              </NuqsProvider>
            </GlobalLoadingProvider>
          </I18nProvider>
        </ReactQueryProvider>
      </AuthProvider>
    </SerwistProvider>
  )
}
