import { DashboardLayout } from '@/components/dashboard-layout';
import { BACProjectsList } from '@/components/bac/projects-list';
import { BarChart, PieChart } from '@/components/ui/charts';
import { Gavel, FileText, Award, DollarSign } from 'lucide-react';

// TODO: Replace mock data with FastAPI endpoint calls
// Example: GET /api/bac/stats

export default async function BACDashboard() {
  // Mock data — replace with FastAPI fetch calls
  const fundedCount = 0;
  const biddingCount = 0;
  const totalBidsCount = 0;
  const awardedCount = 0;
  const winningBids = 0;
  const losingBids = 0;
  const bidInvitationsCount = 0;
  const contractorsCount = 0;
  const contractorParticipation: any[] = [];

  const procurementStatusData = [
    { label: 'Funded', value: fundedCount },
    { label: 'Open for Bidding', value: biddingCount },
    { label: 'In Progress', value: 0 },
  ];

  const bidStatusData = [
    { label: 'Winning Bids', value: winningBids, color: '#10b981' },
    { label: 'Other Bids', value: losingBids, color: '#6b7280' },
  ];

  return (
    <DashboardLayout
      userRole="BAC_Secretariat"
      pageTitle="BAC Procurement Dashboard"
      breadcrumb={[{ label: 'Home' }, { label: 'BAC' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>BAC Procurement Dashboard</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Manage bids, invitations, and contractor awards</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Funded Projects', value: fundedCount, sub: 'Ready for bidding', icon: DollarSign, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Open for Bidding', value: biddingCount, sub: 'Active bidding', icon: Gavel, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
            { label: 'Total Bids', value: totalBidsCount, sub: 'All submissions', icon: FileText, color: '#4aa3ff', bg: 'rgba(74,163,255,0.15)' },
            { label: 'Awarded', value: awardedCount, sub: 'Contractors assigned', icon: Award, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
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
              <p style={{ fontSize: 12, color: '#74788d', margin: '8px 0 0' }}>{stat.sub}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Procurement Status</h5>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <BarChart title="" description="" data={procurementStatusData} />
            </div>
          </div>
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Bid Distribution</h5>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <PieChart title="" data={bidStatusData} />
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {[
            { label: 'Total Bid Invitations', value: bidInvitationsCount, sub: 'Published invitations', color: '#5664d2' },
            { label: 'Registered Contractors', value: contractorsCount, sub: 'Active contractors', color: '#1cbb8c' },
            { label: 'Bid Success Rate', value: `${totalBidsCount > 0 ? ((winningBids / totalBidsCount) * 100).toFixed(1) : 0}%`, sub: 'Winning bids ratio', color: '#fcb92c' },
          ].map(metric => (
            <div key={metric.label} className="nz-card" style={{ padding: 20 }}>
              <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{metric.label}</p>
              <h4 style={{ fontSize: 22, fontWeight: 700, color: metric.color, margin: 0 }}>{metric.value}</h4>
              <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>{metric.sub}</p>
            </div>
          ))}
        </div>

        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Projects for Procurement</h5>
            <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Manage bid invitations and awards</p>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <BACProjectsList />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
