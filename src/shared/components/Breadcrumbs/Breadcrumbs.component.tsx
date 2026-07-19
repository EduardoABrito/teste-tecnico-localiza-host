'use client'

import { Breadcrumbs } from '@heroui/react'

import { BreadcrumbsAutoParams } from './Breadcrumbs.types'

export const BreadcrumbsAuto = ({ pages }: BreadcrumbsAutoParams) => {
  return (
    <Breadcrumbs>
      {pages?.map((page, index) => (
        <Breadcrumbs.Item key={index} href={page.href}>
          {page.startContent}
          {page.name}
          {page.endContent}
        </Breadcrumbs.Item>
      ))}
    </Breadcrumbs>
  )
}
