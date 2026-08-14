
import Link from 'next/link';
import { DashboardLayout } from '@/components/dashboard-layout';
import { LDCProposalsList } from '@/components/ldc/proposals-list';
import { FileText, Clock, CheckCircle2, XCircle, DollarSign } from 'lucide-react';


// TODO: Replace mock data with FastAPI endpoint calls
// Example: GET /api/ldc/stats, GET /api/projects?status=Pending_Review

export default async function LDCDashboard() {
  // Mock data — replace with FastAPI fetch calls
  const pendingCount = 0;
  const prioritizedCount = 0;
  const rejectedCount = 0;
  const totalBudget = 0;
  const approvalRate = 0;
  const totalReviewed = 0;
  const allProjectsCount = 0;
  const statusData: any[] = [];
  const categoryChartData: any[] = [];

  return (
    <DashboardLayout
      userRole="Development_Council"
      pageTitle="Development Council Dashboard"
      breadcrumb={[{ label: 'Home' }, { label: 'Development Council' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>Development Council Dashboard</h4>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Review and prioritize project proposals for the Annual Investment Program (AIP)</p>
          </div>
          <Link
            href="/dashboard/ldc/generate-aip"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              backgroundColor: '#5664d2', color: '#ffffff',
              padding: '8px 16px', borderRadius: 4,
              fontSize: 13, fontWeight: 500, textDecoration: 'none',
            }}
          >
            <FileText size={15} />
            Generate AIP
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Pending Review', value: pendingCount, icon: Clock, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
            { label: 'Prioritized', value: prioritizedCount, icon: CheckCircle2, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
            { label: 'Rejected', value: rejectedCount, icon: XCircle, color: '#ff3d60', bg: 'rgba(255,61,96,0.15)' },
            { label: 'Total Budget', value: `₱${(totalBudget / 1000000).toFixed(2)}M`, icon: DollarSign, color: '#5664d2', bg: 'rgba(86,100,210,0.15)', isText: true },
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
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #1cbb8c' }}>
            <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 8px' }}>Approval Rate</p>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>{approvalRate.toFixed(1)}%</h4>
            <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 8px' }}>{prioritizedCount} approved of {totalReviewed} reviewed</p>
            <div style={{ height: 4, backgroundColor: '#f1f5f7', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${approvalRate}%`, backgroundColor: '#1cbb8c', borderRadius: 2 }} />
            </div>
          </div>
          <div className="nz-card" style={{ padding: 20, borderLeft: '3px solid #5664d2' }}>
            <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 8px' }}>Total Proposals</p>
            <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>{allProjectsCount}</h4>
            <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>For LDC consideration</p>
          </div>
        </div>

        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Proposals for Review</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Pending proposals awaiting your decision</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <LDCProposalsList status="Pending_Review" />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
