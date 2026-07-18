export type RoutePermission = {
  path: string
  permissions: string[]
}

const DEFAULT_ROLES: string[] = []

export const PUBLIC_ROUTES: RoutePermission[] = [
  { path: '/sem-acesso', permissions: [] },
  { path: '/not-found', permissions: [] },
  { path: '/auth/signin', permissions: [] },
  { path: '/auth/signout', permissions: [] },
]

export const PRIVATE_ROUTES: RoutePermission[] = [
  { path: '/', permissions: DEFAULT_ROLES },
  { path: '/products', permissions: DEFAULT_ROLES },
  { path: '/products/new', permissions: DEFAULT_ROLES },
  { path: '/products/:id', permissions: DEFAULT_ROLES },
  { path: '/products/:id/edit', permissions: DEFAULT_ROLES },
]

export const ALL_ROUTES: RoutePermission[] = [...PUBLIC_ROUTES, ...PRIVATE_ROUTES]
