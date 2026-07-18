import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

import { auth, auth as proxy } from '@/auth'
import { hasRoutePermission, isPrivateRoute } from '@/auth/guard'

export default proxy(async (req: NextRequest) => {
  const { pathname } = req.nextUrl

  if (pathname.startsWith('/.well-known/')) {
    return NextResponse.next()
  }

  if (!isPrivateRoute(pathname)) {
    return NextResponse.next()
  }

  const isE2eBypass =
    process.env.TESTING === 'true' ||
    (process.env.NODE_ENV !== 'production' && req.cookies.get('e2e_auth_bypass')?.value === 'true')

  if (isE2eBypass) return NextResponse.next()

  const session = await auth()

  if (!session || !session?.user) {
    return NextResponse.redirect(
      new URL(`/auth/signin?callbackUrl=${encodeURIComponent(pathname)}`, req.url),
    )
  }

  if (!hasRoutePermission(pathname, session.user?.roles)) {
    return NextResponse.redirect(new URL('/unauthorized', req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ['/((?!_next/static|_next/image|images|favicon.ico|api/auth|auth).*)'],
}
