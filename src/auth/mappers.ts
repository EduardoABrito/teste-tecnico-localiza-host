interface KeycloakUserInfo {
  sub: string
  name: string
  given_name: string
  family_name: string
  email: string
  email_verified: boolean
  preferred_username: string
  avatarUrl?: string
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

interface KeycloakTokenResponse {
  access_token: string
  refresh_token: string
  id_token: string
  expires_in: number
}

interface IUserAuth {
  id: string
  name: string
  firstName: string
  lastName: string
  email: string
  avatarUrl?: string | null
  roles?: string[]
  lastVerified: Date
}

interface IAuthToken {
  idToken: string
  accessToken: string
  refreshToken: string
}

export function mapperUserInfoAuth(userInfo: KeycloakUserInfo): IUserAuth {
  const roles = [
    ...(userInfo.realm_access?.roles || []),
    ...Object.values(userInfo.resource_access || {}).flatMap((resource) => resource.roles),
  ]

  return {
    id: userInfo.sub,
    name: userInfo.name,
    firstName: userInfo.given_name,
    lastName: userInfo.family_name,
    email: userInfo.email,
    avatarUrl: userInfo.avatarUrl ?? null,
    roles: roles.filter((role) => !role.startsWith('default-') && role !== 'offline_access'),
    lastVerified: new Date(),
  }
}

export function mapperTokensAuth(tokens: KeycloakTokenResponse): IAuthToken {
  return {
    idToken: tokens.id_token,
    accessToken: tokens.access_token,
    refreshToken: tokens.refresh_token,
  }
}
