import type { Client } from '../../types/client.types'

export type ClientCardActions = {
  edit: string
  delete: string
}

export type ClientCardParams = {
  client: Client
  actionLabels: ClientCardActions
  onEdit: (client: Client) => void
  onDelete: (client: Client) => void
}

export type ClientCardListParams = {
  clients: Client[]
  actionLabels: ClientCardActions
  onEdit: (client: Client) => void
  onDelete: (client: Client) => void
}
