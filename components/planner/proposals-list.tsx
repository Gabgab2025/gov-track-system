'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye, Loader2 } from 'lucide-react';

// TODO: Replace with FastAPI endpoint call
// Example: GET /api/projects?user_id={userId}

interface Proposal {
  id: string;
  title: string;
  barangay: string;
  estimated_cost: number;
  status: string;
  created_at: string;
}

interface PlannerProposalsListProps {
  userId: string;
}

const statusBadgeMap: Record<string, string> = {
  'Pending_Review': 'badge-soft-warning',
  'Prioritized': 'badge-soft-info',
  'Funded': 'badge-soft-success',
  'Rejected': 'badge-soft-danger',
  'In_Progress': 'badge-soft-primary',
  'Completed': 'badge-soft-success',
};

export function PlannerProposalsList({ userId }: PlannerProposalsListProps) {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  // TODO: Fetch from FastAPI
  // useEffect(() => { fetch(`/api/projects?user_id=${userId}`).then(...) }, [userId]);

  const filtered = proposals.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.barangay?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search proposals..."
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
          No proposals yet — connect to FastAPI backend to load data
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
                <td style={{ fontWeight: 500 }}>₱{((p.estimated_cost || 0) / 1000000).toFixed(2)}M</td>
                <td><span className={statusBadgeMap[p.status] || 'badge-soft-secondary'}>{p.status?.replace(/_/g, ' ')}</span></td>
                <td>
                  <Link href={`/projects/${p.id}`} className="nz-action-btn nz-action-view">
                    <Eye size={14} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
