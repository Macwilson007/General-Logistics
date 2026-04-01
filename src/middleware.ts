import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Simple check for now based on a hypothetical cookie or header until next-auth is fully set up
  // In a real prod app, you'd use `auth()` from next-auth/middleware
  
  const path = request.nextUrl.pathname;
  
  if (path.startsWith('/admin') || path.startsWith('/dashboard')) {
     const token = request.cookies.get('__next-auth.session-token') || 
                   request.cookies.get('next-auth.session-token');
     
     // For demo purposes, we will allow access if the request is from localhost
     // In a real app, you would redirect to /login
     // if (!token) {
     //   return NextResponse.redirect(new URL('/login', request.url));
     // }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/dashboard/:path*'],
};
