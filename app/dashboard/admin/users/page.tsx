import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Users, UserPlus, Shield, Mail, Activity } from 'lucide-react';
import { UsersDataTable } from '@/components/admin/users-data-table';
import Link from 'next/link';

export default async function UsersManagement() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: userProfile } = await supabase.from('users').select('*').eq('id', user.id).single();
  if (userProfile?.role !== 'System_Administrator') redirect('/dashboard');

  const { data: allUsers } = await supabase.from('users').select('*').order('created_at', { ascending: false });

  const roleCounts = allUsers?.reduce((acc: Record<string, number>, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {}) || {};

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentSignups = allUsers?.filter(u => new Date(u.created_at) > thirtyDaysAgo).length || 0;

  const roleColorMap: Record<string, string> = {
    'System_Administrator': 'badge-soft-danger',
    'Planner': 'badge-soft-primary',
    'Development_Council': 'badge-soft-info',
    'Budget_Officer': 'badge-soft-success',
    'BAC_Secretariat': 'badge-soft-warning',
    'Technical_Inspector': 'badge-soft-info',
    'Contractor': 'badge-soft-warning',
    'Public_User': 'badge-soft-secondary',
  };

  const roleBarColor: Record<string, string> = {
    'System_Administrator': '#ff3d60',
    'Planner': '#5664d2',
    'Development_Council': '#4aa3ff',
    'Budget_Officer': '#1cbb8c',
    'BAC_Secretariat': '#fcb92c',
    'Technical_Inspector': '#4aa3ff',
    'Contractor': '#fcb92c',
    'Public_User': '#74788d',
  };

  return (
    <DashboardLayout
      userRole={userProfile?.role}
      userEmail={user.email}
      pageTitle="User Management"
      breadcrumb={[{ label: 'Admin', href: '/dashboard/admin' }, { label: 'Users' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Header */}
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
              transition: 'opacity 0.15s',
            }}
          >
            <UserPlus size={15} />
            Add New User
          </Link>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Total Users', value: allUsers?.length || 0, icon: Users, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Recent Signups', value: recentSignups, icon: Activity, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)', sub: 'Last 30 days' },
            { label: 'Admin Users', value: roleCounts['System_Administrator'] || 0, icon: Shield, color: '#ff3d60', bg: 'rgba(255,61,96,0.15)' },
            { label: 'Staff Members', value: (allUsers?.length || 0) - (roleCounts['Public_User'] || 0), icon: Users, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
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
              {stat.sub && (
                <p style={{ fontSize: 12, color: '#74788d', margin: '8px 0 0' }}>{stat.sub}</p>
              )}
            </div>
          ))}
        </div>

        {/* Role Distribution + Quick Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Role Distribution</h5>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {Object.entries(roleCounts).map(([role, count]) => (
                  <div key={role}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, color: '#505d69', fontWeight: 500 }}>{role.replace(/_/g, ' ')}</span>
                      <span className={roleColorMap[role] || 'badge-soft-secondary'}>{count}</span>
                    </div>
                    <div style={{ height: 4, backgroundColor: '#f1f5f7', borderRadius: 2, overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${((count / (allUsers?.length || 1)) * 100)}%`,
                          backgroundColor: roleBarColor[role] || '#74788d',
                          borderRadius: 2,
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Quick Actions</h5>
            </div>
            <div style={{ padding: '12px 20px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { label: 'Create New User Account', icon: UserPlus, href: '/auth/sign-up' },
                { label: 'Manage User Roles', icon: Shield, href: '#' },
                { label: 'Send Bulk Email', icon: Mail, href: '#' },
                { label: 'View Activity Logs', icon: Activity, href: '#' },
              ].map(action => (
                <Link
                  key={action.label}
                  href={action.href}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 8px', textDecoration: 'none',
                    borderRadius: 4, transition: 'background 0.15s',
                    border: '1px solid #e8ecf4', marginBottom: 4,
                    color: '#505d69', fontSize: 13, fontWeight: 500,
                  }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#f8f9fa')}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <action.icon size={15} style={{ color: '#74788d' }} />
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>All Users</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Complete list of registered users</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <UsersDataTable data={allUsers || []} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
