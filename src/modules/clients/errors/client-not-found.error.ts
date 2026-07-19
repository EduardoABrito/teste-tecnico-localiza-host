import { NotFoundError } from '@/shared/errors'

export class ClientNotFoundError extends NotFoundError {
  readonly code = 'CLIENT_NOT_FOUND'
  constructor(clientId: string, options?: { cause?: unknown }) {
    super(`Client ${clientId} not found`, options)
  }
}
