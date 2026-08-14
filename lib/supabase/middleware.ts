import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const publicRoutes = ['/', '/projects', '/auth', '/api/auth/demo-login'];
  const isPublicRoute = publicRoutes.some(route =>
    pathname === route ||
    pathname.startsWith(`${route}/`)
  );

  if (!isPublicRoute) {
    // Check for demo session cookie
    const demoSession = request.cookies.get('demo-session');
    if (!demoSession?.value) {
      const url = request.nextUrl.clone();
      url.pathname = '/auth/login';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next({ request });
}
