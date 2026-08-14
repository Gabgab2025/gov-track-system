'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { DashboardLayout } from '@/components/dashboard-layout';
import Link from 'next/link';
import { MapPin, DollarSign, Building2, TrendingUp, CheckCircle2, Clock, ArrowLeft } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  barangay: string;
  project_category: string;
  problem_description: string;
  proposed_solution: string;
  estimated_cost: number;
  approved_budget_amount?: number;
  amount_disbursed?: number;
  status: string;
  start_date?: string;
  end_date?: string;
  created_at: string;
  contractors?: { company_name: string; contact_person: string; phone: string; };
}

interface Update {
  id: string;
  percentage_complete: number;
  report_text: string;
  submitted_at: string;
  is_approved: boolean;
  users: { first_name: string; last_name: string; };
}

const getStatusBadge = (status: string) => {
  const map: Record<string, string> = {
    'In_Progress': 'badge-soft-primary',
    'Completed': 'badge-soft-success',
    'Open_For_Bidding': 'badge-soft-warning',
  };
  return map[status] || 'badge-soft-secondary';
};

export default function ProjectDetailPage() {
  const params = useParams();
  const projectId = params.id as string;
  const [project, setProject] = useState<Project | null>(null);
  const [updates, setUpdates] = useState<Update[]>([]);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchProjectDetails() {
      try {
        const { data: projectData } = await supabase
          .from('projects')
          .select('*, contractors(company_name, contact_person, phone)')
          .eq('id', projectId)
          .single();
        setProject(projectData);

        const { data: updatesData } = await supabase
          .from('project_updates')
          .select('id, percentage_complete, report_text, submitted_at, is_approved, users!inner(first_name, last_name)')
          .eq('project_id', projectId)
          .eq('is_approved', true)
          .order('submitted_at', { ascending: false });

        const transformedUpdates = updatesData?.map((update: any) => ({
          ...update,
          users: Array.isArray(update.users) ? update.users[0] : update.users
        })) || [];
        setUpdates(transformedUpdates);

        const { data: milestonesData } = await supabase
          .from('milestones')
          .select('*')
          .eq('project_id', projectId)
          .order('order_sequence', { ascending: true });
        setMilestones(milestonesData || []);
      } catch (err) {
        console.error('Error fetching project details:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchProjectDetails();
  }, [projectId]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f7' }}>
        <p style={{ color: '#74788d', fontSize: 14 }}>Loading project...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <DashboardLayout pageTitle="Project Not Found">
        <div style={{ textAlign: 'center', padding: '48px' }}>
          <p style={{ color: '#74788d', fontSize: 14 }}>Project not found</p>
          <Link href="/projects" style={{ color: '#5664d2', textDecoration: 'none', fontSize: 13 }}>Back to Projects</Link>
        </div>
      </DashboardLayout>
    );
  }

  const disbursementPercentage = project.approved_budget_amount
    ? (project.amount_disbursed || 0) / project.approved_budget_amount * 100
    : 0;

  const latestUpdate = updates[0];

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return 'To Be Announced';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch { return dateStr; }
  };

  return (
    <DashboardLayout
      pageTitle={project.title}
      breadcrumb={[{ label: 'Projects', href: '/projects' }, { label: project.title }]}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

        {/* Back + Header */}
        <div>
          <Link
            href="/projects"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 13, color: '#74788d', textDecoration: 'none', marginBottom: 16,
            }}
          >
            <ArrowLeft size={14} /> Back to Projects
          </Link>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h4 style={{ fontSize: 18, fontWeight: 700, color: '#343a40', margin: 0 }}>{project.title}</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, color: '#74788d', fontSize: 13 }}>
                <MapPin size={13} />
                {project.barangay} &bull; {project.project_category?.replace(/_/g, ' ')}
              </div>
            </div>
            <span className={getStatusBadge(project.status)}>
              {project.status?.replace(/_/g, ' ')}
            </span>
          </div>
        </div>

        {/* Metric Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {[
            { label: 'Approved Budget', value: `₱${((project.approved_budget_amount || project.estimated_cost) / 1000000).toFixed(2)}M`, icon: DollarSign, color: '#5664d2', bg: 'rgba(86,100,210,0.15)' },
            { label: 'Disbursed Amount', value: `₱${((project.amount_disbursed || 0) / 1000000).toFixed(2)}M`, icon: TrendingUp, color: '#1cbb8c', bg: 'rgba(28,187,140,0.15)' },
            { label: 'Project Progress', value: `${latestUpdate?.percentage_complete || 0}%`, icon: CheckCircle2, color: '#4aa3ff', bg: 'rgba(74,163,255,0.15)' },
          ].map(stat => (
            <div key={stat.label} className="nz-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: 13, color: '#74788d', margin: 0, marginBottom: 8 }}>{stat.label}</p>
                  <h4 style={{ fontSize: 20, fontWeight: 700, color: '#343a40', margin: 0 }}>{stat.value}</h4>
                </div>
                <div className="nz-icon-box" style={{ backgroundColor: stat.bg }}>
                  <stat.icon size={22} style={{ color: stat.color }} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contractor + Timeline */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Building2 size={16} style={{ color: '#5664d2' }} />
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Contractor Information</h5>
            </div>
            <div style={{ padding: '16px 20px' }}>
              {project.contractors ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { label: 'Company', value: project.contractors.company_name },
                    { label: 'Contact Person', value: project.contractors.contact_person },
                    { label: 'Phone', value: project.contractors.phone },
                  ].map(info => (
                    <div key={info.label}>
                      <p style={{ fontSize: 12, color: '#74788d', margin: 0 }}>{info.label}</p>
                      <p style={{ fontSize: 13, fontWeight: 500, color: '#343a40', margin: '2px 0 0' }}>{info.value}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>No contractor assigned yet</p>
              )}
            </div>
          </div>

          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={16} style={{ color: '#5664d2' }} />
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Project Timeline</h5>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <p style={{ fontSize: 12, color: '#74788d', margin: 0 }}>Start Date</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: '#343a40', margin: '2px 0 0' }}>{formatDate(project.start_date)}</p>
                </div>
                <div>
                  <p style={{ fontSize: 12, color: '#74788d', margin: 0 }}>Expected Completion</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: '#343a40', margin: '2px 0 0' }}>{formatDate(project.end_date)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Description */}
        <div className="nz-card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Project Description</h5>
          </div>
          <div style={{ padding: '20px' }}>
            {project.problem_description && (
              <div style={{ marginBottom: 16 }}>
                <h6 style={{ fontSize: 13, fontWeight: 600, color: '#343a40', margin: '0 0 6px' }}>Problem</h6>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, lineHeight: 1.6 }}>{project.problem_description}</p>
              </div>
            )}
            {project.proposed_solution && (
              <div style={{ marginBottom: 16 }}>
                <h6 style={{ fontSize: 13, fontWeight: 600, color: '#343a40', margin: '0 0 6px' }}>Proposed Solution</h6>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, lineHeight: 1.6 }}>{project.proposed_solution}</p>
              </div>
            )}
            {project.description && (
              <div>
                <h6 style={{ fontSize: 13, fontWeight: 600, color: '#343a40', margin: '0 0 6px' }}>Details</h6>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, lineHeight: 1.6 }}>{project.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Budget Disbursement */}
        {project.approved_budget_amount && (
          <div className="nz-card" style={{ padding: 20 }}>
            <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: '0 0 16px' }}>Budget Disbursement</h5>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: '#74788d' }}>Disbursement Progress</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#343a40' }}>{disbursementPercentage.toFixed(1)}%</span>
            </div>
            <div style={{ height: 8, backgroundColor: '#f1f5f7', borderRadius: 4, overflow: 'hidden', marginBottom: 16 }}>
              <div style={{ height: '100%', width: `${Math.min(disbursementPercentage, 100)}%`, backgroundColor: '#5664d2', borderRadius: 4 }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ backgroundColor: '#f8f9fa', padding: 16, borderRadius: 4 }}>
                <p style={{ fontSize: 12, color: '#74788d', margin: 0 }}>Total Budget</p>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#343a40', margin: '4px 0 0' }}>
                  ₱{(project.approved_budget_amount / 1000000).toFixed(2)}M
                </p>
              </div>
              <div style={{ backgroundColor: '#f8f9fa', padding: 16, borderRadius: 4 }}>
                <p style={{ fontSize: 12, color: '#74788d', margin: 0 }}>Amount Disbursed</p>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#1cbb8c', margin: '4px 0 0' }}>
                  ₱{((project.amount_disbursed || 0) / 1000000).toFixed(2)}M
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Milestones */}
        {milestones.length > 0 && (
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Project Milestones</h5>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.id}
                    style={{
                      border: '1px solid #e8ecf4', borderRadius: 4,
                      padding: 16, transition: 'background 0.15s',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div
                          style={{
                            width: 24, height: 24, borderRadius: '50%',
                            backgroundColor: 'rgba(86,100,210,0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: 11, fontWeight: 700, color: '#5664d2', flexShrink: 0,
                          }}
                        >
                          {index + 1}
                        </div>
                        <h6 style={{ fontSize: 13, fontWeight: 600, color: '#343a40', margin: 0 }}>{milestone.title}</h6>
                      </div>
                      <span className={milestone.percentage_complete === 100 ? 'badge-soft-success' : 'badge-soft-primary'}>
                        {milestone.percentage_complete}%
                      </span>
                    </div>
                    {milestone.description && (
                      <p style={{ fontSize: 12, color: '#74788d', margin: '0 0 8px 32px' }}>{milestone.description}</p>
                    )}
                    <div style={{ marginLeft: 32 }}>
                      <div style={{ height: 4, backgroundColor: '#f1f5f7', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${milestone.percentage_complete}%`, backgroundColor: '#5664d2', borderRadius: 2 }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Latest Update */}
        {latestUpdate && (
          <div className="nz-card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f7' }}>
              <h5 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: 0 }}>Latest Project Update</h5>
              <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>
                Submitted by {latestUpdate.users.first_name} {latestUpdate.users.last_name} on {formatDate(latestUpdate.submitted_at)}
              </p>
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: '#74788d' }}>Overall Progress</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#5664d2' }}>{latestUpdate.percentage_complete}%</span>
                </div>
                <div style={{ height: 6, backgroundColor: '#f1f5f7', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${latestUpdate.percentage_complete}%`, backgroundColor: '#5664d2', borderRadius: 3 }} />
                </div>
              </div>
              <div style={{ backgroundColor: '#f8f9fa', padding: 16, borderRadius: 4 }}>
                <h6 style={{ fontSize: 13, fontWeight: 600, color: '#343a40', margin: '0 0 8px' }}>Progress Report</h6>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>{latestUpdate.report_text}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
