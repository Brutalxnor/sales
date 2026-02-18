import { createClient } from '@/lib/supabase/middleware'
import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const { supabase, response } = createClient(request)
  
  // Refresh session if needed
  const { data: { user } } = await supabase.auth.getUser()

  // Protect admin routes
  if (request.nextUrl.pathname.startsWith('/elbashhaa') && !request.nextUrl.pathname.startsWith('/elbashhaa/login')) {
    if (!user) {
      return NextResponse.redirect(new URL('/elbashhaa/login', request.url))
    }
  }

  // Redirect to admin dashboard if logged in and visiting login page
  if (request.nextUrl.pathname.startsWith('/elbashhaa/login') && user) {
     return NextResponse.redirect(new URL('/elbashhaa', request.url))
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
