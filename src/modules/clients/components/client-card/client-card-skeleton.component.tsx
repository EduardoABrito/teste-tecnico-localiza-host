import { Card, Skeleton } from '@heroui/react'

import { styles } from './client-card.styles'

export const ClientCardSkeleton = () => {
  return (
    <Card className={styles.card()} data-testid="client-card-skeleton">
      <div className={styles.header()}>
        <Skeleton className="size-10 shrink-0 rounded-full" />
        <div className={styles.info()}>
          <Skeleton className="h-3 w-2/3 rounded" />
          <Skeleton className="mt-2 h-3 w-4/5 rounded" />
        </div>
      </div>

      <Skeleton className="h-3 w-1/2 rounded" />
      <Skeleton className="h-3 w-1/3 rounded" />

      <div className={styles.actions()}>
        <Skeleton className="h-8 w-20 rounded" />
        <Skeleton className="h-8 w-20 rounded" />
      </div>
    </Card>
  )
}
