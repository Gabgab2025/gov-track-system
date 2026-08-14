"use client";
import { useState } from 'react';
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2, ChevronUp, ChevronDown, Search } from "lucide-react";

type User = {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  organization?: string;
  created_at: string;
};

const roleVariantMap: Record<string, 'default' | 'destructive' | 'success' | 'warning' | 'info' | 'secondary'> = {
  'System_Administrator': 'destructive',
  'Planner': 'default',
  'Development_Council': 'info',
  'Budget_Officer': 'success',
  'BAC_Secretariat': 'warning',
  'Technical_Inspector': 'info',
  'Contractor': 'warning',
  'Public_User': 'secondary',
};

interface UsersDataTableProps {
  data: User[];
}

export function UsersDataTable({ data }: UsersDataTableProps) {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState<keyof User>('created_at');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const handleSort = (field: keyof User) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setPage(1);
  };

  const filtered = data.filter(u => {
    const q = search.toLowerCase();
    return (
      u.first_name?.toLowerCase().includes(q) ||
      u.last_name?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.role?.toLowerCase().includes(q)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortField] ?? '';
    const bv = b[sortField] ?? '';
    const cmp = String(av).localeCompare(String(bv));
    return sortDir === 'asc' ? cmp : -cmp;
  });

  const totalPages = Math.ceil(sorted.length / perPage);
  const paginated = sorted.slice((page - 1) * perPage, page * perPage);

  const SortIcon = ({ field }: { field: keyof User }) => (
    <span style={{ display: 'inline-flex', flexDirection: 'column', marginLeft: 4, verticalAlign: 'middle' }}>
      <ChevronUp size={10} style={{ color: sortField === field && sortDir === 'asc' ? '#5664d2' : '#c0c4cc', marginBottom: -2 }} />
      <ChevronDown size={10} style={{ color: sortField === field && sortDir === 'desc' ? '#5664d2' : '#c0c4cc' }} />
    </span>
  );

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <div>
      {/* Table Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, color: '#74788d' }}>Show</span>
          <select
            style={{
              border: '1px solid #e8ecf4', borderRadius: 4,
              padding: '4px 8px', fontSize: 13, color: '#505d69',
              backgroundColor: '#fff', outline: 'none',
            }}
          >
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <span style={{ fontSize: 13, color: '#74788d' }}>entries</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, color: '#74788d' }}>Search:</span>
          <div style={{ position: 'relative' }}>
            <Search size={13} style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: '#74788d' }} />
            <input
              type="text"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search users..."
              style={{
                border: '1px solid #e8ecf4', borderRadius: 4,
                padding: '6px 10px 6px 28px', fontSize: 13, color: '#505d69',
                backgroundColor: '#fff', outline: 'none', width: 200,
              }}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table className="nz-table" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th>
                <input type="checkbox" style={{ cursor: 'pointer' }} />
              </th>
              {[
                { label: 'Name', field: 'first_name' as keyof User },
                { label: 'Email', field: 'email' as keyof User },
                { label: 'Role', field: 'role' as keyof User },
                { label: 'Organization', field: 'organization' as keyof User },
                { label: 'Joined', field: 'created_at' as keyof User },
              ].map(col => (
                <th
                  key={col.field}
                  onClick={() => handleSort(col.field)}
                  style={{ cursor: 'pointer', userSelect: 'none' }}
                >
                  {col.label}
                  <SortIcon field={col.field} />
                </th>
              ))}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginated.length > 0 ? (
              paginated.map(u => (
                <tr key={u.id}>
                  <td style={{ width: 40 }}>
                    <input type="checkbox" style={{ cursor: 'pointer' }} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div
                        style={{
                          width: 32, height: 32, borderRadius: '50%',
                          backgroundColor: 'rgba(86,100,210,0.15)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 12, fontWeight: 600, color: '#5664d2', flexShrink: 0,
                        }}
                      >
                        {(u.first_name?.[0] || '?').toUpperCase()}
                      </div>
                      <div>
                        <p style={{ margin: 0, fontWeight: 500, color: '#343a40', fontSize: 13 }}>
                          {u.first_name} {u.last_name}
                        </p>
                        {u.organization && (
                          <p style={{ margin: 0, fontSize: 12, color: '#74788d' }}>{u.organization}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td style={{ color: '#74788d', fontSize: 13 }}>{u.email}</td>
                  <td>
                    <Badge variant={roleVariantMap[u.role] || 'secondary'}>
                      {u.role?.replace(/_/g, ' ')}
                    </Badge>
                  </td>
                  <td style={{ color: '#74788d', fontSize: 13 }}>{u.organization || '—'}</td>
                  <td style={{ color: '#74788d', fontSize: 13 }}>{formatDate(u.created_at)}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <button className="nz-action-btn nz-action-edit" title="Edit">
                        <Pencil size={14} />
                      </button>
                      <button className="nz-action-btn nz-action-delete" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '32px 16px', color: '#74788d' }}>
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
        <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>
          Showing {Math.min((page - 1) * perPage + 1, sorted.length)} to {Math.min(page * perPage, sorted.length)} of {sorted.length} entries
        </p>
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{
              padding: '4px 10px', fontSize: 13, borderRadius: 4,
              border: '1px solid #e8ecf4', backgroundColor: page === 1 ? '#f8f9fa' : '#fff',
              color: page === 1 ? '#74788d' : '#505d69', cursor: page === 1 ? 'not-allowed' : 'pointer',
            }}
          >
            Previous
          </button>
          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              style={{
                padding: '4px 10px', fontSize: 13, borderRadius: 4,
                border: '1px solid #e8ecf4',
                backgroundColor: page === p ? '#5664d2' : '#fff',
                color: page === p ? '#fff' : '#505d69',
                cursor: 'pointer',
              }}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages || totalPages === 0}
            style={{
              padding: '4px 10px', fontSize: 13, borderRadius: 4,
              border: '1px solid #e8ecf4',
              backgroundColor: page === totalPages || totalPages === 0 ? '#f8f9fa' : '#fff',
              color: page === totalPages || totalPages === 0 ? '#74788d' : '#505d69',
              cursor: page === totalPages || totalPages === 0 ? 'not-allowed' : 'pointer',
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
