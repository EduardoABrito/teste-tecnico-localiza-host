'use client'

import { cn } from '@/shared/utils'

export const Logo = ({ className = 'h-50 w-65' }: { className?: string }) => (
  <span
    role="img"
    aria-label="Localiza Logo"
    className={cn('inline-flex items-center justify-end whitespace-nowrap text-lg font-bold tracking-tight', className)}
  >
    Localiza
  </span>
)
