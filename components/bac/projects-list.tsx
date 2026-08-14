'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, Gavel, Loader2 } from 'lucide-react';

// TODO: Replace with FastAPI endpoint call
// Example: GET /api/projects?status=Funded or GET /api/projects?status=Open_For_Bidding

interface Project {
  id: string;
  title: string;
  barangay: string;
  approved_budget_amount: number;
  status: string;
  created_at: string;
}

interface BACProjectsListProps {
  status?: string;
}

export function BACProjectsList({ status }: BACProjectsListProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('funded');

  // TODO: Fetch from FastAPI
  // useEffect(() => { fetch(`/api/projects?status=${status || activeTab}`).then(...) }, [status, activeTab]);

  const filtered = projects.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.barangay?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['funded', 'bidding'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '6px 14px', borderRadius: 4, fontSize: 13, fontWeight: 500,
              border: '1px solid #e8ecf4', cursor: 'pointer',
              backgroundColor: activeTab === tab ? '#5664d2' : 'transparent',
              color: activeTab === tab ? '#fff' : '#505d69',
            }}
          >
            {tab === 'funded' ? 'Funded' : 'Open for Bidding'}
          </button>
        ))}
      </div>
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: '100%', height: 36, border: '1px solid #e8ecf4', borderRadius: 4,
          padding: '0 12px', fontSize: 13, color: '#505d69', marginBottom: 16, outline: 'none',
        }}
      />
      {loading ? (
        <div style={{ textAlign: 'center', padding: 32 }}>
          <Loader2 size={24} style={{ color: '#5664d2', margin: '0 auto' }} />
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '32px 16px', color: '#74788d', fontSize: 13 }}>
          No projects found — connect to FastAPI backend to load data
        </div>
      ) : (
        <table className="nz-table" style={{ width: '100%' }}>
          <thead>
            <tr><th>Title</th><th>Barangay</th><th>Budget</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 500, color: '#343a40' }}>{p.title}</td>
                <td style={{ color: '#74788d' }}>{p.barangay}</td>
                <td style={{ fontWeight: 500 }}>₱{((p.approved_budget_amount || 0) / 1000000).toFixed(2)}M</td>
                <td><span className={p.status === 'Funded' ? 'badge-soft-success' : 'badge-soft-warning'}>{p.status?.replace(/_/g, ' ')}</span></td>
                <td style={{ display: 'flex', gap: 4 }}>
                  {p.status === 'Funded' && (
                    <Link href={`/dashboard/bac/create-invitation/${p.id}`} className="nz-action-btn nz-action-edit" title="Create Invitation">
                      <FileText size={14} />
                    </Link>
                  )}
                  {p.status === 'Open_For_Bidding' && (
                    <Link href={`/dashboard/bac/manage-bids/${p.id}`} className="nz-action-btn nz-action-view" title="Manage Bids">
                      <Gavel size={14} />
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
