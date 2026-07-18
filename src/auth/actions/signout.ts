'use server'

import { signOut as nextAuthSignOut } from '@/auth'
import { sigOutKeycloakAuth } from '@/auth/keycloak'

export async function signOutWithKeycloak() {
  try {
    const { auth } = await import('@/auth')
    const session = await auth()

    if (session?.authTokens?.idToken) {
      await sigOutKeycloakAuth(session.authTokens.idToken)
    }
  } catch (error) {
    console.error('Error revoking token on Keycloak:', error)
  } finally {
    await nextAuthSignOut({ redirectTo: '/auth/signin' })
  }
}
