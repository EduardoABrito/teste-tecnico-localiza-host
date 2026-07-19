'use client'

import { use } from 'react'

import { ClientForm, ClientFormSkeleton } from '../../components/client-form'
import { useClient } from '../../hooks/useClient.hook'
import type { ClientEditScreenParams } from './client-edit-screen.types'

export const ClientEditScreen = ({ params }: ClientEditScreenParams) => {
  const { id } = use(params)
  const { data, isLoading } = useClient({ id, enabled: Boolean(id) })

  if (isLoading) {
    return <ClientFormSkeleton />
  }

  return <ClientForm mode="edit" clientId={id} initialClient={data} />
}
