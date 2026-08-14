import { DashboardLayout } from '@/components/dashboard-layout';
import { BudgetProjectsList } from '@/components/budget/projects-list';
import { DollarSign, TrendingUp, Wallet, Activity } from 'lucide-react';


// TODO: Replace mock data with FastAPI endpoint calls
// Example: GET /api/budget/stats

export default async function BudgetDashboard() {
  // Mock data — replace with FastAPI fetch calls
  const totalPrioritized = 0;
  const totalFunded = 0;
  const totalDisbursed = 0;
  const remaining = 0;
  const utilizationRate = 0;
  const prioritizedProjectsCount = 0;
  const fundedProjectsCount = 0;
  const barangayChartData: any[] = [];

  return (
    <DashboardLayout
      userRole="Budget_Officer"
      pageTitle="Budget Management"
      breadcrumb={[{ label: 'Home' }, { label: 'Budget Management' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>Budget Management Dashboard</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Allocate budgets and track disbursements for prioritized projects</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Prioritized Total', value: `₱${(totalPrioritized / 1000000).toFixed(2)}M`, sub: `${prioritizedProjectsCount} projects awaiting budget`, icon: DollarSign, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Funded Total', value: `₱${(totalFunded / 1000000).toFixed(2)}M`, sub: `${fundedProjectsCount} projects funded`, icon: TrendingUp, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
            { label: 'Disbursed', value: `₱${(totalDisbursed / 1000000).toFixed(2)}M`, sub: `${utilizationRate.toFixed(1)}% utilization`, icon: Activity, color: '#4aa3ff', bg: 'rgba(74,163,255,0.15)' },
            { label: 'Remaining', value: `₱${(remaining / 1000000).toFixed(2)}M`, sub: 'Available for disbursement', icon: Wallet, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
          ].map(stat => (
            <div key={stat.label} className="nz-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{stat.label}</p>
                  <h4 style={{ fontSize: 18, fontWeight: 700, color: '#343a40', margin: 0 }}>{stat.value}</h4>
                </div>
                <div className="nz-icon-box" style={{ backgroundColor: stat.bg }}>
                  <stat.icon size={22} style={{ color: stat.color }} />
                </div>
              </div>
              <p style={{ fontSize: 12, color: '#74788d', margin: '8px 0 0' }}>{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Prioritized Projects Awaiting Budget</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Allocate budgets to these projects</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <BudgetProjectsList status="Prioritized" />
          </div>
        </div>

        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Funded Projects</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Projects with allocated budgets</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <BudgetProjectsList status="Funded" showBudgetInfo />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
