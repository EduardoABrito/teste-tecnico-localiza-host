import { z } from 'zod'

/**
 * Contrato `Address` — ESPELHO do Remote (microfrontend de endereço).
 * Fonte da verdade = Remote. Aqui validamos na borda com zod; divergência
 * de contrato é um risco documentado (repos independentes, sem pacote shared).
 */
export const addressSchema = z.object({
  zipCode: z
    .string({ required_error: 'clients.errors.zipCodeRequired' })
    .regex(/^\d{5}-?\d{3}$/, { message: 'clients.errors.zipCodeInvalid' }),
  street: z.string({ required_error: 'clients.errors.streetRequired' }).min(1, {
    message: 'clients.errors.streetRequired',
  }),
  number: z.string({ required_error: 'clients.errors.numberRequired' }).min(1, {
    message: 'clients.errors.numberRequired',
  }),
  complement: z.string().optional(),
  neighborhood: z.string({ required_error: 'clients.errors.neighborhoodRequired' }).min(1, {
    message: 'clients.errors.neighborhoodRequired',
  }),
  city: z.string({ required_error: 'clients.errors.cityRequired' }).min(1, {
    message: 'clients.errors.cityRequired',
  }),
  state: z
    .string({ required_error: 'clients.errors.stateRequired' })
    .regex(/^[A-Za-z]{2}$/, { message: 'clients.errors.stateInvalid' }),
})

export const clientSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(3),
  email: z.string().email(),
  phone: z.string(),
  address: addressSchema,
  createdAt: z.string(),
})

export const clientCreateSchema = z.object({
  name: z.string({ required_error: 'clients.errors.nameRequired' }).min(3, { message: 'clients.errors.nameMin' }),
  email: z
    .string({ required_error: 'clients.errors.emailRequired' })
    .min(1, { message: 'clients.errors.emailRequired' })
    .email({ message: 'clients.errors.emailInvalid' }),
  phone: z
    .string({ required_error: 'clients.errors.phoneRequired' })
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, { message: 'clients.errors.phoneInvalid' }),
  address: addressSchema,
})

export const clientUpdateSchema = clientCreateSchema.partial()

export const clientListSchema = z.array(clientSchema)
