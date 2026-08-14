import { NextResponse, type NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = '/dashboard';

  const response = NextResponse.redirect(url, { status: 302 });

  response.cookies.set('demo-session', '1', {
    path: '/',
    maxAge: 86400,
    sameSite: 'lax',
    httpOnly: false,
  });

  return response;
}
