'use client'

import { Controller, useForm } from 'react-hook-form'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLocale as useCurrentLocale } from 'next-intl'

import { Button, buttonVariants,FieldError, Input, Label, TextField } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'

import type { SupportedLocale } from '@/config/i18n.constants'
import { useLocale, useTranslate } from '@/shared/i18n'
import type { AddressValue } from '@/shared/remote'
import { RemoteAddressForm } from '@/shared/remote'

import { useClientMutations } from '../../hooks/useClientMutations.hook'
import { clientCreateSchema } from '../../schemas/client.schema'
import type { Address, ClientCreateInput } from '../../types/client.types'
import { styles } from './client-form.styles'
import type { ClientFormParams } from './client-form.types'

const EMPTY_ADDRESS: Address = {
  zipCode: '',
  street: '',
  number: '',
  complement: '',
  neighborhood: '',
  city: '',
  state: '',
}

const DEFAULT_VALUES: ClientCreateInput = {
  name: '',
  email: '',
  phone: '',
  address: EMPTY_ADDRESS,
}

/** Máscara de telefone BR: (00) 00000-0000 / (00) 0000-0000. */
const maskPhone = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 11)
  if (digits.length === 0) return ''
  const ddd = digits.slice(0, 2)
  const rest = digits.slice(2)
  if (digits.length <= 2) return `(${ddd}`
  if (rest.length <= 4) return `(${ddd}) ${rest}`
  const splitAt = rest.length <= 8 ? 4 : 5
  return `(${ddd}) ${rest.slice(0, splitAt)}-${rest.slice(splitAt)}`
}

export const ClientForm = ({ mode, clientId, initialClient }: ClientFormParams) => {
  const { form } = useLocale('clients')
  const locale = useCurrentLocale() as SupportedLocale
  const translate = useTranslate()
  const translateError = (key: string | undefined) => (key ? translate(key) : '')
  const router = useRouter()
  const { create, update, isPending } = useClientMutations()

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ClientCreateInput>({
    resolver: zodResolver(clientCreateSchema),
    defaultValues: mode === 'edit' ? initialClient : DEFAULT_VALUES,
  })

  const clientAddress = watch('address') ?? EMPTY_ADDRESS

  const handleAddressChange = (value: AddressValue) => {
    setValue('address', value, { shouldValidate: true, shouldDirty: true })
  }

  const onSubmit = handleSubmit(async (input) => {
    if (mode === 'create') {
      await create(input)
      router.push('/clients')
      return
    }
    if (clientId) {
      await update({ id: clientId, input })
      router.push('/clients')
    }
  })

  const title = mode === 'create' ? form.createTitle : form.editTitle
  const addressFieldErrors = errors.address as
    | Partial<Record<keyof Address, { message?: string }>>
    | undefined

  const addressErrors = addressFieldErrors
    ? (Object.fromEntries(
        (Object.keys(addressFieldErrors) as Array<keyof Address>)
          .map((key) => [key, translateError(addressFieldErrors[key]?.message)])
          .filter(([, message]) => Boolean(message)),
      ) as Partial<Record<keyof Address, string>>)
    : undefined

  return (
    <form data-testid="client-form" className={styles.container()} onSubmit={onSubmit} noValidate>
      <h1 className={styles.title()}>{title}</h1>

      <h2 className={styles.sectionTitle()}>{form.identitySection}</h2>

      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <TextField isRequired isInvalid={!!errors.name} name="name" type="text" value={field.value} onChange={field.onChange} onBlur={field.onBlur}>
            <Label>{form.nameLabel}</Label>
            <Input placeholder={form.namePlaceholder} />
            {errors.name && <FieldError>{translateError(errors.name.message)}</FieldError>}
          </TextField>
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field }) => (
          <TextField isRequired isInvalid={!!errors.email} name="email" type="email" value={field.value} onChange={field.onChange} onBlur={field.onBlur}>
            <Label>{form.emailLabel}</Label>
            <Input placeholder={form.emailPlaceholder} />
            {errors.email && <FieldError>{translateError(errors.email.message)}</FieldError>}
          </TextField>
        )}
      />

      <Controller
        control={control}
        name="phone"
        render={({ field }) => (
          <TextField
            isRequired
            isInvalid={!!errors.phone}
            name="phone"
            type="tel"
            value={field.value}
            onChange={(value) => field.onChange(maskPhone(value))}
            onBlur={field.onBlur}
          >
            <Label>{form.phoneLabel}</Label>
            <Input inputMode="numeric" placeholder={form.phonePlaceholder} />
            {errors.phone && <FieldError>{translateError(errors.phone.message)}</FieldError>}
          </TextField>
        )}
      />

      <h2 className={styles.sectionTitle()}>{form.addressSection}</h2>

      <RemoteAddressForm
        value={clientAddress}
        onChange={handleAddressChange}
        errors={addressErrors}
        locale={locale}
      />

      <div className={styles.actions()}>
        <Link href="/clients" className={buttonVariants({ variant: 'outline' })}>
          {form.cancel}
        </Link>
        <Button type="submit" variant="primary" isPending={isPending}>
          {isPending ? form.saving : form.submit}
        </Button>
      </div>
    </form>
  )
}
