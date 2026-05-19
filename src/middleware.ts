import { auth } from '@/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isDashboard = req.nextUrl.pathname.startsWith('/admin/dashboard')
  const isLoginPage = req.nextUrl.pathname === '/admin/login'

  if (isDashboard && !isLoggedIn) {
    // Redirect to login if trying to access dashboard while logged out
    return NextResponse.redirect(new URL('/admin/login', req.nextUrl))
  }

  if (isLoginPage && isLoggedIn) {
    // Redirect to dashboard if logged in and trying to access login
    return NextResponse.redirect(new URL('/admin/dashboard', req.nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  // Apply middleware to dashboards and login routes
  matcher: ['/admin/dashboard/:path*', '/admin/login'],
}
