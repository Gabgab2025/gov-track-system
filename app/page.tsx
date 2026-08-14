import Link from 'next/link';
import { MapPin, FileText, DollarSign, Zap, Users, ArrowRight, TrendingUp, Shield } from 'lucide-react';

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f7', fontFamily: "'Nunito', sans-serif" }}>
      {/* Header */}
      <header
        style={{
          backgroundColor: '#252b3b',
          position: 'sticky', top: 0, zIndex: 50,
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 36, height: 36, borderRadius: 6,
                backgroundColor: '#5664d2',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <span style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}>BT</span>
            </div>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>BuildTrack-LGU</span>
          </div>
          <nav style={{ display: 'flex', gap: 8 }}>
            <Link
              href="/auth/login"
              style={{
                color: 'rgba(255,255,255,0.8)', textDecoration: 'none',
                padding: '8px 16px', borderRadius: 4, fontSize: 13, fontWeight: 500,
                transition: 'color 0.15s',
              }}
            >
              Login
            </Link>
            <Link
              href="/auth/sign-up"
              style={{
                backgroundColor: '#5664d2', color: '#fff',
                padding: '8px 16px', borderRadius: 4, fontSize: 13, fontWeight: 500,
                textDecoration: 'none', transition: 'opacity 0.15s',
              }}
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>
      {/* Hero Section */}
      <section style={{ backgroundColor: '#252b3b', padding: '80px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              backgroundColor: 'rgba(86,100,210,0.2)', color: '#a0a8e0',
              padding: '6px 16px', borderRadius: 20, fontSize: 13, marginBottom: 24,
            }}
          >
            <Shield size={14} />
            Trusted by Local Government Units
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 800, color: '#fff', margin: '0 0 16px', lineHeight: 1.2 }}>
            Transform Your LGU Projects
          </h1>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', margin: '0 0 32px', lineHeight: 1.6 }}>
            End-to-end digital platform for managing local government projects with complete transparency, accountability, and efficiency.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/projects"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                backgroundColor: '#5664d2', color: '#fff',
                padding: '12px 24px', borderRadius: 4, fontSize: 14, fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Explore Public Projects <ArrowRight size={16} />
            </Link>
            <Link
              href="/auth/login"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                backgroundColor: 'transparent', color: '#fff',
                padding: '12px 24px', borderRadius: 4, fontSize: 14, fontWeight: 600,
                textDecoration: 'none', border: '1px solid rgba(255,255,255,0.3)',
              }}
            >
              Access Dashboard
            </Link>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginTop: 48, maxWidth: 480, margin: '48px auto 0' }}>
            {[
              { value: '9', label: 'User Roles' },
              { value: '100%', label: 'Transparent' },
              { value: '24/7', label: 'Access' },
            ]?.map(stat => (
              <div key={stat?.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#5664d2' }}>{stat?.value}</div>
                <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{stat?.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: '#343a40', margin: '0 0 12px' }}>Everything You Need to Succeed</h2>
            <p style={{ fontSize: 16, color: '#74788d', margin: 0 }}>Comprehensive tools designed for Philippine local government project management</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {[
              { icon: FileText, title: 'Project Planning', desc: 'Submit proposals, feasibility studies, and documents for review and prioritization in the Annual Investment Program (AIP).', color: '#5664d2', bg: 'rgba(86,100,210,0.1)' },
              { icon: DollarSign, title: 'Budget Management', desc: 'Track approved budgets, disbursements, and fund sources with complete visibility across all projects.', color: '#1cbb8c', bg: 'rgba(28,187,140,0.1)' },
              { icon: Zap, title: 'Procurement Automation', desc: 'Publish bids, manage submissions, and award contracts with full audit trails and public transparency.', color: '#4aa3ff', bg: 'rgba(74,163,255,0.1)' },
              { icon: TrendingUp, title: 'Real-Time Monitoring', desc: 'Track project progress with milestone management, contractor reports, and approval workflows.', color: '#fcb92c', bg: 'rgba(252,185,44,0.1)' },
              { icon: MapPin, title: 'Public Transparency', desc: 'Citizens can view all projects, track status, budget, and contractor information in real time.', color: '#ff3d60', bg: 'rgba(255,61,96,0.1)' },
              { icon: Users, title: 'Role-Based Access', desc: '9 distinct roles with tailored permissions for administrators, planners, councils, contractors, and the public.', color: '#5664d2', bg: 'rgba(86,100,210,0.1)' },
            ]?.map(feature => (
              <div
                key={feature?.title}
                className="nz-card"
                style={{ padding: 24 }}
              >
                <div
                  style={{
                    width: 48, height: 48, borderRadius: 8,
                    backgroundColor: feature?.bg,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 16,
                  }}
                >
                  <feature.icon size={24} style={{ color: feature?.color }} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: '0 0 8px' }}>{feature?.title}</h3>
                <p style={{ fontSize: 13, color: '#74788d', margin: 0, lineHeight: 1.6 }}>{feature?.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Workflow Section */}
      <section style={{ padding: '60px 24px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: '#343a40', margin: '0 0 12px' }}>Simple Workflow</h2>
            <p style={{ fontSize: 16, color: '#74788d', margin: 0 }}>From proposal to completion in 6 transparent steps</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { num: 1, title: 'Proposal Submission', desc: 'Planners submit project proposals with feasibility studies and initial documentation.', color: '#5664d2' },
              { num: 2, title: 'LDC Review & Prioritization', desc: 'Development Council reviews and prioritizes projects for inclusion in the Annual Investment Program (AIP).', color: '#4aa3ff' },
              { num: 3, title: 'Budget Allocation', desc: 'Budget Officer allocates approved budgets and assigns fund source codes to funded projects.', color: '#1cbb8c' },
              { num: 4, title: 'Public Bidding', desc: 'BAC Secretariat publishes bid invitations and manages the procurement process.', color: '#fcb92c' },
              { num: 5, title: 'Contract Award', desc: 'Winning contractor is selected and project implementation begins.', color: '#ff3d60' },
              { num: 6, title: 'Project Monitoring', desc: 'Technical Inspector monitors progress, approves milestones, and ensures quality.', color: '#5664d2' },
            ]?.map((step, index) => (
              <div
                key={step?.num}
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: 20,
                  padding: '20px 0',
                  borderBottom: index < 5 ? '1px solid #f1f5f7' : 'none',
                }}
              >
                <div
                  style={{
                    width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                    backgroundColor: step?.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontWeight: 700, fontSize: 16,
                  }}
                >
                  {step?.num}
                </div>
                <div>
                  <h4 style={{ fontSize: 15, fontWeight: 600, color: '#343a40', margin: '0 0 4px' }}>{step?.title}</h4>
                  <p style={{ fontSize: 13, color: '#74788d', margin: 0 }}>{step?.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section style={{ backgroundColor: '#5664d2', padding: '60px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: '#fff', margin: '0 0 12px' }}>Ready to Get Started?</h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.8)', margin: '0 0 32px' }}>Join the platform transforming LGU project management in the Philippines.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/auth/sign-up"
              style={{
                backgroundColor: '#fff', color: '#5664d2',
                padding: '12px 28px', borderRadius: 4, fontSize: 14, fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Create Account
            </Link>
            <Link
              href="/projects"
              style={{
                backgroundColor: 'transparent', color: '#fff',
                padding: '12px 28px', borderRadius: 4, fontSize: 14, fontWeight: 600,
                textDecoration: 'none', border: '1px solid rgba(255,255,255,0.5)',
              }}
            >
              View Projects
            </Link>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer
        style={{
          backgroundColor: '#252b3b',
          padding: '24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 12,
        }}
      >
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>2024 © BuildTrack-LGU. Philippine Local Government Unit</span>
        <div style={{ display: 'flex', gap: 16 }}>
          <Link href="/auth/login" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Login</Link>
          <Link href="/projects" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}>Projects</Link>
        </div>
      </footer>
    </div>
  );
}

