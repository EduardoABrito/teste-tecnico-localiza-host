import { Skeleton } from '@heroui/react'

import { styles } from './client-form.styles'

const fieldSkeleton = (key: string, width = 'w-full') => (
  <div key={key} className="flex flex-col gap-1.5">
    <Skeleton className="h-3 w-24 rounded" />
    <Skeleton className={`h-10 ${width} rounded-md`} />
  </div>
)

export const ClientFormSkeleton = () => {
  return (
    <div className={styles.container()} data-testid="client-form-skeleton">
      <Skeleton className="h-8 w-52 rounded" />

      <Skeleton className="h-5 w-40 rounded" />
      {fieldSkeleton('name')}
      {fieldSkeleton('email')}
      {fieldSkeleton('phone')}

      <Skeleton className="h-5 w-40 rounded" />
      <div className="flex flex-col gap-4 rounded-md border border-default-200 p-4">
        {fieldSkeleton('zipCode', 'w-56')}
        {fieldSkeleton('street')}
        <div className="flex gap-4">
          {fieldSkeleton('number', 'w-36')}
          {fieldSkeleton('complement')}
        </div>
        {fieldSkeleton('neighborhood')}
        <div className="flex gap-4">
          {fieldSkeleton('city')}
          {fieldSkeleton('state', 'w-24')}
        </div>
      </div>

      <div className={styles.actions()}>
        <Skeleton className="h-10 w-24 rounded" />
        <Skeleton className="h-10 w-24 rounded" />
      </div>
    </div>
  )
}
