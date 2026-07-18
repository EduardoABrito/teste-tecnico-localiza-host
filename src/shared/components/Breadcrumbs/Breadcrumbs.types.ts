import type { ReactNode } from 'react'

export type BreadcrumbsAutoParams = {
  pages?: Array<{
    name: string
    href?: string
    startContent?: ReactNode
    endContent?: ReactNode
  }>
}
