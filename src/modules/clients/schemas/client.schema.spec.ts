import {
  addressSchema,
  clientCreateSchema,
  clientListSchema,
  clientSchema,
  clientUpdateSchema,
} from './client.schema'

const validAddress = {
  zipCode: '30140-071',
  street: 'Av. do Contorno',
  number: '1000',
  complement: 'Sala 5',
  neighborhood: 'Funcionários',
  city: 'Belo Horizonte',
  state: 'MG',
}

const validCreateInput = {
  name: 'Maria Silva',
  email: 'maria@example.com',
  phone: '(31) 98888-1234',
  address: validAddress,
}

const validClient = {
  ...validCreateInput,
  id: '3f2504e0-4f89-41d3-9a0c-0305e82c3301',
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('addressSchema', () => {
  it('aceita endereço válido', () => {
    expect(addressSchema.safeParse(validAddress).success).toBe(true)
  })

  it('aceita CEP sem hífen', () => {
    expect(addressSchema.safeParse({ ...validAddress, zipCode: '30140071' }).success).toBe(true)
  })

  it('rejeita CEP inválido com chave de erro i18n', () => {
    const result = addressSchema.safeParse({ ...validAddress, zipCode: '123' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('clients.errors.zipCodeInvalid')
    }
  })

  it('rejeita UF com mais de 2 letras', () => {
    const result = addressSchema.safeParse({ ...validAddress, state: 'MGX' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('clients.errors.stateInvalid')
    }
  })

  it('trata complement como opcional', () => {
    const withoutComplement = { ...validAddress }
    delete (withoutComplement as { complement?: string }).complement
    expect(addressSchema.safeParse(withoutComplement).success).toBe(true)
  })
})

describe('clientCreateSchema', () => {
  it('aceita input válido', () => {
    expect(clientCreateSchema.safeParse(validCreateInput).success).toBe(true)
  })

  it('rejeita nome com menos de 3 caracteres', () => {
    const result = clientCreateSchema.safeParse({ ...validCreateInput, name: 'ab' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('clients.errors.nameMin')
    }
  })

  it('rejeita e-mail inválido', () => {
    const result = clientCreateSchema.safeParse({ ...validCreateInput, email: 'nao-e-email' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('clients.errors.emailInvalid')
    }
  })

  it('rejeita telefone fora da máscara (00) 00000-0000', () => {
    const result = clientCreateSchema.safeParse({ ...validCreateInput, phone: '31988881234' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('clients.errors.phoneInvalid')
    }
  })

  it('aceita telefone fixo de 8 dígitos', () => {
    expect(clientCreateSchema.safeParse({ ...validCreateInput, phone: '(31) 3333-4444' }).success).toBe(true)
  })
})

describe('clientUpdateSchema', () => {
  it('aceita objeto parcial (todos os campos opcionais)', () => {
    expect(clientUpdateSchema.safeParse({ name: 'Novo Nome' }).success).toBe(true)
    expect(clientUpdateSchema.safeParse({}).success).toBe(true)
  })
})

describe('clientSchema', () => {
  it('aceita cliente completo com id uuid e createdAt', () => {
    expect(clientSchema.safeParse(validClient).success).toBe(true)
  })

  it('rejeita id que não seja uuid', () => {
    expect(clientSchema.safeParse({ ...validClient, id: '123' }).success).toBe(false)
  })
})

describe('clientListSchema', () => {
  it('aceita array de clientes', () => {
    expect(clientListSchema.safeParse([validClient, validClient]).success).toBe(true)
  })

  it('aceita lista vazia', () => {
    expect(clientListSchema.safeParse([]).success).toBe(true)
  })
})
