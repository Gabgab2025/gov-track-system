import { DashboardLayout } from '@/components/dashboard-layout';
import { Users, FolderKanban, Activity, Shield, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

// TODO: Replace mock data with FastAPI endpoint calls
// Example: GET /api/admin/stats, GET /api/projects/recent

export default async function AdminDashboard() {
  // Mock data — replace with FastAPI fetch calls
  const totalUsers = 0;
  const totalProjects = 0;
  const activeProjects = 0;
  const completedProjects = 0;
  const recentProjects: any[] = [];
  const totalBudgetRequested = 0;
  const totalBudgetAllocated = 0;
  const totalDisbursed = 0;
  const roleCounts: Record<string, number> = {};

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
      userRole="System_Administrator"
      pageTitle="Dashboard"
      breadcrumb={[{ label: 'Home', href: '/dashboard/admin' }, { label: 'Dashboard' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Welcome */}
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>
            Welcome back, Administrator!
          </h4>
          <p style={{ fontSize: 13, color: '#74788d', marginTop: 4, marginBottom: 0 }}>
            Here&apos;s what&apos;s happening with your system today.
          </p>
        </div>

        {/* Stat Cards Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          <div className="nz-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>Total Users</p>
                <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{totalUsers}</h4>
              </div>
              <div className="nz-icon-box" style={{ backgroundColor: 'rgba(86,100,210,0.15)' }}>
                <Users size={22} style={{ color: '#5664d2' }} />
              </div>
            </div>
          </div>

          <div className="nz-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>Total Projects</p>
                <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{totalProjects}</h4>
              </div>
              <div className="nz-icon-box" style={{ backgroundColor: 'rgba(28,187,140,0.15)' }}>
                <FolderKanban size={22} style={{ color: '#1cbb8c' }} />
              </div>
            </div>
          </div>

          <div className="nz-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>Active Projects</p>
                <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{activeProjects}</h4>
              </div>
              <div className="nz-icon-box" style={{ backgroundColor: 'rgba(74,163,255,0.15)' }}>
                <Activity size={22} style={{ color: '#4aa3ff' }} />
              </div>
            </div>
          </div>

          <div className="nz-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>Completed</p>
                <h4 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>{completedProjects}</h4>
              </div>
              <div className="nz-icon-box" style={{ backgroundColor: 'rgba(252,185,44,0.15)' }}>
                <CheckCircle2 size={22} style={{ color: '#fcb92c' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Budget Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #5664d2' }}>
            <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 8px' }}>Budget Requested</p>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>₱{(totalBudgetRequested / 1000000).toFixed(2)}M</h4>
          </div>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #1cbb8c' }}>
            <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 8px' }}>Budget Allocated</p>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>₱{(totalBudgetAllocated / 1000000).toFixed(2)}M</h4>
          </div>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #fcb92c' }}>
            <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 8px' }}>Funds Disbursed</p>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>₱{(totalDisbursed / 1000000).toFixed(2)}M</h4>
          </div>
        </div>

        {/* Recent Projects */}
        <div className="nz-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Recent Projects</h5>
            <Link href="/projects" style={{ fontSize: 13, color: '#5664d2', textDecoration: 'none' }}>View all</Link>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="nz-table" style={{ width: '100%' }}>
              <thead>
                <tr><th>Project</th><th>Category</th><th>Status</th><th>Budget</th></tr>
              </thead>
              <tbody>
                {recentProjects.length === 0 ? (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: '#74788d', padding: '32px 16px' }}>
                      No projects yet — connect to FastAPI backend to load data
                    </td>
                  </tr>
                ) : (
                  recentProjects.map((project: any) => (
                    <tr key={project.id}>
                      <td>{project.title}</td>
                      <td>{project.project_category?.replace(/_/g, ' ')}</td>
                      <td><span className={getStatusBadge(project.status)}>{project.status?.replace(/_/g, ' ')}</span></td>
                      <td>₱{((project.estimated_cost || 0) / 1000000).toFixed(2)}M</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="nz-card" style={{ padding: 20 }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: '0 0 16px' }}>Quick Actions</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Manage Users', href: '/dashboard/admin/users', icon: Users },
                { label: 'System Settings', href: '/dashboard/admin/settings', icon: Shield },
              ].map(action => (
                <Link key={action.label} href={action.href} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px', textDecoration: 'none', borderRadius: 4, border: '1px solid #e8ecf4', color: '#505d69', fontSize: 13, fontWeight: 500 }}>
                  <action.icon size={15} style={{ color: '#74788d' }} />
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="nz-card" style={{ padding: 20 }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: '0 0 16px' }}>System Info</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Framework', value: 'Next.js 15' },
                { label: 'Backend', value: 'Python FastAPI (pending)' },
                { label: 'Environment', value: 'Production' },
              ].map(info => (
                <div key={info.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #f1f5f7' }}>
                  <span style={{ fontSize: 13, color: '#74788d' }}>{info.label}</span>
                  <span className="badge-soft-secondary">{info.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
