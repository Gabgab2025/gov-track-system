import { NextResponse } from 'next/server';

// TODO: Replace with FastAPI logout endpoint call
export async function GET() {
  const response = NextResponse?.redirect(new URL('/', process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'));
  // Clear demo session cookie
  response?.cookies?.set('demo-session', '', { maxAge: 0, path: '/' });
  return response;
}
