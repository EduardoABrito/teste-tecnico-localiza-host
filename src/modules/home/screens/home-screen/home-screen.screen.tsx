'use client'

import Link from 'next/link'

import { useLocale } from '@/shared/i18n'

import { styles } from './home-screen.styles'

export const HomeScreen = () => {
  const { title, subtitle, description, ctaProducts } = useLocale('home')
  return (
    <main className={styles.screen()}>
      <h1 className={styles.title()}>{title}</h1>
      <p className={styles.subtitle()}>{subtitle}</p>
      <p className={styles.description()}>{description}</p>
      <div className={styles.ctaWrapper()}>
        <Link
          href="/products"
          className="bg-primary text-primary-foreground hover:bg-primary-600 inline-flex rounded-full px-6 py-2 font-medium transition-colors"
        >
          {ctaProducts}
        </Link>
      </div>
    </main>
  )
}
