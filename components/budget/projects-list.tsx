'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { DollarSign, Loader2 } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  barangay: string;
  estimated_cost: number;
  approved_budget_amount?: number;
  amount_disbursed?: number;
  status: string;
  created_at: string;
}

export function BudgetProjectsList({ status, showBudgetInfo }: { status: string; showBudgetInfo?: boolean }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const supabase = createClient();

  useEffect(() => {
    async function fetchProjects() {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('id, title, barangay, estimated_cost, approved_budget_amount, amount_disbursed, status, created_at')
          .eq('status', status)
          .order('created_at', { ascending: false });
        if (error) throw error;
        setProjects(data || []);
      } catch (err) {
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, [status]);

  const filtered = projects.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase()) ||
    p.barangay?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', gap: 8 }}>
        <Loader2 size={18} style={{ color: '#74788d', animation: 'spin 1s linear infinite' }} />
        <span style={{ fontSize: 13, color: '#74788d' }}>Loading projects...</span>
      </div>
    );
  }

  if (projects.length === 0) {
    return <div style={{ textAlign: 'center', padding: '32px', color: '#74788d', fontSize: 13 }}>No projects found</div>;
  }

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Search projects..."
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
              {showBudgetInfo && <th>Approved Budget</th>}
              {showBudgetInfo && <th>Disbursed</th>}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(project => (
              <tr key={project.id}>
                <td>
                  <p style={{ margin: 0, fontWeight: 500, color: '#343a40', fontSize: 13 }}>{project.title}</p>
                </td>
                <td style={{ color: '#74788d', fontSize: 13 }}>{project.barangay}</td>
                <td style={{ fontWeight: 500, color: '#343a40', fontSize: 13 }}>
                  ₱{(project.estimated_cost || 0).toLocaleString('en-PH')}
                </td>
                {showBudgetInfo && (
                  <td style={{ fontWeight: 500, color: '#1cbb8c', fontSize: 13 }}>
                    ₱{(project.approved_budget_amount || 0).toLocaleString('en-PH')}
                  </td>
                )}
                {showBudgetInfo && (
                  <td style={{ fontWeight: 500, color: '#4aa3ff', fontSize: 13 }}>
                    ₱{(project.amount_disbursed || 0).toLocaleString('en-PH')}
                  </td>
                )}
                <td>
                  <Link
                    href={`/dashboard/budget/allocate/${project.id}`}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      fontSize: 12, color: '#5664d2', textDecoration: 'none',
                      padding: '4px 10px', borderRadius: 4,
                      border: '1px solid rgba(86,100,210,0.3)',
                      backgroundColor: 'rgba(86,100,210,0.05)',
                    }}
                  >
                    <DollarSign size={12} />
                    {showBudgetInfo ? 'Update' : 'Allocate'}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '24px', color: '#74788d', fontSize: 13 }}>No projects match your search</div>
      )}
    </div>
  );
}
