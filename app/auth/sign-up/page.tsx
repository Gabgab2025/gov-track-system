'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { AlertCircle } from 'lucide-react';

export default function SignUpPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [role, setRole] = useState('Planner');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ||
        (typeof window !== 'undefined' ? window.location.origin : '');
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email, password,
        options: {
          emailRedirectTo: `${siteUrl}/auth/login`,
          data: { first_name: firstName, last_name: lastName, role },
        },
      });
      if (authError) { setError(authError.message); return; }
      if (authData.user) router.push('/auth/sign-up-success');
    } catch {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }

  const inputStyle = {
    width: '100%', height: 40,
    border: '1px solid #e8ecf4', borderRadius: 4,
    padding: '0 12px', fontSize: 13.3, color: '#505d69',
    backgroundColor: '#fff', outline: 'none',
    boxSizing: 'border-box' as const,
  };

  const labelStyle = {
    display: 'block', fontSize: 13, fontWeight: 500 as const,
    color: '#343a40', marginBottom: 6,
  };

  return (
    <div
      style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#f1f5f7', fontFamily: 'Nunito, sans-serif', padding: '20px',
      }}
    >
      <div style={{ width: '100%', maxWidth: 480 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 48, height: 48, borderRadius: 8,
              backgroundColor: '#252b3b',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 12px',
            }}
          >
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 18 }}>BT</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#343a40', margin: 0 }}>BuildTrack-LGU</h1>
          <p style={{ fontSize: 13, color: '#74788d', margin: '4px 0 0' }}>Philippine LGU Project Tracking System</p>
        </div>

        <div
          style={{
            backgroundColor: '#fff', borderRadius: 4,
            boxShadow: 'rgba(0,0,0,0.08) 0px 2px 4px 0px',
            padding: 32,
          }}
        >
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: '0 0 4px' }}>Create Account</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 24px' }}>Sign up to access BuildTrack-LGU</p>

          <form onSubmit={handleSignUp}>
            {error && (
              <div
                style={{
                  backgroundColor: 'rgba(255,61,96,0.1)', border: '1px solid rgba(255,61,96,0.3)',
                  borderRadius: 4, padding: '10px 14px', marginBottom: 16,
                  display: 'flex', alignItems: 'center', gap: 8,
                }}
              >
                <AlertCircle size={14} style={{ color: '#ff3d60' }} />
                <span style={{ fontSize: 13, color: '#ff3d60' }}>{error}</span>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div>
                <label style={labelStyle}>First Name</label>
                <input type="text" placeholder="John" value={firstName} onChange={e => setFirstName(e.target.value)} required style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Last Name</label>
                <input type="text" placeholder="Doe" value={lastName} onChange={e => setLastName(e.target.value)} required style={inputStyle} />
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Email</label>
              <input type="email" placeholder="user@example.com" value={email} onChange={e => setEmail(e.target.value)} required style={inputStyle} />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Role</label>
              <select
                value={role}
                onChange={e => setRole(e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer' }}
              >
                <option value="Planner">Planner</option>
                <option value="Development_Council">Development Council Member</option>
                <option value="Budget_Officer">Budget Officer</option>
                <option value="BAC_Secretariat">BAC Secretariat</option>
                <option value="Technical_Inspector">Technical Inspector</option>
                <option value="Contractor">Contractor</option>
              </select>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label style={labelStyle}>Password</label>
              <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required style={inputStyle} />
            </div>

            <button
              type="submit" disabled={loading}
              style={{
                width: '100%', height: 40, backgroundColor: '#5664d2', color: '#fff',
                border: 'none', borderRadius: 4, fontSize: 14, fontWeight: 500,
                cursor: loading ? 'not-allowed' : 'pointer', marginBottom: 16,
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            <p style={{ textAlign: 'center', fontSize: 13, color: '#74788d', margin: 0 }}>
              Already have an account?{' '}
              <Link href="/auth/login" style={{ color: '#5664d2', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
            </p>
          </form>
        </div>

        <p style={{ textAlign: 'center', fontSize: 12, color: '#74788d', marginTop: 20 }}>
          2024 © BuildTrack-LGU. Philippine Local Government Unit
        </p>
      </div>
    </div>
  );
}
