import { env } from '@/config/env'

interface KeycloakTokenResponse {
  access_token: string
  refresh_token: string
  id_token: string
  expires_in: number
  refresh_expires_in: number
  token_type: string
  scope: string
}

interface KeycloakUserInfo {
  sub: string
  name: string
  given_name: string
  family_name: string
  email: string
  email_verified: boolean
  preferred_username: string
  realm_access?: {
    roles: string[]
  }
  resource_access?: Record<
    string,
    {
      roles: string[]
    }
  >
}

export async function verifyTokenKeycloakAuth(accessToken: string): Promise<KeycloakUserInfo | null> {
  try {
    const url = `${env.AUTH_KEYCLOAK_ISSUER}/protocol/openid-connect/userinfo`
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })

    if (!response.ok) {
      return null
    }

    return await response.json()
  } catch (error) {
    console.error('Error verifying Keycloak token:', error)
    return null
  }
}

export async function refreshTokenKeycloakAuth(refreshToken: string): Promise<KeycloakTokenResponse | null> {
  try {
    const url = `${env.NEXT_PUBLIC_API_BASE_URL}/v1/auth/refresh`
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    })

    if (!response.ok) {
      return null
    }

    const data = await response.json()

    return {
      access_token: data.accessToken,
      refresh_token: data.refreshToken,
      id_token: data.idToken,
      expires_in: data.expiresIn || 300,
      refresh_expires_in: data.refreshExpiresIn || 1800,
      token_type: data.tokenType || 'Bearer',
      scope: data.scope || 'openid profile email',
    }
  } catch (error) {
    console.error('Error refreshing Keycloak token:', error)
    return null
  }
}

export async function sigOutKeycloakAuth(idToken: string): Promise<void> {
  try {
    const url = `${env.AUTH_KEYCLOAK_ISSUER}/protocol/openid-connect/logout`
    await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        client_id: env.AUTH_KEYCLOAK_ID,
        id_token_hint: idToken,
      }),
    })
  } catch (error) {
    console.error('Error signing out from Keycloak:', error)
  }
}
