import { http, HttpResponse } from 'msw'

import { env } from '@/config/env'

import { CATEGORIES } from '../constants'
import type { Product } from '../types/product.types'

const NAMES = [
  'Mouse Sem Fio Pro',
  'Teclado Mecânico RGB',
  'Monitor 27" 4K',
  'Webcam Full HD',
  'Headset Wireless',
  'Carregador Turbo 65W',
  'Cabo HDMI 2m',
  'Ventilador de Mesa',
  'Aspirador Vertical',
  'Fritadeira Air Fry',
  'Liquidificador Power',
  'Furadeira de Impacto',
  'Chave de Fenda Elétrica',
  'Trena Digital',
  'Mesa de Escritório',
  'Cadeira Ergonômica',
  'Suporte para Notebook',
  'Mochila Executiva',
  'Caderno Inteligente',
  'Lâmpada LED Smart',
  'Câmera de Segurança',
  'Roteador Wi-Fi 6',
  'Repetidor de Sinal',
  'Caixa de Som Bluetooth',
  'Smartwatch Pro',
  'Tablet 10"',
  'Power Bank 20000mAh',
  'Porta Retrato Digital',
  'Kit Ferramentas 100 Peças',
] as const

const FALLBACK_IMAGE = 'https://picsum.photos/seed/'

function buildProduct(index: number): Product {
  const id = `00000000-0000-0000-0000-${String(index).padStart(12, '0')}`
  const name = NAMES[index % NAMES.length]
  const category = CATEGORIES.LIST[index % CATEGORIES.LIST.length]
  const price = Math.round((20 + index * 17.5) * 100) / 100
  const createdAt = new Date(Date.UTC(2024, 0, 1 + (index % 28))).toISOString()
  return {
    id,
    name: `${name} #${index + 1}`,
    description: `Descrição automática do produto ${name} (#${index + 1}). Item de demonstração para o módulo demo.`,
    price,
    category,
    imageUrl: `${FALLBACK_IMAGE}${index + 1}/200/200`,
    createdAt,
  }
}

const STORE: Map<string, Product> = new Map()
for (let i = 0; i < 30; i += 1) {
  const product = buildProduct(i)
  STORE.set(product.id, product)
}

const baseURL = env.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, '')

export const productsHandlers = [
  http.get(`${baseURL}/products`, ({ request }) => {
    const url = new URL(request.url)
    const search = url.searchParams.get('search')?.toLowerCase() ?? ''
    const category = url.searchParams.get('category') ?? ''
    let items = Array.from(STORE.values())
    if (search) {
      items = items.filter((p) => p.name.toLowerCase().includes(search))
    }
    if (category) {
      items = items.filter((p) => p.category === category)
    }
    return HttpResponse.json(items)
  }),

  http.get(`${baseURL}/products/:id`, ({ params }) => {
    const id = params.id as string
    const product = STORE.get(id)
    if (!product) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 })
    }
    return HttpResponse.json(product)
  }),

  http.post(`${baseURL}/products`, async ({ request }) => {
    const body = (await request.json()) as Partial<Product>
    const id = `00000000-0000-0000-0000-${String(STORE.size + 1).padStart(12, '0')}`
    const product: Product = {
      id,
      name: body.name ?? 'Sem nome',
      description: body.description ?? '',
      price: Number(body.price ?? 0),
      category: body.category ?? 'home',
      imageUrl: body.imageUrl,
      createdAt: new Date().toISOString(),
    }
    STORE.set(id, product)
    return HttpResponse.json(product, { status: 201 })
  }),

  http.put(`${baseURL}/products/:id`, async ({ params, request }) => {
    const id = params.id as string
    const existing = STORE.get(id)
    if (!existing) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 })
    }
    const body = (await request.json()) as Partial<Product>
    const updated: Product = {
      ...existing,
      ...body,
      price: body.price !== undefined ? Number(body.price) : existing.price,
      id: existing.id,
      createdAt: existing.createdAt,
    }
    STORE.set(id, updated)
    return HttpResponse.json(updated)
  }),

  http.delete(`${baseURL}/products/:id`, ({ params }) => {
    const id = params.id as string
    if (!STORE.has(id)) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 })
    }
    STORE.delete(id)
    return new HttpResponse(null, { status: 204 })
  }),
]
