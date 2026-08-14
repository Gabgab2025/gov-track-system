import Link from 'next/link';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { ProposalForm } from '@/components/planner/proposal-form';

// TODO: Replace with FastAPI auth check
// Example: GET /api/auth/me

export default async function NewProposalPage() {
  const userId = 'demo-user';

  return (
    <DashboardLayout userRole="Planner">
      <div className="space-y-6">
        <Link href="/dashboard/planner">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Proposals
          </Button>
        </Link>

        <div>
          <h2 className="text-3xl font-bold">Create New Proposal</h2>
          <p className="text-muted-foreground mt-2">Submit a new project proposal for review by the Development Council</p>
        </div>

        <ProposalForm userId={userId} />
      </div>
    </DashboardLayout>
  );
}
