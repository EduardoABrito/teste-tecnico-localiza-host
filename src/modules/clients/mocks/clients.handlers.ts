import { http, HttpResponse } from 'msw'

import { env } from '@/config/env'

import * as repository from '../repository'
import type { ClientCreateInput, ClientUpdateInput } from '../types/client.types'

/**
 * Handlers MSW do módulo `clients`. Persistência via repositório Dexie
 * (IndexedDB). Rodam no contexto da página (browser) → têm acesso ao IndexedDB.
 */
const baseURL = env.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, '')

export const clientsHandlers = [
  http.get(`${baseURL}/clients`, async ({ request }) => {
    const url = new URL(request.url)
    const search = url.searchParams.get('search') ?? undefined
    const items = await repository.listClients(search)
    return HttpResponse.json(items)
  }),

  http.get(`${baseURL}/clients/:id`, async ({ params }) => {
    const id = params.id as string
    const client = await repository.getClientById(id)
    if (!client) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 })
    }
    return HttpResponse.json(client)
  }),

  http.post(`${baseURL}/clients`, async ({ request }) => {
    const body = (await request.json()) as ClientCreateInput
    const client = await repository.createClient(body)
    return HttpResponse.json(client, { status: 201 })
  }),

  http.put(`${baseURL}/clients/:id`, async ({ params, request }) => {
    const id = params.id as string
    const body = (await request.json()) as ClientUpdateInput
    const updated = await repository.updateClient(id, body)
    if (!updated) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 })
    }
    return HttpResponse.json(updated)
  }),

  http.delete(`${baseURL}/clients/:id`, async ({ params }) => {
    const id = params.id as string
    const removed = await repository.deleteClient(id)
    if (!removed) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 })
    }
    return new HttpResponse(null, { status: 204 })
  }),
]
