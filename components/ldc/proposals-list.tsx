'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { Eye, Loader2 } from 'lucide-react';

interface Proposal {
  id: string;
  title: string;
  barangay: string;
  estimated_cost: number;
  status: string;
  created_at: string;
}

const getStatusBadge = (status: string) => {
  const map: Record<string, string> = {
    'Pending_Review': 'badge-soft-warning',
    'Prioritized': 'badge-soft-success',
    'Rejected': 'badge-soft-danger',
    'Funded': 'badge-soft-primary',
  };
  return map[status] || 'badge-soft-secondary';
};

export function LDCProposalsList({ status }: { status: string }) {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const supabase = createClient();

  useEffect(() => {
    async function fetchProposals() {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('id, title, barangay, estimated_cost, status, created_at')
          .eq('status', status)
          .order('created_at', { ascending: false });
        if (error) throw error;
        setProposals(data || []);
      } catch (err) {
        console.error('Error fetching proposals:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProposals();
  }, [status]);

  const filtered = proposals.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.barangay?.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch { return dateStr; }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', gap: 8 }}>
        <Loader2 size={18} style={{ color: '#74788d', animation: 'spin 1s linear infinite' }} />
        <span style={{ fontSize: 13, color: '#74788d' }}>Loading proposals...</span>
      </div>
    );
  }

  if (proposals.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '32px', color: '#74788d', fontSize: 13 }}>
        No proposals to review
      </div>
    );
  }

  return (
    <div>
      {/* Search */}
      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Search proposals..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            border: '1px solid #e8ecf4', borderRadius: 4,
            padding: '6px 12px', fontSize: 13, color: '#505d69',
            backgroundColor: '#fff', outline: 'none', width: 240,
          }}
        />
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="nz-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Barangay</th>
              <th>Estimated Cost</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(proposal => (
              <tr key={proposal.id}>
                <td>
                  <p style={{ margin: 0, fontWeight: 500, color: '#343a40', fontSize: 13 }}>{proposal.title}</p>
                </td>
                <td style={{ color: '#74788d', fontSize: 13 }}>{proposal.barangay}</td>
                <td style={{ fontWeight: 500, color: '#343a40', fontSize: 13 }}>
                  ₱{(proposal.estimated_cost || 0).toLocaleString('en-PH')}
                </td>
                <td>
                  <span className={getStatusBadge(proposal.status)}>
                    {proposal.status?.replace(/_/g, ' ')}
                  </span>
                </td>
                <td style={{ color: '#74788d', fontSize: 13 }}>{formatDate(proposal.created_at)}</td>
                <td>
                  <Link
                    href={`/dashboard/ldc/review-proposal/${proposal.id}`}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      fontSize: 12, color: '#5664d2', textDecoration: 'none',
                      padding: '4px 10px', borderRadius: 4,
                      border: '1px solid rgba(86,100,210,0.3)',
                      backgroundColor: 'rgba(86,100,210,0.05)',
                    }}
                  >
                    <Eye size={12} /> Review
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '24px', color: '#74788d', fontSize: 13 }}>
          No proposals match your search
        </div>
      )}
    </div>
  );
}
