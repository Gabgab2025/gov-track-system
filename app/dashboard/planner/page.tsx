import Link from 'next/link';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Plus, FileText, Clock, CheckCircle2, TrendingUp } from 'lucide-react';
import { PlannerProposalsList } from '@/components/planner/proposals-list';


// TODO: Replace mock data with FastAPI endpoint calls
// Example: GET /api/planner/proposals?user_id={userId}

export default async function PlannerDashboard() {
  // Mock data — replace with FastAPI fetch calls
  const totalProposals = 0;
  const pendingReview = 0;
  const prioritized = 0;
  const funded = 0;
  const rejected = 0;
  const totalBudgetRequested = 0;
  const totalFunded = 0;
  const statusData: any[] = [];
  const categoryChartData: any[] = [];
  const userId = 'demo-user';

  return (
    <DashboardLayout
      userRole="Planner"
      pageTitle="Planner Dashboard"
      breadcrumb={[{ label: 'Home' }, { label: 'Planner Dashboard' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>Welcome back!</h4>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Manage your project proposals.</p>
          </div>
          <Link
            href="/dashboard/planner/new-proposal"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              backgroundColor: '#5664d2', color: '#ffffff',
              padding: '8px 16px', borderRadius: 4,
              fontSize: 13, fontWeight: 500, textDecoration: 'none',
            }}
          >
            <Plus size={15} />
            New Proposal
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Total Proposals', value: totalProposals, icon: FileText, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Pending Review', value: pendingReview, icon: Clock, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
            { label: 'Prioritized', value: prioritized, icon: TrendingUp, color: '#4aa3ff', bg: 'rgba(74,163,255,0.15)' },
            { label: 'Funded', value: funded, icon: CheckCircle2, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
          ].map(stat => (
            <div key={stat.label} className="nz-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{stat.label}</p>
                  <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{stat.value}</h4>
                </div>
                <div className="nz-icon-box" style={{ backgroundColor: stat.bg }}>
                  <stat.icon size={22} style={{ color: stat.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #5664d2' }}>
            <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 8px' }}>Total Budget Requested</p>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>₱{(totalBudgetRequested / 1000000).toFixed(2)}M</h4>
          </div>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #1cbb8c' }}>
            <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 8px' }}>Total Funding Received</p>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>₱{(totalFunded / 1000000).toFixed(2)}M</h4>
          </div>
        </div>

        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>My Proposals</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>All project proposals you have submitted</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <PlannerProposalsList userId={userId} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
