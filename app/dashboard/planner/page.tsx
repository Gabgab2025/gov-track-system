import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Plus, FileText, Clock, CheckCircle2, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { PlannerProposalsList } from '@/components/planner/proposals-list';
import { BarChart, PieChart } from '@/components/ui/charts';

export default async function PlannerDashboard() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: userProfile } = await supabase.from('users').select('*').eq('id', user.id).single();
  if (userProfile?.role !== 'Planner' && userProfile?.role !== 'System_Administrator') redirect('/dashboard');

  const { data: myProposals } = await supabase.from('projects').select('*').eq('created_by', user.id);

  const totalProposals = myProposals?.length || 0;
  const pendingReview = myProposals?.filter(p => p.status === 'Pending_Review').length || 0;
  const prioritized = myProposals?.filter(p => p.status === 'Prioritized').length || 0;
  const funded = myProposals?.filter(p => ['Funded', 'Open_For_Bidding', 'In_Progress', 'Completed'].includes(p.status)).length || 0;
  const rejected = myProposals?.filter(p => p.status === 'Rejected').length || 0;

  const categoryData = myProposals?.reduce((acc: Record<string, number>, project) => {
    const category = project.project_category || 'Uncategorized';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {}) || {};

  const categoryChartData = Object.entries(categoryData).map(([label, value]) => ({
    label: label.replace(/_/g, ' '),
    value: value as number,
  }));

  const statusData = [
    { label: 'Pending Review', value: pendingReview, color: 'bg-yellow-500' },
    { label: 'Prioritized', value: prioritized, color: 'bg-blue-500' },
    { label: 'Funded', value: funded, color: 'bg-green-500' },
    { label: 'Rejected', value: rejected, color: 'bg-red-500' },
  ].filter(item => item.value > 0);

  const totalBudgetRequested = myProposals?.reduce((sum, p) => sum + (p.estimated_cost || 0), 0) || 0;
  const totalFunded = myProposals?.filter(p => p.approved_budget_amount).reduce((sum, p) => sum + (p.approved_budget_amount || 0), 0) || 0;

  return (
    <DashboardLayout
      userRole={userProfile?.role}
      userEmail={user.email}
      pageTitle="Planner Dashboard"
      breadcrumb={[{ label: 'Home' }, { label: 'Planner Dashboard' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>
              Welcome back, {userProfile?.first_name}!
            </h4>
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

        {/* Stat Cards */}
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

        {/* Budget Overview */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #5664d2' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>Total Budget Requested</p>
              <DollarSign size={16} style={{ color: '#74788d' }} />
            </div>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>
              ₱{(totalBudgetRequested / 1000000).toFixed(2)}M
            </h4>
            <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>Across all proposals</p>
          </div>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #1cbb8c' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>Total Funding Received</p>
              <BarChart3 size={16} style={{ color: '#74788d' }} />
            </div>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>
              ₱{(totalFunded / 1000000).toFixed(2)}M
            </h4>
            <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>
              {totalBudgetRequested > 0
                ? `${((totalFunded / totalBudgetRequested) * 100).toFixed(1)}% of requested`
                : 'No requests yet'}
            </p>
          </div>
        </div>

        {/* Charts */}
        {(statusData.length > 0 || categoryChartData.length > 0) && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {statusData.length > 0 && (
              <div className="nz-card">
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
                  <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Proposal Status Distribution</h5>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <BarChart
                    title=""
                    description=""
                    data={statusData}
                  />
                </div>
              </div>
            )}
            {categoryChartData.length > 0 && (
              <div className="nz-card">
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
                  <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Projects by Category</h5>
                </div>
                <div style={{ padding: '16px 20px' }}>
                  <PieChart
                    title=""
                    description=""
                    data={categoryChartData}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Proposals Table */}
        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>My Proposals</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>All project proposals you have submitted</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <PlannerProposalsList userId={user.id} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
