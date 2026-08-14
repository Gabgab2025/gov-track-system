import { DashboardLayout } from '@/components/dashboard-layout';
import { InProgressProjectsList } from '@/components/inspector/projects-list';
import { BarChart, PieChart } from '@/components/ui/charts';
import { AlertCircle, CheckCircle2, Wallet, TrendingUp } from 'lucide-react';

// TODO: Replace mock data with FastAPI endpoint calls
// Example: GET /api/inspector/stats

export default async function InspectorDashboard() {
  // Mock data — replace with FastAPI fetch calls
  const inProgressCount = 0;
  const completedCount = 0;
  const pendingCount = 0;
  const totalEstimated = 0;
  const totalDisbursed = 0;
  const disbursementRate = 0;
  const completionRate = 0;
  const milestoneStatusData = [
    { label: 'Not Started', value: 0 },
    { label: 'In Progress', value: 0 },
    { label: 'Completed', value: 0 },
    { label: 'Delayed', value: 0 },
  ];
  const categoryData: any[] = [];
  const totalMilestones = 0;
  const delayedMilestones = 0;

  return (
    <DashboardLayout
      userRole="Technical_Inspector"
      pageTitle="Technical Inspector Dashboard"
      breadcrumb={[{ label: 'Home' }, { label: 'Inspector' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>Technical Inspector Dashboard</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Monitor project progress, approve updates, and manage milestones</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'In Progress', value: inProgressCount, sub: 'Active projects', icon: TrendingUp, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Pending Approvals', value: pendingCount, sub: 'Updates to review', icon: AlertCircle, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
            { label: 'Completed', value: completedCount, sub: 'Finished projects', icon: CheckCircle2, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
            { label: 'Total Disbursed', value: `₱${(totalDisbursed / 1000000).toFixed(1)}M`, sub: `From ₱${(totalEstimated / 1000000).toFixed(1)}M total`, icon: Wallet, color: '#4aa3ff', bg: 'rgba(74,163,255,0.15)', isText: true },
          ].map(stat => (
            <div key={stat.label} className="nz-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{stat.label}</p>
                  <h4 style={{ fontSize: stat.isText ? 18 : 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{stat.value}</h4>
                </div>
                <div className="nz-icon-box" style={{ backgroundColor: stat.bg }}>
                  <stat.icon size={22} style={{ color: stat.color }} />
                </div>
              </div>
              <p style={{ fontSize: 12, color: '#74788d', margin: '8px 0 0' }}>{stat.sub}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Milestone Status</h5>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <BarChart title="" description="" data={milestoneStatusData} />
            </div>
          </div>
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Projects by Category</h5>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <PieChart title="" description="" data={categoryData} />
            </div>
          </div>
        </div>

        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Active Projects</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Projects currently in progress</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <InProgressProjectsList />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
