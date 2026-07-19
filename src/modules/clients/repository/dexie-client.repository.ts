import Dexie, { type EntityTable } from 'dexie'

import type { Client, ClientCreateInput, ClientUpdateInput } from '../types/client.types'

/**
 * Persistência real via IndexedDB (Dexie), atrás dos handlers MSW.
 * Dados sobrevivem a reload. Client-side only: MSW roda no contexto da
 * página (o service worker apenas intercepta e delega), onde
 * `window`/`indexedDB` existem. Guardamos com `typeof window` para nunca
 * tocar o server.
 */

type ClientsDatabase = Dexie & {
  clients: EntityTable<Client, 'id'>
}

let dbInstance: ClientsDatabase | null = null

function getDb(): ClientsDatabase {
  if (typeof window === 'undefined') {
    throw new Error('dexie-client.repository is client-side only')
  }
  if (!dbInstance) {
    const db = new Dexie('localiza-clients') as ClientsDatabase
    db.version(2).stores({
      // índices: id (PK), createdAt para ordenação
      clients: 'id, name, email, createdAt',
    })
    dbInstance = db
  }
  return dbInstance
}

const SEED: ReadonlyArray<ClientCreateInput> = [
  {
    name: 'Maria Oliveira',
    email: 'maria.oliveira@example.com',
    phone: '(31) 98888-1234',
    address: {
      zipCode: '30140-071',
      street: 'Avenida do Contorno',
      number: '4520',
      complement: 'Sala 302',
      neighborhood: 'Funcionários',
      city: 'Belo Horizonte',
      state: 'MG',
    },
  },
  {
    name: 'João Santos',
    email: 'joao.santos@example.com',
    phone: '(11) 97777-4321',
    address: {
      zipCode: '01310-100',
      street: 'Avenida Paulista',
      number: '1000',
      neighborhood: 'Bela Vista',
      city: 'São Paulo',
      state: 'SP',
    },
  },
  {
    name: 'Ana Beatriz Costa',
    email: 'ana.costa@example.com',
    phone: '(21) 96666-1122',
    address: {
      zipCode: '22041-011',
      street: 'Avenida Nossa Senhora de Copacabana',
      number: '500',
      neighborhood: 'Copacabana',
      city: 'Rio de Janeiro',
      state: 'RJ',
    },
  },
  {
    name: 'Carlos Eduardo Lima',
    email: 'carlos.lima@example.com',
    phone: '(41) 95555-2233',
    address: {
      zipCode: '80010-000',
      street: 'Rua XV de Novembro',
      number: '200',
      neighborhood: 'Centro',
      city: 'Curitiba',
      state: 'PR',
    },
  },
  {
    name: 'Fernanda Almeida',
    email: 'fernanda.almeida@example.com',
    phone: '(51) 94444-3344',
    address: {
      zipCode: '90010-150',
      street: 'Rua dos Andradas',
      number: '1001',
      neighborhood: 'Centro Histórico',
      city: 'Porto Alegre',
      state: 'RS',
    },
  },
  {
    name: 'Ricardo Souza',
    email: 'ricardo.souza@example.com',
    phone: '(85) 93333-4455',
    address: {
      zipCode: '60165-121',
      street: 'Avenida Beira Mar',
      number: '3130',
      neighborhood: 'Meireles',
      city: 'Fortaleza',
      state: 'CE',
    },
  },
  {
    name: 'Juliana Pereira',
    email: 'juliana.pereira@example.com',
    phone: '(71) 92222-5566',
    address: {
      zipCode: '40020-000',
      street: 'Avenida Sete de Setembro',
      number: '800',
      neighborhood: 'Centro',
      city: 'Salvador',
      state: 'BA',
    },
  },
  {
    name: 'Bruno Carvalho',
    email: 'bruno.carvalho@example.com',
    phone: '(61) 91111-6677',
    address: {
      zipCode: '70040-010',
      street: 'Esplanada dos Ministérios',
      number: '10',
      neighborhood: 'Zona Cívico-Administrativa',
      city: 'Brasília',
      state: 'DF',
    },
  },
  {
    name: 'Patrícia Rodrigues',
    email: 'patricia.rodrigues@example.com',
    phone: '(31) 98123-7788',
    address: {
      zipCode: '30170-131',
      street: 'Praça Sete de Setembro',
      number: '15',
      neighborhood: 'Centro',
      city: 'Belo Horizonte',
      state: 'MG',
    },
  },
  {
    name: 'Rafael Martins',
    email: 'rafael.martins@example.com',
    phone: '(11) 97234-8899',
    address: {
      zipCode: '04538-133',
      street: 'Avenida Brigadeiro Faria Lima',
      number: '2232',
      neighborhood: 'Itaim Bibi',
      city: 'São Paulo',
      state: 'SP',
    },
  },
  {
    name: 'Camila Ferreira',
    email: 'camila.ferreira@example.com',
    phone: '(21) 98345-9900',
    address: {
      zipCode: '20040-020',
      street: 'Rua da Assembleia',
      number: '77',
      neighborhood: 'Centro',
      city: 'Rio de Janeiro',
      state: 'RJ',
    },
  },
  {
    name: 'Diego Barbosa',
    email: 'diego.barbosa@example.com',
    phone: '(48) 99456-0011',
    address: {
      zipCode: '88010-400',
      street: 'Avenida Beira Mar Norte',
      number: '500',
      neighborhood: 'Centro',
      city: 'Florianópolis',
      state: 'SC',
    },
  },
  {
    name: 'Larissa Gomes',
    email: 'larissa.gomes@example.com',
    phone: '(27) 99567-1122',
    address: {
      zipCode: '29010-002',
      street: 'Avenida Jerônimo Monteiro',
      number: '1000',
      neighborhood: 'Centro',
      city: 'Vitória',
      state: 'ES',
    },
  },
  {
    name: 'Thiago Nascimento',
    email: 'thiago.nascimento@example.com',
    phone: '(62) 99678-2233',
    address: {
      zipCode: '74003-010',
      street: 'Avenida Goiás',
      number: '300',
      neighborhood: 'Centro',
      city: 'Goiânia',
      state: 'GO',
    },
  },
  {
    name: 'Isabela Ribeiro',
    email: 'isabela.ribeiro@example.com',
    phone: '(84) 99789-3344',
    address: {
      zipCode: '59025-000',
      street: 'Avenida Rio Branco',
      number: '620',
      neighborhood: 'Centro',
      city: 'Natal',
      state: 'RN',
    },
  },
  {
    name: 'Gustavo Rocha',
    email: 'gustavo.rocha@example.com',
    phone: '(92) 99890-4455',
    address: {
      zipCode: '69010-070',
      street: 'Avenida Eduardo Ribeiro',
      number: '620',
      neighborhood: 'Centro',
      city: 'Manaus',
      state: 'AM',
    },
  },
  {
    name: 'Beatriz Cardoso',
    email: 'beatriz.cardoso@example.com',
    phone: '(81) 99901-5566',
    address: {
      zipCode: '50030-230',
      street: 'Avenida Guararapes',
      number: '250',
      neighborhood: 'Santo Antônio',
      city: 'Recife',
      state: 'PE',
    },
  },
  {
    name: 'Felipe Teixeira',
    email: 'felipe.teixeira@example.com',
    phone: '(65) 99012-6677',
    address: {
      zipCode: '78005-400',
      street: 'Avenida Historiador Rubens de Mendonça',
      number: '1731',
      neighborhood: 'Bosque da Saúde',
      city: 'Cuiabá',
      state: 'MT',
    },
  },
  {
    name: 'Mariana Duarte',
    email: 'mariana.duarte@example.com',
    phone: '(98) 99123-7788',
    address: {
      zipCode: '65010-030',
      street: 'Avenida Getúlio Vargas',
      number: '440',
      neighborhood: 'Centro',
      city: 'São Luís',
      state: 'MA',
    },
  },
  {
    name: 'Eduardo Pinto',
    email: 'eduardo.pinto@example.com',
    phone: '(79) 99234-8899',
    address: {
      zipCode: '49010-000',
      street: 'Avenida Barão de Maruim',
      number: '760',
      neighborhood: 'Centro',
      city: 'Aracaju',
      state: 'SE',
    },
  },
]

function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `00000000-0000-4000-8000-${Date.now().toString().padStart(12, '0')}`
}

/** Semeia dados demo apenas na primeira execução (store vazia). */
async function ensureSeeded(): Promise<void> {
  const db = getDb()
  const count = await db.clients.count()
  if (count > 0) return
  const seeded: Client[] = SEED.map((input, index) => ({
    id: newId(),
    ...input,
    createdAt: new Date(Date.UTC(2024, 0, 1 + index)).toISOString(),
  }))
  await db.clients.bulkAdd(seeded)
}

export async function listClients(search?: string): Promise<Client[]> {
  await ensureSeeded()
  const db = getDb()
  const all = await db.clients.orderBy('createdAt').reverse().toArray()
  if (!search) return all
  const term = search.toLowerCase()
  return all.filter(
    (client) => client.name.toLowerCase().includes(term) || client.email.toLowerCase().includes(term),
  )
}

export async function getClientById(id: string): Promise<Client | undefined> {
  await ensureSeeded()
  const db = getDb()
  return db.clients.get(id)
}

export async function createClient(input: ClientCreateInput): Promise<Client> {
  const db = getDb()
  const client: Client = {
    id: newId(),
    ...input,
    createdAt: new Date().toISOString(),
  }
  await db.clients.add(client)
  return client
}

export async function updateClient(id: string, input: ClientUpdateInput): Promise<Client | undefined> {
  const db = getDb()
  const existing = await db.clients.get(id)
  if (!existing) return undefined
  const updated: Client = {
    ...existing,
    ...input,
    address: input.address ? { ...existing.address, ...input.address } : existing.address,
    id: existing.id,
    createdAt: existing.createdAt,
  }
  await db.clients.put(updated)
  return updated
}

export async function deleteClient(id: string): Promise<boolean> {
  const db = getDb()
  const existing = await db.clients.get(id)
  if (!existing) return false
  await db.clients.delete(id)
  return true
}
