'use client'

import { ClientCard } from './client-card.component'
import { styles } from './client-card.styles'
import type { ClientCardListParams } from './client-card.types'

export const ClientCardList = ({ clients, actionLabels, onEdit, onDelete }: ClientCardListParams) => {
  return (
    <div className={styles.grid()} data-testid="clients-card-list">
      {clients.map((client) => (
        <ClientCard key={client.id} client={client} actionLabels={actionLabels} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}
