'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Eye, Loader2 } from 'lucide-react';

// TODO: Replace with FastAPI endpoint call
// Example: GET /api/projects?status=In_Progress

interface Project {
  id: string;
  title: string;
  barangay: string;
  contractor_id: string | null;
  status: string;
  created_at: string;
}

export function InProgressProjectsList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  // TODO: Fetch from FastAPI
  // useEffect(() => { fetch('/api/projects?status=In_Progress').then(...) }, []);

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
          No in-progress projects — connect to FastAPI backend to load data
        </div>
      ) : (
        <table className="nz-table" style={{ width: '100%' }}>
          <thead>
            <tr><th>Title</th><th>Barangay</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 500, color: '#343a40' }}>{p.title}</td>
                <td style={{ color: '#74788d' }}>{p.barangay}</td>
                <td><span className="badge-soft-primary">{p.status?.replace(/_/g, ' ')}</span></td>
                <td>
                  <Link href={`/dashboard/inspector/project/${p.id}`} className="nz-action-btn nz-action-view">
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
