import { NextResponse, type NextRequest } from 'next/server';
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const path = req.nextUrl.pathname;
  const sessionRole = req.cookies.get('next-auth.session-token') ? 'Viewer' : null;
  if (path.startsWith('/admin') && !sessionRole) {
    const url = req.nextUrl.clone();
    url.pathname = '/api/auth/signin';
    return NextResponse.redirect(url);
  }
  return res;
}
export const config = { matcher: ['/admin/:path*','/dashboard/:path*'] };
