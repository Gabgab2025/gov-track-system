import { redirect } from 'next/navigation';

// TODO: Replace with FastAPI auth check to get user role
// Example: GET /api/auth/me → returns { role: 'Planner' | 'System_Administrator' | ... }

export default async function DashboardPage() {
  // Default redirect for demo session — goes to admin dashboard
  // When FastAPI is connected, fetch user role and redirect accordingly
  redirect('/dashboard/admin');
}
