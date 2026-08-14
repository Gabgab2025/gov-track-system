import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  const publicRoutes = ['/', '/projects', '/auth'];
  const isPublicRoute = publicRoutes.some(route =>
    request.nextUrl.pathname === route ||
    request.nextUrl.pathname.startsWith(`${route}/`)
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
