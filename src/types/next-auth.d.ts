import { DefaultSession, DefaultUser } from 'next-auth'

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

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: IUserAuth
    authTokens: IAuthToken
  }

  interface User extends DefaultUser, IUserAuth {}
}

declare module 'next-auth/jwt' {
  interface JWT {
    user: IUserAuth
    authTokens: IAuthToken
    exp?: number
    error?: string
  }
}


