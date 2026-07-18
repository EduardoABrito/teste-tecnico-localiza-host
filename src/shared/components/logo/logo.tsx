'use client'

import { cn } from '@/shared/utils'

export const Logo = ({ className = 'h-50 w-65' }: { className?: string }) => (
  <span
    role="img"
    aria-label="Localiza Logo"
    className={cn('inline-block bg-current', className)}
    style={{
      WebkitMaskImage: "url('/assets/logo.svg')",
      maskImage: "url('/assets/logo.svg')",
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskPosition: 'right center',
      maskPosition: 'right center',
    }}
  />
)
