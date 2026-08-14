'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, Check, Mail, ArrowLeft, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  const DEMO_EMAIL = 'demo@buildtrack-lgu.gov.ph';
  const DEMO_PASSWORD = 'Demo@1234';

  const router = useRouter();

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Demo account bypass — POST to API route which sets cookie server-side then redirects
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = '/api/auth/demo-login';
      document.body.appendChild(form);
      form.submit();
      return;
    }

    // TODO: Replace with FastAPI authentication endpoint
    // Example: POST /api/auth/login { email, password }
    try {
      setError('Authentication via FastAPI not yet configured. Use the demo account to access the dashboard.');
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(e: React.FormEvent) {
    e.preventDefault();
    setResetError(null);
    setResetLoading(true);
    // TODO: Replace with FastAPI password reset endpoint
    setTimeout(() => {
      setResetSuccess(true);
      setResetLoading(false);
    }, 800);
  }

  function handleBackToLogin() {
    setShowForgotPassword(false);
    setResetEmail('');
    setResetSuccess(false);
    setResetError(null);
  }

  const inputStyle = {
    width: '100%', height: 40,
    border: '1px solid #e8ecf4', borderRadius: 4,
    padding: '0 12px', fontSize: 13.3, color: '#505d69',
    backgroundColor: '#fff', outline: 'none',
    boxSizing: 'border-box' as const,
    transition: 'border-color 0.15s',
  };

  const labelStyle = {
    display: 'block', fontSize: 13, fontWeight: 500 as const,
    color: '#343a40', marginBottom: 6,
  };

  if (showForgotPassword) {
    return (
      <div
        style={{
          minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
          backgroundColor: '#f1f5f7', fontFamily: 'Nunito, sans-serif', padding: '20px',
        }}
      >
        <div style={{ width: '100%', maxWidth: 440 }}>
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
            <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: '0 0 4px' }}>Reset Password</h4>
            <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 24px' }}>
              {resetSuccess ? 'Check your email for the reset link' : 'Enter your email to receive a password reset link'}
            </p>

            {resetSuccess ? (
              <div>
                <div
                  style={{
                    backgroundColor: 'rgba(28,187,140,0.1)', border: '1px solid rgba(28,187,140,0.3)',
                    borderRadius: 4, padding: '12px 16px', marginBottom: 20,
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                  }}
                >
                  <Check size={16} style={{ color: '#1cbb8c', flexShrink: 0, marginTop: 1 }} />
                  <p style={{ fontSize: 13, color: '#1cbb8c', margin: 0 }}>
                    We&apos;ve sent a reset link to <strong>{resetEmail}</strong>. Check your inbox.
                  </p>
                </div>
                <button
                  onClick={handleBackToLogin}
                  style={{
                    width: '100%', height: 40, backgroundColor: '#5664d2', color: '#fff',
                    border: 'none', borderRadius: 4, fontSize: 14, fontWeight: 500,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  }}
                >
                  <ArrowLeft size={15} /> Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword}>
                {resetError && (
                  <div
                    style={{
                      backgroundColor: 'rgba(255,61,96,0.1)', border: '1px solid rgba(255,61,96,0.3)',
                      borderRadius: 4, padding: '10px 14px', marginBottom: 16,
                      display: 'flex', alignItems: 'center', gap: 8,
                    }}
                  >
                    <AlertCircle size={14} style={{ color: '#ff3d60' }} />
                    <span style={{ fontSize: 13, color: '#ff3d60' }}>{resetError}</span>
                  </div>
                )}
                <div style={{ marginBottom: 20 }}>
                  <label style={labelStyle}>Email Address</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#74788d' }} />
                    <input
                      type="email" placeholder="user@example.com"
                      value={resetEmail} onChange={e => setResetEmail(e.target.value)}
                      required style={{ ...inputStyle, paddingLeft: 32 }}
                    />
                  </div>
                </div>
                <button
                  type="submit" disabled={resetLoading}
                  style={{
                    width: '100%', height: 40, backgroundColor: '#5664d2', color: '#fff',
                    border: 'none', borderRadius: 4, fontSize: 14, fontWeight: 500,
                    cursor: resetLoading ? 'not-allowed' : 'pointer', marginBottom: 12,
                    opacity: resetLoading ? 0.7 : 1,
                  }}
                >
                  {resetLoading ? 'Sending...' : 'Send Reset Link'}
                </button>
                <button
                  type="button" onClick={handleBackToLogin}
                  style={{
                    width: '100%', height: 40, backgroundColor: 'transparent', color: '#74788d',
                    border: '1px solid #e8ecf4', borderRadius: 4, fontSize: 13, fontWeight: 500,
                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  }}
                >
                  <ArrowLeft size={14} /> Back to Login
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#f1f5f7', fontFamily: 'Nunito, sans-serif', padding: '20px',
      }}
    >
      <div style={{ width: '100%', maxWidth: 440 }}>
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
          <h4 style={{ fontSize: 16, fontWeight: 600, color: '#343a40', margin: '0 0 4px' }}>Welcome Back!</h4>
          <p style={{ fontSize: 13, color: '#74788d', margin: '0 0 20px' }}>Sign in to continue to BuildTrack-LGU</p>

          {/* Demo Account Box */}
          <div
            style={{
              backgroundColor: '#f0f3ff', border: '1px solid #c8cff5',
              borderRadius: 4, padding: '12px 14px', marginBottom: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <p style={{ fontSize: 12, fontWeight: 600, color: '#5664d2', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Demo Account
                </p>
                <p style={{ fontSize: 12, color: '#505d69', margin: 0 }}>
                  Email: <strong>{DEMO_EMAIL}</strong>
                </p>
                <p style={{ fontSize: 12, color: '#505d69', margin: '2px 0 0' }}>
                  Password: <strong>{DEMO_PASSWORD}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => { setEmail(DEMO_EMAIL); setPassword(DEMO_PASSWORD); }}
                style={{
                  backgroundColor: '#5664d2', color: '#fff',
                  border: 'none', borderRadius: 4, padding: '6px 12px',
                  fontSize: 12, fontWeight: 500, cursor: 'pointer',
                }}
              >
                Use Demo Account
              </button>
            </div>
          </div>

          <form onSubmit={handleSignIn}>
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

            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#74788d' }} />
                <input
                  type="email" placeholder="user@example.com"
                  value={email} onChange={e => setEmail(e.target.value)}
                  required style={{ ...inputStyle, paddingLeft: 32 }}
                />
              </div>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label style={labelStyle}>Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password} onChange={e => setPassword(e.target.value)}
                  required style={{ ...inputStyle, paddingRight: 36 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#74788d', padding: 0 }}
                >
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20, marginTop: -12 }}>
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                style={{ background: 'none', border: 'none', color: '#5664d2', fontSize: 13, cursor: 'pointer', padding: 0 }}
              >
                Forgot password?
              </button>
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
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

            <p style={{ textAlign: 'center', fontSize: 13, color: '#74788d', margin: 0 }}>
              Don&apos;t have an account?{' '}
              <Link href="/auth/sign-up" style={{ color: '#5664d2', textDecoration: 'none', fontWeight: 500 }}>Sign up</Link>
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
