'use client'

import { Avatar, Button, Card } from '@heroui/react'
import { Pencil, Trash2 } from 'lucide-react'

import { styles } from './client-card.styles'
import type { ClientCardParams } from './client-card.types'

export const ClientCard = ({ client, actionLabels, onEdit, onDelete }: ClientCardParams) => {
  return (
    <Card className={styles.card()} data-testid="clients-card">
      <div className={styles.header()}>
        <Avatar>
          <Avatar.Image alt={client.name} src={`https://i.pravatar.cc/150?u=${client.id}`} />
          <Avatar.Fallback>{client.name.charAt(0).toUpperCase()}</Avatar.Fallback>
        </Avatar>
        <div className={styles.info()}>
          <span className={styles.name()}>{client.name}</span>
          <span className={styles.email()}>{client.email}</span>
        </div>
      </div>

      <p className={styles.detail()}>{client.phone}</p>
      <p className={styles.detail()}>{client.address.city}</p>

      <Card.Footer className={styles.actions()}>
        <Button size="sm" variant="outline" onPress={() => onEdit(client)} data-testid="client-edit-button">
          <Pencil size={14} />
          {actionLabels.edit}
        </Button>
        <Button size="sm" variant="danger-soft" onPress={() => onDelete(client)} data-testid="client-delete-button">
          <Trash2 size={14} />
          {actionLabels.delete}
        </Button>
      </Card.Footer>
    </Card>
  )
}
