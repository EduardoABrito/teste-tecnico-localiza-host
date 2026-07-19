'use client'

import { useQuery } from '@tanstack/react-query'

import { QUERY_KEYS } from '../constants'
import { getClientById } from '../services/clients.service'

export type UseClientParams = {
  id: string
  enabled?: boolean
}

export const useClient = ({ id, enabled = true }: UseClientParams) => {
  return useQuery({
    queryKey: [QUERY_KEYS.CLIENT_DETAIL, id],
    queryFn: () => getClientById(id),
    enabled: enabled && Boolean(id),
    retry: false,
  })
}
