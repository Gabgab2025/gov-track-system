import { NextResponse } from 'next/server';

// TODO: Replace with FastAPI OAuth callback handler
export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  // Supabase removed — redirect to login
  return NextResponse.redirect(`${origin}/auth/login`);
}
