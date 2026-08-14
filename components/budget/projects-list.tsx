'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DollarSign, Loader2 } from 'lucide-react';

// TODO: Replace with FastAPI endpoint call
// Example: GET /api/projects?status={status}

interface Project {
  id: string;
  title: string;
  barangay: string;
  estimated_cost: number;
  approved_budget_amount: number;
  amount_disbursed: number;
  status: string;
  created_at: string;
}

interface BudgetProjectsListProps {
  status?: string;
  showBudgetInfo?: boolean;
}

export function BudgetProjectsList({ status, showBudgetInfo }: BudgetProjectsListProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  // TODO: Fetch from FastAPI
  // useEffect(() => { fetch(`/api/projects?status=${status}`).then(...) }, [status]);

  const filtered = projects.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.barangay?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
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
            <tr>
              <th>Project</th>
              <th>Barangay</th>
              <th>Estimated Cost</th>
              {showBudgetInfo && <th>Allocated</th>}
              {showBudgetInfo && <th>Disbursed</th>}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 500, color: '#343a40' }}>{p.title}</td>
                <td style={{ color: '#74788d' }}>{p.barangay}</td>
                <td style={{ fontWeight: 500 }}>₱{((p.estimated_cost || 0) / 1000000).toFixed(2)}M</td>
                {showBudgetInfo && <td>₱{((p.approved_budget_amount || 0) / 1000000).toFixed(2)}M</td>}
                {showBudgetInfo && <td>₱{((p.amount_disbursed || 0) / 1000000).toFixed(2)}M</td>}
                <td>
                  <Link href={`/dashboard/budget/allocate/${p.id}`} className="nz-action-btn nz-action-edit">
                    <DollarSign size={14} />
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
