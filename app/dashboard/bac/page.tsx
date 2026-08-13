import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { DashboardLayout } from '@/components/dashboard-layout';
import { BACProjectsList } from '@/components/bac/projects-list';
import { BarChart, PieChart } from '@/components/ui/charts';
import { Gavel, FileText, Award, DollarSign } from 'lucide-react';

export default async function BACDashboard() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/login');

  const { data: userProfile } = await supabase.from('users').select('*').eq('id', user.id).single();
  if (userProfile?.role !== 'BAC_Secretariat' && userProfile?.role !== 'System_Administrator') redirect('/dashboard');

  const { data: fundedProjects } = await supabase.from('projects').select('id').eq('status', 'Funded');
  const { data: biddingProjects } = await supabase.from('projects').select('id').eq('status', 'Open_For_Bidding');
  const { data: totalBids } = await supabase.from('bids').select('id');
  const { data: awardedProjects } = await supabase.from('projects').select('id').in('status', ['In_Progress', 'Completed']).not('contractor_id', 'is', null);
  const { data: bidsByStatus } = await supabase.from('bids').select('is_winning_bid');
  const { data: projectsByStatus } = await supabase.from('projects').select('status').in('status', ['Funded', 'Open_For_Bidding', 'In_Progress']);
  const { data: bidInvitations } = await supabase.from('bid_invitations').select('id');
  const { data: contractors } = await supabase.from('contractors').select('id').limit(100);
  const { data: contractorBids } = await supabase.from('bids').select('contractor_id, contractors(company_name)');

  const fundedCount = fundedProjects?.length || 0;
  const biddingCount = biddingProjects?.length || 0;
  const totalBidsCount = totalBids?.length || 0;
  const awardedCount = awardedProjects?.length || 0;
  const winningBids = bidsByStatus?.filter(b => b.is_winning_bid).length || 0;
  const losingBids = (bidsByStatus?.length || 0) - winningBids;

  const statusCounts = projectsByStatus?.reduce((acc: Record<string, number>, project) => {
    acc[project.status] = (acc[project.status] || 0) + 1;
    return acc;
  }, {}) || {};

  const procurementStatusData = [
    { label: 'Funded', value: statusCounts['Funded'] || 0 },
    { label: 'Open for Bidding', value: statusCounts['Open_For_Bidding'] || 0 },
    { label: 'In Progress', value: statusCounts['In_Progress'] || 0 },
  ];

  const bidStatusData = [
    { label: 'Winning Bids', value: winningBids, color: '#10b981' },
    { label: 'Other Bids', value: losingBids, color: '#6b7280' },
  ];

  const contractorCounts = (contractorBids as any[])?.reduce((acc: Record<string, number>, bid: any) => {
    const name = bid.contractors?.company_name || 'Unknown';
    acc[name] = (acc[name] || 0) + 1;
    return acc;
  }, {}) || {};

  const contractorParticipation = Object.entries(contractorCounts)
    .map(([label, value]) => ({ label, value: value as number }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  return (
    <DashboardLayout
      userRole={userProfile?.role}
      userEmail={user.email}
      pageTitle="BAC Procurement Dashboard"
      breadcrumb={[{ label: 'Home' }, { label: 'BAC' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Header */}
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>BAC Procurement Dashboard</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Manage bids, invitations, and contractor awards</p>
        </div>

        {/* Stat Cards */}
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

        {/* Charts */}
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
              <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Winning vs total bids</p>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <PieChart title="" data={bidStatusData} />
              <div style={{ textAlign: 'center', marginTop: 12 }}>
                <p style={{ fontSize: 12, color: '#74788d', margin: 0 }}>Win Rate</p>
                <p style={{ fontSize: 20, fontWeight: 700, color: '#1cbb8c', margin: 0 }}>
                  {totalBidsCount > 0 ? ((winningBids / totalBidsCount) * 100).toFixed(1) : 0}%
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {[
            { label: 'Total Bid Invitations', value: bidInvitations?.length || 0, sub: 'Published invitations', color: '#5664d2' },
            { label: 'Registered Contractors', value: contractors?.length || 0, sub: 'Active contractors', color: '#1cbb8c' },
            { label: 'Bid Success Rate', value: `${totalBidsCount > 0 ? ((winningBids / totalBidsCount) * 100).toFixed(1) : 0}%`, sub: 'Winning bids ratio', color: '#fcb92c' },
          ].map(metric => (
            <div key={metric.label} className="nz-card" style={{ padding: 20 }}>
              <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{metric.label}</p>
              <h4 style={{ fontSize: 22, fontWeight: 700, color: metric.color, margin: 0 }}>{metric.value}</h4>
              <p style={{ fontSize: 12, color: '#74788d', margin: '4px 0 0' }}>{metric.sub}</p>
            </div>
          ))}
        </div>

        {/* Contractor Participation */}
        {contractorParticipation.length > 0 && (
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Top Contractor Participation</h5>
              <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Most active contractors by bid submissions</p>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <BarChart title="" data={contractorParticipation} />
            </div>
          </div>
        )}

        {/* Projects Table */}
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
