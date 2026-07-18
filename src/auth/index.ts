import NextAuth, { type NextAuthConfig } from 'next-auth'
import type { JWT } from 'next-auth/jwt'
import KeycloakProvider from 'next-auth/providers/keycloak'

import { addMinutes, isAfter } from 'date-fns'

import { refreshTokenKeycloakAuth, sigOutKeycloakAuth, verifyTokenKeycloakAuth } from '@/auth/keycloak'
import { mapperTokensAuth, mapperUserInfoAuth } from '@/auth/mappers'
import { env } from '@/config/env'

export const nextAuthOptions: NextAuthConfig = {
  secret: env.AUTH_SECRET,
  providers: [
    KeycloakProvider({
      clientId: env.AUTH_KEYCLOAK_ID,
      clientSecret: env.AUTH_KEYCLOAK_SECRET ?? '',
      issuer: env.AUTH_KEYCLOAK_ISSUER,
      authorization: {
        params: {
          scope: 'openid profile email',
          response_type: 'code',
          code_challenge_method: 'S256',
        },
      },
    }),
  ],
  trustHost: true,
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async jwt({ token, user, account, profile }) {
      if (user && account) {
        token.user = {
          id: account.providerAccountId!,
          name: user.name!,
          firstName: (profile as { given_name?: string })?.given_name ?? '',
          lastName: (profile as { family_name?: string })?.family_name ?? '',
          email: user.email!,
          avatarUrl: user.image || null,
          lastVerified: new Date(),
        }

        token.authTokens = {
          idToken: account.id_token!,
          accessToken: account.access_token!,
          refreshToken: account.refresh_token!,
        }

        const verifyToken = await verifyTokenKeycloakAuth(token.authTokens.accessToken)
        if (verifyToken) {
          token.user = mapperUserInfoAuth(verifyToken)
        }
      }

      const dateVerified = addMinutes(token.user.lastVerified, 1)

      if (isAfter(new Date(), dateVerified)) {
        let verifyToken = await verifyTokenKeycloakAuth(token.authTokens.accessToken)

        if (!verifyToken) {
          const refreshedTokens = await refreshTokenKeycloakAuth(token.authTokens.refreshToken)

          if (!refreshedTokens) {
            return {
              ...token,
              error: 'RefreshAccessTokenError',
            }
          }

          token.authTokens = mapperTokensAuth(refreshedTokens)
          verifyToken = await verifyTokenKeycloakAuth(token.authTokens.accessToken)
        }

        if (verifyToken) {
          token.user = mapperUserInfoAuth(verifyToken)
        }
      }

      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user = {
          id: token.user.id,
          name: token.user.name,
          firstName: token.user.firstName,
          lastName: token.user.lastName,
          email: token.user.email,
          emailVerified: null,
          avatarUrl: token.user.avatarUrl,
          roles: token.user.roles,
          lastVerified: token.user.lastVerified,
        }

        session.authTokens = token.authTokens
      }

      return session
    },
  },
  events: {
    signOut: async (options: { session?: unknown; token?: JWT | null }) => {
      const token = options.token

      if (token?.user) {
        await sigOutKeycloakAuth(token.authTokens.idToken)
      }
    },
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth-error',
  },
  debug: false,
}

export const { auth, handlers, signIn, signOut } = NextAuth(nextAuthOptions)
