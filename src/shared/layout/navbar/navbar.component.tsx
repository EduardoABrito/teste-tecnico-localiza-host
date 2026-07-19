'use client'

import Link from 'next/link'

import { Logo } from '@/shared/components/logo'

import { LocaleSwitcher } from './locale-switcher.component'
import { styles } from './navbar.styles'
import { ThemeSwitcher } from './theme-switcher.component'

export const Navbar = () => {
  return (
    <header className={styles.container()}>
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex flex-1">
          <Link href="/" className="shrink-0">
            <Logo className={styles.logo()} />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2">
          <LocaleSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  )
}
