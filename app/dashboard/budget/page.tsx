import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardLayout } from '@/components/dashboard-layout';
import { BudgetProjectsList } from '@/components/budget/projects-list';
import { DollarSign, TrendingUp, Wallet, Activity } from 'lucide-react';
import { BarChart, ProgressChart } from '@/components/ui/charts';

export default async function BudgetDashboard() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: userProfile } = await supabase.from('users').select('*').eq('id', user.id).single();
  if (userProfile?.role !== 'Budget_Officer' && userProfile?.role !== 'System_Administrator') redirect('/dashboard');

  const { data: prioritizedProjects } = await supabase.from('projects').select('*').eq('status', 'Prioritized');
  const { data: fundedProjects } = await supabase.from('projects').select('*').in('status', ['Funded', 'Open_For_Bidding', 'In_Progress', 'Completed']);
  const { data: allProjects } = await supabase.from('projects').select('estimated_cost, approved_budget_amount, amount_disbursed, status, barangay');

  const totalPrioritized = prioritizedProjects?.reduce((sum, p) => sum + (p.estimated_cost || 0), 0) || 0;
  const totalFunded = fundedProjects?.reduce((sum, p) => sum + (p.approved_budget_amount || 0), 0) || 0;
  const totalDisbursed = fundedProjects?.reduce((sum, p) => sum + (p.amount_disbursed || 0), 0) || 0;
  const remaining = totalFunded - totalDisbursed;
  const utilizationRate = totalFunded > 0 ? (totalDisbursed / totalFunded) * 100 : 0;

  const barangayBudgets = allProjects?.reduce((acc: Record<string, number>, project) => {
    if (project.approved_budget_amount) {
      const barangay = project.barangay || 'Unknown';
      acc[barangay] = (acc[barangay] || 0) + project.approved_budget_amount;
    }
    return acc;
  }, {}) || {};

  const barangayChartData = Object.entries(barangayBudgets)
    .map(([label, value]) => ({ label, value: value as number, color: 'bg-blue-500' }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  return (
    <DashboardLayout
      userRole={userProfile?.role}
      userEmail={user.email}
      pageTitle="Budget Management"
      breadcrumb={[{ label: 'Home' }, { label: 'Budget Management' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Header */}
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>Budget Management Dashboard</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Allocate budgets and track disbursements for prioritized projects</p>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Prioritized Total', value: `₱${(totalPrioritized / 1000000).toFixed(2)}M`, sub: `${prioritizedProjects?.length || 0} projects awaiting budget`, icon: DollarSign, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Funded Total', value: `₱${(totalFunded / 1000000).toFixed(2)}M`, sub: `${fundedProjects?.length || 0} projects funded`, icon: TrendingUp, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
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

        {/* Charts */}
        {(barangayChartData.length > 0 || totalFunded > 0) && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {barangayChartData.length > 0 && (
              <div className="nz-card">
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
                  <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Budget by Barangay (Top 5)</h5>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <BarChart
                    title=""
                    description=""
                    data={barangayChartData.map(item => ({ ...item, value: item.value / 1000000 }))}
                  />
                </div>
              </div>
            )}
            {totalFunded > 0 && (
              <div className="nz-card">
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
                  <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Budget Utilization</h5>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <ProgressChart
                    title=""
                    description=""
                    current={totalDisbursed}
                    total={totalFunded}
                    color="bg-purple-500"
                    formatAsCurrency={true}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Prioritized Projects */}
        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Prioritized Projects Awaiting Budget</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Allocate budgets to these projects</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <BudgetProjectsList status="Prioritized" />
          </div>
        </div>

        {/* Funded Projects */}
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
