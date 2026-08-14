'use client';

import { useEffect, useState, useMemo, useCallback, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { DashboardLayout } from '@/components/dashboard-layout';
import { MapPin, DollarSign, User, Search, FolderOpen, CheckCircle2, Clock, Loader2, ChevronRight } from 'lucide-react';
import { useDebouncedValue } from '@/lib/hooks/use-debounce';

interface Project {
  id: string;
  title: string;
  description: string;
  barangay: string;
  project_category: string;
  estimated_cost: number;
  approved_budget_amount?: number;
  status: string;
  contractors?: { company_name: string } | null;
}

export default function PublicProjectsPage() {
  const ITEMS_PER_PAGE = 12;
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [userRole, setUserRole] = useState<string>();
  const [userEmail, setUserEmail] = useState<string>();
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  const debouncedSearchTerm = useDebouncedValue(searchTerm, 300);

  const statistics = useMemo(() => ({
    totalProjects: projects.length,
    inProgressCount: projects.filter(p => p.status === 'In_Progress').length,
    completedCount: projects.filter(p => p.status === 'Completed').length,
    totalBudget: projects.reduce((sum, p) => sum + (p.approved_budget_amount || p.estimated_cost || 0), 0),
  }), [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = !debouncedSearchTerm ||
        project.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        project.barangay.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || project.project_category === categoryFilter;
      const matchesStatus = statusFilter === 'all' || activeTab === 'all'
        ? (statusFilter === 'all' ? true : project.status === statusFilter)
        : project.status === activeTab;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [projects, debouncedSearchTerm, categoryFilter, statusFilter, activeTab]);

  const visibleProjects = useMemo(() => filteredProjects.slice(0, visibleCount), [filteredProjects, visibleCount]);
  const hasMore = visibleCount < filteredProjects.length;

  useEffect(() => { setVisibleCount(ITEMS_PER_PAGE); }, [debouncedSearchTerm, categoryFilter, statusFilter, activeTab]);

  const loadMore = useCallback(() => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount(prev => Math.min(prev + ITEMS_PER_PAGE, filteredProjects.length));
      setLoadingMore(false);
    }, 300);
  }, [loadingMore, hasMore, filteredProjects.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { if (entries[0].isIntersecting && hasMore && !loadingMore) loadMore(); },
      { rootMargin: '100px', threshold: 0.1 }
    );
    const currentRef = loadMoreRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => { if (currentRef) observer.unobserve(currentRef); };
  }, [hasMore, loadingMore, loadMore]);

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setUserEmail(user.email);
          const { data: profile } = await supabase.from('users').select('role').eq('id', user.id).single();
          setUserRole(profile?.role);
        }
        const { data, error } = await supabase
          .from('projects')
          .select(`id, title, description, barangay, project_category, estimated_cost, approved_budget_amount, status, contractors!contractor_id(company_name)`)
          .in('status', ['In_Progress', 'Completed', 'Open_For_Bidding'])
          .order('created_at', { ascending: false })
          .returns<Project[]>();
        if (error) throw error;
        setProjects(data || []);
      } catch (err) {
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const getStatusBadge = (status: string) => {
    const map: Record<string, string> = {
      'In_Progress': 'badge-soft-primary',
      'Completed': 'badge-soft-success',
      'Open_For_Bidding': 'badge-soft-warning',
    };
    return map[status] || 'badge-soft-secondary';
  };

  const categories = ['Flood_Control', 'Road_Infrastructure', 'Water_Supply', 'Health_Facility', 'Education_Facility', 'Community_Center', 'Market'];

  return (
    <DashboardLayout
      userRole={userRole}
      userEmail={userEmail}
      pageTitle="Projects"
      breadcrumb={[{ label: 'Home' }, { label: 'Projects' }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Total Projects', value: statistics.totalProjects, icon: FolderOpen, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'In Progress', value: statistics.inProgressCount, icon: Clock, color: '#4aa3ff', bg: 'rgba(74,163,255,0.15)' },
            { label: 'Completed', value: statistics.completedCount, icon: CheckCircle2, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
            { label: 'Total Budget', value: `₱${(statistics.totalBudget / 1000000).toFixed(1)}M`, icon: DollarSign, color: '#fcb92c', bg: 'rgba(252,185,44,0.15)', isText: true },
          ].map(stat => (
            <div key={stat.label} className="nz-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{stat.label}</p>
                  <h4 style={{ fontSize: stat.isText ? 20 : 22, fontWeight: 700, color: '#343a40', margin: 0 }}>
                    {stat.value}
                  </h4>
                </div>
                <div className="nz-icon-box" style={{ backgroundColor: stat.bg }}>
                  <stat.icon size={22} style={{ color: stat.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Projects Card */}
        <div className="nz-card">
          {/* Tabs */}
          <div style={{ padding: '0 20px', borderBottom: '1px solid #e8ecf4' }}>
            <div className="nz-nav-tabs" style={{ marginBottom: 0, borderBottom: 'none' }}>
              {[
                { key: 'all', label: 'All Projects' },
                { key: 'In_Progress', label: 'Active' },
                { key: 'Completed', label: 'Completed' },
                { key: 'Open_For_Bidding', label: 'Open for Bidding' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => { setActiveTab(tab.key); setStatusFilter(tab.key === 'all' ? 'all' : tab.key); }}
                  className={`nz-nav-tab ${activeTab === tab.key ? 'active' : ''}`}
                  style={{ background: 'none', border: 'none' }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filters Row */}
          <div
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '16px 20px', flexWrap: 'wrap', gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, color: '#74788d' }}>Show</span>
              <select style={{ border: '1px solid #e8ecf4', borderRadius: 4, padding: '4px 8px', fontSize: 13, color: '#505d69', backgroundColor: '#fff', outline: 'none' }}>
                <option>12</option>
                <option>24</option>
                <option>48</option>
              </select>
              <span style={{ fontSize: 13, color: '#74788d' }}>entries</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                style={{ border: '1px solid #e8ecf4', borderRadius: 4, padding: '6px 10px', fontSize: 13, color: '#505d69', backgroundColor: '#fff', outline: 'none' }}
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat.replace(/_/g, ' ')}</option>
                ))}
              </select>
              <div style={{ position: 'relative' }}>
                <Search size={13} style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: '#74788d' }} />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{
                    border: '1px solid #e8ecf4', borderRadius: 4,
                    padding: '6px 10px 6px 28px', fontSize: 13, color: '#505d69',
                    backgroundColor: '#fff', outline: 'none', width: 220,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Projects Table */}
          {loading ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 20px', gap: 8 }}>
              <Loader2 size={20} style={{ color: '#74788d', animation: 'spin 1s linear infinite' }} />
              <span style={{ fontSize: 13, color: '#74788d' }}>Loading projects...</span>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 20px' }}>
              <FolderOpen size={40} style={{ color: '#d4d8e2', margin: '0 auto 12px' }} />
              <p style={{ fontSize: 14, color: '#74788d', margin: 0 }}>No projects found matching your filters</p>
            </div>
          ) : (
            <>
              <div style={{ overflowX: 'auto' }}>
                <table className="nz-table" style={{ width: '100%' }}>
                  <thead>
                    <tr>
                      <th><input type="checkbox" /></th>
                      <th>Project</th>
                      <th>Barangay</th>
                      <th>Category</th>
                      <th>Budget</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleProjects.map(project => (
                      <tr key={project.id}>
                        <td style={{ width: 40 }}><input type="checkbox" /></td>
                        <td>
                          <div>
                            <p style={{ margin: 0, fontWeight: 500, color: '#343a40', fontSize: 13 }}>
                              {project.title}
                            </p>
                            {project.contractors && (
                              <p style={{ margin: 0, fontSize: 12, color: '#74788d' }}>
                                <User size={10} style={{ display: 'inline', marginRight: 3 }} />
                                {project.contractors.company_name}
                              </p>
                            )}
                          </div>
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: '#74788d' }}>
                            <MapPin size={13} />
                            {project.barangay}
                          </div>
                        </td>
                        <td style={{ fontSize: 13, color: '#74788d' }}>
                          {project.project_category?.replace(/_/g, ' ')}
                        </td>
                        <td style={{ fontWeight: 500, color: '#343a40', fontSize: 13 }}>
                          ₱{((project.approved_budget_amount || project.estimated_cost || 0) / 1000000).toFixed(2)}M
                        </td>
                        <td>
                          <span className={getStatusBadge(project.status)}>
                            {project.status?.replace(/_/g, ' ')}
                          </span>
                        </td>
                        <td>
                          <Link
                            href={`/projects/${project.id}`}
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 4,
                              fontSize: 12, color: '#5664d2', textDecoration: 'none',
                              padding: '4px 10px', borderRadius: 4,
                              border: '1px solid rgba(86,100,210,0.3)',
                              backgroundColor: 'rgba(86,100,210,0.05)',
                              transition: 'all 0.15s',
                            }}
                          >
                            View <ChevronRight size={12} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination info */}
              <div
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '12px 20px', borderTop: '1px solid #f1f5f7',
                }}
              >
                <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>
                  Showing {visibleProjects.length} of {filteredProjects.length} projects
                </p>
                <div ref={loadMoreRef}>
                  {loadingMore ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#74788d' }}>
                      <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />
                      Loading more...
                    </div>
                  ) : hasMore ? (
                    <button
                      onClick={loadMore}
                      style={{
                        fontSize: 13, color: '#5664d2', background: 'none',
                        border: '1px solid #e8ecf4', borderRadius: 4,
                        padding: '4px 12px', cursor: 'pointer',
                      }}
                    >
                      Load more
                    </button>
                  ) : null}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
