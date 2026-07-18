export const getRouteSignout = async (): Promise<string> => '/auth/signin'

export const useAuth = () => ({ session: null, status: 'unauthenticated' as const, isLoading: false })
export const useUser = () => ({ user: null, isLoading: false, fetchUser: async () => {}, setUser: () => {} })
export const useRoles = () => ({ roles: [] as string[], isLoading: false, fetchRoles: async () => {} })

export const proxy = async () => null
export const auth = async () => null

export const hasRoutePermission = () => true
export const isPrivateRoute = () => false

export const getServerSessionWithToken = async () => null

export const API_ME_PROFILE_GET = async () => new Response(null)
export const ROLES_GET = async () => new Response(null)
export const LOGOUT_POST = async () => new Response(null)

export const NEXT_MIDDLEWARE_CONFIG_DEFAULT = { matcher: [] }

export type RoutePermission = { path: string; permissions?: string[] }

// NextAuth handlers (default export do route handler)
export const GET = async () => new Response(null)
export const POST = async () => new Response(null)
