import { DashboardLayout } from '@/components/dashboard-layout';
import { Users, UserPlus, Shield, Activity } from 'lucide-react';
import { UsersDataTable } from '@/components/admin/users-data-table';
import Link from 'next/link';

// TODO: Replace mock data with FastAPI endpoint calls
// Example: GET /api/admin/users

export default async function UsersManagement() {
  // Mock data — replace with FastAPI fetch calls
  const allUsers: any[] = [];
  const roleCounts: Record<string, number> = {};
  const recentSignups = 0;

  return (
    <DashboardLayout
      userRole="System_Administrator"
      pageTitle="User Management"
      breadcrumb={[{ label: 'Admin', href: '/dashboard/admin' }, { label: 'Users' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>User Management</h4>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Manage user accounts and roles</p>
          </div>
          <Link
            href="/auth/sign-up"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              backgroundColor: '#5664d2', color: '#ffffff',
              padding: '8px 16px', borderRadius: 4,
              fontSize: 13, fontWeight: 500, textDecoration: 'none',
            }}
          >
            <UserPlus size={15} />
            Add New User
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Total Users', value: allUsers.length, icon: Users, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Recent Signups', value: recentSignups, icon: Activity, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)', sub: 'Last 30 days' },
            { label: 'Admin Users', value: roleCounts['System_Administrator'] || 0, icon: Shield, color: '#ff3d60', bg: 'rgba(255,61,96,0.15)' },
            { label: 'Staff Members', value: allUsers.length - (roleCounts['Public_User'] || 0), icon: Users, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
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

        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>All Users</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Complete list of registered users</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <UsersDataTable data={allUsers} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
