import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Users, FolderKanban, Activity, Shield, TrendingUp, DollarSign, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboard() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: userProfile } = await supabase.from('users').select('*').eq('id', user.id).single();
  if (userProfile?.role !== 'System_Administrator') redirect('/dashboard');

  const { count: totalUsers } = await supabase.from('users').select('*', { count: 'exact', head: true });
  const { count: totalProjects } = await supabase.from('projects').select('*', { count: 'exact', head: true });
  const { count: activeProjects } = await supabase.from('projects').select('*', { count: 'exact', head: true }).eq('status', 'In_Progress');
  const { count: completedProjects } = await supabase.from('projects').select('*', { count: 'exact', head: true }).eq('status', 'Completed');
  const { count: pendingProjects } = await supabase.from('projects').select('*', { count: 'exact', head: true }).in('status', ['Pending_Review', 'Prioritized']);

  const { data: recentProjects } = await supabase
    .from('projects')
    .select('*, users!created_by(first_name, last_name, role)')
    .order('created_at', { ascending: false })
    .limit(5);

  const { data: allProjects } = await supabase
    .from('projects')
    .select('estimated_cost, approved_budget_amount, amount_disbursed, status');

  const totalBudgetRequested = allProjects?.reduce((sum, p) => sum + (p.estimated_cost || 0), 0) || 0;
  const totalBudgetAllocated = allProjects?.reduce((sum, p) => sum + (p.approved_budget_amount || 0), 0) || 0;
  const totalDisbursed = allProjects?.reduce((sum, p) => sum + (p.amount_disbursed || 0), 0) || 0;

  const { data: roleDistribution } = await supabase.from('users').select('role').neq('role', 'Public_User');
  const roleCounts = roleDistribution?.reduce((acc: Record<string, number>, { role }) => {
    acc[role] = (acc[role] || 0) + 1;
    return acc;
  }, {}) || {};

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      'Completed': 'badge-soft-success',
      'In_Progress': 'badge-soft-primary',
      'Pending_Review': 'badge-soft-warning',
      'Prioritized': 'badge-soft-info',
    };
    return map[status] || 'badge-soft-secondary';
  };

  return (
    <DashboardLayout
      userRole={userProfile?.role}
      userEmail={user.email}
      pageTitle="Dashboard"
      breadcrumb={[{ label: 'Home', href: '/dashboard/admin' }, { label: 'Dashboard' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Welcome */}
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>
            Welcome back, {userProfile?.first_name || 'Administrator'}!
          </h4>
          <p style={{ fontSize: 13, color: '#74788d', marginTop: 4, marginBottom: 0 }}>
            Here&apos;s what&apos;s happening with your system today.
          </p>
        </div>

        {/* Stat Cards Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          {/* Total Users */}
          <div className="nz-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>Total Users</p>
                <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{totalUsers || 0}</h4>
              </div>
              <div className="nz-icon-box" style={{ backgroundColor: 'rgba(86,100,210,0.15)' }}>
                <Users size={22} style={{ color: '#5664d2' }} />
              </div>
            </div>
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f1f5f7' }}>
              <span className="nz-trend-up">
                <TrendingUp size={12} /> Registered
              </span>
              <span style={{ fontSize: 12, color: '#74788d', marginLeft: 8 }}>in system</span>
            </div>
          </div>

          {/* Total Projects */}
          <div className="nz-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>Total Projects</p>
                <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{totalProjects || 0}</h4>
              </div>
              <div className="nz-icon-box" style={{ backgroundColor: 'rgba(28,187,140,0.15)' }}>
                <FolderKanban size={22} style={{ color: '#1cbb8c' }} />
              </div>
            </div>
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f1f5f7' }}>
              <span className="nz-trend-up">
                <TrendingUp size={12} /> All statuses
              </span>
              <span style={{ fontSize: 12, color: '#74788d', marginLeft: 8 }}>tracked</span>
            </div>
          </div>

          {/* Active Projects */}
          <div className="nz-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>Active Projects</p>
                <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{activeProjects || 0}</h4>
              </div>
              <div className="nz-icon-box" style={{ backgroundColor: 'rgba(74,163,255,0.15)' }}>
                <Activity size={22} style={{ color: '#4aa3ff' }} />
              </div>
            </div>
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f1f5f7' }}>
              <span className="nz-trend-up">
                <Activity size={12} /> In progress
              </span>
              <span style={{ fontSize: 12, color: '#74788d', marginLeft: 8 }}>currently</span>
            </div>
          </div>

          {/* Completed */}
          <div className="nz-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>Completed</p>
                <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{completedProjects || 0}</h4>
              </div>
              <div className="nz-icon-box" style={{ backgroundColor: 'rgba(252,185,44,0.15)' }}>
                <CheckCircle2 size={22} style={{ color: '#fcb92c' }} />
              </div>
            </div>
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f1f5f7' }}>
              <span className="nz-trend-up">
                <CheckCircle2 size={12} /> Finished
              </span>
              <span style={{ fontSize: 12, color: '#74788d', marginLeft: 8 }}>successfully</span>
            </div>
          </div>
        </div>

        {/* Budget Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #5664d2' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>Budget Requested</p>
              <DollarSign size={16} style={{ color: '#74788d' }} />
            </div>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>
              ₱{(totalBudgetRequested / 1000000).toFixed(2)}M
            </h4>
            <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>Total estimated costs</p>
          </div>

          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #1cbb8c' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>Budget Allocated</p>
              <TrendingUp size={16} style={{ color: '#74788d' }} />
            </div>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>
              ₱{(totalBudgetAllocated / 1000000).toFixed(2)}M
            </h4>
            <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>Approved budgets</p>
          </div>

          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #fcb92c' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>Funds Disbursed</p>
              <Activity size={16} style={{ color: '#74788d' }} />
            </div>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>
              ₱{(totalDisbursed / 1000000).toFixed(2)}M
            </h4>
            <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>
              {totalBudgetAllocated > 0
                ? `${((totalDisbursed / totalBudgetAllocated) * 100).toFixed(1)}% utilized`
                : 'No allocation yet'}
            </p>
          </div>
        </div>

        {/* Main Content Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>

          {/* Recent Projects Table */}
          <div className="nz-card">
            <div
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 20px', borderBottom: '1px solid #f1f5f7'
              }}
            >
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Recent Projects</h5>
              <Link
                href="/projects"
                style={{ fontSize: 13, color: '#5664d2', textDecoration: 'none' }}
              >
                View all
              </Link>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table className="nz-table" style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th>Project</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Budget</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProjects && recentProjects.length > 0 ? (
                    recentProjects.map(project => (
                      <tr key={project.id}>
                        <td>
                          <div>
                            <p style={{ margin: 0, fontWeight: 500, color: '#343a40', fontSize: 13 }}>
                              {project.title}
                            </p>
                            <p style={{ margin: 0, fontSize: 12, color: '#74788d' }}>
                              {project.barangay}
                            </p>
                          </div>
                        </td>
                        <td style={{ fontSize: 13, color: '#74788d' }}>
                          {project.project_category?.replace(/_/g, ' ')}
                        </td>
                        <td>
                          <span className={getStatusBadge(project.status)}>
                            {project.status?.replace(/_/g, ' ')}
                          </span>
                        </td>
                        <td style={{ fontWeight: 500, color: '#343a40' }}>
                          ₱{((project.estimated_cost || 0) / 1000000).toFixed(2)}M
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', color: '#74788d', padding: '32px 16px' }}>
                        No projects yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* System Overview */}
            <div className="nz-card">
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
                <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>System Overview</h5>
              </div>
              <div style={{ padding: '16px 20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { label: 'System Status', value: 'Operational', type: 'success' },
                    { label: 'Database', value: 'Connected', type: 'success' },
                    { label: 'Authentication', value: 'Active', type: 'success' },
                    { label: 'Pending Review', value: String(pendingProjects || 0), type: 'warning' },
                  ].map(item => (
                    <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 13, color: '#74788d' }}>{item.label}</span>
                      <span className={item.type === 'success' ? 'badge-soft-success' : 'badge-soft-warning'}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* User Roles */}
            <div className="nz-card">
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
                <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>User Roles</h5>
              </div>
              <div style={{ padding: '16px 20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {Object.entries(roleCounts).map(([role, count]) => (
                    <div key={role} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 13, color: '#74788d' }}>{role.replace(/_/g, ' ')}</span>
                      <span
                        style={{
                          fontSize: 12, fontWeight: 600, color: '#5664d2',
                          backgroundColor: 'rgba(86,100,210,0.1)',
                          padding: '2px 8px', borderRadius: 10,
                        }}
                      >
                        {count}
                      </span>
                    </div>
                  ))}
                  {Object.keys(roleCounts).length === 0 && (
                    <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>No users yet</p>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="nz-card">
              <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
                <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Quick Actions</h5>
              </div>
              <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                {[
                  { href: '/projects', label: 'View All Projects', icon: FolderKanban, color: '#5664d2' },
                  { href: '/dashboard/admin/users', label: 'Manage Users', icon: Users, color: '#1cbb8c' },
                  { href: '/dashboard/admin/settings', label: 'System Settings', icon: Shield, color: '#fcb92c' },
                ].map(action => (
                  <Link
                    key={action.href}
                    href={action.href}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '8px 4px', textDecoration: 'none',
                      borderRadius: 4, transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <div
                      style={{
                        width: 32, height: 32, borderRadius: 4,
                        backgroundColor: `${action.color}20`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <action.icon size={16} style={{ color: action.color }} />
                    </div>
                    <span style={{ fontSize: 13, color: '#505d69', fontWeight: 500 }}>{action.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
