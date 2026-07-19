import { styles } from './client-card.styles'
import { ClientCardSkeleton } from './client-card-skeleton.component'

const SKELETON_COUNT = 6

export const ClientCardListSkeleton = () => {
  return (
    <div className={styles.grid()} data-testid="clients-card-list-skeleton">
      {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
        <ClientCardSkeleton key={index} />
      ))}
    </div>
  )
}
