import Link from 'next/link';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { BudgetAllocationForm } from '@/components/budget/allocation-form';

// TODO: Replace with FastAPI endpoint call
// Example: GET /api/projects/{id}

export default async function AllocateBudgetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Mock project data — replace with FastAPI fetch
  const project: any = null;

  if (!project) {
    return (
      <DashboardLayout userRole="Budget_Officer">
        <div className="space-y-6">
          <Link href="/dashboard/budget">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>
          <p className="text-muted-foreground">Connect to FastAPI backend to load project data.</p>
        </div>
      </DashboardLayout>
    );
  }

  const isUpdate = project.status !== 'Prioritized';

  return (
    <DashboardLayout userRole="Budget_Officer">
      <div className="space-y-6">
        <Link href="/dashboard/budget">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </Link>
        <div>
          <h2 className="text-3xl font-bold">{isUpdate ? 'Update Budget' : 'Allocate Budget'}</h2>
          <p className="text-muted-foreground mt-2">{project.title}</p>
        </div>
        <BudgetAllocationForm project={project} userId="demo-user" isUpdate={isUpdate} />
      </div>
    </DashboardLayout>
  );
}
