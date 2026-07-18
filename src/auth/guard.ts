import { ALL_ROUTES, PRIVATE_ROUTES } from '@/config/routes'

function matchRoute(pattern: string, pathname: string): boolean {
  const regexStr = pattern.replace(/:[^/]+/g, '[^/]+').replace(/\//g, '\\/')
  return new RegExp(`^${regexStr}$`).test(pathname)
}

function getRouteConfig(pathname: string) {
  return ALL_ROUTES.find((route) => matchRoute(route.path, pathname))
}

export function hasRoutePermission(pathname: string, roles: string[] = []): boolean {
  const route = getRouteConfig(pathname)

  if (!route || !PRIVATE_ROUTES.some((r) => matchRoute(r.path, pathname))) {
    return false
  }

  if (!route.permissions || route.permissions.length === 0) return true

  return route.permissions.some((permission) => roles.includes(permission))
}

export function isPrivateRoute(pathname: string): boolean {
  return PRIVATE_ROUTES.some((route) => matchRoute(route.path, pathname))
}
