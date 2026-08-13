import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Settings, Database, Shield, Bell, Mail, Server, FileText, CheckCircle2 } from 'lucide-react';

export default async function SystemSettings() {
  const supabase = await createClient();

  const { data: { user } } = await supabase?.auth?.getUser();
  if (!user) redirect('/auth/login');

  const { data: userProfile } = await supabase?.from('users')?.select('*')?.eq('id', user?.id)?.single();
  if (userProfile?.role !== 'System_Administrator') redirect('/dashboard');

  const inputStyle = {
    width: '100%', height: 38,
    border: '1px solid #e8ecf4', borderRadius: 4,
    padding: '0 12px', fontSize: 13.3, color: '#505d69',
    backgroundColor: '#fff', outline: 'none',
    boxSizing: 'border-box' as const,
  };

  return (
    <DashboardLayout
      userRole={userProfile?.role}
      userEmail={user?.email}
      pageTitle="System Settings"
      breadcrumb={[{ label: 'Admin', href: '/dashboard/admin' }, { label: 'Settings' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Header */}
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>System Settings</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Configure and manage system-wide settings</p>
        </div>

        {/* Status Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'System Status', value: 'Operational', sub: 'All systems running', icon: CheckCircle2, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
            { label: 'Database', value: 'Connected', sub: 'Supabase PostgreSQL', icon: Database, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Authentication', value: 'Active', sub: 'JWT-based auth', icon: Shield, color: '#4aa3ff', bg: 'rgba(74,163,255,0.15)' },
            { label: 'Storage', value: 'Active', sub: 'File storage ready', icon: Server, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
          ].map(stat => (
            <div key={stat.label} className="nz-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{stat.label}</p>
                  <h4 style={{ fontSize: 16, fontWeight: 700, color: '#343a40', margin: 0 }}>{stat.value}</h4>
                </div>
                <div className="nz-icon-box" style={{ backgroundColor: stat.bg }}>
                  <stat.icon size={22} style={{ color: stat.color }} />
                </div>
              </div>
              <p style={{ fontSize: 12, color: '#74788d', margin: '8px 0 0' }}>{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Settings Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

          {/* General Settings */}
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Settings size={16} style={{ color: '#5664d2' }} />
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>General Settings</h5>
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { id: 'system-name', label: 'System Name', value: 'LGU Project Tracking System' },
                  { id: 'organization', label: 'Organization', value: 'Local Government Unit' },
                  { id: 'timezone', label: 'Timezone', value: 'Asia/Manila' },
                ].map(field => (
                  <div key={field.id}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>{field.label}</label>
                    <input type="text" defaultValue={field.value} style={inputStyle} />
                  </div>
                ))}
                <button style={{ height: 38, backgroundColor: '#5664d2', color: '#fff', border: 'none', borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Shield size={16} style={{ color: '#ff3d60' }} />
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Security Settings</h5>
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { label: 'Two-Factor Authentication', sub: 'Require 2FA for admin users', status: 'Enabled', type: 'success' },
                  { label: 'Password Policy', sub: 'Minimum 8 characters required', status: 'Active', type: 'success' },
                  { label: 'Session Timeout', sub: 'Auto-logout after inactivity', status: '24 hours', type: 'secondary' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 500, color: '#343a40', margin: 0 }}>{item.label}</p>
                      <p style={{ fontSize: 12, color: '#74788d', margin: '2px 0 0' }}>{item.sub}</p>
                    </div>
                    <span className={item.type === 'success' ? 'badge-soft-success' : 'badge-soft-secondary'}>
                      {item.status}
                    </span>
                  </div>
                ))}
                <button style={{ height: 38, backgroundColor: 'transparent', color: '#505d69', border: '1px solid #e8ecf4', borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                  Configure Security
                </button>
              </div>
            </div>
          </div>

          {/* Email Settings */}
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Mail size={16} style={{ color: '#4aa3ff' }} />
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Email Settings</h5>
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { id: 'smtp-host', label: 'SMTP Host', placeholder: 'smtp.gmail.com' },
                  { id: 'smtp-port', label: 'SMTP Port', placeholder: '587' },
                  { id: 'from-email', label: 'From Email', placeholder: 'noreply@lgu.gov.ph' },
                ].map(field => (
                  <div key={field.id}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#343a40', marginBottom: 6 }}>{field.label}</label>
                    <input type="text" placeholder={field.placeholder} style={inputStyle} />
                  </div>
                ))}
                <button style={{ height: 38, backgroundColor: '#5664d2', color: '#fff', border: 'none', borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                  Update Email Settings
                </button>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bell size={16} style={{ color: '#fcb92c' }} />
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Notification Settings</h5>
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  { label: 'New Project Notifications', sub: 'Notify when projects are created', status: 'On' },
                  { label: 'Status Change Alerts', sub: 'Alert on project status updates', status: 'On' },
                  { label: 'Budget Notifications', sub: 'Notify on budget allocations', status: 'On' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontSize: 13, fontWeight: 500, color: '#343a40', margin: 0 }}>{item.label}</p>
                      <p style={{ fontSize: 12, color: '#74788d', margin: '2px 0 0' }}>{item.sub}</p>
                    </div>
                    <span className="badge-soft-success">{item.status}</span>
                  </div>
                ))}
                <button style={{ height: 38, backgroundColor: 'transparent', color: '#505d69', border: '1px solid #e8ecf4', borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                  Manage Notifications
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* System Information */}
        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={16} style={{ color: '#4aa3ff' }} />
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>System Information</h5>
          </div>
          <div style={{ padding: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { label: 'System Version', value: 'v1.0.0' },
                { label: 'Framework', value: 'Next.js 15' },
                { label: 'Database', value: 'Supabase PostgreSQL' },
                { label: 'Node Version', value: 'v20.x' },
                { label: 'Environment', value: 'Production' },
                { label: 'Last Updated', value: '2024' },
              ].map(info => (
                <div key={info.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f7' }}>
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
