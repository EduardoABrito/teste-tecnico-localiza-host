'use client'

import { Skeleton } from '@heroui/react'

import { styles } from './user-dropdown-skeleton.styles'

export const UserDropdownSkeleton = () => {
  return (
    <div className={styles.container()} data-testid="user-dropdown-skeleton">
      <div>
        <Skeleton className={styles.avatar()} />
      </div>
      <div className={styles.textWrapper()}>
        <Skeleton className={styles.textBar()} />
      </div>
    </div>
  )
}
