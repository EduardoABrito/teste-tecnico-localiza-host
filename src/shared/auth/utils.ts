import { env } from '@/config/env'

export function getKeycloakAccountUrl(): string {
  return `${env.AUTH_KEYCLOAK_ISSUER}/account`
}

export function getKeycloakPasswordUrl(): string {
  return `${env.AUTH_KEYCLOAK_ISSUER}/account/password`
}

export function openKeycloakAccount(): void {
  window.open(getKeycloakAccountUrl(), '_blank')
}

export function openKeycloakPasswordChange(): void {
  window.open(getKeycloakPasswordUrl(), '_blank')
}
