'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { FileText, Gavel, Loader2 } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  barangay: string;
  approved_budget_amount: number;
  status: string;
  created_at: string;
}

const getStatusBadge = (status: string) => {
  const map: Record<string, string> = {
    'Funded': 'badge-soft-success',
    'Open_For_Bidding': 'badge-soft-warning',
    'In_Progress': 'badge-soft-primary',
  };
  return map[status] || 'badge-soft-secondary';
};

export function BACProjectsList({ status, stage }: { status?: string; stage?: string }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('funded');
  const supabase = createClient();

  useEffect(() => {
    async function fetchProjects() {
      try {
        const statusFilter = status || (activeTab === 'funded' ? 'Funded' : 'Open_For_Bidding');
        const { data, error } = await supabase
          .from('projects')
          .select('id, title, barangay, approved_budget_amount, status, created_at')
          .in('status', ['Funded', 'Open_For_Bidding', 'In_Progress'])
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
  }, [status, activeTab]);

  const filtered = projects.filter(p =>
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
        <span style={{ fontSize: 13, color: '#74788d' }}>Loading projects...</span>
      </div>
    );
  }

  return (
    <div>
      {/* Tabs */}
      <div style={{ borderBottom: '1px solid #e8ecf4', marginBottom: 16 }}>
        <div className="nz-nav-tabs" style={{ marginBottom: 0, borderBottom: 'none' }}>
          {[
            { key: 'funded', label: 'Ready for Bidding' },
            { key: 'bidding', label: 'Open for Bidding' },
            { key: 'all', label: 'All Projects' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`nz-nav-tab ${activeTab === tab.key ? 'active' : ''}`}
              style={{ background: 'none', border: 'none' }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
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
              <th>Budget</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered
              .filter(p => {
                if (activeTab === 'funded') return p.status === 'Funded';
                if (activeTab === 'bidding') return p.status === 'Open_For_Bidding';
                return true;
              })
              .map(project => (
                <tr key={project.id}>
                  <td>
                    <p style={{ margin: 0, fontWeight: 500, color: '#343a40', fontSize: 13 }}>{project.title}</p>
                  </td>
                  <td style={{ color: '#74788d', fontSize: 13 }}>{project.barangay}</td>
                  <td style={{ fontWeight: 500, color: '#343a40', fontSize: 13 }}>
                    ₱{(project.approved_budget_amount || 0).toLocaleString('en-PH')}
                  </td>
                  <td>
                    <span className={getStatusBadge(project.status)}>
                      {project.status?.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td style={{ color: '#74788d', fontSize: 13 }}>{formatDate(project.created_at)}</td>
                  <td>
                    {project.status === 'Funded' ? (
                      <Link
                        href={`/dashboard/bac/create-invitation/${project.id}`}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 4,
                          fontSize: 12, color: '#5664d2', textDecoration: 'none',
                          padding: '4px 10px', borderRadius: 4,
                          border: '1px solid rgba(86,100,210,0.3)',
                          backgroundColor: 'rgba(86,100,210,0.05)',
                        }}
                      >
                        <FileText size={12} /> Create Invitation
                      </Link>
                    ) : (
                      <Link
                        href={`/dashboard/bac/manage-bids/${project.id}`}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 4,
                          fontSize: 12, color: '#fcb92c', textDecoration: 'none',
                          padding: '4px 10px', borderRadius: 4,
                          border: '1px solid rgba(252,185,44,0.3)',
                          backgroundColor: 'rgba(252,185,44,0.05)',
                        }}
                      >
                        <Gavel size={12} /> Manage Bids
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '24px', color: '#74788d', fontSize: 13 }}>No projects found</div>
      )}
    </div>
  );
}
