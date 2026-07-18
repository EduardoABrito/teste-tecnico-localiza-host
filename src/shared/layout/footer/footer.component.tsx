'use client'

import Image from 'next/image'
import Link from 'next/link'

import InstagramLogo from '@/shared/assets/logos/instagram.svg'

import { styles } from './footer.styles'

export const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.container()}>
      <div className={styles.inner()}>
        <div className={styles.brand()}>
          <span className={styles.brandName()}>Localiza</span>
          <span className={styles.copyright()}>© 2022 - {year}</span>
        </div>
        <div className={styles.copyrightDesktop()}>
          <span>&copy; Todos os direitos reservados • 2022 - {year}</span>
        </div>
        <div className={styles.social()}>
          <Link
            href="https://www.instagram.com/localizaevents"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink()}
          >
            <Image src={InstagramLogo} alt="Instagram" width={24} height={24} unoptimized />
          </Link>
        </div>
      </div>
    </footer>
  )
}
