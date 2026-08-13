import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardLayout } from '@/components/dashboard-layout';
import { InProgressProjectsList } from '@/components/inspector/projects-list';
import { BarChart, PieChart } from '@/components/ui/charts';
import { AlertCircle, CheckCircle2, Wallet, TrendingUp } from 'lucide-react';

export default async function InspectorDashboard() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: userProfile } = await supabase.from('users').select('*').eq('id', user.id).single();
  if (userProfile?.role !== 'Technical_Inspector' && userProfile?.role !== 'System_Administrator') redirect('/dashboard');

  const { data: inProgressProjects } = await supabase.from('projects').select('id, estimated_cost, amount_disbursed').eq('status', 'In_Progress');
  const { data: completedProjects } = await supabase.from('projects').select('id').eq('status', 'Completed');
  const { data: pendingUpdates } = await supabase.from('project_updates').select('id').eq('is_pending_approval', true);
  const { data: milestones } = await supabase.from('milestones').select('id, status, project_id');
  const { data: allProjects } = await supabase.from('projects').select('id, project_category').eq('status', 'In_Progress');

  const inProgressCount = inProgressProjects?.length || 0;
  const completedCount = completedProjects?.length || 0;
  const pendingCount = pendingUpdates?.length || 0;
  const totalEstimated = inProgressProjects?.reduce((sum, p) => sum + (Number(p.estimated_cost) || 0), 0) || 0;
  const totalDisbursed = inProgressProjects?.reduce((sum, p) => sum + (Number(p.amount_disbursed) || 0), 0) || 0;

  const milestoneStatusCounts = milestones?.reduce((acc: Record<string, number>, m) => {
    acc[m.status] = (acc[m.status] || 0) + 1;
    return acc;
  }, {}) || {};

  const milestoneStatusData = [
    { label: 'Not Started', value: milestoneStatusCounts['Not_Started'] || 0 },
    { label: 'In Progress', value: milestoneStatusCounts['In_Progress'] || 0 },
    { label: 'Completed', value: milestoneStatusCounts['Completed'] || 0 },
    { label: 'Delayed', value: milestoneStatusCounts['Delayed'] || 0 },
  ];

  const categoryCounts = allProjects?.reduce((acc: Record<string, number>, p) => {
    acc[p.project_category] = (acc[p.project_category] || 0) + 1;
    return acc;
  }, {}) || {};

  const categoryData = Object.entries(categoryCounts).map(([label, value]) => ({
    label, value: value as number,
  }));

  const disbursementRate = totalEstimated > 0 ? (totalDisbursed / totalEstimated) * 100 : 0;
  const completionRate = (milestones?.length || 0) > 0
    ? ((milestoneStatusCounts['Completed'] || 0) / (milestones?.length || 1) * 100)
    : 0;

  return (
    <DashboardLayout
      userRole={userProfile?.role}
      userEmail={user.email}
      pageTitle="Technical Inspector Dashboard"
      breadcrumb={[{ label: 'Home' }, { label: 'Inspector' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Header */}
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>Technical Inspector Dashboard</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Monitor project progress, approve updates, and manage milestones</p>
        </div>

        {/* Stat Cards */}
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

        {/* Charts */}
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

        {/* Disbursement Progress */}
        <div className="nz-card" style={{ padding: 20 }}>
          <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: '0 0 16px' }}>Overall Disbursement Progress</h5>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 28, fontWeight: 700, color: '#343a40' }}>₱{(totalDisbursed / 1000000).toFixed(1)}M</span>
            <span style={{ fontSize: 16, color: '#74788d' }}>/ ₱{(totalEstimated / 1000000).toFixed(1)}M</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 13, color: '#74788d' }}>Progress</span>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#343a40' }}>{disbursementRate.toFixed(1)}%</span>
          </div>
          <div style={{ height: 8, backgroundColor: '#f1f5f7', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${disbursementRate}%`, backgroundColor: '#5664d2', borderRadius: 4, transition: 'width 0.3s' }} />
          </div>
        </div>

        {/* Additional Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {[
            { label: 'Total Milestones', value: milestones?.length || 0, sub: 'Across all projects', color: '#5664d2' },
            { label: 'Completion Rate', value: `${completionRate.toFixed(1)}%`, sub: 'Milestones completed', color: '#1cbb8c' },
            { label: 'Delayed Milestones', value: milestoneStatusCounts['Delayed'] || 0, sub: 'Need attention', color: '#ff3d60' },
          ].map(metric => (
            <div key={metric.label} className="nz-card" style={{ padding: 20 }}>
              <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{metric.label}</p>
              <h4 style={{ fontSize: 22, fontWeight: 700, color: metric.color, margin: 0 }}>{metric.value}</h4>
              <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>{metric.sub}</p>
            </div>
          ))}
        </div>

        {/* Projects Table */}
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
