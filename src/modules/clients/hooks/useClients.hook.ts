'use client'

import { useMemo } from 'react'

import { useQuery } from '@tanstack/react-query'

import { PAGINATION, QUERY_KEYS } from '../constants'
import { listClients } from '../services/clients.service'
import type { UseClientsParams, UseClientsResult } from '../types/client.types'

export const useClients = ({ filters = {}, pagination, enabled = true }: UseClientsParams = {}) => {
  const page = pagination?.page ?? 1
  const perPage = pagination?.perPage ?? PAGINATION.PAGE_SIZE

  const query = useQuery({
    queryKey: [QUERY_KEYS.CLIENTS_LIST, filters],
    queryFn: () => listClients(filters),
    enabled,
  })

  const data = useMemo<UseClientsResult>(() => {
    const items = query.data?.items ?? []
    const total = query.data?.total ?? 0
    const totalPages = Math.max(1, Math.ceil(total / perPage))
    const start = (page - 1) * perPage

    return { items: items.slice(start, start + perPage), total, page, perPage, totalPages }
  }, [query.data, page, perPage])

  return { ...query, data }
}
