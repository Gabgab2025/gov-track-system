'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';

import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileText, Gavel, ArrowRight, Trophy } from 'lucide-react';
import Link from 'next/link';

// TODO: Replace with FastAPI endpoint calls
// Example: GET /api/contractor/projects, GET /api/contractor/bids

const ITEMS_PER_PAGE = 6;

interface Project {
  id: string;
  title: string;
  description: string;
  barangay: string;
  project_category: string;
  estimated_cost: number;
  approved_budget_amount: number;
  status: string;
  created_at: string;
}

interface Bid {
  id: string;
  project_id: string;
  bid_amount: number;
  bid_date: string;
  is_winning_bid: boolean;
  projects: Project;
}

interface Contractor {
  id: string;
  company_name: string;
  tin: string;
  contact_person: string;
  email: string;
  phone: string;
}

export default function ContractorDashboardPage() {
  const [loading, setLoading] = useState(false);
  const [openProjects, setOpenProjects] = useState<Project[]>([]);
  const [myBids, setMyBids] = useState<Bid[]>([]);
  const [awardedProjects, setAwardedProjects] = useState<Project[]>([]);
  const [activeTab, setActiveTab] = useState('open-bids');

  const statusBadgeMap: Record<string, string> = {
    'Open_For_Bidding': 'badge-soft-warning',
    'In_Progress': 'badge-soft-primary',
    'Completed': 'badge-soft-success',
  };

  return (
    <DashboardLayout
      userRole="Contractor"
      pageTitle="Contractor Dashboard"
      breadcrumb={[{ label: 'Home' }, { label: 'Contractor Dashboard' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: 0 }}>Contractor Dashboard</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>View available bids, submitted bids, and awarded projects</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Open for Bidding', value: openProjects.length, icon: Gavel, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)' },
            { label: 'My Bids', value: myBids.length, icon: FileText, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Awarded Projects', value: awardedProjects.length, icon: Trophy, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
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

        {/* Tabs */}
        <div className="nz-card">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <div style={{ padding: '0 20px', borderBottom: '1px solid #e8ecf4' }}>
              <TabsList className="bg-transparent border-none p-0 h-auto gap-0">
                {[
                  { value: 'open-bids', label: 'Open for Bidding' },
                  { value: 'my-bids', label: 'My Bids' },
                  { value: 'awarded', label: 'Awarded Projects' },
                ].map(tab => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#5664d2] data-[state=active]:text-[#5664d2] px-4 py-3 text-sm font-medium"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <TabsContent value="open-bids" className="p-5">
              {openProjects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 20px' }}>
                  <Gavel size={40} style={{ color: '#d4d8e2', margin: '0 auto 12px' }} />
                  <p style={{ fontSize: 14, color: '#74788d', margin: 0 }}>No open projects — connect to FastAPI backend to load data</p>
                </div>
              ) : (
                openProjects.map(project => (
                  <div key={project.id} className="nz-card" style={{ padding: 16, marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 600, color: '#343a40', margin: 0 }}>{project.title}</p>
                        <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0' }}>{project.barangay} · {project.project_category?.replace(/_/g, ' ')}</p>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#5664d2', margin: 0 }}>₱{(project.approved_budget_amount / 1000000).toFixed(2)}M</p>
                      </div>
                      <Link href={`/dashboard/contractor/submit-bid/${project.id}`}>
                        <Button size="sm" style={{ backgroundColor: '#5664d2', color: '#fff', border: 'none' }}>
                          Submit Bid <ArrowRight size={14} style={{ marginLeft: 4 }} />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </TabsContent>

            <TabsContent value="my-bids" className="p-5">
              {myBids.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 20px' }}>
                  <FileText size={40} style={{ color: '#d4d8e2', margin: '0 auto 12px' }} />
                  <p style={{ fontSize: 14, color: '#74788d', margin: 0 }}>No bids submitted yet</p>
                </div>
              ) : (
                myBids.map(bid => (
                  <div key={bid.id} className="nz-card" style={{ padding: 16, marginBottom: 12 }}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#343a40', margin: 0 }}>{bid.projects?.title}</p>
                    <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0' }}>Bid Amount: ₱{bid.bid_amount?.toLocaleString()}</p>
                    {bid.is_winning_bid && <span className="badge-soft-success">Winning Bid</span>}
                  </div>
                ))
              )}
            </TabsContent>

            <TabsContent value="awarded" className="p-5">
              {awardedProjects.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px 20px' }}>
                  <Trophy size={40} style={{ color: '#d4d8e2', margin: '0 auto 12px' }} />
                  <p style={{ fontSize: 14, color: '#74788d', margin: 0 }}>No awarded projects yet</p>
                </div>
              ) : (
                awardedProjects.map(project => (
                  <div key={project.id} className="nz-card" style={{ padding: 16, marginBottom: 12 }}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#343a40', margin: 0 }}>{project.title}</p>
                    <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0' }}>{project.barangay}</p>
                  </div>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </DashboardLayout>
  );
}
