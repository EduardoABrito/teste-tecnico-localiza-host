'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'

import { useGlobalLoading } from '@/shared/loading'

import { QUERY_KEYS } from '../constants'
import { createClient, deleteClient, updateClient, type UpdateClientParams } from '../services/clients.service'
import type { Client, ClientCreateInput } from '../types/client.types'

/**
 * Hook agregador das mutações de clients: cada mutação liga o overlay
 * global em `onMutate` e invalida as queries em `onSettled` para que a
 * lista reflita sem reload manual.
 */
export const useClientMutations = () => {
  const queryClient = useQueryClient()
  const { show, hide } = useGlobalLoading()

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CLIENTS_LIST] })
  }

  const createMutation = useMutation<Client, Error, ClientCreateInput>({
    mutationFn: createClient,
    onMutate: () => {
      show()
    },
    onSettled: () => {
      hide()
      invalidate()
    },
  })

  const updateMutation = useMutation<Client, Error, UpdateClientParams>({
    mutationFn: updateClient,
    onMutate: () => {
      show()
    },
    onSettled: (_data, _error, variables) => {
      hide()
      invalidate()
      if (variables?.id) {
        queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.CLIENT_DETAIL, variables.id] })
      }
    },
  })

  const deleteMutation = useMutation<void, Error, string>({
    mutationFn: deleteClient,
    onMutate: () => {
      show()
    },
    onSettled: () => {
      hide()
      invalidate()
    },
  })

  return {
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    remove: deleteMutation.mutateAsync,
    isPending: createMutation.isPending || updateMutation.isPending || deleteMutation.isPending,
  }
}
